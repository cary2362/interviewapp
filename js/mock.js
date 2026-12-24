// 模擬筆試：照三位面試者回報的題型出一份考卷，計時、計分、訂正
// 進行中的考卷存在這台裝置（mock），關掉 App 再打開可以接著寫；成績（exams）會同步
import * as St from './store.js';
import { SERVICES, VOC, SENT, MCQ, PARA } from './data.js';
import { right } from './srs.js';
import { pick, paint, enter, countUp, smooth, ask, toast } from './ui.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LIMIT = 30 * 60e3;
// 題型：名稱、題數、每題幾分（題型和題數來自面試經驗，配分是自訂的）
const PART = { mc: ['英文選擇', 5, 4], w: ['單字中翻英', 10, 3], s: ['句子中翻英', 2, 10], p: ['段落英翻中', 1, 15], v: ['公司服務項目', 5, 3] };
const KEYS = Object.keys(PART), full = k => PART[k][1] * PART[k][2], TOTAL = KEYS.reduce((n, k) => n + PART[k][1], 0);
const NUM = '一二三四五';

/** 默寫服務項目：回傳每一格對到第幾項服務，沒對到或重複的是 -1 */
export function matchSvc(list) {
  const hit = new Set();
  return list.map(x => {
    const t = (x || '').trim();
    const i = t ? SERVICES.findIndex((s, j) => !hit.has(j) && s.k.some(k => t.includes(k))) : -1;
    if (i > -1) hit.add(i);
    return i;
  });
}

let D, M = null, tick = 0;            // D：app.js 給的工具；M：目前這份考卷
const box = () => $('#mock');
const save = () => St.set('mock', M);
const word = e => VOC.find(v => v.e === e);
const valid = m => { try { return m.q.mc.every(i => MCQ[i]) && m.q.w.every(word) && m.q.s.every(i => SENT[i]) && !!PARA[m.q.p]; } catch (e) { return false; } };
const mmss = ms => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
// 交卷、開考後回到開頭；如果正在看別的分頁就不動它
const toTop = () => { if (!box().getClientRects().length) return; window.scrollTo(0, 0); enter([...box().children].slice(0, 4), 1); };

/* ---------- 出題 ---------- */
function make() {
  const idx = a => D.shuffle(a.map((_, i) => i)), last = St.get('mockLast', {});
  // 上次考過的排到後面，連考兩次才不會一樣
  const rot = (a, old) => [...a.filter(i => !(old || []).includes(i)), ...a.filter(i => (old || []).includes(i))];
  const w = new Set(), take = (L, n) => D.shuffle(L).forEach(v => { if (n > 0 && !w.has(v.e)) { w.add(v.e); n--; } });
  take(VOC.filter(v => v.h), 4);                 // 面試者回報考過的
  take(VOC.filter(v => D.isWeak(v.e)), 3);       // 自己不熟的
  take(VOC, 10 - w.size);
  const old = SENT.map((_, i) => i).filter(i => SENT[i][2]), other = SENT.map((_, i) => i).filter(i => !SENT[i][2]);
  const q = {
    mc: rot(idx(MCQ), last.mc).slice(0, 5), w: D.shuffle([...w]),
    s: [rot(D.shuffle(old), last.s)[0], rot(D.shuffle(other), last.s)[0]], p: rot(idx(PARA), last.p)[0],
  };
  St.set('mockLast', { mc: q.mc, s: q.s, p: [q.p] });
  const at = Date.now();
  M = { at, end: at + LIMIT, q, a: { mc: Array(5).fill(null), w: Array(10).fill(''), s: ['', ''], p: [''], v: Array(5).fill('') } };
  save();
}
const blank = () => KEYS.reduce((n, k) => n + M.a[k].filter(x => x === null || x === '' || (typeof x === 'string' && !x.trim())).length, 0);

/* ---------- 計分 ---------- */
// 選擇、單字、服務項目自動改；句子和段落沒有標準答案，對照參考答案自己打分（null＝還沒打）
function parts() {
  return {
    mc: M.q.mc.filter((i, n) => M.a.mc[n] === MCQ[i].a).length * PART.mc[2],
    w: M.ok.w.filter(Boolean).length * PART.w[2],
    s: M.ok.s.reduce((n, x) => n + (x || 0), 0),
    p: M.ok.p[0] || 0,
    v: M.ok.v.filter(i => i > -1).length * PART.v[2],
  };
}
const sum = p => KEYS.reduce((n, k) => n + p[k], 0);
const pending = () => [...M.ok.s, ...M.ok.p].filter(x => x === null).length;
function log() {
  const all = St.get('exams', {}), p = parts();
  all[M.at] = { s: sum(p), t: Math.round((M.done - M.at) / 1000), p: KEYS.map(k => p[k]), w: pending() ? 1 : 0 };
  St.set('exams', all);
}
function finish(auto) {
  clearInterval(tick);
  M.done = Math.min(Date.now(), M.end);
  M.ok = { w: M.q.w.map((e, i) => right(e, M.a.w[i])), v: matchSvc(M.a.v), s: M.a.s.map(t => t.trim() ? null : 0), p: M.a.p.map(t => t.trim() ? null : 0) };
  M.q.w.forEach((e, i) => D.grade(e, M.ok.w[i]));       // 單字結果直接排進智慧複習
  save(); log(); draw(); D.refresh();
  if (auto) toast('時間到，已自動交卷');
}

/* ---------- 畫面 ---------- */
function draw() {
  const b = box(), run = M && !M.done, over = run && Date.now() >= M.end;
  $('#examRest').hidden = !!M;                          // 考試中不顯示下面的練習題和答案
  b._html = null;
  if (!M) { b.innerHTML = intro(); return; }
  if (over) { b.innerHTML = `<div class="g"><h2>模擬筆試的時間到了</h2><p class="sub">寫過的答案都還在，可以直接交卷看成績。</p><div class="row"><button class="btn" data-x="late">看成績</button><button class="btn s" data-x="quit">這次不算</button></div></div>`; return; }
  b.innerHTML = run ? paper() : result();
  if (run) { clock(); clearInterval(tick); tick = setInterval(clock, 1000); }
  else $$('.seg[data-self]', b).forEach(sg => { const v = M.ok[sg.dataset.self][+sg.dataset.i], x = v !== null && $(`[data-p="${v}"]`, sg); if (x) pick(sg, x); });
}
/** 考試進行中（還沒交卷，或成績還沒看完） */
export const testing = () => !!M;
export const redrawMock = () => { if (!M && box()) box().innerHTML = intro(); };
function intro() {
  const L = Object.entries(St.get('exams', {})).sort((a, b) => a[0] - b[0]).map(([k, v]) => ({ at: +k, ...v }));
  const z = L[L.length - 1], day = z && new Date(z.at);
  return `<div class="g"><div class="row"><h2 style="margin:0">模擬筆試</h2><span class="sp"></span><span class="tag o">筆試沒過就沒有面試</span></div>
    <p class="sub" style="margin:8px 0 12px">照三位面試者的題型出一份考卷：${KEYS.map(k => `${PART[k][0]} ${PART[k][1]} ${k === 'p' ? '段' : k === 'v' ? '項' : '題'}`).join('、')}。限時 30 分鐘，滿分 100。</p>
    ${z ? `<div class="stats xs"><div class="stat"><b>${z.s}</b><span>上次（${day.getMonth() + 1}/${day.getDate()}）${z.w ? '<br>還沒打完分' : ''}</span></div><div class="stat"><b>${Math.max(...L.map(x => x.s))}</b><span>最高分</span></div><div class="stat"><b>${L.length}</b><span>考過幾次</span></div></div>` : ''}
    <button class="btn" data-x="start">開始考試</button>
    <p class="note" style="margin:12px 0 0">時間和配分是自訂的，面試者沒有提到實際標準。</p></div>`;
}
const head = (k, tip = '') => `<h2>${NUM[KEYS.indexOf(k)]}、${PART[k][0]}</h2><p class="sub small" style="margin-top:-6px">每${k === 'p' ? '段' : k === 'v' ? '項' : '題'} ${PART[k][2]} 分${tip}</p>`;
const field = (k, i, label, extra = '') => `<input type="text" data-k="${k}" data-i="${i}" value="${esc(M.a[k][i])}" aria-label="${esc(label)}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="next" ${extra}>`;
const area = (k, i, label, ph) => `<textarea data-k="${k}" data-i="${i}" aria-label="${esc(label)}" placeholder="${ph}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">${esc(M.a[k][i])}</textarea>`;
function paper() {
  return `<div class="xbar"><b id="xT"></b><span class="sub small" id="xN"></span><span class="sp"></span><button class="btn" data-x="end">交卷</button></div>
  <div class="paper">
  <div class="g">${head('mc')}${M.q.mc.map((q, n) => `<div class="mc" role="radiogroup" aria-label="第 ${n + 1} 題"><b>${n + 1}. ${esc(MCQ[q].q)}</b>${MCQ[q].o.map((o, j) => `<button class="opt ${M.a.mc[n] === j ? 'sel' : ''}" role="radio" aria-checked="${M.a.mc[n] === j}" data-q="${n}" data-o="${j}">(${'ABCD'[j]}) ${esc(o)}</button>`).join('')}</div>`).join('')}</div>
  <div class="g">${head('w', '，拼字要正確')}${M.q.w.map((e, i) => `<label class="xw"><span>${i + 1}. ${esc(word(e).z)}</span>${field('w', i, word(e).z)}</label>`).join('')}</div>
  <div class="g">${head('s')}${M.q.s.map((x, i) => `<p style="margin:12px 0 8px"><b>${i + 1}. ${esc(SENT[x][0])}</b></p>${area('s', i, SENT[x][0], '寫下英文翻譯')}`).join('')}</div>
  <div class="g">${head('p')}<p class="ann">${esc(PARA[M.q.p].en)}</p>${area('p', 0, '段落翻譯', '寫下中文翻譯')}</div>
  <div class="g">${head('v')}<p><b>請列舉 5 項桃園航勤的服務項目。</b></p>${M.a.v.map((_, i) => `<div style="margin-bottom:8px">${field('v', i, `第 ${i + 1} 項`, `placeholder="第 ${i + 1} 項"`)}</div>`).join('')}</div>
  <div class="row" style="justify-content:center;margin-bottom:14px"><button class="btn" data-x="end">寫完了，交卷</button><button class="btn s" data-x="quit">放棄這次</button></div></div>`;
}
function clock() {
  const left = M.end - Date.now(), t = $('#xT');
  if (left <= 0) { finish(true); toTop(); return; }
  if (!t) return;
  t.textContent = mmss(left); t.classList.toggle('hot', left < 5 * 60e3);
  $('#xN').textContent = `已寫 ${TOTAL - blank()} / ${TOTAL}`;
}
const scoreCard = () => {
  const p = parts(), n = pending();
  return `<p class="sub" style="margin:0">模擬筆試成績</p><p class="big" style="margin:8px 0"><span id="xS">${sum(p)}</span> / 100</p>
    <p class="sub">${n ? `還有 ${n} 題要對照參考答案自己打分，往下看` : `用時 ${mmss(M.done - M.at)}`}</p>
    ${KEYS.map(k => `<div class="bar xr"><span>${PART[k][0]}</span><s><i style="width:${p[k] / full(k) * 100}%"></i></s><span>${p[k]}/${full(k)}</span></div>`).join('')}`;
};
const mark = ok => `<b class="${ok ? 'ok' : 'no'}">${ok ? '✓' : '✗'}</b>`;
const self = (k, i, step) => M.a[k][i].trim()
  ? `<p class="small sub" style="margin:0 0 6px">對照後幫自己打分</p><div class="seg mini" data-self="${k}" data-i="${i}" style="margin:0 0 14px"><button data-p="0">不會</button><button data-p="${step}">差一點</button><button data-p="${PART[k][2]}">寫對了</button></div>`
  : '<p class="no small">沒有作答，0 分</p>';
const compare = (mine, ref) => `<dl class="xc"><dt>你的答案</dt><dd>${mine.trim() ? esc(mine) : '（沒有作答）'}</dd><dt>參考答案</dt><dd style="color:var(--blue)">${esc(ref)}</dd></dl>`;
function result() {
  const miss = SERVICES.filter((_, i) => !M.ok.v.includes(i)).map(s => s.n);
  return `<div class="g" id="xScore" style="text-align:center">${scoreCard()}</div>
  <div class="g">${head('mc')}${M.q.mc.map((q, n) => { const m = MCQ[q], a = M.a.mc[n]; return `<div class="mc"><b>${n + 1}. ${esc(m.q)}</b>${m.o.map((o, j) => j === m.a || j === a ? `<div class="opt ${j === m.a ? 'ok' : 'no'}">(${'ABCD'[j]}) ${esc(o)}</div>` : '').join('')}<p class="small ${a === m.a ? 'ok' : 'no'}">${a === m.a ? '答對！' : a === null ? '沒有作答。' : '答錯。'}${esc(m.e)}</p></div>`; }).join('')}</div>
  <div class="g">${head('w', '。答錯的已加入「不熟」，明天會再出現')}<ul class="list">${M.q.w.map((e, i) => `<li class="xa">${mark(M.ok.w[i])}<div>${esc(word(e).z)}　<b style="color:var(--blue)">${esc(e)}</b>${M.ok.w[i] ? '' : `<div class="small no">你寫的：${M.a.w[i].trim() ? esc(M.a.w[i]) : '（空白）'}</div>`}</div></li>`).join('')}</ul></div>
  <div class="g">${head('s')}${M.q.s.map((x, i) => `<p style="margin:12px 0 8px"><b>${i + 1}. ${esc(SENT[x][0])}</b></p>${compare(M.a.s[i], SENT[x][1])}${self('s', i, 5)}`).join('')}</div>
  <div class="g">${head('p')}<p class="ann">${esc(PARA[M.q.p].en)}</p>${compare(M.a.p[0], PARA[M.q.p].zh)}${self('p', 0, 8)}</div>
  <div class="g">${head('v')}<ul class="list">${M.a.v.map((t, i) => `<li class="xa">${mark(M.ok.v[i] > -1)}<div>${t.trim() ? esc(t) : '（空白）'}</div></li>`).join('')}</ul>${miss.length ? `<p class="sub small" style="margin:10px 0 0">沒寫到的服務：${miss.join('、')}</p>` : ''}</div>
  <div class="row" style="justify-content:center;margin-bottom:14px"><button class="btn" data-x="close">看完了</button><button class="btn s" data-x="start">再考一次</button></div>`;
}

/* ---------- 操作 ---------- */
async function act(x) {
  if (x === 'start') { make(); draw(); toTop(); }
  if (x === 'late') { finish(); toTop(); }
  if (x === 'close') {
    if (pending() && !await ask({ title: '還沒打完分', message: `還有 ${pending()} 題沒打分，會先以 0 分計算。`, ok: '直接結束' })) { $('.seg[data-self]:not(:has(.on))', box())?.scrollIntoView({ block: 'center', behavior: smooth() }); return; }
    M = null; save(); draw(); toTop();
  }
  if (x === 'quit') {
    if (!await ask({ title: '放棄這次考試？', message: '寫過的答案會清掉，也不會留下成績。', ok: '放棄', danger: true }) || !M || M.done) return;
    clearInterval(tick); M = null; save(); draw(); toTop();
  }
  if (x === 'end') {
    const n = blank();
    if (!await ask({ title: '要交卷嗎？', message: n ? `還有 ${n} 題沒寫。` : '全部都寫完了。', ok: '交卷' }) || !M || M.done) return;   // 確認途中時間到，已經自動交卷
    finish(); toTop(); countUp($('#xS'), sum(parts()));
  }
}
export function initMock(tools) {
  D = tools;
  M = St.get('mock', null);
  if (M && !valid(M)) { M = null; save(); }             // 題庫改版後舊考卷對不上，就不接續
  const b = box();
  b.addEventListener('click', e => {
    const x = e.target.closest('button'); if (!x) return;
    if (x.dataset.x) { act(x.dataset.x); return; }
    if (x.dataset.q) {
      M.a.mc[+x.dataset.q] = +x.dataset.o; save(); clock();
      $$(`[data-q="${x.dataset.q}"]`, b).forEach(y => { y.classList.toggle('sel', y === x); y.setAttribute('aria-checked', y === x); });
      return;
    }
    const sg = x.closest('[data-self]');
    if (sg) { M.ok[sg.dataset.self][+sg.dataset.i] = +x.dataset.p; pick(sg, x); save(); log(); paint($('#xScore'), scoreCard()); if (!pending()) toast(`打完分了，總分 ${sum(parts())}`); }
  });
  b.addEventListener('input', e => { const { k, i } = e.target.dataset; if (k && M && !M.done) { M.a[k][+i] = e.target.value; save(); clock(); } });
  b.addEventListener('keydown', e => {                  // 按 Enter 跳到下一格
    if (e.key !== 'Enter' || e.isComposing || e.target.tagName !== 'INPUT') return;
    const L = $$('input, textarea', b), n = L[L.indexOf(e.target) + 1];
    if (n) n.focus(); else e.target.blur();
  });
  draw();
}
