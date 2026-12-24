// 智慧複習的排程與單字對答案（只有計算，不碰畫面）
// 每個單字存成 [第幾級, 下次複習日, 第一次學的日子]；日子用「1970 年起的第幾天」表示

/** 第 0～5 級各隔幾天再考：答錯回到第 0 級，答對升一級 */
export const STEP = [1, 2, 4, 7, 14, 30];
/** 每天最多加入幾個新單字 */
export const NEW_A_DAY = 10;
export const today = () => { const d = new Date(); return Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 864e5); };

/** 作答後的新排程。還沒到期就答對的不提前升級，同一天反覆練習才不會把間隔拉太長 */
export function next(e, ok, day = today()) {
  if (!ok) return [0, day + STEP[0], e ? e[2] : day];
  if (!e) return [1, day + STEP[1], day];
  if (e[1] > day) return e;
  const lv = Math.min(e[0] + 1, STEP.length - 1);
  return [lv, day + STEP[lv], e[2]];
}

/** 今天的功課：到期的單字（拖最久、最不熟的在前）＋新單字（筆試考過的優先）
 *  max：今天新單字的上限 */
export function plan(words, srs, max = NEW_A_DAY, day = today()) {
  const seen = words.filter(v => srs[v.e]), at = v => srs[v.e];
  const due = seen.filter(v => at(v)[1] <= day).sort((a, b) => at(a)[1] - at(b)[1] || at(a)[0] - at(b)[0]);
  const learned = seen.filter(v => at(v)[2] === day).length;
  const rest = words.filter(v => !srs[v.e]).sort((a, b) => b.h - a.h);
  const fresh = rest.slice(0, Math.max(0, max - learned));
  return { due, fresh, all: [...due, ...fresh], learned, left: rest.length - fresh.length, tomorrow: seen.filter(v => at(v)[1] === day + 1).length };
}

/* ---------- 對答案：不分大小寫、標點和冠詞；有多種說法時寫對一種就算對 ---------- */
const norm = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\b(the|a|an)\b/g, ' ').replace(/\s+/g, ' ').trim();
const alts = e => e.split('/').flatMap(s => { const m = s.match(/\(([^)]+)\)/); const b = s.replace(/\([^)]*\)/g, ''); return m ? [b, m[1]] : [b]; }).map(norm).filter(Boolean);
export const right = (e, text) => alts(e).includes(norm(text));

/* ---------- 每日選擇題 ---------- */
// 每題存成 [選了第幾個, 哪天作答, 哪天答錯]；沒答錯或已經訂正，最後一個是 0；按「重新作答」後第一個是 -1

/** 每天換幾題；之前答錯的一天也最多出現這麼多題 */
export const MC_A_DAY = 5;
/** 今天的題目（n：題庫共幾題）。只用日期計算，同一天在手機和電腦上看到的是同一組。
 *  每次往後跳 37 題，文法、用語和對話才會混著出現；所以 n 不能是 37 的倍數 */
export const dayMc = (n, day = today()) => Array.from({ length: MC_A_DAY }, (_, k) => (day % Math.ceil(n / MC_A_DAY) * MC_A_DAY + k) * 37 % n);
/** 作答後的新紀錄。同一天先錯後對，隔天還是要再考 */
export const answerMc = (e, j, ok, day = today()) => [j, day, !ok || (e && e[2] === day) ? day : 0];
/** 之前答錯、還沒答對的題目，拖最久的先出；今天已經重考過的留在畫面上。rest：排在後面還沒出現的題數 */
export function missedMc(mc, n, day = today()) {
  const now = dayMc(n, day), L = Object.keys(mc).map(Number).filter(i => i < n && !now.includes(i));
  const did = L.filter(i => mc[i][1] === day), left = L.filter(i => mc[i][1] < day && mc[i][2]).sort((a, b) => mc[a][2] - mc[b][2] || a - b);
  const add = left.slice(0, Math.max(0, MC_A_DAY - did.length));
  return { show: [...did, ...add].sort((a, b) => a - b), rest: left.length - add.length };
}

/* ---------- 中英互翻、公司題默寫 ---------- */
// 每題存成 [第幾級, 下次複習日, 第一次練的日子, 最近一次練的日子]

/** v：0 不會（明天再考）、1 差一點（後天再考）、2 對了（照單字的間隔往後排） */
export const rate = (e, v, day = today()) => [...(v === 1 ? [0, day + 2, e ? e[2] : day] : next(e, v === 2, day)).slice(0, 3), day];
/** 挑下一題：之前不會的先考，再來是沒練過的，最後才是到期要複習的；今天練過的不重複 */
export function pickOne(ids, log, day = today()) {
  const left = ids.filter(k => !log[k] || log[k][3] !== day), at = k => log[k];
  const early = (a, b) => at(a)[1] - at(b)[1] || at(a)[0] - at(b)[0];
  const seen = left.filter(at).sort(early);
  return seen.find(k => at(k)[1] <= day && !at(k)[0]) ?? left.find(k => !at(k)) ?? seen[0] ?? null;
}
export const didToday = (ids, log, day = today()) => ids.filter(k => log[k] && log[k][3] === day);

/* ---------- 今日任務 ---------- */
/** 連續幾天有完成至少一項任務；今天還沒做時，先算到昨天 */
export function streak(days, day = today()) {
  const has = d => !!days[d] && Object.keys(days[d]).length > 0;
  let n = 0;
  for (let d = has(day) ? day : day - 1; has(d); d--) n++;
  return n;
}
