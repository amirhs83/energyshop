#!/bin/bash
# Helper: run agent-browser eval from a JS file and save decoded output
# Usage: bash eval-to-file.sh <eval-file> <out-file>
set -e
EVAL_FILE="$1"
OUT_FILE="$2"
TMP_RAW=$(mktemp)
agent-browser eval "$(cat "$EVAL_FILE")" > "$TMP_RAW" 2>&1
node -e "
const fs=require('fs');
let raw=fs.readFileSync('$TMP_RAW','utf8').trim();
let j=JSON.parse(raw); if (typeof j==='string') j=JSON.parse(j);
if (j && typeof j==='object' && typeof j.result==='string') j=JSON.parse(j.result);
fs.writeFileSync('$OUT_FILE', JSON.stringify(j,null,2));
console.log('saved $OUT_FILE,', JSON.stringify(j).length, 'bytes');
"
rm -f "$TMP_RAW"
