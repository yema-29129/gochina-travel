import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { href, isLang, t4, tx } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { TRAIN_ROUTES, CITY_METROS } from "@/data/programmatic";
import { HubPage } from "@/components/HubPage";

type P = { params: Promise<{ lang: string }> };
const title = t4(
  "Transport in China (2026): Bullet Trains, Airports, Metros & DiDi",
  "中国交通出行指南（2026）：高铁 12306、12 大机场、地铁与滴滴打车",
  "中国の交通完全ガイド（2026）：新幹線12306・12大空港・地下鉄・DiDi配車",
  "중국 교통 완벽 가이드 (2026): 고속철도 12306 · 12대 공항 · 지하철 · 디디"
);
const description = t4(
  "High-speed trains & 12306 passport booking, 12 international airports, 49-city HD metro maps, domestic flights & CCC power bank rules, DiDi taxis and AMap navigation.",
  "高铁 12306 购票、12 大入境机场、全国 49 城高清地铁图、国内航班充电宝 CCC 规定、滴滴打车与高德地图全攻略。",
  "中国新幹線12306予約、12大国際空港アクセス、全49都市地下鉄路線図、国内線CCCバッテリー規定、DiDi配車と高徳地図を完全網羅。",
  "중국 고속철도 12306 예매, 12대 국제공항, 전국 49개 도시 지하철 노선도, 국내선 보조배터리 CCC 규정, 디디 택시와 고덕지도 총정리."
);

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata({ lang, path: "/transport", title, description });
}

export default async function Page({ params }: P) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <>
      <HubPage
        lang={lang}
        path="/transport"
        title={title}
        subtitle={description}
        categories={["transport"]}
        tools={["china-metro-maps", "powerbank-airport", "taxi-card", "ticket-alarm"]}
      />
      <div className="mx-auto max-w-7xl space-y-10 px-4 pb-12 sm:px-6">
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5">
          <div>
            <div className="text-sm font-bold text-slate-900">
              {tx(t4("Need Hotels, Safety, Pharmacy or Lost-Phone Survival Guides?", "想查外宾酒店、用药安全、急救卡或丢手机预案？", "ホテル予約・薬局・安全＆緊急サバイバルガイドをお探しですか？", "호텔 예약 · 약국 · 분실 대처 · 긴급 카드를 찾으시나요?"), lang)}
            </div>
            <p className="mt-0.5 text-xs text-slate-600">
              {tx(t4("Jump straight to our 10 Full-Screen Rescue Cards or browse all Practical & Survival Guides.", "直达 10 张全屏急救卡或浏览全部住宿、安全与实用生存攻略。", "10枚のレスキューカードやホテル・安全・実用ガイド一覧へ直接移動できます。", "10가지 전체화면 긴급 카드 또는 숙소·안전 실전 가이드 전체 목록으로 이동하세요."), lang)}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href={href(lang, "/tools/rescue-cards")} className="inline-flex min-h-[40px] items-center gap-1 rounded-lg bg-red-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-red-700">
              {tx(t4("Pharmacy & 10 Rescue Cards", "药店与 10 张急救卡", "薬局＆10枚のレスキューカード", "약국 & 10가지 긴급 카드"), lang)}
            </Link>
            <Link href={href(lang, "/guides")} className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-red-300 hover:text-red-700">
              {tx(t4("Hotels & Survival Guides", "酒店与实用生存攻略", "ホテル・安全ガイド一覧", "호텔·실전 생존 가이드"), lang)}
            </Link>
          </div>
        </section>
        <section>
          <h2 className="mb-4 text-xl font-bold text-slate-900">
            {tx(t4("Popular High-Speed Rail Routes", "热门中国高铁路线与票价速查", "人気の中国新幹線ルート＆料金", "인기 중국 고속철도 노선 및 요금"), lang)}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {TRAIN_ROUTES.map((r) => (
              <Link
                key={r.slug}
                href={href(lang, `/trains/${r.slug}`)}
                className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-red-300 hover:shadow-sm"
              >
                <div className="font-bold text-slate-900">{tx(r.routeName, lang)}</div>
                <div className="mt-1 text-xs text-slate-600">{tx(r.duration, lang)} · {tx(r.secondClass, lang)}</div>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-bold text-slate-900">
            {tx(t4("Top City Metro Maps & Guides", "热门城市地铁线路图专线指南", "主要都市の地下鉄路線図・乗り方", "중국 주요 도시별 지하철 노선도 가이드"), lang)}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CITY_METROS.map((m) => (
              <Link
                key={m.slug}
                href={href(lang, `/metro/${m.slug}`)}
                className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-red-300 hover:shadow-sm"
              >
                <div className="font-bold text-slate-900">{tx(m.cityName, lang)} · {m.zhName}</div>
                <div className="mt-1 text-xs text-slate-600">{m.linesCount} {tx(t4("lines", "条线", "路線", "개 노선"), lang)} · {tx(m.fareRange, lang)}</div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
