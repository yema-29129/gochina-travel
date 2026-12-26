import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLang, LANGS, t4, tx } from "@/lib/i18n";
import { absUrl, buildMetadata, breadcrumbLd, DEFAULT_OG_IMAGE, faqLd } from "@/lib/seo";
import { LAST_UPDATED, SITE } from "@/lib/site";
import { UI } from "@/data/ui";
import { PageHeader } from "@/components/PageHeader";
import { PlannerClient } from "@/components/PlannerClient";
import { JsonLd } from "@/components/JsonLd";

type P = { params: Promise<{ lang: string }> };

const title = t4(
  "China Itinerary Planner (2026): 3, 4, 5, 8, 12 & 14-Day Routes",
  "中国行程规划器（3 / 4 / 5 / 8 / 12 / 14 天精选路线）",
  "中国旅行プランナー（2泊3日・3泊4日〜14日間モデルコース）",
  "중국 여행 플래너 (2박 3일 · 3박 4일 · 5~14일 추천 일정)"
);
const description = t4(
  "Build a realistic China itinerary (5 to 14 days) across Beijing, Shanghai, Xi'an, Chengdu & Chongqing with high-speed train times you can copy or print.",
  "选择行程天数和旅行偏好（经典历史、美食烟火、自然山水、现代赛博），生成可直接复制或打印的中国高铁行程单。",
  "日数と旅のスタイル（王道・歴史、グルメ、絶景・自然、近未来都市）を選ぶだけで、高速鉄道で無理なく回れる中国モデルコースを作成。コピーや印刷も簡単です。",
  "여행 기간과 스타일(핵심 명소·미식·자연 풍경·미래 도시)만 고르면 고속철로 무리 없이 이동하는 실전 중국 일정이 완성됩니다. 복사하거나 인쇄해 바로 쓰세요."
);

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata({ lang, path: "/planner", title, description });
}

const plannerFaqs = [
  {
    q: t4(
      "Which China attractions must be booked in advance vs. bought on the day?",
      "中国哪些景点必须提前抢票，哪些可以现场买？",
      "中国で事前予約必須の観光地と、当日購入できる公園の違いは？",
      "중국에서 반드시 사전 예매해야 하는 곳과 현장 구매가 가능한 곳은?"
    ),
    a: t4(
      "Book the Forbidden City (7 days ahead), Tiananmen Square (at least 1 day ahead), Terracotta Army, and popular high-speed rail routes early. Most city parks (Temple of Heaven, Summer Palace, Yu Garden) and standard sights can be bought same-day or 1–2 days ahead to stay flexible for weather.",
      "故宫（提前 7 天）、天安门广场（至少提前 1 天）、兵马俑及热门高铁班次必须提前锁定；绝大多数城市公园（天坛、颐和园、豫园等）与常规景点现场或前 1–2 天买即可，避免天气变化退改亏钱。",
      "故宮博物院（7日前）、天安門広場（1日前まで）、兵馬俑、人気新幹線は事前予約必須です。天壇公園や頤和園など多くの公園は当日または1〜2日前購入で十分です。",
      "자금성(7일 전), 천안문 광장(최소 1일 전), 병마용, 인기 고속철도는 사전 예매가 필수입니다. 천단공원·이화원·예원 등 대부분 공원은 당일이나 1~2일 전 구매로 충분합니다."
    ),
  },
  {
    q: t4(
      "Do foreign tourists aged 60+ get free admission to Chinese parks like Temple of Heaven?",
      "60 岁以上外国游客逛北京天坛等公园免费吗？",
      "中国で60歳以上の外国人旅行者は天壇公園などの公園が無料になりますか？",
      "만 60세 이상 외국인 관광객도 중국 천단공원 등 주요 공원이 무료인가요?"
    ),
    a: t4(
      "Yes! Bringing a physical passport grants free admission to Temple of Heaven and many famous Chinese municipal parks and scenic areas for seniors aged 60+—including foreign passport holders.",
      "免费！只要携带实体护照原件，60 岁以上外宾在天坛等众多中国知名市政公园与景区均可享受免大门票福利。",
      "はい。パスポート原本を提示すれば、天壇公園をはじめ多くの中国有名公園で外国人でも60歳以上は入園無料になります。",
      "네! 여권 원본을 지참하면 베이징 천단공원을 비롯한 다수의 중국 유명 공원에서 만 60세 이상 외국인도 무료로 입장할 수 있습니다."
    ),
  },
];

export default async function PlannerPage({ params }: P) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = UI[lang];

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": ["WebApplication", "SoftwareApplication"],
            name: tx(title, lang),
            description: tx(description, lang),
            url: absUrl(lang, "/planner"),
            applicationCategory: "TravelApplication",
            operatingSystem: "Web",
            isAccessibleForFree: true,
            inLanguage: lang === "zh" ? "zh-Hans" : lang,
            dateModified: LAST_UPDATED,
            image: DEFAULT_OG_IMAGE,
            author: { "@type": "Organization", "@id": `${SITE.url}/#organization`, name: SITE.name, url: SITE.url },
            publisher: { "@type": "Organization", "@id": `${SITE.url}/#organization`, name: SITE.name, url: SITE.url },
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          },
          breadcrumbLd(lang, [{ name: t.home, path: "/" }, { name: t.nav.planner, path: "/planner" }]),
          faqLd(lang, plannerFaqs),
        ]}
      />
      <PageHeader lang={lang} title={tx(title, lang)} subtitle={tx(description, lang)} crumbs={[{ label: t.nav.planner }]} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
          <span className="font-bold text-slate-900">
            {tx(t4("Quick Answer (2026):", "核心速览（2026）：", "要点まとめ（2026）：", "핵심 요약 (2026):"), lang)}
          </span>{" "}
          {tx(
            t4(
              "Build 3–14 day China routes with real high-speed train times. Book only Forbidden City (7d ahead), Tiananmen Square (≥1d ahead), Terracotta Army & peak trains early; buy most parks same-day. Seniors 60+ enter many parks (including Temple of Heaven) free with a physical passport.",
              "一键规划 3–14 天中国高铁串联路线：仅故宫、天安门广场、兵马俑与热门高铁需提前抢票，大多数城市公园现场买即可；60 岁以上外宾带护照原件游天坛等公园免门票。",
              "3〜14日間の中国高速鉄道ルートを作成。故宮・天安門広場・兵馬俑のみ事前予約必須で、多くの公園は当日購入OK。60歳以上はパスポート原本提示で天壇公園など多数の公園が無料です。",
              "3~14일 중국 고속철도 일정을 한눈에 계획하세요. 자금성·천안문·병마용·인기 열차만 사전 예매하고 대부분 공원은 당일 구매로 충분합니다. 만 60세 이상은 여권 원본 지참 시 천단공원 등 다수 공원이 무료입니다."
            ),
            lang
          )}{" "}
          <span className="ml-1 inline-block font-medium text-slate-500">
            ({tx(t4("Last verified:", "核验日期：", "最終確認日：", "최종 검증일:"), lang)} {LAST_UPDATED})
          </span>
        </div>
        <PlannerClient lang={lang} />
      </div>
    </>
  );
}
