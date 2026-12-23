#!/usr/bin/env bash
# Builds core/ and commits the built package to the `release` branch, with the
# package at the root, so apps can depend on a commit of this fork from GitHub
# without building it. Tags the commit v<version>. Run from the zoro branch.
set -euo pipefail
cd "$(dirname "$0")"
version=$(node -p "require('./core/package.json').version")
source_commit=$(git rev-parse --short HEAD)

(cd core && yarn install --ignore-engines && yarn test && yarn build)

out=$(mktemp -d)
git worktree add --quiet "$out" release 2>/dev/null || git worktree add --quiet --orphan -b release "$out"
trap 'git worktree remove --force "$out"' EXIT
find "$out" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +

cp -R core/dist "$out/dist"
cp LICENSE README.md "$out/"
# The published manifest: what the package needs at runtime, no build tooling.
node -e "
const pkg = require('./core/package.json');
for (const key of ['scripts', 'devDependencies', 'husky']) delete pkg[key];
pkg.files = ['dist'];
require('fs').writeFileSync('$out/package.json', JSON.stringify(pkg, null, 2) + '\n');
"

git -C "$out" add -A
git -C "$out" -c core.hooksPath=/dev/null commit --quiet -m "beanheads $version (from $source_commit)"
git -C "$out" tag "v$version"
echo "release $(git -C "$out" rev-parse HEAD) tagged v$version"
