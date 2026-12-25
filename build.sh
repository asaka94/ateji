#!/bin/sh
# 使い方: ./build.sh https://例.github.io/ateji → 公開するファイルだけを _site/ に置く
set -eu
cd "$(dirname "$0")"
rm -rf _site && mkdir _site
cp -r fonts index.html kanji.js engine.js lang.js seal.js seal-ui.js og.png icon.png _site/
sed -i "s|__SITE__|${1%/}|g" _site/index.html
