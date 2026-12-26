import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, CalendarDays, CheckCircle2, Compass, Sparkles, Users, Wrench } from "lucide-react";
import { href, isLang, LANGS, t4, tx, type Lang } from "@/lib/i18n";
import { absUrl, buildMetadata, breadcrumbLd, DEFAULT_OG_IMAGE, faqLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { POLICY_UPDATES, POLICY_UPDATES_SORTED, getPolicyUpdate, type PolicyUpdate } from "@/data/updates";
import { getTool } from "@/data/tools";
import { getGuide } from "@/data/guides";
import { UI } from "@/data/ui";
import { PageHeader } from "@/components/PageHeader";
import { Faq } from "@/components/Faq";
import { IconBox } from "@/components/IconBox";
import { JsonLd } from "@/components/JsonLd";
import { PreTripJourneyBar } from "@/components/PreTripJourneyBar";
import { LeadInquiryForm } from "@/components/LeadInquiryForm";

type P = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return LANGS.flatMap((lang) => POLICY_UPDATES.map((u) => ({ lang, slug: u.slug })));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, slug } = await params;
  const update = getPolicyUpdate(slug);
  if (!update || !isLang(lang)) return {};
  return buildMetadata({
    lang,
    path: `/updates/${slug}`,
    title: update.seoTitle,
    description: update.summary,
    type: "article",
  });
}

const CRUMB_UPDATES = t4("Policy Updates", "政策动态", "最新アップデート", "정책 업데이트");
const PUBLISHED_LABEL = t4("Published", "发布日期", "公開日", "게시일");
const IMPACT_LABEL = t4("Bottom Line for Travelers", "旅客核心影响速览", "旅行者への要点", "여행객 핵심 요약");
const WHAT_CHANGED_TITLE = t4("What Changed", "核心政策变化", "変更点・最新ルール", "핵심 변경사항");
const WHO_AFFECTED_TITLE = t4(
  "Who Is Affected & Action Steps",
  "适用人群与行前操作步骤",
  "対象となる旅行者と今すぐやるべきこと",
  "적용 대상 및 출국 전 행동 가이드"
);
const ACTION_CARDS_TITLE = t4(
  "Recommended Tools & Deep-Dive Guides",
  "本条政策配套工具与完整攻略",
  "関連ツール＆詳細ガイド",
  "관련 무료 도구 및 상세 가이드"
);
const MORE_UPDATES_TITLE = t4("More Policy Updates", "更多来华政策动态", "その他の最新ポリシー情報", "더 많은 중국 여행 정책 소식");
const VIEW_ALL_UPDATES = t4("All updates", "查看全部动态", "一覧を見る", "전체 보기");
const TOOL_BADGE = t4("Interactive Tool", "交互工具", "無料ツール", "무료 도구");
const GUIDE_BADGE = t4("Complete Guide", "完整攻略", "完全ガイド", "완벽 가이드");

const TAG_STYLES: Record<PolicyUpdate["tagTone"], string> = {
  red: "border-red-200 bg-red-50 text-red-700",
  blue: "border-blue-200 bg-blue-50 text-blue-700",
  emerald: "border-emerald-200 bg-emerald-50 text-emerald-700",
  amber: "border-amber-200 bg-amber-50 text-amber-800",
  violet: "border-violet-200 bg-violet-50 text-violet-700",
  sky: "border-sky-200 bg-sky-50 text-sky-700",
};

function formatDate(date: string, lang: Lang): string {
  const [y, m, d] = date.split("-").map(Number);
  if (lang === "zh" || lang === "ja") return `${y}年${m}月${d}日`;
  if (lang === "ko") return `${y}년 ${m}월 ${d}일`;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[(m || 1) - 1]} ${d}, ${y}`;
}

export default async function PolicyUpdateDetailPage({ params }: P) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const update = getPolicyUpdate(slug);
  if (!update) notFound();

  const t = UI[lang];
  const headline = tx(update.title, lang);
  const description = tx(update.summary, lang);
  const pageUrl = absUrl(lang, `/updates/${update.slug}`);

  const newsArticleLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline,
    description,
    datePublished: update.date,
    dateModified: update.date,
    inLanguage: lang === "zh" ? "zh-Hans" : lang,
    image: [DEFAULT_OG_IMAGE],
    author: { "@type": "Organization", "@id": `${SITE.url}/#organization`, name: SITE.name, url: SITE.url },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: { "@type": "ImageObject", url: `${SITE.url}/icon.svg` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
  };

  const breadcrumbs = breadcrumbLd(lang, [
    { name: t.home, path: "/" },
    { name: tx(CRUMB_UPDATES, lang), path: "/updates" },
    { name: headline, path: `/updates/${update.slug}` },
  ]);

  const jsonLdBlocks: object[] = [newsArticleLd, breadcrumbs];
  if (update.faq.length > 0) {
    jsonLdBlocks.push(faqLd(lang, update.faq));
  }

  const tools = update.toolIds
    .map((id) => getTool(id))
    .filter((item): item is NonNullable<typeof item> => !!item);

  const guides = update.guideSlugs
    .map((gSlug) => getGuide(gSlug))
    .filter((item): item is NonNullable<typeof item> => !!item);

  const moreUpdates = POLICY_UPDATES_SORTED.filter((u) => u.slug !== update.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={jsonLdBlocks} />
      <PageHeader
        lang={lang}
        title={headline}
        subtitle={description}
        crumbs={[
          { path: "/updates", label: tx(CRUMB_UPDATES, lang) },
          { label: tx(update.tag, lang) },
        ]}
      >
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${TAG_STYLES[update.tagTone]}`}
          >
            {tx(update.tag, lang)}
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-600">
            <CalendarDays className="h-4 w-4 text-slate-400" />
            <span>
              {tx(PUBLISHED_LABEL, lang)}: <time dateTime={update.date}>{formatDate(update.date, lang)}</time>
            </span>
          </span>
        </div>
      </PageHeader>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <PreTripJourneyBar currentStep={update.journeyStep} lang={lang} />

        {/* Key Impact Highlight */}
        <section className="mb-8 rounded-2xl border border-red-200/80 bg-gradient-to-r from-red-50/70 to-amber-50/50 p-5 sm:p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-700">
            <Sparkles className="h-4 w-4" />
            <span>{tx(IMPACT_LABEL, lang)}</span>
          </div>
          <p className="mt-2 text-base font-semibold leading-relaxed text-slate-900 sm:text-lg">
            {tx(update.impactSummary, lang)}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-red-200/60 pt-3 text-xs text-slate-600">
            <span className="font-semibold text-slate-700">
              {tx(t4("Official Source:", "官方原文来源：", "公式発表ソース：", "공식 발표 출처:"), lang)}
            </span>
            {update.sourceUrl ? (
              <a
                href={update.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-red-700 underline underline-offset-2 hover:text-red-800"
              >
                <span>{tx(update.sourceName, lang)}</span>
                <span>↗</span>
              </a>
            ) : (
              <span className="font-semibold text-slate-800">{tx(update.sourceName, lang)}</span>
            )}
          </div>
        </section>

        {/* What Changed */}
        <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">{tx(WHAT_CHANGED_TITLE, lang)}</h2>
          <ul className="mt-5 space-y-4">
            {update.whatChanged.map((point, idx) => (
              <li key={idx} className="flex items-start gap-3 text-base leading-relaxed text-slate-700">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-red-600" />
                <span>{tx(point, lang)}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Who Is Affected & Action Steps */}
        <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">{tx(WHO_AFFECTED_TITLE, lang)}</h2>
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
            <Users className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" />
            <p>{tx(update.whoAffected, lang)}</p>
          </div>
          <ol className="mt-6 space-y-4">
            {update.actionSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <p className="pt-0.5 text-base leading-relaxed text-slate-700">{tx(step, lang)}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Direct Clickable Tool + Guide + Extra Action Cards */}
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-bold tracking-tight text-slate-900">{tx(ACTION_CARDS_TITLE, lang)}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {tools.map((tool) => (
              <Link
                key={tool.id}
                href={href(lang, `/tools/${tool.id}`)}
                className="group flex items-start gap-4 rounded-xl border border-red-200 bg-red-50/40 p-5 transition hover:border-red-400 hover:bg-red-50"
              >
                <IconBox name={tool.icon} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-red-700">
                    <Wrench className="h-3.5 w-3.5" />
                    <span>{tx(TOOL_BADGE, lang)}</span>
                  </div>
                  <h3 className="mt-1 font-bold text-slate-900 group-hover:text-red-700">{tx(tool.title, lang)}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-600">{tx(tool.desc, lang)}</p>
                  <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-red-600">
                    {t.openTool}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}

            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={href(lang, `/guides/${guide.slug}`)}
                className="group flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-red-300 hover:shadow-xs"
              >
                <IconBox name={guide.icon} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>{tx(GUIDE_BADGE, lang)}</span>
                  </div>
                  <h3 className="mt-1 font-bold text-slate-900 group-hover:text-red-600">{tx(guide.title, lang)}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-600">{tx(guide.summary, lang)}</p>
                  <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-red-600">
                    {t.readGuide}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}

            {(update.extraLinks ?? []).map((extra) => (
              <Link
                key={extra.path}
                href={href(lang, extra.path)}
                className="group flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-red-300 hover:shadow-xs"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <Compass className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-violet-700">{tx(extra.badge, lang)}</div>
                  <h3 className="mt-1 font-bold text-slate-900 group-hover:text-red-600">{tx(extra.title, lang)}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-600">{tx(extra.desc, lang)}</p>
                  <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-red-600">
                    {t.readGuide}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        {update.faq.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-4 text-xl font-bold tracking-tight text-slate-900">{t.faq}</h2>
            <Faq items={update.faq} lang={lang} />
          </section>
        )}

        {update.slug.includes("canton-fair") && (
          <div className="mb-12">
            <LeadInquiryForm lang={lang} variant="canton-fair" />
          </div>
        )}

        {/* More Policy Updates */}
        <section className="border-t border-slate-200 pt-8">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="text-xl font-bold tracking-tight text-slate-900">{tx(MORE_UPDATES_TITLE, lang)}</h2>
            <Link
              href={href(lang, "/updates")}
              className="inline-flex items-center gap-1 text-sm font-semibold text-red-600 hover:underline"
            >
              {tx(VIEW_ALL_UPDATES, lang)}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {moreUpdates.map((item) => (
              <Link
                key={item.slug}
                href={href(lang, `/updates/${item.slug}`)}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:border-red-300 hover:shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold ${TAG_STYLES[item.tagTone]}`}
                    >
                      {tx(item.tag, lang)}
                    </span>
                    <time dateTime={item.date} className="text-[11px] text-slate-500">
                      {formatDate(item.date, lang)}
                    </time>
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold leading-snug text-slate-900 group-hover:text-red-600">
                    {tx(item.title, lang)}
                  </h3>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-red-600">
                  {t.readGuide}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
