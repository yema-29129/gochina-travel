import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, CreditCard, MapPin } from "lucide-react";
import { href, isLang, LANGS, t4, tx } from "@/lib/i18n";
import { buildMetadata, breadcrumbLd, faqLd } from "@/lib/seo";
import { CITY_METROS, getCityMetro } from "@/data/programmatic";
import { UI } from "@/data/ui";
import { PageHeader } from "@/components/PageHeader";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PreTripJourneyBar } from "@/components/PreTripJourneyBar";

type P = { params: Promise<{ lang: string; city: string }> };

export function generateStaticParams() {
  return LANGS.flatMap((lang) => CITY_METROS.map((m) => ({ lang, city: m.slug })));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, city } = await params;
  const spec = getCityMetro(city);
  if (!spec || !isLang(lang)) return {};
  return buildMetadata({
    lang,
    path: `/metro/${city}`,
    title: spec.seoTitle,
    description: spec.summary,
    type: "article",
  });
}

export default async function CityMetroPage({ params }: P) {
  const { lang, city } = await params;
  if (!isLang(lang)) notFound();
  const spec = getCityMetro(city);
  if (!spec) notFound();
  const t = UI[lang];
  const heading = tx(
    t4(
      `${spec.cityName.en} Metro Map & Subway Guide (2026)`,
      `${spec.cityName.zh}地铁线路图与乘车指南（2026）`,
      `${spec.cityName.ja}地下鉄路線図・乗り方ガイド（2026）`,
      `${spec.cityName.ko} 지하철 노선도 및 이용 가이드 (2026)`
    ),
    lang
  );

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(lang, [
            { name: t.home, path: "/" },
            { name: t.nav.transport, path: "/transport" },
            { name: heading, path: `/metro/${city}` },
          ]),
          faqLd(lang, spec.faq),
        ]}
      />
      <PageHeader
        lang={lang}
        title={heading}
        subtitle={tx(spec.summary, lang)}
        crumbs={[{ path: "/tools/china-metro-maps", label: tx(t4("All China Metro Maps", "全国地铁图", "中国地下鉄マップ", "중국 지하철 노선도"), lang) }, { label: tx(spec.cityName, lang) }]}
      />

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <PreTripJourneyBar currentStep="transport" lang={lang} />

        <div className="mb-8 grid gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-semibold uppercase text-slate-500">{tx(t4("Network", "线路数量", "路線数", "노선 수"), lang)}</div>
            <div className="mt-1 text-lg font-bold text-slate-900">{spec.linesCount} {tx(t4("lines", "条线路", "路線", "개 노선"), lang)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-1 text-xs font-semibold uppercase text-slate-500">
              <CreditCard className="h-3.5 w-3.5 text-red-600" />
              {tx(t4("Tap Foreign Card", "直接拍外卡", "海外クレカタッチ", "해외카드 태그"), lang)}
            </div>
            <div className={`mt-1 text-base font-bold ${spec.tapForeignCard ? "text-emerald-700" : "text-amber-700"}`}>
              {spec.tapForeignCard
                ? tx(t4("Yes (Visa/MC)", "支持（Visa/MC）", "対応（Visa/MC）", "지원 (Visa/MC)"), lang)
                : tx(t4("Use Alipay QR", "用支付宝乘车码", "アリペイQR使用", "알리페이 QR 사용"), lang)}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-semibold uppercase text-slate-500">{tx(t4("Fares", "票价区间", "運賃目安", "요금 범위"), lang)}</div>
            <div className="mt-1 text-base font-bold text-slate-900">{tx(spec.fareRange, lang)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-semibold uppercase text-slate-500">{tx(t4("Hours", "运营时间", "運行時間", "운행 시간"), lang)}</div>
            <div className="mt-1 text-sm font-bold text-slate-900">{tx(spec.hours, lang)}</div>
          </div>
        </div>

        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-900">
            <MapPin className="h-5 w-5 text-red-600" />
            {tx(t4("Airport & Key Tourist Lines", "机场线与核心旅游线路", "空港アクセス＆主要観光路線", "공항철도 및 핵심 관광 노선"), lang)}
          </h2>
          <p className="mb-4 rounded-lg bg-slate-50 p-3 text-sm font-medium text-slate-800">
            <strong>{tx(t4("Airport Express: ", "机场线路：", "空港路線：", "공항 노선: "), lang)}</strong>
            {tx(spec.airportLine, lang)}
          </p>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {spec.keyLines.map((line, i) => (
              <li key={i} className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{tx(line, lang)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="mb-3 text-xl font-bold text-slate-900">
            {tx(t4("Practical Subway Tips", "乘车避坑贴士", "乗車のポイント・注意点", "지하철 이용 실전 팁"), lang)}
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {spec.tips.map((tip, i) => (
              <li key={i} className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <span>{tx(tip, lang)}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mb-10 grid gap-3 sm:grid-cols-2">
          <Link
            href={href(lang, "/tools/china-metro-maps")}
            className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50/50 p-4 font-semibold text-slate-900 hover:bg-white hover:shadow-sm"
          >
            <span>{tx(t4("Open Interactive HD Zoom Map (49 Cities)", "打开交互式高清缩放地铁图（49 城）", "拡大できる高画質路線図を開く（49都市）", "확대 가능한 고화질 노선도 열기 (49개 도시)"), lang)}</span>
            <ArrowRight className="h-4 w-4 text-red-600" />
          </Link>
          <Link
            href={href(lang, `/cities/${city}`)}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-red-200 hover:shadow-sm"
          >
            <span>{tx(t4(`Full ${spec.cityName.en} City Travel Guide`, `${spec.cityName.zh}完整城市旅游指南`, `${spec.cityName.ja}観光完全ガイドを見る`, `${spec.cityName.ko} 완벽 여행 가이드 보기`), lang)}</span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </Link>
        </div>

        <section className="mb-10">
          <h2 className="mb-4 text-xl font-bold text-slate-900">{t.faq}</h2>
          <Faq items={spec.faq} lang={lang} />
        </section>

        <section>
          <h2 className="mb-3 text-base font-bold text-slate-900">
            {tx(t4("Other Top China Metro Maps", "其他热门城市地铁图", "その他の主要都市地下鉄マップ", "다른 중국 주요 도시 지하철 노선도"), lang)}
          </h2>
          <div className="flex flex-wrap gap-2">
            {CITY_METROS.filter((m) => m.slug !== city).map((m) => (
              <Link
                key={m.slug}
                href={href(lang, `/metro/${m.slug}`)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-red-300 hover:text-red-600"
              >
                {tx(m.cityName, lang)} ({m.zhName})
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
