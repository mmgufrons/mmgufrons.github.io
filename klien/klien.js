/* Halaman calon klien: pesan WhatsApp mengikuti masalah yang dipilih, dan tautan
   langsung ke satu masalah (mis. /klien/#margin) membukanya sendiri. */
(function () {
  var nomor = '6281547287125';

  function perbarui() {
    var en = document.documentElement.lang === 'en';
    document.title = window.PORTO_I18N_EXTRA[en ? 'en' : 'id']['klien.judul'];
    document.querySelectorAll('[data-wa]').forEach(function (a) {
      var soal = a.closest('.kl-soal'), lain = soal.classList.contains('kl-lain');
      var masalah = soal.querySelector('h2').textContent.trim();
      var pesan = en
        ? (lain ? 'Hello Maulana, I saw your page and would like to talk about a problem in my business: ' : 'Hello Maulana, I saw your page. My problem: "' + masalah + '" Can we talk about it?')
        : (lain ? 'Halo Maulana, saya lihat halaman Anda dan ingin cerita soal masalah di usaha saya: ' : 'Halo Maulana, saya lihat halaman Anda. Masalah saya: "' + masalah + '" Boleh kita bahas?');
      a.href = 'https://wa.me/' + nomor + '?text=' + encodeURIComponent(pesan);
    });
  }

  function bukaDariAlamat() {
    var el = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (el && el.tagName === 'DETAILS') { el.open = true; el.scrollIntoView(); }
  }

  // Alamat ikut masalah yang dibuka, supaya bisa disalin dan dikirim ke orang yang tepat.
  document.querySelectorAll('details.kl-soal').forEach(function (d) {
    d.addEventListener('toggle', function () { if (d.open) history.replaceState(null, '', '#' + d.id); });
  });

  window.addEventListener('languageChanged', perbarui);
  window.addEventListener('hashchange', bukaDariAlamat);
  perbarui();
  bukaDariAlamat();
})();
