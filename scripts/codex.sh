#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
codex_cache_dir="${repo_root}/.codex"
npm_cache_dir="${CODEX_NPM_CACHE_DIR:-${codex_cache_dir}/npm-cache}"

mkdir -p "${npm_cache_dir}"

exec codex \
  -c "mcp_servers.chrome-devtools.env={ npm_config_cache = \"${npm_cache_dir}\" }" \
  -c 'mcp_servers.chrome-devtools.args=["--yes","chrome-devtools-mcp@latest"]' \
  -c 'mcp_servers.chrome-devtools.startup_timeout_sec=60' \
  "$@"

