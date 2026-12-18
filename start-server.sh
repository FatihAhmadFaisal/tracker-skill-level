#!/usr/bin/env sh
set -e
cd "$(dirname "$0")"

if command -v python3 >/dev/null 2>&1; then
  exec python3 server.py "$@"
fi

if command -v python >/dev/null 2>&1; then
  exec python server.py "$@"
fi

if command -v node >/dev/null 2>&1; then
  exec node server.mjs --open "$@"
fi

echo "Python 3 atau Node.js tidak ditemukan."
exit 1
