#!/usr/bin/env bash
set -euo pipefail

# Refuse to publish a partial or missing build.
for file in index.html projects/index.html 404.html sitemap.xml rss.xml __og-image/projects.png __og-image/home.png sw.js; do
  [[ -s "public/$file" ]] || { echo "Missing public/$file" >&2; exit 1; }
done

bucket=s3://boredhacking.com/
common=(--acl public-read --only-show-errors)
revalidate=(--cache-control public,max-age=0,must-revalidate)
# Retain Astro assets and older Gatsby bundles for open tabs.
assets=('_astro/*' 'static/*' '*-????????????????????.js' '*.????????????????????.css')
include=(--exclude '*')
exclude=()
for pattern in "${assets[@]}"; do
  include+=(--include "$pattern")
  exclude+=(--exclude "$pattern")
done
aws s3 sync public/ "$bucket" "${common[@]}" "${include[@]}" \
  --cache-control public,max-age=31536000,immutable

# Upload stable assets before HTML. Copy explicitly to repair old
# immutable metadata even when the contents haven't changed.
aws s3 cp public/ "$bucket" --recursive "${common[@]}" "${revalidate[@]}" \
  "${exclude[@]}" --exclude '*.html' --exclude 'sw.js'
aws s3 cp public/ "$bucket" --recursive "${common[@]}" "${revalidate[@]}" \
  --exclude '*' --include '*.html'
aws s3 cp public/sw.js "${bucket}sw.js" "${common[@]}" "${revalidate[@]}"

# Open Gatsby tabs still fetch page data after navigation. Retain the old
# runtime files without re-uploading them or changing their cache headers.
legacy=('page-data/*' '_gatsby/*' '~partytown/*' 'chunk-map.json' 'webpack.stats.json'
  '*-????????????????????.js.map' '*-????????????????????.js.LICENSE.txt')
for pattern in "${legacy[@]}"; do
  exclude+=(--exclude "$pattern")
done
aws s3 sync public/ "$bucket" --delete "${common[@]}" "${revalidate[@]}" "${exclude[@]}"
