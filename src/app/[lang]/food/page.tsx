import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { href, isLang, LANGS, t4, tx } from "@/lib/i18n";
import { buildMetadata, breadcrumbLd, collectionPageLd, faqLd } from "@/lib/seo";
import { MUST_EAT_FAQ, FOOD_SURVIVAL_RULES, PROVINCE_FOOD_META } from "@/data/must-eat";
import { GUIDES } from "@/data/guides";
import { getTool } from "@/data/tools";
import { UI } from "@/data/ui";
import { MustEatHubClient } from "@/components/MustEatHubClient";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { IconBox } from "@/components/IconBox";
import { GuideCard } from "@/components/GuideCard";
import { AdSlot } from "@/components/AdSlot";
import { Faq } from "@/components/Faq";

type P = { params: Promise<{ lang: string }> };

const title = t4(
  "China Regional Must-Eat Guide: 25 Provinces & 119 Classics",
  "中国 25 省必吃美食图鉴：119 道地方经典",
  "中国25地域・必食郷土料理119品ガイド",
  "중국 25개 지역 대표 미식 119가지 가이드"
);

const description = t4(
  "Explore 119 authentic regional dishes across 25 provinces. Filter by course and diet, save a tasting list, and show a Mandarin order card. Check in-store menus for current prices.",
  "按省份探索中国 25 省市区的 119 道地道地方菜，筛选菜类与忌口、收藏打卡并展示全屏中文点菜卡；价格请以店内明码标价为准。",
  "中国25地域の郷土料理119品を地域・食事制限で探し、保存して中国語の注文カードを表示。価格は店頭メニューで確認してください。",
  "중국 25개 지역의 대표 음식 119가지를 지역·식단별로 찾고 기록하며 중국어 주문 카드를 보여주세요. 가격은 매장 메뉴에서 확인하세요."
);

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata({ lang, path: "/food", title, description });
}

export default async function FoodPage({ params }: P) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const tools = ["allergy-card", "chinese-dish-decoder"] as const;
  const guides = GUIDES.filter((g) => g.category === "food");

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(lang, [
            { name: UI[lang].home, path: "/" },
            { name: tx(title, lang), path: "/food" },
          ]),
          collectionPageLd(lang, {
            title: tx(title, lang),
            description: tx(description, lang),
            path: "/food",
            items: [
              ...tools.map((id) => ({
                name: tx(getTool(id)!.title, lang),
                path: `/tools/${id}`,
              })),
              ...guides.map((g) => ({
                name: tx(g.title, lang),
                path: `/guides/${g.slug}`,
              })),
              ...PROVINCE_FOOD_META.map((province) => ({
                name: `${tx(province.name, lang)} · ${tx(province.cuisineSchool, lang)}`,
                path: `/food?province=${province.id}`,
              })),
            ],
          }),
          faqLd(lang, MUST_EAT_FAQ),
        ]}
      />

      <PageHeader
        lang={lang}
        title={tx(title, lang)}
        subtitle={tx(description, lang)}
        crumbs={[{ label: UI[lang].nav.food }]}
      />

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6">
        <MustEatHubClient lang={lang} />

        <section>
          <h2 className="text-2xl font-extrabold text-slate-900">
            {tx(
              t4(
                "3 insider rules for eating well in China",
                "在中国吃得好的 3 条内行法则",
                "中国でおいしく食べる3つのコツ",
                "중국에서 잘 먹는 3가지 팁"
              ),
              lang
            )}
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {FOOD_SURVIVAL_RULES.map((r, i) => (
              <article key={i} className="rounded-2xl border border-slate-200 bg-white p-5">
                <span className="text-sm font-extrabold text-red-600">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-bold text-slate-900">{tx(r.title, lang)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{tx(r.body, lang)}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-extrabold text-slate-900">
            {tx(
              t4(
                "Interactive dining rescue tools",
                "点餐与忌口急救工具",
                "食事の困りごと解決ツール",
                "식당에서 바로 쓰는 도구"
              ),
              lang
            )}
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {tools.map((id) => {
              const tool = getTool(id)!;
              return (
                <Link
                  key={id}
                  href={href(lang, `/tools/${id}`)}
                  className="flex items-center gap-4 rounded-xl border-2 border-red-100 bg-white p-5 transition hover:border-red-300 hover:shadow-md"
                >
                  <IconBox name={tool.icon} size="lg" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-slate-900">{tx(tool.title, lang)}</h3>
                    <p className="mt-1 text-sm text-slate-600">{tx(tool.desc, lang)}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-red-500" />
                </Link>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-extrabold text-slate-900">
            {tx(
              t4(
                "In-depth food, drinks & tax-free shopping guides",
                "美食、饮品与退税购物深度攻略",
                "グルメ・飲み物・免税ショッピングガイド",
                "음식·음료·면세 쇼핑 상세 가이드"
              ),
              lang
            )}
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <GuideCard key={g.slug} g={g} lang={lang} />
            ))}
          </div>
        </section>

        <AdSlot lang={lang} />

        <section>
          <h2 className="mb-4 text-2xl font-extrabold text-slate-900">
            {tx(
              t4(
                "China food FAQs",
                "中国美食常见问题",
                "中国グルメのよくある質問",
                "중국 음식 자주 묻는 질문"
              ),
              lang
            )}
          </h2>
          <Faq items={MUST_EAT_FAQ} lang={lang} />
        </section>
      </div>
    </>
  );
}
