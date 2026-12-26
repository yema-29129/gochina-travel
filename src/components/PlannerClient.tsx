"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bell, Building2, Check, Copy, Printer, Share2, ShieldCheck, TrainFront, Wallet } from "lucide-react";
import { href, Lang, L, t4, tx } from "@/lib/i18n";
import { DURATIONS, Duration, getItinerary, STYLES, TravelStyle } from "@/data/itineraries";
import { UI } from "@/data/ui";
import { GlobalCurrency, useCurrency } from "@/components/CurrencyContext";
import { EmailChecklistCard } from "@/components/EmailChecklistCard";
import { LeadInquiryForm } from "@/components/LeadInquiryForm";

type PlanCurrency = GlobalCurrency;

const CURRENCY_META: Record<PlanCurrency, { symbol: string; perCny: number }> = {
  USD: { symbol: "$", perCny: 0.138 },
  EUR: { symbol: "€", perCny: 0.128 },
  JPY: { symbol: "¥", perCny: 21.0 },
  KRW: { symbol: "₩", perCny: 192.0 },
  CNY: { symbol: "¥", perCny: 1.0 },
};

function defaultPlanCurrency(lang: Lang): PlanCurrency {
  if (lang === "ko") return "KRW";
  if (lang === "ja") return "JPY";
  if (lang === "zh") return "CNY";
  return "USD";
}

function formatBudgetRange(rawBudget: string, currency: PlanCurrency, lang: Lang): string {
  const m = rawBudget.match(/([\d,]+)\s*[–—~-]\s*([\d,]+)/);
  if (!m) return rawBudget;
  const lowCny = Number(m[1].replace(/,/g, ""));
  const highCny = Number(m[2].replace(/,/g, ""));
  if (!lowCny || !highCny) return rawBudget;
  const note = tx(
    t4("excl. int'l flights", "不含国际机票", "国際線航空券別", "국제선 항공권 제외"),
    lang
  );
  if (currency === "CNY") {
    if (lang === "ja") {
      const jpyLow = Math.round((lowCny * 21) / 1000) * 1000;
      const jpyHigh = Math.round((highCny * 21) / 1000) * 1000;
      return `${lowCny.toLocaleString("en-US")}〜${highCny.toLocaleString("en-US")}元（約${jpyLow.toLocaleString("en-US")}〜${jpyHigh.toLocaleString("en-US")}円・${note}）`;
    }
    if (lang === "ko") {
      const krwLow = Math.round((lowCny * 192) / 10000) * 10000;
      const krwHigh = Math.round((highCny * 192) / 10000) * 10000;
      return `¥${lowCny.toLocaleString("en-US")}–¥${highCny.toLocaleString("en-US")} (약 ₩${krwLow.toLocaleString("en-US")}–₩${krwHigh.toLocaleString("en-US")} · ${note})`;
    }
    const usdLow = Math.round((lowCny * 0.138) / 10) * 10;
    const usdHigh = Math.round((highCny * 0.138) / 10) * 10;
    return `¥${lowCny.toLocaleString("en-US")}–¥${highCny.toLocaleString("en-US")} (~$${usdLow.toLocaleString("en-US")}–$${usdHigh.toLocaleString("en-US")} USD · ${note})`;
  }
  const { symbol, perCny } = CURRENCY_META[currency];
  const roundStep = currency === "KRW" ? 10000 : currency === "JPY" ? 1000 : 10;
  const lowVal = Math.round((lowCny * perCny) / roundStep) * roundStep;
  const highVal = Math.round((highCny * perCny) / roundStep) * roundStep;
  if (lang === "ja" && currency === "JPY") {
    return `約${lowVal.toLocaleString("en-US")}〜${highVal.toLocaleString("en-US")}円（${lowCny.toLocaleString("en-US")}〜${highCny.toLocaleString("en-US")}元・${note}）`;
  }
  const suffix = currency === "KRW" || currency === "JPY" ? "" : ` ${currency}`;
  return `${symbol}${lowVal.toLocaleString("en-US")}–${symbol}${highVal.toLocaleString("en-US")}${suffix} (${lang === "ja" ? `${lowCny.toLocaleString("en-US")}〜${highCny.toLocaleString("en-US")}元` : `¥${lowCny.toLocaleString("en-US")}–¥${highCny.toLocaleString("en-US")}`} · ${note})`;
}

const U = {
  step1: t4("1. Trip length", "1. 行程天数", "1. 旅行日数", "1. 여행 기간"),
  step2: t4("2. Travel style", "2. 旅行偏好", "2. 旅のスタイル", "2. 여행 스타일"),
  transport: t4("Transport:", "交通：", "移動：", "교통:"),
  tip: t4("Tip:", "贴士：", "ワンポイント：", "꿀팁:"),
  budgetLabel: t4("Estimated budget (per person)", "预估预算（人均）", "予算目安（1名あたり）", "예상 예산 (1인 기준)"),
  visaLabel: t4("Visa / 240h transit fit", "签证 / 240 小时过境适配", "ビザ案内（日本パスポート）", "비자 안내 (대한민국 여권)"),
  cityGuide: t4("City guide", "城市指南", "都市ガイド", "도시 가이드"),
  checkVisa: t4("Verify visa eligibility", "验证免签资格", "ビザ免除条件を確認", "무비자 자격 확인"),
  ticketAlarm: t4("Set ticket release alarms", "设置放票闹钟", "チケット発売アラームを設定", "티켓 오픈 알람 설정"),
};

export function PlannerClient({ lang }: { lang: Lang }) {
  const T = (l: L) => tx(l, lang);
  const t = UI[lang];
  const [duration, setDuration] = useState<Duration>(lang === "ko" || lang === "ja" ? 4 : 8);
  const [style, setStyle] = useState<TravelStyle>("classics");
  const { currency, setCurrency } = useCurrency();
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    try {
      const sp = new URLSearchParams(window.location.search);
      const d = Number(sp.get("d"));
      const s = sp.get("s") as TravelStyle | null;
      if ([3, 4, 5, 8, 12, 14].includes(d)) setDuration(d as Duration);
      if (s && ["classics", "food", "nature", "modern"].includes(s)) setStyle(s);
    } catch {}
  }, []);

  const plan = getItinerary(duration, style);
  const displayBudget = formatBudgetRange(plan.budget.en, currency, lang);
  const displayVisaNote =
    lang === "ko"
      ? "30일 무비자 입국 적용 (대한민국 여권 · 2028년 12월 31일까지 연장 확정 — 별도 비자 불필요)"
      : lang === "ja"
        ? "日本パスポート30日間ビザ免除対象（2028年12月31日まで延長確定・事前ビザ申請不要でそのまま入国OK）"
        : T(plan.transitNote);
  const cityIds = Array.from(new Set(plan.days.map((d) => d.cityId).filter((x): x is string => Boolean(x))));

  const formatDay = (day: number) =>
    tx(t4(`Day ${day}`, `第 ${day} 天`, `${day}日目`, `${day}일차`), lang);

  const buildPlainText = () => {
    const header = `${T(plan.title)}\n${T(plan.route)}\n${T(U.budgetLabel)}: ${displayBudget}\n${T(U.visaLabel)}: ${displayVisaNote}\n`;
    const body = plan.days
      .map(
        (d) =>
          `\n${formatDay(d.day)} — ${T(d.city)}: ${T(d.title)}\n` +
          `• ${T(d.activities)}\n` +
          `• ${T(U.transport)} ${T(d.transport)}\n` +
          `• ${T(U.tip)} ${T(d.tip)}`
      )
      .join("\n");
    return `${header}${body}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const handleShare = async () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("d", String(duration));
      url.searchParams.set("s", style);
      await navigator.clipboard.writeText(url.toString());
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch {}
  };

  return (
    <div className="space-y-8">
      {/* Controls */}
      <section className="no-print rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div>
          <h2 className="mb-2.5 text-sm font-bold text-slate-800">{T(U.step1)}</h2>
          <div className="grid gap-2 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            {DURATIONS.map((d) => (
              <button
                key={d.value}
                type="button"
                onClick={() => setDuration(d.value)}
                className={`break-keep rounded-lg border px-3 py-2.5 text-left text-sm font-semibold transition ${
                  duration === d.value
                    ? "border-red-500 bg-red-50 text-red-700"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                {T(d.label)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <h2 className="mb-2.5 text-sm font-bold text-slate-800">{T(U.step2)}</h2>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {STYLES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStyle(s.id)}
                className={`rounded-lg border p-3.5 text-left transition ${
                  style === s.id
                    ? "border-red-500 bg-red-50 text-red-900"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                <div className="font-bold">{T(s.label)}</div>
                <div className="mt-1 text-xs opacity-80">{T(s.desc)}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Plan Summary Header */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-red-600">{T(plan.route)}</div>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900">{T(plan.title)}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">{T(plan.summary)}</p>
          </div>
          <div className="no-print flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              {shared ? <Check className="h-4 w-4 text-emerald-600" /> : <Share2 className="h-4 w-4" />}
              {shared
                ? tx(t4("Link copied!", "链接已复制", "リンクをコピーしました", "링크 복사됨"), lang)
                : tx(t4("Share link", "分享链接", "リンク共有", "일정 공유"), lang)}
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
              {copied ? t.copied : t.copy}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-sm font-semibold text-white hover:bg-slate-700"
            >
              <Printer className="h-4 w-4" />{" "}
              {tx(t4("Save PDF / Print", "导出 PDF / 打印", "PDF保存・印刷", "PDF 저장 / 인쇄"), lang)}
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="flex items-start gap-2.5 rounded-lg bg-slate-50 p-3.5 text-sm">
            <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-xs font-semibold text-slate-500">{T(U.budgetLabel)}</span>
                <div className="no-print flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-white p-1 text-xs font-bold">
                  {(["USD", "KRW", "JPY", "EUR", "CNY"] as PlanCurrency[]).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCurrency(c)}
                      className={`inline-flex min-h-[40px] items-center justify-center rounded-md px-3 py-1.5 transition sm:min-h-[36px] ${
                        currency === c ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-2 break-keep font-bold tabular-nums text-slate-900">
                {(() => {
                  const idx = displayBudget.indexOf(" (");
                  const idxJa = displayBudget.indexOf("（");
                  const splitAt = idx > 0 ? idx : idxJa > 0 ? idxJa : -1;
                  if (splitAt > 0) {
                    return (
                      <>
                        <span className="whitespace-nowrap">{displayBudget.slice(0, splitAt)}</span>{" "}
                        <span className="font-semibold text-slate-700">{displayBudget.slice(splitAt).trim()}</span>
                      </>
                    );
                  }
                  return displayBudget;
                })()}
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2.5 rounded-lg bg-emerald-50 p-3.5 text-sm">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            <div>
              <div className="text-xs font-semibold text-emerald-800">{T(U.visaLabel)}</div>
              <div className="mt-1 font-medium text-emerald-950">{displayVisaNote}</div>
            </div>
          </div>
        </div>

        {/* Route-specific Ticket Countdown & Foreign-Guest Hotel Reminder */}
        <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 text-xs">
          <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-amber-950">
            <Bell className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <div>
              <div className="font-bold">
                {tx(t4("Booking Countdown for This Route", "本路线抢票倒计时清单", "このルートの事前予約タイムライン", "이 일정 사전 예약 타임라인"), lang)}
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 leading-relaxed">
                <li>
                  {tx(
                    t4(
                      "15 days ahead: High-speed train tickets open on 12306 & Trip.com (passport required).",
                      "提前 15 天：高铁票在 12306 与 Trip.com 开售（护照实名）。",
                      "15日前：中国新幹線チケット発売（12306・Trip.com）。",
                      "15일 전: 중국 고속철도 승차권 오픈 (12306 · 트립닷컴)."
                    ),
                    lang
                  )}
                </li>
                {cityIds.includes("beijing") && (
                  <li>
                    {tx(
                      t4(
                        "7 days ahead (20:00 Beijing Time): Forbidden City & National Museum tickets (closed Mon).",
                        "提前 7 天（北京时间 20:00）：抢故宫与国博门票（周一闭馆）。",
                        "7日前（北京時間20:00 / 日本時間21:00）：故宮博物院・国家博物館予約（月曜休館）。",
                        "7일 전 (베이징 20:00 / 한국 21:00): 자금성·국가박물관 티켓 오픈 (월요일 휴관)."
                      ),
                      lang
                    )}
                  </li>
                )}
                {cityIds.includes("xian") && (
                  <li>
                    {tx(
                      t4(
                        "5–7 days ahead: Terracotta Army & Shaanxi History Museum (Trip.com supports foreign passports).",
                        "提前 5–7 天：预约兵马俑与陕西历史博物馆。",
                        "5〜7日前：兵馬俑・陝西歴史博物館の予約（Trip.com対応）。",
                        "5~7일 전: 병마용·산시역사박물관 예약 (트립닷컴 외국 여권 지원)."
                      ),
                      lang
                    )}
                  </li>
                )}
                {cityIds.includes("zhangjiajie") && (
                  <li>
                    {tx(
                      t4(
                        "3–7 days ahead: Zhangjiajie National Forest Park & Tianmen Mountain timed-entry tickets.",
                        "提前 3–7 天：预约张家界森林公园与天门山分时门票。",
                        "3〜7日前：張家界国家森林公園・天門山の時間帯予約。",
                        "3~7일 전: 장가계 삼림공원·천문산 시간대별 입장권 예약."
                      ),
                      lang
                    )}
                  </li>
                )}
              </ul>
            </div>
          </div>
          <div className="flex items-start gap-2 rounded-lg border border-sky-200 bg-sky-50/70 p-3 text-sky-950">
            <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" />
            <div>
              <div className="font-bold">
                {tx(t4("Foreign-Guest Hotel Check", "涉外酒店预订避坑", "外国人宿泊可ホテルの注意点", "외국인 투숙 가능 호텔 체크"), lang)}
              </div>
              <p className="mt-1 leading-relaxed">
                {tx(
                  t4(
                    "Book on Trip.com (auto-filters foreign-guest-eligible hotels) so reception won't turn away your passport, and verify hotels handle your mandatory 24-hour police registration automatically.",
                    "优先用 Trip.com 订酒店（自动筛选可接待外宾酒店），前台扫描护照即自动完成 24 小时住宿登记，避免到店被拒。",
                    "Trip.comは外国人宿泊可能なホテルのみ自動表示されるため安心です。チェックイン時のパスポートスキャンで24時間警察登録も自動完了します。",
                    "트립닷컴(Trip.com)은 외국인 투숙 가능 숙소만 자동 필터링해 안전합니다. 체크인 시 여권 스캔으로 24시간 임시숙박등록도 자동 처리됩니다."
                  ),
                  lang
                )}{" "}
                <Link href={href(lang, "/guides/hotels-in-china")} className="font-semibold text-sky-800 underline">
                  {tx(t4("Hotel guide →", "酒店避坑指南 →", "ホテルガイド →", "호텔 가이드 →"), lang)}
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Must Book Ahead vs Walk-Up + 60+ Free Parks & Passport Name Tips */}
        <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 text-xs sm:grid-cols-2">
          <div className="rounded-lg border border-red-200 bg-red-50/60 p-3.5 text-red-950">
            <div className="font-bold">
              🔥{" "}
              {tx(
                t4(
                  "Must Book Ahead (Don't Wing These)",
                  "必须提前抢票（现场绝无余票）",
                  "事前予約が必須のスポット（当日券なし）",
                  "반드시 사전 예매 필수 (현장 발권 불가)"
                ),
                lang
              )}
            </div>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 leading-relaxed">
              <li>
                {tx(
                  t4(
                    "Forbidden City (7 days ahead at 20:00 BJT), Tiananmen Square (≥1 day ahead, even just to walk on the square).",
                    "故宫博物院（提前 7 天 20:00）、天安门广场（至少提前 1 天免费预约，哪怕只走广场也要约）。",
                    "故宮博物院（7日前20:00発売）、天安門広場（無料だが最低1日前までの予約必須）。",
                    "자금성(7일 전 20:00 오픈), 천안문 광장(무료이지만 최소 1일 전 사전 예약 필수)."
                  ),
                  lang
                )}
              </li>
              <li>
                {tx(
                  t4(
                    "Terracotta Army (3–7 days ahead in peak season) & popular high-speed rail routes (15 days ahead on 12306 / Trip.com).",
                    "兵马俑（旺季提前 3–7 天）与热门高铁班次（提前 15 天开售）。",
                    "兵馬俑（繁忙期は3〜7日前）、人気の中国高速鉄道（15日前発売）。",
                    "병마용(성수기 3~7일 전) 및 인기 구간 고속철도(출발 15일 전 오픈)."
                  ),
                  lang
                )}
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3.5 text-emerald-950">
            <div className="font-bold">
              ✅{" "}
              {tx(
                t4(
                  "Walk-Up / Flexible (Don't Over-Book Early)",
                  "现场买或前 1–2 天买就行（别提前锁死行程）",
                  "当日・1〜2日前購入でOK（天候に合わせて柔軟に）",
                  "현장 또는 1~2일 전 구매로 충분 (일정 유연성 확보)"
                ),
                lang
              )}
            </div>
            <p className="mt-1.5 leading-relaxed">
              {tx(
                t4(
                  "Most city parks (Temple of Heaven, Summer Palace, Beihai Park, Yu Garden) and regular sights allow same-day or 1–2 day booking—stay flexible so sudden rain doesn't cost you non-refundable ticket fees.",
                  "绝大多数城市公园（天坛、颐和园、北海、豫园等）与常规景点可当天现场或提前 1–2 天买票，避免天气突变导致退改亏钱。",
                  "天壇公園・頤和園・豫園など多くの公園や一般観光地は当日または1〜2日前購入で十分。雨天時のキャンセル損を防げます。",
                  "천단공원·이화원·예원 등 대부분의 도시 공원과 일반 명소는 당일 현장 또는 1~2일 전 예매로 충분해 날씨 변화 시 환불 손실을 피할 수 있습니다."
                ),
                lang
              )}
            </p>
          </div>

          <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 text-amber-950 sm:col-span-2">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <div className="font-bold">
                  👴{" "}
                  {tx(
                    t4(
                      "Age 60+ Foreign Senior Free Park Benefit",
                      "60 岁以上外宾免票福利（带父母必看）",
                      "60歳以上は無料！中国の名所・公園シニア特典",
                      "만 60세 이상 외국인 시니어 공원 무료 입장 혜택"
                    ),
                    lang
                  )}
                </div>
                <p className="mt-1 leading-relaxed">
                  {tx(
                    t4(
                      "Traveling with parents aged 60+? Always carry their physical passport—Temple of Heaven and many famous Chinese public parks waive entry fees for seniors 60+ (including foreign passport holders!).",
                      "带 60 岁以上父母出游务必随身携带护照原件：北京天坛等众多中国知名公园对 60 岁以上外宾同样免大门票！",
                      "60歳以上のご家族と旅行する際は必ずパスポート原本を持参してください。天壇公園など多くの中国有名公園は外国人でも60歳以上無料になります。",
                      "만 60세 이상 부모님과 함께라면 반드시 여권 원본을 챙기세요. 베이징 천단공원 등 수많은 중국 유명 공원이 만 60세 이상 외국인에게도 무료 입장을 제공합니다."
                    ),
                    lang
                  )}
                </p>
              </div>
              <div>
                <div className="font-bold">
                  🛂{" "}
                  {tx(
                    t4(
                      "Carry Physical Passport + Western Name Order Fix",
                      "随身带实体护照 + 西式姓名报错解决",
                      "パスポート原本必携＆ローマ字氏名エラー回避法",
                      "실물 여권 상시 휴대 + 영문 성명 입력 오류 해결"
                    ),
                    lang
                  )}
                </div>
                <p className="mt-1 leading-relaxed">
                  {tx(
                    t4(
                      "Chinese law requires carrying your physical passport (it IS your ticket at attractions & high-speed rail gates). If a Chinese mini-program rejects Western First/Middle/Last name order, log in via Alipay quick-auth first.",
                      "中国法律要求外宾随身携带护照原件，且入园和坐高铁均刷护照。遇到国内小程序校验西式姓名顺序（First/Middle/Last）报错时，优先用支付宝一键快捷授权登录。",
                      "中国では法律上パスポート原本の携帯が必須で、観光地や新幹線の入場券代わりになります。中国ミニプログラムで氏名順エラーが出る場合は、Alipayのクイック認証ログインを優先してください。",
                      "중국에서는 법적으로 실물 여권 휴대가 필수이며 관광지·고속철 입장권 역할도 합니다. 중국 미니프로그램에서 영문 성명 순서 오류가 나면 알리페이 간편 인증 로그인을 우선 이용하세요."
                    ),
                    lang
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* High-Visibility Free Pre-Flight PDF Checklist right above Day-by-Day Schedule */}
      <EmailChecklistCard lang={lang} source="planner-top" />

      {/* Day-by-day Schedule */}
      <section className="space-y-4">
        {plan.days.map((d) => (
          <div key={d.day} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-red-600 px-3 text-sm font-bold text-white">
                  {formatDay(d.day)}
                </span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">{T(d.city)}</div>
                  <h3 className="text-lg font-bold text-slate-900">{T(d.title)}</h3>
                </div>
              </div>
              {d.cityId && (
                <Link
                  href={href(lang, `/cities/${d.cityId}`)}
                  className="no-print inline-flex items-center gap-1 text-sm font-semibold text-red-600 hover:underline"
                >
                  {T(U.cityGuide)} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-700">{T(d.activities)}</p>

            <div className="mt-3 grid gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600 sm:grid-cols-2">
              <div className="flex items-start gap-1.5">
                <TrainFront className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span>
                  <strong className="text-slate-800">{T(U.transport)}</strong> {T(d.transport)}
                </span>
              </div>
              <div>
                <strong className="text-amber-800">{T(U.tip)}</strong> {T(d.tip)}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Next-step tool links */}
      <div className="no-print flex flex-wrap gap-3">
        <Link
          href={href(lang, "/tools/visa-checker")}
          className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
        >
          {T(U.checkVisa)} <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href={href(lang, "/tools/ticket-alarm")}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          {T(U.ticketAlarm)} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Private Driver / Custom Itinerary Quote Inquiry */}
      <LeadInquiryForm lang={lang} variant="private-tour" />
    </div>
  );
}
