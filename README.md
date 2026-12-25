# Ateji name maker

Type your name in your own language and get it in Japanese kanji, chosen for sound and meaning.
Everything runs in the browser: no server, no API key, no build tools.

外国の名前を、その国の文字のまま入力すると当て字の漢字にするサイトです。

## ファイル

| ファイル | 役割 |
|---|---|
| `index.html` | 画面(英語・日本語の文言を含む) |
| `engine.js` | 名前 → 読み(カタカナ)→ 漢字 |
| `kanji.js` | 漢字の表(読み、英語の意味、雰囲気) |
| `lang.js` | スペイン語・フランス語・ドイツ語・イタリア語の文言と、漢字の意味の訳 |
| `seal.js` | 印影の配置、輪郭化(SVG)、細線の検査 |
| `seal-ui.js` | 印影の欄(描画と保存) |
| `test.mjs` | 試験。`node test.mjs` で実行 |
| `fonts/` | 毛筆の書体(漢字ごとに分割した WOFF2) |
| `build.sh` | 公開するファイルを `_site/` にまとめる |

手元で見るには `python3 -m http.server` を実行し、<http://localhost:8000> を開きます。

## 直し方

- 名前の読みを足す: `engine.js` の `DICT`(共通)か `LDICT`(言語別)に `つづり=ヨミ` を書く
- 漢字を足す: `kanji.js` の `READ` に読み、`MEAN` に意味を書く、`lang.js` の `MEAN` に4言語の訳を書く(どれかが欠けると試験で落ちる)。JIS 第一・第二水準の漢字なら毛筆もそのまま出る

## 印影(試作)

名前を丸・角、朱文・白文、12〜24mm の印影にして、実寸の SVG(黒)と PNG(赤・背景透明)で保存します。
0.2mm より細い線やすき間が多いと注意を出しますが、この値は仮の目安です。実際の下限は彫刻する店や機械に合わせて `seal-ui.js` で変えてください。

## 公開

GitHub の Settings → Pages → Source を **GitHub Actions** にすると、`main` への push のたびに、試験に通ったものが公開されます。

## 限界

英語・フランス語などつづりから読みが決まらない言語と、母音を書かないアラビア文字・ヘブライ文字では、辞書に無い名前の読みは推定です。当て字は正式な名前ではありません。

画面で8書体から選べます。毛筆の3書体は、使う漢字ごとに `fonts/` へ分けて置いています。いずれも本リポジトリの作者の著作物ではありません。

| 画面の名前 | 書体 | 条件 |
|---|---|---|
| 楷書 | [全字庫正楷體 TW-Kai](https://www.cns11643.gov.tw/)(台湾・數位發展部) | SIL OFL 1.1(`fonts/Kaisho-OFL.txt`) |
| 行書 | [衡山毛筆フォント行書](https://opentype.jp/kouzangyousho.htm)(青柳衡山) | 配布元の説明では無料・商用利用可・無保証。サイトへの組み込みについての明記は無い |
| 隷書 | [青柳隷書しも](https://opentype.jp/aoyagireisho.htm)(揮毫 青柳衡山、制作 SIMO) | 無料・商用利用可。無料での再配布可(有料の配布は不可、`fonts/Reisho-*` の説明書を添える) |
| 太筆、ペン字、古風、明朝、極太 | Yuji Boku、LXGW WenKai TC、Zen Antique、Shippori Mincho B1、Dela Gothic One | SIL OFL 1.1。Google Fonts から読み込む |

画面の文字は Zen Kaku Gothic New(SIL OFL 1.1、Google Fonts)です。
