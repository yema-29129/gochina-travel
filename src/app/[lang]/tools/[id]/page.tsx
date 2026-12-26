import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { href, isLang, LANGS, t4, tx } from "@/lib/i18n";
import { absUrl, buildMetadata, breadcrumbLd, DEFAULT_OG_IMAGE, faqLd } from "@/lib/seo";
import { LAST_UPDATED, SITE } from "@/lib/site";
import { TOOLS, getTool } from "@/data/tools";
import { TOOL_GEO } from "@/data/tool-geo";
import { getGuide } from "@/data/guides";
import { CITY_METROS } from "@/data/programmatic";
import { UI } from "@/data/ui";
import { PageHeader } from "@/components/PageHeader";
import { IconBox } from "@/components/IconBox";
import { JsonLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";
import { Faq } from "@/components/Faq";
import { JaText } from "@/components/JaText";
import { ToolRenderer } from "@/components/tools/registry";
import { PreFlightGearCard } from "@/components/PreFlightGearCard";
import { EmailChecklistCard } from "@/components/EmailChecklistCard";
import { EmbedWidgetCard } from "@/components/EmbedWidgetCard";

type P = { params: Promise<{ lang: string; id: string }> };

export function generateStaticParams() {
  return LANGS.flatMap((lang) => TOOLS.map((t) => ({ lang, id: t.id })));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, id } = await params;
  const tool = getTool(id);
  if (!tool || !isLang(lang)) return {};
  return buildMetadata({ lang, path: `/tools/${id}`, title: tool.seoTitle, description: tool.desc });
}

export default async function ToolPage({ params }: P) {
  const { lang, id } = await params;
  if (!isLang(lang)) notFound();
  const tool = getTool(id);
  if (!tool) notFound();
  const t = UI[lang];
  const title = tx(tool.title, lang);
  const geo = TOOL_GEO[tool.id];
  const related = tool.related.map(getGuide).filter((g): g is NonNullable<typeof g> => !!g);
  const others = TOOLS.filter((x) => x.id !== tool.id).slice(0, 6);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": ["WebApplication", "SoftwareApplication"],
            name: title,
            description: tx(tool.desc, lang),
            url: absUrl(lang, `/tools/${id}`),
            applicationCategory: "TravelApplication",
            operatingSystem: "Web",
            isAccessibleForFree: true,
            inLanguage: lang === "zh" ? "zh-Hans" : lang,
            dateModified: LAST_UPDATED,
            image: DEFAULT_OG_IMAGE,
            author: { "@type": "Organization", "@id": `${SITE.url}/#organization`, name: SITE.name, url: SITE.url },
            publisher: {
              "@type": "Organization",
              "@id": `${SITE.url}/#organization`,
              name: SITE.name,
              url: SITE.url,
              logo: { "@type": "ImageObject", url: `${SITE.url}/icon.svg` },
            },
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          },
          breadcrumbLd(lang, [
            { name: t.home, path: "/" },
            { name: t.nav.tools, path: "/tools" },
            { name: title, path: `/tools/${id}` },
          ]),
          ...(geo?.faq?.length ? [faqLd(lang, geo.faq)] : []),
        ]}
      />
      <div className="embed-hide">
        <PageHeader lang={lang} title={title} subtitle={tx(tool.desc, lang)} crumbs={[{ path: "/tools", label: t.nav.tools }, { label: title }]}>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {tx(t4("Last verified:", "政策与数据核验：", "最終確認日：", "최종 검증일:"), lang)} {LAST_UPDATED}
            </span>
            {geo?.sourceLabel && geo?.sourceUrl && (
              <a
                href={geo.sourceUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-1 font-medium text-slate-600 underline decoration-slate-300 underline-offset-2 hover:text-red-600"
              >
                {tx(t4("Source:", "官方信源：", "公式出典：", "공식 출처:"), lang)} {tx(geo.sourceLabel, lang)}
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </PageHeader>
      </div>
      <div className="embed-grid-single mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <ToolRenderer id={tool.id} lang={lang} />
          </div>
          {tool.id === "china-metro-maps" && (
            <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <h2 className="mb-3 text-lg font-bold text-slate-900">
                {tx(
                  t4(
                    "Top 8 City Metro Map Guides (2026 Airport Lines & Tap-to-Ride)",
                    "8 大热门城市 2026 地铁专页（机场线·拍外卡·景点直达）",
                    "主要8都市 地下鉄路線図ガイド 2026（空港線・クレカタッチ対応）",
                    "중국 주요 8대 도시 지하철 노선도 가이드 2026 (공항선·해외카드 태그)"
                  ),
                  lang
                )}
              </h2>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {CITY_METROS.map((m) => (
                  <Link
                    key={m.slug}
                    href={href(lang, `/metro/${m.slug}`)}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-red-300 hover:bg-white hover:text-red-600"
                  >
                    <span>
                      {tx(m.cityName, lang)}{" "}
                      <span className="text-xs font-normal text-slate-500">({m.linesCount})</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                  </Link>
                ))}
              </div>
            </section>
          )}
          {tool.id === "powerbank-airport" && (
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50/60 p-4">
              <Link
                href={href(lang, "/updates/china-domestic-flight-ccc-powerbank-rule")}
                className="flex items-center justify-between gap-3 text-sm font-semibold text-red-950 hover:text-red-700"
              >
                <span>
                  {tx(
                    t4(
                      "BREAKING (Dec 2026): Read the CAAC 2027 Power Bank Rule Upgrade (International Outbound Flights, In-Flight Ban & GB 47372-2026)",
                      "重点速报（2026年12月）：查看民航局充电宝新规升级详解（国际始发航班扩围、机上全程禁用与 2027 新国标）",
                      "【2026年12月速報】中国民航局モバイルバッテリー新規定案（国際線拡大・機内全面禁止・2027年新基準）を読む",
                      "[2026년 12월 속보] 중국 민항국 보조배터리 규정 강화안 (국제선 확대·기내 전면 금지·2027 신국가표준) 보기"
                    ),
                    lang
                  )}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            </div>
          )}
          {tool.id === "powerbank-airport" && (
            <div className="embed-hide">
              <PreFlightGearCard lang={lang} variant="full" />
            </div>
          )}
          {(tool.id === "visa-checker" || tool.id === "esim-calculator") && (
            <EmailChecklistCard lang={lang} source={`tool-${tool.id}`} />
          )}
          {(tool.id === "visa-checker" || tool.id === "powerbank-airport" || tool.id === "tax-refund-calculator") && (
            <EmbedWidgetCard lang={lang} toolId={tool.id} toolTitle={title} />
          )}
          {geo && (
            <section className="embed-hide mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900">
                  {tx(
                    t4(
                      "Key Facts & 2026 Quick Summary",
                      "核心事实与 2026 规则速览",
                      "重要ポイント＆2026年最新ルール要約",
                      "핵심 사실 & 2026 최신 규정 요약"
                    ),
                    lang
                  )}
                </h2>
                <span className="text-xs font-medium text-slate-500">
                  {tx(t4("Verified", "核验日期", "確認日", "검증일"), lang)} {LAST_UPDATED}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                <JaText text={tx(geo.answerSummary, lang)} lang={lang} />
              </p>
              {geo.faq.length > 0 && (
                <div className="mt-5">
                  <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">{t.faq}</h3>
                  <Faq items={geo.faq} lang={lang} defaultOpenIndex={null} />
                </div>
              )}
            </section>
          )}
          <AdSlot lang={lang} slot="inArticle" />
        </div>
        <aside className="space-y-4 lg:sticky lg:top-32 lg:self-start">
          <EmailChecklistCard lang={lang} source={`sidebar-tool-${tool.id}`} variant="compact" />
          {related.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <h2 className="mb-2 px-1 text-sm font-semibold uppercase text-slate-500">{t.related}</h2>
              <ul className="space-y-1">
                {related.map((g) => (
                  <li key={g.slug}>
                    <Link href={href(lang, `/guides/${g.slug}`)} className="flex items-center gap-3 rounded-lg p-2 text-sm text-slate-700 hover:bg-slate-50">
                      <IconBox name={g.icon} size="sm" />
                      <JaText text={tx(g.title, lang)} lang={lang} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <h2 className="mb-2 px-1 text-sm font-semibold uppercase text-slate-500">{t.allTools}</h2>
            <ul className="space-y-1">
              {others.map((x) => (
                <li key={x.id}>
                  <Link href={href(lang, `/tools/${x.id}`)} className="flex items-center gap-3 rounded-lg p-2 text-sm text-slate-700 hover:bg-slate-50">
                    <IconBox name={x.icon} size="sm" />
                    <JaText text={tx(x.title, lang)} lang={lang} />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={href(lang, "/tools")} className="mt-2 flex items-center gap-1 px-2 text-sm font-semibold text-red-600">
              {t.viewAll} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <AdSlot lang={lang} slot="sidebar" />
        </aside>
      </div>
    </>
  );
}
