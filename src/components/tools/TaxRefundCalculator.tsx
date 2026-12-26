"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Info, Receipt } from "lucide-react";
import { Lang, t4, tx } from "@/lib/i18n";
import { formatCNY, formatCurrencyAmount, formatExchangeRate } from "@/lib/format";
import { ShoppingDealsCompactStrip } from "@/components/ShoppingDealsSection";

type TaxTier = "standard_11" | "reduced_8";

interface Currency {
  code: string;
  symbol: string;
  /** CNY per 1 unit of foreign currency (e.g. 1 USD = 7.2 CNY) */
  defaultRate: number;
  /** If true (KRW / JPY), display & edit as "1 CNY = X KRW/JPY" for native intuition */
  quotePerCny?: boolean;
}

const CURRENCIES: Currency[] = [
  { code: "USD", symbol: "$", defaultRate: 7.2 },
  { code: "KRW", symbol: "₩", defaultRate: 1 / 192, quotePerCny: true },
  { code: "JPY", symbol: "¥", defaultRate: 1 / 21, quotePerCny: true },
  { code: "EUR", symbol: "€", defaultRate: 7.8 },
  { code: "GBP", symbol: "£", defaultRate: 9.15 },
  { code: "AUD", symbol: "A$", defaultRate: 4.75 },
  { code: "CAD", symbol: "C$", defaultRate: 5.25 },
];

const PRESETS = [
  { amount: 180, label: t4("¥180 Below Min", "¥180 未满起退额", "180元（最低額未満）", "¥180 최소 금액 미달") },
  { amount: 500, label: t4("¥500 Clothing", "¥500 服装鞋包", "500元（衣類・バッグ）", "¥500 의류·신발·가방") },
  { amount: 1500, label: t4("¥1,500 Silk / Gifts", "¥1,500 丝绸/礼品", "1,500元（シルク・土産）", "¥1,500 실크·기념품") },
  { amount: 3999, label: t4("¥3,999 DJI Pocket 3", "¥3,999 大疆 Pocket 3", "3,999元（DJI Pocket 3）", "¥3,999 DJI Pocket 3") },
  { amount: 12000, label: t4("¥12,000 Luxury / Watch", "¥12,000 腕表/奢侈品", "12,000元（高級品・時計）", "¥12,000 명품·시계") },
];

export default function TaxRefundCalculator({ lang }: { lang: Lang }) {
  const defaultCode = lang === "ko" ? "KRW" : lang === "ja" ? "JPY" : "USD";
  const defaultCurrencyObj = CURRENCIES.find((c) => c.code === defaultCode) ?? CURRENCIES[0];

  const [amount, setAmount] = useState<number>(3999);
  const [tier, setTier] = useState<TaxTier>("standard_11");
  const [currencyCode, setCurrencyCode] = useState<string>(defaultCurrencyObj.code);
  const [rate, setRate] = useState<number>(defaultCurrencyObj.defaultRate);

  const currency = CURRENCIES.find((c) => c.code === currencyCode) ?? CURRENCIES[0];

  const handleCurrencyChange = (code: string) => {
    setCurrencyCode(code);
    const next = CURRENCIES.find((c) => c.code === code);
    if (next) setRate(next.defaultRate);
  };

  const calc = useMemo(() => {
    const M = Math.max(0, Number.isFinite(amount) ? amount : 0);
    const E = rate > 0 ? rate : 7.2;
    const rRefund = tier === "standard_11" ? 0.11 : 0.08;
    const rAgency = 0.02;
    const belowMin = M < 200;
    const remainingToMin = belowMin ? Number((200 - M).toFixed(2)) : 0;
    const rGross = belowMin ? 0 : M * rRefund;
    const fAgency = belowMin ? 0 : M * rAgency;
    const rNet = belowMin ? 0 : rGross - fAgency;
    const rNetHome = rNet / E;
    const netRatePct = (rRefund - rAgency) * 100;

    return { M, E, rRefund, belowMin, remainingToMin, rGross, fAgency, rNet, rNetHome, netRatePct };
  }, [amount, tier, rate]);

  return (
    <div className="space-y-6">
      {/* Inputs */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="text-lg font-bold text-slate-900">
          {tx(
            t4(
              "Same-Day Shopping Amount at One Tax-Free Store",
              "同一天在同一家退税商店的含税消费金额",
              "同じ免税対象店舗での当日合計購入額（税込）",
              "같은 면세 매장에서 당일 구매한 총액 (세금 포함)"
            ),
            lang
          )}
        </h2>

        {/* Quick presets */}
        <div className="mt-3 flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.amount}
              type="button"
              onClick={() => setAmount(p.amount)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                amount === p.amount
                  ? "border-red-600 bg-red-600 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {tx(p.label, lang)}
            </button>
          ))}
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-semibold text-slate-800">
              {tx(
                t4(
                  "Total Receipt Amount in CNY (¥)",
                  "含税消费总金额（人民币 ¥）",
                  "レシート合計金額（人民元・元）",
                  "영수증 총 결제 금액 (위안화 ¥)"
                ),
                lang
              )}
            </label>
            <input
              type="number"
              min={0}
              step="1"
              value={amount}
              onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base font-bold text-slate-900 focus:border-red-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-800">
              {tx(
                t4(
                  "Display Home Currency & Rate",
                  "外币折算参考汇率",
                  "換算表示通貨と為替レート",
                  "환산 통화 및 참고 환율"
                ),
                lang
              )}
            </label>
            <div className="mt-1.5 flex gap-2">
              <select
                value={currencyCode}
                onChange={(e) => handleCurrencyChange(e.target.value)}
                className="w-28 rounded-lg border border-slate-300 bg-white px-2.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-red-500 focus:outline-none"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} {c.code === "JPY" && lang === "ja" ? "円" : c.symbol}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={0.01}
                step={currency.code === "JPY" ? "0.1" : currency.quotePerCny ? "1" : "0.01"}
                value={
                  currency.code === "JPY"
                    ? Number((1 / rate).toFixed(1))
                    : currency.quotePerCny
                      ? Math.round(1 / rate)
                      : Number(rate.toFixed(2))
                }
                onChange={(e) => {
                  const v = Math.max(0.01, Number(e.target.value));
                  setRate(currency.quotePerCny ? 1 / v : v);
                }}
                aria-label="Exchange rate"
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-red-500 focus:outline-none"
              />
            </div>
            <p className="mt-1 text-xs text-slate-500">
              {formatExchangeRate(currency.code, rate, lang, currency.quotePerCny)}
            </p>
          </div>
        </div>

        {/* Category / Rate Tier */}
        <div className="mt-5 border-t border-slate-100 pt-5">
          <label className="block text-sm font-semibold text-slate-800">
            {tx(
              t4(
                "Item Category & Tax Refund Rate",
                "商品类别与退税率档位",
                "商品カテゴリーと還付率",
                "상품 분류 및 환급률"
              ),
              lang
            )}
          </label>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setTier("standard_11")}
              className={`rounded-lg border p-3.5 text-left transition ${
                tier === "standard_11"
                  ? "border-red-600 bg-red-50 text-red-950"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <div className="text-sm font-bold">
                {tx(
                  t4(
                    "11% Refund Rate (~9% Net Take-Home)",
                    "11% 退税档（实拿约 9%）",
                    "還付率 11%（実質受取 約9%）",
                    "11% 환급 구간 (실수령 약 9%)"
                  ),
                  lang
                )}
              </div>
              <div className="mt-0.5 text-xs text-slate-500">
                {tx(
                  t4(
                    "Most goods: electronics, DJI drones, clothing, shoes, bags, cosmetics, watches, jewelry, silk & porcelain.",
                    "绝大多数商品：电子数码、大疆无人机、服装鞋包、美妆、手表首饰、丝绸瓷器。",
                    "大半の商品：家電・ガジェット、DJI製品、衣類・靴・バッグ、コスメ、時計・宝飾品、シルク・陶磁器など。",
                    "대부분의 일반 상품: 전자기기, DJI 드론·카메라, 의류·신발·가방, 화장품, 시계·주얼리, 실크·도자기 등."
                  ),
                  lang,
                )}
              </div>
            </button>

            <button
              type="button"
              onClick={() => setTier("reduced_8")}
              className={`rounded-lg border p-3.5 text-left transition ${
                tier === "reduced_8"
                  ? "border-red-600 bg-red-50 text-red-950"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <div className="text-sm font-bold">
                {tx(
                  t4(
                    "8% Refund Rate (~6% Net Take-Home)",
                    "8% 退税档（实拿约 6%）",
                    "還付率 8%（実質受取 約6%）",
                    "8% 환급 구간 (실수령 약 6%)"
                  ),
                  lang
                )}
              </div>
              <div className="mt-0.5 text-xs text-slate-500">
                {tx(
                  t4(
                    "9%-VAT items: certain processed agricultural foods, books & publications.",
                    "适用 9% 增值税率的特定商品：部分农产品加工食品、书报等。",
                    "増値税率9%の対象品目：一部の農産加工食品、書籍・出版物など。",
                    "부가가치세 9% 적용 품목: 일부 농산물 가공식품, 도서 및 출판물 등."
                  ),
                  lang,
                )}
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Below ¥200 Prompt OR Calculation Results */}
      {calc.belowMin ? (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />
            <div className="text-sm">
              <div className="text-base font-bold">
                {tx(
                  t4(
                    `Only ¥${calc.remainingToMin.toFixed(2)} more to unlock the ¥200 minimum tax refund!`,
                    `还差 ¥${calc.remainingToMin.toFixed(2)} 即可达到 ¥200 人民币最低起退门槛！`,
                    `あと ${calc.remainingToMin.toFixed(0)}元 の購入で免税対象（最低200元）になります！`,
                    `¥${calc.remainingToMin.toFixed(2)}만 더 구매하시면 최소 환급 기준(200위안)을 충족해요!`
                  ),
                  lang,
                )}
              </div>
              <p className="mt-1">
                {tx(
                  t4(
                    "China's 2026 tax-refund minimum is ¥200 spent at the same store on the same day. Add a pair of socks or a small souvenir to unlock the refund on your entire receipt!",
                    "2026 年离境退税起退点为同一退税商店同日满 200 元人民币。顺手再凑一双袜子或一盒纪念品，就能退整张小票的税！",
                    "2026年現在、中国の免税対象は同じ店舗で当日合計200元以上のお買い物から。靴下やお土産を少し買い足せば、レシート全体が還付対象になります！",
                    "2026년 기준 중국 출국 택스 리펀 최소 금액은 동일 매장 당일 합산 200위안입니다. 양말이나 작은 기념품을 하나 더 담아 영수증 전체 금액에 대해 환급받아 보세요!"
                  ),
                  lang,
                )}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="text-xs font-medium text-slate-500">
                {tx(
                  t4(
                    `Gross VAT Refund (${(calc.rRefund * 100).toFixed(0)}%)`,
                    `应退增值税额（毛退税 ${(calc.rRefund * 100).toFixed(0)}%）`,
                    `増値税還付額（手数料控除前 ${(calc.rRefund * 100).toFixed(0)}%）`,
                    `부가가치세 환급액 (수수료 공제 전 ${(calc.rRefund * 100).toFixed(0)}%)`
                  ),
                  lang
                )}
              </div>
              <div className="mt-1 text-2xl font-bold text-slate-900">{formatCNY(calc.rGross, lang, 2)}</div>
              <div className="mt-1 text-xs text-slate-500">
                {formatCNY(calc.M, lang, 2)} × {(calc.rRefund * 100).toFixed(0)}%
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="text-xs font-medium text-slate-500">
                {tx(
                  t4(
                    "Est. Agency Handling Fee (~2%)",
                    "退税代理机构手续费（约 2%）",
                    "還付代理手数料の目安（約2%）",
                    "환급 대행사 수수료 (약 2%)"
                  ),
                  lang
                )}
              </div>
              <div className="mt-1 text-2xl font-bold text-slate-700">-{formatCNY(calc.fAgency, lang, 2)}</div>
              <div className="mt-1 text-xs text-slate-500">
                {tx(
                  t4(
                    "Exact rate posted at departure port",
                    "具体以各口岸代理机构公示为准",
                    "正確な料率は出国空港の窓口案内をご確認ください",
                    "정확한 수수료율은 출국 공항 대행사 안내를 따릅니다"
                  ),
                  lang
                )}
              </div>
            </div>

            <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4">
              <div className="text-xs font-semibold text-emerald-800">
                {tx(
                  t4(
                    `Net Cash / Alipay Refund (~${calc.netRatePct.toFixed(0)}%)`,
                    `最终实拿净退税额（约 ${calc.netRatePct.toFixed(0)}%）`,
                    `実質受取額・現金／Alipay（約 ${calc.netRatePct.toFixed(0)}%）`,
                    `최종 실수령액 · 현금/알리페이 (약 ${calc.netRatePct.toFixed(0)}%)`
                  ),
                  lang
                )}
              </div>
              <div className="mt-1 text-2xl font-bold text-emerald-800">{formatCNY(calc.rNet, lang, 2)}</div>
              <div className="mt-1 text-sm font-semibold text-emerald-700">
                {lang === "ja" ? "約" : "≈ "}
                {formatCurrencyAmount(calc.rNetHome, currency.code, currency.symbol, lang)}
                {currency.code !== "KRW" && currency.code !== "JPY" ? ` ${currency.code}` : ""}
              </div>
            </div>
          </div>

          {/* Customs Inspection Notice: <= 10,000 vs > 10,000 */}
          {calc.M <= 10000 ? (
            <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-5 text-emerald-950">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
                <div className="text-sm">
                  <div className="text-base font-bold">
                    {tx(
                      t4(
                        "✅ Eligible for 2026 Paperless E-Refund & Fast Customs Check (≤ ¥10,000)",
                        "✅ 适用 2026 年电子无纸化及智能抽检便利政策（≤ ¥10,000）",
                        "✅ 2026年ペーパーレス電子還付＆簡易税関確認の対象（10,000元以下）",
                        "✅ 2026년 전자 무서류 환급 및 간편 세관 확인 대상 (¥10,000 이하)"
                      ),
                      lang,
                    )}
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    <li>
                      {tx(
                        t4(
                          "You must depart Mainland China within 90 days of the purchase date, and items must remain unused and sealed.",
                          "离境日须在购买日后 90 天内，且所购退税商品须保持未启用、未消费状态。",
                          "購入日から90日以内に中国本土を出国する必要があり、商品は未使用・未開封の状態を保ってください。",
                          "구매일로부터 90일 이내에 중국 본토를 출국해야 하며, 환급 대상 상품은 미사용·미개봉 상태여야 합니다."
                        ),
                        lang,
                      )}
                    </li>
                    <li>
                      {tx(
                        t4(
                          "If you used in-store 'Instant Tax Refund' (即买即退) and already received cash/Alipay, you MUST still complete customs verification at the airport BEFORE checking in your luggage — otherwise your credit card pre-authorization deposit will be charged back!",
                          "若在商场办理了「即买即退」提前领了钱，去机场值机托运行李前，仍须先去海关退税柜台/终端完成出境核销，否则信用卡预授权担保金会被扣回！",
                          "店舗で「即時還付（即买即退）」を利用して先に受け取った場合でも、空港で荷物を預ける前に必ず税関カウンターまたは専用端末で出国確認を済ませてください。手続きを忘れるとクレジットカードの仮押さえ分が引き落とされます！",
                          "매장에서 '즉시 환급(即买即退)'으로 미리 환급받았더라도, 공항에서 수하물을 부치기 전에 반드시 세관 환급 카운터나 단말기에서 출국 확인을 완료해야 합니다. 누락 시 신용카드 가승인 보증금이 청구됩니다!"
                        ),
                        lang,
                      )}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />
                <div className="text-sm">
                  <div className="text-base font-bold">
                    {tx(
                      t4(
                        "High-Value Purchase Notice (> ¥10,000): Allow Extra Time at Airport Customs",
                        "大额退税提醒（> ¥10,000）：请为机场海关人工查验预留充足时间",
                        "高額購入の注意点（10,000元超）：空港税関での対面確認に余裕を持ってお出かけください",
                        "고액 환급 안내 (¥10,000 초과): 공항 세관 대면 심사를 위해 시간을 넉넉히 잡으세요"
                      ),
                      lang,
                    )}
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    <li>
                      {tx(
                        t4(
                          "Purchases over ¥10,000 require standard in-person customs inspection of the unused goods, receipts, and tax-refund form BEFORE checking in your bags.",
                          "单笔超过 10,000 元人民币的购物需在机场托运行李前接受海关人工实物查验（核对未拆封商品、发票及退税申请单）。",
                          "1回10,000元を超えるお買い物では、受託手荷物を預ける前に税関職員による実物確認（未開封の商品・領収書・還付申請書）が必要です。",
                          "1만 위안을 초과하는 구매 건은 공항 수하물 위탁 전에 세관 직원의 실물 검사(미개봉 상품, 영수증, 환급 신청서 대조)가 필요합니다."
                        ),
                        lang,
                      )}
                    </li>
                    <li>
                      {tx(
                        t4(
                          "Departure must be within 90 days of purchase. High-value refunds over the cash cap are disbursed via Alipay or bank transfer.",
                          "离境日须在购买日后 90 天内；超出单日现金退税上限的部分将通过支付宝或银行转账发放。",
                          "購入日から90日以内の出国が条件です。現金還付の上限を超える金額は、Alipayまたは銀行振込での受け取りとなります。",
                          "구매일로부터 90일 이내 출국이 원칙이며, 현금 환급 한도를 초과하는 금액은 알리페이 또는 계좌 이체로 지급됩니다."
                        ),
                        lang,
                      )}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* Popular ¥200+ Tax-Refund Buys */}
      <ShoppingDealsCompactStrip lang={lang} />

      {/* Quick Reminder Card */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs leading-relaxed text-slate-600">
        <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
          <Receipt className="h-4 w-4 text-red-600" />
          {tx(
            t4(
              "Always Bring Your Physical Passport When Shopping",
              "购物退税务必携带护照原件",
              "免税ショッピングの際は必ずパスポート原本を持参",
              "면세 쇼핑 시 반드시 여권 원본을 지참하세요"
            ),
            lang
          )}
        </div>
        <p className="mt-1">
          {tx(
            t4(
              "Look for the blue 'TAX FREE' logo at major malls, Apple/DJI flagship stores, and department stores. Show your physical passport at checkout and ask for the Tax Refund Application Form (离境退税申请单).",
              "认准大型商场、苹果/大疆官方旗舰店及百货公司的蓝色「TAX FREE」标识。结账时出示护照原件，请店员开具《离境退税申请单》与增值税发票。",
              "大型ショッピングモールやApple・DJI直営店、百貨店にある青い「TAX FREE」マークが目印です。お会計時にパスポート原本を提示し、「離境退税申請単（免税申請書）」と領収書（発票）の発行を依頼してください。",
              "대형 쇼핑몰, 애플·DJI 공식 스토어, 백화점의 파란색 'TAX FREE' 표지를 확인하세요. 결제 시 여권 원본을 제시하고 출국 세금 환급 신청서(离境退税申请单)와 영수증 발급을 요청하시면 됩니다."
            ),
            lang,
          )}
        </p>
      </div>
    </div>
  );
}
