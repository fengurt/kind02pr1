#!/usr/bin/env bash
# Production deploy on linux/amd64 — run on the target server (or CI) from repo root.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# shellcheck source=lib/load-env.sh
source "$ROOT/scripts/lib/load-env.sh"
# shellcheck source=lib/validate-health.sh
source "$ROOT/scripts/lib/validate-health.sh"
load_repo_env "$ROOT"
cd "$ROOT"

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker is required. Install Docker Engine + Compose plugin on this amd64 host."
  exit 1
fi

if [ ! -f .env ] && [ -f deploy/env.example ]; then
  echo "Creating .env from deploy/env.example — set TABLEAI_API_KEY before production use."
  cp deploy/env.example .env
fi

export DOCKER_DEFAULT_PLATFORM=linux/amd64
echo "Building and starting KiND.PRers (linux/amd64)…"
docker compose up -d --build

PORT="${HOST_PORT:-8080}"
for _ in $(seq 1 60); do
  if validate_kind_api "http://127.0.0.1:${PORT}" "Docker" 2>/dev/null; then
    echo ""
    echo "Deploy OK — http://127.0.0.1:${PORT}"
    echo "CBO:     http://127.0.0.1:${PORT}/brands/voyah/cbo"
    exit 0
  fi
  sleep 2
done

echo "Container started but health check failed. Logs:"
docker compose logs --tail=80 kind-prers
exit 1
