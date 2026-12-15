// 桃勤面試複習：畫面與互動
import * as St from './store.js';
import { SERVICES, AIR, AIR_NOTE, REG, VOC, CATS, SENT, PA, NATO, NUMS, QS, ASKS, CHECK, MCQ, PARA, SNAP } from './data.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const P = {
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  company: 'M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M8 7h4M8 11h4M8 15h4M2 21h20',
  news: 'M4 5h13v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2zM17 9h3v10a2 2 0 0 1-2 2M7 9h7M7 13h7M7 17h4',
  chat: 'M4 5h16v11H9l-5 4zM8 9h8M8 12h5',
  book: 'M4 4h6a3 3 0 0 1 2 1v15a3 3 0 0 0-2-1H4zM20 4h-6a3 3 0 0 0-2 1v15a3 3 0 0 1 2-1h6z',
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
const dayNo = () => { const d = new Date(); return Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 864e5); };
let toastT;
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 1800); };

/* ---------- 語音 ---------- */
let voices = [], rate = St.get('rate', 1);
const loadV = () => { try { voices = speechSynthesis.getVoices(); } catch (e) { voices = []; } };
if ('speechSynthesis' in window) { loadV(); speechSynthesis.onvoiceschanged = loadV; }
const say = (t, r = rate) => {
  if (!('speechSynthesis' in window)) { toast('此瀏覽器不支援語音朗讀'); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = r;
  const v = voices.find(v => /en[-_]US/i.test(v.lang) && /Google|Samantha|Jenny|Aria|Natural/i.test(v.name)) || voices.find(v => /en[-_]US/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
};

/* ---------- 複習進度（會同步） ---------- */
let known, weak, chk, ans, mcAns;
const loadState = () => {
  known = new Set(St.get('known', [])); weak = new Set(St.get('weak', []));
  chk = new Set(St.get('chk', [])); ans = St.get('ans', {}); mcAns = St.get('mc', {});
};
loadState();
const saveV = () => { St.set('known', [...known]); St.set('weak', [...weak]); };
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
  St.set('theme', n); applyTheme(); toast(n === 'dark' ? '深色模式' : '淺色模式');
}));
mq.addEventListener?.('change', () => { if (!St.get('theme', null)) applyTheme(); });

/* ---------- 導覽 ---------- */
const VIEWS = ['home', 'company', 'news', 'interview', 'vocab'];
const setSeg = (v, s) => {
  const w = $('#v-' + v);
  if (!$(`.seg[role=tablist] button[data-s="${s}"]`, w)) return;
  $$('.seg[role=tablist] button', w).forEach(b => { b.classList.toggle('on', b.dataset.s === s); b.setAttribute('aria-selected', b.dataset.s === s); });
  $$('[data-pane]', w).forEach(p => { p.hidden = p.dataset.pane !== s; });
  St.set('seg-' + v, s);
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
const go = (v, seg, keep) => {
  if (!VIEWS.includes(v)) v = 'home';
  $$('.view').forEach(e => e.classList.toggle('on', e.id === 'v-' + v));
  $$('.tabbar button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  moveInk();
  if (location.hash !== '#' + v) history.replaceState(null, '', '#' + v);
  if (seg) setSeg(v, seg);
  if (!keep) window.scrollTo(0, 0);
  if (v === 'home') renderHome();
  if (v === 'news') renderNews();
};
$$('.tabbar button').forEach(b => b.addEventListener('click', () => go(b.dataset.v)));
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) go(g.dataset.go, g.dataset.seg); });
$$('.seg[role=tablist]').forEach(sg => {
  const v = sg.closest('.view').id.slice(2);
  sg.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setSeg(v, b.dataset.s); });
  setSeg(v, St.get('seg-' + v, $('button', sg).dataset.s));
});
window.addEventListener('hashchange', () => go(location.hash.slice(1), null, true));

/* ---------- 底部面板 ---------- */
let onClose = null;
const openSheet = (html, cb) => { $('#sheetBody').innerHTML = html; $('#sheet').hidden = false; document.body.style.overflow = 'hidden'; onClose = cb || null; $('.panel').scrollTop = 0; };
const closeSheet = () => { $('#sheet').hidden = true; document.body.style.overflow = ''; if (onClose) onClose(); onClose = null; try { speechSynthesis.cancel(); } catch (e) { /* 沒有語音功能 */ } };
$('#sheetX').addEventListener('click', closeSheet);
$('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet') closeSheet(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#sheet').hidden) closeSheet(); });
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) say(b.dataset.say); });

/* ---------- 帳號同步 ---------- */
function renderAcct() {
  const s = St.status, si = $('#signinBtn'), so = $('#signoutBtn');
  let t, sub;
  si.hidden = so.hidden = true;
  if (s.mode === 'local') { t = '本機模式'; sub = '進度只存在這台裝置。設定好 Firebase 後，就能登入讓手機和電腦同步。'; }
  else if (!s.ready) { t = '連線中…'; sub = ''; }
  else if (!s.user) { t = '登入後自動同步'; sub = '單字進度、題庫回答、準備清單、已讀公告會在手機和電腦之間同步。'; si.hidden = false; }
  else {
    t = !s.online ? '離線中' : s.pending ? '同步中…' : '已同步到雲端';
    sub = (s.user.email || s.user.displayName || '') + (!s.online ? '，連線後自動上傳' : '');
    so.hidden = false;
  }
  if (s.error) sub += `（${s.error}）`;
  $('#acctT').textContent = t; $('#acctS').textContent = sub;
  $('#acctIc').classList.toggle('on', !!s.user);
}
$('#signinBtn').addEventListener('click', async () => { try { await St.signIn(); } catch (e) { toast('登入失敗：' + (e.code || e.message)); } });
$('#signoutBtn').addEventListener('click', async () => { await St.signOut(); toast('已登出，進度仍保留在這台裝置'); });

/* ---------- 總覽 ---------- */
const ring = (v, max, col, label) => {
  const p = max ? Math.min(1, v / max) : 0, C = 194.8;
  return `<div><div class="ring"><svg viewBox="0 0 74 74" width="74" height="74"><circle cx="37" cy="37" r="31" fill="none" style="stroke:var(--fill)" stroke-width="7"/><circle cx="37" cy="37" r="31" fill="none" style="stroke:${col}" stroke-width="7" stroke-linecap="${p ? 'round' : 'butt'}" stroke-dasharray="${(p * C).toFixed(1)} ${C}"/></svg><b>${Math.round(p * 100)}%</b></div>${label}</div>`;
};
let hqi = dayNo() % QS.length;
function renderHome() {
  const done = QS.filter(q => (ans[q.id] || '').trim()).length;
  $('#rings').innerHTML = ring(known.size, VOC.length, 'var(--blue)', `單字記住 ${known.size}/${VOC.length}`)
    + ring(done, QS.length, 'var(--orange)', `題庫寫好 ${done}/${QS.length}`)
    + ring(chk.size, CHECK.length, 'var(--green)', `準備清單 ${chk.size}/${CHECK.length}`);
  const q = QS[hqi]; $('#hq').textContent = q.q; $('#hqw').textContent = '考官想知道：' + q.w;
  const n = dayNo(), ws = []; for (let i = 0; i < 6; i++) ws.push(VOC[(n * 6 + i * 29) % VOC.length]);
  $('#hw').innerHTML = ws.map(w => `<button data-say="${esc(w.e.split(' / ')[0])}"><b>${esc(w.z)}</b><small>${esc(w.e)}</small></button>`).join('');
  $('#hn').innerHTML = newsItems().slice(0, 3).map(newsRow).join('');
}
$('#hqNext').addEventListener('click', () => { hqi = (hqi + 1 + Math.floor(Math.random() * (QS.length - 1))) % QS.length; renderHome(); });
$('#hqGo').addEventListener('click', () => {
  go('interview', 'bank');
  const el = $(`details[data-id="${QS[hqi].id}"]`);
  if (el) { el.open = true; setTimeout(() => el.scrollIntoView({ block: 'start', behavior: 'smooth' }), 60); }
});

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
  openSheet(`<h2>${s.n}</h2><p class="en">${esc(s.e)}</p><p>${esc(s.d)}</p><h3>主要服務項目</h3><ul>${s.it.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p style="margin-top:14px"><a class="btn s" href="https://www.tias.com.tw/services/${s.u}" target="_blank" rel="noopener">${ic('ext')}官網原文</a></p>`);
});
$('#drillBtn').addEventListener('click', () => {
  openSheet(`<h2>默寫九大服務</h2><p class="sub">不用照順序，寫出越多越好（筆試至少要能寫 5 項）。</p><div id="drill">${SERVICES.map((_, i) => `<input type="text" aria-label="第 ${i + 1} 項" placeholder="第 ${i + 1} 項" style="margin-bottom:8px">`).join('')}</div><button class="btn" id="drillChk">對答案</button><div id="drillRes" style="margin-top:14px"></div>`);
  $('#drillChk').addEventListener('click', () => {
    const hit = new Set();
    $$('#drill input').forEach(inp => {
      const v = inp.value.trim(); if (!v) return;
      const i = SERVICES.findIndex((s, j) => !hit.has(j) && s.k.some(k => v.includes(k)));
      if (i > -1) { hit.add(i); inp.style.borderColor = 'var(--green)'; } else inp.style.borderColor = 'var(--red)';
    });
    $('#drillRes').innerHTML = `<p class="quote">${hit.size} / 9</p><ul class="list">${SERVICES.map((s, i) => `<li class="${hit.has(i) ? 'ok' : 'no'}">${hit.has(i) ? '✓' : '✗'} ${s.n}</li>`).join('')}</ul>`;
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
  $('#aList').innerHTML = L.map(a => `<div class="al"><div class="code ${a.t === 'c' ? 'c' : ''}">${esc(a.code || '—')}</div><div><b>${esc(a.z)}</b> <span class="tag">${esc(a.c)}</span>${a.t === 'c' ? ' <span class="tag o">貨運</span>' : a.t === 'b' ? ' <span class="tag">商務航空</span>' : ''}<div class="e">${esc(a.e)}</div>${AIR_NOTE[a.z] ? `<div class="nt">${esc(AIR_NOTE[a.z])}</div>` : ''}</div></div>`).join('') || '<p class="sub">找不到符合的航空公司</p>';
};
$('#aChips').addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) { aF = b.dataset.a; renderAir(); } });
$('#aq').addEventListener('input', renderAir);
let aqA = null, aqShow = false;
const aqDraw = () => {
  $('#aqCard').innerHTML = aqShow
    ? `<div><div class="sub small">${esc(aqA.e)}</div><div class="quote">${esc(aqA.z)}</div><div class="sub">${esc(aqA.c)}${aqA.code ? ' · 代碼 ' + esc(aqA.code) : ''}</div></div>`
    : `<div><div class="quote">${esc(aqA.e)}</div><div class="sub small">中文名稱是？點一下看答案</div></div>`;
};
const aqNext = () => { aqA = AIR[Math.floor(Math.random() * AIR.length)]; aqShow = false; aqDraw(); };
$('#aqNext').addEventListener('click', aqNext);
$('#aqCard').addEventListener('click', () => { aqShow = !aqShow; aqDraw(); });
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
const updDot = () => { const c = newsItems().filter(isNew).length; $('#newsDot').textContent = c ? String(c) : ''; };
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
  } else { nState = 'fail'; if (manual) toast('暫時連不上，顯示上次的資料'); }
  renderNews();
  if ($('#v-home').classList.contains('on')) renderHome();
}
function renderNewsStatus() {
  const st = $('#nsStatus'), sb = $('#nsSub');
  if (nState === 'loading') { st.textContent = '同步中…'; sb.textContent = '正在讀取官網最新消息'; }
  else if (nState === 'fail') { st.textContent = '暫時連不上官網'; sb.textContent = news ? `顯示 ${fmt(news.at)} 同步的資料` : '顯示 2026/12/15 存下的清單'; }
  else if (news) { st.textContent = '已同步官網'; sb.textContent = `上次更新 ${fmt(news.at)}，共 ${news.items.length} 則`; }
  else { st.textContent = '尚未同步'; sb.textContent = '按「更新」讀取官網'; }
  $('#nsRefresh').disabled = nState === 'loading';
}
function renderNews() {
  renderNewsStatus(); updDot();
  const all = newsItems(), aw = all.filter(n => tagOf(n.t) === 'award').slice(0, 3);
  $('#nsHi').innerHTML = `<h2>面試可以提的近期亮點</h2><p class="sub small">從官網公告自動挑出「獎項肯定」類，回答「你對桃勤了解多少」時可以用。</p>` + (aw.length ? aw.map(newsRow).join('') : '<p class="sub">目前沒有獎項類公告</p>');
  const cnt = k => k === 'all' ? all.length : k === 'new' ? all.filter(isNew).length : all.filter(n => tagOf(n.t) === k).length;
  $('#nsChips').innerHTML = [['all', '全部'], ['new', '未讀'], ['award', '獎項'], ['ops', '營運'], ['esg', 'ESG'], ['life', '活動']].map(([k, l]) => `<button class="chip ${nF === k ? 'on' : ''}" data-nf="${k}">${l} ${cnt(k)}</button>`).join('');
  const L = all.filter(n => nF === 'all' || (nF === 'new' ? isNew(n) : tagOf(n.t) === nF));
  $('#nsList').innerHTML = L.map(newsRow).join('') || '<p class="sub">沒有符合的公告</p>';
}
$('#nsChips').addEventListener('click', e => { const b = e.target.closest('[data-nf]'); if (b) { nF = b.dataset.nf; renderNews(); } });
$('#nsRefresh').addEventListener('click', () => fetchNews(true));
$('#nsReadAll').addEventListener('click', () => { markSeen(newsItems().map(n => n.id)); renderNews(); toast('已全部標為已讀'); });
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
  openSheet(`<div class="row"><span class="sub small">${esc(n.d)}</span><span class="tag ${tg[1]}">${tg[0]}</span></div><h2 style="margin-top:8px">${esc(n.t)}</h2><div class="article" id="art"><p class="sub">讀取內文中…</p></div><p style="margin-top:14px"><a class="btn" href="${url}" target="_blank" rel="noopener">${ic('ext')}在官網閱讀</a></p>`,
    () => { if ($('#v-news').classList.contains('on')) renderNews(); if ($('#v-home').classList.contains('on')) renderHome(); });
  try {
    const ps = artCache[n.id] || (artCache[n.id] = extract(await getText('https://r.jina.ai/' + url, 20000)));
    const box = $('#art'); if (box) box.innerHTML = ps.length ? ps.map(p => `<p>${esc(p)}</p>`).join('') : '<p class="sub">沒有讀到內文，請到官網閱讀。</p>';
  } catch (err) { const box = $('#art'); if (box) box.innerHTML = '<p class="sub">暫時讀不到內文，請點下方按鈕到官網閱讀。</p>'; }
});
const autoNews = () => { if (!news || Date.now() - news.at > 30 * 60e3) fetchNews(false); };
document.addEventListener('visibilitychange', () => { if (!document.hidden) autoNews(); });

/* ---------- 面試：準備清單、題庫 ---------- */
const renderChecklist = () => { $('#checklist').innerHTML = CHECK.map((c, i) => `<label class="check"><input type="checkbox" data-ck="${i}" ${chk.has(i) ? 'checked' : ''}><span>${esc(c)}</span></label>`).join(''); };
$('#checklist').addEventListener('change', e => { const i = +e.target.dataset.ck; if (e.target.checked) chk.add(i); else chk.delete(i); St.set('chk', [...chk]); });
renderChecklist();
$('#qList').innerHTML = QS.map((q, i) => `<details class="q ${(ans[q.id] || '').trim() ? 'done' : ''}" data-id="${q.id}"><summary><span class="qn">${i + 1}</span><span>${esc(q.q)}<br><span class="tag" style="margin-top:4px">${esc(q.s)}</span></span></summary><div class="qb"><dl><dt>考官想確認</dt><dd>${esc(q.w)}</dd><dt>回答方向</dt><dd>${esc(q.a)}</dd></dl><label class="small sub" for="a-${q.id}">我的回答（自動儲存）</label><textarea id="a-${q.id}" data-ans="${q.id}" placeholder="寫下你的版本，練習時念出來">${esc(ans[q.id] || '')}</textarea></div></details>`).join('');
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
  clearTimeout(saveT); saveT = setTimeout(() => St.set('ans', ans), 400);
});
$('#askList').innerHTML = ASKS.map(a => `<li>${esc(a)}</li>`).join('');
let pT = null;
$('#practiceBtn').addEventListener('click', function run() {
  const q = QS[Math.floor(Math.random() * QS.length)]; let left = 60; clearInterval(pT);
  openSheet(`<span class="tag o">抽題練習</span><p class="quote" style="margin-top:10px">${esc(q.q)}</p><div class="timer" id="pt">60</div><p class="sub small" style="text-align:center">秒，直接開口回答</p><details style="margin:12px 0"><summary class="sub" style="cursor:pointer">看提示</summary><p style="margin-top:8px"><b>考官想確認：</b>${esc(q.w)}</p><p><b>回答方向：</b>${esc(q.a)}</p>${(ans[q.id] || '').trim() ? `<p><b>我的回答：</b>${esc(ans[q.id])}</p>` : ''}</details><div class="row"><button class="btn" id="pNext">下一題</button><button class="btn s" id="pStop">結束</button></div>`, () => clearInterval(pT));
  pT = setInterval(() => {
    left--; const el = $('#pt'); if (!el) { clearInterval(pT); return; }
    el.textContent = left > 0 ? left : '時間到';
    if (left <= 0) { clearInterval(pT); el.style.color = 'var(--orange)'; }
  }, 1000);
  $('#pNext').addEventListener('click', run); $('#pStop').addEventListener('click', closeSheet);
});

/* ---------- 面試：筆試練習 ---------- */
const renderMC = () => {
  let sc = 0, n = 0;
  $('#mcq').innerHTML = MCQ.map((m, i) => {
    const a = mcAns[i]; if (a != null) { n++; if (a === m.a) sc++; }
    return `<div style="margin-bottom:16px"><b>${i + 1}. ${esc(m.q)}</b>${m.o.map((o, j) => `<button class="opt ${a != null ? (j === m.a ? 'ok' : j === a ? 'no' : '') : ''}" data-mc="${i}" data-o="${j}" ${a != null ? 'disabled' : ''}>(${'ABCD'[j]}) ${esc(o)}</button>`).join('')}${a != null ? `<p class="small ${a === m.a ? 'ok' : 'no'}">${a === m.a ? '答對！' : '正解 (' + 'ABCD'[m.a] + ')。'}${esc(m.e)}</p>` : ''}</div>`;
  }).join('');
  $('#mcScore').textContent = n ? `${sc} / ${n}` : '';
};
$('#mcq').addEventListener('click', e => { const b = e.target.closest('[data-mc]'); if (!b) return; mcAns[b.dataset.mc] = +b.dataset.o; St.set('mc', mcAns); renderMC(); });
$('#mcReset').addEventListener('click', () => { mcAns = {}; St.set('mc', {}); renderMC(); });
renderMC();
$('#para').innerHTML = PARA.map(p => `<div style="margin-bottom:14px"><p class="ann" style="margin-top:0">${esc(p.en)}</p><details><summary class="sub" style="cursor:pointer">參考翻譯</summary><p style="margin-top:8px">${esc(p.zh)}</p></details></div>`).join('');

/* ---------- 單字 ---------- */
let vF = St.get('vF', '全部'), vM = St.get('vM', 'list'), vi = 0, vShow = false, quiz = null;
const VCH = ['全部', '筆試考過', '不熟', ...CATS];
const vList = () => { const q = $('#vq').value.trim().toLowerCase(); return VOC.filter(v => (vF === '全部' || (vF === '筆試考過' ? v.h : vF === '不熟' ? weak.has(v.e) : v.c === vF)) && (!q || (v.z + v.e).toLowerCase().includes(q))); };
const norm = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\b(the|a|an)\b/g, ' ').replace(/\s+/g, ' ').trim();
const alts = e => e.split('/').flatMap(s => { const m = s.match(/\(([^)]+)\)/); const b = s.replace(/\([^)]*\)/g, ''); return m ? [b, m[1]] : [b]; }).map(norm).filter(Boolean);
const first = e => e.split(' / ')[0];
function renderV() {
  $('#vChips').innerHTML = VCH.map(c => `<button class="chip ${vF === c ? 'on' : ''}" data-vf="${c}">${c}${c === '不熟' ? ' ' + weak.size : ''}</button>`).join('');
  $$('#vMode button').forEach(b => b.classList.toggle('on', b.dataset.m === vM));
  const L = vList();
  if (vM === 'list') {
    $('#vBody').innerHTML = `<div class="g"><div class="row" style="margin-bottom:4px"><b>${L.length} 個單字</b><span class="sp"></span><span class="sub small">☆ 標記不熟</span></div>${L.map(v => `<div class="vw"><div><b>${esc(v.z)}${v.h ? ' <span class="tag o">考過</span>' : ''}${known.has(v.e) ? ' <span class="tag gr">記住</span>' : ''}</b><span>${esc(v.e)}</span></div><button class="ib" data-say="${esc(first(v.e))}" aria-label="發音">${ic('speak')}</button><button class="ib ${weak.has(v.e) ? 'on' : ''}" data-weak="${esc(v.e)}" aria-label="標記不熟">${ic('star')}</button></div>`).join('') || '<p class="sub">沒有符合的單字</p>'}</div>`;
  } else if (vM === 'card') {
    if (!L.length) { $('#vBody').innerHTML = '<div class="g"><p class="sub">這個分類沒有單字</p></div>'; return; }
    vi = Math.min(vi, L.length - 1); const v = L[vi];
    $('#vBody').innerHTML = `<div class="g"><div class="row" style="margin-bottom:10px"><span class="sub small">${vi + 1} / ${L.length} · ${esc(v.c)}</span><span class="sp"></span>${known.has(v.e) ? '<span class="tag gr">已記住</span>' : weak.has(v.e) ? '<span class="tag o">不熟</span>' : ''}</div><button class="card3" id="fc"><span class="zh">${esc(v.z)}</span>${vShow ? `<span class="ans">${esc(v.e)}</span>` : '<span class="sub small">點一下翻面</span>'}</button><div class="row" style="margin-top:14px;justify-content:center"><button class="btn s" id="fcPrev">上一張</button><button class="btn o" id="fcWeak">還不熟</button><button class="btn gr" id="fcKnow">記住了</button><button class="ib" data-say="${esc(first(v.e))}" aria-label="發音">${ic('speak')}</button></div></div>`;
    $('#fc').addEventListener('click', () => { vShow = !vShow; renderV(); if (vShow) say(first(v.e)); });
    $('#fcPrev').addEventListener('click', () => { vi = (vi - 1 + L.length) % L.length; vShow = false; renderV(); });
    $('#fcWeak').addEventListener('click', () => { weak.add(v.e); known.delete(v.e); saveV(); vi = (vi + 1) % L.length; vShow = false; renderV(); });
    $('#fcKnow').addEventListener('click', () => { known.add(v.e); weak.delete(v.e); saveV(); if (vF !== '不熟') vi = (vi + 1) % L.length; vShow = false; renderV(); });
  } else {
    if (!quiz) {
      $('#vBody').innerHTML = `<div class="g"><h2>中翻英測驗</h2><p class="sub">從目前分類（${esc(vF)}）隨機抽 10 題，看中文輸入英文。答錯的會自動加入「不熟」。</p><button class="btn" id="qzStart" ${L.length ? '' : 'disabled'}>開始測驗</button></div>`;
      $('#qzStart').addEventListener('click', () => { quiz = { L: shuffle(L).slice(0, 10), i: 0, sc: 0, ok: null }; renderV(); });
      return;
    }
    if (quiz.i >= quiz.L.length) {
      $('#vBody').innerHTML = `<div class="g" style="text-align:center"><p class="sub">測驗完成</p><p class="big">${quiz.sc} / ${quiz.L.length}</p><p class="sub">${quiz.sc === quiz.L.length ? '全對！' : '答錯的單字已加入「不熟」'}</p><button class="btn" id="qzAgain">再測一次</button></div>`;
      $('#qzAgain').addEventListener('click', () => { quiz = null; renderV(); });
      return;
    }
    const v = quiz.L[quiz.i];
    $('#vBody').innerHTML = `<div class="g"><div class="row"><span class="sub small">第 ${quiz.i + 1} / ${quiz.L.length} 題</span><span class="sp"></span><b class="sub">答對 ${quiz.sc}</b></div><div class="card3" style="cursor:default;margin:12px 0"><span class="zh">${esc(v.z)}</span>${quiz.ok != null ? `<span class="ans">${esc(v.e)}</span>` : ''}</div><input type="text" id="qzIn" placeholder="輸入英文" autocomplete="off" autocapitalize="off" spellcheck="false" ${quiz.ok != null ? 'disabled' : ''} value="${esc(quiz.val || '')}"><p class="${quiz.ok ? 'ok' : 'no'}" style="margin:10px 0;font-weight:700">${quiz.ok == null ? '' : quiz.ok ? '答對！' : '再記一下'}</p><div class="row">${quiz.ok == null ? '<button class="btn" id="qzChk">檢查</button><button class="btn s" id="qzSkip">看答案</button>' : '<button class="btn" id="qzNext">下一題</button>'}</div></div>`;
    const inp = $('#qzIn');
    const check = skip => {
      const val = inp.value, ok = !skip && alts(v.e).includes(norm(val));
      quiz.ok = ok; quiz.val = val;
      if (ok) { quiz.sc++; known.add(v.e); weak.delete(v.e); } else { weak.add(v.e); known.delete(v.e); }
      saveV(); renderV(); say(first(v.e));
    };
    if (quiz.ok == null) {
      inp.focus();
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') check(false); });
      $('#qzChk').addEventListener('click', () => check(false));
      $('#qzSkip').addEventListener('click', () => check(true));
    } else $('#qzNext').addEventListener('click', () => { quiz.i++; quiz.ok = null; quiz.val = ''; renderV(); });
  }
}
$('#vChips').addEventListener('click', e => { const b = e.target.closest('[data-vf]'); if (b) { vF = b.dataset.vf; St.set('vF', vF); vi = 0; vShow = false; quiz = null; renderV(); } });
$('#vMode').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) { vM = b.dataset.m; St.set('vM', vM); quiz = null; vShow = false; renderV(); } });
$('#vq').addEventListener('input', () => { vi = 0; quiz = null; renderV(); });
$('#vBody').addEventListener('click', e => { const b = e.target.closest('[data-weak]'); if (!b) return; const k = b.dataset.weak; if (weak.has(k)) weak.delete(k); else weak.add(k); saveV(); renderV(); });
renderV();

$('#sentList').innerHTML = SENT.map(([z, e, h], i) => `<details class="q"><summary><span class="qn">${i + 1}</span><span>${esc(z)}${h ? ' <span class="tag o">考過</span>' : ''}</span></summary><div class="qb"><p style="color:var(--blue);font-weight:600">${esc(e)}</p><button class="btn s" data-say="${esc(e)}">${ic('speak')}聽一次</button></div></details>`).join('');
$('#sentAll').addEventListener('click', () => { const ds = $$('#sentList details'), open = !ds.every(d => d.open); ds.forEach(d => { d.open = open; }); $('#sentAll').textContent = open ? '全部收合' : '全部展開'; });

$$('#rate button').forEach(b => b.classList.toggle('on', +b.dataset.r === rate));
$('#rate').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (!b) return; rate = +b.dataset.r; St.set('rate', rate); $$('#rate button').forEach(x => x.classList.toggle('on', x === b)); });
$('#paList').innerHTML = PA.map((p, i) => `<div class="g"><div class="row"><span class="tag b">${esc(p.t)}</span><span class="sp"></span><span class="sub small">${p.en.split(/\s+/).length} 字</span></div><p class="ann">${esc(p.en)}</p><div class="row"><button class="btn s" data-say="${esc(p.en)}">${ic('speak')}聽示範</button><button class="btn" data-rd="${i}">計時朗讀</button><b class="sub" id="rd${i}"></b></div></div>`).join('');
let rdT = null, rdI = -1, rd0 = 0;
$('#paList').addEventListener('click', e => {
  const b = e.target.closest('[data-rd]'); if (!b) return; const i = +b.dataset.rd;
  if (rdI === i) {
    clearInterval(rdT);
    const s = (Date.now() - rd0) / 1000, w = PA[i].en.split(/\s+/).length, wpm = Math.round(w / (s / 60));
    $('#rd' + i).innerHTML = `${s.toFixed(1)} 秒 · 每分鐘 <span class="${wpm >= 130 ? 'ok' : 'no'}">${wpm}</span> 字${wpm >= 130 ? '，語速很好' : '，可以再快一點'}`;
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
const spNext = () => { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ', D = '0123456789'; spC = Array.from({ length: 6 }, (_, i) => (i < 3 || Math.random() < 0.4) ? A[Math.floor(Math.random() * A.length)] : D[Math.floor(Math.random() * 10)]).join(''); spShow = false; spDraw(); };
$('#spNext').addEventListener('click', spNext);
$('#spCard').addEventListener('click', () => { spShow = !spShow; spDraw(); if (spShow) say(spell(spC), 0.95); });
spNext();

/* ---------- 雲端資料更新時重畫 ---------- */
St.subscribe(keys => {
  if (keys.includes('status')) renderAcct();
  const data = keys.filter(k => St.SYNC_KEYS.includes(k));
  if (!data.length) return;
  loadState();
  if (data.includes('known') || data.includes('weak')) { if (vM !== 'quiz') renderV(); }
  if (data.includes('chk')) renderChecklist();
  if (data.includes('ans')) syncAnswers();
  if (data.includes('mc')) renderMC();
  if (data.includes('seen')) { updDot(); if ($('#v-news').classList.contains('on')) renderNews(); }
  if ($('#v-home').classList.contains('on')) renderHome();
});

/* ---------- 啟動 ---------- */
$$('svg[data-i]').forEach(s => { s.innerHTML = `<path d="${P[s.dataset.i]}"/>`; });
applyTheme();
renderAcct();
go(location.hash.slice(1) || 'home', null, true);
updDot();
autoNews();
St.init();
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js').catch(() => { /* 沒有離線功能也能正常使用 */ });
}
