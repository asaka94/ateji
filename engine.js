// 名前 → 読み(カタカナ) → 当て字。外部通信なし。
// 各文字体系を中間の発音記号に直し、共通の toKana でかなにする。
// 記号: 小文字=ローマ字, S=sh C=ch J=j T=ts N=ん Q=っ :=ー
(function (root) {
const { READ, MEAN } = root.KANJI;
const V = 'aiueo';

/* ---------- 発音記号 → ひらがな ---------- */
const ROW = {
  '': 'あ い う え お', k: 'か き く け こ', g: 'が ぎ ぐ げ ご', s: 'さ し す せ そ', z: 'ざ じ ず ぜ ぞ',
  t: 'た てぃ とぅ て と', d: 'だ でぃ どぅ で ど', n: 'な に ぬ ね の', h: 'は ひ ふ へ ほ', b: 'ば び ぶ べ ぼ',
  p: 'ぱ ぴ ぷ ぺ ぽ', m: 'ま み む め も', y: 'や い ゆ いぇ よ', r: 'ら り る れ ろ', l: 'ら り る れ ろ',
  w: 'わ うぃ う うぇ うぉ', f: 'ふぁ ふぃ ふ ふぇ ふぉ', v: 'ゔぁ ゔぃ ゔ ゔぇ ゔぉ', S: 'しゃ し しゅ しぇ しょ',
  C: 'ちゃ ち ちゅ ちぇ ちょ', J: 'じゃ じ じゅ じぇ じょ', T: 'つぁ つぃ つ つぇ つぉ',
};
for (const k in ROW) ROW[k] = ROW[k].split(' ');
const IK = { k: 'き', g: 'ぎ', s: 'し', z: 'じ', t: 'ち', d: 'じ', n: 'に', h: 'ひ', b: 'び', p: 'ぴ', m: 'み', r: 'り', l: 'り', f: 'ふ', v: 'ゔ' };
const YV = { a: 'ゃ', u: 'ゅ', o: 'ょ', e: 'ぇ' };

function toKana(p) {
  p = p.replace(/::+/g, ':').replace(/([^aiueo:QN])\1/g, '$1');
  let out = '';
  for (let i = 0; i < p.length; i++) {
    const c = p[i], n = p[i + 1], n2 = p[i + 2];
    if (c === ':') { if (out && !/[ーっん]$/.test(out)) out += 'ー'; continue; }
    if (c === 'N') { out += 'ん'; continue; }
    if (c === 'Q') { if (out) out += 'っ'; continue; }
    if (V.includes(c)) { out += ROW[''][V.indexOf(c)]; continue; }
    if (!ROW[c]) continue;
    if (n && V.includes(n)) { out += ROW[c][V.indexOf(n)]; i++; continue; }
    if (n === 'y' && IK[c]) {
      if (YV[n2]) { out += IK[c] + YV[n2]; i += 2; continue; }
      if (n2 === 'i') { out += IK[c]; i += 2; continue; }
    }
    // 母音の付かない子音
    if (c === 'n' || (c === 'm' && n && 'bp'.includes(n))) out += 'ん';
    else if (c === 't' || c === 'd') out += c === 't' ? 'と' : 'ど';
    else if (c === 'C') out += 'ち'; else if (c === 'J') out += 'じ';
    else if (c === 'S') out += 'しゅ';
    else if (c === 'h') continue;
    else if (c === 'y') out += 'い'; else if (c === 'w') out += 'う';
    else out += ROW[c][2];
  }
  return out;
}

/* ---------- 規則を左から順に当てる ---------- */
const compiled = new Map();
function scan(word, src) {
  if (!compiled.has(src)) compiled.set(src, src.trim().split(/\s+/).map(r => {
    const k = r.lastIndexOf('>'); return [new RegExp(r.slice(0, k), 'yu'), r.slice(k + 1)];
  }));
  let out = '';
  for (let i = 0; i < word.length;) {
    let hit = false;
    for (const [re, to] of compiled.get(src)) {
      re.lastIndex = i; const m = re.exec(word);
      if (m && m[0]) { out += to; i += m[0].length; hit = true; break; }
    }
    if (!hit) { if (/[a-z]/.test(word[i])) out += word[i]; i++; }
  }
  return out;
}
const strip = s => s.normalize('NFD').replace(/\p{M}/gu, '')
  .replace(/ø/g, 'o').replace(/æ/g, 'e').replace(/œ/g, 'e').replace(/ß/g, 'ss').replace(/ł/g, 'l').replace(/đ|ð/g, 'd').replace(/þ/g, 'th').replace(/ı/g, 'i');

const LATIN = {
  en: `tion$>Son sch>sk sh>S tch>C ch>C ck>k ph>f th>s wh>w gh(?=[aeiou])>g gh> ^kn>n ^wr>r dge?>d
    qu>kw x>ks ce$>s c(?=[eiy])>s c>k g(?=[ei][^r])>g ge$>J j>J
    ayne$>ein a(?=[^aeiouwyrh]e$)>ei i(?=[^aeiouwyrh]e$)>ai o(?=[^aeiouwyrh]e$)>o: u(?=[^aeiouwyrh]e$)>yu: e(?=[^aeiouwyrh]e$)>i:
    eigh>ei ee>i: ea>i: oo>u: ai>ei ay>ei ey$>i: ie$>i: oa>o: ou>au ow$>o: ow>au aw>o: au>o: ew>yu:
    ([aeiou])r?re$>ea er(?![aeiou])>a: ir(?![aeiou])>a: ur(?![aeiou])>a: or(?![aeiou])>o: ar(?![aeiou])>a: ah>a:
    (?<=[^aeiouy])le$>l (?<=[^aeiouy])y$>i: y(?=[aeiou])>y y>i (?<=[aeiou][^aeiou]+)e$>
    (?<=^[^aeiou]+)u(?=[^aeiou]{2})>a h(?=[aeiou])>h h>`,
  es: `ch>C ll>y ñ>ny qu>k gü>gw gu(?=[ei])>g g(?=[ei])>h j>h c(?=[ei])>s z>s c>k h> v>b x>ks y(?=[aeiou])>y y>i rr>r ü>u`,
  pt: `ão>aN ães>ains ã>aN õe>oi õ>oN ç>s ch>S lh(?=[aeou])>ry lh>r nh>ny qu(?=[ei])>k qu>kw gu(?=[ei])>g g(?=[ei])>J j>J c(?=[ei])>s c>k x>S ou>o: h> m$>n (?<=[aeiou])s(?=[aeiou])>z y>i w>w rr>h ^r>h`,
  it: `gli(?=[aeou])>ry gli>ri gn>ny sci(?=[aou])>S sc(?=[ei])>S sch>sk cch>Qk cci(?=[aou])>QC cc(?=[ei])>QC cc>Qk ch>k ci(?=[aou])>C c(?=[ei])>C c>k
    gh>g ggi(?=[aou])>QJ gg(?=[ei])>QJ gi(?=[aou])>J g(?=[ei])>J zz>QT z>T qu>kw h> ([bdfgpst])\\1>Q$ (?<=[aeiou])s(?=[aeiou])>z j>y x>ks y>i`,
  fr: `eaux?$>o: eau>o: aux?$>o: au>o: oux?$>u: oî>wa oy>wai oi[stx]?$>wa oi>wa où?u>u: ou>u: ille$>i:yu illes$>i:yu
    (ain|ein|aim|in|im|yn)(?![aeiouyhnméèêë])>aN (an|am|en|em)(?![aeiouyhnméèêë])>aN (on|om)(?![aeiouyhnméèêë])>oN un$>aN
    tch>C ch>S j>J g(?=[eiyéèêë])>J gn>ny gu(?=[eiéèê])>g qu>k ç>s c(?=[eiyéèê])>s c>k ph>f th>t x$> x>ks
    (?<=[^aeiouy])er$>e ez$>e et$>e é>e è>e ê>e ë>e es$> (?<=[a-zç])e$> eu>u œu>u ai>e ei>e û>yu u(?=[aeioé])>yu u>yu
    (?<=[aeiouyéèên])[stdpz]+$> (?<=[aeiou])s(?=[aeiouyé])>z h> ï>i î>i ô>o: â>a y(?=[aeiou])>y y>i ll>l w>w`,
  de: `tsch>C sch>S (?<=[aou])ch>Qh ch(?=[rl])>k ch$>hi ch>h ck>k chs>ks ph>f th>t tz>T z>T ß>s ^st>St ^sp>Sp ss>s ^s(?=[aeiouäöü])>z (?<=[aeiouäöü])s(?=[aeiouäöü])>z
    äu>oi eu>oi ei>ai ey>ai ai>ai ie>i: ee>e: aa>a: oo>o: (?<=[aeiouäöü])h(?![aeiouäöü])>: ä>e ö>e ü>yu er$>a: w>v ^v>f v>v j>y qu>kv x>ks c>k d$>t b$>p y>yu`,
  tr: `ş>S ç>C c>J ğ>: ı>u ö>o ü>yu j>J â>a î>i`,
  pl: `sz>S cz>C rz>J ch>h dzi(?=[aeouó])>J dz>z ci(?=[aeouóąę])>C si(?=[aeouóąę])>S zi(?=[aeouóąę])>J ni(?=[aeouóąę])>ny ci>Ci si>Si zi>Ji ś>S ć>C ń>n ż>J ź>J ł>w w$>f w>v j>y c>T ó>u ą>on ę>en y>i x>ks q>k`,
  vi: `ngh?(?=[aeiouy])>g ng>N nh$>n nh>ny ph>f th>t tr>C ch$>k ch>C kh>k gi(?=[aeou])>z gh>g qu>kw đ>d d(?=[aeiouy])>z x>s c>k y>i`,
  id: `sy>S ng(?=[aeiou])>g ng>N c>C j>J kh>h x>ks q>k oe>u`,
  other: `sch>S sh>S ch>C ph>f th>t ck>k ts>T tz>T zh>J ng$>N ngh?(?=[aeiou])>g š>S č>C ž>J ç>s ñ>ny å>o: ä>e ö>e ü>yu ø>e j>J qu>k x>ks c(?=[ei])>s c>k (?<=[aeiou])h(?![aeiou])>: y(?=[aeiou])>y y>i`,
};
// 規則の $1 参照を使わないため、二重子音(it)は前処理する
LATIN.it = LATIN.it.replace(/\(\[bdfgpst\]\)\S+/, '');

/* ---------- 規則では読みが決まらない、よくある名前 ---------- */
const DICT = {}, LDICT = {};
const load = (o, s) => s.trim().split(/\s+/).forEach(e => { const k = e.lastIndexOf('='); e.slice(0, k).split(',').forEach(n => o[n] = e.slice(k + 1)); });
load(DICT, `michael=マイケル john,jon=ジョン james=ジェームズ robert=ロバート william=ウィリアム david=デイヴィッド richard=リチャード joseph=ジョセフ thomas=トーマス charles=チャールズ
christopher=クリストファー daniel=ダニエル matthew=マシュー anthony=アンソニー mark,marc=マーク donald=ドナルド steven,stephen=スティーヴン steve=スティーブ paul=ポール andrew=アンドリュー joshua=ジョシュア kenneth=ケネス
kevin=ケヴィン brian,bryan=ブライアン george=ジョージ edward=エドワード ronald=ロナルド timothy=ティモシー jason=ジェイソン jeffrey,geoffrey=ジェフリー jeff,geoff=ジェフ ryan=ライアン jacob=ジェイコブ gary=ゲイリー
nicholas=ニコラス eric,erik=エリック jonathan=ジョナサン larry=ラリー justin=ジャスティン scott=スコット brandon=ブランドン benjamin=ベンジャミン ben=ベン samuel=サミュエル sam=サム gregory=グレゴリー frank=フランク
alexander=アレクサンダー alex=アレックス patrick=パトリック jack=ジャック dennis=デニス jerry=ジェリー tyler=タイラー aaron=アーロン henry=ヘンリー nathan=ネイサン peter=ピーター adam=アダム zachary=ザカリー
kyle=カイル noah=ノア ethan=イーサン jeremy=ジェレミー christian=クリスチャン sean,shawn,shaun=ショーン austin=オースティン arthur=アーサー dylan=ディラン jordan=ジョーダン luke=ルーク lucas,lukas=ルーカス liam=リアム
oliver=オリバー elijah=イライジャ logan=ローガン mason=メイソン owen=オーウェン leo=レオ isaac=アイザック harry=ハリー simon=サイモン oscar=オスカー hugo=ヒューゴ max=マックス felix=フェリックス bob=ボブ tom=トム tim=ティム
mike=マイク chris=クリス nick=ニック joe=ジョー jim=ジム bill=ビル dan=ダン matt=マット tony=トニー ian=イアン neil=ニール craig=クレイグ keith=キース carl,karl=カール kurt=カート graham=グラハム stuart,stewart=スチュアート
mary=メアリー patricia=パトリシア jennifer=ジェニファー jenny=ジェニー linda=リンダ elizabeth=エリザベス barbara=バーバラ susan=スーザン jessica=ジェシカ sarah,sara=サラ karen=カレン nancy=ナンシー lisa=リサ betty=ベティ
margaret=マーガレット sandra=サンドラ ashley=アシュリー kimberly=キンバリー emily=エミリー emma=エマ donna=ドナ michelle=ミシェル carol=キャロル amanda=アマンダ dorothy=ドロシー melissa=メリッサ deborah=デボラ
stephanie=ステファニー rebecca=レベッカ sharon=シャロン laura=ローラ cynthia=シンシア kathleen=キャスリーン amy=エイミー angela=アンジェラ anna=アンナ ana=アナ ann,anne=アン brenda=ブレンダ pamela=パメラ nicole=ニコル
katherine,catherine,kathryn=キャサリン kate=ケイト katie=ケイティ samantha=サマンサ christine=クリスティーン christina,cristina=クリスティーナ emmanuel=エマニュエル helen=ヘレン rachel=レイチェル carolyn=キャロリン janet=ジャネット
maria=マリア heather=ヘザー diane=ダイアン diana=ダイアナ julie=ジュリー julia=ジュリア joyce=ジョイス victoria=ヴィクトリア victor=ヴィクター kelly=ケリー olivia=オリヴィア sophia,sofia=ソフィア sophie=ソフィー isabella=イザベラ
isabel=イザベル mia=ミア charlotte=シャーロット amelia=アメリア ava=エヴァ evelyn=イヴリン abigail=アビゲイル ella=エラ grace=グレース chloe,chloé=クロエ lily=リリー zoe,zoey=ゾーイ hannah=ハンナ natalie=ナタリー natasha=ナターシャ lucy=ルーシー
alice=アリス claire,clare=クレア ruby=ルビー rose=ローズ jane=ジェーン joan=ジョーン megan=メーガン erin=エリン molly=モリー eva=エヴァ eve=イヴ holly=ホリー vanessa=ヴァネッサ tiffany=ティファニー crystal=クリスタル naomi=ナオミ maya=マヤ
smith=スミス johnson=ジョンソン williams=ウィリアムズ brown=ブラウン jones=ジョーンズ miller=ミラー davis=デイヴィス wilson=ウィルソン taylor=テイラー moore=ムーア jackson=ジャクソン martin=マーティン lee=リー white=ホワイト
harris=ハリス clark=クラーク lewis=ルイス robinson=ロビンソン walker=ウォーカー young=ヤング allen,alan=アラン king=キング wright=ライト hill=ヒル green=グリーン baker=ベイカー adams=アダムズ nelson=ネルソン campbell=キャンベル
mitchell=ミッチェル roberts=ロバーツ phillips=フィリップス philip,phillip=フィリップ evans=エヴァンズ parker=パーカー edwards=エドワーズ murphy=マーフィー cook=クック morgan=モーガン cooper=クーパー kennedy=ケネディ bruce=ブルース
nguyen=グエン tran=チャン pham=ファム muhammad,mohammed,mohamed,mohammad=ムハンマド ahmed,ahmad=アフマド ali=アリ omar=オマル fatima=ファーティマ aisha=アーイシャ kim=キム park=パク`);
for (const [l, s] of Object.entries({
  es: `jose,josé=ホセ jesus,jesús=ヘスス juan=フアン javier=ハビエル jorge=ホルヘ david=ダビド daniel=ダニエル miguel=ミゲル angel,ángel=アンヘル carlos=カルロス lucia,lucía=ルシア maria,maría=マリア garcia,garcía=ガルシア sofia,sofía=ソフィア martin,martín=マルティン victor,víctor=ビクトル hugo=ウーゴ guillermo=ギジェルモ`,
  fr: `jean=ジャン pierre=ピエール louis=ルイ marie=マリー michel=ミシェル jacques=ジャック françois,francois=フランソワ guillaume=ギヨーム camille=カミーユ léa,lea=レア chloé,chloe=クロエ thomas=トマ nicolas=ニコラ julien=ジュリアン antoine=アントワーヌ charles=シャルル martin=マルタン david=ダヴィッド hélène,helene=エレーヌ anne=アンヌ paul=ポール arthur=アルチュール hugo=ユゴー lucas=リュカ vincent=ヴァンサン manon=マノン simon=シモン claire=クレール alexandre=アレクサンドル dubois=デュボワ matthieu,mathieu=マチュー benoît,benoit=ブノワ rené,rene=ルネ philippe=フィリップ`,
  de: `michael=ミヒャエル jürgen=ユルゲン hans=ハンス johannes=ヨハネス johann=ヨハン thomas=トーマス stefan,stephan=シュテファン andreas=アンドレアス matthias=マティアス christian=クリスティアン peter=ペーター müller=ミュラー anna=アンナ sabine=ザビーネ claudia=クラウディア robert=ローベルト daniel=ダニエル david=ダーフィト joachim=ヨアヒム wagner=ワーグナー sophie=ゾフィー jan=ヤン friedrich=フリードリヒ heinrich=ハインリヒ richard=リヒャルト katharina=カタリーナ`,
  it: `giovanni=ジョヴァンニ giuseppe=ジュゼッペ francesco=フランチェスコ marco=マルコ luca=ルカ sofia=ソフィア chiara=キアラ giulia=ジュリア matteo=マッテオ alessandro=アレッサンドロ andrea=アンドレア anna=アンナ daniele=ダニエーレ maria=マリア valentina=ヴァレンティーナ rossi=ロッシ`,
  pt: `joão,joao=ジョアン josé,jose=ジョゼ maria=マリア gabriel=ガブリエル rafael=ハファエル ana=アナ pedro=ペドロ lucas=ルーカス paulo=パウロ daniel=ダニエル silva=シルヴァ santos=サントス beatriz=ベアトリス luiz,luís,luis=ルイス miguel=ミゲル`,
  pl: `jan=ヤン anna=アンナ maria=マリア krzysztof=クシシュトフ piotr=ピョートル katarzyna=カタジナ agnieszka=アグニェシュカ małgorzata=マウゴジャタ michał=ミハウ paweł=パヴェウ`,
  vi: `nguyễn=グエン trần=チャン lê=レ phạm=ファム hoàng=ホアン huỳnh=フイン vũ=ヴー võ=ヴォー đặng=ダン`,
  tr: `mehmet=メフメト mustafa=ムスタファ ahmet=アフメト ayşe=アイシェ yılmaz=ユルマズ`,
})) load(LDICT[l] = {}, s);
load(DICT, `дмитрий=ドミトリー владимир=ウラジーミル александр=アレクサンドル алексей=アレクセイ сергей=セルゲイ андрей=アンドレイ михаил=ミハイル юрий=ユーリ екатерина=エカテリーナ елена=エレーナ наталья=ナターリヤ наталия=ナターリヤ ирина=イリーナ ольга=オリガ татьяна=タチヤーナ анастасия=アナスタシア мария=マリヤ юлия=ユリヤ светлана=スヴェトラーナ володимир=ヴォロディミル
γιώργος=ヨルゴス γεώργιος=ゲオルギオス ιωάννης=イオアニス γιάννης=ヤニス δημήτρης=ディミトリス μαρία=マリア ελένη=エレニ κωνσταντίνος=コンスタンティノス αλέξανδρος=アレクサンドロス σοφία=ソフィア
محمد=ムハンマド أحمد,احمد=アフマド علي,علی=アリ عمر=オマル حسن=ハサン حسين,حسین=フサイン خالد=ハーリド يوسف,یوسف=ユースフ إبراهيم,ابراهيم,ابراهیم=イブラーヒーム مصطفى,مصطفی=ムスタファー محمود=マフムード عبدالله=アブドゥッラー سعيد=サイード كريم,کریم=カリーム طارق=ターリク سامي=サーミー فاطمة,فاطمه=ファーティマ عائشة=アーイシャ مريم,مریم=マルヤム زينب,زینب=ザイナブ خديجة=ハディージャ ليلى,لیلا=ライラー نور=ヌール سارة,ساره,سارا=サーラ سلمى=サルマー ياسمين,یاسمن=ヤースミーン أمل=アマル هدى=フダー رضا=レザー مهدي,مهدی=マフディー نادر=ナーディル زهرا=ザフラー امیر=アミール شیرین=シーリーン عمران=イムラーン بلال=ビラール
דוד=ダヴィド משה=モシェ יוסף=ヨセフ אברהם=アヴラハム יעקב=ヤアコヴ יצחק=イツハク שרה=サラ רחל=ラヘル מרים=ミリアム רבקה=リヴカ חנה=ハンナ נועה=ノア תמר=タマル מיכאל=ミハエル דניאל=ダニエル יונתן=ヨナタン אריאל=アリエル נועם=ノアム איתי=イタイ עומר=オメル מאיה=マヤ כהן=コーヘン לוי=レヴィ אורי=ウリ יעל=ヤエル שלמה=シュロモ
สมชาย=ソムチャイ สมหญิง=ソムイン สมศักดิ์=ソムサック ณัฐ=ナット พลอย=プロイ มานี=マーニー สุดา=スダー นภา=ナパー ชัย=チャイ กมล=カモン`);

/* ---------- 文字体系ごとの変換 ---------- */
const map = (s, t) => [...s].map(c => t[c] ?? '').join('');
const table = (a, b) => { const o = {}, v = b.split(' '); [...a].forEach((c, i) => o[c] = v[i] === '_' ? '' : v[i]); return o; };

const CYR = table('абвгдежзийклмнопрстуфхцчшщъыьэюяёіїєґўјљњћђџ', 'a b v g d e J z i y k l m n o p r s t u f h T C S S _ i _ e yu ya yo i yi ye g w y ry ny C J J');
function cyrillic(w) {
  const uk = /[іїєґ]/.test(w);
  w = w.replace(/(^|[аеёиоуыэюяіїєьъ])е/g, uk ? '$1е' : '$1є').replace(/([шжчщ])ё/g, '$1о').replace(/([шжчщ])ю/g, '$1у').replace(/в$/, 'ф')
    .replace(/([рлтсд])ь(?![аеёиоуюяє])/g, '$1и').replace(/[иіы][йї]$/, 'и:');
  let p = [...w].map(c => c === ':' ? c : uk && c === 'г' ? 'h' : uk && c === 'и' ? 'i' : CYR[c] ?? '').join('');
  return p;
}
const GRK = table('αβγδεζηθικλμνξοπρσςτυφχψω', 'a v g d e z i s i k l m n ks o p r s s t i f h ps o');
function greek(w) {
  w = strip(w).replace(/ου/g, 'U').replace(/αι/g, 'ε').replace(/[εο]ι/g, 'ι').replace(/^μπ/, 'B').replace(/μπ/g, 'μB').replace(/^ντ/, 'D').replace(/ντ/g, 'νD')
    .replace(/γ[γκ]/g, 'νG').replace(/τσ/g, 'Z').replace(/([αε])υ(?=[θκξπστφχψ]|$)/g, '$1φ').replace(/([αε])υ/g, '$1β').replace(/γι(?=[αοωU])/g, 'Y').replace(/γ(?=[ιηυε])/g, 'Y');
  const X = { ...GRK, U: 'u', B: 'b', D: 'd', G: 'g', Z: 'T', Y: 'y' };
  return map(w, X);
}
const GEO = table('აბგდევზთიკლმნოპჟრსტუფქღყშჩცძწჭხჯჰ', 'a b g d e v z t i k l m n o p J r s t u p k g k S C T z T C h J h');
const ARM = table('աբգդեզէըթժիլխծկհձղճմյնշոչպջռսվտրցւփքօֆև', 'a b g d e z e u t J i l h T k h z g C m y n S o C p J r s v t r T v p k o f ev');

const HI = 'g k n d t r m b p s s _ J C C k t p h'.split(' '), HM = 'a e ya ye o e yo ye o wa we we yo u wo we wi yu u ui i'.split(' ');
const HF = '_ k k k n n n t l k m l l l p l m p p t t N t t k t p t'.split(' ');
const SUR = '김이박최정강조윤장임한오서신권황안송류전홍고문양손배백허유남심노하곽성차주우구민진지엄채원천방공현함변염여추도소석선설마길연위표명기반왕금옥육인맹제모탁국어은편용', SUR2 = /^(남궁|황보|제갈|사공|선우|독고)/;
function hangul(w) {
  const s = [...w].filter(c => /[가-힣]/.test(c)).map(c => { const n = c.charCodeAt(0) - 0xac00; return [n / 588 | 0, (n % 588) / 28 | 0, n % 28]; });
  const LIA = { 1: 'g', 2: 'k', 4: 'n', 5: 'nJ', 6: 'n', 7: 'd', 8: 'r', 9: 'lg', 10: 'lm', 11: 'lb', 14: 'lp', 15: 'r', 16: 'm', 17: 'b', 18: 'ps', 19: 's', 20: 's', 22: 'J', 23: 'C', 24: 'k', 25: 't', 26: 'p', 27: '' };
  let p = '', voiced = false, carry = null;
  s.forEach(([i, m, f], k) => {
    let on = HI[i] === '_' ? '' : HI[i];
    if (carry !== null) on = carry; else if (!voiced) on = { g: 'k', d: 't', b: 'p' }[on] ?? on;
    if (!voiced && i === 7) on = 'p';
    p += on + HM[m]; carry = null;
    const next = s[k + 1];
    if (f && next && next[0] === 11 && f !== 21) { carry = LIA[f]; voiced = true; }
    else { if (f) p += HF[f] === 'l' ? 'r' : HF[f]; voiced = !f || 'nmlN'.includes(HF[f]); }
  });
  return p;
}

// インド系文字は Unicode 上で同じ並びなので、デーヴァナーガリーにずらして共通に扱う
const DC = table('कखगघङचछजझञटठडढणतथदधनऩपफबभमयरऱलळऴवशषसहक़ख़ग़ज़ड़ढ़फ़', 'k k g g N C C J J ny t t d d n t t d d n n p p b b m y r r r r r v S S s h k k g z r r f');
const DV = table('अआइईउऊऋएऐओऔऎऒऍऑ', 'a a: i i: u u: ri e: ai o: au e o e o');
const DM = table('ािीुूृेैोौॆॊॅॉ', 'a: i i: u u: ri e: ai o: au e o e o');
function indic(w) {
  const block = (w.codePointAt(0) - 0x900) >> 7;
  w = [...w].map(c => { const n = c.codePointAt(0); return n >= 0x900 && n < 0xd80 ? String.fromCodePoint(0x900 + (n & 0x7f)) : ''; }).join('')
    .normalize('NFD').replace(/([जफ])़/g, (_, c) => c === 'ज' ? '\u095b' : '\u095e').replace(/़/g, '').replace(/ज्ञ/g, 'ग्य');
  const u = [];
  for (let i = 0; i < w.length; i++) {
    const c = w[i], n = w[i + 1];
    if (DC[c] !== undefined) {
      if (n in DM) { u.push([DC[c], DM[n]]); i++; } else if (n === '्') { u.push([DC[c], '']); i++; } else u.push([DC[c], '@']);
    } else if (c in DV) u.push(['', DV[c]]);
    else if (c === 'ं' || c === 'ँ') u.push(['N', '']);
  }
  const drop = block <= 5;
  const real = x => x && x[1];
  if (drop) for (let i = u.length - 1; i > 0; i--) {
    if (u[i][1] !== '@') continue;
    if (i === u.length - 1) { if (u[i - 1][1]) u[i][1] = ''; }
    else if (real(u[i - 1]) && u[i + 1][0] && real(u[i + 1])) u[i][1] = '';
  }
  return u.map(([c, v]) => c + (v === '@' ? (block === 1 ? 'o' : 'a') : v)).join('').replace(/:$/, '');
}

const TI = table('กขฃคฅฆงจฉชซฌญฎฏฐฑฒณดตถทธนบปผฝพฟภมยรลวศษสหฬอฮ', 'k k k k k k g C C C s C y d t t t t n d t t t t n b p p f p f p m y r l w s s s h l _ h');
const TF = table('กขคฆงจชซฌญฎฏฐฑฒณดตถทธนบปผพฟภมยรลวศษสฬ', 'k k k k N t t t t n t t t t t n t t t t t n p p p p p p m y n n w t t t n');
function thai(w) {
  w = w.replace(/[ก-ฮ][ิุ]?์/g, '').replace(/[่-ฺ๋ๆฯ]/g, '').replace(/ํา/g, 'ำ');
  const I = '((?:ห(?=[งญนมยรลว])[งญนมยรลว])|(?:[กขคตปผพ][รลว](?=[ะ-ูอก-ฮ]))|[ก-ฮ])', F = '([ก-ฮ](?![ะ-ู็]))?';
  const pats = [[`เ${I}ีย${F}`, 'ia'], [`เ${I}ือ${F}`, 'ua'], [`เ${I}าะ`, 'o'], [`เ${I}า`, 'ao'], [`เ${I}ิ${F}`, 'o:'], [`เ${I}็?${F}`, 'e:'], [`แ${I}็?${F}`, 'e:'], [`โ${I}${F}`, 'o:'], [`[ใไ]${I}ย?`, 'ai'],
    [`${I}ัว`, 'ua'], [`${I}ั${F}`, 'a'], [`${I}ำ`, 'am'], [`${I}า${F}`, 'a:'], [`${I}ิ${F}`, 'i'], [`${I}ี${F}`, 'i:'], [`${I}[ึื]อ?${F}`, 'u'], [`${I}ุ${F}`, 'u'], [`${I}ู${F}`, 'u:'], [`${I}ะ`, 'a'], [`${I}รร${F}`, 'a'], [`([ก-ฮ])อ${F}`, 'o:'], [`([ก-ฮ])${F}`, 'o']]
    .map(([r, v]) => [new RegExp(r, 'y'), v]);
  let out = '';
  for (let i = 0; i < w.length;) {
    let ok = false;
    for (const [re, v] of pats) {
      re.lastIndex = i; const m = re.exec(w); if (!m) continue;
      const a = m[1], on = a.length > 1 && a[0] === 'ห' ? TI[a[1]] : map(a, TI);
      const vow = v === 'o' && !m[2] ? 'a' : v;
      out += on + (m[2] && vow.endsWith(':') ? vow.slice(0, -1) + (/[ยว]/.test(m[2]) ? '' : ':') : vow) + (m[2] ? TF[m[2]] ?? '' : '');
      i += m[0].length; ok = true; break;
    }
    if (!ok) i++;
  }
  return out;
}

// アラビア文字・ヘブライ文字は短母音を書かないので、辞書に無い名前は a を補う(推定)
const ARA = table('بتثجحخدذرزسشصضطظعغفقكکلمنهپچژگ', 'b t s J h h d z r z s S s d t z _ g f k k k l m n h p C J g');
const HEB = table('בגדהזחטכךלמםנןסעפףצץקרשת', 'v g d h z h t k k l m m n n s _ p f T T k r S t');
function abjad(w, he) {
  w = w.normalize('NFC').replace(/[\u064b-\u0652\u0640\u0591-\u05c7]/g, '').replace(/^(ال)(?=...)/, '');
  if (/^[اא][ويیוי]/.test(w)) { const r = w.slice(2); return ('ويیוי'.indexOf(w[1]) % 5 === 0 || w[1] === 'ו' ? (he ? 'o' : 'u') : 'i') + (r ? abjad(r, he) : ''); }
  const T = he ? HEB : ARA, cs = [...w], u = [];
  cs.forEach((c, i) => {
    const first = i === 0, last = i === cs.length - 1, pv = u.length && u[u.length - 1].v;
    if ('اآأىא'.includes(c)) u.push({ v: 'a' }); else if (c === 'إ') u.push({ v: 'i' });
    else if (c === 'ة' || (he && c === 'ה' && last) || (c === 'ه' && last && !pv)) u.push({ v: 'a' });
    else if ('وוؤ'.includes(c)) u.push(first || pv ? { c: he ? 'v' : 'w' } : { v: he ? 'o' : 'u' });
    else if ('يیיئ'.includes(c)) u.push(first || pv ? { c: 'y' } : { v: 'i' });
    else if (T[c] !== undefined) u.push({ c: T[c] });
  });
  let out = '', run = 0;
  u.forEach((x, i) => {
    if (x.v) { out += x.v; run = 0; return; }
    if (x.c && run >= 1) { out += 'a'; run = 0; }
    out += x.c; run++;
    if (i === 0 && u[1] && !u[1].v) { out += 'a'; run = 0; }
  });
  return out.replace(/aa+/g, 'a:');
}

/* ---------- 入口 ---------- */
const SCRIPTS = [['han', /^\p{Script=Han}+$/u], ['kana', /[ぁ-ヶ]/], ['hangul', /[가-힣]/], ['cyrillic', /\p{Script=Cyrillic}/u], ['greek', /\p{Script=Greek}/u],
  ['arabic', /\p{Script=Arabic}/u], ['hebrew', /\p{Script=Hebrew}/u], ['thai', /\p{Script=Thai}/u], ['georgian', /[ა-ჰ]/], ['armenian', /[ա-և]/],
  ['indic', /[\u0900-\u0d7f]/], ['latin', /\p{Script=Latin}/u]];
const script = w => (SCRIPTS.find(([, re]) => re.test(w)) || ['none'])[0];
const hira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
const kata = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));

function guessLatin(text) {
  const t = text.toLowerCase().normalize('NFC');
  if (/[ạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹđơư]/.test(t)) return 'vi';
  if (/[łąęśźżćń]/.test(t)) return 'pl'; if (/[şğı]/.test(t)) return 'tr';
  if (/[ãõ]/.test(t)) return 'pt'; if (/[ñ]/.test(t)) return 'es'; if (/[äß]|ü|ö/.test(t)) return 'de';
  if (/[èêëîïôûœç]/.test(t)) return 'fr'; if (/[íáóú]/.test(t)) return 'es'; if (/é/.test(t)) return 'fr';
  if (/[šžčåøæ]/.test(t)) return 'other';
  return null;
}
// つづりの手がかりが無いとき、その言語に特有の名前が含まれていれば採る
const HINT = {
  es: 'alejandro alejandra guadalupe joaquin enrique felipe fernando rodrigo santiago diego pablo pedro mateo ximena catalina esperanza rodriguez hernandez gonzalez lopez martinez sanchez perez ramirez torres',
  it: 'lorenzo giorgia giorgio beatrice alessia alessandra federico federica riccardo stefano paolo pietro vincenzo salvatore leonardo ludovica martina bianchi ricci',
  fr: 'etienne amelie celine aurelie sebastien frederic gauthier mathilde elodie genevieve margaux laurent pascal dominique bernard moreau',
  de: 'wolfgang gunther dieter uwe ulrich ludwig schneider schmidt fischer weber hoffmann schulz franziska annika',
  pt: 'guilherme thiago henrique leticia fernanda oliveira souza pereira ferreira', pl: 'lukasz tomasz wojciech zofia kowalski nowak', tr: 'emre elif zeynep huseyin yildiz demir',
  vi: 'thanh linh phuong huong trang duc quang tuan', id: 'budi agus dewi putri siti wahyu bayu',
};
function guessByName(words) {
  for (const w of words.map(w => w.toLowerCase())) {
    for (const l in HINT) if (HINT[l].split(' ').includes(w)) return l;
    if (!DICT[w]) for (const l in LDICT) if (LDICT[l][w]) return l;
  }
  return null;
}
function readWord(w, lang) {
  w = w.normalize('NFC').toLowerCase();
  const sc = script(w);
  if (sc === 'han') return { script: sc, kana: '' };
  if (sc === 'kana') return { script: sc, kana: hira(w).replace(/[^ぁ-ゖー]/g, ''), sure: true };
  const d = (sc === 'latin' && LDICT[lang]?.[w]) || (LDICT[lang]?.[w] ?? DICT[w] );
  if (d) return { script: sc, kana: hira(d), sure: true };
  let p = '';
  if (sc === 'latin') {
    let x = w;
    if (lang === 'vi') x = w.replace(/đ/g, '\u0001').normalize('NFD').replace(/\p{M}/gu, '').replace(/\u0001/g, 'đ');
    else if (lang === 'es') x = w.replace(/[áéíóú]/g, strip);
    else if (lang === 'pt') x = w.replace(/[áàâéêíóôú]/g, strip);
    else if (lang === 'it') x = strip(w).replace(/([bdfpst])\1/g, 'q$1');
    else if (lang === 'en') x = strip(w);
    p = lang === 'it' ? scan(x, 'q(?=[bdfpst])>Q ' + LATIN.it) : scan(x, LATIN[lang] || LATIN.other);
  } else p = { hangul, cyrillic, greek, thai, indic, georgian: s => map(s, GEO), armenian: s => map(s.replace(/ու/g, '\u0001').replace(/^ո/, 'վո').replace(/^ե/, 'յե'), { ...ARM, '\u0001': 'u' }),
    arabic: s => abjad(s, false), hebrew: s => abjad(s, true) }[sc]?.(w) ?? '';
  return { script: sc, kana: toKana(p), sure: ['hangul', 'cyrillic', 'greek', 'georgian', 'indic', 'armenian'].includes(sc) || ['es', 'it', 'pl', 'tr', 'id'].includes(lang) };
}
function read(text, lang = 'auto', fallback = 'en') {
  let words = text.trim().slice(0, 60).split(/[\s・·,،.\-‐–_/=＝]+/).map(w => w.replace(/[^\p{L}\p{M}ー\u200c]/gu, '')).filter(Boolean);
  words = words.flatMap(w => /^[가-힣]{3,4}$/.test(w) && words.length === 1 ? (SUR2.test(w) ? [w.slice(0, 2), w.slice(2)] : w.length === 3 && SUR.includes(w[0]) ? [w[0], w.slice(1)] : [w]) : [w]).slice(0, 4);
  const l = lang === 'auto' ? guessLatin(text) || guessByName(words) || fallback : lang;
  return words.map(w => ({ src: w, ...readWord(w, l) }));
}

/* ---------- かな → 漢字 ---------- */
const FOLD = [['ゔぁ', 'ば'], ['ゔぃ', 'び'], ['ゔぇ', 'べ'], ['ゔぉ', 'ぼ'], ['ゔゅ', 'びゅ'], ['ゔょ', 'びょ'], ['ゔゃ', 'びゃ'], ['ゔ', 'ぶ'], ['とぅ', 'つ'], ['どぅ', 'ど'], ['てぃ', 'てい'], ['でぃ', 'でい'], ['てゅ', 'ちゅ'], ['でゅ', 'じゅ'], ['ゐ', 'い'], ['ゑ', 'え'], ['を', 'お'], ['ぢ', 'じ'], ['づ', 'ず'], ['ゎ', 'わ'], ['っ', ''],
  ['ふゅ', 'ひゅ'], ['ふょ', 'ひょ'], ['ふゃ', 'ひゃ']];
const BIG = { ぁ: 'あ', ぃ: 'い', ぅ: 'う', ぇ: 'え', ぉ: 'お', ゃ: 'や', ゅ: 'ゆ', ょ: 'よ' };
function fold(k) {
  k = hira(k).replace(/[^ぁ-ゖー]/g, ''); for (const [a, b] of FOLD) k = k.split(a).join(b);
  return k.replace(/[ぁぃぅぇぉ]/g, c => BIG[c]).replace(/^ー+/, '').replace(/ー+/g, 'ー');
}
// ー は読み飛ばすか、直前の母音に応じて「う」「い」として読む(シュー→しゅう=秀, ケー→けい=慧)
const longAs = c => /[おこそとのほもよろごぞどぼぽょうくすつぬふむゆるぐずぶぷゅ]/.test(c) ? 'う' : /[えけせてねへめれげぜでべぺ]/.test(c) ? 'い' : '';
function matchAt(k, i, r) {
  let j = i;
  for (const ch of r) {
    if (k[j] === ch) j++;
    else if (k[j] === 'ー' && j > i && longAs(k[j - 1]) === ch) j++;
    else return 0;
  }
  if ('ゃゅょ'.includes(k[j]) ) return 0;
  if (k[j] === 'ー') j++;
  return j;
}
const READS = Object.keys(READ);
const optionsFor = r => READ[r] || [];
function compose(kana, { mood = '', limit = 24, avoid = '' } = {}) {
  const k = fold(kana); if (!k) return [];
  const beams = Array.from({ length: k.length + 1 }, () => []);
  beams[0].push({ cost: 0, segs: [] });
  for (let i = 0; i < k.length; i++) {
    const cur = beams[i].sort((a, b) => a.cost - b.cost).slice(0, 80); if (!cur.length) continue;
    const next = [];
    for (const r of READS) { const j = matchAt(k, i, r); if (j) next.push([j, r, 0]); }
    if (!next.length || 'ゃゅょ'.includes(k[i + 1])) {   // みゅ → み+ゆ のように拗音を開く
      if (BIG[k[i]]) { const r = BIG[k[i]]; next.push([k[i + 1] === 'ー' ? i + 2 : i + 1, r, 0.3]); }
      else if ('ゃゅょ'.includes(k[i + 1] || '-') && READ[k[i]]) next.push([i + 1, k[i], 1.5]);
      else if (k[i] === 'ー') next.push([i + 1, null, 0]);
    }
    for (const b of cur) for (const [j, r, extra] of next) {
      if (r === null) { beams[j].push(b); continue; }
      READ[r].forEach((c, n) => {
        let cost = b.cost + 1.6 + extra + n * 0.35 + (r === 'ん' ? 2.2 : 0);
        if (mood) cost += MEAN[c][1] === mood ? -1.3 : 0.2;
        if (b.segs.some(s => s.kanji === c) || avoid.includes(c)) cost += 1.8;
        beams[j].push({ cost, segs: [...b.segs, { kanji: c, read: r }] });
      });
    }
  }
  const len = k.replace(/ー/g, '').length, seen = new Set();
  return beams[k.length].map(b => ({ ...b, cost: b.cost + (b.segs.length === 1 && len > 1 ? 1.2 : 0) + Math.max(0, b.segs.length - 4) }))
    .sort((a, b) => a.cost - b.cost).filter(b => { const s = b.segs.map(x => x.kanji).join(''); return !seen.has(s) && seen.add(s); }).slice(0, limit).map(b => b.segs);
}

// 利用者が直した読み。かなでもローマ字でもよい
const sound = t => t.trim().slice(0, 60).split(/[\s・]+/).filter(Boolean).slice(0, 4).map(w => /[ぁ-ヶ]/.test(w) ? hira(w).replace(/[^ぁ-ゖー]/g, '') : toKana(scan(strip(w.toLowerCase()), LATIN.other))).filter(Boolean);

root.Ateji = { sound, read, compose, optionsFor, kata, hira, fold, mean: c => MEAN[c], script };
if (typeof module !== 'undefined') module.exports = root.Ateji;
})(typeof window === 'undefined' ? globalThis : window);
