/* Mitra Tracker: menggambar kartu mitra dan menyimpan perubahannya.
   Kartu dibuat sekali lalu disegarkan di tempat, supaya fokus, catatan yang sedang
   diketik, dan gerak bar progres tidak terputus setiap ada perubahan. */
import { getDatabase, ref, child, onValue, set, update, push, remove, pulihkan } from './firebase-modular-mock.js?v=20261226a';
import { FASE, LANGKAH, susunPesan } from './mitra-langkah.js?v=20261226a';
import { $, L, aman, bahasa, kabar, salin, t } from './mitra-alat.js?v=20261226a';
import { bukaDaftar, bukaGabung, bukaNama } from './mitra-dialog.js?v=20261226a';

const db = getDatabase();
const akar = ref(db, 'mitra_tracker');
const akarTautan = ref(db, 'mitra_referral');
const wadah = $('#daftarMitra');
let mitra = [];                 // [{ id, name, notes, assets, progress }]
let tautan = [];

const jumlahSelesai = (m, langkah = LANGKAH) => langkah.filter((l) => (m.progress || {})[l.id]).length;
const persen = (m) => Math.round((jumlahSelesai(m) / LANGKAH.length) * 100);
const berikutnya = (m) => LANGKAH.find((l) => !(m.progress || {})[l.id]);
const alamatWa = (pesan) => 'https://wa.me/?text=' + encodeURIComponent(pesan);

/* ---------- Kartu ---------- */
function barisLangkah(m, l) {
  return `<li class="mt-langkah">
    <label><input type="checkbox" data-langkah="${l.id}"><span>${aman(l.nama[bahasa()])}</span></label>
    <a class="mt-ikon mt-ikon-wa" data-wa="${l.id}" target="_blank" rel="noopener" title="${aman(t('mitra.kirim'))}" aria-label="${aman(t('mitra.kirim.label', { langkah: l.nama[bahasa()] }))}"><i class="fab fa-whatsapp" aria-hidden="true"></i></a>
  </li>`;
}

function buatKartu(m) {
  const nama = aman(L(m.name)), el = document.createElement('article');
  el.className = 'mt-kartu';
  el.dataset.id = m.id;
  el.innerHTML = `
    <header class="mt-kepala">
      <h3>${nama}</h3>
      <div class="mt-aksi-ikon">
        <button type="button" class="mt-ikon" data-aksi="nama" title="${aman(t('mitra.ubahnama', { nama: L(m.name) }))}" aria-label="${aman(t('mitra.ubahnama', { nama: L(m.name) }))}"><i class="fas fa-pen" aria-hidden="true"></i></button>
        <button type="button" class="mt-ikon mt-ikon-hapus" data-aksi="hapus" title="${aman(t('mitra.hapus', { nama: L(m.name) }))}" aria-label="${aman(t('mitra.hapus', { nama: L(m.name) }))}"><i class="fas fa-trash-alt" aria-hidden="true"></i></button>
      </div>
      <p class="mt-fase"></p>
    </header>
    <div class="mt-progres">
      <strong class="mt-persen"></strong>
      <div class="mt-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-label="${aman(t('mitra.progres', { nama: L(m.name) }))}">
        ${FASE.map((f) => `<span style="flex-grow:${f.langkah.length}"><i data-bar="${f.id}"></i></span>`).join('')}
      </div>
    </div>
    <textarea class="mt-catatan" rows="2" aria-label="${aman(t('mitra.catatan', { nama: L(m.name) }))}" placeholder="${aman(t('mitra.catatan.isi'))}">${aman(L(m.notes))}</textarea>
    <div class="mt-berikut"></div>
    <div class="mt-fase-daftar">
      ${FASE.map((f) => `<details data-fase="${f.id}">
        <summary><i class="fas fa-chevron-right mt-panah" aria-hidden="true"></i><span class="mt-fase-nama">${aman(f.nama[bahasa()])}</span><span class="mt-hitung" data-hitung="${f.id}"></span></summary>
        ${f.paralel ? `<p class="mt-ket">${aman(t('mitra.paralel'))}</p>` : ''}
        <ul>${f.langkah.map((l) => barisLangkah(m, l)).join('')}</ul>
      </details>`).join('')}
    </div>
    <footer class="mt-kaki-kartu">
      <button type="button" class="mt-tombol" data-aksi="gabung"><i class="far fa-comments" aria-hidden="true"></i>${aman(t('mitra.gabung'))}</button>
      <button type="button" class="mt-tombol" data-aksi="dokumen"><i class="far fa-folder-open" aria-hidden="true"></i>${aman(t('mitra.dokumen'))} <span class="mt-jumlah"></span></button>
    </footer>`;
  return el;
}

function segarkan(el, m) {
  const b = bahasa(), nama = L(m.name), p = persen(m), lanjut = berikutnya(m);
  const iFase = lanjut ? FASE.findIndex((f) => f.id === lanjut.fase) : -1;
  const isi = (s, teks) => { const x = el.querySelector(s); if (x.textContent !== teks) x.textContent = teks; };
  isi('h3', nama);
  isi('.mt-fase', lanjut ? t('mitra.fase', { n: iFase + 1, m: FASE.length, nama: FASE[iFase].nama[b] }) : t('mitra.selesai'));
  isi('.mt-persen', p + '%');
  isi('.mt-jumlah', String((m.assets || []).length));
  el.classList.toggle('tuntas', !lanjut);
  el.querySelector('.mt-bar').setAttribute('aria-valuenow', p);
  FASE.forEach((f) => {
    const n = jumlahSelesai(m, f.langkah), penuh = n === f.langkah.length, hitung = el.querySelector(`[data-hitung="${f.id}"]`);
    el.querySelector(`[data-bar="${f.id}"]`).style.transform = `scaleX(${n / f.langkah.length})`;
    hitung.textContent = `${n}/${f.langkah.length}`;
    hitung.classList.toggle('penuh', penuh);
  });
  el.querySelectorAll('[data-langkah]').forEach((c) => { c.checked = Boolean((m.progress || {})[c.dataset.langkah]); });
  el.querySelectorAll('[data-wa]').forEach((a) => { a.href = alamatWa(susunPesan(nama, [a.dataset.wa], b)); });
  const catatan = el.querySelector('.mt-catatan');
  if (document.activeElement !== catatan) catatan.value = L(m.notes);

  const kotak = el.querySelector('.mt-berikut'), kunci = lanjut ? lanjut.id : 'tuntas';
  if (kotak.dataset.kunci === kunci + nama) return;
  const adaFokus = kotak.contains(document.activeElement);
  kotak.dataset.kunci = kunci + nama;
  kotak.innerHTML = lanjut
    ? `<p class="mt-label">${aman(t('mitra.berikut'))}</p><p class="mt-berikut-nama">${aman(lanjut.nama[b])}</p>
       <div class="mt-berikut-aksi">
         <a class="mt-tombol mt-tombol-wa" href="${alamatWa(susunPesan(nama, [lanjut.id], b))}" target="_blank" rel="noopener"><i class="fab fa-whatsapp" aria-hidden="true"></i>${aman(t('mitra.kirim'))}</a>
         <button type="button" class="mt-tombol mt-tombol-polos" data-aksi="tandai"><i class="fas fa-check" aria-hidden="true"></i>${aman(t('mitra.tandai'))}</button>
       </div>`
    : `<p class="mt-label"><i class="fas fa-check-circle" aria-hidden="true"></i> ${aman(t('mitra.tuntas'))}</p><p class="mt-berikut-nama">${aman(t('mitra.tuntas.ket', { n: LANGKAH.length }))}</p>`;
  if (adaFokus) (kotak.querySelector('[data-aksi="tandai"]') || el.querySelector('[data-aksi="gabung"]')).focus();
}

/* ---------- Halaman ---------- */
function keadaan(judul, ket, aksi) {
  return `<div class="mt-kosong"><h3>${aman(judul)}</h3><p>${aman(ket)}</p>${aksi}</div>`;
}

function gambarMitra({ ulang = false } = {}) {
  const terbuka = new Set([...wadah.querySelectorAll('details[open]')].map((d) => d.closest('.mt-kartu').dataset.id + d.dataset.fase));
  if (ulang || wadah.getAttribute('aria-busy') === 'true' || !mitra.length || wadah.querySelector('.mt-kosong')) wadah.innerHTML = '';
  wadah.setAttribute('aria-busy', 'false');
  wadah.querySelectorAll('.mt-kartu').forEach((k) => { if (!mitra.some((m) => m.id === k.dataset.id)) k.remove(); });
  mitra.forEach((m, i) => {
    let el = [...wadah.children].find((k) => k.dataset.id === m.id);
    if (!el) {
      el = buatKartu(m);
      wadah.insertBefore(el, wadah.children[i] || null);
      el.querySelectorAll('details').forEach((d) => { d.open = terbuka.has(m.id + d.dataset.fase); });
    }
    segarkan(el, m);
  });
  if (!mitra.length) wadah.innerHTML = keadaan(t('mitra.kosong'), t('mitra.kosong.ket'), `<button type="button" class="mt-tombol" data-aksi="tambah"><i class="fas fa-plus" aria-hidden="true"></i>${aman(t('mitra.tambah'))}</button>`);
  $('#angkaMitra').textContent = mitra.length;
  $('#angkaJalan').textContent = mitra.filter((m) => !berikutnya(m)).length;
  $('#angkaRata').textContent = (mitra.length ? Math.round(mitra.reduce((a, m) => a + persen(m), 0) / mitra.length) : 0) + '%';
}

function gambarTautan() {
  const el = $('#daftarTautan');
  el.innerHTML = tautan.length ? tautan.map((x, i) => {
    const nama = L(x.name), aktif = x.status === 'active';
    return `<li class="mt-tautan${aktif ? '' : ' nonaktif'}"><div><strong>${aman(nama)}</strong><span>${aman(aktif ? x.url.replace(/^https?:\/\//, '') : t('mitra.belum'))}</span></div>
      ${aktif ? `<button type="button" class="mt-tombol" data-salin="${i}" aria-label="${aman(t('mitra.salin.label', { nama }))}"><i class="far fa-copy" aria-hidden="true"></i>${aman(t('mitra.salin'))}</button>` : ''}</li>`;
  }).join('') : `<li class="mt-tautan-kosong">${keadaan(t('mitra.tautan.kosong'), t('mitra.tautan.kosong.ket'), '')}</li>`;
}

/* ---------- Aksi ---------- */
const cari = (id) => mitra.find((m) => m.id === id);
const simpananUtuh = () => Object.fromEntries(mitra.map(({ id, ...isi }) => [id, isi]));

function tandai(id, langkah, nilai) {
  const m = cari(id), tadinyaTuntas = !berikutnya(m);
  update(child(akar, `${id}/progress`), { [langkah]: nilai }).then(() => {
    const kini = cari(id);
    if (!tadinyaTuntas && kini && !berikutnya(kini)) kabar(t('mitra.kabar.tuntas', { nama: L(kini.name) }));
  });
}

function hapus(id) {
  const sebelum = simpananUtuh(), nama = L(cari(id).name), urutan = mitra.findIndex((m) => m.id === id);
  remove(child(akar, id)).then(() => {
    const tetangga = wadah.children[Math.min(urutan, wadah.children.length - 1)];
    (tetangga.querySelector('[data-aksi="hapus"]') || $('#tombolTambah')).focus();
    kabar(t('mitra.kabar.hapus', { nama }), { teks: t('mitra.urungkan'), jalankan: () => set(akar, sebelum) });
  });
}

function tambah() {
  bukaNama({ judul: t('mitra.tambah'), tombol: t('mitra.tambah'), nilai: '', simpan: (nama) => {
    push(akar, { name: nama, notes: '', assets: [], progress: {} }).then(({ key }) => {
      kabar(t('mitra.kabar.tambah', { nama }));
      const el = wadah.querySelector(`[data-id="${CSS.escape(key)}"]`);
      if (el) el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  } });
}

const AKSI = {
  tambah,
  hapus: (id) => hapus(id),
  nama: (id) => bukaNama({ judul: t('mitra.nama.judul'), tombol: t('mitra.simpan'), nilai: L(cari(id).name), simpan: (nama) => update(child(akar, id), { name: nama }).then(() => kabar(t('mitra.kabar.simpan'))) }),
  tandai: (id) => tandai(id, berikutnya(cari(id)).id, true),
  gabung: (id) => { const m = cari(id), l = berikutnya(m); bukaGabung({ nama: L(m.name), selesai: m.progress || {}, faseKini: l ? l.fase : null }); },
  dokumen: (id) => bukaDaftar({
    judul: t('mitra.dok.judul', { nama: L(cari(id).name) }), kosong: [t('mitra.dok.kosong'), t('mitra.dok.kosong.ket')],
    ambil: () => cari(id).assets || [], simpan: (isi) => update(child(akar, id), { assets: isi }),
  }),
};

document.addEventListener('click', (e) => {
  const tombol = e.target.closest('[data-aksi]');
  if (tombol && AKSI[tombol.dataset.aksi]) { const kartu = tombol.closest('.mt-kartu'); AKSI[tombol.dataset.aksi](kartu && kartu.dataset.id); return; }
  const s = e.target.closest('[data-salin]');
  if (s) salin(tautan[s.dataset.salin].url).then((ok) => kabar(t(ok ? 'mitra.kabar.salin' : 'mitra.kabar.gagalsalin')));
});
wadah.addEventListener('change', (e) => {
  const id = e.target.closest('.mt-kartu').dataset.id;
  if (e.target.matches('[data-langkah]')) tandai(id, e.target.dataset.langkah, e.target.checked);
  if (e.target.matches('.mt-catatan')) update(child(akar, id), { notes: e.target.value.trim() }).then(() => kabar(t('mitra.kabar.simpan')));
});
$('#kelolaTautan').addEventListener('click', () => bukaDaftar({
  judul: t('mitra.tautan'), kosong: [t('mitra.tautan.kosong'), t('mitra.tautan.kosong.ket')], berstatus: true,
  ambil: () => tautan, simpan: (isi) => set(akarTautan, isi),
}));
$('#pulihkan').addEventListener('click', () => {
  const sebelum = simpananUtuh(), sebelumTautan = tautan;
  Promise.all([pulihkan('mitra_tracker'), pulihkan('mitra_referral')]).then(() => {
    gambarMitra({ ulang: true });
    kabar(t('mitra.kabar.pulih'), { teks: t('mitra.urungkan'), jalankan: () => { set(akar, sebelum); set(akarTautan, sebelumTautan); } });
  });
});

/* ---------- Data dan bahasa ---------- */
onValue(akar, (snap) => {
  mitra = [];
  snap.forEach((s) => { mitra.push({ id: s.key, ...s.val() }); });
  gambarMitra();
}, () => {
  wadah.setAttribute('aria-busy', 'false');
  wadah.innerHTML = keadaan(t('mitra.gagal'), t('mitra.gagal.ket'), `<button type="button" class="mt-tombol" onclick="location.reload()"><i class="fas fa-redo" aria-hidden="true"></i>${aman(t('mitra.coba'))}</button>`);
});
onValue(akarTautan, (snap) => { tautan = Object.values(snap.val() || []); gambarTautan(); }, () => gambarTautan());

function gantiBahasa() {
  document.title = t('mitra.judul') + ' | MKT.OS';
  $('#kabar').classList.remove('tampil');
  if (wadah.getAttribute('aria-busy') === 'true') return;
  gambarMitra({ ulang: true });
  gambarTautan();
}
window.addEventListener('languageChanged', gantiBahasa);
gantiBahasa();
