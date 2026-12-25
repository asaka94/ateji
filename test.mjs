// node ateji/test.mjs
import { readFileSync } from 'node:fs'; import { runInThisContext } from 'node:vm';
for (const f of ['kanji.js', 'engine.js', 'lang.js', 'seal.js']) runInThisContext(readFileSync(new URL(f, import.meta.url), 'utf8'), f);
const { READ, MEAN } = KANJI, A = Ateji; let bad = 0;
const no = m => { bad++; console.log('NG', m); };
for (const [r, ks] of Object.entries(READ)) for (const k of ks) if (!MEAN[k]) no(`意味なし ${r}:${k}`);
const used = new Set(Object.values(READ).flat()); for (const k in MEAN) if (!used.has(k)) no(`未使用 ${k}`);
// 画面の言語: 英語と同じ項目・同じ個数の選択肢があり、漢字の意味が全部訳されていること
{
  const pick = (f, re) => runInThisContext('({' + readFileSync(new URL(f, import.meta.url), 'utf8').match(re)[1] + '})');
  const base = { UI: pick('index.html', /\n  en: \{([\s\S]*?)\},?\n  ja:/), SEAL: pick('seal-ui.js', /\n  en: \{([\s\S]*?)\},?\n  ja:/) };
  for (const kind of ['UI', 'SEAL']) for (const [l, t] of Object.entries(LANG[kind])) for (const [k, v] of Object.entries(base[kind])) if (!t[k] || Array.isArray(v) && (t[k].length !== v.length || t[k].some(x => !x))) no(`訳が無い ${kind} ${l}.${k}`);
  for (const [l, m] of Object.entries(LANG.MEAN)) { for (const k in MEAN) if (!m[k]) no(`意味の訳が無い ${l} ${k}`); for (const k in m) if (!MEAN[k]) no(`余分な訳 ${l} ${k}`); }
}
const T = [
 ['Michael','en','マイケル'],['Olivia Smith','en','オリヴィア スミス'],['Brooke','en',null],['Trent','en','トレント'],['Shelby','en',null],['Wade','en','ウェイド'],
 ['Alejandro','es','アレハンドロ'],['Guadalupe','es','グアダルペ'],['Íñigo','es','イニゴ'],['Joaquín','es','ホアキン'],
 ['Étienne','fr','エティエン'],['Jean-Luc','fr','ジャン リュク'],['Amélie','fr','アメリ'],['Céline','fr','セリン'],
 ['Jürgen Schneider','de','ユルゲン シュナイダー'],['Wolfgang','de','ヴォルフガング'],['Lorenzo','it','ロレンツォ'],['Giorgia','it','ジョルジャ'],['Beatrice','it','ベアトリチェ'],
 ['João','pt','ジョアン'],['Guilherme','pt','ギリェルメ'],['Łukasz','auto','ウカシュ'],['Çağlar','tr','チャーラル'],['Nguyễn Minh Anh','auto','グエン ミン アン'],
 ['김민준','auto','キム ミンジュン'],['이서연','auto','イ ソヨン'],['박지성','auto','パク ジソン'],['은우','auto','ウヌ'],
 ['Иван Петров','auto','イヴァン ペトロフ'],['Наташа','auto','ナタシャ'],['Игорь','auto','イゴリ'],['Дмитрий','auto','ドミトリー'],['Олена','auto','オレナ'],
 ['Νίκος','auto','ニコス'],['Γιάννης','auto','ヤニス'],['محمد','auto','ムハンマド'],['نادر','auto','ナーディル'],['אורי','auto','ウリ'],['אופיר','auto',null],['דוד','auto','ダヴィド'],
 ['प्रिया','auto','プリヤ'],['राहुल','auto','ラーフル'],['अमित','auto','アミト'],['সুমন','auto',null],['ரவி','auto','ラヴィ'],['สมชาย','auto','ソムチャイ'],['กมล','auto','カモン'],['مهدی','auto','マフディー'],['مهدي','auto','マフディー'],['วิชัย','auto','ウィチャイ'],
 ['ნინო','auto','ニノ'],['Արամ','auto','アラム'],['Alejandro Guadalupe','auto','アレハンドロ グアダルペ'],['Jean-Luc','auto','ジャン リュク'],['Emma','auto','エマ'],['さくら','auto','サクラ'],['O\'Brien','en',null],['王小明','auto',''],['Budi','id','ブディ']];
for (const [n, l, want] of T) {
  const w = A.read(n, l), got = w.map(x => A.kata(x.kana)).join(' '), k = w.map(x => (A.compose(x.kana)[0] || []).map(s => s.kanji).join('')).join(' ');
  if (want !== null && got !== want) no(`${n}: ${got} ≠ ${want}`); console.log(n, '|', got, '|', k);
}
if (A.sound('maikeru shinji').join() !== 'まいける,しんじ') no('ローマ字');
// どんなかなでも必ず漢字になること
const m = 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわんがぎぐげござじずぜぞだでどばびぶべぼぱぴぷぺぽ'.split('').concat('きゃ みゅ りょ ぴゃ ゔぇ てぃ ふぁ しぇ つぁ でゅ ゔゅ うぉ ー っ'.split(' '));
let s = 7; const rnd = n => (s = (s * 1103515245 + 12345) & 0x7fffffff) % n;
for (let i = 0; i < 2000; i++) { const w = m[rnd(60)] + Array.from({ length: rnd(7) }, () => m[rnd(m.length)]).join(''); if (!A.compose(w).length) no('空 ' + w); }
// 印影: 枠が重ならず外形に収まること、輪郭化で寸法と面積が保たれること
for (let n = 1; n <= Seal.MAX; n++) for (const round of [true, false]) for (const white of [true, false]) {
  const c = Seal.cells(n, { round, white }); if (c.length !== n) no(`枠数 ${n}`);
  c.forEach(([x, y, w, h], i) => {
    for (const [u, v] of [[x, y], [x + w, y], [x, y + h], [x + w, y + h]]) if (round ? Math.hypot(u - .5, v - .5) > .4781 : Math.min(u, v, 1 - u, 1 - v) < .05) no(`はみ出し ${n} ${round} ${white}`);
    c.slice(i + 1).forEach(([a, b, e, f]) => { if (x < a + e - 1e-9 && a < x + w - 1e-9 && y < b + f - 1e-9 && b < y + h - 1e-9) no(`重なり ${n}`); });
  });
}
{
  // 揺らぐ枠: 外形からはみ出さず、文字の枠にかからず、線が細くなり過ぎないこと
  for (const round of [true, false]) for (let i = 0; i < 40; i++) {
    const rough = { amp: 0.017, grain: 0.0026, chips: 7 }, { outer, inner } = Seal.frame({ round }, rough, 'seed' + i);
    if (JSON.stringify(Seal.frame({ round }, rough, 'seed' + i).outer) !== JSON.stringify(outer)) no('枠が毎回変わる');
    if ([...outer, ...inner].some(p => p.some(v => !(v >= 0 && v <= 1)))) no(`枠が外形を出る ${round} ${i}`);
    const depth = round ? ([x, y]) => 0.5 - Math.hypot(x - .5, y - .5) : ([x, y]) => Math.min(x, y, 1 - x, 1 - y);
    const width = Math.min(...outer.map((p, j) => Math.hypot(p[0] - inner[j][0], p[1] - inner[j][1]))); if (width < 0.0167) no(`枠が細い ${round} ${i} ${width}`); // 12mm で 0.2mm
    for (const [line, white] of [[inner, false], [outer, true]]) for (let n = 1; n <= Seal.MAX; n++) for (const [x, y, w, h] of Seal.cells(n, { round, white })) if (line.some(([u, v]) => u > x && u < x + w && v > y && v < y + h)) { no(`枠が字にかかる ${round} ${white} ${n}`); break; }
  }
  const N = 400, a = new Uint8Array(N * N); // 半径 180・穴 120 の輪
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const d = Math.hypot(x + .5 - 200, y + .5 - 200); a[y * N + x] = 255 * Math.max(0, Math.min(1, 180.5 - d)) * Math.max(0, Math.min(1, d - 119.5)); }
  const l = Seal.trace(a, N, N).map(p => Seal.simplify(p, .1)), s = l.reduce((t, p) => t + Seal.area(p), 0), want = Math.PI * (180 ** 2 - 120 ** 2);
  if (l.length !== 2 || Math.abs(Math.abs(s) / want - 1) > .01) no(`輪郭 ${l.length} ${s} ${want}`);
  if (!Seal.svg(a, N, { mm: 18 }).includes('width="18mm" height="18mm" viewBox="0 0 18 18"')) no('寸法');
  if (Seal.thin(a, N, 18, .2).line > .01 || Seal.thin(a, N, 18, 3).line < .9) no('細線の判定');
}
// 同梱の毛筆に、使う漢字がすべて入っていること
{
  const { readFileSync, existsSync } = await import('node:fs'), at = f => new URL('./fonts/' + f, import.meta.url), has = {};
  for (const [, name, file, range] of readFileSync(at('brush.css'), 'utf8').matchAll(/font-family:"(\w+)";src:url\(([^)]+)\).*?unicode-range:([^}]+)}/g)) {
    if (!existsSync(at(file))) no(`書体のファイルが無い ${file}`); has[name] ??= new Set();
    for (const [, a, b] of range.matchAll(/U\+([0-9a-f]+)(?:-([0-9a-f]+))?/g)) for (let i = parseInt(a, 16); i <= parseInt(b ?? a, 16); i++) has[name].add(i);
  }
  for (const name of ['Kaisho', 'Reisho']) for (const k of [' ', ...new Set(Object.values(KANJI.READ).flat())]) if (!has[name]?.has(k.codePointAt(0))) no(`${name} に無い字 ${k}`);
}
console.log(bad ? `失敗 ${bad}` : '全て合格'); process.exit(bad ? 1 : 0);
