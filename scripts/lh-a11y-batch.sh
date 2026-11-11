#!/usr/bin/env bash
# Accessibility-only Lighthouse sweep over the routes Slice 3 touches.
# Writes one JSON per route to docs/verification/lh/ and prints a summary table.
set -u
cd "$(dirname "$0")/.."
OUT=docs/verification/lh
mkdir -p "$OUT"

ROUTES=(
  / /about /about/pastors /about/story /baptism /contact /easter /events /giving
  /groups /growth-track /heartbeat-conference-promo /kids /locations /nbcfc-cares
  /new-believers /new-building-project /products /resources
  /resources/series/the-key-to-a-victorious-life /sermons /serving /small-groups
  /statement-of-faith /store /streaming /supernatural-bible-institute /visit
  /week-of-prayer /worship /youth /next-steps
)

for p in "${ROUTES[@]}"; do
  name=$(echo "$p" | sed 's|^/||; s|/|_|g'); [ -z "$name" ] && name=home
  if [ -f "$OUT/$name.json" ]; then echo "  skip $p"; continue; fi
  npx -y lighthouse "http://localhost:3100$p" \
    --only-categories=accessibility \
    --chrome-flags="--headless=new --no-sandbox" \
    --output=json --output-path="$OUT/$name.json" --quiet >/dev/null 2>&1
  echo "  done $p"
done

node -e '
const fs=require("fs"), path=require("path");
const dir="docs/verification/lh";
const rows=[];
for (const f of fs.readdirSync(dir).filter(x=>x.endsWith(".json"))) {
  const r=JSON.parse(fs.readFileSync(path.join(dir,f),"utf8"));
  const fails=Object.keys(r.audits).filter(k=>{const a=r.audits[k];
    return a.score!==null && a.score<1 && a.scoreDisplayMode!=="notApplicable" && a.scoreDisplayMode!=="informative";});
  rows.push({route:f.replace(/\.json$/,""), score:Math.round((r.categories.accessibility.score??0)*100), fails});
}
rows.sort((a,b)=>a.score-b.score);
for (const x of rows) console.log("  "+x.route.padEnd(46)+" a11y="+String(x.score).padEnd(4)+" fails="+x.fails.join(","));
console.log("\n=== every failing audit across the set ===");
const agg=new Map();
for (const x of rows) for (const f of x.fails) { if(!agg.has(f)) agg.set(f,new Set()); agg.get(f).add(x.route); }
for (const [k,v] of agg) console.log("  "+k.padEnd(34)+" "+[...v].join(", "));
'
