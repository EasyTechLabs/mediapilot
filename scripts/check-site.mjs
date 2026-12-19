#!/usr/bin/env node
/**
 * Post-build validation of the static export in ./out.
 *
 *   node scripts/check-site.mjs            # quality checks (placeholders reported, allowed)
 *   node scripts/check-site.mjs --release  # also FAILS if any owner placeholder remains
 *
 * Checks: every route exists as HTML; every internal link and asset resolves;
 * every page has a title, description and canonical URL; sitemap and robots
 * exist; no private MediaPilot material, secrets or false verification claims.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = new URL("../out/", import.meta.url).pathname;
const RELEASE = process.argv.includes("--release");
const SITE = "https://mediapilot.esytol.com";
const ROUTES = ["/", "/features", "/how-it-works", "/privacy", "/terms", "/security", "/contact", "/data-deletion"];

const errors = [];
const warnings = [];

if (!existsSync(OUT)) {
  console.error("out/ not found: run `npm run build` first.");
  process.exit(1);
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    if (name.startsWith("._")) return [];
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const files = walk(OUT);
const htmlFiles = files.filter((f) => f.endsWith(".html"));

const routeFile = (route) => (route === "/" ? join(OUT, "index.html") : join(OUT, `${route.slice(1)}.html`));

// 1. Routes exist, with metadata
let placeholderCount = 0;
const placeholderFields = new Set();
for (const route of ROUTES) {
  const f = routeFile(route);
  if (!existsSync(f)) {
    errors.push(`missing route ${route} (${relative(OUT, f)})`);
    continue;
  }
  const html = readFileSync(f, "utf8");
  if (!/<title>[^<]{5,}<\/title>/.test(html)) errors.push(`${route}: missing <title>`);
  if (!/<meta name="description" content="[^"]{30,}"/.test(html)) errors.push(`${route}: missing meta description`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
  const expected = route === "/" ? SITE : `${SITE}${route}`;
  if (!canonical) errors.push(`${route}: missing canonical`);
  else if (canonical[1].replace(/\/$/, "") !== expected) errors.push(`${route}: canonical ${canonical[1]} != ${expected}`);
  if (!/<html lang="en"/.test(html)) errors.push(`${route}: missing <html lang>`);
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) errors.push(`${route}: expected exactly one <h1>`);
  if (!html.includes('href="/privacy"') || !html.includes('href="/terms"')) errors.push(`${route}: footer legal links missing`);
  if (!/property="og:title"/.test(html)) errors.push(`${route}: missing og:title`);
  for (const m of html.matchAll(/data-owner-placeholder="([a-zA-Z]+)"/g)) {
    placeholderCount += 1;
    placeholderFields.add(m[1]);
  }
}

// 2. Internal links and assets resolve
const seen = new Set();
for (const f of htmlFiles) {
  const html = readFileSync(f, "utf8");
  for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
    const target = m[1];
    if (seen.has(target)) continue;
    seen.add(target);
    const candidates = [join(OUT, target), join(OUT, `${target}.html`), join(OUT, target, "index.html")];
    if (target === "/") continue;
    if (!candidates.some((c) => existsSync(c) && statSync(c).isFile())) {
      errors.push(`broken internal link/asset: ${target} (in ${relative(OUT, f)})`);
    }
  }
  // in-page anchors
  for (const m of html.matchAll(/href="#([^"]+)"/g)) {
    if (!html.includes(`id="${m[1]}"`)) errors.push(`${relative(OUT, f)}: anchor #${m[1]} has no target`);
  }
}

// 3. SEO files
for (const f of ["sitemap.xml", "robots.txt"]) if (!existsSync(join(OUT, f))) errors.push(`missing ${f}`);
if (existsSync(join(OUT, "sitemap.xml"))) {
  const sm = readFileSync(join(OUT, "sitemap.xml"), "utf8");
  for (const r of ROUTES) if (!sm.includes(`<loc>${r === "/" ? SITE : SITE + r}</loc>`)) errors.push(`sitemap missing ${r}`);
}

// 4. Forbidden content in the build output
const FORBIDDEN = [
  [/\b(?:sk|pk)_(?:live|test)_[A-Za-z0-9]{10,}/, "API secret key pattern"],
  [/ya29\.[A-Za-z0-9_-]{20,}/, "Google OAuth access token"],
  [/1\/\/0[A-Za-z0-9_-]{20,}/, "Google OAuth refresh token"],
  [/AIza[0-9A-Za-z_-]{35}/, "Google API key"],
  [/gh[pousr]_[A-Za-z0-9]{30,}/, "GitHub token"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "private key"],
  [/client_secret/i, "OAuth client secret reference"],
  [/\/Users\/[a-z0-9_]+/i, "local filesystem path"],
  [/\/Volumes\/THUNDER/i, "local filesystem path"],
  [/127\.0\.0\.1|localhost:\d{2,5}/, "internal host/port"],
  [/Application Support\/MediaPilot|\.config\/mediapilot/i, "internal storage path"],
  [/\b(?:verified|approved|certified|endorsed) by (?:Google|YouTube)\b/i, "verification/endorsement claim"],
];
const NEGATED = /\b(?:not|never|no)\b[^.]{0,80}$/i;
for (const f of files.filter((p) => /\.(html|txt|xml|js|css|json)$/.test(p))) {
  const text = readFileSync(f, "utf8");
  for (const [re, label] of FORBIDDEN) {
    const g = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
    for (const m of text.matchAll(g)) {
      if (label === "verification/endorsement claim") {
        const before = text.slice(Math.max(0, m.index - 120), m.index);
        if (NEGATED.test(before)) continue; // e.g. "not endorsed, certified or verified by Google"
      }
      errors.push(`${relative(OUT, f)}: ${label}: "${m[0].slice(0, 40)}"`);
      break;
    }
  }
}

// 5. No external scripts / trackers
for (const f of htmlFiles) {
  const html = readFileSync(f, "utf8");
  for (const m of html.matchAll(/<script[^>]+src="(https?:)?\/\/[^"]+"/g)) errors.push(`${relative(OUT, f)}: external script ${m[0]}`);
  if (/googletagmanager|google-analytics|gtag\(|fbq\(|plausible|hotjar/i.test(html)) errors.push(`${relative(OUT, f)}: tracker reference`);
  if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(html)) errors.push(`${relative(OUT, f)}: external font request`);
}

// Report
const fields = [...placeholderFields].sort().join(", ");
if (placeholderCount > 0) {
  const msg = `${placeholderCount} owner placeholder(s) rendered (${fields}).`;
  if (RELEASE) errors.push(`${msg} Release blocked: resolve OWNER_DECISIONS.md first.`);
  else warnings.push(`${msg} Not release-ready.`);
}

console.log(`Checked ${ROUTES.length} routes, ${htmlFiles.length} HTML files, ${seen.size} internal links/assets.`);
for (const w of warnings) console.log(`WARN  ${w}`);
for (const e of errors) console.log(`FAIL  ${e}`);
if (errors.length) {
  console.log(`\n${errors.length} check(s) failed.`);
  process.exit(1);
}
console.log(RELEASE ? "Release checks passed." : "Site checks passed.");
