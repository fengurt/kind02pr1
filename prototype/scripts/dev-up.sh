#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PORT="${PORT:-5173}"
cd "$ROOT"

if command -v lsof >/dev/null 2>&1; then
  PIDS=$(lsof -nP -iTCP:"$PORT" -sTCP:LISTEN -t 2>/dev/null || true)
  if [ -n "$PIDS" ]; then
    echo "Stopping process(es) on port $PORT: $PIDS"
    kill $PIDS 2>/dev/null || true
    sleep 1
  fi
fi

if [ ! -d node_modules ]; then
  npm install
fi

echo "Starting AETHER PR prototype on http://localhost:$PORT"
npm run dev -- --host --port "$PORT" &
DEV_PID=$!

for _ in $(seq 1 30); do
  if curl -sf "http://127.0.0.1:$PORT" >/dev/null 2>&1; then
    break
  fi
  sleep 0.5
done

if command -v open >/dev/null 2>&1; then
  open "http://localhost:$PORT"
fi

echo "Dev server PID: $DEV_PID"
wait $DEV_PID
