/* Tiga jendela Mitra Tracker: nama area, gabung pesan, dan daftar bertautan (dokumen, tautan pendaftaran).
   Memakai <dialog> bawaan peramban: fokus terkurung dan tombol Esc sudah bekerja sendiri. */
import { FASE, susunPesan } from './mitra-langkah.js?v=20261226a';
import { $, L, aman, bahasa, kabar, rapikanAlamat, salin, t } from './mitra-alat.js?v=20261226a';

document.querySelectorAll('dialog').forEach((d) => {
  d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-tutup]')) d.close(); });
  d.addEventListener('close', () => { const k = $('#kabar', d); if (k) document.body.append(k); });
});

function galat(kolom, pesan) {
  const ket = $('#' + kolom.getAttribute('aria-describedby'));
  ket.textContent = pesan || '';
  kolom.setAttribute('aria-invalid', String(Boolean(pesan)));
  if (pesan) kolom.focus();
  return !pesan;
}

/* ---------- Nama area ---------- */
const dNama = $('#dialogNama'), kNama = $('#isiNama');
let simpanNama = null;
export function bukaNama({ judul, tombol, nilai, simpan }) {
  $('h2', dNama).textContent = judul;
  $('[type=submit]', dNama).textContent = tombol;
  kNama.value = nilai;
  galat(kNama);
  simpanNama = simpan;
  dNama.showModal();
  kNama.select();
}
$('form', dNama).addEventListener('submit', (e) => {
  e.preventDefault();
  const nama = kNama.value.trim();
  if (!galat(kNama, nama ? '' : t('mitra.galat.nama'))) return;
  dNama.close();
  simpanNama(nama);
});

/* ---------- Gabung pesan ---------- */
const dGabung = $('#dialogGabung'), pratinjau = $('#pratinjau');
let namaGabung = '';
export function bukaGabung({ nama, selesai, faseKini }) {
  const b = bahasa();
  namaGabung = nama;
  $('h2', dGabung).textContent = t('mitra.gabung.judul', { nama });
  // Yang belum selesai di fase berjalan langsung tercentang: itulah yang biasanya perlu dikirim.
  $('#pilihLangkah').innerHTML = FASE.map((f) => `<details${f.id === (faseKini || FASE[0].id) ? ' open' : ''}><summary><i class="fas fa-chevron-right mt-panah" aria-hidden="true"></i><span class="mt-fase-nama">${aman(f.nama[b])}</span><span class="mt-hitung"></span></summary>${f.langkah.map((l) => `
    <label class="mt-pilih"><input type="checkbox" value="${l.id}"${f.id === faseKini && !selesai[l.id] ? ' checked' : ''}><span>${aman(l.nama[b])}</span></label>`).join('')}</details>`).join('');
  tulisPratinjau();
  dGabung.showModal();
  $('.mt-dialog-isi', dGabung).scrollTop = 0;
}
function tulisPratinjau() {
  dGabung.querySelectorAll('details').forEach((d) => { const n = d.querySelectorAll('input:checked').length; $('.mt-hitung', d).textContent = n ? t('mitra.dipilih', { n }) : ''; });
  const id = [...dGabung.querySelectorAll('#pilihLangkah input:checked')].map((c) => c.value);
  const pesan = susunPesan(namaGabung, id, bahasa()), buka = $('#bukaWa');
  pratinjau.dataset.pesan = pesan;
  pratinjau.classList.toggle('kosong', !pesan);
  pratinjau.innerHTML = pesan ? aman(pesan).replace(/\*([^*\n]+)\*/g, '<strong>$1</strong>') : aman(t('mitra.pratinjau.kosong'));
  $('#salinPesan').disabled = !pesan;
  buka.classList.toggle('mati', !pesan);
  if (pesan) buka.href = 'https://wa.me/?text=' + encodeURIComponent(pesan); else buka.removeAttribute('href');
}
$('#pilihLangkah').addEventListener('change', tulisPratinjau);
$('#salinPesan').addEventListener('click', () => salin(pratinjau.dataset.pesan).then((ok) => kabar(t(ok ? 'mitra.kabar.pesan' : 'mitra.kabar.gagalsalin'))));

/* ---------- Daftar bertautan ---------- */
const dDaftar = $('#dialogDaftar'), form = $('form', dDaftar), kDok = $('#isiDok'), kUrl = $('#isiUrl'), kStatus = $('#isiStatus');
let kini = null, diubah = -1;
export function bukaDaftar(pilihan) {
  kini = pilihan;
  $('h2', dDaftar).textContent = pilihan.judul;
  $('#labelDok').textContent = t(pilihan.berstatus ? 'mitra.nama' : 'mitra.dok.nama');
  kDok.placeholder = t(pilihan.berstatus ? 'mitra.nama.contoh' : 'mitra.dok.nama.contoh');
  $('#barisStatus').hidden = !pilihan.berstatus;
  kosongkan();
  tulisDaftar();
  dDaftar.showModal();
}
function kosongkan() {
  diubah = -1;
  form.reset();
  galat(kDok); galat(kUrl);
  $('[type=submit]', form).textContent = t('mitra.dok.tambah');
  $('#batalUbah').hidden = true;
}
function tulisDaftar() {
  const isi = kini.ambil();
  $('#isiDaftar').innerHTML = isi.length ? isi.map((x, i) => {
    const nama = L(x.name);
    return `<li><div><strong>${aman(nama)}</strong><span>${aman(x.url)}</span>${kini.berstatus && x.status !== 'active' ? `<span class="mt-lencana">${aman(t('mitra.belum'))}</span>` : ''}</div>
      <button type="button" class="mt-ikon" data-ubah="${i}" aria-label="${aman(t('mitra.ubah.label', { nama }))}"><i class="fas fa-pen" aria-hidden="true"></i></button>
      <button type="button" class="mt-ikon mt-ikon-hapus" data-buang="${i}" aria-label="${aman(t('mitra.hapus', { nama }))}"><i class="fas fa-trash-alt" aria-hidden="true"></i></button></li>`;
  }).join('') : `<li class="mt-kosong"><h3>${aman(kini.kosong[0])}</h3><p>${aman(kini.kosong[1])}</p></li>`;
}
const simpanDaftar = (isi) => Promise.resolve(kini.simpan(isi)).then(tulisDaftar);

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nama = kDok.value.trim(), url = rapikanAlamat(kUrl.value);
  const sah = [galat(kUrl, url ? '' : t('mitra.galat.url')), galat(kDok, nama ? '' : t('mitra.galat.nama'))];
  if (sah.includes(false)) return;
  const isi = [...kini.ambil()], baru = { name: nama, url, ...(kini.berstatus ? { status: kStatus.value } : {}) };
  // Nama contoh dua bahasa tetap utuh bila yang diubah hanya alamatnya.
  if (diubah > -1) isi[diubah] = { ...baru, name: L(isi[diubah].name) === nama ? isi[diubah].name : nama }; else isi.push(baru);
  simpanDaftar(isi).then(() => { kosongkan(); kDok.focus(); kabar(t('mitra.kabar.simpan')); });
});
$('#batalUbah').addEventListener('click', () => { kosongkan(); kDok.focus(); });
$('#isiDaftar').addEventListener('click', (e) => {
  const u = e.target.closest('[data-ubah]'), h = e.target.closest('[data-buang]'), isi = kini.ambil();
  if (u) {
    kosongkan();
    diubah = Number(u.dataset.ubah);
    kDok.value = L(isi[diubah].name); kUrl.value = isi[diubah].url; kStatus.value = isi[diubah].status || 'active';
    $('[type=submit]', form).textContent = t('mitra.simpan');
    $('#batalUbah').hidden = false;
    kDok.focus();
  }
  if (h) {
    const i = Number(h.dataset.buang), simpanKe = kini;
    kosongkan();
    simpanDaftar(isi.filter((_, n) => n !== i)).then(() => {
      kDok.focus();
      kabar(t('mitra.kabar.hapus', { nama: L(isi[i].name) }), { teks: t('mitra.urungkan'), jalankan: () => Promise.resolve(simpanKe.simpan(isi)).then(tulisDaftar) });
    });
  }
});
