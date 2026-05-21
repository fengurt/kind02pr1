#!/usr/bin/env bash
# Build linux/amd64 image and export tarball for air-gapped amd servers.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
TAG="${1:-kind-prers:latest}"
OUT="${2:-kind-prers-amd64.tar.gz}"

export DOCKER_DEFAULT_PLATFORM=linux/amd64
docker build --platform linux/amd64 -t "$TAG" .
docker save "$TAG" | gzip > "$OUT"
echo "Wrote $OUT — on server: docker load < $OUT"
