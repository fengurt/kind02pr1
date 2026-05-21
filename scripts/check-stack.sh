#!/usr/bin/env bash
# Verify API port, process owner, and /api/health service identity (avoids wrong-proxy 400s).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# shellcheck source=lib/load-env.sh
source "$ROOT/scripts/lib/load-env.sh"
load_repo_env "$ROOT"

EXPECTED_SERVICE="kind-prers"
FAIL=0

warn() { echo "⚠ $*"; }
fail() { echo "✗ $*"; FAIL=1; }
ok() { echo "✓ $*"; }

port_owner() {
  local port="$1"
  if ! command -v lsof >/dev/null 2>&1; then
    echo "unknown (lsof missing)"
    return
  fi
  local line
  line=$(lsof -nP -iTCP:"$port" -sTCP:LISTEN 2>/dev/null | awk 'NR==2 {print $1, $2; exit}')
  if [[ -z "$line" ]]; then
    echo "free"
  else
    echo "$line"
  fi
}

validate_health_url() {
  local label="$1"
  local base="$2"
  local url="${base%/}/api/health"
  local body http

  if ! body=$(curl -sf --max-time 5 "$url" 2>/dev/null); then
    http=$(curl -s -o /dev/null -w "%{http_code}" --max-time 5 "$url" 2>/dev/null || echo "000")
    fail "$label — 无法访问 $url (HTTP $http)"
    return
  fi

  local svc ok_flag
  svc=$(echo "$body" | node -e "try{const j=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(j.serviceId||j.service||'')}catch{process.exit(2)}" 2>/dev/null) || svc=""
  ok_flag=$(echo "$body" | node -e "try{const j=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(j.ok?'1':'0')}catch{process.exit(2)}" 2>/dev/null) || ok_flag="0"

  if [[ "$ok_flag" != "1" ]] || [[ "$svc" != "$EXPECTED_SERVICE" ]]; then
    fail "$label — $url 不是 KiND API（service=$svc，期望 $EXPECTED_SERVICE）"
    echo "    响应片段: $(echo "$body" | head -c 120)"
    return
  fi
  ok "$label — KiND API @ $url"
}

echo "KiND.PRers stack check"
echo "  REPO_ROOT=$ROOT"
echo "  API_PORT=$API_PORT ($(port_owner "$API_PORT"))"
echo "  WEB_PORT=$WEB_PORT ($(port_owner "$WEB_PORT"))"
echo "  VITE_API_PROXY=$VITE_API_PROXY"
echo "  HOST_PORT (Docker 映射)=$HOST_PORT"
echo ""

owner_api=$(port_owner "$API_PORT")
if [[ "$owner_api" == "free" ]]; then
  warn "API 端口 $API_PORT 无监听 — 请运行: ./scripts/dev-api.sh 或 ./scripts/dev-all.sh"
elif [[ "$owner_api" != *node* ]] && [[ "$owner_api" != *tsx* ]]; then
  fail "API 端口 $API_PORT 被非 Node 进程占用: $owner_api — 请改 .env 中 API_PORT 或停止该进程"
fi

if [[ "$API_PORT" == "8080" ]] && [[ "$owner_api" != *node* ]] && [[ "$owner_api" != "free" ]]; then
  fail "8080 常被 R/IDE 占用 — 本地开发请用 API_PORT=8787（见 deploy/env.example）"
fi

validate_health_url "直连 API" "http://127.0.0.1:${API_PORT}"

web_owner=$(port_owner "$WEB_PORT")
if [[ "$web_owner" != "free" ]]; then
  validate_health_url "经 Vite 代理 (/api)" "http://127.0.0.1:${WEB_PORT}"
else
  warn "Web 端口 $WEB_PORT 未启动 — 跳过 Vite 代理检查"
fi

if [[ -n "${TABLEAI_API_KEY:-}" ]]; then
  llm_http_code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 8 \
    -H "Authorization: Bearer $TABLEAI_API_KEY" \
    "http://127.0.0.1:${API_PORT}/api/llm/models" 2>/dev/null || echo "000")
  if [[ "$llm_http_code" == "200" ]]; then
    ok "TableAI 代理路由 /api/llm/models (HTTP 200)"
  else
    warn "TableAI 代理 /api/llm/models → HTTP $llm_http_code（检查 TABLEAI_API_KEY / TABLEAI_BASE_URL）"
  fi
else
  warn "未设置 TABLEAI_API_KEY — 跳过 LLM 路由检查"
fi

echo ""
if [[ "$FAIL" -eq 0 ]]; then
  echo "全部关键检查通过。"
  exit 0
fi
echo "存在问题，请根据上方提示修复后重试。"
exit 1
