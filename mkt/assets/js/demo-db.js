/* Basis data demo untuk mkt/: pengganti Firebase, sepenuhnya di peramban.
   Tidak pernah terhubung ke server. Data awal dibaca dari berkas JSON contoh,
   perubahan pengunjung disimpan di localStorage miliknya sendiri.

   Alamat bertingkat ("mitra_tracker/abc/progress") disimpan sebagai pohon, sama
   seperti Firebase. Versi lama menyimpannya sebagai kunci datar, sehingga ubah
   dan hapus tidak pernah sampai ke data yang ditampilkan. */

export function buatDemoDb({ kunci, benih = {} }) {
  const pendengar = new Set();          // { bagian: [...], cb }
  const memuat = new Map();             // akar → janji pemuatan data awal

  const pecah = (alamat) => String(alamat || '').split('/').filter(Boolean);
  const salin = (nilai) => (nilai === undefined || nilai === null ? null : JSON.parse(JSON.stringify(nilai)));

  // Bila localStorage tertutup (mode privat), data tetap hidup selama halaman terbuka.
  let ingatan = {};
  function baca() {
    try { return JSON.parse(localStorage.getItem(kunci)) || {}; } catch { return ingatan; }
  }
  function simpan(pohon) {
    ingatan = pohon;
    try { localStorage.setItem(kunci, JSON.stringify(pohon)); } catch { /* penyimpanan penuh atau tertutup */ }
  }

  function ambil(pohon, bagian) {
    let kini = pohon;
    for (const b of bagian) {
      if (kini === null || typeof kini !== 'object') return null;
      kini = kini[b];
    }
    return kini === undefined ? null : kini;
  }
  function taruh(pohon, bagian, nilai) {
    let kini = pohon;
    bagian.slice(0, -1).forEach((b) => {
      if (kini[b] === null || typeof kini[b] !== 'object') kini[b] = {};
      kini = kini[b];
    });
    const akhir = bagian[bagian.length - 1];
    if (nilai === null || nilai === undefined) delete kini[akhir];
    else kini[akhir] = salin(nilai);
  }

  function siapkan(akar) {
    if (!benih[akar] || akar in baca()) return Promise.resolve();
    if (!memuat.has(akar)) {
      memuat.set(akar, fetch(benih[akar]).then((r) => {
        if (!r.ok) throw new Error('Data contoh tidak bisa dibuka (' + r.status + ')');
        return r.json();
      }).then((isi) => {
        const pohon = baca();
        if (!(akar in pohon)) { pohon[akar] = isi; simpan(pohon); }
      }).finally(() => memuat.delete(akar)));
    }
    return memuat.get(akar);
  }

  function potret(kunciSimpul, nilai) {
    return {
      key: kunciSimpul,
      exists: () => nilai !== null && nilai !== undefined,
      val: () => salin(nilai),
      forEach: (fn) => {
        if (nilai && typeof nilai === 'object') Object.keys(nilai).forEach((k) => fn(potret(k, nilai[k])));
      },
    };
  }

  // Yang diberi tahu: pendengar di alamat yang berubah, di atasnya, dan di bawahnya.
  function kabari(bagian) {
    const pohon = baca();
    [...pendengar].forEach((p) => {
      const pendek = Math.min(p.bagian.length, bagian.length);
      for (let i = 0; i < pendek; i++) if (p.bagian[i] !== bagian[i]) return;
      p.cb(potret(p.bagian[p.bagian.length - 1] || null, ambil(pohon, p.bagian)));
    });
  }
  async function ubah(bagian, kerja) {
    if (bagian.length) await siapkan(bagian[0]).catch(() => {});
    const pohon = baca();
    kerja(pohon);
    simpan(pohon);
    kabari(bagian);
  }

  const ref = (_db, alamat) => ({ bagian: pecah(alamat) });
  const set = (r, nilai) => ubah(r.bagian, (pohon) => taruh(pohon, r.bagian, nilai));

  return {
    initializeApp: () => ({}),
    getAuth: () => ({}),
    signInAnonymously: () => Promise.resolve({ user: { uid: 'demo' } }),
    getDatabase: () => ({}),
    serverTimestamp: () => Date.now(),
    ref,
    child: (r, sub) => ({ bagian: [...r.bagian, ...pecah(sub)] }),
    set,
    remove: (r) => set(r, null),
    update: (r, isi) => ubah(r.bagian, (pohon) => {
      Object.keys(isi).forEach((k) => taruh(pohon, [...r.bagian, ...pecah(k)], isi[k]));
    }),
    push: (r, nilai) => {
      const key = '-M' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
      const baru = { key, bagian: [...r.bagian, key] };
      const selesai = nilai === undefined ? Promise.resolve() : set(baru, nilai);
      return Object.assign(baru, { then: (ok, gagal) => selesai.then(() => ok && ok({ key }), gagal) });
    },
    get: async (r) => {
      if (r.bagian.length) await siapkan(r.bagian[0]);
      return potret(r.bagian[r.bagian.length - 1] || null, ambil(baca(), r.bagian));
    },
    onValue: (r, cb, gagal) => {
      const p = { bagian: r.bagian, cb };
      const siap = r.bagian.length ? siapkan(r.bagian[0]) : Promise.resolve();
      siap.then(() => {
        pendengar.add(p);
        cb(potret(r.bagian[r.bagian.length - 1] || null, ambil(baca(), r.bagian)));
      }).catch((e) => { if (gagal) gagal(e); else console.warn(e); });
      return () => pendengar.delete(p);
    },
    // Kembali ke data contoh: isi tersimpan dibuang, data awal dimuat ulang.
    pulihkan: async (akar) => {
      const pohon = baca();
      delete pohon[akar];
      simpan(pohon);
      await siapkan(akar);
      kabari([akar]);
    },
  };
}
