/**
 * IndexNow bulk URL submission script for GoChinaDesk (https://gochinadesk.com).
 * Immediately notifies Bing, ChatGPT Search (via Bing index), Microsoft Copilot,
 * Naver, Yandex, Seznam & Yep whenever site content or metadata is updated.
 *
 * Usage:
 *   npm run submit:indexnow
 *   node scripts/submit-indexnow.mjs --dry-run
 */
import fs from "node:fs";
import path from "node:path";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://gochinadesk.com").replace(/\/+$/, "");
const HOST = new URL(SITE_URL).hostname;
const KEY = process.env.INDEXNOW_KEY || "gochina-indexnow-2026-key-9f4e2a7c";
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`;
const DRY_RUN = process.argv.includes("--dry-run");
const BATCH_SIZE = 500;

async function readSitemapXml() {
  const localPath = path.join(process.cwd(), "out", "sitemap.xml");
  if (fs.existsSync(localPath)) {
    console.log(`[indexnow] Reading local sitemap: ${localPath}`);
    return fs.readFileSync(localPath, "utf8");
  }
  const remoteUrl = `${SITE_URL}/sitemap.xml`;
  console.log(`[indexnow] Fetching live sitemap: ${remoteUrl}`);
  const res = await fetch(remoteUrl, { headers: { "User-Agent": "GoChinaDesk-IndexNow/1.0" } });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${remoteUrl}: HTTP ${res.status}`);
  }
  return res.text();
}

function extractUrls(xml) {
  const urls = [];
  const seen = new Set();
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const u = m[1].trim();
    if (!u || seen.has(u)) continue;
    // Safety guard: never submit non-HTML machine files (.txt, .json, .xml)
    if (/\.(txt|json|xml)(\?|$)/i.test(u)) continue;
    seen.add(u);
    urls.push(u);
  }
  return urls;
}

async function main() {
  const xml = await readSitemapXml();
  const urls = extractUrls(xml);
  if (urls.length === 0) {
    console.error("[indexnow] No canonical URLs found in sitemap.xml.");
    process.exit(1);
  }

  console.log(`[indexnow] Found ${urls.length} canonical URLs for host=${HOST}, keyLocation=${KEY_LOCATION}`);
  if (DRY_RUN) {
    console.log(`[indexnow] --dry-run enabled. Sample URLs:`, urls.slice(0, 5));
    return;
  }

  for (let i = 0; i < urls.length; i += BATCH_SIZE) {
    const batch = urls.slice(i, i + BATCH_SIZE);
    const payload = {
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: batch,
    };
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
    });
    const text = await res.text().catch(() => "");
    console.log(
      `[indexnow] Batch ${Math.floor(i / BATCH_SIZE) + 1} (${batch.length} URLs) -> HTTP ${res.status} ${res.statusText}${
        text ? ` | ${text.slice(0, 200)}` : ""
      }`
    );
    if (res.status !== 200 && res.status !== 202) {
      process.exitCode = 1;
    }
  }
}

main().catch((err) => {
  console.error("[indexnow] Error:", err);
  process.exit(1);
});
