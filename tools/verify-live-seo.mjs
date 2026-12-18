#!/usr/bin/env node
/**
 * WMS TRANSPORT — Live Runtime HTTP & Rendered-HTML SEO/AEO/GEO QA Script
 * Zero external dependencies (Node 18+ built-in fetch).
 *
 * Usage:
 *   npm run seo:verify:live                         (starts `next start -p 3199`, tests, and shuts down cleanly)
 *   node tools/verify-live-seo.mjs --url=https://wms-transport.com   (tests live production directly)
 */

import { spawn } from "node:child_process";

const PRODUCTION_ORIGIN = "https://wms-transport.com";
const DEFAULT_PORT = 3199;

const urlArg = process.argv.find((a) => a.startsWith("--url="));
const externalBaseUrl = urlArg ? urlArg.slice("--url=".length).replace(/\/$/, "") : null;
const baseUrl = externalBaseUrl || `http://127.0.0.1:${DEFAULT_PORT}`;

const failures = [];
let checksPassed = 0;

function pass(label) {
  checksPassed++;
  console.log(`  ✅ ${label}`);
}

function fail(label) {
  failures.push(label);
  console.error(`  ❌ ${label}`);
}

function assert(cond, label) {
  if (cond) pass(label);
  else fail(label);
}

async function waitForServer(url, timeoutMs = 25000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${url}/robots.txt`, { redirect: "manual" });
      if (res.status > 0) return true;
    } catch {
      // server not listening yet
    }
    await new Promise((r) => setTimeout(r, 350));
  }
  return false;
}

function startLocalNextServer() {
  const isWin = process.platform === "win32";
  const child = spawn(
    isWin ? "npx.cmd" : "npx",
    ["next", "start", "-p", String(DEFAULT_PORT), "-H", "127.0.0.1"],
    {
      stdio: ["ignore", "pipe", "pipe"],
      shell: isWin,
      env: { ...process.env, NODE_ENV: "production" },
    }
  );
  return child;
}

async function stopLocalNextServer(child) {
  if (!child || child.killed) return;
  if (process.platform === "win32" && child.pid) {
    await new Promise((resolve) => {
      const killer = spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"], {
        stdio: "ignore",
      });
      killer.on("close", resolve);
      killer.on("error", resolve);
    });
  } else {
    child.kill("SIGTERM");
  }
}

function extractMeta(html, attrName, attrVal) {
  const re1 = new RegExp(
    `<meta[^>]*${attrName}=["']${attrVal}["'][^>]*content=["']([^"']*)["'][^>]*>`,
    "i"
  );
  const re2 = new RegExp(
    `<meta[^>]*content=["']([^"']*)["'][^>]*${attrName}=["']${attrVal}["'][^>]*>`,
    "i"
  );
  return (html.match(re1) || html.match(re2))?.[1] ?? null;
}

function extractCanonical(html) {
  const re1 = /<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["'][^>]*>/i;
  const re2 = /<link[^>]*href=["']([^"']*)["'][^>]*rel=["']canonical["'][^>]*>/i;
  return (html.match(re1) || html.match(re2))?.[1] ?? null;
}

function extractJsonLdBlocks(html) {
  const blocks = [];
  const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    blocks.push(m[1].trim());
  }
  return blocks;
}

function countMovingCompanyEntities(parsed) {
  let count = 0;
  const visit = (node) => {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }
    if (node["@type"] === "MovingCompany") count++;
    if (Array.isArray(node["@graph"])) node["@graph"].forEach(visit);
  };
  visit(parsed);
  return count;
}

async function runSuite() {
  console.log(`\n🔎 Running WMS TRANSPORT Live Runtime SEO/AEO/GEO QA against: ${baseUrl}\n`);

  // 1. Permanent 308 Redirects
  console.log("1️⃣ Checking 308 Permanent Redirects...");
  const redirectCases = [
    { from: "/pricing/motorcycle-2026", to: "/pricing/motorcycle-transport" },
    { from: "/areas/om-noi", to: "/areas/krathumbaen-omnoi/om-noi" },
  ];
  for (const rc of redirectCases) {
    const res = await fetch(`${baseUrl}${rc.from}`, { redirect: "manual" });
    const loc = res.headers.get("location") || "";
    assert(
      res.status === 308,
      `GET ${rc.from} -> HTTP ${res.status} (expected 308)`
    );
    assert(
      loc === rc.to || loc === `${PRODUCTION_ORIGIN}${rc.to}` || loc.endsWith(rc.to),
      `GET ${rc.from} Location="${loc}" -> expected "${rc.to}"`
    );
  }

  // 2. robots.txt
  console.log("\n2️⃣ Checking /robots.txt...");
  {
    const res = await fetch(`${baseUrl}/robots.txt`);
    const body = await res.text();
    assert(res.status === 200, "GET /robots.txt -> HTTP 200");
    assert(body.includes("/seo-monitor"), "robots.txt disallows /seo-monitor");
    assert(body.includes("OAI-SearchBot"), "robots.txt explicitly configures OAI-SearchBot");
    assert(body.includes("PerplexityBot"), "robots.txt explicitly configures PerplexityBot");
    assert(/Sitemap:\s*https:\/\/wms-transport\.com\/sitemap\.xml/i.test(body), "robots.txt declares production Sitemap URL");
  }

  // 3. sitemap.xml
  console.log("\n3️⃣ Checking /sitemap.xml...");
  {
    const res = await fetch(`${baseUrl}/sitemap.xml`);
    const xml = await res.text();
    assert(res.status === 200, "GET /sitemap.xml -> HTTP 200");
    assert(xml.includes("<urlset") && xml.includes("</urlset>"), "sitemap.xml is valid XML urlset");
    assert(!xml.includes("/pricing/motorcycle-2026"), "sitemap.xml excludes redirected /pricing/motorcycle-2026");
    assert(!xml.includes("/preview/"), "sitemap.xml excludes /preview/");
    assert(!xml.includes("/seo-monitor"), "sitemap.xml excludes /seo-monitor");
  }

  // 4. llms.txt, llms-full.txt, brand logo & webmanifest
  console.log("\n4️⃣ Checking /llms.txt, /llms-full.txt, /images/logoWMS.webp & /site.webmanifest...");
  for (const pathName of ["/llms.txt", "/llms-full.txt"]) {
    const res = await fetch(`${baseUrl}${pathName}`);
    const txt = await res.text();
    assert(res.status === 200, `GET ${pathName} -> HTTP 200`);
    assert(txt.includes("1,000–1,200") || txt.includes("1,000 - 1,200") || txt.includes("1,000 – 1,200"), `${pathName} states verified payload 1,000-1,200 kg`);
    assert(!txt.includes("2.40 - 2.50"), `${pathName} has no stale 2.40-2.50m cargo length`);
    assert(!txt.includes("/pricing/motorcycle-2026"), `${pathName} has no stale /pricing/motorcycle-2026 link`);
  }
  for (const assetPath of ["/images/logoWMS.webp", "/images/logoWMS.png", "/favicon.ico", "/apple-touch-icon.png", "/icon-192.png", "/icon-512.png", "/site.webmanifest"]) {
    const res = await fetch(`${baseUrl}${assetPath}`);
    assert(res.status === 200, `GET ${assetPath} -> HTTP ${res.status}`);
  }

  // 5. Private admin routes noindex check
  console.log("\n5️⃣ Checking noindex on /seo-monitor & /dashboard/seo-intelligence...");
  for (const priv of ["/seo-monitor", "/dashboard/seo-intelligence"]) {
    const res = await fetch(`${baseUrl}${priv}`);
    const html = await res.text();
    const robotsMeta = extractMeta(html, "name", "robots") || "";
    assert(
      robotsMeta.toLowerCase().includes("noindex"),
      `GET ${priv} includes robots noindex (got "${robotsMeta}")`
    );
  }

  // 6. 10 Critical Rendered Pages: HTTP 200, Single H1, Self-Referencing Canonical + OG URL, Valid JSON-LD
  console.log("\n6️⃣ Checking 10 critical rendered HTML pages...");
  const criticalPages = [
    "/",
    "/pricing/moving",
    "/pricing/motorcycle-transport",
    "/pricing/freight",
    "/areas",
    "/areas/maha-chai",
    "/areas/samutsakhon/maha-chai",
    "/areas/phutthamonthon-sai-1-4/sam-phran",
    "/service/phuket",
    "/route/phuket/bangkok",
  ];

  for (const route of criticalPages) {
    const res = await fetch(`${baseUrl}${route}`);
    const html = await res.text();
    const expectedCanonical = route === "/" ? PRODUCTION_ORIGIN : `${PRODUCTION_ORIGIN}${route}`;

    assert(res.status === 200, `GET ${route} -> HTTP ${res.status}`);

    if (route === "/") {
      assert(html.includes('id="aeo-home"'), "/ renders visible #aeo-home section");
      assert(html.includes("/images/logoWMS.webp") || html.includes("logoWMS.webp"), "/ renders /images/logoWMS.webp");
    }

    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    assert(h1Count === 1, `${route} renders exactly 1 <h1> (found ${h1Count})`);

    const canonical = extractCanonical(html);
    assert(
      canonical === expectedCanonical || canonical === `${expectedCanonical}/`,
      `${route} canonical="${canonical}" matches "${expectedCanonical}"`
    );

    const ogUrl = extractMeta(html, "property", "og:url");
    assert(
      ogUrl === expectedCanonical || ogUrl === `${expectedCanonical}/`,
      `${route} og:url="${ogUrl}" matches "${expectedCanonical}" (zero OG leak)`
    );

    const jsonLdBlocks = extractJsonLdBlocks(html);
    assert(jsonLdBlocks.length >= 1, `${route} emits ${jsonLdBlocks.length} JSON-LD block(s)`);

    let movingCoCount = 0;
    let jsonOk = true;
    let badLogo = false;
    for (const raw of jsonLdBlocks) {
      if (raw.includes("/logoWMS.png")) badLogo = true;
      try {
        const parsed = JSON.parse(raw);
        movingCoCount += countMovingCompanyEntities(parsed);
      } catch (err) {
        jsonOk = false;
        fail(`${route} invalid JSON-LD block: ${err.message}`);
      }
    }
    assert(jsonOk, `${route} all JSON-LD blocks parse cleanly`);
    assert(!badLogo, `${route} contains zero /logoWMS.png references`);
    assert(
      movingCoCount === 1,
      `${route} has exactly 1 canonical MovingCompany entity (found ${movingCoCount})`
    );
  }

  console.log("\n==========================================");
  console.log(`📊 LIVE RUNTIME QA SUMMARY (${baseUrl})`);
  console.log("==========================================");
  console.log(`Checks Passed: ${checksPassed}`);
  console.log(`Failures:      ${failures.length}`);

  if (failures.length > 0) {
    console.error("\n💥 LIVE RUNTIME SEO QA FAILED!");
    process.exitCode = 1;
  } else {
    console.log("\n✅ ALL LIVE RUNTIME SEO/AEO/GEO CHECKS PASSED 100%!");
  }
}

let serverProcess = null;
try {
  if (!externalBaseUrl) {
    console.log(`🚀 Starting local production server on ${baseUrl}...`);
    serverProcess = startLocalNextServer();
    const ready = await waitForServer(baseUrl);
    if (!ready) {
      throw new Error(`Timed out waiting for local Next.js server on ${baseUrl}. Run "npm run build" first.`);
    }
  }
  await runSuite();
} catch (err) {
  console.error("❌ Live QA runner error:", err.message);
  process.exitCode = 1;
} finally {
  if (serverProcess) {
    await stopLocalNextServer(serverProcess);
    console.log("🛑 Stopped local Next.js server cleanly.");
  }
}
