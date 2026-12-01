#!/usr/bin/env bash
# Menyiapkan pustaka sistem untuk Chromium headless (tanpa root).
set -e
ROOT=/home/user/.pwlibs/root
mkdir -p "$ROOT"
cd /tmp && rm -rf pwlibs && mkdir pwlibs && cd pwlibs
apt-get download libnspr4 libnss3 libasound2t64 libatk1.0-0t64 libatk-bridge2.0-0t64 \
  libcups2t64 libdrm2 libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 libxrandr2 \
  libgbm1 libpango-1.0-0 libcairo2 libx11-6 libxcb1 libxext6 libglib2.0-0t64 libdbus-1-3 \
  libexpat1 libuuid1 libbsd0 libatspi2.0-0t64 libxrender1 libpixman-1-0 libfontconfig1 libfreetype6 >/dev/null
for d in *.deb; do dpkg-deb -x "$d" "$ROOT"; done
echo "pustaka siap di $ROOT"
