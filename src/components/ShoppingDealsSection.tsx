"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink, Receipt, ShieldCheck, ShoppingBag, Sparkles } from "lucide-react";
import { href, t4, tx, type Lang } from "@/lib/i18n";
import { CHINA_SHOPPING_DEALS, type ChinaShoppingDeal } from "@/data/chinaShoppingDeals";
import { AFFILIATE_DISCLOSURE } from "@/config/affiliates";
import { GLOBAL_CURRENCIES, useCurrency, type GlobalCurrency } from "@/components/CurrencyContext";
import { formatCNY } from "@/lib/format";

function formatMoneyFromCny(cny: number, currency: GlobalCurrency, lang: Lang): string {
  const meta = GLOBAL_CURRENCIES.find((c) => c.code === currency) ?? GLOBAL_CURRENCIES[0];
  if (currency === "CNY") return formatCNY(cny, lang, 0);
  const val = cny * meta.perCny;
  if (currency === "JPY") {
    const rounded = Math.round(val / 100) * 100;
    return lang === "ja" ? `約${rounded.toLocaleString("en-US")}円` : `¥${rounded.toLocaleString("en-US")}`;
  }
  if (currency === "KRW") {
    const rounded = Math.round(val / 1000) * 1000;
    return `₩${rounded.toLocaleString("en-US")}`;
  }
  const rounded = Math.round(val);
  return `${meta.symbol}${rounded.toLocaleString("en-US")}`;
}

function formatMoneyFromUsd(usd: number, currency: GlobalCurrency, lang: Lang): string {
  const meta = GLOBAL_CURRENCIES.find((c) => c.code === currency) ?? GLOBAL_CURRENCIES[0];
  if (currency === "USD") return `$${Math.round(usd).toLocaleString("en-US")}`;
  const val = usd * meta.perUsd;
  if (currency === "JPY") {
    const rounded = Math.round(val / 100) * 100;
    return lang === "ja" ? `約${rounded.toLocaleString("en-US")}円` : `¥${rounded.toLocaleString("en-US")}`;
  }
  if (currency === "KRW") {
    const rounded = Math.round(val / 1000) * 1000;
    return `₩${rounded.toLocaleString("en-US")}`;
  }
  if (currency === "CNY") {
    const rounded = Math.round(val / 10) * 10;
    return formatCNY(rounded, lang, 0);
  }
  const rounded = Math.round(val);
  return `${meta.symbol}${rounded.toLocaleString("en-US")}`;
}

export function ShoppingDealsTable({ lang }: { lang: Lang }) {
  const { currency, setCurrency } = useCurrency();

  return (
    <section id="china-shopping-deals" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700">
            <Sparkles className="h-3.5 w-3.5" />
            {tx(
              t4(
                "China vs. Overseas Price + ~9% Net Tax Refund",
                "中国买 vs 海外买：差价与满 ¥200 即买即退对照表",
                "中国現地価格 vs 海外価格（200元〜約9%免税後）比較表",
                "중국 현지 vs 해외 정가 비교 (200위안~ 약 9% 환급 적용)"
              ),
              lang
            )}
          </span>
          <h2 className="mt-2 text-xl font-bold text-slate-900">
            {tx(
              t4(
                "7 Best Things to Buy in China (With ¥200 Instant Tax Refund)",
                "来华必买 7 大高差价品类（叠加满 ¥200 实退约 9%）",
                "中国旅行で買うべき高コスパ7大カテゴリー（200元〜即時免税対応）",
                "중국 여행 필수 쇼핑 7대 품목 (200위안 이상 즉시 환급 추천)"
              ),
              lang
            )}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {tx(
              t4(
                "Net price estimates apply China's standard 11% VAT refund minus ~2% agency fee (~9% net back) for same-day purchases of ¥200+ at Tax Free stores.",
                "折后到手价按中国常规商品 11% 退税率扣除约 2% 代理费（实际净退约 9%）估算，单店同日满 ¥200 即可办理。",
                "免税後目安は中国一般商品11%還付−代理手数料約2%（実質約9%返金）で算出。免税店舗で同日200元以上から対象です。",
                "환급 후 예상가는 일반 상품 11% 환급률에서 대행 수수료 약 2%를 제외한 실수령 약 9% 기준입니다(동일 매장 당일 200위안 이상)."
              ),
              lang
            )}
          </p>
        </div>

        {/* Inline global currency switcher */}
        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1">
          {GLOBAL_CURRENCIES.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => setCurrency(c.code)}
              className={`min-h-[36px] rounded-md px-2.5 text-xs font-bold transition ${
                currency === c.code
                  ? "bg-slate-900 text-white shadow-xs"
                  : "text-slate-600 hover:bg-white hover:text-slate-900"
              }`}
            >
              {c.code}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
              <th className="px-3.5 py-3 font-bold">
                {tx(t4("Category & Item", "品类与代表单品", "カテゴリー・代表商品", "품목 및 대표 상품"), lang)}
              </th>
              <th className="px-3.5 py-3 font-bold">
                {tx(t4("China Retail", "中国参考价", "中国定価目安", "중국 현지 정가"), lang)}
              </th>
              <th className="px-3.5 py-3 font-bold text-emerald-800">
                {tx(t4("After ~9% Refund", "实退约 9% 到手价", "約9%免税後目安", "약 9% 환급 후"), lang)}
              </th>
              <th className="px-3.5 py-3 font-bold">
                {tx(t4("Overseas Retail", "海外参考价", "海外定価目安", "해외 정가"), lang)}
              </th>
              <th className="px-3.5 py-3 font-bold">
                {tx(t4("Est. Savings", "预计立省", "お得幅", "예상 절약"), lang)}
              </th>
              <th className="px-3.5 py-3 font-bold">
                {tx(t4("Key Buying & Tax Tip", "避坑与退税要点", "購入・免税の注意点", "구매·환급 주의사항"), lang)}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {CHINA_SHOPPING_DEALS.map((deal) => {
              const netCny = Math.round(deal.chinaPriceCny * 0.91);
              return (
                <tr key={deal.id} className="align-top hover:bg-slate-50/70">
                  <td className="px-3.5 py-3">
                    <div className="font-bold text-slate-900">{tx(deal.category, lang)}</div>
                    <div className="mt-0.5 text-xs text-slate-500">{tx(deal.representativeItem, lang)}</div>
                  </td>
                  <td className="whitespace-nowrap px-3.5 py-3 font-medium text-slate-800">
                    <div>{formatCNY(deal.chinaPriceCny, lang, 0)}</div>
                    {currency !== "CNY" && (
                      <div className="text-xs text-slate-500">
                        ≈ {formatMoneyFromCny(deal.chinaPriceCny, currency, lang)}
                      </div>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-3.5 py-3 font-bold text-emerald-700">
                    <div>{formatCNY(netCny, lang, 0)}</div>
                    {currency !== "CNY" && (
                      <div className="text-xs font-semibold text-emerald-600">
                        ≈ {formatMoneyFromCny(netCny, currency, lang)}
                      </div>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-3.5 py-3 text-slate-600">
                    {formatMoneyFromUsd(deal.overseasPriceUsd, currency, lang)}
                  </td>
                  <td className="whitespace-nowrap px-3.5 py-3">
                    <span className="inline-block rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-800">
                      {tx(deal.savingsPct, lang)}
                    </span>
                  </td>
                  <td className="max-w-[260px] px-3.5 py-3 text-xs leading-relaxed text-slate-600">
                    {tx(deal.buyingTip, lang)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function ShoppingProductCards({ lang }: { lang: Lang }) {
  const { currency } = useCurrency();

  return (
    <section className="mt-8">
      <div className="mb-4 flex items-center gap-2">
        <ShoppingBag className="h-5 w-5 text-red-600" />
        <h2 className="text-xl font-bold text-slate-900">
          {tx(
            t4(
              "Curated China Shopping & Tax-Refund Picks",
              "来华精选好物与退税购买渠道",
              "中国旅行おすすめ免税アイテム＆購入ガイド",
              "중국 여행 추천 쇼핑 품목 & 구매·환급 가이드"
            ),
            lang
          )}
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {CHINA_SHOPPING_DEALS.map((deal: ChinaShoppingDeal) => {
          const netCny = Math.round(deal.chinaPriceCny * 0.91);
          const overseasUrl = deal.getOverseasUrl ? deal.getOverseasUrl(lang) : null;
          return (
            <div
              key={deal.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                    {tx(deal.badge, lang)}
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                    {tx(deal.savingsPct, lang)}
                  </span>
                </div>
                <h3 className="mt-2.5 text-base font-bold text-slate-900">{tx(deal.category, lang)}</h3>
                <p className="mt-0.5 text-xs font-medium text-slate-500">{tx(deal.representativeItem, lang)}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-700">{tx(deal.painPoint, lang)}</p>

                <div className="mt-3 grid grid-cols-2 gap-2 rounded-lg bg-slate-50 p-2.5 text-xs">
                  <div>
                    <div className="text-[11px] text-slate-500">
                      {tx(t4("After ~9% Refund", "退税后参考价", "約9%免税後", "약 9% 환급 후"), lang)}
                    </div>
                    <div className="font-bold text-emerald-700">
                      {formatCNY(netCny, lang, 0)}
                      {currency !== "CNY" ? ` (${formatMoneyFromCny(netCny, currency, lang)})` : ""}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500">
                      {tx(t4("Overseas Retail", "海外参考价", "海外定価目安", "해외 정가"), lang)}
                    </div>
                    <div className="font-semibold text-slate-700">
                      {formatMoneyFromUsd(deal.overseasPriceUsd, currency, lang)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {overseasUrl && deal.overseasCta && (
                  <a
                    href={overseasUrl}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-600"
                  >
                    {tx(deal.overseasCta, lang)}
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                )}
                {deal.internalPath && deal.internalCta && (
                  <Link
                    href={href(lang, deal.internalPath)}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition hover:border-red-300 hover:text-red-700"
                  >
                    {tx(deal.internalCta, lang)}
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                )}
                {!deal.internalPath && deal.secondaryExternalUrl && deal.secondaryExternalCta && (
                  <a
                    href={deal.secondaryExternalUrl}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition hover:border-red-300 hover:text-red-700"
                  >
                    {tx(deal.secondaryExternalCta, lang)}
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-3 text-[11px] text-slate-500">
        <ShieldCheck className="mr-1 inline h-3.5 w-3.5 text-slate-400" />
        {tx(AFFILIATE_DISCLOSURE, lang)}
      </p>
    </section>
  );
}

/**
 * Compact strip rendered inside TaxRefundCalculator right below the calculation result,
 * highlighting popular ¥200+ items that unlock the ~9% net tax refund.
 */
export function ShoppingDealsCompactStrip({ lang }: { lang: Lang }) {
  const { currency } = useCurrency();
  const topPicks = CHINA_SHOPPING_DEALS.slice(0, 4);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Receipt className="h-4 w-4 text-red-600" />
          <h3 className="text-sm font-bold text-slate-900">
            {tx(
              t4(
                "Popular ¥200+ Tax-Refund Buys in China (~9% Net Back)",
                "满 ¥200 就能退税的热门来华必买清单",
                "200元以上で免税対象！中国で人気の高コスパ購入品",
                "200위안 이상 바로 환급받는 중국 인기 쇼핑 리스트"
              ),
              lang
            )}
          </h3>
        </div>
        <Link
          href={`${href(lang, "/guides/shopping-tax-refund")}#china-shopping-deals`}
          className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
        >
          {tx(t4("See all 7 categories", "查看完整 7 大品类对比", "全7カテゴリー比較を見る", "전체 7대 품목 비교 보기"), lang)}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        {topPicks.map((deal) => {
          const netCny = Math.round(deal.chinaPriceCny * 0.91);
          return (
            <div
              key={deal.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs"
            >
              <div className="min-w-0">
                <div className="truncate font-bold text-slate-900">{tx(deal.category, lang)}</div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                  {tx(t4("After refund:", "退税后约", "免税後目安：", "환급 후 약"), lang)}{" "}
                  <span className="font-semibold text-emerald-700">
                    {formatCNY(netCny, lang, 0)}
                    {currency !== "CNY" ? ` (${formatMoneyFromCny(netCny, currency, lang)})` : ""}
                  </span>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                {tx(deal.savingsPct, lang)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
