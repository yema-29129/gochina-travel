import type { Metadata } from "next";
import { LANGS, Lang, L, OG_LOCALE, tx } from "./i18n";
import { SITE } from "./site";
import { getKeywordsForPath } from "./keywords";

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
  const t = tx(title, lang);
  const d = tx(description, lang);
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
      images: image ? [{ url: image }] : undefined,
    },
    twitter: { card: image ? "summary_large_image" : "summary", title: t, description: d, images: image ? [image] : undefined },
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

export function articleLd(lang: Lang, opts: { title: string; description: string; path: string; updated: string; image?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    keywords: getKeywordsForPath(opts.path, lang).join(", "),
    inLanguage: lang === "zh" ? "zh-Hans" : lang,
    dateModified: opts.updated,
    datePublished: opts.updated,
    mainEntityOfPage: absUrl(lang, opts.path),
    image: opts.image ? [opts.image] : undefined,
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
  };
}
