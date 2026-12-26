/* Alat kecil yang dipakai bersama oleh halaman Mitra Tracker. */
export const $ = (s, akar = document) => akar.querySelector(s);
export const bahasa = () => (document.documentElement.lang === 'en' ? 'en' : 'id');

export function t(kunci, isi = {}) {
  const teks = (window.PORTO_I18N_EXTRA[bahasa()] || {})[kunci] || kunci;
  return teks.replace(/\{(\w+)\}/g, (_, k) => (isi[k] === undefined ? '' : isi[k]));
}

/* Data contoh menyimpan dua bahasa { id, en }; yang diketik pengunjung berupa teks biasa. */
export const L = (nilai) => (nilai && typeof nilai === 'object' ? nilai[bahasa()] || nilai.id || '' : nilai || '');

/* Teks dari pengunjung selalu dinetralkan sebelum masuk ke HTML. */
export const aman = (teks) => String(teks).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Hanya alamat http/https yang diterima; tanpa awalan dianggap https. */
export function rapikanAlamat(teks) {
  const isi = teks.trim();
  if (!isi || /\s/.test(isi)) return null;
  try {
    const u = new URL(/^[a-z][a-z\d+.-]*:/i.test(isi) ? isi : 'https://' + isi);
    return /^https?:$/.test(u.protocol) && u.hostname.includes('.') ? u.href : null;
  } catch { return null; }
}

export async function salin(teks) {
  try { await navigator.clipboard.writeText(teks); return true; } catch { return false; }
}

let jam;
export function kabar(teks, aksi) {
  const el = $('#kabar'), tombol = $('button', el);
  // Dialog modal menutupi seluruh halaman, jadi kabarnya ikut masuk ke dalam dialog yang terbuka.
  ($('dialog[open]') || document.body).append(el);
  $('span', el).textContent = teks;
  tombol.hidden = !aksi;
  if (aksi) { tombol.textContent = aksi.teks; tombol.onclick = () => { aksi.jalankan(); tutup(); }; }
  const tutup = () => { el.classList.remove('tampil'); };
  clearTimeout(jam);
  requestAnimationFrame(() => el.classList.add('tampil'));
  jam = setTimeout(tutup, aksi ? 8000 : 3200);
}
