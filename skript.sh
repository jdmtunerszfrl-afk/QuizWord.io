#!/bin/bash

# Backend sederhana: menjalankan server lokal untuk HTML, CSS, dan JavaScript.
PORT="${1:-8080}"
DIR="$(cd "$(dirname "$0")" && pwd)"

# Pastikan port hanya berupa angka.
if [[ ! "$PORT" =~ ^[0-9]+$ ]]; then
  echo "Error: port harus berupa angka."
  exit 1
fi

# Pastikan backend Python tersedia.
if ! command -v python3 >/dev/null 2>&1; then
  echo "Error: python3 tidak ditemukan."
  exit 1
fi

echo "Server game berjalan di: http://localhost:$PORT"
echo "Tekan Ctrl+C untuk menghentikan server."
cd "$DIR" || exit 1
python3 -m http.server "$PORT"
