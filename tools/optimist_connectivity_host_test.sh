#!/usr/bin/env bash
# Optional host-only experiment. Never installs or creates firmware.
set -euo pipefail
PIN=04a39341e58dc17199a83e6235e020f7a5c4e2b4
CC="${CC:-cc}"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
if [[ $# -gt 1 ]]; then echo "usage: $0 [fm1-base-checkout]" >&2; exit 2; fi
if [[ $# = 1 ]]; then
  SRC="$(realpath "$1")"
else
  SRC="$TMP/fm1-base"
  git clone --no-checkout https://github.com/w0ts/fm1-base.git "$SRC"
  git -C "$SRC" checkout --detach "$PIN"
fi
[[ "$(git -C "$SRC" rev-parse HEAD)" = "$PIN" ]] || { echo "Unexpected source revision" >&2; exit 1; }
[[ -z "$(git -C "$SRC" status --porcelain --untracked-files=all)" ]] || { echo "Source checkout must be clean" >&2; exit 1; }
OUT="$(realpath -m "${OPTIMIST_LOG_DIR:-optimist-host-results}")"
mkdir -p "$OUT"
cd "$SRC"
"$CC" --version > "$OUT/compiler.txt"
printf '%s\n' "$PIN" > "$OUT/fm1base-commit.txt"
fail=0
for name in ble_midi ble_time bt_coex bt_avdtp bt_rate; do
  if "$CC" -Wextra -fsanitize=undefined -fno-sanitize-recover=all "tests/bt/${name}_test.c" -lm -o "$TMP/$name" >"$OUT/$name.log" 2>&1 &&
     "$TMP/$name" >>"$OUT/$name.log" 2>&1; then
    echo "PASS $name"
  else
    echo "FAIL $name"; fail=1
  fi
done
for name in wifi_sta wifi_nets; do
  if "$CC" -std=c99 -O2 -Wall -Wextra -Werror -Wno-unused-function -fsanitize=undefined -fno-sanitize-recover=all -Ihost/wifi_fake -Iwifi "tests/wifi/${name}_test.c" -lm -o "$TMP/$name" >"$OUT/$name.log" 2>&1 &&
     "$TMP/$name" >>"$OUT/$name.log" 2>&1; then
    echo "PASS $name"
  else
    echo "FAIL $name"; fail=1
  fi
done
echo "Host-only results: $OUT (not a wireless hardware test)"
exit "$fail"
