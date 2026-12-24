// 每日小練習：中英互翻（一句中翻英、一句英翻中）和公司題默寫
// 練習紀錄（tr、co）會同步；寫到一半的內容只存在這台裝置（trNow、coNow）
import * as St from './store.js';
import { SENT, EZ, CO, SERVICES } from './data.js';
import { today, rate, pickOne, didToday } from './srs.js';
import { matchSvc } from './mock.js';
import { pick, paint, fresh, shake } from './ui.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let D;                                          // app.js 給的工具
const back = e => { const n = e[1] - today(); return n <= 1 ? '明天再出現' : n === 2 ? '後天再出現' : `${n} 天後再複習`; };

/* ========== 中英互翻 ========== */
// z：中翻英（考過的先出）、e：英翻中。題號是 z0、e3 這種寫法
const DIR = {
  z: { t: '中翻英', ids: SENT.map((_, i) => i).sort((a, b) => (SENT[b][2] || 0) - (SENT[a][2] || 0) || a - b).map(i => 'z' + i), ph: '寫下英文翻譯', of: k => { const [q, a, h] = SENT[+k.slice(1)]; return { q, a, en: a, h }; } },
  e: { t: '英翻中', ids: EZ.map((_, i) => 'e' + i), ph: '寫下中文翻譯', of: k => { const [q, a] = EZ[+k.slice(1)]; return { q, a, en: q }; } },
};
const DIRS = Object.keys(DIR);
let tr, now;                                    // now[方向]：{ k 題號, t 我寫的, s 0 作答 1 對答案 2 打完分, v 自評, p 打分前的紀錄, d 哪天 }
const saveNow = () => St.set('trNow', now);
function trCur(dir) {
  const { ids } = DIR[dir], day = today();
  let c = now[dir];
  if (c && (!ids.includes(c.k) || (c.s === 2 && c.d !== day))) c = null;      // 昨天練完的，換新的一句
  // 還沒開始寫，而今天已經在別台裝置練過了
  const did = didToday(ids, tr).at(-1);
  if (did && (!c || (!c.s && !c.t && !c.x))) c = { k: did, t: '', s: 2, d: day };
  return now[dir] = c || { k: pickOne(ids, tr), t: '', s: 0, d: day };
}
export const trDone = () => DIRS.filter(d => didToday(DIR[d].ids, tr).length).length;
const say = t => `<button class="ib" data-say="${esc(t)}" aria-label="聽發音">${D.ic('speak')}</button>`;
function trHtml(dir) {
  const c = trCur(dir), x = DIR[dir].of(c.k), e = tr[c.k];
  const head = `<div class="row"><span class="tag b">${DIR[dir].t}</span><span class="tag ${x.h ? 'o' : ''}">${x.h ? '考過' : '自編練習'}</span><span class="sp"></span>${dir === 'e' || c.s ? say(x.en) : ''}</div><p class="tq">${esc(x.q)}</p>`;
  if (!c.s) return `${head}<textarea data-tr="${dir}" aria-label="${DIR[dir].t}" placeholder="${DIR[dir].ph}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></textarea><button class="btn" data-trx="check" data-d="${dir}">對照答案</button>`;
  const cmp = `<dl class="xc">${c.t.trim() ? `<dt>你的答案</dt><dd>${esc(c.t)}</dd>` : ''}<dt>參考答案</dt><dd class="blue">${esc(x.a)}</dd></dl>`;
  const seg = `<p class="small sub" style="margin:0 0 6px">意思對就算對，自己打分</p><div class="seg mini" data-rate="${dir}" style="margin:0"><button data-p="0">不會</button><button data-p="1">差一點</button><button data-p="2">寫對了</button></div>`;
  return head + cmp + (c.s === 2 && c.v == null ? '' : seg)
    + (c.s === 2 ? `<div class="row" style="margin-top:12px"><span class="ok small"><b>✓ 今天練過了</b>${e ? `，${back(e)}` : ''}</span><span class="sp"></span><button class="btn s" data-trx="more" data-d="${dir}">再練一句</button></div>` : '');
}
function drawTr(dir) {
  const b = $('#tr-' + dir), c = trCur(dir);
  if (!paint(b, trHtml(dir))) return false;
  const t = $('textarea', b); if (t) t.value = c.t;
  const sg = $('.seg', b), on = sg && c.v != null && $(`[data-p="${c.v}"]`, sg); if (on) pick(sg, on);
  return true;
}

/* ========== 公司題默寫 ========== */
// 對答案不管大小寫、空格和標點
const norm = s => (s || '').normalize('NFKC').toLowerCase().replace(/[\s\p{P}\p{S}]/gu, '');
const keys = q => [...q.c.matchAll(/\{([^}]+)\}/g)].map(m => m[1]);
const coId = CO.map(q => q.id), byId = k => CO.find(q => q.id === k);
const PASS = 5;                                 // 筆試要寫 5 項服務
let co, cn;                                     // cn：{ k 題目, full 整句默寫, a 我寫的, s 0 作答 2 對完了, r 每格對不對, ok, d 哪天 }
const saveCo = () => St.set('coNow', cn);
export const coDone = () => didToday(coId, co).length > 0;
function coCur() {
  const day = today();
  if (cn && (!byId(cn.k) || (cn.s && cn.d !== day))) cn = null;
  const did = didToday(coId, co).at(-1);
  if (did && (!cn || (!cn.s && !cn.a.some(Boolean) && !cn.x))) cn = { k: did, a: [], s: 2, d: day };
  if (!cn) coPick();
  return cn;
}
function coPick(x) {
  const k = pickOne(coId, co) || coId[Math.floor(Math.random() * coId.length)], q = byId(k);
  const full = !!q.c && (co[k]?.[0] || 0) >= 2;                    // 練熟了就改成整句默寫
  cn = { k, full, a: Array(q.c ? (full ? 1 : keys(q).length) : k === 'svc' ? 9 : 1).fill(''), s: 0, d: today(), x: x ? 1 : 0 };
}
const inp = (i, cls = '', style = '', label = '') => `<input type="text" data-co="${i}" class="${cls}" style="${style}" aria-label="${label || `第 ${i + 1} 格`}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="next">`;
function coHtml() {
  const c = coCur(), q = byId(c.k), e = co[c.k], shown = c.s && !c.r;       // shown：在別台裝置練過，只看答案
  const cls = i => (c.s && c.r ? (c.r[i] ? 'good' : c.a[i].trim() || q.id !== 'svc' ? 'bad' : '') : '');
  let ask = '';
  if (!shown) {
    if (q.id === 'svc') ask = `<div class="nine">${c.a.map((_, i) => inp(i, cls(i), '', `第 ${i + 1} 項`)).join('')}</div>`;
    else if (!q.c) ask = inp(0, cls(0), '', '答案');
    else if (c.full) ask = `<textarea data-co="0" aria-label="答案" placeholder="整句默寫出來" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" ${c.s ? 'readonly' : ''}></textarea>`;
    else { let i = 0; ask = `<p class="cloze">${q.c.split(/(\{[^}]+\})/).map(p => (p[0] === '{' ? inp(i, 'bl ' + cls(i++), `width:${Math.max(4, [...p].reduce((n, ch) => n + (ch > '\u2e80' ? 1 : .56), 1.2)).toFixed(1)}em`) : esc(p).replace(/\n/g, '<br>'))).join('')}</p>`; }
  }
  const hit = c.r ? c.r.filter(Boolean).length : 0, miss = q.id === 'svc' && c.r ? SERVICES.filter((_, i) => !c.r.includes(i + 1)).map(s => s.n) : [];
  const msg = !c.s || shown ? '' : c.ok
    ? (q.id === 'svc' ? `寫出 ${hit} 項，過關！${miss.length ? `還有：${miss.join('、')}` : ''}` : '全對！')
    : q.id === 'svc' ? `寫出 ${hit} 項，筆試要 ${PASS} 項。沒寫到：${miss.join('、')}` : q.c ? `對 ${hit} / ${c.r.length}，正確答案在下面` : '再對照一次，正確答案在下面';
  const answer = c.s && (shown || !c.ok) ? `<dl class="xc"><dt>正確答案</dt><dd>${q.id === 'svc' ? SERVICES.map(s => s.n).join('、') : q.c ? esc(q.c).replace(/\{([^}]+)\}/g, '<b class="blue">$1</b>') : `<b class="blue">${esc(q.a)}</b>`}</dd></dl>` : '';
  return `<div class="row"><span class="tag b">${esc(q.n)}</span>${q.tag ? `<span class="tag o">${esc(q.tag)}</span>` : ''}${c.full ? '<span class="tag">整句默寫</span>' : ''}</div><p class="tq">${esc(q.q)}</p>${ask}
    ${msg ? `<p id="coMsg" role="status" class="${c.ok ? 'ok' : 'no'}" style="margin:0 0 10px;font-weight:700">${msg}</p>` : ''}${answer}
    ${c.s ? `<div class="row"><span class="small ${c.ok === false ? 'sub' : 'ok'}"><b>✓ 今天練過了</b>${e ? `，${back(e)}` : ''}</span><span class="sp"></span><button class="btn s" data-cox="more">再練一題</button></div>` : '<button class="btn" data-cox="check">對答案</button>'}`;
}
function drawCo() {
  const b = $('#coBox'), c = coCur();
  if (!paint(b, coHtml())) return false;
  $$('[data-co]', b).forEach(x => { x.value = c.a[+x.dataset.co] || ''; if (c.s) x.readOnly = true; });
  return true;
}
/** 記錄一題默寫的結果（九大服務頁的默寫測驗也算） */
export function recordCo(k, ok) {
  co[k] = rate(co[k], ok ? 2 : 0); St.set('co', co);
  D.did('co');
}
function coCheck() {
  const c = cn, q = byId(c.k);
  if (!c.a.some(x => x.trim())) { D.toast('先寫寫看再對答案', { kind: 'warn' }); $('[data-co]', $('#coBox'))?.focus(); return; }
  if (q.id === 'svc') { c.r = matchSvc(c.a).map(i => i + 1); c.ok = c.r.filter(Boolean).length >= PASS; }      // 存第幾項服務（1～9），0＝沒對到
  else if (!q.c) { c.r = [[q.a, ...q.ok].some(a => norm(a) === norm(c.a[0]))]; c.ok = c.r[0]; }
  else { c.r = keys(q).map((k, i) => (c.full ? norm(c.a[0]).includes(norm(k)) : norm(c.a[i]) === norm(k))); c.ok = c.r.every(Boolean); }
  c.s = 2; c.d = today(); saveCo();
  recordCo(c.k, c.ok);
  drawCo();
  $$('#coBox input.bad').forEach(shake); fresh($('#coMsg'));
}

/* ========== 共用 ========== */
/** 紀錄有變動（例如從別台裝置同步過來）時重畫；正在打字的那一題不動 */
export function redrawDrill() {
  tr = St.get('tr', {}); co = St.get('co', {});
  DIRS.forEach(drawTr); drawCo();
}
export function initDrill(tools) {
  D = tools; tr = St.get('tr', {}); co = St.get('co', {}); now = St.get('trNow', {}); cn = St.get('coNow', null);
  $('#trBox').innerHTML = DIRS.map(d => `<div class="trq" id="tr-${d}"></div>`).join('');
  $('#trBox').addEventListener('input', e => { const d = e.target.dataset.tr; if (d) { now[d].t = e.target.value; saveNow(); } });
  $('#trBox').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const sg = b.closest('[data-rate]'), d = sg ? sg.dataset.rate : b.dataset.d; if (!d) return;
    const c = now[d];
    if (sg) {
      if (c.s < 2) c.p = tr[c.k] || null;                          // 改分數時，從打分前的紀錄重新算
      c.v = +b.dataset.p; c.s = 2; c.d = today();
      tr[c.k] = rate(c.p, c.v); St.set('tr', tr); saveNow(); drawTr(d);
      if (trDone() === DIRS.length) D.did('tr'); else D.refresh();
    } else if (b.dataset.trx === 'check') { c.s = 1; saveNow(); drawTr(d); fresh($(`#tr-${d} .xc`)); }
    else if (b.dataset.trx === 'more') { const k = pickOne(DIR[d].ids, tr); if (!k) return; now[d] = { k, t: '', s: 0, d: today(), x: 1 }; saveNow(); drawTr(d); fresh($('#tr-' + d)); }
  });
  $('#coBox').addEventListener('input', e => { const i = e.target.dataset.co; if (i != null && !cn.s) { cn.a[+i] = e.target.value; saveCo(); } });
  $('#coBox').addEventListener('keydown', e => {                  // 按 Enter 跳到下一格，最後一格就對答案
    if (e.key !== 'Enter' || e.isComposing || e.repeat || e.target.tagName !== 'INPUT' || cn.s) return;
    const L = $$('input', $('#coBox')), n = L[L.indexOf(e.target) + 1];
    if (n) n.focus(); else { e.target.blur(); coCheck(); }
  });
  $('#coBox').addEventListener('click', e => {
    const b = e.target.closest('[data-cox]'); if (!b) return;
    if (b.dataset.cox === 'check') coCheck(); else { coPick(true); saveCo(); drawCo(); fresh($('#coBox')); }
  });
  redrawDrill();
}
