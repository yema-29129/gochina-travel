"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, ClipboardCheck, CreditCard, Maximize2, ShieldAlert } from "lucide-react";
import { L, Lang, t4, tx } from "@/lib/i18n";
import { formatCNY, formatCurrencyAmount, formatExchangeRate, formatJPY, formatKRW } from "@/lib/format";
import { AffiliateBox } from "@/components/AffiliateBox";
import { ShowCard, useShowCard } from "@/components/ShowCard";
import { HelpContactCard } from "@/components/HelpContactCard";
import { JaText } from "@/components/JaText";
import PaymentSetupTutorial from "./PaymentSetupTutorial";

interface Currency {
  code: string;
  symbol: string;
  defaultRate: number; // CNY per 1 unit of home currency
  en: string;
  zh: string;
  quotePerCny?: boolean;
}

const CURRENCIES: Currency[] = [
  { code: "USD", symbol: "$", defaultRate: 7.2, en: "US Dollar (USD)", zh: "美元 (USD)" },
  { code: "EUR", symbol: "€", defaultRate: 7.8, en: "Euro (EUR)", zh: "欧元 (EUR)" },
  { code: "GBP", symbol: "£", defaultRate: 9.15, en: "British Pound (GBP)", zh: "英镑 (GBP)" },
  { code: "AUD", symbol: "A$", defaultRate: 4.75, en: "Australian Dollar (AUD)", zh: "澳元 (AUD)" },
  { code: "CAD", symbol: "C$", defaultRate: 5.25, en: "Canadian Dollar (CAD)", zh: "加元 (CAD)" },
  { code: "JPY", symbol: "¥", defaultRate: 1 / 21, en: "Japanese Yen (JPY)", zh: "日元 (JPY)", quotePerCny: true },
  { code: "KRW", symbol: "₩", defaultRate: 1 / 192, en: "South Korean Won (KRW)", zh: "韩元 (KRW)", quotePerCny: true },
];

const PRESETS = [
  { amount: 18, label: t4("¥18 Metro / Bike", "¥18 地铁/单车", "18元 地下鉄・自転車", "¥18 지하철·공유자전거") },
  { amount: 145, label: t4("¥145 Dim Sum", "¥145 早茶", "145元 飲茶・ランチ", "¥145 딤섬·식사") },
  { amount: 200, label: t4("¥200 Exact Limit", "¥200 刚好免手续费", "200元 手数料無料上限", "¥200 수수료 무료 한도") },
  { amount: 205, label: t4("¥205 Hotpot (Trap!)", "¥205 火锅（触发坑！）", "205元 火鍋（3%の罠！）", "¥205 훠궈 (수수료 주의!)") },
  { amount: 553, label: t4("¥553 Bullet Train", "¥553 高铁票", "553元 新幹線チケット", "¥553 고속열차 표") },
  { amount: 1500, label: t4("¥1,500 Hotel", "¥1,500 酒店房费", "1,500元 ホテル宿泊費", "¥1,500 호텔 숙박비") },
];

const ANTI_LOCK_STORAGE_KEY = "gochina-payment-antilock-v1";

const ANTI_LOCK_ITEMS: { id: string; text: L }[] = [
  {
    id: "dual_cards",
    text: t4(
      "Link 2 different cards (1 Visa + 1 Mastercard) to BOTH Alipay and WeChat Pay so one bank's fraud filter never strands you.",
      "提前在支付宝和微信支付各绑定 2 张不同卡组织的卡（1 张 Visa + 1 张 Mastercard 双卡备份），防单卡风控拦截。",
      "アリペイ・WeChatPayの両方に別ブランドのカード2枚（Visa＋Mastercard等）を事前登録し、1枚ロックされても即切替できるようにする。",
      "알리페이·위챗페이 모두에 서로 다른 브랜드 카드 2장(Visa 1장 + Mastercard 1장)을 미리 등록해 단일 카드 보안 차단에 대비하세요."
    ),
  },
  {
    id: "passport_face",
    text: t4(
      "Complete passport + facial identity verification BEFORE flying to avoid a sudden 30-minute payment freeze mid-trip.",
      "出发前完成护照 + 人脸实名认证（避免落地后刷几笔突然触发 30 分钟付款冻结审核）。",
      "出発前にパスポート＋顔認証の本人確認を完了させておく（現地で突然30分間の決済凍結がかかるのを防ぎます）。",
      "출국 전 여권 + 얼굴 실명 인증을 미리 완료하세요(현지 결제 도중 갑자기 30분 결제 정지가 걸리는 것을 방지합니다)."
    ),
  },
  {
    id: "airport_water",
    text: t4(
      "Right after landing, buy a ¥3–¥5 bottle of water at an airport vending machine to confirm your first scan succeeds.",
      "落地机场后，先在自动售货机或便利店买一瓶水完成首次小额实测，确认通道畅通。",
      "中国空港に到着したら、まず自販機や売店で水（3〜5元）を買って初回決済テストを済ませる。",
      "중국 공항에 도착하자마자 자판기나 편의점에서 생수 한 병을 결제해 첫 스캔이 정상 작동하는지 바로 테스트하세요."
    ),
  },
  {
    id: "tissues_meds",
    text: t4(
      "Pack pocket tissues (many public restrooms lack toilet paper) and basic stomach medicine in your daypack.",
      "随身包常备小包纸巾（部分公共卫生间不提供厕纸）与基础肠胃药，应急超实用。",
      "ポケットティッシュ（公衆トイレに紙がない場合あり）と常備の胃腸薬をデイパックに入れておく。",
      "휴대용 티슈(일부 공중화장실에 휴지 없음)와 기본 상비 배탈약을 데이팩에 챙겨 두세요."
    ),
  },
];

type FtfMode = "zero" | "standard" | "custom";

function computeSplit(p: number): number[] {
  const k = Math.ceil(p / 200);
  if (k <= 1) return [Number(p.toFixed(2))];
  if (k === 2) {
    const p1 = p <= 395 ? 195 : 198;
    const p2 = Number((p - p1).toFixed(2));
    return [p1, p2];
  }
  // k === 3 (400 < p <= 600)
  const p1 = p <= 585 ? 195 : 198;
  const p2 = p <= 585 ? 193 : 197;
  const p3 = Number((p - p1 - p2).toFixed(2));
  return [p1, p2, p3];
}

export default function PaymentFeeCalculator({ lang }: { lang: Lang }) {
  const defaultCode = lang === "ko" ? "KRW" : lang === "ja" ? "JPY" : "USD";
  const defaultCurr = CURRENCIES.find((c) => c.code === defaultCode) ?? CURRENCIES[0];

  const [cny, setCny] = useState<number>(260);
  const [currencyCode, setCurrencyCode] = useState<string>(defaultCurr.code);
  const [rate, setRate] = useState<number>(defaultCurr.defaultRate);
  const [ftfMode, setFtfMode] = useState<FtfMode>(lang === "ko" ? "zero" : "standard");
  const [customFtf, setCustomFtf] = useState<number>(lang === "ja" ? 2.2 : lang === "ko" ? 1.5 : 2.5);
  const [checkedLock, setCheckedLock] = useState<Record<string, boolean>>({});
  const showCard = useShowCard();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(ANTI_LOCK_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") setCheckedLock(parsed);
      }
    } catch {}
  }, []);

  const toggleAntiLock = (id: string) => {
    setCheckedLock((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(ANTI_LOCK_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };
  const checkedCount = ANTI_LOCK_ITEMS.filter((item) => checkedLock[item.id]).length;

  const currency = CURRENCIES.find((c) => c.code === currencyCode) ?? CURRENCIES[0];

  const handleCurrencyChange = (code: string) => {
    setCurrencyCode(code);
    const next = CURRENCIES.find((c) => c.code === code);
    if (next) setRate(next.defaultRate);
  };

  const bankFtfPercent = ftfMode === "zero" ? 0 : ftfMode === "standard" ? 3.0 : customFtf;
  const rBank = bankFtfPercent / 100;

  const calc = useMemo(() => {
    const P = Math.max(0, Number.isFinite(cny) ? cny : 0);
    const E = rate > 0 ? rate : 7.2;
    const rApp = P > 200 ? 0.03 : 0;
    const tApp = P * (1 + rApp);
    const tFinal = tApp * (1 + rBank);
    const tHome = tFinal / E;
    const fWaste = tFinal - P;
    const wastePct = P > 0 ? (fWaste / P) * 100 : 0;
    const appFeeCny = P * rApp;
    const bankFeeCny = tFinal - tApp;
    const dccExtraCny = P * 0.07;
    const splitParts = P > 200 && P <= 600 ? computeSplit(P) : [];
    const k = P > 200 ? Math.ceil(P / 200) : 1;

    return { P, E, rApp, tApp, tFinal, tHome, fWaste, wastePct, appFeeCny, bankFeeCny, dccExtraCny, splitParts, k };
  }, [cny, rate, rBank]);

  const homeEquivalentInput =
    calc.E > 0
      ? currency.quotePerCny
        ? Math.round(calc.P / calc.E)
        : Number((calc.P / calc.E).toFixed(2))
      : 0;

  const openSplitCard = () => {
    const amountsZh = calc.splitParts.map((x) => `${x}元`).join(" + ");
    showCard.show({
      zh: `您好！外国银行卡单笔超过 200 元会被收 3% 手续费，请问可以帮我拆成 ${calc.k} 笔扫码付款吗？（例如：${amountsZh}）非常感谢！`,
      pinyin: `Nín hǎo! Wàiguó yínhángkǎ dānbǐ chāoguò 200 yuán huì bèi shōu 3% shǒuxùfèi, qǐngwèn kěyǐ bāng wǒ chāi chéng ${calc.k} bǐ sǎomǎ fùkuǎn ma? Fēicháng gǎnxiè!`,
      meaning: tx(
        t4(
          `Hello! Foreign cards are charged a 3% fee for single payments over ¥200. Could you please split this into ${calc.k} QR scans (${calc.splitParts.map((x) => `¥${x}`).join(" + ")})? Thank you very much!`,
          `您好！外国银行卡单笔超过 200 元会被收 3% 手续费，请问可以帮我拆成 ${calc.k} 笔扫码付款吗？（${amountsZh}）非常感谢！`,
          `すみません！海外カードは1回200元を超えると3%の手数料がかかるため、${calc.k}回に分けてQR決済させていただいてもよろしいでしょうか？（例：${calc.splitParts.map((x) => `${x}元`).join(" + ")}）よろしくお願いします！`,
          `안녕하세요! 해외 카드는 1회 200위안 초과 시 3% 수수료가 붙어서요. 혹시 ${calc.k}번으로 나누어 QR 결제해도 될까요? (예: ${calc.splitParts.map((x) => `¥${x}`).join(" + ")}) 감사합니다!`
        ),
        lang,
      ),
    });
  };

  return (
    <div className="space-y-6">
      <ShowCard content={showCard.content} close={showCard.close} lang={lang} />

      {/* On /ko, surface the ¥200 Fee Calculator ABOVE the fold before the long visual tutorial */}
      {lang !== "ko" && <PaymentSetupTutorial lang={lang} />}

      {/* Pre-Flight 3-Minute Anti-Lock Checklist */}
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-950 sm:text-base">
            <ClipboardCheck className="h-4 w-4 shrink-0 text-emerald-700" />
            <span>
              {tx(
                t4(
                  "Pre-Flight 3-Minute Anti-Lock Checklist",
                  "出发前 3 分钟防锁卡自检清单",
                  "出発前3分・カード凍結防止チェックリスト",
                  "출국 전 3분 결제 오류·카드 잠금 방지 체크리스트"
                ),
                lang
              )}
            </span>
          </div>
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
            {checkedCount} / {ANTI_LOCK_ITEMS.length}
          </span>
        </div>
        <div className="mt-3 space-y-2">
          {ANTI_LOCK_ITEMS.map((item) => {
            const on = Boolean(checkedLock[item.id]);
            return (
              <label
                key={item.id}
                className={`flex min-h-[44px] cursor-pointer items-start gap-2.5 rounded-lg border px-3 py-2.5 text-xs leading-relaxed transition sm:text-sm ${
                  on
                    ? "border-emerald-400 bg-white text-slate-500 line-through"
                    : "border-emerald-200/80 bg-white/90 text-slate-800 hover:border-emerald-400"
                }`}
              >
                <input
                  type="checkbox"
                  checked={on}
                  onChange={() => toggleAntiLock(item.id)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-600"
                />
                <span>{tx(item.text, lang)}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Locale-Specific Real-World Card & Fraud-Block Rescue Panel */}
      <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5 text-sm text-amber-950">
        <div className="flex items-start gap-2.5">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <div className="space-y-1.5">
            <div className="font-bold">
              {tx(
                t4(
                  "US / Foreign Card Declined at Checkout? (Chase / Amex / Personal QR Rescue)",
                  "刷外卡现场拒付 / 风控锁卡怎么救？（外卡银行 + 个人码现金兜底）",
                  "日本のクレジットカード（JCB・楽天・三井住友NL）決済エラー＆手数料の実態",
                  "한국인 맞춤 결제 매트릭스: 네이버페이·카카오페이 QR & 트래블월렛·트래블로그 팁",
                ),
                lang,
              )}
            </div>
            <p className="text-xs leading-relaxed text-amber-900">
              {tx(
                t4(
                  "1) Link TWO cards from different banks (e.g., Chase Sapphire Visa + Apple Card/Capital One Mastercard) in BOTH Alipay and WeChat Pay—if one bank's fraud filter triggers, switch instantly. 2) Keep your US SIM turned ON (Data Roaming OFF) so bank 3D Secure SMS alerts arrive. 3) Street stalls using personal QR codes CANNOT accept foreign cards—always carry ¥300–¥500 (~$45–$70) cash as backup.",
                  "1）在支付宝和微信同时绑定两张不同银行的外卡（如 Visa + Mastercard），一张触发风控立刻切换；2）保持本国卡开机（关闭数据漫游）接收银行 3D Secure 短信验证码；3）街边小摊若只挂个人收款码无法扫外卡，务必随身备 ¥300–¥500 现金兜底。",
                  "1）JCBカードもAlipay・WeChatPayに登録可能ですが、楽天カードや三井住友NL等は不正検知で一時ロックされることがあります。必ずVisa/Mastercardと2枚持ち（またはWiseデビット併用）を推奨。2）日本のカード会社は別途2.2%〜3.85%の海外事務手数料がかかるため、下の計算機で「手動設定 (%)」を選んで実質コストを確認できます。3）個人QR屋台用に現金300〜500元も携行を。",
                  "1）네이버페이·카카오페이 앱에서 Alipay+ 로고가 있는 중국 가맹점 QR을 바로 결제할 수 있습니다(유니온페이/알리페이플러스 제휴). 단, 소규모 식당·택시까지 100% 커버하려면 알리페이·위챗페이에 트래블월렛·트래블로그·쏠트래블(해외수수료 0%!) 카드를 등록해 두는 것이 가장 확실합니다. 2）건당 200위안 초과 시 3% 수수료가 붙으므로 아래 계산기에서 분할결제 금액을 확인하세요. 3）노점상 개인 QR 대비 현금 300~500위안 지참 필수!",
                ),
                lang,
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Part 3 (Part 1 on /ko): Inputs */}
      <div id="fee-calculator" className={`scroll-mt-28 ${lang === "ko" ? "" : "border-t border-slate-200 pt-8"}`}>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          <CreditCard className="h-3.5 w-3.5" />
          {tx(
            t4(
              "PART 3 · ¥200 FEE & DCC CALCULATOR",
              "第三部分 · 200 元手续费、银行货转费与 DCC 计算器",
              "ステップ3 · 200元手数料・海外事務手数料＆DCC計算ツール",
              "PART 1 · 200위안 수수료·해외결제 수수료 & DCC 계산기"
            ),
            lang
          )}
        </span>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="text-lg font-bold text-slate-900">
          <JaText
            text={tx(
              t4(
                "Bill Amount & Card Settings",
                "账单金额与银行卡费率设置",
                "お会計金額とカード手数料の設定",
                "결제 금액 및 카드 수수료 설정"
              ),
              lang
            )}
            lang={lang}
          />
        </h2>

        {/* Quick presets */}
        <div className="mt-3 flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.amount}
              type="button"
              onClick={() => setCny(p.amount)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                cny === p.amount
                  ? "border-red-600 bg-red-600 text-white"
                  : p.amount === 205
                    ? "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {tx(p.label, lang)}
            </button>
          ))}
        </div>

        {/* Bidirectional currency inputs */}
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-semibold text-slate-800">
              {tx(
                t4("Bill Amount in CNY (¥)", "人民币账单金额 (¥)", "人民元でのお会計金額（元）", "위안화 결제 금액 (¥)"),
                lang
              )}
            </label>
            <input
              type="number"
              min={0}
              step="1"
              value={cny}
              onChange={(e) => setCny(Math.max(0, Number(e.target.value)))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base font-bold text-slate-900 focus:border-red-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-800">
              {tx(
                t4(
                  `Equivalent in ${currency.code} (${currency.symbol})`,
                  `折合外币 ${currency.code} (${currency.symbol})`,
                  `${currency.code === "JPY" ? "日本円換算額（円）" : `${currency.code} 換算額 (${currency.symbol})`}`,
                  `${currency.code} 환산 금액 (${currency.symbol})`
                ),
                lang
              )}
            </label>
            <input
              type="number"
              min={0}
              step="0.01"
              value={homeEquivalentInput}
              onChange={(e) => {
                const v = Math.max(0, Number(e.target.value));
                setCny(Number((v * rate).toFixed(2)));
              }}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base font-bold tabular-nums text-slate-900 focus:border-red-500 focus:outline-none"
            />
            <p className="mt-1 text-xs font-medium tabular-nums text-slate-500">
              {tx(t4("Entered:", "输入读数：", "入力金額：", "입력 금액:"), lang)}{" "}
              <span className="font-semibold text-slate-700">
                {currency.code === "KRW"
                  ? formatKRW(homeEquivalentInput)
                  : formatCurrencyAmount(homeEquivalentInput, currency.code, currency.symbol, lang)}
              </span>
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-800">
              {tx(
                t4("Home Currency & Rate", "本国货币与汇率", "自国通貨と為替レート", "자국 통화 및 환율"),
                lang
              )}
            </label>
            <div className="mt-1.5 flex gap-2">
              <select
                value={currencyCode}
                onChange={(e) => handleCurrencyChange(e.target.value)}
                className="w-32 shrink-0 rounded-lg border border-slate-300 bg-white px-2.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-red-500 focus:outline-none"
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
              {formatExchangeRate(currency.code, rate, lang, currency.quotePerCny)}{" "}
              ({tx(t4("editable", "可手动微调", "編集可", "수정 가능"), lang)})
            </p>
          </div>
        </div>

        {/* Bank FTF Selector */}
        <div className="mt-5 border-t border-slate-100 pt-5">
          <label className="block text-sm font-semibold text-slate-800">
            {tx(
              t4(
                "Your Card's Foreign Transaction Fee (FTF)",
                "您的银行卡境外货转费率（FTF）",
                "ご利用カードの海外事務手数料（FTF）",
                "사용 중인 카드의 해외 결제 수수료 (FTF)"
              ),
              lang
            )}
          </label>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => setFtfMode("zero")}
              className={`rounded-lg border p-3 text-left text-sm transition ${
                ftfMode === "zero"
                  ? "border-emerald-600 bg-emerald-50 text-emerald-950"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <div className="font-bold">0% {tx(t4("Bank Fee", "银行费率", "カード手数料", "카드 수수료"), lang)}</div>
              <div className="text-xs text-slate-500">
                {tx(
                  t4(
                    "Zero-FX Card / Wise / Revolut",
                    "免货转旅行卡 / Wise / Revolut",
                    "海外手数料無料カード / Wise / Revolut",
                    "트래블월렛 · 트래블로그 · 토스 · 쏠트래블"
                  ),
                  lang
                )}
              </div>
            </button>
            <button
              type="button"
              onClick={() => setFtfMode("standard")}
              className={`rounded-lg border p-3 text-left text-sm transition ${
                ftfMode === "standard"
                  ? "border-red-600 bg-red-50 text-red-950"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <div className="font-bold">3.0% {tx(t4("Bank Fee", "银行费率", "カード手数料", "카드 수수료"), lang)}</div>
              <div className="text-xs text-slate-500">
                {tx(
                  t4(
                    "Standard US / UK / EU Bank Card",
                    "普通欧美银行卡默认费率",
                    "一般的なクレジットカードの目安",
                    "일반 신용·체크카드 표준 수수료"
                  ),
                  lang
                )}
              </div>
            </button>
            <button
              type="button"
              onClick={() => setFtfMode("custom")}
              className={`rounded-lg border p-3 text-left text-sm transition ${
                ftfMode === "custom"
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <div className="font-bold">{tx(t4("Custom FTF (%)", "自定义费率 (%)", "手動設定 (%)", "직접 입력 (%)"), lang)}</div>
              <div className={`text-xs ${ftfMode === "custom" ? "text-slate-300" : "text-slate-500"}`}>
                {tx(t4("Slider 0% – 5%", "滑块调节 0% ~ 5%", "0%〜5%で調整", "0% ~ 5% 슬라이더"), lang)}
              </div>
            </button>
          </div>

          {ftfMode === "custom" && (
            <div className="mt-3 flex items-center gap-3 rounded-lg bg-slate-50 p-3">
              <input
                type="range"
                min={0}
                max={5}
                step={0.1}
                value={customFtf}
                onChange={(e) => setCustomFtf(Number(e.target.value))}
                className="flex-1 accent-red-600"
              />
              <span className="w-16 text-right text-sm font-bold text-slate-900">{customFtf.toFixed(1)}%</span>
            </div>
          )}
        </div>
      </div>

      {/* Cost Breakdown */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-medium text-slate-500">
            {tx(
              t4(
                "Alipay / WeChat Charge",
                "支付宝/微信入账总额",
                "Alipay／WeChat 請求額",
                "알리페이 / 위챗페이 결제액"
              ),
              lang
            )}
          </div>
          <div className="mt-1 text-xl font-bold tabular-nums break-words text-slate-900 sm:text-2xl">{formatCNY(calc.tApp, lang, 2)}</div>
          <div className="mt-1 text-xs text-slate-500">
            {calc.rApp > 0
              ? tx(
                  t4(
                    `Includes 3% fee (+¥${calc.appFeeCny.toFixed(2)})`,
                    `含 3% 国际卡费 (+¥${calc.appFeeCny.toFixed(2)})`,
                    `3%の国際カード手数料込み (+${calc.appFeeCny.toFixed(2)}元)`,
                    `3% 해외카드 수수료 포함 (+¥${calc.appFeeCny.toFixed(2)})`
                  ),
                  lang
                )
              : tx(
                  t4(
                    "0% platform fee (≤ ¥200)",
                    "0% 平台手续费（≤ ¥200）",
                    "アプリ手数料 0%（200元以下）",
                    "플랫폼 수수료 0% (¥200 이하)"
                  ),
                  lang
                )}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-medium text-slate-500">
            {tx(
              t4(
                "Final Card Charge (CNY)",
                "发卡行最终扣款（人民币等值）",
                "カード会社からの最終請求（人民元換算）",
                "카드사 최종 청구액 (위안화 환산)"
              ),
              lang
            )}
          </div>
          <div className="mt-1 text-xl font-bold tabular-nums break-words text-slate-900 sm:text-2xl">{formatCNY(calc.tFinal, lang, 2)}</div>
          <div className="mt-1 text-xs text-slate-500">
            {tx(
              t4(
                `Bank FTF ${bankFtfPercent.toFixed(1)}% (+¥${calc.bankFeeCny.toFixed(2)})`,
                `银行货转费 ${bankFtfPercent.toFixed(1)}% (+¥${calc.bankFeeCny.toFixed(2)})`,
                `海外事務手数料 ${bankFtfPercent.toFixed(1)}% (+${calc.bankFeeCny.toFixed(2)}元)`,
                `카드 해외 수수료 ${bankFtfPercent.toFixed(1)}% (+¥${calc.bankFeeCny.toFixed(2)})`
              ),
              lang,
            )}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-medium text-slate-500">
            {tx(
              t4(
                `Final Statement (${currency.code})`,
                `最终外币账单 (${currency.code})`,
                `最終引き落とし目安 (${currency.code === "JPY" ? "日本円" : currency.code})`,
                `최종 외화 청구 예상액 (${currency.code})`
              ),
              lang
            )}
          </div>
          <div className="mt-1 text-xl font-bold tabular-nums break-words text-slate-900 sm:text-2xl">
            {lang === "ja" && currency.code === "JPY" ? "約" : ""}
            {formatCurrencyAmount(calc.tHome, currency.code, currency.symbol, lang)}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            @ {formatExchangeRate(currency.code, calc.E, lang, currency.quotePerCny)}
          </div>
        </div>

        <div
          className={`rounded-xl border p-4 ${
            calc.fWaste > 0 ? "border-red-200 bg-red-50" : "border-emerald-200 bg-emerald-50"
          }`}
        >
          <div className="text-xs font-medium text-slate-600">
            {tx(
              t4(
                "Total Extra Fees Wasted",
                "总共多花的冤枉钱（总损耗）",
                "余分にかかる手数料合計",
                "추가 부담 수수료 합계"
              ),
              lang
            )}
          </div>
          <div className={`mt-1 text-xl font-bold tabular-nums break-words sm:text-2xl ${calc.fWaste > 0 ? "text-red-700" : "text-emerald-700"}`}>
            {lang === "ja" && currency.code === "JPY"
              ? `${formatJPY(calc.fWaste / calc.E, { approx: true, lang })}`
              : formatCNY(calc.fWaste, lang, 2)}
          </div>
          <div className={`mt-1 text-xs font-semibold ${calc.fWaste > 0 ? "text-red-700" : "text-emerald-700"}`}>
            {lang === "ja" && currency.code === "JPY" ? `${calc.fWaste.toFixed(2)}元 · ` : ""}
            {calc.wastePct.toFixed(2)}%{" "}
            {tx(t4("combined loss", "综合损耗率", "合計コスト増", "총 추가 부담률"), lang)}
          </div>
        </div>
      </div>

      {/* Smart Action Engine */}
      {calc.P <= 200 ? (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-5 text-emerald-950">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
            <div className="text-sm">
              <div className="text-base font-bold">
                {tx(
                  t4(
                    "Smart Action: 0% App Fee — Scan Freely!",
                    "最优策略：平台手续费 0% — 直接放心扫！",
                    "おすすめ：アプリ手数料 0% — そのままQR決済でOK！",
                    "추천 전략: 플랫폼 수수료 0% — 편하게 바로 QR 결제하세요!"
                  ),
                  lang
                )}
              </div>
              <p className="mt-1">
                {tx(
                  t4(
                    "Single transactions up to ¥200 have zero Alipay / WeChat Pay international card fees. Pay normally by QR code.",
                    "单笔 200 元人民币以内支付宝与微信均免收 3% 国际卡手续费，直接扫码支付即可。",
                    "1回200元以下のお会計なら、Alipay・WeChat Payともに3%の国際カード手数料は無料です。通常どおりQR決済して問題ありません。",
                    "1회 200위안 이하 결제는 알리페이와 위챗페이 모두 3% 해외 카드 수수료가 면제됩니다. 평소처럼 QR 코드로 결제하시면 됩니다."
                  ),
                  lang,
                )}
              </p>
              {rBank > 0 && (
                <p className="mt-1.5 font-medium text-emerald-900">
                  {tx(
                    t4(
                      `Tip: Your bank still charges ${bankFtfPercent.toFixed(1)}% FTF (¥${(calc.P * rBank).toFixed(2)}). Switching to a 0% FX card like Wise saves ¥${(calc.P * rBank).toFixed(2)} on this bill.`,
                      `提示：您的发卡行仍会收取 ${bankFtfPercent.toFixed(1)}% 货转费（¥${(calc.P * rBank).toFixed(2)}）。换成 Wise 等免货转卡，这笔还能再省 ¥${(calc.P * rBank).toFixed(2)}。`,
                      `ヒント：カード会社側では別途 ${bankFtfPercent.toFixed(1)}% の海外事務手数料（${formatJPY((calc.P * rBank) * 21, { approx: true, lang })}／${(calc.P * rBank).toFixed(2)}元）がかかります。Wiseなどの低コストカードに切り替えると、このお会計だけで ${formatJPY((calc.P * rBank) * 21, { approx: true, lang })} 節約できます。`,
                      `팁: 카드사 해외 결제 수수료 ${bankFtfPercent.toFixed(1)}%(¥${(calc.P * rBank).toFixed(2)})는 별도로 청구됩니다. Wise나 해외 수수료 무료 여행 카드를 쓰면 이번 결제에서 ¥${(calc.P * rBank).toFixed(2)}를 더 아낄 수 있어요.`
                    ),
                    lang,
                  )}
                </p>
              )}
            </div>
          </div>
        </div>
      ) : calc.P <= 600 ? (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />
            <div className="flex-1 text-sm">
              <div className="text-base font-bold">
                {tx(
                  t4(
                    `Smart Action: Politely Split into ${calc.k} Scans (Save ¥${calc.appFeeCny.toFixed(2)})`,
                    `最优策略：礼貌请收银员拆成 ${calc.k} 笔 ≤200 元扫码（立省 ¥${calc.appFeeCny.toFixed(2)}）`,
                    `おすすめ：店員さんに ${calc.k} 回に分けて決済をお願いする（${formatJPY(calc.appFeeCny * 21, { approx: true, lang })}／${calc.appFeeCny.toFixed(2)}元 節約）`,
                    `추천 전략: 직원에게 ${calc.k}번으로 나누어 결제 요청하기 (¥${calc.appFeeCny.toFixed(2)} 절약)`
                  ),
                  lang,
                )}
              </div>
              <p className="mt-1">
                {tx(
                  t4(
                    `Because ¥${calc.P.toFixed(2)} exceeds ¥200, Alipay/WeChat charges 3% on the ENTIRE bill (not just the amount over ¥200). Ask the cashier to split it into ${calc.k} non-round amounts under ¥200 (avoiding exact ¥200 repeats lowers fraud-flag risk):`,
                    `因为 ¥${calc.P.toFixed(2)} 超过 200 元，支付宝/微信会按整笔金额收 3%（不是只按超出部分收）。礼貌请收银员拆成 ${calc.k} 笔非整 200 元的金额（避免连续死板的整 200 元可降低风控概率）：`,
                    `${calc.P.toFixed(0)}元は200元を超えているため、超過分だけでなく全額に対して3%の手数料がかかります。200元ちょうどの連続決済は不正検知にかかりやすいため、以下のように端数をつけた ${calc.k} 回に分けてもらうのがコツです：`,
                    `¥${calc.P.toFixed(2)}는 200위안을 초과하므로 초과분이 아닌 전체 금액에 3% 수수료가 부과됩니다. 딱 200위안씩 연속 결제하면 카드 보안 차단에 걸릴 수 있으니, 아래처럼 200위안 미만으로 금액을 조금 다르게 나누어 ${calc.k}회 결제해 보세요:`
                  ),
                  lang,
                )}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {calc.splitParts.map((part, idx) => (
                  <span
                    key={idx}
                    className="rounded-lg border border-amber-300 bg-white px-3 py-1 text-sm font-bold text-slate-900"
                  >
                    #{idx + 1}: {formatCNY(part, lang, 2)}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={openSplitCard}
                className="mt-3 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
              >
                <Maximize2 className="h-4 w-4" />
                {tx(
                  t4(
                    "Show Full-Screen Chinese Split-Bill Card to Cashier",
                    "一键弹出给收银员看的中文拆单请求卡",
                    "店員に見せる中国語「分割決済お願いカード」を表示",
                    "직원에게 보여줄 중국어 분할 결제 요청 카드 열기"
                  ),
                  lang
                )}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-red-300 bg-red-50 p-5 text-red-950">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-red-600" />
            <div className="text-sm">
              <div className="text-base font-bold text-red-800">
                {tx(
                  t4(
                    "🚨 Anti-Fraud Warning: Do NOT Split into 4+ Consecutive Scans!",
                    "🚨 反风控红色警告：千万不要在收银台连续拆成 ≥4 笔小额连扫！",
                    "🚨 不正検知アラート：4回以上の連続分割スキャンは厳禁！",
                    "🚨 보안 차단 주의: 4회 이상 연속 분할 결제는 절대 피하세요!"
                  ),
                  lang,
                )}
              </div>
              <p className="mt-1">
                {tx(
                  t4(
                    "Making 4+ rapid ~¥200 scans at the same merchant has a 90% chance of triggering Alipay or your home bank's anti-fraud card lock!",
                    "短时间内在同一商户连续多笔接近 200 元的交易，有 90% 的概率触发支付宝及海外银行盗刷风控锁卡！",
                    "同じお店で短時間に200元前後の決済を4回以上繰り返すと、Alipayやカード会社の不正利用検知システムが作動し、カードがロックされる可能性が非常に高くなります！",
                    "같은 매장에서 짧은 시간에 200위안 안팎의 결제를 4번 이상 연속으로 하면, 알리페이나 해외 카드사의 부정 결제 탐지 시스템에 걸려 카드가 정지될 확률이 매우 높습니다!"
                  ),
                  lang,
                )}
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>
                  {tx(
                    t4(
                      "For hotels & high-speed trains: book online on Trip.com with your foreign card (no 3% QR scan fee).",
                      "酒店房费与长途高铁票：直接在线上 Trip.com 用外卡支付（无 3% 扫码手续费）。",
                      "ホテルや高速鉄道：Trip.comで海外カードを使って事前オンライン決済すれば、3%のQR手数料はかかりません。",
                      "호텔 및 고속열차: Trip.com에서 해외 카드로 온라인 사전 결제하면 3% QR 수수료가 붙지 않습니다."
                    ),
                    lang,
                  )}
                </li>
                <li>
                  {tx(
                    t4(
                      "For malls, electronics (e.g. DJI) & 5-star hotel desks: tap or insert your physical Visa/Mastercard on the POS terminal, and ALWAYS choose CNY on the screen (reject DCC home-currency conversion!).",
                      "大商场买数码产品或五星酒店前台：直接插/刷实体 Visa/Mastercard 卡走 POS 机，并在屏幕弹窗时务必选择人民币 CNY 结算（坚决拒绝 DCC 本币转换！）。",
                      "大型モール・家電（DJIなど）・5つ星ホテルのフロント：クレジットカードの実物でタッチまたは差し込み決済し、端末画面では必ず「CNY（人民元）」を選んでください（自国通貨建てDCCは拒否！）。",
                      "대형 쇼핑몰, 전자제품(DJI 등), 5성급 호텔 프런트: 실물 Visa/Mastercard 카드를 단말기에 직접 결제하고, 화면에서 결제 통화를 물으면 반드시 위안화(CNY)를 선택하세요 (자국 통화 DCC 거절!)."
                    ),
                    lang,
                  )}
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* DCC Warning Box */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
        <div className="flex items-center gap-2 font-bold text-slate-900">
          <CreditCard className="h-4 w-4 text-red-600" />
          {tx(
            t4(
              "Beware the DCC Exchange Rate Trap (~7% Extra Markup)",
              "警惕 POS 机与 ATM 的 DCC 汇率刺客（多扣约 7%）",
              "ATM・カード端末の「DCC（自国通貨建て決済）」の罠に注意（約7%割高）",
              "ATM·카드 단말기의 DCC(자국 통화 결제) 함정 주의 (약 7% 손해)"
            ),
            lang
          )}
        </div>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          {tx(
            t4(
              `If an ATM or hotel POS machine asks "Pay in ${currency.code} or CNY?", ALWAYS pick CNY (Decline Conversion). Choosing ${currency.code} lets the terminal add ~7% markup (an extra ~¥${calc.dccExtraCny.toFixed(2)} on this bill).`,
              `如果在 ATM 取现或酒店 POS 机刷卡时屏幕问“按 ${currency.code} 还是 CNY 结算？”，永远选人民币 CNY（拒绝转换）。选 ${currency.code} 会被终端加收约 7% 汇率差（按本笔金额约多花 ¥${calc.dccExtraCny.toFixed(2)}）。`,
              `ATMやホテルの決済端末で「${currency.code === "JPY" ? "日本円（JPY）" : currency.code} と 人民元（CNY）のどちらで決済しますか？」と聞かれたら、必ず「CNY（現地通貨・換算しない）」を選択してください。自国通貨を選ぶと約7%の不利なレートが上乗せされます（今回の金額だと${formatJPY(calc.dccExtraCny * 21, { approx: true, lang })}／約${calc.dccExtraCny.toFixed(2)}元の損）。`,
              `ATM이나 호텔 단말기에서 "${currency.code}로 결제할까요, CNY로 결제할까요?"라고 물으면 무조건 CNY(현지 통화 결제 / 환전 거절)를 선택하세요. ${currency.code}를 고르면 약 7%의 추가 환전 수수료가 붙습니다 (이번 금액 기준 약 ¥${calc.dccExtraCny.toFixed(2)} / ${formatKRW(calc.dccExtraCny * 192)} 손해).`
            ),
            lang,
          )}
        </p>
      </div>

      {lang === "ko" ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 text-sm text-emerald-950">
          <div className="font-bold">한국 여행자 추천 결제 조합: 트래블월렛·트래블로그 + 네이버페이·카카오페이</div>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-emerald-900">
            <li>
              <strong>알리페이 + 트래블월렛 / 트래블로그 / 쏠트래블 / 토스 체크카드</strong>: 카드사 해외 결제 수수료 0%! 건당 200위안 이하 결제 시 총 수수료 0원으로 가장 유리합니다.
            </li>
            <li>
              <strong>네이버페이 · 카카오페이 QR</strong>: Alipay+ 가맹점에서는 한국 앱 그대로 위안화 스캔 결제가 가능하며, 시즌별 포인트 적립 이벤트도 자주 진행됩니다.
            </li>
            <li>
              <strong>200위안 초과 시 팁</strong>: 식당·쇼핑에서 200위안~600위안 결제 시 위 분할결제 요청 카드를 보여주면 알리페이 3% 수수료를 깔끔하게 아낄 수 있습니다.
            </li>
          </ul>
        </div>
      ) : (
        <AffiliateBox id="wise" lang={lang} />
      )}

      {/* For /ko, render the step-by-step setup tutorial right below the calculator as PART 2 & PART 3 */}
      {lang === "ko" && <PaymentSetupTutorial lang={lang} startPart={2} />}

      <HelpContactCard lang={lang} context="payment" />
    </div>
  );
}
