import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Calendar,
  Clock,
  Compass,
  CreditCard,
  MapPin,
  Plane,
  ShieldCheck,
  Ticket,
  TrainFront,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";
import { href, isLang, LANGS, t4, tx } from "@/lib/i18n";
import { absUrl, articleLd, buildMetadata, breadcrumbLd, faqLd } from "@/lib/seo";
import { LAST_UPDATED } from "@/lib/site";
import { CITIES, getCity } from "@/data/cities";
import { getCityMetro, TRAIN_ROUTES } from "@/data/programmatic";
import { UI } from "@/data/ui";
import { FoodList } from "@/components/FoodList";
import { AffiliateBox } from "@/components/AffiliateBox";
import { DynamicBudgetText } from "@/components/CurrencyContext";
import { AdSlot } from "@/components/AdSlot";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";

type P = { params: Promise<{ lang: string; id: string }> };

const U = {
  bestTime: t4("Best time", "最佳季节", "ベストシーズン", "추천 시기"),
  days: t4("Suggested stay", "建议天数", "おすすめ滞在日数", "추천 일정"),
  budget: t4("Daily budget", "日均预算", "1日の予算目安", "일일 예산"),
  difficulty: t4("First-timer ease", "新手友好度", "初心者向け度", "초보자 난이도"),
  easy: t4("Easy (1/3)", "简单（1/3）", "簡単（1/3）", "쉬움 (1/3)"),
  moderate: t4("Moderate (2/3)", "适中（2/3）", "普通（2/3）", "보통 (2/3)"),
  challenging: t4("More local (3/3)", "偏深度（3/3）", "やや上級（3/3）", "심화 (3/3)"),
  metroTap: t4("Foreign card on metro", "地铁拍外卡", "地下鉄クレカタッチ", "지하철 / 시내 교통"),
  yes: t4("Yes (supported)", "支持", "対応", "해외카드 태그 지원"),
  no: t4("Use Alipay QR", "用支付宝乘车码", "アリペイQR使用", "알리페이 QR 사용"),
  noMetro: t4("No metro (DiDi / Taxi)", "无地铁（滴滴/打车）", "地下鉄なし（DiDi・タクシー）", "지하철 없음 (디디·택시 이용)"),
  transitTitle: t4("240-Hour Visa-Free Transit Boundary", "240 小时过境免签活动范围", "30日ビザ免除＆240時間トランジット範囲", "한국인 30일 무비자 입국 안내"),
  checkRoute: t4("Check your 240-hour route", "检查你的 240 小时过境路线", "ビザ免除条件を確認", "무비자 자격 확인하기"),
  airportsTitle: t4("Airports & Getting into the City", "机场与进城交通", "空港・市内アクセス", "공항 및 시내 이동"),
  colAirport: t4("Airport", "机场", "空港", "공항"),
  colDist: t4("Distance", "距离", "距離", "거리"),
  colTransfer: t4("How to get to the city", "进城交通方式", "市内への移動手段", "시내 이동 방법"),
  colTrap: t4("Watch out / Tip", "避坑与贴士", "注意点・コツ", "주의사항 및 팁"),
  stayTitle: t4("Where to Stay (Best Neighborhoods)", "住在哪里（推荐区域）", "おすすめ宿泊エリア", "추천 숙소 지역"),
  attrTitle: t4("Top Attractions & Ticket Booking", "必去景点与抢票规则", "定番スポット＆チケット予約ルール", "필수 관광지 및 티켓 예매 규정"),
  alarmCta: t4("Open Ticket Release Alarm", "打开景点放票闹钟", "チケット発売アラームを使う", "티켓 오픈 알람 열기"),
  colSight: t4("Attraction", "景点", "スポット", "관광지"),
  colTicket: t4("Ticket", "票价", "入場料", "입장료"),
  colBooking: t4("Booking rule", "预约规则", "予約ルール", "예약 규정"),
  colTime: t4("Time", "游玩时长", "所要時間", "소요 시간"),
  colTip: t4("Practical tip", "实用贴士", "実用アドバイス", "실전 팁"),
  foodTitle: t4("Must-Try Local Food", "必吃当地美食", "必食ご当地グルメ", "꼭 먹어봐야 할 현지 음식"),
  aroundTitle: t4("Getting Around", "市内交通与出行", "市内の移動方法", "시내 교통 및 이동"),
  nearbyTitle: t4("Easy Nearby Trips", "周边顺游目的地", "近郊の日帰り・周遊先", "근교 추천 여행지"),
};

export function generateStaticParams() {
  return LANGS.flatMap((lang) => CITIES.map((c) => ({ lang, id: c.id })));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, id } = await params;
  const city = getCity(id);
  if (!city || !isLang(lang)) return {};
  return buildMetadata({
    lang,
    path: `/cities/${city.id}`,
    title: city.seoTitle,
    description: city.summary,
    image: city.image,
    type: "article",
  });
}

export default async function CityDetailPage({ params }: P) {
  const { lang, id } = await params;
  if (!isLang(lang)) notFound();
  const city = getCity(id);
  if (!city) notFound();

  const t = UI[lang];
  const cityName = tx(city.name, lang);
  const diffLabel = city.difficulty === 1 ? U.easy : city.difficulty === 2 ? U.moderate : U.challenging;
  const hasNoMetro = ["zhangjiajie", "guilin", "yunnan"].includes(city.id);

  const destinationLd = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: `${cityName} (${city.zh})`,
    description: tx(city.summary, lang),
    image: city.image,
    url: absUrl(lang, `/cities/${city.id}`),
    touristType: "International tourists",
  };

  return (
    <>
      <JsonLd
        data={[
          destinationLd,
          articleLd(lang, {
            title: `${cityName} Travel Guide (2026)`,
            description: tx(city.summary, lang),
            path: `/cities/${city.id}`,
            updated: LAST_UPDATED,
            published: "2026-01-15",
            image: city.image,
          }),
          breadcrumbLd(lang, [
            { name: t.home, path: "/" },
            { name: t.nav.cities, path: "/cities" },
            { name: cityName, path: `/cities/${city.id}` },
          ]),
          ...(city.faq.length ? [faqLd(lang, city.faq)] : []),
        ]}
      />

      {/* Hero */}
      <div className="relative overflow-hidden bg-slate-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={city.image}
          alt={`${cityName} (${city.zh})`}
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-slate-950/30" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-slate-300">
            <Link href={href(lang, "/")} className="hover:text-white">
              {t.home}
            </Link>
            <span>/</span>
            <Link href={href(lang, "/cities")} className="hover:text-white">
              {t.nav.cities}
            </Link>
            <span>/</span>
            <span className="text-white">{cityName}</span>
          </nav>
          <div className="text-sm font-medium text-amber-300">{tx(city.province, lang)}</div>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {cityName}{" "}
            {lang === "en" && <span className="font-normal text-white/80">{city.zh}</span>}
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-200 sm:text-lg">{tx(city.summary, lang)}</p>
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-emerald-300 backdrop-blur-xs">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>
              {tx(t4("Last verified:", "政策与信息核验：", "最終確認日：", "최종 검증일:"), lang)} {LAST_UPDATED}
            </span>
          </div>
        </div>
      </div>

      {/* Quick Stats Bar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-5 sm:grid-cols-5 sm:px-6">
          <div className="flex items-start gap-2.5">
            <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <div>
              <div className="text-xs text-slate-500">{tx(U.bestTime, lang)}</div>
              <div className="text-sm font-bold text-slate-900">{tx(city.bestTime, lang)}</div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <div>
              <div className="text-xs text-slate-500">{tx(U.days, lang)}</div>
              <div className="text-sm font-bold text-slate-900">{tx(city.days, lang)}</div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <div>
              <div className="text-xs text-slate-500">{tx(U.budget, lang)}</div>
              <div className="text-sm font-bold text-slate-900">
                {(() => {
                  const m = city.budget.en.match(/([\d,]+)\s*[–—~-]\s*([\d,]+)/);
                  if (m) {
                    const lo = Number(m[1].replace(/,/g, ""));
                    const hi = Number(m[2].replace(/,/g, ""));
                    if (lo && hi) {
                      return <DynamicBudgetText baseUnit="CNY" low={lo} high={hi} perDay lang={lang} />;
                    }
                  }
                  return tx(city.budget, lang);
                })()}
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Compass className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <div>
              <div className="text-xs text-slate-500">{tx(U.difficulty, lang)}</div>
              <div className="text-sm font-bold text-slate-900">{tx(diffLabel, lang)}</div>
            </div>
          </div>
          <div className="col-span-2 flex items-start gap-2.5 sm:col-span-1">
            <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <div>
              <div className="text-xs text-slate-500">{tx(U.metroTap, lang)}</div>
              <div className={`text-sm font-bold ${city.tapCardOnMetro ? "text-emerald-700" : "text-slate-900"}`}>
                {tx(hasNoMetro ? U.noMetro : city.tapCardOnMetro ? U.yes : U.no, lang)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6">
        {/* 240-Hour Transit Callout */}
        <section className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              <div>
                <h2 className="font-bold text-emerald-950">{tx(U.transitTitle, lang)}</h2>
                <p className="mt-1 text-sm leading-relaxed text-emerald-900">{tx(city.transit240, lang)}</p>
              </div>
            </div>
            <Link
              href={href(lang, "/tools/visa-checker")}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              {tx(U.checkRoute, lang)} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* Airports Table */}
        <section>
          <h2 className="mb-3 flex items-center gap-2 text-2xl font-bold text-slate-900">
            <Plane className="h-6 w-6 text-red-600" /> {tx(U.airportsTitle, lang)}
          </h2>
          <div className="mb-1.5 flex items-center justify-end text-xs font-medium text-slate-500 sm:hidden">
            {tx(
              t4(
                "← Swipe left/right to see full table →",
                "← 左右滑动查看完整表格 →",
                "← 左右にスワイプして全体を表示 →",
                "← 좌우로 밀어서 전체 표 보기 →"
              ),
              lang
            )}
          </div>
          <div className="relative">
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600">
                  <tr>
                    <th className="px-4 py-3 font-semibold">{tx(U.colAirport, lang)}</th>
                    <th className="px-4 py-3 font-semibold">{tx(U.colDist, lang)}</th>
                    <th className="px-4 py-3 font-semibold">{tx(U.colTransfer, lang)}</th>
                    <th className="px-4 py-3 font-semibold">{tx(U.colTrap, lang)}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {city.airports.map((a) => (
                    <tr key={a.code} className="align-top">
                      <td className="px-4 py-3.5">
                        <span className="inline-block rounded bg-slate-900 px-2 py-0.5 font-mono text-xs font-bold text-white">
                          {a.code}
                        </span>
                        <div className="mt-1 font-semibold text-slate-900">{tx(a.name, lang)}</div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-slate-700">{tx(a.distance, lang)}</td>
                      <td className="px-4 py-3.5 text-slate-700">{tx(a.transfer, lang)}</td>
                      <td className="px-4 py-3.5 text-amber-900">{tx(a.trap, lang)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-6 rounded-r-xl bg-gradient-to-l from-white/90 to-transparent sm:hidden" />
          </div>
        </section>

        {/* Neighborhoods */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-slate-900">
            <MapPin className="h-6 w-6 text-red-600" /> {tx(U.stayTitle, lang)}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {city.neighborhoods.map((n) => (
              <div key={n.zh} className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-bold text-slate-900">{tx(n.name, lang)}</h3>
                  <span className="text-sm font-medium text-slate-400">{n.zh}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{tx(n.goodFor, lang)}</p>
              </div>
            ))}
          </div>
          <AffiliateBox id="tripHotels" lang={lang} />
        </section>

        {/* Attractions Table */}
        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-slate-900">
              <Ticket className="h-6 w-6 text-red-600" /> {tx(U.attrTitle, lang)}
            </h2>
            <Link
              href={href(lang, "/tools/ticket-alarm")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-sm font-semibold text-red-700 hover:bg-red-100"
            >
              <Ticket className="h-4 w-4" /> {tx(U.alarmCta, lang)} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mb-1.5 flex items-center justify-end text-xs font-medium text-slate-500 sm:hidden">
            {tx(
              t4(
                "← Swipe left/right to see full table →",
                "← 左右滑动查看完整表格 →",
                "← 左右にスワイプして全体を表示 →",
                "← 좌우로 밀어서 전체 표 보기 →"
              ),
              lang
            )}
          </div>
          <div className="relative">
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600">
                  <tr>
                    <th className="min-w-[160px] px-4 py-3 font-semibold">{tx(U.colSight, lang)}</th>
                    <th className="min-w-[200px] px-4 py-3 font-semibold">{tx(U.colTicket, lang)}</th>
                    <th className="min-w-[200px] px-4 py-3 font-semibold">{tx(U.colBooking, lang)}</th>
                    <th className="whitespace-nowrap px-4 py-3 font-semibold">{tx(U.colTime, lang)}</th>
                    <th className="min-w-[200px] px-4 py-3 font-semibold">{tx(U.colTip, lang)}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {city.attractions.map((at) => (
                    <tr key={at.zh} className="align-top">
                      <td className="px-4 py-3.5">
                        <div className="font-bold text-slate-900">{tx(at.name, lang)}</div>
                        <div className="text-xs text-slate-500">{at.zh}</div>
                      </td>
                      <td className="px-4 py-3.5 font-medium tabular-nums text-slate-800">{tx(at.ticket, lang)}</td>
                      <td className="px-4 py-3.5 text-slate-700">{tx(at.booking, lang)}</td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-slate-700">{tx(at.time, lang)}</td>
                      <td className="px-4 py-3.5 text-slate-600">{tx(at.tip, lang)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-6 rounded-r-xl bg-gradient-to-l from-white/90 to-transparent sm:hidden" />
          </div>
          {city.id === "zhangjiajie" ? (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-950">
              <div className="font-bold">
                {tx(
                  t4(
                    "Zhangjiajie & Tianmen Mountain Advance Booking Tip",
                    "张家界国家森林公园 & 天门山索道预约提示",
                    "張家界国家森林公園・天門山ロープウェイ事前予約のコツ",
                    "장가계 국가삼림공원 · 천문산 케이블카 사전 예매 팁"
                  ),
                  lang
                )}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-emerald-900">
                {tx(
                  t4(
                    "Book Tianmen Mountain (Line A or B time slot) and Zhangjiajie National Forest Park (Wulingyuan 4-day pass) 3–7 days ahead on Trip.com with your foreign passport—no Chinese mini-program needed.",
                    "天门山（A/B 线索道时段）与武陵源 4 日通票均建议提前 3–7 天用护照在 Trip.com 直接锁票，无需折腾微信小程序。",
                    "天門山（A/B線時間帯枠）と武陵源4日間パスは、Trip.comなら外国パスポートで3〜7日前に簡単予約できます。",
                    "천문산 케이블카(A/B 코스 시간대 지정)와 무릉원 4일 입장권은 성수기 3일 전 매진됩니다. 트립닷컴에서 한국 여권으로 미리 예매하면 중국 미니프로그램 없이 여권 스캔만으로 입장할 수 있습니다."
                  ),
                  lang
                )}
              </p>
            </div>
          ) : (
            <AffiliateBox id="tripTours" lang={lang} />
          )}
        </section>

        <AdSlot lang={lang} slot="inArticle" />

        {/* Food List */}
        <section>
          <h2 className="mb-3 flex items-center gap-2 text-2xl font-bold text-slate-900">
            <UtensilsCrossed className="h-6 w-6 text-red-600" /> {tx(U.foodTitle, lang)}
          </h2>
          <FoodList dishes={city.food} lang={lang} />
        </section>

        {/* Getting Around & Nearby */}
        <section className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-900">
              <TrainFront className="h-5 w-5 text-red-600" /> {tx(U.aroundTitle, lang)}
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
              {city.gettingAround.map((item, idx) => (
                <li key={idx}>{tx(item, lang)}</li>
              ))}
            </ul>
            {(() => {
              const cityMetro = getCityMetro(city.id);
              const cityTrains = TRAIN_ROUTES.filter((r) => r.slug.includes(city.id));
              if (!cityMetro && cityTrains.length === 0) return null;
              return (
                <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                  {cityMetro && (
                    <Link
                      href={href(lang, `/metro/${cityMetro.slug}`)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                    >
                      {tx(
                        t4(
                          `${cityMetro.cityName.en} Metro Map (2026)`,
                          `${cityMetro.cityName.zh}地铁线路图（2026）`,
                          `${cityMetro.cityName.ja}地下鉄路線図 2026`,
                          `${cityMetro.cityName.ko} 지하철 노선도 2026`
                        ),
                        lang
                      )}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                  {cityTrains.map((r) => (
                    <Link
                      key={r.slug}
                      href={href(lang, `/trains/${r.slug}`)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-red-200 hover:bg-white hover:text-red-600"
                    >
                      <TrainFront className="h-3.5 w-3.5 text-slate-500" />
                      {tx(r.routeName, lang)}
                    </Link>
                  ))}
                </div>
              );
            })()}
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h2 className="mb-2 text-lg font-bold text-slate-900">{tx(U.nearbyTitle, lang)}</h2>
            <p className="text-sm leading-relaxed text-slate-700">{tx(city.nearby, lang)}</p>
          </div>
        </section>

        {/* FAQ */}
        {city.faq.length > 0 && (
          <section id="faq">
            <h2 className="mb-4 text-2xl font-bold text-slate-900">{t.faq}</h2>
            <Faq items={city.faq} lang={lang} />
          </section>
        )}
      </div>
    </>
  );
}
