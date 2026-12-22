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
