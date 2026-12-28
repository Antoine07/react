#!/bin/sh
set -eu
# Un volume déjà utilisé peut contenir les dépendances d’une autre version.
if ! sha256sum -c node_modules/.sandbox-lock >/dev/null 2>&1 || [ ! -x node_modules/.bin/vite ]; then
  npm ci --no-audit --no-fund
  sha256sum package-lock.json > node_modules/.sandbox-lock
fi
exec npm run dev -- --host 0.0.0.0 --port 5173 --strictPort
