#!/bin/sh
set -eu

archive=$(mktemp)
font=$(mktemp)
trap 'rm -f "$archive" "$font"' EXIT
curl -fLsS --retry 2 --max-time 30 https://api.fontshare.com/v2/fonts/download/switzer -o "$archive"
unzip -p "$archive" Switzer_Complete/Fonts/WEB/fonts/Switzer-Variable.woff2 > "$font"
test "$(head -c 4 "$font")" = wOF2
cp "$font" public/assets/fonts/Switzer-Variable.woff2
