#!/usr/bin/env bash
# Five-End Interconnect Kit installer (Shell glue)
set -euo pipefail
echo "== Five-End Interconnect Kit =="
command -v python3 >/dev/null && echo "python3 OK (cloud fallback runner)"
command -v node >/dev/null && echo "node OK (TypeScript health checker)"
echo "Next: read docs/paths-from-zero.md, then templates/daily-maintenance.md"
