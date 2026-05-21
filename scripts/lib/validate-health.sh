# shellcheck shell=bash
# Expects: validate_kind_api <base-url> <label>
validate_kind_api() {
  local base="${1%/}"
  local label="${2:-API}"
  local body svc ok_flag

  if ! body=$(curl -sf --max-time 8 "${base}/api/health" 2>/dev/null); then
    echo "✗ $label: ${base}/api/health 不可达"
    return 1
  fi
  svc=$(echo "$body" | node -e "try{const j=JSON.parse(require('fs').readFileSync(0,'utf8'));process.stdout.write(j.serviceId||j.service||'')}catch{process.exit(2)}" 2>/dev/null) || svc=""
  ok_flag=$(echo "$body" | node -e "try{const j=JSON.parse(require('fs').readFileSync(0,'utf8'));process.stdout.write(j.ok?'1':'0')}catch{process.exit(2)}" 2>/dev/null) || ok_flag="0"
  if [[ "$ok_flag" != "1" ]] || [[ "$svc" != "kind-prers" ]]; then
    echo "✗ $label: 端口上的服务不是 KiND API (service=$svc)"
    echo "  运行: ./scripts/check-stack.sh"
    return 1
  fi
  echo "✓ $label: KiND API @ ${base}/api/health"
  return 0
}
