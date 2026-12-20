/**
 * Baidu Active Push script for GoChinaDesk (https://gochinadesk.com).
 * Submits canonical URLs to Baidu Search & ERNIE Bot index when BAIDU_PUSH_TOKEN is configured.
 * Skips gracefully with exit code 0 if BAIDU_PUSH_TOKEN is not set.
 *
 * Usage:
 *   BAIDU_SITE_URL=https://gochinadesk.com BAIDU_PUSH_TOKEN=<token> npm run submit:baidu
 */
import fs from "node:fs";
import path from "node:path";

const SITE_URL = (process.env.BAIDU_SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || "https://gochinadesk.com").replace(/\/+$/, "");
const TOKEN = (process.env.BAIDU_PUSH_TOKEN || "").trim();
const DRY_RUN = process.argv.includes("--dry-run");
const MAX_URLS_PER_RUN = Number(process.env.BAIDU_PUSH_LIMIT || 100);

async function readSitemapXml() {
  const localPath = path.join(process.cwd(), "out", "sitemap.xml");
  if (fs.existsSync(localPath)) {
    return fs.readFileSync(localPath, "utf8");
  }
  const remoteUrl = `${SITE_URL}/sitemap.xml`;
  const res = await fetch(remoteUrl, { headers: { "User-Agent": "GoChinaDesk-BaiduPush/1.0" } });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${remoteUrl}: HTTP ${res.status}`);
  }
  return res.text();
}

function extractBaiduPriorityUrls(xml) {
  const zhUrls = [];
  const otherUrls = [];
  const seen = new Set();
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const u = m[1].trim();
    if (!u || seen.has(u) || /\.(txt|json|xml)(\?|$)/i.test(u)) continue;
    seen.add(u);
    if (u.includes("/zh/") || u.endsWith("/zh")) {
      zhUrls.push(u);
    } else {
      otherUrls.push(u);
    }
  }
  // Prioritize Simplified Chinese URLs first for Baidu, then English/others up to daily quota
  return [...zhUrls, ...otherUrls].slice(0, MAX_URLS_PER_RUN);
}

async function main() {
  if (!TOKEN) {
    console.log(
      "[baidu] BAIDU_PUSH_TOKEN is not set — skipping Baidu active push. Set BAIDU_SITE_URL & BAIDU_PUSH_TOKEN in env to enable."
    );
    return;
  }

  const xml = await readSitemapXml();
  const urls = extractBaiduPriorityUrls(xml);
  if (urls.length === 0) {
    console.error("[baidu] No canonical URLs found in sitemap.xml.");
    process.exit(1);
  }

  const endpoint = `http://data.zz.baidu.com/urls?site=${encodeURIComponent(SITE_URL)}&token=${encodeURIComponent(TOKEN)}`;
  console.log(`[baidu] Preparing to push ${urls.length} prioritized URLs to Baidu for ${SITE_URL}`);
  if (DRY_RUN) {
    console.log("[baidu] --dry-run enabled. Sample URLs:", urls.slice(0, 5));
    return;
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: urls.join("\n"),
  });
  const body = await res.text().catch(() => "");
  console.log(`[baidu] HTTP ${res.status} ${res.statusText} | ${body}`);
  if (!res.ok) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error("[baidu] Error:", err);
  process.exit(1);
});
