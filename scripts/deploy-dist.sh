#!/bin/sh
# Builds the site and publishes the contents of dist/ to the deploy repo,
# which Vercel serves as a static site (no build step on Vercel).
#
# Usage:  npm run deploy:dist            (build + commit + push)
#         SKIP_BUILD=1 npm run deploy:dist   (publish the existing dist/)
#
# The deploy repo is kept in its own clone next to this project, because
# every build empties dist/ (which would also delete a .git folder inside it).

set -e

DEPLOY_REPO="${DEPLOY_REPO:-https://github.com/ShubhamWorkspace/sahyadri.git}"
DEPLOY_BRANCH="${DEPLOY_BRANCH:-main}"
PROJECT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
DEPLOY_DIR="${DEPLOY_DIR:-$PROJECT_DIR/../sahyadri-dist}"

cd "$PROJECT_DIR"

if [ -z "$SKIP_BUILD" ]; then
  npm run build
fi

if [ ! -f dist/index.html ] || [ ! -f dist/vercel.json ]; then
  echo "dist/ is missing index.html or vercel.json - run npm run build first." >&2
  exit 1
fi

# First run: clone the deploy repo (it may still be empty).
if [ ! -d "$DEPLOY_DIR/.git" ]; then
  git clone "$DEPLOY_REPO" "$DEPLOY_DIR"
  git -C "$DEPLOY_DIR" checkout -B "$DEPLOY_BRANCH"
fi

# Mirror dist/ into the clone: copy new/changed files, delete removed ones, keep .git.
rsync -a --delete --exclude ".git" dist/ "$DEPLOY_DIR/"

cd "$DEPLOY_DIR"
git add -A
if git diff --cached --quiet; then
  echo "No changes to deploy."
  exit 0
fi

SOURCE_REV="$(git -C "$PROJECT_DIR" rev-parse --short HEAD 2>/dev/null || echo unknown)"
git commit -m "Deploy build from source $SOURCE_REV ($(date '+%Y-%m-%d %H:%M'))"
git push -u origin "$DEPLOY_BRANCH"

echo "Pushed to $DEPLOY_REPO ($DEPLOY_BRANCH). Vercel will deploy it automatically."
