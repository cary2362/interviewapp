// 共用的介面元件：換頁動畫、返回鍵、底部面板、對話框、提示訊息
// 做法和股票帳、旅帳相同，三個 App 的手感才會一致
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const EASE_IOS = 'cubic-bezier(.32, .72, 0, 1)';
export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** 內容沒變就不重畫，省電也不會打斷動畫 */
export function paint(el, html) {
  if (el._html === html) return false;
  el._html = html; el.innerHTML = html;
  return true;
}

/** 分段按鈕：標示選到的那一格，膠囊會滑過去 */
export function pick(bar, b) {
  const bs = [...bar.querySelectorAll('button')], tabs = bar.matches('[role=tablist]');
  if (!$('.seg-ink', bar)) bar.insertAdjacentHTML('afterbegin', '<span class="seg-ink" aria-hidden="true"></span>');
  bar.style.setProperty('--n', bs.length); bar.style.setProperty('--i', bs.indexOf(b));
  bs.forEach(x => { x.classList.toggle('on', x === b); x.setAttribute(tabs ? 'aria-selected' : 'aria-pressed', x === b); });
}

/* ---------- 換頁動畫：舊畫面快速退場，新畫面柔和進場 ---------- */
/** el 留在原位淡出，播完才呼叫 hide() 真正隱藏 */
export function leave(el, dir, hide) {
  if (reduced() || !dir) { hide(); return; }
  const r = el.getBoundingClientRect();
  const bars = [...el.querySelectorAll('.seg[role=tablist], .xbar')].map(b => [b, b.getBoundingClientRect().top]);
  el.style.cssText = `position:fixed;top:${r.top}px;left:${r.left}px;width:${r.width}px;pointer-events:none`;
  bars.forEach(([b, top]) => {   // 黏在頂部的分段按鈕、考試計時列，離開時也留在原位
    const d = top - b.getBoundingClientRect().top;
    if (Math.abs(d) > 1) b.style.transform = `translateY(${d}px)`;
  });
  const a = el.animate([{ transform: 'none', opacity: 1 }, { transform: `translateX(${-16 * dir}px)`, opacity: 0 }], { duration: 100, easing: 'cubic-bezier(.4, 0, 1, 1)', fill: 'forwards' });
  const done = () => { el._leave = null; a.cancel(); el.style.cssText = ''; bars.forEach(([b]) => { b.style.transform = ''; }); };
  el._leave = done;
  a.finished.then(() => { if (el._leave === done) { done(); hide(); } }, () => { /* 還沒播完又切回來 */ });
}
/** dir：從哪一邊滑進來；0 = 第一次開啟，由下往上依序浮現 */
export function enter(els, dir) {
  if (reduced()) return;
  els.forEach((el, i) => {
    if (dir) el.animate([{ transform: `translateX(${32 * dir}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 360, delay: 40, easing: EASE_IOS, fill: 'backwards' });
    else el.animate([{ transform: 'translateY(14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 450, delay: Math.min(i, 5) * 50, easing: 'cubic-bezier(.2, .8, .2, 1)', fill: 'backwards' });
  });
}

/* ---------- 小動畫 ---------- */
export const smooth = () => (reduced() ? 'auto' : 'smooth');
const spring = () => getComputedStyle(document.documentElement).getPropertyValue('--spring').trim() || 'ease-out';
/** 篩選後的新清單淡入 */
export const fresh = el => { if (!reduced()) el.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: EASE_IOS }); };
/** 標記星號時彈一下 */
export const pop = el => { if (!reduced()) el.animate([{ transform: 'scale(.6)' }, { transform: 'none' }], { duration: 420, easing: spring() }); };
/** 答錯時左右晃一下 */
export const shake = el => { if (!reduced()) el.animate([0, -7, 6, -4, 2, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 380, easing: 'ease-out' }); };
/** 數字從 0 跑到目標 */
export function countUp(el, n, suffix = '', ms = 700) {
  if (reduced() || !n) return;
  const t0 = performance.now();
  (function step(t) {
    const p = Math.min(1, Math.max(0, (t - t0) / ms));
    el.textContent = Math.round(n * (1 - (1 - p) ** 3)) + suffix;
    if (p < 1) requestAnimationFrame(step);
  })(t0);
  setTimeout(() => { el.textContent = n + suffix; }, ms + 60);      // 動畫被系統暫停時，數字也不會停在半路
}
/* 滾動數字：每一位是一條 0～9 的直條，改 --d 就會滾到新的數字。位數從右邊對齊 */
const isDigit = c => c >= '0' && c <= '9';
function rollCell(c, k) {
  const el = document.createElement('span');
  if (isDigit(c)) { el.className = 'rd'; el.innerHTML = `<span class="rc" style="--d:${c};--k:${k}">${[...'0123456789'].map(x => `<i>${x}</i>`).join('')}</span>`; }
  else el.textContent = c;
  return el;
}
/** 從 from 滾到 to；from 沒給就從目前的數字開始 */
export function rollTo(el, to, from) {
  const text = String(to), old = from == null ? el.dataset.n ?? text : String(from);
  el.dataset.n = text;
  if (reduced() || old === text) { el.textContent = text; return; }
  el.innerHTML = '<span class="sr"></span><span class="roll" aria-hidden="true"></span>';
  el.firstChild.textContent = text;
  const pad = old.padStart(text.length, '0').slice(-text.length), box = el.lastChild;
  box.append(...[...pad].map((c, i) => rollCell(isDigit(text[i]) ? c : text[i], text.length - 1 - i)));
  void box.offsetWidth;                                  // 先停在舊的數字，再一起滾
  [...text].forEach((c, i) => { if (isDigit(c)) box.children[i].firstElementChild.style.setProperty('--d', c); });
}
/** 完成一項任務後，一道光沿著大卡的邊框繞一圈 */
export function beam(card) {
  if (reduced()) return;
  card.querySelectorAll('.beam').forEach(x => x.remove());
  const el = document.createElement('span');
  el.className = 'beam';
  el.addEventListener('animationend', () => el.remove());
  card.prepend(el);
}
/** 開口練習時不讓螢幕自動變暗（不支援的手機就照常） */
let lock = null, want = false;
export async function awake(on) {
  want = on;
  try {
    if (on && !lock) { const l = await navigator.wakeLock.request('screen'); if (want) lock = l; else await l.release(); }
    else if (!on && lock) { const l = lock; lock = null; await l.release(); }
  } catch (e) { lock = null; }
}
/** 翻卡：先轉到側面，換內容後再轉回來。swap() 要畫出「目前」的狀態，連點才不會錯 */
export function flip(el, swap) {
  el._flip?.cancel();
  if (reduced() || document.hidden) { swap(); return; }
  const side = d => ({ transform: `perspective(900px) rotateY(${d}deg)` });
  const a = el._flip = el.animate([side(0), side(90)], { duration: 120, easing: 'cubic-bezier(.4, 0, 1, 1)' });
  a.finished.then(() => { swap(); el._flip = el.animate([side(-90), side(0)], { duration: 280, easing: EASE_IOS }); }, () => { /* 又點了一次 */ });
}
/** <details> 展開／收合時高度平滑變化 */
export function fold(d, show = !(d._fold ? d._show : d.open)) {
  const from = d.offsetHeight;
  d._fold?.cancel(); d._fold = null; d._show = show;
  d.classList.toggle('shut', !show);
  if (reduced()) { d.open = show; return; }
  d.open = show;
  const to = d.offsetHeight;
  d.open = true;                       // 收合時要等動畫播完才真正關上
  d.style.overflow = 'hidden';
  const a = d._fold = d.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: show ? 360 : 260, easing: EASE_IOS });
  a.finished.then(() => { d._fold = null; d.open = show; d.style.overflow = ''; }, () => { /* 還沒播完又點了一次 */ });
}
document.addEventListener('click', e => {
  const s = e.target.closest('summary');
  if (s && !e.defaultPrevented) { e.preventDefault(); fold(s.parentElement); }
});
/** 清單中的一列收起來 */
export async function collapse(el) {
  if (reduced()) return;
  el.style.overflow = 'hidden';
  await el.animate([{ height: el.offsetHeight + 'px', opacity: 1 }, { height: 0, opacity: 0, paddingTop: 0, paddingBottom: 0 }], { duration: 220, easing: EASE_IOS, fill: 'forwards' }).finished.catch(() => {});
}

/* ---------- 瀏覽紀錄 ----------
   history.back() 要等一下才會生效，等待期間的其他動作先排隊，連點才不會亂掉 */
history.scrollRestoration = 'manual';      // 捲動位置由 App 自己記
let backing = null;
export const hist = fn => { if (backing) backing.push(fn); else fn(); };
function settle() { const q = backing; backing = null; if (q) q.forEach(hist); }
function histBack() {
  const mine = backing = [];
  history.back();
  setTimeout(() => { if (backing === mine) settle(); }, 600);
}
addEventListener('popstate', () => {
  if (backing) { settle(); return; }
  hide();      // 返回鍵先關面板，不會離開 App
});

/* ---------- 底部面板 ---------- */
const ov = $('#sheet'), panel = $('.panel', ov), scrim = $('.scrim', ov), body = $('#sheetBody');
let open = false, onClose = null, openedAt = 0, timer = 0, from = null;
let src = null, morph = null;            // 明細卡是從哪個元素放大的、正在播的動畫
const clearDrag = () => { ov.classList.remove('dragging'); panel.style.transform = scrim.style.opacity = ''; };

// 從小卡放大成明細卡，關閉時縮回原來的位置（參考 Motion Primitives 的 Morphing Dialog）
function grow(show) {
  if (morph?.playState === 'running') { morph.reverse(); return morph.finished; }
  const c = panel.getBoundingClientRect(), t = src.getBoundingClientRect(), side = (c.width - t.width) / 2;
  const seen = src.isConnected && t.width && t.bottom > 0 && t.top < innerHeight;
  const small = seen
    ? { transform: `translate(${t.left + t.width / 2 - c.left - c.width / 2}px, ${t.top - c.top}px)`, clipPath: `inset(0px ${side}px ${Math.max(0, c.height - t.height)}px ${side}px round 20px)`, opacity: 1 }
    : { transform: 'translateY(24px)', clipPath: 'inset(0px 0px 0px 0px round 24px)', opacity: 0 };
  const full = { transform: 'none', clipPath: 'inset(0px 0px 0px 0px round 24px)', opacity: 1 };
  morph = panel.animate(show ? [small, full] : [full, small], { duration: show ? 420 : 300, easing: EASE_IOS, fill: show ? 'backwards' : 'forwards' });
  return morph.finished;
}
const settleCard = () => { morph?.cancel(); morph = null; src?.classList.remove('lifted'); src = null; };

/** el：從哪張小卡放大（沒給就是從底部滑上來的面板） */
export function openSheet(html, cb, el = null) {
  body.innerHTML = html; panel.scrollTop = 0; onClose = cb || null;
  if (open) { enter([body], 1); return; }      // 面板已經開著，只換內容（例如「下一題」）
  clearTimeout(timer); settleCard();
  const act = document.activeElement;
  from = act?.matches(':focus-visible') ? act : null;   // 只有用鍵盤時才把焦點還回去
  clearDrag(); ov.classList.remove('closing'); ov.hidden = false;
  ov.classList.toggle('pop', !!el);
  if (el) { src = el; if (!reduced()) { grow(true).catch(() => { /* 還沒放大完就換了 */ }); el.classList.add('lifted'); } }
  open = true; openedAt = performance.now();
  document.documentElement.classList.add('sheeting');
  act?.blur?.();
  hist(() => { if (open && !history.state?.sheet) history.pushState({ sheet: true }, ''); });
}
function hide() {
  if (!open) return;
  open = false;
  if (ov.contains(document.activeElement)) document.activeElement.blur();
  if (from?.isConnected) from.focus({ preventScroll: true });
  const cb = onClose; onClose = null; cb?.();
  try { speechSynthesis.cancel(); } catch (e) { /* 沒有語音功能 */ }
  document.documentElement.classList.remove('sheeting');
  const done = () => { ov.hidden = true; ov.classList.remove('closing'); clearDrag(); settleCard(); };
  if (reduced()) { done(); return; }
  ov.classList.remove('dragging'); ov.classList.add('closing');
  if (src) { const s = src; grow(false).then(() => { if (!open && src === s) { clearTimeout(timer); done(); } }, () => { /* 又點了另一張 */ }); }
  timer = setTimeout(done, src ? 480 : 230);
}
export function closeSheet() {
  if (!open) return;
  hide();
  hist(() => { if (!open && history.state?.sheet) histBack(); });
}
// 按住把手或標題往下拖就能關閉；拖不夠遠會彈回去
let d = null;
panel.addEventListener('pointerdown', e => {
  if (!open || src || e.button || !matchMedia('(max-width: 759px)').matches) return;
  if (!e.target.closest('.grab, h2') || e.target.closest('button, a')) return;
  d = { y: e.clientY, dy: 0, lastY: e.clientY, lastT: e.timeStamp, v: 0, h: panel.offsetHeight };
  panel.setPointerCapture(e.pointerId);
});
panel.addEventListener('pointermove', e => {
  if (!d) return;
  const dt = e.timeStamp - d.lastT;
  if (dt > 0) d.v = (e.clientY - d.lastY) / dt;
  d.lastY = e.clientY; d.lastT = e.timeStamp; d.dy = Math.max(0, e.clientY - d.y);
  ov.classList.add('dragging');
  panel.style.transform = `translateY(${d.dy}px)`;
  scrim.style.opacity = 1 - Math.min(1, d.dy / d.h) * 0.9;
});
const endDrag = e => {
  if (!d) return;
  const { dy, v, h } = d, idle = e.timeStamp - d.lastT > 80;    // 停住再放開不算甩動
  d = null;
  if (e.type === 'pointerup' && (dy > h * 0.35 || (dy > 24 && v > 0.5 && !idle))) closeSheet();
  else clearDrag();
};
panel.addEventListener('pointerup', endDrag);
panel.addEventListener('pointercancel', endDrag);
// 面板還在滑上來時的點擊不算：多半是在清單上連點兩下
ov.addEventListener('click', e => {
  if (e.isTrusted && e.detail && performance.now() - openedAt < 350) { e.preventDefault(); e.stopPropagation(); }
}, true);
let down = null;
ov.addEventListener('pointerdown', e => { down = e.target; });
ov.addEventListener('click', e => { if (e.target === ov && down === ov) closeSheet(); });   // 點面板外面＝關閉
$('#sheetX').addEventListener('click', closeSheet);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && open && !$('dialog[open]')) closeSheet(); });
document.addEventListener('focusin', e => { if (open && !ov.contains(e.target) && !e.target.closest('#toast, dialog')) panel.focus({ preventScroll: true }); });

/* ---------- 對話框（取代瀏覽器內建的 confirm） ---------- */
export function ask({ title, message = '', ok = '確定', danger = false }) {
  return new Promise(res => {
    const dlg = document.createElement('dialog');
    dlg.className = 'alert';
    dlg.setAttribute('aria-label', title);
    dlg.innerHTML = `<h3>${esc(title)}</h3>${message ? `<p>${esc(message)}</p>` : ''}<div class="alert-btns"><button type="button" class="btn s" autofocus>取消</button><button type="button" class="btn ${danger ? 'r' : ''}">${esc(ok)}</button></div>`;
    let done = false;
    const finish = yes => {
      if (done) return;
      done = true;
      const remove = () => { dlg.close(); dlg.remove(); res(yes); };
      if (reduced()) { remove(); return; }
      dlg.classList.add('out'); setTimeout(remove, 150);
    };
    const [no, yes] = dlg.querySelectorAll('button');
    no.addEventListener('click', () => finish(false));
    yes.addEventListener('click', () => finish(true));
    dlg.addEventListener('click', e => { if (e.target === dlg) finish(false); });
    dlg.addEventListener('cancel', e => { e.preventDefault(); finish(false); });
    document.body.append(dlg);
    dlg.showModal();
  });
}

/* ---------- 提示訊息：螢幕頂部的膠囊，點一下可以提早收起（可以帶「復原」按鈕） ---------- */
const ICO = { ok: 'M5.5 12.5l4.2 4.2L18.5 8', warn: 'M12 6v7.5M12 17.5h.01', del: 'M5 7.5h14M9.5 7.5V5h5v2.5M7 7.5l.8 11.5h8.4L17 7.5' };
let toastT;
export function toast(msg, { kind = 'ok', action = '', onAction = null } = {}) {
  const root = $('#toast'), again = !!$('.toast:not(.out)', root);      // 前一則還在時直接換內容，不重新落下
  const el = document.createElement('div');
  el.className = `toast ${kind}${again ? ' again' : ''}`;
  el.innerHTML = `<div class="island"><i><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[kind]}"/></svg></i><span>${esc(msg)}</span>${action ? `<button type="button">${esc(action)}</button>` : ''}</div>`;
  root.replaceChildren(el);
  const shut = () => { if (el.classList.contains('out')) return; el.classList.add('out'); setTimeout(() => el.remove(), 260); };
  el.addEventListener('click', e => { if (e.target.closest('button')) onAction?.(); shut(); });
  clearTimeout(toastT); toastT = setTimeout(shut, action ? 6000 : 2600);
}
