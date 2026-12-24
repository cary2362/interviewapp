// 桃勤面試複習：畫面與互動
import * as St from './store.js';
import { today as dayNo, next, plan, right, NEW_A_DAY, STEP, dayMc, answerMc, missedMc, MC_A_DAY, streak } from './srs.js';
import { initMock, redrawMock, matchSvc, testing } from './mock.js';
import { initInterview, openPractice, words, WPM } from './interview.js';
import { initDrill, redrawDrill, recordCo, trDone, coDone } from './drill.js';
import { pick, paint, leave, enter, fresh, pop, shake, flip, fold, collapse, countUp, rollTo, beam, reduced, smooth, hist, openSheet, closeSheet, ask, toast } from './ui.js';
import { SERVICES, AIR, AIR_NOTE, REG, VOC, CATS, SENT, PA, NATO, NUMS, QS, ASKS, CHECK, MCQ, PARA, SNAP } from './data.js';

const VERSION = '2.0.0';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const P = {
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  company: 'M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M8 7h4M8 11h4M8 15h4M2 21h20',
  chat: 'M4 5h16v11H9l-5 4zM8 9h8M8 12h5',
  book: 'M4 4h6a3 3 0 0 1 2 1v15a3 3 0 0 0-2-1H4zM20 4h-6a3 3 0 0 0-2 1v15a3 3 0 0 1 2-1h6z',
  edit: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',
  swap: 'M4 8h14l-4-4M20 16H6l4 4',
  list: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01',
  mic: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6',
  ok: 'M5.5 12.5l4.2 4.2L18.5 8',
  refresh: 'M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7',
  speak: 'M4 9h4l5-4v14l-5-4H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12',
  star: 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z',
  sun: 'M12 7.5a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9zM12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8',
  moon: 'M20.5 13.5A8.5 8.5 0 1 1 10.5 3.5a6.8 6.8 0 0 0 10 10z',
  ext: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
  cloud: 'M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 8.5a4.8 4.8 0 0 1-.5 9.5z',
  tower: 'M9 21l1-10h4l1 10M7 11h10M8 11l-1-4h10l-1 4M12 3v4M7 21h10',
  plane: 'M21 15l-8-3V6.5a1.5 1.5 0 0 0-3 0V12l-8 3v2l8-1.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-3.5l8 1.5z',
  person: 'M12 3.5a2 2 0 1 1 0 4a2 2 0 0 1 0-4zM7 21l1.5-7L6 12.5 7.6 9.4A2 2 0 0 1 9.4 8.3h5.2a2 2 0 0 1 1.8 1.1L18 12.5 15.5 14 17 21M10 14h4',
  seat: 'M7 3v10a2 2 0 0 0 2 2h7l2 6M7 13l-2 8M10 15v6M11 9h6',
  bag: 'M5 8h14v12H5zM9 8V5h6v3M9 12v5M15 12v5',
  box: 'M3 9l9-5 9 5v11H3zM3 9h18M8 13h8M8 16.5h8',
  boxes: 'M3 13h8v8H3zM13 13h8v8h-8zM8 4h8v8H8z',
  wrench: 'M15 3.5a5 5 0 0 0-4.6 6.9L3.5 17.3V20.5h3.2l6.9-6.9A5 5 0 0 0 20.5 9l-3 3-3-1-1-3z',
  ticket: 'M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM9.5 7v10',
};
const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- 語音 ---------- */
let voices = [], rate = St.get('rate', 1);
const loadV = () => { try { voices = speechSynthesis.getVoices(); } catch (e) { voices = []; } };
if ('speechSynthesis' in window) { loadV(); speechSynthesis.onvoiceschanged = loadV; }
let talkT;
// btn：正在念的按鈕會亮起來，念完熄掉
const say = (t, r = rate, btn = null) => {
  if (!('speechSynthesis' in window)) { toast('此瀏覽器不支援語音朗讀', { kind: 'warn' }); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = r;
  const v = voices.find(v => /en[-_]US/i.test(v.lang) && /Google|Samantha|Jenny|Aria|Natural/i.test(v.name)) || voices.find(v => /en[-_]US/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang));
  if (v) u.voice = v;
  $$('.talk').forEach(x => x.classList.remove('talk')); clearTimeout(talkT);
  if (btn) {
    const off = () => btn.classList.remove('talk');
    btn.classList.add('talk'); u.onend = u.onerror = off;
    talkT = setTimeout(off, 2000 + t.length * 110);      // 有些瀏覽器不會通知念完了
  }
  speechSynthesis.speak(u);
};

/* ---------- 複習進度（會同步） ---------- */
let known, weak, srs, chk, ans, mcAns, days;
// 以前就標記過的單字也排進複習：不熟的今天就考，記住的分散在接下來五天
const fillSrs = () => {
  const d = dayNo(); let i = 0, add = false;
  weak.forEach(e => { if (!srs[e]) { srs[e] = [0, d, 0]; add = true; } });
  known.forEach(e => { if (!srs[e]) { srs[e] = [1, d + 1 + i++ % 5, 0]; add = true; } });
  if (add) St.set('srs', srs);
};
const loadState = () => {
  known = new Set(St.get('known', [])); weak = new Set(St.get('weak', [])); srs = St.get('srs', {});
  fillSrs();
  chk = new Set(St.get('chk', [])); ans = St.get('ans', {}); days = St.get('days', {});
  // 舊版只記選了哪個選項：當時答錯的當作「之前答錯」，會再出現
  mcAns = Object.fromEntries(Object.entries(St.get('mc', {})).filter(([i, v]) => MCQ[i] && v != null).map(([i, v]) => [i, Array.isArray(v) ? v : [v, 0, v === MCQ[i].a ? 0 : 1]]));
};
loadState();
const saveV = () => { St.set('known', [...known]); St.set('weak', [...weak]); St.set('srs', srs); };
// 記錄一個單字答對或答錯，並排好下次複習的日子；回傳的函式可以取消這次記錄
const grade = (e, ok) => {
  const was = [srs[e], known.has(e), weak.has(e)];
  srs[e] = next(srs[e], ok);
  known[ok ? 'add' : 'delete'](e); weak[ok ? 'delete' : 'add'](e);
  saveV();
  if (!todo().all.length) did('w');                       // 今天要複習的都做完了
  return () => {
    if (was[0]) srs[e] = was[0]; else delete srs[e];
    known[was[1] ? 'add' : 'delete'](e); weak[was[2] ? 'add' : 'delete'](e);
    saveV();
  };
};
if (!St.get('seen', null)) St.set('seen', SNAP.map(n => n.id));

/* ---------- 主題 ---------- */
const mq = matchMedia('(prefers-color-scheme: dark)');
const curTheme = () => St.get('theme', null) || (mq.matches ? 'dark' : 'light');
const applyTheme = () => {
  const t = curTheme();
  document.documentElement.dataset.theme = t;
  $$('.themebtn svg').forEach(s => { s.innerHTML = `<path d="${t === 'dark' ? P.sun : P.moon}"/>`; });
  $$('.themebtn').forEach(b => b.setAttribute('aria-label', t === 'dark' ? '切換為淺色' : '切換為深色'));
  $('#themeColor').content = t === 'dark' ? '#080d19' : '#eaf0fa';
};
$$('.themebtn').forEach(b => b.addEventListener('click', () => {
  const n = curTheme() === 'dark' ? 'light' : 'dark';
  St.set('theme', n);
  if (document.startViewTransition && !reduced()) document.startViewTransition(applyTheme).ready.catch(() => {}); else applyTheme();      // 整頁淡淡地換色
  toast(n === 'dark' ? '深色模式' : '淺色模式');
}));
mq.addEventListener?.('change', () => { if (!St.get('theme', null)) applyTheme(); });

/* ---------- 導覽 ---------- */
const VIEWS = ['home', 'practice', 'vocab', 'interview', 'company'];
const ALIAS = { news: ['company', 'news'] };          // 公告併進「公司」後，舊的網址和按鈕照樣能用
let cur = '';            // 目前分頁
const pos = {};          // 每個分頁捲到哪裡，切回來時接著看
// 點到的篩選標籤捲到中間，旁邊還有什麼選項才看得到
const center = b => { const w = b.parentElement; w.scrollTo({ left: b.offsetLeft - (w.clientWidth - b.offsetWidth) / 2, behavior: smooth() }); };
// 畫面上看得到的區塊（只替這些播動畫，長清單才不會卡）
const parts = w => [...w.children].flatMap(e => e.matches('[data-pane]') ? (e.hidden ? [] : [...e.children]) : [e])
  .filter(e => { const r = e.getBoundingClientRect(); return r.height && r.bottom > 0 && r.top < innerHeight; });
// move：使用者自己點的，新內容從旁邊滑進來，並回到內容開頭
const setSeg = (v, s, move) => {
  const w = $('#v-' + v), bar = $('.seg[role=tablist]', w), b = bar && $(`button[data-s="${s}"]`, bar);
  if (!b) return;
  const old = $('button.on', bar), bs = $$('button', bar), to = $(`[data-pane="${s}"]`, w);
  const dir = move && old ? Math.sign(bs.indexOf(b) - bs.indexOf(old)) : 0;
  pick(bar, b); St.set('seg-' + v, s);
  if (cur && s === 'news') renderNews();
  if (!dir) {
    $$('[data-pane]', w).forEach(p => { p._leave?.(); p.hidden = p !== to; });
    if (move) window.scrollTo({ top: 0, behavior: smooth() });
    return;
  }
  const from = $(`[data-pane="${old.dataset.s}"]`, w);
  leave(from, dir, () => { from.hidden = true; });
  to._leave?.(); to.hidden = false;
  const head = $('.top', w), y = head.offsetTop + head.offsetHeight - parseFloat(getComputedStyle(bar).top);
  if (scrollY > y) window.scrollTo(0, y);
  enter(parts(to), dir);
};
// 底部分頁的膠囊：滑到目前分頁（第一次直接定位，之後才有動畫）
const moveInk = () => {
  const ink = $('#tabInk'), b = $('.tabbar button.on');
  if (!ink || !b) return;
  ink.style.width = b.offsetWidth + 'px';
  ink.style.transform = `translateX(${b.offsetLeft}px)`;
  if (!ink.classList.contains('go')) requestAnimationFrame(() => requestAnimationFrame(() => ink.classList.add('go')));
};
window.addEventListener('resize', moveInk);
document.fonts?.ready.then(moveInk);
// seg：同時切到哪一段；at：直接捲到哪個元素；top：從頭看（不接續上次的位置）
const go = (v, { seg, at, top } = {}) => {
  if (ALIAS[v]) [v, seg] = ALIAS[v];
  if (!VIEWS.includes(v)) v = 'home';
  const next = $('#v-' + v);
  if (v === cur) {                       // 再點一次目前分頁＝回到頂端
    if (at) { if (seg) setSeg(v, seg); at.scrollIntoView({ block: 'start', behavior: smooth() }); }
    else if (seg) setSeg(v, seg, true); else window.scrollTo({ top: 0, behavior: smooth() });
    return;
  }
  const prev = cur && $('#v-' + cur), dir = cur ? Math.sign(VIEWS.indexOf(v) - VIEWS.indexOf(cur)) : 0;
  if (prev) { pos[cur] = scrollY; leave(prev, dir, () => prev.classList.remove('on')); }
  next._leave?.(); next.classList.add('on'); cur = v;
  $$('.tabbar button').forEach(b => { const on = b.dataset.v === v; b.classList.toggle('on', on); if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  moveInk();
  hist(() => { if (location.hash !== '#' + cur) history.replaceState(null, '', '#' + cur); });
  if (seg) setSeg(v, seg);
  if (v === 'home') renderHome(true);
  if (newsOn()) renderNews();
  if (at) at.scrollIntoView({ block: 'start' }); else window.scrollTo(0, top || seg ? 0 : pos[v] || 0);
  enter(parts(next), dir);
};
$$('.tabbar button').forEach(b => b.addEventListener('click', () => go(b.dataset.v)));
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) go(g.dataset.go, { seg: g.dataset.seg, top: true }); });
$$('.seg[role=tablist]').forEach(sg => {
  const v = sg.closest('.view').id.slice(2), bs = $$('button', sg), last = St.get('seg-' + v, '');
  bs.forEach(b => b.setAttribute('role', 'tab'));
  sg.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setSeg(v, b.dataset.s, true); });
  setSeg(v, bs.some(b => b.dataset.s === last) ? last : bs[0].dataset.s);
});
window.addEventListener('hashchange', () => { if (location.hash.slice(1) !== cur) go(location.hash.slice(1)); });
// 打開筆試練習的某一項並捲過去；模擬筆試進行中時，其他練習是藏起來的
const drill = el => {
  if (testing()) { go('practice', { seg: 'write', top: true }); toast('模擬筆試還沒結束，結束後才能做其他練習', { kind: 'warn' }); return; }
  el.open = true; el.classList.remove('shut');
  go('practice', { seg: 'write', at: el });
};
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) say(b.dataset.say, rate, b); });

/* ---------- 帳號同步：右上角的小膠囊，點開看細節和登入 ---------- */
const acctInfo = () => {
  const s = St.status, err = s.error ? `（${s.error}）` : '';
  if (s.mode === 'local') return { k: 'off', t: '本機', h: '本機模式', p: '進度只存在這台裝置。' + err };
  if (!s.ready) return { k: 'pending', t: '連線中', h: '連線中…', p: '正在確認登入狀態。' + err };
  if (!s.user) return { k: 'in', t: '登入', h: '登入後自動同步', p: '單字進度、題庫回答、準備清單和今日任務，會在手機和電腦之間同步。' + err };
  const who = s.user.email || s.user.displayName || '';
  if (!s.online) return { k: 'off', t: '離線', h: '離線中', p: `${who}，連線後會自動上傳。` + err };
  return s.pending ? { k: 'pending', t: '同步中', h: '同步中…', p: who + err } : { k: 'ok', t: '已同步', h: '已同步到雲端', p: who + err };
};
const acctHtml = () => {
  const i = acctInfo(), s = St.status;
  return `<h2>${esc(i.h)}</h2><p class="sub">${esc(i.p)}</p>${s.mode === 'cloud' && s.ready ? (s.user ? '<button class="btn s" id="signoutBtn">登出</button>' : '<button class="btn" id="signinBtn">用 Google 登入</button>') : ''}<p class="note" style="margin:16px 0 0">版本 ${VERSION}</p>`;
};
function renderAcct() {
  const i = acctInfo(), b = $('#acctBtn');
  b.className = 'sync ' + i.k; b.setAttribute('aria-label', `帳號與同步：${i.h}`);
  $('#acctT').textContent = i.t;
  const box = $('#acctBox'); if (box) paint(box, acctHtml());
}
$('#acctBtn').addEventListener('click', () => { openSheet('<div id="acctBox"></div>'); renderAcct(); });
document.addEventListener('click', async e => {
  if (e.target.closest('#signinBtn')) { try { await St.signIn(); if (St.status.user) closeSheet(); } catch (err) { toast('登入失敗：' + (err.code || err.message), { kind: 'warn' }); } }
  if (e.target.closest('#signoutBtn')) {
    if (!await ask({ title: '要登出嗎？', message: '進度會留在這台裝置，下次登入時再和雲端合併。', ok: '登出', danger: true })) return;
    closeSheet(); await St.signOut(); toast('已登出，進度仍保留在這台裝置');
  }
});

/* ---------- 今日任務 ---------- */
// did() 記下「今天做過」，之後重新作答或多學幾個字，也不會變回沒完成
const dayQ = () => QS[dayNo() % QS.length];              // 今天開口答的那一題，手機和電腦看到的是同一題
const TASKS = [
  { k: 'w', i: 'book', t: '複習單字', live: () => !todo().all.length, s: () => { const r = todo(); return r.all.length ? `到期 ${r.due.length} 個，新單字 ${r.fresh.length} 個` : `明天有 ${r.tomorrow} 個要複習`; }, go: () => { go('vocab', { seg: 'words', top: true }); if (todo().all.length) startReview(); } },
  { k: 'mc', i: 'list', t: '英文選擇題', live: () => mcScore().n === MC_A_DAY, s: () => { const { n, sc } = mcScore(); return n === MC_A_DAY ? `答對 ${sc} / ${MC_A_DAY}` : n ? `已作答 ${n} / ${MC_A_DAY}` : `今天的 ${MC_A_DAY} 題`; }, go: () => drill($('#a-mc')) },
  { k: 'tr', i: 'swap', t: '中英互翻', live: () => trDone() === 2, s: () => (trDone() === 1 ? '還差一句' : '中翻英、英翻中各一句'), go: () => drill($('#a-tr')) },
  { k: 'co', i: 'edit', t: '公司題默寫', live: coDone, s: () => '一題，自動對答案', go: () => drill($('#a-co')) },
  { k: 'sp', i: 'mic', t: '開口答一題', live: () => false, s: () => dayQ().q, go: () => openPractice(dayQ().id) },
];
const isDone = t => !!days[dayNo()]?.[t.k] || t.live();
const doneN = () => TASKS.filter(isDone).length;
let shown = 0, cheer = false;                             // 大卡上目前的數字、下次回到總覽要不要繞一圈光
function did(k, msg = '') {
  const d = dayNo();
  if (!days[d]?.[k]) {
    days[d] = { ...days[d], [k]: 1 }; St.set('days', days);
    const n = doneN(); cheer = true;
    toast(n === TASKS.length ? '今天的任務全部完成了！' : `${msg || `「${TASKS.find(t => t.k === k).t}」完成`}，今天 ${n} / ${TASKS.length}`);
  }
  refresh();
}
// 進度變動後，更新練習頁的標題和總覽
function refresh() {
  $('#trScore').innerHTML = trDone() === 2 ? '<b class="ok">✓ 完成</b>' : `${trDone()} / 2`;
  $('#coScore').innerHTML = coDone() ? '<b class="ok">✓ 完成</b>' : '今天 1 題';
  if (cur === 'home') renderHome();
}

/* ---------- 總覽 ---------- */
// play：進入總覽時，數字才從舊的滾到新的
function renderHome(play) {
  const n = doneN(), pct = Math.round(n / TASKS.length * 100), run = streak(days);
  if (play || n !== shown) rollTo($('#tdN'), n, play && !cheer ? 0 : shown);
  shown = n;
  $('#fly').style.setProperty('--p', pct); $('#fly').setAttribute('aria-label', `今天完成 ${pct}%`);
  $('#tdP').textContent = pct + '%';
  paint($('#tdC'), `<span>${run ? `連續 ${run} 天` : '今天開始累積天數'}</span><span>單字記住 ${known.size} 個</span>`);
  if (cheer) { cheer = false; beam($('#hero')); }
  paint($('#tasks'), TASKS.map(t => { const ok = isDone(t); return `<button class="tk ${ok ? 'ok' : ''}" data-tk="${t.k}"><span class="tki">${ic(ok ? 'ok' : t.i)}</span><span class="tkt"><b>${t.t}</b><small>${esc(t.s())}</small></span><span class="tkg">${ok ? '再練習' : '開始'}</span></button>`; }).join(''));
  const wrote = QS.filter(q => (ans[q.id] || '').trim()).length, exams = Object.values(St.get('exams', {}));
  const cell = (k, l, v, max, sub) => `<button class="g qd" data-qd="${k}"><span>${l}</span><b>${v}${max ? `<small> / ${max}</small>` : ''}</b>${sub ? `<em>${sub}</em>` : `<s><i style="width:${v / max * 100}%"></i></s>`}</button>`;
  paint($('#quad'), cell('vocab', '單字記住', known.size, VOC.length) + cell('bank', '題庫寫好', wrote, QS.length)
    + cell('mock', '模擬筆試最高分', exams.length ? Math.max(...exams.map(x => x.s)) : '–', 0, exams.length ? `考過 ${exams.length} 次` : '還沒考過') + cell('list', '準備清單', chk.size, CHECK.length));
  paint($('#hn'), newsItems().slice(0, 3).map(newsRow).join(''));
}
$('#tasks').addEventListener('click', e => { const b = e.target.closest('[data-tk]'); if (b) TASKS.find(t => t.k === b.dataset.tk).go(); });
$('#quad').addEventListener('click', e => {
  const k = e.target.closest('[data-qd]')?.dataset.qd;
  if (k === 'vocab') go('vocab', { seg: 'words', top: true });
  if (k === 'bank') go('interview', { seg: 'bank', top: true });
  if (k === 'mock') go('practice', { seg: 'write', top: true });
  if (k === 'list') go('interview', { seg: 'flow', at: $('#checklist').closest('.g') });
});
// 打開題庫裡的某一題，並亮一下
const openQ = id => {
  const el = $(`details[data-id="${id}"]`);
  el.open = true; el.classList.remove('hit', 'shut');
  go('interview', { seg: 'bank', at: el });
  el.classList.add('hit');
};
$('#qList').addEventListener('animationend', e => { if (e.animationName === 'hit') e.target.classList.remove('hit'); });

/* ---------- 公司：理念 ---------- */
let recite = false;
$('#reciteBtn').addEventListener('click', () => {
  recite = !recite;
  $('#ideaBox').classList.toggle('recite', recite);
  $$('#ideaBox .m').forEach(m => m.classList.remove('show'));
  $('#reciteBtn').textContent = recite ? '關閉' : '開啟';
  toast(recite ? '點模糊處對答案' : '已關閉背誦模式');
});
$('#ideaBox').addEventListener('click', e => { const m = e.target.closest('.m'); if (recite && m) m.classList.toggle('show'); });

/* ---------- 公司：九大服務 ---------- */
$('#svcGrid').innerHTML = SERVICES.map((s, i) => `<button class="${s.me ? 'me' : ''}" data-svc="${i}">${ic(s.i)}<span>${s.n}</span><small>${s.me ? '應徵單位' : s.e.split(' (')[0]}</small></button>`).join('');
$('#svcGrid').addEventListener('click', e => {
  const b = e.target.closest('[data-svc]'); if (!b) return;
  const s = SERVICES[+b.dataset.svc];
  openSheet(`<div class="svch ${s.me ? 'me' : ''}">${ic(s.i)}<h2>${s.n}</h2><small>${esc(s.e)}</small>${s.me ? '<span class="tag o">應徵單位</span>' : ''}</div><p>${esc(s.d)}</p><h3>主要服務項目</h3><ul>${s.it.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p style="margin-top:14px"><a class="btn s" href="https://www.tias.com.tw/services/${s.u}" target="_blank" rel="noopener">${ic('ext')}官網原文</a></p>`, null, b);
});
$('#drillBtn').addEventListener('click', () => {
  openSheet(`<h2>默寫九大服務</h2><p class="sub">不用照順序，寫出越多越好（筆試至少要能寫 5 項）。</p><div id="drill">${SERVICES.map((_, i) => `<input type="text" aria-label="第 ${i + 1} 項" placeholder="第 ${i + 1} 項" style="margin-bottom:8px">`).join('')}</div><button class="btn" id="drillChk">對答案</button><div id="drillRes" style="margin-top:14px"></div>`);
  $('#drill').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) (e.target.nextElementSibling || $('#drillChk')).focus(); });      // 按 Enter 跳下一格
  $('#drillChk').addEventListener('click', () => {
    const ins = $$('#drill input'), got = matchSvc(ins.map(x => x.value)), hit = new Set(got.filter(i => i > -1));
    ins.forEach((inp, j) => {
      inp.className = !inp.value.trim() ? '' : got[j] > -1 ? 'good' : 'bad';
      if (inp.className === 'bad') shake(inp);
    });
    $('#drillRes').innerHTML = `<p class="quote">${hit.size} / 9</p><ul class="list">${SERVICES.map((s, i) => `<li class="${hit.has(i) ? 'ok' : 'no'}">${hit.has(i) ? '✓' : '✗'} ${s.n}</li>`).join('')}</ul>`;
    recordCo('svc', hit.size >= 5); redrawDrill();
    fresh($('#drillRes')); $('#drillRes').scrollIntoView({ block: 'nearest', behavior: smooth() });
  });
});

/* ---------- 公司：合作航空 ---------- */
const ACH = ['全部', '台灣', '日本', '韓國', '中港澳', '東南亞', '歐美中東', '貨運', '重點'];
let aF = '全部';
$('#aChips').innerHTML = ACH.map(c => `<button class="chip" data-a="${c}">${c}</button>`).join('');
const renderAir = () => {
  const q = $('#aq').value.trim().toLowerCase();
  const L = AIR.filter(a => (aF === '全部' || (aF === '貨運' ? a.t === 'c' : aF === '重點' ? AIR_NOTE[a.z] : REG(a.c) === aF)) && (!q || (a.z + a.e + a.code).toLowerCase().includes(q)));
  $$('#aChips .chip').forEach(c => c.classList.toggle('on', c.dataset.a === aF));
  $('#aCount').textContent = `${L.length} 家${aF === '全部' && !q ? '合作航空' : ''}`;
  const row = a => `<div class="al"><div class="code ${a.t === 'c' ? 'c' : ''}">${esc(a.code || '—')}</div><div><b>${esc(a.z)}</b> <span class="tag">${esc(a.c)}</span>${a.t === 'c' ? ' <span class="tag o">貨運</span>' : a.t === 'b' ? ' <span class="tag">商務航空</span>' : ''}<div class="e">${esc(a.e)}</div>${AIR_NOTE[a.z] ? `<div class="nt">${esc(AIR_NOTE[a.z])}</div>` : ''}</div></div>`;
  // 看全部時依地區收合；有搜尋或篩選就直接列出來
  const all = aF === '全部' && !q, group = r => { const G = L.filter(a => REG(a.c) === r); return G.length ? `<details class="q cat"><summary><span>${r}</span><span class="sub small">${G.length} 家</span></summary>${G.map(row).join('')}</details>` : ''; };
  paint($('#aList'), all ? [...new Set([...ACH, ...L.map(a => REG(a.c))])].map(group).join('') : L.map(row).join('') || '<p class="sub">找不到符合的航空公司</p>');
};
$('#aChips').addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) { aF = b.dataset.a; renderAir(); center(b); fresh($('#aList')); } });
$('#aq').addEventListener('input', renderAir);
let aqA = null, aqShow = false;
const aqDraw = () => {
  $('#aqCard').innerHTML = aqShow
    ? `<div><div class="sub small">${esc(aqA.e)}</div><div class="quote">${esc(aqA.z)}</div><div class="sub">${esc(aqA.c)}${aqA.code ? ' · 代碼 ' + esc(aqA.code) : ''}</div></div>`
    : `<div><div class="quote">${esc(aqA.e)}</div><div class="sub small">中文名稱是？點一下看答案</div></div>`;
};
const aqNext = () => { aqA = AIR[Math.floor(Math.random() * AIR.length)]; aqShow = false; $('#aqCard')._flip?.cancel(); aqDraw(); };
$('#aqNext').addEventListener('click', () => { aqNext(); enter([$('#aqCard')], 1); });
$('#aqCard').addEventListener('click', () => { aqShow = !aqShow; flip($('#aqCard'), aqDraw); });
aqNext(); renderAir();

/* ---------- 官網消息 ---------- */
const NEWS_URL = 'https://www.tias.com.tw/news';
const TAGS = { award: ['獎項肯定', 'o'], ops: ['營運作業', 'b'], esg: ['ESG 永續', 'gr'], life: ['公司活動', ''] };
const tagOf = t => /模範勞工|制服登場|中元|普渡|聖誕|尾牙/.test(t) ? 'life' : /獎|殊榮|榮獲|表揚|認證/.test(t) ? 'award' : /淨零|電動|關燈|公益|捐血|詐騙|永續|ESG/.test(t) ? 'esg' : /代理|作業|航班|春運|颱|卸載|空橋|班機|輪擋|接駁|堅守/.test(t) ? 'ops' : 'life';
let news = St.get('news', null), nF = 'all', nState = '', busy = false;
const newsItems = () => (news && news.items && news.items.length ? news.items : SNAP);
const isNew = n => !St.get('seen', []).includes(n.id);
const markSeen = ids => St.set('seen', [...new Set([...St.get('seen', []), ...ids])]);
const newsRow = n => { const tg = TAGS[tagOf(n.t)]; return `<button class="nw" data-nid="${esc(n.id)}"><div class="row" style="gap:8px"><span class="sub small">${esc(n.d)}</span><span class="tag ${tg[1]}">${tg[0]}</span>${isNew(n) ? '<span class="new">NEW</span>' : ''}</div><div class="t">${esc(n.t)}</div></button>`; };
const updDot = () => { const c = newsItems().filter(isNew).length; $$('[data-dot]').forEach(x => { x.textContent = c ? String(c) : ''; }); };
const newsOn = () => cur === 'company' && !$('#v-company [data-pane=news]').hidden;      // 正在看公告
const fmt = ts => { const d = new Date(ts); return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
async function getText(url, ms = 15000) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(url, { signal: c.signal }); if (!r.ok) throw new Error('HTTP ' + r.status); return await r.text(); } finally { clearTimeout(t); }
}
const idOf = u => u.replace(/\/+$/, '').split('/').pop();
function parseMd(md) {
  const out = [], re = /\[\s*(\d{4}-\d{2}-\d{2})\s*\]\s*\n+\s*\[([^\]\n]+)\]\((https?:\/\/www\.tias\.com\.tw\/news\/[^)\s]+)\)/g;
  let m; while ((m = re.exec(md))) out.push({ d: m[1], t: m[2].replace(/\s+/g, ' ').trim(), id: idOf(m[3]) });
  return out;
}
function parseHtml(h) {
  const d = new DOMParser().parseFromString(h, 'text/html');
  return $$('.NEWS_pp', d).map(p => { const a = $('a', p); return a ? { d: ($('.NEWS_pp_date', p)?.textContent || '').replace(/[[\]\s]/g, ''), t: a.textContent.replace(/\s+/g, ' ').trim(), id: idOf(a.getAttribute('href') || '') } : null; }).filter(Boolean);
}
async function fetchNews(manual) {
  if (busy) return;
  busy = true; nState = 'loading'; renderNewsStatus();
  let items = [];
  try { items = parseMd(await getText('https://r.jina.ai/' + NEWS_URL)); } catch (e) { items = []; }
  if (!items.length) { try { const j = JSON.parse(await getText('https://api.allorigins.win/get?url=' + encodeURIComponent(NEWS_URL))); items = parseHtml(j.contents || ''); } catch (e) { items = []; } }
  busy = false;
  if (items.length) {
    const before = new Set(newsItems().map(n => n.id));
    news = { items, at: Date.now() }; St.set('news', news); nState = 'ok';
    const add = items.filter(n => !before.has(n.id) && isNew(n)).length;
    if (manual) toast(add ? `有 ${add} 則新公告` : '已是最新'); else if (add) toast(`官網有 ${add} 則新公告`);
  } else { nState = 'fail'; if (manual) toast('暫時連不上，顯示上次的資料', { kind: 'warn' }); }
  renderNews();
  if (cur === 'home') renderHome();
}
function renderNewsStatus() {
  const st = $('#nsStatus'), sb = $('#nsSub');
  if (nState === 'loading') { st.textContent = '同步中…'; sb.textContent = '正在讀取官網最新消息'; }
  else if (nState === 'fail') { st.textContent = '暫時連不上官網'; sb.textContent = news ? `顯示 ${fmt(news.at)} 同步的資料` : '顯示 2026/12/15 存下的清單'; }
  else if (news) { st.textContent = '已同步官網'; sb.textContent = `上次更新 ${fmt(news.at)}，共 ${news.items.length} 則`; }
  else { st.textContent = '尚未同步'; sb.textContent = '按「更新」讀取官網'; }
  $('#nsRefresh').disabled = nState === 'loading'; $('#nsRefresh').setAttribute('aria-busy', nState === 'loading');
}
const NF = { all: '全部', new: '未讀', award: '獎項', ops: '營運', esg: 'ESG', life: '活動' };
function renderNews() {
  renderNewsStatus(); updDot();
  const all = newsItems(), aw = all.filter(n => tagOf(n.t) === 'award').slice(0, 3);
  paint($('#nsHi'), `<h2>面試可以提的近期亮點</h2><p class="sub small">從官網公告自動挑出「獎項肯定」類，回答「你對桃勤了解多少」時可以用。</p>` + (aw.length ? aw.map(newsRow).join('') : '<p class="sub">目前沒有獎項類公告</p>'));
  const cnt = k => k === 'all' ? all.length : k === 'new' ? all.filter(isNew).length : all.filter(n => tagOf(n.t) === k).length;
  const box = $('#nsChips');
  if (!box.children.length) box.innerHTML = Object.keys(NF).map(k => `<button class="chip" data-nf="${k}"></button>`).join('');
  [...box.children].forEach(b => { const k = b.dataset.nf; b.textContent = `${NF[k]} ${cnt(k)}`; b.classList.toggle('on', nF === k); });
  const L = all.filter(n => nF === 'all' || (nF === 'new' ? isNew(n) : tagOf(n.t) === nF));
  paint($('#nsList'), L.map(newsRow).join('') || '<p class="sub">沒有符合的公告</p>');
}
$('#nsChips').addEventListener('click', e => { const b = e.target.closest('[data-nf]'); if (b) { nF = b.dataset.nf; renderNews(); center(b); fresh($('#nsList')); } });
$('#nsRefresh').addEventListener('click', () => fetchNews(true));
$('#nsReadAll').addEventListener('click', () => {
  const before = St.get('seen', []);
  if (!newsItems().some(isNew)) { toast('沒有未讀的公告', { kind: 'warn' }); return; }
  markSeen(newsItems().map(n => n.id)); renderNews();
  toast('已全部標為已讀', { action: '復原', onAction: () => { St.set('seen', before); renderNews(); } });
});
const artCache = {};
function extract(md) {
  let s = md.split('Markdown Content:')[1] || md;
  const i = s.indexOf('\n## '); if (i > -1) s = s.slice(i);
  s = s.split('\n關於航勤')[0];
  return s.split(/\n\s*\n/).map(x => x.replace(/^#+\s*/, '').replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\s+/g, ' ').trim()).filter(x => x.length > 1).slice(1);
}
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-nid]'); if (!b) return;
  const n = newsItems().find(x => x.id === b.dataset.nid); if (!n) return;
  const url = 'https://www.tias.com.tw/news/' + n.id;
  markSeen([n.id]); updDot();
  const tg = TAGS[tagOf(n.t)];
  openSheet(`<div class="row"><span class="sub small">${esc(n.d)}</span><span class="tag ${tg[1]}">${tg[0]}</span></div><h2 style="margin-top:8px">${esc(n.t)}</h2><div class="article" id="art" data-id="${esc(n.id)}"><div aria-label="讀取內文中">${'<div class="sk"></div>'.repeat(6)}</div></div><p style="margin-top:14px"><a class="btn" href="${url}" target="_blank" rel="noopener">${ic('ext')}在官網閱讀</a></p>`,
    () => { if (newsOn()) renderNews(); if (cur === 'home') renderHome(); });
  const show = html => { const box = $('#art'); if (box?.dataset.id === n.id) { box.innerHTML = html; fresh(box); } };      // 已經改看另一則就不要蓋掉
  try {
    const ps = artCache[n.id] || (artCache[n.id] = extract(await getText('https://r.jina.ai/' + url, 20000)));
    show(ps.length ? ps.map(p => `<p>${esc(p)}</p>`).join('') : '<p class="sub">沒有讀到內文，請到官網閱讀。</p>');
  } catch (err) { show('<p class="sub">暫時讀不到內文，請點下方按鈕到官網閱讀。</p>'); }
});
const autoNews = () => { if (!news || Date.now() - news.at > 30 * 60e3) fetchNews(false); };
document.addEventListener('visibilitychange', () => { if (!document.hidden) autoNews(); });

/* ---------- 面試：準備清單、題庫 ---------- */
const renderChecklist = () => { $('#checklist').innerHTML = CHECK.map((c, i) => `<label class="check"><input type="checkbox" data-ck="${i}" ${chk.has(i) ? 'checked' : ''}><span>${esc(c)}</span></label>`).join(''); };
$('#checklist').addEventListener('change', e => { const i = +e.target.dataset.ck; if (e.target.checked) chk.add(i); else chk.delete(i); St.set('chk', [...chk]); });
renderChecklist();
$('#qList').innerHTML = QS.map((q, i) => `<details class="q ${(ans[q.id] || '').trim() ? 'done' : ''}" data-id="${q.id}"><summary><span class="qn">${i + 1}</span><span>${esc(q.q)}<br><span class="tag" style="margin-top:4px">${esc(q.s)}</span></span></summary><div class="qb"><dl><dt>考官想確認</dt><dd>${esc(q.w)}</dd><dt>回答方向</dt><dd>${esc(q.a)}</dd></dl><label class="small sub" for="a-${q.id}">我的回答（<span>自動儲存</span>）</label><textarea id="a-${q.id}" data-ans="${q.id}" placeholder="寫下你的版本，練習時念出來">${esc(ans[q.id] || '')}</textarea></div></details>`).join('');
const syncAnswers = () => {
  QS.forEach(q => {
    const t = $('#a-' + q.id); if (!t) return;
    if (document.activeElement !== t && t.value !== (ans[q.id] || '')) t.value = ans[q.id] || '';
    t.closest('details').classList.toggle('done', !!(ans[q.id] || '').trim());
  });
};
let saveT;
$('#qList').addEventListener('input', e => {
  const t = e.target.closest('[data-ans]'); if (!t) return;
  ans[t.dataset.ans] = t.value;
  t.closest('details').classList.toggle('done', !!t.value.trim());
  clearTimeout(saveT); saveT = setTimeout(() => {
    St.set('ans', ans);
    const s = $('span', t.previousElementSibling); s.textContent = '已儲存'; s.className = 'ok';
    setTimeout(() => { s.textContent = '自動儲存'; s.className = ''; }, 1600);
  }, 400);
});
$('#askList').innerHTML = ASKS.map(a => `<li>${esc(a)}</li>`).join('');
$('#practiceBtn').addEventListener('click', () => openPractice());

/* ---------- 面試：筆試練習 ---------- */
// 每天換 5 題，之前答錯的另外列在下面。每題各自一塊，作答時只更新那一題
let mcKey = '';
const mcNow = i => { const a = mcAns[i]; return a && a[1] === dayNo() && a[0] > -1 ? a[0] : null; };   // 今天選了哪個，還沒作答是 null
const mcHtml = (i, no) => {
  const m = MCQ[i], a = mcNow(i), done = a !== null;
  return `<b>${no}. ${esc(m.q)}</b>${m.o.map((o, j) => `<button class="opt ${done ? (j === m.a ? 'ok' : j === a ? 'no' : '') : ''}" data-mc="${i}" data-o="${j}" ${done ? 'disabled' : ''}>(${'ABCD'[j]}) ${esc(o)}</button>`).join('')}${done ? `<p class="small ${a === m.a ? 'ok' : 'no'}">${a === m.a ? '答對！' : '正解 (' + 'ABCD'[m.a] + ')。'}${esc(m.e)}</p>` : ''}`;
};
const mcScore = () => { const L = dayMc(MCQ.length).filter(i => mcNow(i) !== null); return { n: L.length, sc: L.filter(i => mcNow(i) === MCQ[i].a).length }; };
const renderMC = () => {
  const now = dayMc(MCQ.length), old = missedMc(mcAns, MCQ.length), key = now + '|' + old.show, { n, sc } = mcScore();
  if (key !== mcKey) {                                   // 換日，或另一台裝置有新紀錄
    mcKey = key;
    [['#mcq', now], ['#mcOld', old.show]].forEach(([s, L]) => { $(s).innerHTML = L.map(i => `<div class="mc" id="mc-${i}"></div>`).join(''); });
  }
  [now, old.show].forEach(L => L.forEach((i, k) => paint($('#mc-' + i), mcHtml(i, k + 1))));
  $('#mcScore').innerHTML = n === MC_A_DAY ? `<b class="ok">✓ 答對 ${sc} / ${MC_A_DAY}</b>` : `${n} / ${MC_A_DAY}`;
  $('#mcOldCard').hidden = !old.show.length; $('#mcOldN').textContent = `${old.show.length} 題`;
  $('#mcRest').textContent = '答對就會從這裡移除，答錯的隔天再考一次。' + (old.rest ? `後面還有 ${old.rest} 題，會陸續出現。` : '');
};
$('#examRest').addEventListener('click', e => {
  const b = e.target.closest('[data-mc]'); if (!b) return;
  const i = +b.dataset.mc, j = +b.dataset.o, ok = j === MCQ[i].a;
  mcAns[i] = answerMc(mcAns[i], j, ok); St.set('mc', mcAns); renderMC();
  fresh($(`#mc-${i} p`));
  if (!ok) shake($(`#mc-${i} [data-o="${j}"]`));
  const { n, sc } = mcScore();
  if (n === MC_A_DAY && dayMc(MCQ.length).includes(i)) did('mc', `選擇題答對 ${sc} 題`);
});
$('#mcReset').addEventListener('click', () => {
  if (!mcScore().n) { toast('今天的題目還沒有作答', { kind: 'warn' }); return; }
  const old = { ...mcAns };
  dayMc(MCQ.length).forEach(i => { if (mcAns[i]) mcAns[i] = [-1, dayNo(), mcAns[i][2]]; });
  St.set('mc', mcAns); renderMC();
  $('#mcq').closest('.g').scrollIntoView({ block: 'start', behavior: smooth() });
  toast('已清空今天的作答', { kind: 'del', action: '復原', onAction: () => { mcAns = old; St.set('mc', old); renderMC(); } });
});
renderMC();
$('#para').innerHTML = PARA.map(p => `<div style="margin-bottom:14px"><p class="ann" style="margin-top:0">${esc(p.en)}</p><details><summary class="sub" style="cursor:pointer">參考翻譯</summary><p style="margin-top:8px">${esc(p.zh)}</p></details></div>`).join('');

/* ---------- 單字 ---------- */
let vF = St.get('vF', '全部'), vM = St.get('vM', 'list'), vi = 0, vShow = false, quiz = null;
const TODAY = '今日複習', VCH = [TODAY, '全部', '筆試考過', '不熟', ...CATS];
// 今天要複習的單字；按過「多學 10 個」的話，當天的新單字上限會提高
const todo = () => { const m = St.get('more', null); return plan(VOC, srs, m && m.d === dayNo() ? m.n : NEW_A_DAY); };
const vList = () => {
  const q = $('#vq').value.trim().toLowerCase();
  const L = vF === TODAY ? todo().all : VOC.filter(v => vF === '全部' || (vF === '筆試考過' ? v.h : vF === '不熟' ? weak.has(v.e) : v.c === vF));
  return q ? L.filter(v => (v.z + v.e).toLowerCase().includes(q)) : L;
};
const first = e => e.split(' / ')[0];
$('#vChips').innerHTML = VCH.map(c => `<button class="chip" data-vf="${c}">${c}</button>`).join('');
const say1 = (v, id = '') => `<button class="ib" ${id} data-say="${esc(first(v.e))}" aria-label="發音">${ic('speak')}</button>`;
const vRow = v => `<div class="vw"><div><b>${esc(v.z)}${v.h ? ' <span class="tag o">考過</span>' : ''}${known.has(v.e) ? ' <span class="tag gr">記住</span>' : ''}</b><span>${esc(v.e)}</span></div>${say1(v)}<button class="ib ${weak.has(v.e) ? 'on' : ''}" data-weak="${esc(v.e)}" aria-label="標記不熟" aria-pressed="${weak.has(v.e)}">${ic('star')}</button></div>`;
// 看全部時依分類收合，標題顯示記住幾個；記得哪幾類是打開的，重畫時才不會收起來
const openCat = new Set();
const catN = L => { const n = L.filter(v => known.has(v.e)).length; return `<span class="sub small">記住 ${n} / ${L.length}</span><s><i style="width:${n / L.length * 100}%"></i></s>`; };
const catHtml = (c, L) => `<details class="q cat" data-cat="${c}" ${openCat.has(c) ? 'open' : ''}><summary><span>${c}</span><span class="catn">${catN(L)}</span></summary>${L.map(vRow).join('')}</details>`;
$('#vBody').addEventListener('toggle', e => { const d = e.target, c = d.dataset?.cat; if (c) openCat[(d._fold ? d._show : d.open) ? 'add' : 'delete'](c); }, true);
const vTop = () => {
  const rv = todo();
  $$('#vChips .chip').forEach(b => { const c = b.dataset.vf; b.classList.toggle('on', c === vF); b.textContent = c === '不熟' ? `不熟 ${weak.size}` : c === TODAY ? `${TODAY} ${rv.all.length}` : c; });
  pick($('#vMode'), $(`#vMode [data-m="${vM}"]`));
  // 上方的「今日複習」卡片；複習進行中先收起來
  const card = $('#rvCard'); card.hidden = !!(quiz && quiz.rv && quiz.i < quiz.L.length);
  paint(card, rv.all.length ? `<div><b>今日複習 ${rv.all.length} 個</b><div class="sub small">到期 ${rv.due.length} 個，新單字 ${rv.fresh.length} 個</div></div><button class="btn o" data-rv>開始</button>`
    : `<div><b class="ok">✓ 今天的複習完成了</b><div class="sub small">明天有 ${rv.tomorrow} 個要複習</div></div>${rv.left ? '<button class="btn s" data-rv="more">多學 10 個</button>' : ''}`);
};
const noWord = () => `<p class="sub">${vF === TODAY && !$('#vq').value.trim() ? '今天要複習的單字都完成了。' : '沒有符合的單字'}</p>`;
// 開始今日複習：看中文寫英文，一次最多 20 個；答錯的最後會再考一次
const startReview = more => {
  if (more) St.set('more', { d: dayNo(), n: todo().learned + 10 });
  vF = TODAY; vM = 'quiz'; St.set('vF', vF); St.set('vM', vM); $('#vq').value = ''; vi = 0; vShow = false;
  const L = todo().all.slice(0, 20);
  quiz = L.length ? { L, n: L.length, i: 0, sc: 0, ok: null, rv: true } : null;
  $('#vBody').innerHTML = ''; renderV(1);
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-rv]'); if (!b) return;
  if (cur !== 'vocab') go('vocab', { seg: 'words', top: true });
  startReview(b.dataset.rv === 'more');
});
// dir：翻卡時新卡片從哪一邊進來
function renderV(dir = 0) {
  vTop();
  const L = vList(), box = $('#vBody');
  if (vM === 'list') {
    const all = vF === '全部' && !$('#vq').value.trim();
    box.innerHTML = `<div class="g"><div class="row" style="margin-bottom:4px"><b>${L.length} 個單字</b><span class="sp"></span><span class="sub small">☆ 標記不熟</span></div>${all ? CATS.map(c => catHtml(c, L.filter(v => v.c === c))).join('') : L.map(vRow).join('') || noWord()}</div>`;
  }
  else if (vM === 'card') renderCard(L, box, dir);
  else renderQuiz(L, box, dir);
}
/* 翻卡：外框只建一次，之後只換卡片內容，按鈕的回彈才不會被打斷 */
const face = v => `<span class="zh">${esc(v.z)}</span>${vShow ? `<span class="ans">${esc(v.e)}</span>` : '<span class="sub small">點一下翻面</span>'}`;
function renderCard(L, box, dir) {
  if (!L.length) { box.innerHTML = `<div class="g">${noWord()}</div>`; return; }
  vi = Math.min(vi, L.length - 1);
  const v = L[vi];
  if (!$('#fc')) box.innerHTML = `<div class="g"><div class="row" id="fcTop" style="margin-bottom:10px;min-height:28px"></div><button class="card3" id="fc"></button><div class="row" style="margin-top:14px;justify-content:center"><button class="btn s" data-fc="prev">上一張</button><button class="btn o" data-fc="weak">還不熟</button><button class="btn gr" data-fc="know">記住了</button>${say1(v, 'id="fcSay"')}</div></div>`;
  $('#fcTop').innerHTML = `<span class="sub small">${vi + 1} / ${L.length} · ${esc(v.c)}</span><span class="sp"></span>${known.has(v.e) ? '<span class="tag gr">已記住</span>' : weak.has(v.e) ? '<span class="tag o">不熟</span>' : ''}`;
  $('#fcSay').dataset.say = first(v.e);
  const c = $('#fc'); c._flip?.cancel(); c.innerHTML = face(v);
  if (dir) enter([c], dir);
}
function cardAct(act) {
  const L = vList(), v = L[vi]; if (!v) return;
  if (act === 'prev') vi = (vi - 1 + L.length) % L.length;
  // 今日複習、不熟：答完就會離開清單，下一張自然遞補到同一個位置
  if (act === 'weak') { grade(v.e, false); if (vF !== TODAY) vi = (vi + 1) % L.length; }
  if (act === 'know') { grade(v.e, true); if (vF !== '不熟' && vF !== TODAY) vi = (vi + 1) % L.length; }
  vShow = false; renderV(act === 'prev' ? -1 : 1);
}
/* 中翻英測驗：輸入框一直留著，手機鍵盤不會每題收起來又跳出來 */
function renderQuiz(L, box, dir) {
  if (!quiz && vF === TODAY) {
    box.innerHTML = `<div class="g">${L.length ? `<h2>今日複習</h2><p class="sub">看中文寫英文，一次最多 20 個。答對的隔幾天再考，答錯的明天會再出現。</p><button class="btn" data-rv>開始複習</button>` : noWord()}</div>`;
    return;
  }
  if (!quiz) {
    box.innerHTML = `<div class="g"><h2>中翻英測驗</h2><p class="sub">從目前分類（${esc(vF)}）隨機抽 10 題，看中文輸入英文。答錯的會自動加入「不熟」。</p><button class="btn" data-qz="start" ${L.length ? '' : 'disabled'}>開始測驗</button></div>`;
    return;
  }
  if (quiz.i >= quiz.L.length && quiz.rv) {
    const p = todo(), miss = quiz.n - quiz.sc;
    box.innerHTML = `<div class="g" style="text-align:center"><p class="sub">${p.all.length ? '這一輪完成' : '今天的複習完成了'}</p><p class="big"><span>${quiz.sc}</span> / ${quiz.n}</p><p class="sub">${miss ? `答錯的 ${miss} 個明天會再出現` : '全部一次答對！'}</p>${p.all.length ? `<button class="btn" data-rv>繼續，還有 ${p.all.length} 個</button>` : ''}</div>`;
    fresh(box); countUp($('.big span'), quiz.sc);
    return;
  }
  if (quiz.i >= quiz.L.length) {
    box.innerHTML = `<div class="g" style="text-align:center"><p class="sub">測驗完成</p><p class="big"><span>${quiz.sc}</span> / ${quiz.L.length}</p><p class="sub">${quiz.sc === quiz.L.length ? '全對！' : '答錯的單字已加入「不熟」'}</p><button class="btn" data-qz="again">再測一次</button></div>`;
    fresh(box); countUp($('.big span'), quiz.sc);
    return;
  }
  const v = quiz.L[quiz.i], done = quiz.ok != null, redo = quiz.i >= quiz.n;
  if (!$('#qzIn')) box.innerHTML = '<div class="g"><div class="row" id="qzTop"></div><div class="card3" id="qzCard" style="cursor:default;margin:12px 0"></div><input type="text" id="qzIn" placeholder="輸入英文" aria-label="輸入英文" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"><p id="qzMsg" role="status" style="margin:10px 0;min-height:1.6em;font-weight:700"></p><div class="row" id="qzBtns"></div></div>';
  $('#qzTop').innerHTML = `${redo ? '<span class="tag o">剛才答錯，再考一次</span>' : `<span class="sub small">第 ${quiz.i + 1} / ${quiz.n} 題</span>`}<span class="sp"></span><b class="sub">答對 ${quiz.sc}</b>`;
  $('#qzCard').innerHTML = `<span class="zh">${esc(v.z)}</span>${done ? `<span class="ans">${esc(v.e)}</span>` : ''}`;
  $('#qzMsg').textContent = done ? (quiz.ok ? '答對！' : '再記一下') : '';
  $('#qzMsg').className = quiz.ok ? 'ok' : 'no';
  $('#qzBtns').innerHTML = done ? `<button class="btn" data-qz="next">下一題</button>${!quiz.ok && quiz.val.trim() ? '<button class="btn s" data-qz="mine">我寫的也對</button>' : ''}` : '<button class="btn" data-qz="check">檢查</button><button class="btn s" data-qz="skip">看答案</button>';
  const inp = $('#qzIn');
  inp.className = done ? (quiz.ok ? 'good' : 'bad') : '';
  if (done) fresh($('#qzCard .ans'));
  else { inp.value = ''; inp.focus({ preventScroll: true }); if (dir) enter([$('#qzCard')], dir); }
}
function quizAct(act) {
  if (act === 'start') { const L = shuffle(vList()).slice(0, 10); quiz = { L, n: L.length, i: 0, sc: 0, ok: null }; renderV(1); return; }
  if (act === 'again') { quiz = null; renderV(); fresh($('#vBody')); return; }
  if (act === 'next') { quiz.i++; quiz.ok = null; quiz.val = ''; renderV(1); return; }
  const v = quiz.L[quiz.i], inp = $('#qzIn'), isFirst = quiz.i < quiz.n;
  if (act === 'mine') {                  // 同義的說法：改算答對
    if (isFirst) { quiz.undo(); grade(v.e, true); quiz.sc++; }
    if (quiz.redo) quiz.L.pop();
    quiz.ok = true; renderV(); return;
  }
  const ok = act === 'check' && right(v.e, inp.value);
  quiz.ok = ok; quiz.val = inp.value;
  if (isFirst) { quiz.undo = grade(v.e, ok); if (ok) quiz.sc++; }
  // 今日複習答錯的，排到最後再考（同一個字最多再考兩次）
  quiz.redo = !!quiz.rv && !ok && quiz.L.filter(x => x === v).length < 3;
  if (quiz.redo) quiz.L.push(v);
  renderV(); say(first(v.e));
  if (!ok) shake(inp);
}
$('#vBody').addEventListener('keydown', e => {
  if (e.target.id !== 'qzIn' || e.key !== 'Enter' || e.isComposing || e.repeat) return;
  quizAct(quiz.ok == null ? 'check' : 'next');
});
$('#vBody').addEventListener('input', e => { if (e.target.id === 'qzIn' && quiz.ok != null) e.target.value = quiz.val; });      // 對完答案就不能再改
$('#vBody').addEventListener('mousedown', e => { if ($('#qzIn') && e.target.closest('[data-qz]')) e.preventDefault(); });      // 按按鈕時游標留在輸入框
// 標記不熟：只更新那顆星星，不重畫整個清單
// 加星號＝今天就排進複習；取消星號就恢復原本的排程
const before = {};
const setWeak = (k, on) => {
  const d = dayNo(), e = srs[k];
  if (on) { before[k] = e; weak.add(k); srs[k] = [0, d, e ? e[2] : 0]; }
  else { weak.delete(k); srs[k] = before[k] || [1, d + STEP[1], e ? e[2] : 0]; }
  saveV();
};
async function toggleWeak(b) {
  const k = b.dataset.weak, on = !weak.has(k);
  setWeak(k, on); vTop();
  b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); pop(b.firstElementChild);
  if (on || vF !== '不熟') return;
  toast('已移出「不熟」', { kind: 'del', action: '復原', onAction: () => { setWeak(k, true); if (vM !== 'quiz') renderV(); } });
  await collapse(b.closest('.vw'));
  if (vM === 'list') renderV();
}
$('#vBody').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.weak) toggleWeak(b);
  else if (b.dataset.fc) cardAct(b.dataset.fc);
  else if (b.dataset.qz) quizAct(b.dataset.qz);
  else if (b.id === 'fc') {
    const v = vList()[vi]; vShow = !vShow;
    flip(b, () => { b.innerHTML = face(v); });
    if (vShow) say(first(v.e));
  }
});
$('#vChips').addEventListener('click', e => { const b = e.target.closest('[data-vf]'); if (b) { vF = b.dataset.vf; St.set('vF', vF); vi = 0; vShow = false; quiz = null; $('#vBody').innerHTML = ''; renderV(); center(b); fresh($('#vBody')); } });
$('#vMode').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b && b.dataset.m !== vM) { vM = b.dataset.m; St.set('vM', vM); quiz = null; vShow = false; $('#vBody').innerHTML = ''; renderV(); fresh($('#vBody')); } });
$('#vq').addEventListener('input', () => { vi = 0; quiz = null; $('#vBody').innerHTML = ''; renderV(); });
renderV();
initMock({ grade, shuffle, isWeak: e => weak.has(e), refresh: () => { if (vM !== 'quiz') renderV(); else vTop(); } });
initInterview({ shuffle, ans: () => ans, write: openQ, did: () => did('sp') });
initDrill({ ic, toast, did, refresh });
refresh();
// 隔天再打開時，更新今天要複習的數量
document.addEventListener('visibilitychange', () => { if (!document.hidden) { vTop(); renderMC(); redrawDrill(); refresh(); } });

$('#sentList').innerHTML = SENT.map(([z, e, h], i) => `<details class="q"><summary><span class="qn">${i + 1}</span><span>${esc(z)}${h ? ' <span class="tag o">考過</span>' : ''}</span></summary><div class="qb"><p style="color:var(--blue);font-weight:600">${esc(e)}</p><button class="btn s" data-say="${esc(e)}">${ic('speak')}聽一次</button></div></details>`).join('');
$('#sentAll').addEventListener('click', () => { const ds = $$('#sentList details'), open = !ds.every(d => d.open); ds.forEach(d => { if (d.open !== open) fold(d, open); }); $('#sentAll').textContent = open ? '全部收合' : '全部展開'; });

pick($('#rate'), $$('#rate button').find(b => +b.dataset.r === rate) || $('#rate [data-r="1"]'));
$('#rate').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (!b) return; rate = +b.dataset.r; St.set('rate', rate); pick($('#rate'), b); });
$('#paList').innerHTML = PA.map((p, i) => `<details class="q"><summary><span class="qn">${i + 1}</span><span>${esc(p.t)}</span><span class="sub small">${words(i)} 字</span></summary><p class="ann">${esc(p.en)}</p><div class="row" style="padding-bottom:14px"><button class="btn s" data-say="${esc(p.en)}">${ic('speak')}聽示範</button><button class="btn" data-rd="${i}">計時朗讀</button><b class="sub" id="rd${i}"></b></div></details>`).join('');
let rdT = null, rdI = -1, rd0 = 0;
$('#paList').addEventListener('click', e => {
  const b = e.target.closest('[data-rd]'); if (!b) return; const i = +b.dataset.rd;
  if (rdI === i) {
    clearInterval(rdT);
    const s = (Date.now() - rd0) / 1000, wpm = Math.round(words(i) / (s / 60));
    $('#rd' + i).innerHTML = `${s.toFixed(1)} 秒 · 每分鐘 <span class="${wpm >= WPM ? 'ok' : 'no'}">${wpm}</span> 字${wpm >= WPM ? '，語速很好' : '，可以再快一點'}`;
    b.textContent = '計時朗讀'; rdI = -1; return;
  }
  if (rdI > -1) { clearInterval(rdT); const ob = $(`[data-rd="${rdI}"]`); if (ob) ob.textContent = '計時朗讀'; $('#rd' + rdI).textContent = ''; }
  rdI = i; rd0 = Date.now(); b.textContent = '停止';
  rdT = setInterval(() => { $('#rd' + i).textContent = ((Date.now() - rd0) / 1000).toFixed(0) + ' 秒'; }, 250);
});

$('#paGrid').innerHTML = NATO.map((w, i) => `<button data-say="${w}"><b>${String.fromCharCode(65 + i)}</b><span>${w}</span></button>`).join('') + NUMS.map((w, i) => `<button data-say="${w.toLowerCase()}"><b>${i}</b><span>${w}</span></button>`).join('');
let spC = '', spShow = false;
const spell = s => [...s].map(ch => /[A-Z]/.test(ch) ? NATO[ch.charCodeAt(0) - 65] : NUMS[+ch]).join(' ');
const spDraw = () => { $('#spCard').innerHTML = `<div><div class="sub small">${spShow ? '' : '先自己念，再點一下看答案'}</div><div class="quote" style="font-size:30px;letter-spacing:.08em">${spC}</div>${spShow ? `<div style="color:var(--blue);font-weight:700;font-size:18px">${spell(spC)}</div>` : ''}</div>`; };
const spNext = () => { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ', D = '0123456789'; spC = Array.from({ length: 6 }, (_, i) => (i < 3 || Math.random() < 0.4) ? A[Math.floor(Math.random() * A.length)] : D[Math.floor(Math.random() * 10)]).join(''); spShow = false; $('#spCard')._flip?.cancel(); spDraw(); };
$('#spNext').addEventListener('click', () => { spNext(); enter([$('#spCard')], 1); });
$('#spCard').addEventListener('click', () => { spShow = !spShow; flip($('#spCard'), spDraw); if (spShow) say(spell(spC), 0.95); });
spNext();

/* ---------- 雲端資料更新時重畫 ---------- */
St.subscribe(keys => {
  if (keys.includes('status')) renderAcct();
  const data = keys.filter(k => St.SYNC_KEYS.includes(k));
  if (!data.length) return;
  loadState();
  if (['known', 'weak', 'srs'].some(k => data.includes(k))) { if (vM !== 'quiz' || !quiz) renderV(); else vTop(); }
  if (data.includes('exams')) redrawMock();
  if (data.includes('chk')) renderChecklist();
  if (data.includes('ans')) syncAnswers();
  if (data.includes('mc')) renderMC();
  if (data.includes('seen')) { updDot(); if (newsOn()) renderNews(); }
  if (data.includes('tr') || data.includes('co')) redrawDrill();
  refresh();
});

/* ---------- 啟動 ---------- */
$$('svg[data-i]').forEach(s => { s.innerHTML = `<path d="${P[s.dataset.i]}"/>`; });
applyTheme();
renderAcct();
go(location.hash.slice(1) || 'home');
updDot();
autoNews();
St.init();
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js').catch(() => { /* 沒有離線功能也能正常使用 */ });
}
