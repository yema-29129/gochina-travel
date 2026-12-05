import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { href, isLang, t4, tx } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { TRAIN_ROUTES, CITY_METROS } from "@/data/programmatic";
import { HubPage } from "@/components/HubPage";

type P = { params: Promise<{ lang: string }> };
const title = t4(
  "Transport, Hotels & Practical Survival in China (2026)",
  "交通出行、酒店住宿与安全实用指南（2026）",
  "中国交通・ホテル・安全＆実用サバイバルガイド（2026）",
  "중국 교통·호텔 숙박·안전 실전 가이드 (2026)"
);
const description = t4(
  "High-speed trains, 12 airports, metro & DiDi, domestic flights, foreign-guest hotels, controlled medications/CBD rules, lost phone playbook, tickets, and safety.",
  "高铁、12 大机场、地铁与滴滴、国内航班与充电宝规定、外宾酒店住宿、处方药/大麻红线与丢手机急救、景点门票及旅游安全全收录。",
  "中国新幹線、12大空港、地下鉄・DiDi、国内線、外国人可ホテル、処方薬・CBD規制、スマホ紛失対策、観光チケット＆安全情報を完全網羅。",
  "고속철도, 12대 공항, 지하철·디디, 국내선, 외국인 호텔 예약, 처방약·CBD 규정, 휴대폰 분실 대처, 관광지 티켓 및 안전 가이드 총정리."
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
        categories={["transport", "practical"]}
        tools={["china-metro-maps", "powerbank-airport", "taxi-card", "rescue-cards"]}
      />
      <div className="mx-auto max-w-7xl space-y-10 px-4 pb-12 sm:px-6">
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
