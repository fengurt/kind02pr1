#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# shellcheck source=lib/load-env.sh
source "$ROOT/scripts/lib/load-env.sh"
load_repo_env "$ROOT"

if command -v lsof >/dev/null 2>&1; then
  PIDS=$(lsof -nP -iTCP:"$API_PORT" -sTCP:LISTEN -t 2>/dev/null || true)
  if [ -n "$PIDS" ]; then
    for pid in $PIDS; do
      cmd=$(ps -p "$pid" -o comm= 2>/dev/null || echo "?")
      if [[ "$cmd" == *node* ]] || [[ "$cmd" == *tsx* ]]; then
        echo "Stopping prior API on $API_PORT (PID $pid)"
        kill "$pid" 2>/dev/null || true
      else
        echo "Port $API_PORT is used by: $cmd (PID $pid)"
        for try in 8788 8789 8790 8791; do
          if ! lsof -nP -iTCP:"$try" -sTCP:LISTEN >/dev/null 2>&1; then
            echo "→ 建议在 .env 设置 API_PORT=$try 与 VITE_API_PROXY=http://127.0.0.1:$try，然后 ./scripts/dev-all.sh"
            break
          fi
        done
        exit 1
      fi
    done
    sleep 1
  fi
fi

cd "$ROOT/server"
[ -d node_modules ] || npm install

export PORT="$API_PORT"
echo "KiND.PRers API → http://127.0.0.1:$API_PORT (Vite: VITE_API_PROXY=$VITE_API_PROXY)"
echo "启动后自查: ./scripts/check-stack.sh"
npm run dev
