/* Data contoh modul Mitra (tracker dan SOP Canvassing). Mesinnya bersama: mkt/assets/js/demo-db.js */
import { buatDemoDb } from '../../assets/js/demo-db.js';

const berkas = (nama) => new URL('../json/' + nama, import.meta.url).href;

export const {
  initializeApp, getAuth, signInAnonymously, getDatabase, serverTimestamp,
  ref, child, onValue, get, set, update, remove, push, pulihkan,
} = buatDemoDb({
  // v2: isi data contoh diperbarui (nama dua bahasa, langkah lengkap)
  kunci: 'porto_mkt_mitra_db_v2',
  benih: {
    mitra_tracker: berkas('mitra_tracker_dummy.json'),
    mitra_referral: berkas('mitra_referral_dummy.json'),
  },
});
