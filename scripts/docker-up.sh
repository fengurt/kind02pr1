#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# shellcheck source=lib/validate-health.sh
source "$ROOT/scripts/lib/validate-health.sh"
cd "$ROOT"

if [ ! -f .env ] && [ -f deploy/env.example ]; then
  echo "Tip: cp deploy/env.example .env to set TABLEAI_API_KEY (contact administrator)"
fi

echo "Building and starting KiND.PRers (linux/amd64)…"
DOCKER_DEFAULT_PLATFORM=linux/amd64 docker compose up -d --build

PORT="${HOST_PORT:-8080}"
if [ -f .env ]; then
  # shellcheck disable=SC1091
  set -a && source .env && set +a
  PORT="${HOST_PORT:-8080}"
fi

for _ in $(seq 1 40); do
  if validate_kind_api "http://127.0.0.1:${PORT}" "Docker" 2>/dev/null; then
    break
  fi
  sleep 1
done
validate_kind_api "http://127.0.0.1:${PORT}" "Docker" || exit 1

URL="http://localhost:${PORT}"
echo "KiND.PRers is up: ${URL}"
echo "Health: ${URL}/api/health"

if command -v open >/dev/null 2>&1; then
  open "$URL"
fi
