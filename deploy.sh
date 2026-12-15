#!/usr/bin/env bash
# Push to GitHub and deploy to Vercel production.
# Reads GITHUB_TOKEN and VERCEL_TOKEN from .env (git-ignored) so secrets
# never appear in shell history or command arguments.
set -euo pipefail

cd "$(dirname "$0")"

if [[ ! -f .env ]]; then
  echo "Missing .env — copy .env.example to .env and fill in your tokens." >&2
  exit 1
fi

# Load secrets from .env
set -a
# shellcheck disable=SC1091
source .env
set +a

: "${GITHUB_TOKEN:?GITHUB_TOKEN not set in .env}"
: "${VERCEL_TOKEN:?VERCEL_TOKEN not set in .env}"

REPO="github.com/venkateshgupta5/mypmportfolio.git"

echo "→ Pushing to GitHub…"
git push "https://x-access-token:${GITHUB_TOKEN}@${REPO}" main:main

echo "→ Deploying to Vercel (production)…"
npx -y vercel@latest deploy --prod --yes --token "$VERCEL_TOKEN"

echo "✓ Done."
