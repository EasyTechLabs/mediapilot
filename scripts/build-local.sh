#!/usr/bin/env bash
# Build and check the site in an internal-disk workspace.
#
# Why: the source lives on the THUNDER drive (exFAT), which cannot hold
# node_modules (npm needs symbolic links, which exFAT lacks). This script
# copies the source to an APFS workspace, installs and builds there, and
# copies back only package-lock.json. node_modules/.next/out never touch THUNDER.
#
# Usage: scripts/build-local.sh [check|build|preview]   (default: check)
set -euo pipefail

SRC="$(cd "$(dirname "$0")/.." && pwd)"
WORK="${MEDIAPILOT_SITE_WORKDIR:-$HOME/Builds/mediapilot-public-site}"
NODE_BIN="${NODE_BIN:-/opt/homebrew/opt/node@24/bin}"
export PATH="$NODE_BIN:$PATH"
export NEXT_TELEMETRY_DISABLED=1

mkdir -p "$WORK"
rsync -a --delete \
  --exclude '.git' --exclude 'node_modules' --exclude '.next' --exclude 'out' \
  --exclude '._*' --exclude '.DS_Store' --exclude '*.tsbuildinfo' --exclude 'next-env.d.ts' \
  "$SRC/" "$WORK/"

cd "$WORK"
if [ -f package-lock.json ]; then npm ci --no-audit --no-fund; else npm install --no-audit --no-fund; fi
cp package-lock.json "$SRC/package-lock.json"

case "${1:-check}" in
  check) npm run check ;;
  build) npm run build ;;
  preview) npm run build && npm run preview ;;
  *) echo "unknown mode: $1" >&2; exit 2 ;;
esac
