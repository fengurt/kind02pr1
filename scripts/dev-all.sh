#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# shellcheck source=lib/load-env.sh
source "$ROOT/scripts/lib/load-env.sh"
# shellcheck source=lib/validate-health.sh
source "$ROOT/scripts/lib/validate-health.sh"
load_repo_env "$ROOT"

cd "$ROOT/server"
[ -d node_modules ] || npm install
export PORT="$API_PORT"
npm run dev &
API_PID=$!

cd "$ROOT/prototype"
[ -d node_modules ] || npm install
export VITE_API_PROXY
npm run dev -- --host --port "$WEB_PORT" &
WEB_PID=$!

for _ in $(seq 1 40); do
  if validate_kind_api "http://127.0.0.1:$API_PORT" "API" 2>/dev/null; then
    break
  fi
  sleep 0.5
done
validate_kind_api "http://127.0.0.1:$API_PORT" "API" || exit 1

for _ in $(seq 1 40); do
  if validate_kind_api "http://127.0.0.1:$WEB_PORT" "Vite /api 代理" 2>/dev/null; then
    break
  fi
  sleep 0.5
done
validate_kind_api "http://127.0.0.1:$WEB_PORT" "Vite /api 代理" || {
  kill "$API_PID" "$WEB_PID" 2>/dev/null || true
  exit 1
}

echo "API:  http://127.0.0.1:$API_PORT/api/health"
echo "Web:  http://localhost:$WEB_PORT/brands/voyah/cbo"
echo "自查: ./scripts/check-stack.sh"
if command -v open >/dev/null 2>&1; then
  open "http://localhost:$WEB_PORT/brands/voyah/cbo"
fi

trap 'kill $API_PID $WEB_PID 2>/dev/null' EXIT
wait
