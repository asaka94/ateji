# Ateji name maker

Type your name in your own language and get it in Japanese kanji, chosen for sound and meaning.
Everything runs in the browser: no server, no API key, no build tools.

外国の名前を、その国の文字のまま入力すると当て字の漢字にするサイトです。

## ファイル

| ファイル | 役割 |
|---|---|
| `index.html` | 画面(英語・日本語) |
| `engine.js` | 名前 → 読み(カタカナ)→ 漢字 |
| `kanji.js` | 漢字の表(読み、英語の意味、雰囲気) |
| `test.mjs` | 試験。`node test.mjs` で実行 |
| `build.sh` | 公開するファイルを `_site/` にまとめる |

手元で見るには `python3 -m http.server` を実行し、<http://localhost:8000> を開きます。

## 直し方

- 名前の読みを足す: `engine.js` の `DICT`(共通)か `LDICT`(言語別)に `つづり=ヨミ` を書く
- 漢字を足す: `kanji.js` の `READ` に読み、`MEAN` に意味を書く(片方だけだと試験で落ちる)

## 公開

GitHub の Settings → Pages → Source を **GitHub Actions** にすると、`main` への push のたびに、試験に通ったものが公開されます。

## 限界

英語・フランス語などつづりから読みが決まらない言語と、母音を書かないアラビア文字・ヘブライ文字では、辞書に無い名前の読みは推定です。当て字は正式な名前ではありません。

書体は Google Fonts から読み込みます(Yuji Boku、Shippori Mincho B1、Dela Gothic One、Zen Kaku Gothic New)。
