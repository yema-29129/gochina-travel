import type { Metadata } from "next";
import { LANGS, Lang, L, OG_LOCALE, tx } from "./i18n";
import { LAST_UPDATED, SITE } from "./site";
import { getKeywordsForPath } from "./keywords";
import { SEO_META_CJK, SEO_META_EN } from "./seo-meta-en";

export const DEFAULT_OG_IMAGE = `${SITE.url}/og-default.png`;

/**
 * Cleanly tighten oversized CJK (ja/ko/zh) SERP titles at natural clause boundaries
 * without mid-word truncation or awkward trailing punctuation.
 */
function tightenCjkTitle(raw: string, maxLen: number): string {
  const s = raw.trim();
  if (s.length <= maxLen) return s;

  // Split at main headline/subtitle divider first (：, : , — , ｜)
  const colonMatch = s.match(/^(.+?)([：:]\s*| — |｜)(.+)$/);
  if (colonMatch) {
    const [, head, sep, tail] = colonMatch;
    if (head.length <= maxLen) {
      // Try keeping head + as many clean sub-clauses from tail as fit
      const sepClean = sep.includes("：") ? "：" : sep.includes("｜") ? "｜" : sep.includes("—") ? " — " : ": ";
      const parts = tail.split(/([、，,·・]|\s*&\s*|\s+and\s+|\s+및\s+|\s+と\s+)/);
      let acc = head;
      let added = false;
      for (let i = 0; i < parts.length; i += 2) {
        const chunk = parts[i]?.trim();
        const joiner = added ? (parts[i - 1] ?? "・") : sepClean;
        if (!chunk) continue;
        const candidate = `${acc}${joiner}${chunk}`;
        if (candidate.length <= maxLen) {
          acc = candidate;
          added = true;
        } else {
          break;
        }
      }
      if (acc.length >= 12) return acc.replace(/[：:、，,·・—\-\s]+$/, "");
    }
  }

  // Fallback: cut at last natural clause/space delimiter before maxLen
  const cutArea = s.slice(0, maxLen);
  const delimiters = ["：", "｜", "—", "、", "·", "・", "，", "）", ")", " "];
  let best = -1;
  for (const d of delimiters) {
    const idx = cutArea.lastIndexOf(d);
    if (idx >= Math.floor(maxLen * 0.55)) {
      const endPos = d === "）" || d === ")" ? idx + 1 : idx;
      if (endPos > best) best = endPos;
    }
  }
  const trimmed = (best > 0 ? s.slice(0, best) : cutArea).replace(/[：:、，,·・—\-\s（(]+$/, "");
  // Balance unclosed parentheses if any
  if ((trimmed.match(/（/g) || []).length > (trimmed.match(/）/g) || []).length) {
    return trimmed.replace(/（[^）]*$/, "").replace(/[：:、，,·・—\-\s]+$/, "");
  }
  if ((trimmed.match(/\(/g) || []).length > (trimmed.match(/\)/g) || []).length) {
    return trimmed.replace(/\([^)]*$/, "").replace(/[：:、，,·・—\-\s]+$/, "");
  }
  return trimmed;
}

/**
 * Cleanly tighten oversized CJK (ja/ko/zh) meta descriptions at sentence/clause boundaries.
 */
function tightenCjkDesc(raw: string, maxLen: number, lang: Lang): string {
  const s = raw.trim();
  if (s.length <= maxLen) return s;

  const cutArea = s.slice(0, maxLen - 1);
  const delimiters = ["。", "！", "？", ". ", "；", "、", "，", "·", "・", ", ", " "];
  let best = -1;
  for (const d of delimiters) {
    const idx = cutArea.lastIndexOf(d);
    if (idx >= Math.floor(maxLen * 0.55)) {
      const endPos = d === "。" || d === "！" || d === "？" ? idx + 1 : idx;
      if (endPos > best) best = endPos;
    }
  }
  let trimmed = (best > 0 ? s.slice(0, best) : cutArea).replace(/[：:、，,;；·・—\-\s（(]+$/, "");
  if ((trimmed.match(/（/g) || []).length > (trimmed.match(/）/g) || []).length) {
    trimmed = trimmed.replace(/（[^）]*$/, "").replace(/[：:、，,;；·・—\-\s]+$/, "");
  }
  if ((trimmed.match(/\(/g) || []).length > (trimmed.match(/\)/g) || []).length) {
    trimmed = trimmed.replace(/\([^)]*$/, "").replace(/[：:、，,;；·・—\-\s]+$/, "");
  }
  if (!/[。！？.!?]$/.test(trimmed)) {
    trimmed += lang === "ko" ? "." : "。";
  }
  return trimmed;
}

/** Absolute URL for a language + path. path must start with "/" ("/" = home), never ends with a trailing slash. */
export function absUrl(lang: Lang, path: string) {
  const cleanPath = path === "/" || path === "" ? "" : path.replace(/\/+$/, "");
  return `${SITE.url}/${lang}${cleanPath}`;
}

/**
 * Determine whether a (lang, path) page should be indexed by search engines.
 * All 4 languages (en, ja, ko, zh) are indexable so bidirectional hreflang tags
 * and sitemap.xml remain 100% consistent across every route.
 */
export function isPathIndexableForLang(_lang: Lang, _path: string): boolean {
  return true;
}

/**
 * Build canonical + full 5-entry bidirectional hreflang alternates
 * (`en`, `ja`, `ko`, `zh-Hans`, `x-default`) for any `[lang]` route.
 */
export function buildAlternates(lang: Lang, path: string) {
  return {
    canonical: absUrl(lang, path),
    languages: {
      en: absUrl("en", path),
      ja: absUrl("ja", path),
      ko: absUrl("ko", path),
      "zh-Hans": absUrl("zh", path),
      "x-default": absUrl("en", path),
    },
  };
}

/**
 * Build page metadata with canonical URL, 4-language bidirectional hreflang alternates
 * and Open Graph / Twitter tags. Use in every page's generateMetadata().
 */
export function buildMetadata(opts: {
  lang: Lang;
  path: string;
  title: L;
  description: L;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
}): Metadata {
  const { lang, path, title, description, image, type = "website" } = opts;
  const shouldNoindex = opts.noindex ?? !isPathIndexableForLang(lang, path);
  const cleanPath = path === "/" || path === "" ? "/" : path.replace(/\/+$/, "");
  const override = lang === "en" ? SEO_META_EN[cleanPath] : SEO_META_CJK[lang]?.[cleanPath];
  const rawTitle = override?.title ?? tx(title, lang);
  const rawDesc = override?.description ?? tx(description, lang);
  const t = lang === "en" || override?.title ? rawTitle : tightenCjkTitle(rawTitle, lang === "ko" ? 42 : 38);
  const d = lang === "en" || override?.description ? rawDesc : tightenCjkDesc(rawDesc, lang === "ko" ? 115 : 105, lang);
  const resolvedImage = image || DEFAULT_OG_IMAGE;
  return {
    title: t,
    description: d,
    keywords: getKeywordsForPath(path, lang),
    alternates: buildAlternates(lang, path),
    openGraph: {
      type,
      url: absUrl(lang, path),
      title: t,
      description: d,
      siteName: SITE.name,
      locale: OG_LOCALE[lang],
      images: [{ url: resolvedImage, width: 1200, height: 630, alt: t }],
    },
    twitter: { card: "summary_large_image", title: t, description: d, images: [resolvedImage] },
    robots: shouldNoindex ? { index: false, follow: true } : { index: true, follow: true },
  };
}

/** JSON-LD helpers */
export function breadcrumbLd(lang: Lang, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absUrl(lang, it.path),
    })),
  };
}

export function faqLd(lang: Lang, faq: { q: L; a: L }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: tx(f.q, lang),
      acceptedAnswer: { "@type": "Answer", text: tx(f.a, lang) },
    })),
  };
}

export function organizationLd(lang?: Lang) {
  const desc =
    lang === "zh"
      ? "GoChina（GoChinaDesk）是面向国际旅客的中国自由行实操工具与官方政策核验平台，覆盖免签政策、外卡移动支付、漫游 eSIM、高铁与 49 城双语地铁图。"
      : lang === "ja"
        ? "GoChina（GoChinaDesk）は訪中旅行者向けの独立系実用ガイド＆ツール集。ビザ免除・アリペイ決済・中国eSIM・新幹線・49都市地下鉄路線図を公式発表に基づき検証・更新しています。"
        : lang === "ko"
          ? "GoChina(GoChinaDesk)는 중국 자유여행자를 위한 독립 실전 가이드 및 무료 도구 플랫폼입니다. 무비자 정책, 알리페이·위챗페이, 로밍 eSIM, 고속철도, 49개 도시 지하철 노선도를 공식 출처 기반으로 검증합니다."
          : "GoChina (GoChinaDesk) is an independent China travel field guide and toolkit for international visitors, covering verified visa-free policies, Alipay/WeChat Pay foreign card setup, roaming eSIMs, high-speed rail, and 49-city metro maps.";
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    alternateName: ["GoChinaDesk", "GoChina Travel Guide"],
    url: SITE.url,
    logo: {
      "@type": "ImageObject",
      url: `${SITE.url}/icon.svg`,
    },
    description: desc,
    email: SITE.email,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "editorial and corrections",
        email: SITE.email,
        availableLanguage: ["English", "Chinese", "Japanese", "Korean"],
      },
    ],
    sameAs: SITE.socials.map((s) => s.url),
  };
}

export function articleLd(
  lang: Lang,
  opts: { title: string; description: string; path: string; updated: string; published?: string; image?: string }
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    keywords: getKeywordsForPath(opts.path, lang).join(", "),
    inLanguage: lang === "zh" ? "zh-Hans" : lang,
    dateModified: opts.updated,
    datePublished: opts.published ?? opts.updated,
    mainEntityOfPage: absUrl(lang, opts.path),
    image: [opts.image || DEFAULT_OG_IMAGE],
    author: { "@type": "Organization", "@id": `${SITE.url}/#organization`, name: SITE.name, url: SITE.url },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: { "@type": "ImageObject", url: `${SITE.url}/icon.svg` },
    },
  };
}

export function collectionPageLd(
  lang: Lang,
  opts: {
    title: string;
    description: string;
    path: string;
    items: { name: string; path: string }[];
  }
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: opts.title,
    description: opts.description,
    url: absUrl(lang, opts.path),
    inLanguage: lang === "zh" ? "zh-Hans" : lang,
    dateModified: LAST_UPDATED,
    isPartOf: { "@id": `${SITE.url}/#website` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: opts.items.length,
      itemListElement: opts.items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        url: absUrl(lang, it.path),
      })),
    },
  };
}
