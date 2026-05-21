# Docker + SQLite deployment (AMD64)

Production stack: **Vite static UI** + **Node/Express API** + **SQLite** on a persistent volume.

| Component | Path / port |
|-----------|-------------|
| Web UI | `http://localhost:8080` |
| Health | `GET /api/health` (`service`: `kind-prers`) |
| CBO history | `GET/POST /api/voyah/cbo/generations` |
| TableAI proxy | `POST /api/llm/chat/completions` |
| SQLite file | `/data/kind-prers.sqlite` (Docker volume `kind-prers-data`) |

Local dev port/proxy: [PORTS-AND-PROXY.md](./PORTS-AND-PROXY.md). AMD64 bare-metal/VPS: [DEPLOY-AMD-SERVER.md](./DEPLOY-AMD-SERVER.md).

## Requirements

- Docker with `linux/amd64` support (Apple Silicon: builds via QEMU when `platform: linux/amd64` is set)
- **TableAI API** credentials from your administrator (`TABLEAI_API_KEY`, `TABLEAI_BASE_URL`)
- Ops note: TableAI upstream is the **n1n OpenAI-compatible gateway** (`https://api.n1n.ai/v1` by default). This is not shown in the UI.

## Quick start

```bash
cd /path/to/KiND02-PR
cp deploy/env.example .env
# Edit .env — set TABLEAI_API_KEY and TABLEAI_BASE_URL (admin-provided)

docker compose up -d --build
docker compose logs -f kind-prers
```

Open **http://localhost:8080** — same routes as dev (`/brands/voyah/cbo`, etc.).

## Build AMD64 image only

```bash
docker build --platform linux/amd64 -t kind-prers:latest .
docker run --rm -p 8080:8080 \
  -v kind-prers-data:/data \
  -e TABLEAI_API_KEY=your-key \
  -e TABLEAI_BASE_URL=https://your-gateway/v1 \
  kind-prers:latest
```

## SQLite schema

Migrations run automatically on boot (`server/src/migrations/*.sql`).

| Table | Purpose |
|-------|---------|
| `cbo_generations` | VOYAH CBO draft history |
| `app_kv` | Key-value settings (reserved) |
| `api_audit_log` | API request audit trail |
| `schema_migrations` | Applied migration versions |

## TableAI API in Docker

1. **Server key (recommended):** set `TABLEAI_API_KEY` and `TABLEAI_BASE_URL` in `.env`. Users can generate without pasting a browser key.
2. **Browser key:** leave `TABLEAI_API_KEY` empty; each user enters a key in **TableAI API 配置** (stored in `localStorage` only).

Proxy route forwards `Authorization` from the client when no server key is set.

## Local dev (API + SQLite, no Docker)

```bash
./scripts/dev-api.sh
# API: http://127.0.0.1:8787/api/health (8787 avoids macOS 8080 port conflicts)

cd prototype && npm run dev
# Vite proxies /api → :8787 (see vite.config.ts)
```

## Scripts

```bash
./scripts/docker-up.sh    # compose up --build
./scripts/docker-down.sh  # compose down
```

## Smoke test (ops, key in `.env` only — never commit)

```bash
cp deploy/env.example .env
# edit .env — set TABLEAI_API_KEY only
node scripts/test-tableai-api.mjs
```

## Environment variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `8080` | HTTP listen port |
| `DATABASE_PATH` | `./data/kind-prers.sqlite` (local) / `/data/kind-prers.sqlite` (Docker) | SQLite file |
| `STATIC_DIR` | `/app/public` | Built frontend assets |
| `TABLEAI_API_KEY` | — | Server-side TableAI bearer token |
| `TABLEAI_BASE_URL` | `https://api.n1n.ai/v1` | n1n upstream base URL (admin / ops) |
| `TABLEAI_MODEL_DEFAULT` | `claude-opus-4-6` | Primary model (n1n Model Plaza ID) |
| `TABLEAI_MODEL_FALLBACK` | `gpt-5-chat-latest` | Fallback if primary fails (`gpt-5.5-*` may not support chat completions) |
| `HOST_PORT` | `8080` | Host port mapping (compose only) |
