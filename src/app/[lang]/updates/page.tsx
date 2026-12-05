import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Newspaper, Sparkles } from "lucide-react";
import { href, isLang, LANGS, t4, tx, type Lang } from "@/lib/i18n";
import { buildMetadata, breadcrumbLd } from "@/lib/seo";
import { POLICY_UPDATES_SORTED, type PolicyUpdate } from "@/data/updates";
import { UI } from "@/data/ui";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { PreTripJourneyBar } from "@/components/PreTripJourneyBar";

type P = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

const META_TITLE = t4(
  "China Travel Policy & Visa Updates (2026–2027) — Latest Rules & Changes",
  "中国旅游政策与签证最新动态（2026–2027）— 免签、过境、退税与民航新规",
  "中国旅行ポリシー・ビザ最新ニュース（2026–2027）— ビザ免除・入国・免税・国内線ルール",
  "중국 여행 정책 및 비자 최신 업데이트 (2026–2027) — 무비자·경유·택스리펀·항공 규정"
);

const META_DESC = t4(
  "Verified 2026–2027 China travel policy updates: 50-country 30-day visa-free entry, 240-hour transit across 65 ports, NIA 12367 online arrival card, ¥200 tax refund, CCC power bank rule, and 2027 Canton Fair.",
  "2026–2027 外国人来华政策权威追踪：50 国 30 天免签、240 小时过境 65 口岸、NIA 12367 网上入境卡、200 元无纸化退税、国内航班 CCC 充电宝新规与 2027 广交会指南。",
  "2026〜2027年の中国渡航ルール最新速報：50カ国30日ビザ免除、240時間トランジット65口岸、NIA 12367オンライン入国カード、200元免税、国内線CCCモバイルバッテリー規定、2027年広州交易会。",
  "2026~2027 중국 여행 핵심 정책 브리핑: 50개국 30일 무비자, 65개 항구 240시간 경유 무비자, NIA 12367 온라인 입국카드, 200위안 택스리펀, 국내선 CCC 보조배터리 규정 및 2027 캔톤페어."
);

const HEADER_TITLE = t4(
  "China Travel Policy & Visa Updates",
  "中国旅游政策与签证最新动态",
  "中国旅行ポリシー・ビザ最新アップデート",
  "중국 여행 정책 & 비자 최신 업데이트"
);

const HEADER_SUBTITLE = t4(
  "Verified briefings on visa-free entry, 240-hour transit ports, immigration cards, tax refunds, aviation rules, and major trade events for 2026–2027 travelers.",
  "持续追踪 2026–2027 外国人来华免签、240 小时过境口岸、网上入境卡、离境退税、民航安检及大型展会政策变化，每条附实操步骤与免费自查工具。",
  "ビザ免除・240時間トランジット口岸・オンライン入国カード・免税制度・国内線保安規定・大型展示会の最新変更を、実用チェックツール付きでわかりやすく解説。",
  "2026~2027년 중국 방문객을 위한 무비자, 240시간 경유 항구, 온라인 입국카드, 택스리펀, 항공 보안 및 대형 전시회 정책 변경사항을 핵심 행동 가이드와 함께 정리합니다."
);

const CRUMB_LABEL = t4("Policy Updates", "政策动态", "最新アップデート", "정책 업데이트");
const IMPACT_LABEL = t4("Traveler impact", "出行影响", "旅行者への影響", "여행객 영향");
const READ_BRIEFING = t4("Read full briefing", "查看完整政策解读", "詳細を見る", "자세히 보기");
const VERIFIED_BADGE = t4(
  "Fact-checked against NIA, CAAC & State Taxation Administration",
  "依据国家移民管理局、民航局及税务总局官方口径核验",
  "中国国家移民管理局（NIA）・民航局・税務総局の公式発表に基づき確認",
  "중국 국가이민관리국(NIA)·민항국·세무총국 공식 발표 기준 검증"
);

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

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata({
    lang,
    path: "/updates",
    title: META_TITLE,
    description: META_DESC,
  });
}

export default async function UpdatesIndexPage({ params }: P) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = UI[lang];

  const ld = breadcrumbLd(lang, [
    { name: t.home, path: "/" },
    { name: tx(CRUMB_LABEL, lang), path: "/updates" },
  ]);

  return (
    <>
      <JsonLd data={ld} />
      <PageHeader
        lang={lang}
        title={tx(HEADER_TITLE, lang)}
        subtitle={tx(HEADER_SUBTITLE, lang)}
        crumbs={[{ label: tx(CRUMB_LABEL, lang) }]}
      >
        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-600">
          <Newspaper className="h-3.5 w-3.5 text-red-600" />
          <span>{tx(VERIFIED_BADGE, lang)}</span>
        </div>
      </PageHeader>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <PreTripJourneyBar currentStep="visa" lang={lang} />

        <div className="grid gap-6 md:grid-cols-2">
          {POLICY_UPDATES_SORTED.map((item) => (
            <article
              key={item.slug}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-red-300 hover:shadow-md"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${TAG_STYLES[item.tagTone]}`}
                  >
                    {tx(item.tag, lang)}
                  </span>
                  <time
                    dateTime={item.date}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500"
                  >
                    <CalendarDays className="h-3.5 w-3.5 text-slate-400" />
                    {formatDate(item.date, lang)}
                  </time>
                </div>

                <h2 className="mt-3 text-xl font-bold leading-snug text-slate-900 transition group-hover:text-red-600">
                  <Link href={href(lang, `/updates/${item.slug}`)}>{tx(item.title, lang)}</Link>
                </h2>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{tx(item.summary, lang)}</p>

                <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <Sparkles className="h-3.5 w-3.5 text-red-500" />
                    <span>{tx(IMPACT_LABEL, lang)}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-800">{tx(item.impactSummary, lang)}</p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <Link
                  href={href(lang, `/updates/${item.slug}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 transition group-hover:gap-2"
                >
                  <span>{tx(READ_BRIEFING, lang)}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
