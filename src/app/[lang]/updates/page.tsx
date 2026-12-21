import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Newspaper } from "lucide-react";
import { isLang, LANGS, t4, tx, type Lang } from "@/lib/i18n";
import { buildMetadata, breadcrumbLd, collectionPageLd } from "@/lib/seo";
import { POLICY_UPDATES_SORTED } from "@/data/updates";
import { UI } from "@/data/ui";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { PreTripJourneyBar } from "@/components/PreTripJourneyBar";
import { UpdatesFeedClient, type SerializedUpdate } from "@/components/UpdatesFeedClient";

type P = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

const META_TITLE = t4(
  "China Travel Policy & Visa Updates (2026–2028) — Latest Rules & Changes",
  "中国旅游政策与签证最新动态（2026–2028）— 免签延期、过境、退税与民航新规",
  "中国旅行ポリシー・ビザ最新ニュース（2026–2028）— ビザ免除延長・入国・免税・国内線ルール",
  "중국 여행 정책 및 비자 최신 업데이트 (2026–2028) — 무비자 연장·경유·택스리펀·항공 규정"
);

const META_DESC = t4(
  "Verified 2026–2028 China travel policy updates: 49-country 30-day unilateral visa-free extended to Dec 31, 2028 (incl. UK & Canada), 240-hour transit across 65 ports, NIA 12367 online arrival card, ¥200 tax refund, CCC power bank rule, and 2027 Canton Fair.",
  "2026–2028 外国人来华政策权威追踪：49 国 30 天单方面免签延至 2028 年底（含英/加）、240 小时过境 65 口岸、NIA 12367 网上入境卡、200 元无纸化退税、国内航班 CCC 充电宝新规与 2027 广交会指南。",
  "2026〜2028年の中国渡航ルール最新速報：49カ国30日ビザ免除の2028年末延長（英・加含む）、240時間トランジット65口岸、NIA 12367オンライン入国カード、200元免税、国内線CCCモバイルバッテリー規定、2027年広州交易会。",
  "2026~2028 중국 여행 핵심 정책 브리핑: 49개국 30일 단방 무비자 2028년 말까지 연장(영국·캐나다 포함), 65개 항구 240시간 경유 무비자, NIA 12367 온라인 입국카드, 200위안 택스리펀, 국내선 CCC 보조배터리 규정 및 2027 캔톤페어."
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
const VERIFIED_BADGE = t4(
  "Fact-checked against MFA, NIA, CAAC & State Taxation Administration",
  "依据外交部、国家移民管理局、民航局及税务总局官方口径核验",
  "中国外交部・国家移民管理局（NIA）・民航局・税務総局の公式発表に基づき確認",
  "중국 외교부·국가이민관리국(NIA)·민항국·세무총국 공식 발표 기준 검증"
);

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

  const ld = [
    breadcrumbLd(lang, [
      { name: t.home, path: "/" },
      { name: tx(CRUMB_LABEL, lang), path: "/updates" },
    ]),
    collectionPageLd(lang, {
      title: tx(HEADER_TITLE, lang),
      description: tx(HEADER_SUBTITLE, lang),
      path: "/updates",
      items: POLICY_UPDATES_SORTED.map((u) => ({ name: tx(u.title, lang), path: `/updates/${u.slug}` })),
    }),
  ];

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

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <PreTripJourneyBar currentStep="visa" lang={lang} />

        <UpdatesFeedClient
          lang={lang}
          items={POLICY_UPDATES_SORTED.map(
            (item): SerializedUpdate => ({
              slug: item.slug,
              date: item.date,
              dateLabel: formatDate(item.date, lang),
              featured: Boolean(item.featured),
              tag: tx(item.tag, lang),
              tagTone: item.tagTone,
              title: tx(item.title, lang),
              summary: tx(item.summary, lang),
              impact: tx(item.impactSummary, lang),
              sourceName: tx(item.sourceName, lang),
              sourceUrl: item.sourceUrl,
            })
          )}
        />
      </main>
    </>
  );
}
