#!/usr/bin/env bash
# Put your AUT's client code into every TrueTest snippet (index.html and the static pages in public/).
# Usage: ./set-client-code.sh KA-1234567-01   or   npm run set-client-code -- KA-1234567-01
set -euo pipefail
code="${1:-}"
if [[ ! "$code" =~ ^KA-[0-9]+-[0-9A-Za-z]+$ ]]; then
  echo "Usage: $0 KA-<number>-<number>   (copy it from the AUT detail page)" >&2
  exit 1
fi
cd "$(dirname "$0")"
files=$(grep -rl 'client-code="KA-' --include='*.html' index.html public)
for f in $files; do
  sed -i.bak -E "s/client-code=\"KA-[^\"]*\"/client-code=\"$code\"/" "$f" && rm -f "$f.bak"
done
echo "Client code set to $code in:"
echo "$files"
