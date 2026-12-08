#!/usr/bin/env bash
# Deploy worker/ to the aman Worker on Cloudflare.
set -euo pipefail
cd "$(dirname "$0")/.."
: "${CLOUDFLARE_API_TOKEN:?set CLOUDFLARE_API_TOKEN}"
: "${CLOUDFLARE_ACCOUNT_ID:?set CLOUDFLARE_ACCOUNT_ID}"
NAME="${1:-aman}"
mkdir -p dist
printf '{"main_module":"index.js","compatibility_date":"2026-12-01"}' > dist/metadata.json
curl -sS --max-time 90 -X PUT \
  "https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/workers/scripts/${NAME}" \
  -H "Authorization: Bearer ${CLOUDFLARE_API_TOKEN}" \
  -F "metadata=@dist/metadata.json;type=application/json" \
  -F "index.js=@worker/index.js;type=application/javascript+module" \
  -F "pages.js=@worker/pages.js;type=application/javascript+module" \
  -F "scan.js=@worker/scan.js;type=application/javascript+module" \
  -F "fonts.js=@worker/fonts.js;type=application/javascript+module" \
  -o dist/deploy.json -w 'deploy=%{http_code}\n'
grep -o '"deployment_id": "[a-z0-9]*"' dist/deploy.json | head -1 || head -c 300 dist/deploy.json
