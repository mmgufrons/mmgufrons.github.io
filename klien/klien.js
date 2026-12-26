/* Halaman calon klien: pesan WhatsApp mengikuti masalah atau layanan yang dipilih, dan tautan
   langsung ke satu masalah (mis. /klien/#margin) membukanya sendiri. */
(function () {
  var nomor = '6281547287125';
  var PESAN = {
    id: {
      soal: 'Halo Maulana, saya lihat halaman Anda. Masalah saya: "{x}" Boleh kita bahas?',
      jasa: 'Halo Maulana, saya lihat halaman Anda dan tertarik layanan {x}. Boleh kita bahas?',
      lain: 'Halo Maulana, saya lihat halaman Anda dan ingin cerita soal masalah di usaha saya: '
    },
    en: {
      soal: 'Hello Maulana, I saw your page. My problem: "{x}" Can we talk about it?',
      jasa: 'Hello Maulana, I saw your page and I am interested in {x}. Can we talk about it?',
      lain: 'Hello Maulana, I saw your page and would like to talk about a problem in my business: '
    }
  };

  function perbarui() {
    var bahasa = document.documentElement.lang === 'en' ? 'en' : 'id';
    document.title = window.PORTO_I18N_EXTRA[bahasa]['klien.judul'];
    document.querySelectorAll('[data-wa]').forEach(function (a) {
      var jasa = a.closest('[data-jasa]'), soal = a.closest('details.kl-soal');
      var jenis = jasa ? 'jasa' : soal ? 'soal' : 'lain';
      var isi = jasa ? jasa.querySelector('h3') : soal && soal.querySelector('h2');
      var pesan = PESAN[bahasa][jenis].replace('{x}', function () { return isi.textContent.trim(); });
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
