/* Data contoh Legal Tools. Mesinnya bersama: mkt/assets/js/demo-db.js */
import { buatDemoDb } from '../../../assets/js/demo-db.js';

export const {
  initializeApp, getAuth, signInAnonymously, getDatabase, serverTimestamp,
  ref, child, onValue, get, set, update, remove, push,
} = buatDemoDb({
  kunci: 'porto_mkt_legal_db_v1',
  benih: { documents: new URL('../data/documents_seed.json', import.meta.url).href },
});
