#!/bin/sh
# Builds dist/ (the page that is served) from src/ (source): one minified script that includes three.js.
# Run `npm install` first. three.js is copied from node_modules into src/vendor/ (not committed).
set -e
cd "$(dirname "$0")"
mkdir -p src/vendor
cp node_modules/three/build/three.module.js node_modules/three/build/three.core.js src/vendor/
rm -rf dist && mkdir -p dist/js && cp -r src/fonts dist/fonts
./node_modules/.bin/esbuild src/js/main.js --bundle --minify --format=esm --target=es2020 --legal-comments=none '--banner:js=/* Friend Archipelago prototype. Includes three.js r188, Copyright 2010-2026 Three.js Authors, SPDX-License-Identifier: MIT */' --outfile=dist/js/app.js
sed 's#src="js/main.js"#src="js/app.js"#' src/index.html > dist/index.html
grep -q 'js/app.js' dist/index.html
