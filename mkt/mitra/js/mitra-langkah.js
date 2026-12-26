/* Isi alur aktivasi mitra: 5 fase, 20 langkah, beserta pesan WhatsApp tiap langkah.
   Tiap teks punya dua bahasa. [MITRA] diganti nama areanya saat pesan disusun. */

export const FASE = [
  { id: 'kenal', nama: { id: 'Perkenalan', en: 'Introduction' }, langkah: [
    { id: 'present', nama: { id: 'Presentasi web mitra', en: 'Partner web presentation' },
      pesan: { id: 'terima kasih sudah meluangkan waktu untuk presentasi tadi. Ada yang ingin ditanyakan soal ekosistem SIMASRIM?',
               en: 'thank you for your time in the presentation earlier. Any questions about the SIMASRIM ecosystem?' } },
    { id: 'grup', nama: { id: 'Pembuatan grup WA', en: 'WhatsApp group created' },
      pesan: { id: 'grup koordinasi area sudah siap. Boleh dikenalkan tim yang akan memegang operasional di sana?',
               en: 'the area coordination group is ready. Could you introduce the team who will run operations there?' } },
  ] },
  { id: 'legal', nama: { id: 'Legalitas', en: 'Legal' }, paralel: true, langkah: [
    { id: 'legal_draft', nama: { id: 'Kirim draft dan minta data verifikasi', en: 'Send drafts and request verification data' },
      pesan: { id: 'berikut draft 3 dokumen legal:\n• NDA (perjanjian kerahasiaan)\n• Surat Penunjukan Area\n• Adendum Skema Komisi\nMohon dicek kesesuaian datanya. Bila ada revisi, langsung kabari di sini.',
               en: 'here are the drafts of 3 legal documents:\n• NDA (Non-Disclosure Agreement)\n• Area Appointment Letter\n• Commission Scheme Addendum\nPlease check that the details are correct. If anything needs revising, let us know here.' } },
    { id: 'legal_review', nama: { id: 'Tinjauan dan revisi, bila ada', en: 'Review and revisions, if any' },
      pesan: { id: 'dokumennya sedang kami perbaiki sesuai masukan. Segera kami kirim kembali.',
               en: 'we are revising the documents based on your feedback and will send them back shortly.' } },
    { id: 'nda', nama: { id: 'NDA final', en: 'Final NDA' },
      pesan: { id: 'NDA sudah final. Mohon konfirmasi bila sudah diterima.', en: 'the NDA is final. Please confirm once you have received it.' } },
    { id: 'penunjukan', nama: { id: 'Surat penunjukan final', en: 'Final appointment letter' },
      pesan: { id: 'Surat Penunjukan Area sudah final. Perlindungan wilayah berlaku mulai sekarang.',
               en: 'the Area Appointment Letter is final. Territory protection applies from now on.' } },
    { id: 'adendum', nama: { id: 'Adendum skema final', en: 'Final scheme addendum' },
      pesan: { id: 'Adendum Skema Komisi sudah final dan berlaku mulai sekarang.', en: 'the Commission Scheme Addendum is final and applies from now on.' } },
  ] },
  { id: 'akun', nama: { id: 'Akun dan dashboard', en: 'Account and dashboard' }, langkah: [
    { id: 'akun_minta_data', nama: { id: 'Minta data akun utama', en: 'Request main account details' },
      pesan: { id: 'untuk membuat akun utama area, mohon dikirimkan:\n• Nama lengkap PIC utama\n• Nomor HP aktif\n• Alamat kantor area\n• Email untuk login dan dashboard',
               en: 'to create the main area account, please send us:\n• Full name of the main PIC\n• Active phone number\n• Area office address\n• Email for login and dashboard' } },
    { id: 'akun', nama: { id: 'Akun utama dibuat', en: 'Main account created' },
      pesan: { id: 'akun utama area sudah dibuat. Detail login dikirim ke email terdaftar.', en: 'the main area account is ready. Login details were sent to the registered email.' } },
    { id: 'looker', nama: { id: 'Dashboard rekonsiliasi aktif', en: 'Reconciliation dashboard live' },
      pesan: { id: 'dashboard rekonsiliasi (Looker Studio) sudah aktif. Tautannya dikirim ke email terdaftar.', en: 'the reconciliation dashboard (Looker Studio) is live. The link was sent to the registered email.' } },
  ] },
  { id: 'materi', nama: { id: 'Materi marketing', en: 'Marketing materials' }, langkah: [
    { id: 'am_brand', nama: { id: 'Data campaign per merek', en: 'Campaign data by brand' }, tautan: 'https://dokumen.contoh.demo/campaign-merek' },
    { id: 'am_area', nama: { id: 'Data campaign per area', en: 'Campaign data by area' }, tautan: 'https://dokumen.contoh.demo/campaign-area' },
    { id: 'am_panduan', nama: { id: 'Panduan dasar dan rencana bulanan', en: 'Starter guide and monthly plan' }, tautan: 'https://dokumen.contoh.demo/panduan-dasar' },
    { id: 'am_flyer', nama: { id: 'Flyer A4 siap cetak', en: 'Print-ready A4 flyer' }, tautan: 'https://canva.contoh.demo/flyer-a4' },
    { id: 'am_story', nama: { id: 'Template story 9:16', en: '9:16 story template' }, tautan: 'https://canva.contoh.demo/template-story' },
    { id: 'am_presentasi', nama: { id: 'Materi presentasi', en: 'Presentation deck' }, tautan: 'https://canva.contoh.demo/materi-presentasi' },
    { id: 'am_sop', nama: { id: 'SOP media sosial', en: 'Social media SOP' }, tautan: 'https://dokumen.contoh.demo/sop-sosmed' },
    { id: 'am_banner', nama: { id: 'Penawaran banner dan X-banner', en: 'Banner and X-banner offer' }, tautan: 'https://canva.contoh.demo/x-banner' },
  ] },
  { id: 'jalan', nama: { id: 'Operasional', en: 'Operations' }, langkah: [
    { id: 'plan', nama: { id: 'Rencana strategi bulanan', en: 'Monthly strategy plan' },
      pesan: { id: 'di Panduan Dasar ada template rencana strategi bulanan. Yuk kita isi bersama, supaya arah area bulan ini jelas.',
               en: 'the Starter Guide includes a monthly strategy plan template. Let us fill it in together so this month has a clear direction.' } },
    { id: 'jalan', nama: { id: 'Operasional berjalan', en: 'Operations running' },
      pesan: { id: 'selamat, semua syarat sudah lengkap dan operasional area resmi berjalan. Kami siap membantu kapan pun dibutuhkan.',
               en: 'congratulations, everything is complete and area operations are officially running. We are here whenever you need support.' } },
  ] },
];

export const LANGKAH = FASE.flatMap((f) => f.langkah.map((l) => ({ ...l, fase: f.id })));

const KATA = {
  id: { halo: 'Halo', banyak: 'izin memberi kabar beberapa hal sekaligus:', materi: 'berikut akses materi marketing:', satu: 'berikut akses untuk', simpan: 'Bisa langsung dibuka dan disimpan.', tutup: 'Bila ada yang ingin ditanyakan, balas saja di sini.' },
  en: { halo: 'Hello', banyak: 'a few updates in one message:', materi: 'here are your marketing materials:', satu: 'here is the access to', simpan: 'You can open and save them right away.', tutup: 'If you have any questions, just reply here.' },
};
const besar = (t) => t.charAt(0).toUpperCase() + t.slice(1);

/* Menyusun satu pesan WhatsApp dari langkah yang dipilih. Teksnya memakai format WhatsApp (*tebal*). */
export function susunPesan(nama, idTerpilih, bahasa) {
  const k = KATA[bahasa], pilih = LANGKAH.filter((l) => idTerpilih.includes(l.id));
  if (!pilih.length) return '';
  const sapa = `${k.halo} *${nama}*, `;
  if (pilih.length === 1) {
    const l = pilih[0];
    return sapa + (l.pesan ? l.pesan[bahasa] : `${k.satu} *${l.nama[bahasa]}*:\n${l.tautan}\n\n${k.simpan}`);
  }
  // Hanya materi: cukup satu kalimat pembuka, tanpa judul bagian.
  if (pilih.every((l) => l.tautan)) return `${sapa}${k.materi}\n\n${pilih.map((l) => `• ${l.nama[bahasa]}\n  ${l.tautan}`).join('\n')}\n\n${k.tutup}`;
  const bagian = FASE.map((f) => {
    const isi = pilih.filter((l) => l.fase === f.id);
    if (!isi.length) return '';
    const baris = isi.map((l) => (l.pesan ? besar(l.pesan[bahasa]) : `• ${l.nama[bahasa]}\n  ${l.tautan}`)).join('\n');
    return `*${f.nama[bahasa]}*\n${f.id === 'materi' ? besar(k.materi) + '\n' : ''}${baris}`;
  }).filter(Boolean);
  return `${sapa}${k.banyak}\n\n${bagian.join('\n\n')}\n\n${k.tutup}`;
}
