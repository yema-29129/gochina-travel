import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLang, LANGS, t4, tx } from "@/lib/i18n";
import { buildMetadata, breadcrumbLd } from "@/lib/seo";
import { UI } from "@/data/ui";
import { PageHeader } from "@/components/PageHeader";
import { PlannerClient } from "@/components/PlannerClient";
import { JsonLd } from "@/components/JsonLd";

type P = { params: Promise<{ lang: string }> };

const title = t4(
  "China Itinerary Planner (2026): 5, 8, 12 & 14-Day Beijing, Shanghai & Xi'an Routes",
  "中国行程规划器（5 / 8 / 12 / 14 天北京、上海、西安、成都高铁路线）",
  "中国旅行プランナー（5・8・12・14日間モデルコース）",
  "중국 여행 플래너 (5·8·12·14일 추천 일정)"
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
      <JsonLd data={breadcrumbLd(lang, [{ name: t.home, path: "/" }, { name: t.nav.planner, path: "/planner" }])} />
      <PageHeader lang={lang} title={tx(title, lang)} subtitle={tx(description, lang)} crumbs={[{ label: t.nav.planner }]} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <PlannerClient lang={lang} />
      </div>
    </>
  );
}
