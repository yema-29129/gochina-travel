import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const sitemapPath = path.join(root, "out", "sitemap.xml");
if (!fs.existsSync(sitemapPath)) {
  console.warn("[sync-llms] out/sitemap.xml not found; skipping.");
  process.exit(0);
}

const xml = fs.readFileSync(sitemapPath, "utf8");
const urlCount = (xml.match(/<loc>/g) || []).length;

for (const rel of ["public/llms.txt", "out/llms.txt", "public/.well-known/llms.txt", "out/.well-known/llms.txt"]) {
  const filePath = path.join(root, rel);
  if (!fs.existsSync(filePath)) continue;
  const content = fs.readFileSync(filePath, "utf8");
  const updated = content.replace(
    /XML Sitemap \(\d+ URLs across 4 languages\)/,
    `XML Sitemap (${urlCount} URLs across 4 languages)`
  );
  if (updated !== content) {
    fs.writeFileSync(filePath, updated, "utf8");
  }
}

console.log(`[sync-llms] Synced llms.txt URL count to exact sitemap.xml total: ${urlCount} URLs`);
