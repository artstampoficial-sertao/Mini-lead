#!/usr/bin/env bash
# Local diagnostic only. No downloads, uploads, flashing or environment dumps.
set -u
fail=0
printf 'Architecture: %s\n' "$(uname -m)"
printf 'OS: %s\n' "$(uname -s)"
[[ "$(uname -m)" == x86_64 && "$(uname -s)" == Linux ]] || fail=1
for tool in git make file; do
  if command -v "$tool" >/dev/null; then
    printf '%s: available\n' "$tool"
  else
    printf '%s: missing\n' "$tool"; fail=1
  fi
done
if [[ $# != 3 ]]; then
  echo 'Usage: bash tools/ac79_preflight.sh SDK_DIR COMPILER_PATH UPSTREAM_COMMIT'
  exit 2
fi
sdk="$1"; compiler="$2"; expected="$3"
if [[ ! "$expected" =~ ^[0-9a-f]{40}$ ]]; then
  echo 'Expected a full pinned commit SHA'; exit 2
fi
if [[ -d "$sdk" ]]; then
  actual="$(git -C "$sdk" rev-parse HEAD 2>/dev/null || true)"
  printf 'SDK checkout commit: %s\n' "${actual:-unavailable}"
  [[ "$actual" == "$expected" ]] || fail=1
  root="$(git -C "$sdk" rev-parse --show-toplevel 2>/dev/null || true)"
  sdk_abs="$(cd -- "$sdk" && pwd -P)"
  if [[ -z "$root" || "$(cd -- "$root" && pwd -P)" != "$sdk_abs" ]]; then
    echo 'SDK directory is not the checkout root'; fail=1
  fi
  if ! status="$(git -C "$sdk" status --porcelain --untracked-files=all 2>/dev/null)"; then
    echo 'Cannot verify SDK checkout status'; fail=1
  elif [[ -n "$status" ]]; then
    echo 'SDK checkout is dirty'; fail=1
  fi
else
  echo 'SDK directory missing'; fail=1
fi
if [[ -f "$compiler" && -x "$compiler" ]]; then
  file -b -- "$compiler"
  "$compiler" --version || fail=1
else
  echo 'Compiler missing or not executable'; fail=1
fi
printf 'Preflight status: %s (not a firmware build)\n' "$fail"
exit "$fail"
