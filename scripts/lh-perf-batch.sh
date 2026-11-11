#!/usr/bin/env bash
# Performance sweep for the 11 unified hero routes.
#
# G3 requires LCP < 2.5s on throttled 4G, but the accessibility sweep writes
# --only-categories=accessibility JSONs, which contain no LCP audit at all. This
# script produces the missing evidence: Lighthouse's default mobile preset
# (simulated 4G: 150ms RTT / 1.6Mbps, 4x CPU throttling) with the performance
# category requested.
#
# Output: docs/verification/lh-perf/<route>.json  (raw, per route)
set -u
cd "$(dirname "$0")/.."
OUT=docs/verification/lh-perf
mkdir -p "$OUT"

ROUTES=(
  /about /giving /visit /about/story /resources /baptism /new-building-project
  /events /contact /sermons /new-believers
)

for p in "${ROUTES[@]}"; do
  name=$(echo "$p" | sed 's|^/||; s|/|_|g'); [ -z "$name" ] && name=home
  if [ -f "$OUT/$name.json" ]; then echo "  skip $p"; continue; fi
  npx -y lighthouse "http://localhost:3100$p" \
    --only-categories=performance \
    --chrome-flags="--headless=new --no-sandbox" \
    --output=json --output-path="$OUT/$name.json" --quiet >/dev/null 2>&1
  echo "  done $p"
done

node -e '
const fs=require("fs"), path=require("path");
const dir="docs/verification/lh-perf";
const rows=[];
for (const f of fs.readdirSync(dir).filter(x=>x.endsWith(".json"))) {
  const r=JSON.parse(fs.readFileSync(path.join(dir,f),"utf8"));
  const a=r.audits;
  const num=(k)=>{const x=a[k]; return x&&typeof x.numericValue==="number"?x.numericValue:null;};
  rows.push({
    route:f.replace(/\.json$/,""),
    score:Math.round((r.categories.performance.score??0)*100),
    lcp:num("largest-contentful-paint"),
    fcp:num("first-contentful-paint"),
    cls:num("cumulative-layout-shift"),
    tbt:num("total-blocking-time"),
    lcpEl:(a["largest-contentful-paint-element"]&&a["largest-contentful-paint-element"].details&&
           a["largest-contentful-paint-element"].details.items&&
           a["largest-contentful-paint-element"].details.items[0]&&
           JSON.stringify(a["largest-contentful-paint-element"].details.items[0]).slice(0,90))||"",
  });
}
rows.sort((a,b)=>(b.lcp??0)-(a.lcp??0));
console.log("  route".padEnd(30)+"perf   LCP      FCP      CLS     TBT");
for (const x of rows) {
  const f=(v,d=0)=>v===null?"n/a":v.toFixed(d);
  console.log("  "+x.route.padEnd(28)+String(x.score).padEnd(6)+
    (f(x.lcp/1000,3)+"s").padEnd(9)+(f(x.fcp/1000,3)+"s").padEnd(9)+
    f(x.cls,4).padEnd(8)+f(x.tbt,0)+"ms");
}
const lcps=rows.map(x=>x.lcp).filter(v=>v!==null);
const clss=rows.map(x=>x.cls).filter(v=>v!==null);
console.log("\n  worst LCP: "+(Math.max(...lcps)/1000).toFixed(3)+"s  (budget 2.5s)");
console.log("  worst CLS: "+Math.max(...clss).toFixed(4)+"  (budget 0.1)");
console.log("  routes over 2.5s LCP: "+lcps.filter(v=>v>=2500).length+"/"+lcps.length);
'
