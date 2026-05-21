# shellcheck shell=bash
# Source repo-root .env into the current shell (optional).
load_repo_env() {
  local root="${1:-$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)}"
  if [[ -f "$root/.env" ]]; then
    set -a
    # shellcheck disable=SC1091
    source "$root/.env"
    set +a
  fi
  export REPO_ROOT="$root"
  export API_PORT="${API_PORT:-8787}"
  export WEB_PORT="${WEB_PORT:-${PORT:-5173}}"
  export VITE_API_PROXY="${VITE_API_PROXY:-http://127.0.0.1:${API_PORT}}"
  export HOST_PORT="${HOST_PORT:-8080}"
}
