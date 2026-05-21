# AMD64 Linux server deployment

Target: **x86_64 Linux** with Docker Engine 24+ and Compose v2. Image is built `linux/amd64` only (see `Dockerfile` / `docker-compose.yml`).

## 1. Server prerequisites

```bash
# Ubuntu/Debian example
sudo apt-get update && sudo apt-get install -y docker.io docker-compose-v2 curl git
sudo usermod -aG docker "$USER"
# re-login so docker runs without sudo
```

## 2. Deploy from git (recommended)

```bash
git clone https://github.com/fengurt/kind02pr1.git
cd kind02pr1
cp deploy/env.example .env
# Edit .env: TABLEAI_API_KEY, HOST_PORT if not 8080

chmod +x scripts/*.sh scripts/lib/*.sh
./scripts/deploy-amd-server.sh
```

`deploy-amd-server.sh` builds with `DOCKER_DEFAULT_PLATFORM=linux/amd64`, starts compose, and waits for `/api/health` with `service=kind-prers`.

## 3. Firewall & reverse proxy

- Open **HOST_PORT** (default 8080) or terminate TLS on nginx/Caddy → `http://127.0.0.1:8080`.
- Same-origin `/api` in production — no Vite proxy; browser uses relative `/api/*`.

## 4. Offline / registry push

On a build machine with Docker:

```bash
docker build --platform linux/amd64 -t kind-prers:latest .
docker save kind-prers:latest | gzip > kind-prers-amd64.tar.gz
# scp to server, then:
docker load < kind-prers-amd64.tar.gz
# use compose with image: kind-prers:latest and build: disabled
```

## 5. Verify

```bash
curl -s "http://127.0.0.1:${HOST_PORT:-8080}/api/health" | jq '.service,.ok'
# → "kind-prers" true

curl -sI "http://127.0.0.1:${HOST_PORT:-8080}/api/health" | grep -i x-kind-prers
```

Open `http://<server-ip>:8080/brands/voyah/cbo`.

## 6. Updates

```bash
git pull
./scripts/deploy-amd-server.sh
```

SQLite persists in volume `kind-prers-data`.
