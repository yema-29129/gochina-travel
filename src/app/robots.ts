import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const aiAndSearchAgents = [
    // Global traditional search engines
    "Googlebot",
    "Bingbot",
    "Applebot",
    "DuckDuckBot",
    "Slurp",
    "Yandex",
    "Yeti",
    "SeznamBot",
    // Global AI search, RAG & Agent fetchers
    "Google-Extended",
    "OAI-SearchBot",
    "ChatGPT-User",
    "GPTBot",
    "PerplexityBot",
    "Perplexity-User",
    "Claude-SearchBot",
    "Claude-User",
    "ClaudeBot",
    "Claude-Web",
    "anthropic-ai",
    "DuckAssistBot",
    "Applebot-Extended",
    "Meta-ExternalAgent",
    "Meta-ExternalFetcher",
    "Amazonbot",
    "MistralAI-User",
    "YouBot",
    "CCBot",
    // Mainland China search & AI ecosystems (Baidu/ERNIE, ByteDance/Doubao, Sogou/Yuanbao, Alibaba/Quark/Qwen, 360/NanoAI, DeepSeek)
    "DeepSeekBot",
    "Baiduspider",
    "Bytespider",
    "Sogou web spider",
    "Sogou inst spider",
    "YisouSpider",
    "360Spider",
    "HaoSouSpider",
    "Sosospider",
    "TencentBot",
    "*",
  ];

  return {
    rules: aiAndSearchAgents.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: ["/api/", "/cdn-cgi/"],
    })),
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
