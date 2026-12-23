import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLang, LANGS, t4, tx } from "@/lib/i18n";
import { absUrl, buildMetadata, breadcrumbLd, DEFAULT_OG_IMAGE } from "@/lib/seo";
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
        ]}
      />
      <PageHeader lang={lang} title={tx(title, lang)} subtitle={tx(description, lang)} crumbs={[{ label: t.nav.planner }]} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <PlannerClient lang={lang} />
      </div>
    </>
  );
}
