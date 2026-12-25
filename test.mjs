// node ateji/test.mjs
import { readFileSync } from 'node:fs'; import { runInThisContext } from 'node:vm';
for (const f of ['kanji.js', 'engine.js']) runInThisContext(readFileSync(new URL(f, import.meta.url), 'utf8'), f);
const { READ, MEAN } = KANJI, A = Ateji; let bad = 0;
const no = m => { bad++; console.log('NG', m); };
for (const [r, ks] of Object.entries(READ)) for (const k of ks) if (!MEAN[k]) no(`意味なし ${r}:${k}`);
const used = new Set(Object.values(READ).flat()); for (const k in MEAN) if (!used.has(k)) no(`未使用 ${k}`);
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
console.log(bad ? `失敗 ${bad}` : '全て合格'); process.exit(bad ? 1 : 0);
