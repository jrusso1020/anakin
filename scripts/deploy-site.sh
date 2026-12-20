#!/usr/bin/env bash
set -euo pipefail

# Refuse to publish a partial or missing build.
for file in index.html projects/index.html page-data/app-data.json sw.js; do
  [[ -s "public/$file" ]] || { echo "Missing public/$file" >&2; exit 1; }
done

bucket=s3://boredhacking.com/
common=(--acl public-read --only-show-errors)
revalidate=(--cache-control public,max-age=0,must-revalidate)
# Gatsby emits 20-character digests on JS and CSS. Keep previous versions
# available for readers with open tabs and older cached pages.
assets=('static/*' '*-????????????????????.js' '*.????????????????????.css')
include=(--exclude '*')
exclude=()
for pattern in "${assets[@]}"; do
  include+=(--include "$pattern")
  exclude+=(--exclude "$pattern")
done
aws s3 sync public/ "$bucket" "${common[@]}" "${include[@]}" \
  --cache-control public,max-age=31536000,immutable

# Upload page data before HTML. Copy stable URLs explicitly to repair old
# immutable metadata even when the contents haven't changed.
aws s3 cp public/ "$bucket" --recursive "${common[@]}" "${revalidate[@]}" \
  "${exclude[@]}" --exclude '*.html' --exclude 'sw.js'
aws s3 cp public/ "$bucket" --recursive "${common[@]}" "${revalidate[@]}" \
  --exclude '*' --include '*.html'
aws s3 cp public/sw.js "${bucket}sw.js" "${common[@]}" "${revalidate[@]}"

# Preserve the existing cleanup of removed pages, excluding versioned assets.
aws s3 sync public/ "$bucket" --delete "${common[@]}" "${revalidate[@]}" "${exclude[@]}"
