set -eu
if ! sha256sum -c node_modules/.sandbox-lock >/dev/null 2>&1 || [ ! -x node_modules/.bin/tsc ]; then
  npm ci --no-fund --no-audit
  sha256sum package-lock.json > node_modules/.sandbox-lock
fi
exec npm run dev -- --host 0.0.0.0
