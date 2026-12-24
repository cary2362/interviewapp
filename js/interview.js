// 口說練習：整場模擬面試（朗讀 → 自我介紹 → 連問 5 題 → 反問）和單題練習
// 每題只有倒數和回顧，不錄音，也不把結果存成紀錄
import * as St from './store.js';
import { QS, ASKS, PA } from './data.js';
import { enter, openSheet, closeSheet, ask, awake } from './ui.js';

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LIMIT = 60, ASKED = 5, MIN = 10;          // 每題幾秒、連問幾題、講滿幾秒才算今天有開口
const byId = id => QS.find(q => q.id === id);
export const words = i => PA[i].en.split(/\s+/).length;
export const WPM = 130;                         // 朗讀目標：每分鐘至少 130 字
const secs = n => (n < 60 ? `${n} 秒` : `${Math.floor(n / 60)} 分 ${n % 60} 秒`);

let D;                                          // app.js 給的工具

/* ---------- 倒數圓環 ---------- */
const C = 2 * Math.PI * 54;
const ring = n => `<div class="tm" role="timer"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54"/><circle class="v" cx="60" cy="60" r="54" stroke-dasharray="${C} ${C}"/></svg><div><b>${n}</b><small>秒</small></div></div>`;
let tick = 0;
// 超過時間不會中斷，改成顯示多講了幾秒
function run(box, limit) {
  const at = Date.now(), el = $('.tm', box), num = $('b', el), v = $('.v', el);
  const draw = () => {
    if (!el.isConnected) { clearInterval(tick); return; }
    const left = limit - (Date.now() - at) / 1000, over = left < 0;
    num.textContent = over ? '+' + Math.floor(-left) : Math.ceil(left);
    v.style.strokeDasharray = `${over ? C : left / limit * C} ${C}`;
    el.classList.toggle('over', over);
  };
  clearInterval(tick); tick = setInterval(draw, 250); draw(); awake(true);
  return () => { clearInterval(tick); awake(false); return Math.round((Date.now() - at) / 1000); };
}
const mine = id => (D.ans()[id] || '').trim();
const guide = q => `<dl class="xc"><dt>考官想確認</dt><dd>${esc(q.w)}</dd><dt>回答方向</dt><dd>${esc(q.a)}</dd>${q.id === 'ask' ? `<dt>可以反問的問題</dt><dd>${ASKS.map(esc).join('\n')}</dd>` : ''}<dt>我寫過的回答</dt><dd>${mine(q.id) ? esc(mine(q.id)) : '<span class="sub">還沒寫</span>'}</dd></dl>`;

/* ---------- 單題練習 ---------- */
/** id：指定題目；沒給就隨機抽一題 */
export function openPractice(id) {
  const q = byId(id) || QS[Math.floor(Math.random() * QS.length)];
  openSheet(`<span class="tag o">開口練習</span><p class="quote" style="margin-top:10px">${esc(q.q)}</p><div id="pT">${ring(LIMIT)}</div><div class="row mid"><button class="btn" id="pEnd">講完了</button><button class="btn s" id="pNext">換一題</button></div>
    <details class="q hint"><summary><span></span><span>看提示</span></summary>${guide(q)}</details>`, () => { clearInterval(tick); awake(false); });
  const stop = run($('#pT'), LIMIT);
  $('#pNext').addEventListener('click', () => { stop(); another(q); });
  $('#pEnd').addEventListener('click', () => {
    const n = stop(), ok = n >= MIN;
    openSheet(`<span class="tag o">開口練習</span><p class="quote" style="margin-top:10px">${esc(q.q)}</p>
      <p class="big mid">${n}<span class="sub"> 秒</span></p><p class="sub mid">${!ok ? `講滿 ${MIN} 秒才會算進今日任務` : n < 30 ? '有點短，可以多舉一個實際的例子' : n <= LIMIT ? '長度剛好' : '有點長，挑重點講會更清楚'}</p>
      ${guide(q)}<div class="row mid"><button class="btn" id="pNext">下一題</button><button class="btn s" id="pWrite">${mine(q.id) ? '修改' : '寫下'}我的回答</button></div>`, () => {});
    $('#pNext').addEventListener('click', () => another(q));
    $('#pWrite').addEventListener('click', () => { closeSheet(); D.write(q.id); });
    if (ok) D.did();
  });
}
const another = q => { const L = QS.filter(x => x !== q); openPractice(L[Math.floor(Math.random() * L.length)].id); };

/* ---------- 整場模擬面試 ---------- */
let V = null;                                   // 這一場：steps 每一關、i 第幾關、t 每關用了幾秒
const box = () => $('#iv');
const name = s => (s.k === 'read' ? '朗讀英文廣播' : s.q.id === 'intro' ? '自我介紹' : s.q.id === 'ask' ? '反問考官' : `考官提問 ${V.steps.indexOf(s) - 1} / ${ASKED}`);
function make() {
  const last = St.get('ivLast', {}), old = last.q || [];
  // 上一場問過的排到後面，連練兩場才不會一樣
  const pool = D.shuffle(QS.filter(q => q.id !== 'intro' && q.id !== 'ask'));
  const five = [...pool.filter(q => !old.includes(q.id)), ...pool.filter(q => old.includes(q.id))].slice(0, ASKED);
  const pa = D.shuffle(PA.map((_, i) => i).filter(i => i !== last.pa))[0];
  St.set('ivLast', { q: five.map(q => q.id), pa });
  V = { i: 0, t: [], stop: null, steps: [{ k: 'read', pa, s: Math.round(words(pa) / WPM * 60) }, ...[byId('intro'), ...QS.filter(q => five.includes(q)), byId('ask')].map(q => ({ k: 'q', q, s: LIMIT }))] };
}
const top = () => { if (box().getClientRects().length) window.scrollTo(0, 0); };
function draw(move) {
  const b = box(), end = V && V.i >= V.steps.length;
  $('#speakRest').hidden = !!V;                 // 面試中不顯示其他練習
  b.innerHTML = !V ? intro() : end ? review() : step();
  if (move) { top(); enter([...b.children].slice(0, 4), 1); }
}
const intro = () => `<div class="g"><div class="row"><h2 style="margin:0">整場模擬面試</h2><span class="sp"></span><span class="tag o">約 8 分鐘</span></div>
  <p class="sub" style="margin:8px 0 12px">照真實順序走一遍，每題都有倒數，要直接開口講。超過時間不會中斷，最後再一起回顧。</p>
  <ol class="route"><li>朗讀廣播</li><li>自我介紹</li><li>連問 ${ASKED} 題</li><li>反問考官</li></ol>
  <button class="btn" data-iv="start">開始面試</button></div>`;
function step() {
  const s = V.steps[V.i], read = s.k === 'read', on = !!V.stop, lastOne = V.i === V.steps.length - 1;
  return `<div class="g iv"><div class="row"><span class="tag b">${name(s)}</span><span class="sp"></span><button class="btn s sm" data-iv="quit">結束</button></div>
    <div class="dots" role="img" aria-label="第 ${V.i + 1} 關，共 ${V.steps.length} 關">${V.steps.map((_, i) => `<i class="${i < V.i ? 'ok' : i === V.i ? 'on' : ''}"></i>`).join('')}</div>
    ${read ? `<p class="sub small" style="margin:0">語速要快、咬字要清楚，不用翻譯</p><p class="ann">${esc(PA[s.pa].en)}</p>` : `<p class="quote ivq">${esc(s.q.q)}</p>`}
    ${ring(s.s)}
    <div class="row mid"><button class="btn" data-iv="${on ? 'next' : 'go'}">${!on ? '開始唸' : read ? '唸完了' : lastOne ? '講完了，看回顧' : '講完了，下一題'}</button></div></div>`;
}
function review() {
  const sum = V.t.reduce((a, b) => a + b, 0), over = V.steps.filter((s, i) => V.t[i] > s.s).length;
  const wpm = Math.round(words(V.steps[0].pa) / Math.max(1, V.t[0]) * 60), none = V.steps.filter(s => s.k === 'q' && !mine(s.q.id)).length;
  const row = (s, i) => `<details class="q"><summary><span class="qn">${i + 1}</span><span>${s.k === 'read' ? '朗讀英文廣播' : esc(s.q.q)}<br><span class="small ${V.t[i] > s.s ? 'hot' : 'sub'}">用了 ${secs(V.t[i])}${V.t[i] > s.s ? `，超過 ${V.t[i] - s.s} 秒` : ''}</span></span></summary><div class="qb">${s.k === 'read' ? `<p class="ann">${esc(PA[s.pa].en)}</p>` : `${guide(s.q)}<button class="btn s" data-write="${s.q.id}">${mine(s.q.id) ? '修改' : '寫下'}我的回答</button>`}</div></details>`;
  return `<div class="g mid"><p class="sub" style="margin:0">整場練完了</p><p class="big" style="margin:8px 0 14px">${Math.floor(sum / 60)}:${String(sum % 60).padStart(2, '0')}</p>
    <div class="stats xs" style="margin:0"><div class="stat"><b>${wpm}</b><span>朗讀每分鐘字數${wpm >= WPM ? '' : `<br>目標 ${WPM}`}</span></div><div class="stat"><b>${over}</b><span>超過時間的題數</span></div><div class="stat"><b>${none}</b><span>還沒寫回答的題數</span></div></div></div>
    <div class="g"><h2>逐題回顧</h2>${V.steps.map(row).join('')}</div>
    <p class="note">回顧不會存起來，離開後就清掉。</p>
    <div class="row mid" style="margin-bottom:14px"><button class="btn" data-iv="close">看完了</button><button class="btn s" data-iv="start">再來一場</button></div>`;
}
async function act(a) {
  if (a === 'start') { make(); draw(true); }
  if (a === 'go') { V.stop = run(box(), V.steps[0].s); $('[data-iv=go]', box()).textContent = '唸完了'; $('[data-iv=go]', box()).dataset.iv = 'next'; }
  if (a === 'next') {
    V.t.push(V.stop()); V.i++;
    const more = V.i < V.steps.length;
    draw(true);
    if (more) V.stop = run(box(), V.steps[V.i].s);
    else { V.stop = null; D.did(); }
  }
  if (a === 'quit') {
    const was = V;
    if (V.i && !await ask({ title: '要結束這場面試嗎？', message: `還有 ${V.steps.length - V.i} 關沒練，這一場不會有回顧。`, ok: '結束', danger: true })) return;
    if (V !== was) return;
    V.stop?.(); V = null; draw(true);
  }
  if (a === 'close') { V = null; draw(true); }
}

export function initInterview(tools) {
  D = tools;
  box().addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.iv) act(b.dataset.iv);
    else if (b.dataset.write) D.write(b.dataset.write);
  });
  draw();
}
