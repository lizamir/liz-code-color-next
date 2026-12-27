#!/usr/bin/env bash
# Publishes the portfolio to https://lizamir.github.io
# 1) builds the static site (npm run build -> out/)
# 2) copies it into ../lizamir.github.io (a clone of github.com/lizamir/lizamir.github.io)
# 3) commits and pushes, and GitHub Pages updates in about a minute.
set -euo pipefail
cd "$(dirname "$0")/.."

TARGET="../lizamir.github.io"
[ -d "$TARGET/.git" ] || git clone https://github.com/lizamir/lizamir.github.io.git "$TARGET"

# The gate: only committed, checked code goes out, and never a key, a source map or an env file.
if [ -n "$(git status --porcelain)" ]; then
  echo "There are uncommitted changes. Commit them first." >&2
  exit 1
fi
if [ "$(git branch --show-current)" != "main" ]; then
  echo "Publish only from main. Merge first." >&2
  exit 1
fi
npm run check
npm run build
if grep -rIlE 'supabase\.co|sb_secret_|sb_publishable_|n8n\.cloud|eyJhbGci|sk-ant-|sk-proj-|sk_live_|gh[pousr]_[A-Za-z0-9]{20}|github_pat_|AIza[0-9A-Za-z_-]{30}|[0-9]{8,10}:AA[A-Za-z0-9_-]{30}|AKIA[0-9A-Z]{16}|xox[abprs]-|whsec_[A-Za-z0-9]|glpat-|npm_[A-Za-z0-9]{36}|PRIVATE KEY' out/; then
  echo "The files above hold something private. Nothing was published." >&2
  exit 1
fi
if find out \( -name '*.map' -o -name '.env*' \) | grep .; then
  echo "The files above must not go out. Nothing was published." >&2
  exit 1
fi
git -C "$TARGET" pull --ff-only
rsync -a --delete --exclude '.git' out/ "$TARGET"/
touch "$TARGET/.nojekyll"

cd "$TARGET"
git add -A
if git diff --cached --quiet; then
  echo "Nothing changed, nothing to publish."
else
  git commit -m "Publish the portfolio ($(git -C ../liz-portfolio rev-parse --short HEAD))"
  git push
  echo "Pushed. Live in about a minute at https://lizamir.github.io"
fi
