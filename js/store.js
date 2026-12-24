// 資料層：每個設定先存在這台裝置（localStorage）。
// 登入 Google 後，複習進度（SYNC_KEYS）會同步到 Firestore 的 users/{uid}/progress/main，
// Firestore 內建離線快取，離線時的修改會在連線後自動上傳。
import { firebaseConfig as cloudConfig } from './config.js';

// 本機開發預覽：http://localhost:5173/?local 會改用本機模式（不連 Firebase）
const forceLocal = ['localhost', '127.0.0.1'].includes(location.hostname) && new URLSearchParams(location.search).has('local');
const firebaseConfig = forceLocal ? null : cloudConfig;
const FB_VERSION = '10.14.1';
const PREFIX = 'interviewapp:';

// 會同步到雲端的資料；外觀、目前分頁等只存在這台裝置
// tr：中英互翻、co：公司題默寫、days：每天完成了哪些任務
export const SYNC_KEYS = ['known', 'weak', 'srs', 'ans', 'chk', 'mc', 'exams', 'seen', 'tr', 'co', 'days'];
const LISTS = ['known', 'weak', 'chk', 'seen'];          // 這幾項是清單，其他是「編號 → 內容」

export const status = {
  mode: firebaseConfig ? 'cloud' : 'local',
  ready: !firebaseConfig,
  user: null,
  pending: false,
  online: navigator.onLine,
  error: '',
};

const mem = {};
const listeners = new Set();
export const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
const emit = (keys) => listeners.forEach(fn => fn(keys));

// 舊版第一次登入時，會把空的清單存成 {}，讀到時當作沒有資料
const clean = (k, v, d) => (LISTS.includes(k) && !Array.isArray(v) ? d : v);
export function get(k, d) {
  try { const v = localStorage.getItem(PREFIX + k); if (v != null) return clean(k, JSON.parse(v), d); } catch (e) { /* 無法使用 localStorage 時改用記憶體 */ }
  return k in mem ? mem[k] : d;
}
function setLocal(k, v) {
  mem[k] = v;
  try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); } catch (e) { /* 同上 */ }
}
export function set(k, v) {
  setLocal(k, v);
  if (fb && uid && merged && SYNC_KEYS.includes(k)) queue(k, v);
}

addEventListener('online', () => { status.online = true; emit(['status']); });
addEventListener('offline', () => { status.online = false; emit(['status']); });

let fb = null, uid = null, unsub = null, merged = false, dirty = {}, timer = null;
const ref = () => fb.fs.doc(fb.db, 'users', uid, 'progress', 'main');
const onErr = (e) => { console.error(e); status.error = e.code || e.message || String(e); emit(['status']); };

function queue(k, v) {
  dirty[k] = v;
  status.pending = true;
  emit(['status']);
  clearTimeout(timer);
  timer = setTimeout(flush, 600);
}
function flush() {
  if (!fb || !uid || !Object.keys(dirty).length) return;
  const patch = { ...dirty, updatedAt: fb.fs.serverTimestamp() };
  dirty = {};
  // 不 await：離線時要等連線才完成，本機快取已經先更新
  fb.fs.setDoc(ref(), patch, { merge: true }).catch(onErr);
}
addEventListener('pagehide', flush);
document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });

// 第一次登入時，把這台裝置登入前的進度和雲端合併，兩邊都不會被蓋掉
export function mergeFirst(remote) {
  const out = {};
  for (const k of SYNC_KEYS) {
    const l = get(k, undefined), r = clean(k, remote[k], undefined);
    if (LISTS.includes(k)) out[k] = [...new Set([...(r || []), ...(l || [])])];
    else {
      const o = { ...(l || {}) };
      for (const [kk, vv] of Object.entries(r || {})) if (vv !== '' && vv != null) o[kk] = vv;
      out[k] = o;
    }
  }
  // 同一天在兩台裝置各做了幾項任務，合在一起算
  for (const [d, v] of Object.entries(get('days', {}))) out.days[d] = { ...v, ...out.days[d] };
  // 兩台裝置對同一個單字記錄不同時，看複習排程：第 0 級代表最近答錯，算不熟；其他算記住
  const k = new Set(out.known), w = new Set(out.weak), missed = e => out.srs[e]?.[0] === 0;
  out.known = out.known.filter(e => !w.has(e) || !missed(e));
  out.weak = out.weak.filter(e => !k.has(e) || missed(e));
  return out;
}

// 比對內容時不管欄位順序（雲端傳回來的順序會不同，不代表有變動）
const flat = v => JSON.stringify(v, (_, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => (a < b ? -1 : 1))) : x));

function listen() {
  unsub = fb.fs.onSnapshot(ref(), { includeMetadataChanges: true }, (snap) => {
    status.pending = snap.metadata.hasPendingWrites || Object.keys(dirty).length > 0;
    if (!merged) {
      if (!snap.exists() && snap.metadata.fromCache) { emit(['status']); return; } // 等伺服器回覆再合併
      merged = true;
      const m = mergeFirst(snap.exists() ? snap.data() : {});
      SYNC_KEYS.forEach(k => setLocal(k, m[k]));
      fb.fs.setDoc(ref(), { ...m, updatedAt: fb.fs.serverTimestamp() }, { merge: true }).catch(onErr);
      emit([...SYNC_KEYS, 'status']);
      return;
    }
    if (snap.metadata.hasPendingWrites || !snap.exists()) { emit(['status']); return; } // 自己剛寫入的回音
    const d = snap.data(), changed = [];
    for (const k of SYNC_KEYS) {
      if (!(k in d) || k in dirty) continue;
      if (flat(d[k]) !== flat(get(k, null))) { setLocal(k, d[k]); changed.push(k); }
    }
    emit([...changed, 'status']);
  }, onErr);
}

export async function init() {
  if (!firebaseConfig) { emit(['status']); return; }
  const base = `https://www.gstatic.com/firebasejs/${FB_VERSION}/`;
  try {
    const [appMod, authMod, fs] = await Promise.all([
      import(base + 'firebase-app.js'),
      import(base + 'firebase-auth.js'),
      import(base + 'firebase-firestore.js'),
    ]);
    const app = appMod.initializeApp(firebaseConfig);
    const db = fs.initializeFirestore(app, {
      localCache: fs.persistentLocalCache({ tabManager: fs.persistentMultipleTabManager() }),
    });
    const auth = authMod.getAuth(app);
    fb = { fs, authMod, db, auth };
    authMod.getRedirectResult(auth).catch(onErr);
    authMod.onAuthStateChanged(auth, (user) => {
      flush();
      if (unsub) { unsub(); unsub = null; }
      status.user = user;
      status.ready = true;
      status.pending = false;
      uid = user ? user.uid : null;
      merged = false;
      if (user) listen();
      emit(['status']);
    });
  } catch (e) {
    status.mode = 'local';
    status.ready = true;
    onErr(new Error('雲端元件載入失敗，先用本機模式'));
  }
}

export async function signIn() {
  const { authMod, auth } = fb;
  const provider = new authMod.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  try {
    await authMod.signInWithPopup(auth, provider);
  } catch (e) {
    if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') {
      await authMod.signInWithRedirect(auth, provider);
    } else if (e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') {
      throw e;
    }
  }
}
export const signOut = () => { flush(); return fb && fb.authMod.signOut(fb.auth); };
