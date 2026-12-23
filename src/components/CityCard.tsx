import Link from "next/link";
import { ArrowRight, Calendar, CreditCard } from "lucide-react";
import { href, Lang, t4, tx } from "@/lib/i18n";
import { JaText } from "@/components/JaText";
import type { City } from "@/data/types";

const U = {
  tapMetro: t4("Tap card on metro", "地铁可拍外卡", "地下鉄タッチ決済対応", "지하철 해외카드 탭 결제"),
  explore: t4("City guide", "查看城市指南", "都市ガイドを見る", "도시 가이드 보기"),
};

export function CityCard({ c, lang }: { c: City; lang: Lang }) {
  return (
    <Link
      href={href(lang, `/cities/${c.id}`)}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-red-200 hover:shadow-md"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={c.image}
          alt={`${tx(c.name, lang)} (${c.zh})`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
        {c.tapCardOnMetro && (
          <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-emerald-600/95 px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-xs backdrop-blur-xs">
            <CreditCard className="h-3 w-3 shrink-0" /> {tx(U.tapMetro, lang)}
          </span>
        )}
        <div className="absolute bottom-3 left-3 right-3 text-white">
          <div className="text-xs font-medium text-white/80">{tx(c.province, lang)}</div>
          <h3 className="text-xl font-bold leading-tight">
            <span>{tx(c.name, lang)}</span>
            {lang === "en" && <span className="ml-1.5 whitespace-nowrap text-base font-normal text-white/85">{c.zh}</span>}
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-sm leading-relaxed text-slate-600 break-words [word-break:normal]">
          <JaText text={tx(c.summary, lang)} lang={lang} />
        </p>
        <div className="mt-4 mt-auto flex flex-nowrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
          <span className="inline-flex min-w-0 items-center gap-1 leading-snug">
            <Calendar className="h-3.5 w-3.5 shrink-0" />
            <span className="break-words">{tx(c.days, lang)} · {tx(c.bestTime, lang)}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-red-600 group-hover:underline">
            {tx(U.explore, lang)} <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </span>
        </div>
      </div>
    </Link>
  );
}
