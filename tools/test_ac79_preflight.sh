#!/usr/bin/env bash
# Synthetic regression tests only; no SDK or proprietary compiler required.
set -eu
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf -- "$tmp"' EXIT
sdk="$tmp/sdk"
git init -q "$sdk"
git -C "$sdk" -c user.name=Test -c user.email=test@example.invalid commit --allow-empty -qm fixture
sha="$(git -C "$sdk" rev-parse HEAD)"
compiler="$tmp/compiler"
printf '#!/bin/sh\nexit 0\n' > "$compiler"
chmod +x "$compiler"
check() {
  local expected="$1" label="$2" actual=0
  shift 2
  bash "$root/tools/ac79_preflight.sh" "$@" > "$tmp/log" 2>&1 || actual=$?
  if [[ "$actual" != "$expected" ]]; then
    cat "$tmp/log"; echo "FAIL: $label (expected $expected, got $actual)"; exit 1
  fi
  echo "PASS: $label"
}
check 0 clean "$sdk" "$compiler" "$sha"
mkdir "$sdk/nested"
check 1 nested "$sdk/nested" "$compiler" "$sha"
touch "$sdk/untracked"
check 1 dirty "$sdk" "$compiler" "$sha"
rm "$sdk/untracked"
check 1 missing-compiler "$sdk" "$tmp/missing" "$sha"
check 1 wrong-commit "$sdk" "$compiler" 0000000000000000000000000000000000000000
check 2 invalid-commit "$sdk" "$compiler" invalid
printf '#!/bin/sh\nexit 7\n' > "$compiler"
check 1 failing-compiler "$sdk" "$compiler" "$sha"
echo '7 synthetic cases passed; not a firmware build.'
