import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock, TrainFront } from "lucide-react";
import { href, isLang, LANGS, t4, tx } from "@/lib/i18n";
import { buildMetadata, breadcrumbLd, faqLd } from "@/lib/seo";
import { TRAIN_ROUTES, getTrainRoute } from "@/data/programmatic";
import { UI } from "@/data/ui";
import { PageHeader } from "@/components/PageHeader";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PreTripJourneyBar } from "@/components/PreTripJourneyBar";
import { AffiliateBox } from "@/components/AffiliateBox";

type P = { params: Promise<{ lang: string; route: string }> };

export function generateStaticParams() {
  return LANGS.flatMap((lang) => TRAIN_ROUTES.map((r) => ({ lang, route: r.slug })));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, route } = await params;
  const spec = getTrainRoute(route);
  if (!spec || !isLang(lang)) return {};
  return buildMetadata({
    lang,
    path: `/trains/${route}`,
    title: spec.seoTitle,
    description: spec.summary,
    type: "article",
  });
}

export default async function TrainRoutePage({ params }: P) {
  const { lang, route } = await params;
  if (!isLang(lang)) notFound();
  const spec = getTrainRoute(route);
  if (!spec) notFound();
  const t = UI[lang];
  const title = tx(spec.routeName, lang);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(lang, [
            { name: t.home, path: "/" },
            { name: t.nav.transport, path: "/transport" },
            { name: title, path: `/trains/${route}` },
          ]),
          faqLd(lang, spec.faq),
        ]}
      />
      <PageHeader
        lang={lang}
        title={title}
        subtitle={tx(spec.summary, lang)}
        crumbs={[{ path: "/transport", label: t.nav.transport }, { label: title }]}
      />

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <PreTripJourneyBar currentStep="transport" lang={lang} />

        <div className="mb-8 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase text-slate-500">
              <Clock className="h-3.5 w-3.5 text-red-600" />
              {tx(t4("Fastest Time", "最快耗时", "最短所要時間", "최단 소요 시간"), lang)}
            </div>
            <div className="mt-1 text-base font-bold text-slate-900">{tx(spec.duration, lang)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase text-slate-500">
              <TrainFront className="h-3.5 w-3.5 text-red-600" />
              {tx(t4("Frequency", "每日班次", "運行本数", "운행 횟수"), lang)}
            </div>
            <div className="mt-1 text-base font-bold text-slate-900">{tx(spec.frequency, lang)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-semibold uppercase text-slate-500">
              {tx(t4("Stations", "主要车站", "発着駅", "주요 발착역"), lang)}
            </div>
            <div className="mt-1 text-sm font-bold text-slate-900">{tx(spec.stations, lang)}</div>
          </div>
        </div>

        <section className="mb-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 bg-slate-50 px-5 py-3 text-sm font-bold text-slate-900">
            {tx(t4("2026 Ticket Prices by Seat Class", "2026 各席别参考票价", "2026年 座席クラス別料金目安", "2026년 좌석 등급별 요금 안내"), lang)}
          </div>
          <div className="grid divide-y divide-slate-100 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="p-4">
              <div className="text-xs text-slate-500">{tx(t4("Second Class (二等座)", "二等座", "二等席（標準）", "2등석 (일반)"), lang)}</div>
              <div className="mt-1 text-lg font-bold text-emerald-700">{tx(spec.secondClass, lang)}</div>
            </div>
            <div className="p-4">
              <div className="text-xs text-slate-500">{tx(t4("First Class (一等座)", "一等座", "一等席（広め）", "1등석 (넓음)"), lang)}</div>
              <div className="mt-1 text-lg font-bold text-slate-900">{tx(spec.firstClass, lang)}</div>
            </div>
            <div className="p-4">
              <div className="text-xs text-slate-500">{tx(t4("Business Class (商务座)", "商务座", "ビジネス席", "비즈니스석"), lang)}</div>
              <div className="mt-1 text-lg font-bold text-slate-900">{tx(spec.businessClass, lang)}</div>
            </div>
          </div>
        </section>

        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold text-slate-900">
            {tx(t4("Booking & Boarding Tips for Foreigners", "外籍游客订票与乘车贴士", "外国人旅行者の予約・乗車ポイント", "외국인 여행객 예매 및 탑승 팁"), lang)}
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed text-slate-700">
            {spec.tips.map((tip, i) => (
              <li key={i} className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{tx(tip, lang)}</span>
              </li>
            ))}
          </ul>
        </section>

        <AffiliateBox id="tripTrains" lang={lang} />

        <div className="my-8 grid gap-3 sm:grid-cols-2">
          <Link
            href={href(lang, "/guides/high-speed-trains")}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-red-200"
          >
            <span>{tx(t4("Full 12306 vs. Trip.com Train Guide", "完整 12306 与高铁行李攻略", "12306・Trip.com完全予約ガイド", "12306 vs 트립닷컴 완벽 가이드"), lang)}</span>
            <ArrowRight className="h-4 w-4 text-red-600" />
          </Link>
          <Link
            href={href(lang, "/tools/china-metro-maps")}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-red-200"
          >
            <span>{tx(t4("Open 49-City HD Metro Maps", "查看全国 49 城高清地铁图", "全国49都市の地下鉄路線図を見る", "전국 49개 도시 지하철 노선도 보기"), lang)}</span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </Link>
        </div>

        <section className="mb-10">
          <h2 className="mb-4 text-xl font-bold text-slate-900">{t.faq}</h2>
          <Faq items={spec.faq} lang={lang} />
        </section>

        <section>
          <h2 className="mb-3 text-base font-bold text-slate-900">
            {tx(t4("More Popular Bullet Train Routes", "更多热门高铁路线", "その他の人気新幹線ルート", "기타 인기 고속철도 노선"), lang)}
          </h2>
          <div className="flex flex-wrap gap-2">
            {TRAIN_ROUTES.filter((r) => r.slug !== route).map((r) => (
              <Link
                key={r.slug}
                href={href(lang, `/trains/${r.slug}`)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-red-300 hover:text-red-600"
              >
                {tx(r.routeName, lang)}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
