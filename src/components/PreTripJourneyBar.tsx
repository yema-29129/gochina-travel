import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { href, Lang, t4, tx } from "@/lib/i18n";

export type JourneyStep = "visa" | "arrival" | "pay" | "esim" | "transport" | "survival";

const STEPS: { id: JourneyStep; num: number; label: ReturnType<typeof t4>; path: string }[] = [
  {
    id: "visa",
    num: 1,
    label: t4("Visa & 240h", "免签 / 240h", "ビザ・240h", "무비자·240h"),
    path: "/tools/visa-checker",
  },
  {
    id: "arrival",
    num: 2,
    label: t4("Arrival Card", "网上入境卡", "オンライン入国カード", "온라인 입국카드"),
    path: "/guides/online-arrival-card",
  },
  {
    id: "pay",
    num: 3,
    label: t4("Alipay / WeChat", "支付宝 / 微信", "アリペイ・決済", "알리페이·위챗"),
    path: "/guides/alipay-wechat-pay",
  },
  {
    id: "esim",
    num: 4,
    label: t4("eSIM & Apps", "eSIM / 必装App", "eSIM・アプリ", "eSIM·필수앱"),
    path: "/tools/app-checker",
  },
  {
    id: "transport",
    num: 5,
    label: t4("Trains / Metro / 3C", "高铁 / 地铁 / 3C", "新幹線・地下鉄・3C", "고속철·지하철·3C"),
    path: "/tools/china-metro-maps",
  },
  {
    id: "survival",
    num: 6,
    label: t4("Tax Refund & Cards", "退税 / 急救卡", "免税・指さしカード", "택스리펀·생존카드"),
    path: "/tools/tax-refund-calculator",
  },
];

const HEADER = t4(
  "6-Step China Pre-Trip Checklist — Tap Your Next Step",
  "来华行前 6 步通关路径 — 点击进入下一步",
  "中国旅行 6ステップ出発準備 — 次のステップへ",
  "중국 여행 출국 전 6단계 체크리스트 — 다음 단계 이동"
);

export function stepForGuide(slug: string, category: string): JourneyStep {
  if (slug === "online-arrival-card" || slug === "arrival-immigration") return "arrival";
  if (category === "visa" || slug === "hong-kong-to-mainland") return "visa";
  if (slug === "alipay-wechat-pay" || slug === "atm-cash-dcc") return "pay";
  if (slug === "internet-esim" || slug === "essential-apps" || slug === "no-chinese-phone-number") return "esim";
  if (category === "transport") return "transport";
  return "survival";
}

export function PreTripJourneyBar({ currentStep, lang }: { currentStep: JourneyStep; lang: Lang }) {
  const currentIdx = STEPS.findIndex((s) => s.id === currentStep);
  const nextStep = STEPS[(currentIdx + 1) % STEPS.length];

  return (
    <nav
      aria-label="Pre-trip journey"
      className="no-print mb-6 rounded-xl border border-slate-200 bg-gradient-to-r from-slate-50 to-red-50/40 p-4 shadow-xs"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-600">{tx(HEADER, lang)}</span>
        <Link
          href={href(lang, nextStep.path)}
          className="inline-flex items-center gap-1 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-red-700"
        >
          <span>
            {tx(
              t4(`Next: ${nextStep.label.en}`, `下一步：${nextStep.label.zh}`, `次へ：${nextStep.label.ja}`, `다음: ${nextStep.label.ko}`),
              lang
            )}
          </span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {STEPS.map((step, idx) => {
          const isCurrent = step.id === currentStep;
          const isDone = idx < currentIdx;
          return (
            <li key={step.id}>
              <Link
                href={href(lang, step.path)}
                className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${
                  isCurrent
                    ? "border-red-500 bg-red-600 text-white shadow-xs"
                    : isDone
                      ? "border-emerald-200 bg-emerald-50/70 text-emerald-800 hover:border-emerald-300"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                ) : (
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                      isCurrent ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {step.num}
                  </span>
                )}
                <span className="truncate">{tx(step.label, lang)}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
