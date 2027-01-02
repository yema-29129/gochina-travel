import type { MetadataRoute } from "next";
import { LANGS } from "@/lib/i18n";
import { SITE, LAST_UPDATED } from "@/lib/site";
import { absUrl, isPathIndexableForLang } from "@/lib/seo";
import { GUIDES } from "@/data/guides";
import { TOOLS } from "@/data/tools";
import { CITIES } from "@/data/cities";
import { COUNTRY_VISAS, TRAIN_ROUTES, CITY_METROS } from "@/data/programmatic";
import { POLICY_UPDATES } from "@/data/updates";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "", priority: 1.0, freq: "weekly" },
    { path: "/visa", priority: 0.9, freq: "weekly" },
    { path: "/money", priority: 0.9, freq: "weekly" },
    { path: "/transport", priority: 0.9, freq: "weekly" },
    { path: "/guides", priority: 0.85, freq: "weekly" },
    { path: "/food", priority: 0.9, freq: "weekly" },
    { path: "/cities", priority: 0.85, freq: "weekly" },
    { path: "/tools", priority: 0.9, freq: "weekly" },
    { path: "/updates", priority: 0.9, freq: "weekly" },
    { path: "/planner", priority: 0.8, freq: "monthly" },
    { path: "/for-agents", priority: 0.5, freq: "monthly" },
    { path: "/about", priority: 0.4, freq: "yearly" },
    { path: "/contact", priority: 0.4, freq: "yearly" },
    { path: "/privacy", priority: 0.2, freq: "yearly" },
    { path: "/terms", priority: 0.2, freq: "yearly" },
    { path: "/disclaimer", priority: 0.2, freq: "yearly" },
  ];

  const dynamicPaths = [
    ...GUIDES.map((g) => ({ path: `/guides/${g.slug}`, priority: 0.85, freq: "monthly" as const })),
    ...TOOLS.map((t) => ({ path: `/tools/${t.id}`, priority: 0.9, freq: "monthly" as const })),
    ...CITIES.map((c) => ({ path: `/cities/${c.id}`, priority: 0.85, freq: "monthly" as const })),
    ...COUNTRY_VISAS.map((c) => ({ path: `/visa/${c.slug}`, priority: 0.85, freq: "monthly" as const })),
    ...TRAIN_ROUTES.map((r) => ({ path: `/trains/${r.slug}`, priority: 0.8, freq: "monthly" as const })),
    ...CITY_METROS.map((m) => ({ path: `/metro/${m.slug}`, priority: 0.85, freq: "monthly" as const })),
    ...POLICY_UPDATES.map((u) => ({ path: `/updates/${u.slug}`, priority: 0.85, freq: "weekly" as const })),
  ];

  const allPaths = [...staticPaths, ...dynamicPaths];
  const entries: MetadataRoute.Sitemap = [];
  const seen = new Set<string>();

  for (const item of allPaths) {
    const normalizedPath = item.path === "" ? "/" : item.path.replace(/\/+$/, "");
    const indexableLangs = LANGS.filter((l) => isPathIndexableForLang(l, normalizedPath));
    const languages: Record<string, string> = {};
    for (const l of indexableLangs) {
      languages[l === "zh" ? "zh-Hans" : l] = absUrl(l, normalizedPath);
    }
    languages["x-default"] = absUrl("en", normalizedPath);

    for (const lang of indexableLangs) {
      const url = absUrl(lang, normalizedPath);
      if (seen.has(url)) continue;
      seen.add(url);
      entries.push({
        url,
        lastModified: LAST_UPDATED,
        changeFrequency: item.freq,
        priority: item.priority,
        alternates: { languages },
      });
    }
  }

  return entries;
}
