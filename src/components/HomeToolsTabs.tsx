"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, MessageSquareHeart, PlaneTakeoff } from "lucide-react";
import { href, Lang, t4, tx } from "@/lib/i18n";
import type { ToolId } from "@/data/types";
import { TOOLS } from "@/data/tools";
import { IconBox } from "@/components/IconBox";
import { JaText } from "@/components/JaText";

type TabId = "before" | "cards" | "around";

const TABS: {
  id: TabId;
  Icon: typeof PlaneTakeoff;
  label: ReturnType<typeof t4>;
  ids: ToolId[];
}[] = [
  {
    id: "before",
    Icon: PlaneTakeoff,
    label: t4("Before You Fly (6)", "出发前必用 (6)", "出発前の準備 (6)", "출국 전 필수 (6)"),
    ids: ["visa-checker", "esim-calculator", "payment-fee-calculator", "app-checker", "packing-checklist", "crowd-calendar"],
  },
  {
    id: "cards",
    Icon: MessageSquareHeart,
    label: t4("Show-Cards & Dining (5)", "大字展示卡与点餐 (5)", "提示カード＆食事 (5)", "중국어 제시 카드 (5)"),
    ids: ["allergy-card", "taxi-card", "rescue-cards", "chinese-dish-decoder", "phrasebook"],
  },
  {
    id: "around",
    Icon: Compass,
    label: t4("Getting Around & Money (6)", "交通、退税与预算 (6)", "移動・免税・予算 (6)", "이동 · 환율 · 예산 (6)"),
    ids: ["china-metro-maps", "powerbank-airport", "ticket-alarm", "tax-refund-calculator", "currency-converter", "budget-estimator"],
  },
];

export function HomeToolsTabs({ lang, allToolsLabel }: { lang: Lang; allToolsLabel: string }) {
  const [active, setActive] = useState<TabId>("before");
  const currentTab = TABS.find((t) => t.id === active) ?? TABS[0];
  const visibleTools = currentTab.ids
    .map((id) => TOOLS.find((t) => t.id === id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div>
      {/* Scenario Tabs — ≥40px touch height, surfaces all 17 tools by travel stage */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Tool categories" className="flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const Icon = tab.Icon;
            const isOn = tab.id === active;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isOn}
                onClick={() => setActive(tab.id)}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  isOn
                    ? "border-slate-900 bg-slate-900 text-white shadow-xs"
                    : "border-slate-200 bg-white text-slate-700 hover:border-red-300 hover:text-red-700"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{tx(tab.label, lang)}</span>
              </button>
            );
          })}
        </div>
        <Link
          href={href(lang, "/tools")}
          className="inline-flex min-h-[36px] items-center gap-1 text-sm font-semibold text-red-600 hover:underline"
        >
          {allToolsLabel} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Tool Cards — clean full descriptions with zero mid-word ellipsis */}
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleTools.map((tool) => (
          <Link
            key={tool.id}
            href={href(lang, `/tools/${tool.id}`)}
            className="group flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-red-200 hover:shadow-md"
          >
            <IconBox name={tool.icon} />
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-bold leading-snug text-slate-900 break-words [word-break:normal] group-hover:text-red-600">
                <JaText text={tx(tool.title, lang)} lang={lang} />
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 break-words [word-break:normal]">
                <JaText text={tx(tool.desc, lang)} lang={lang} />
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
