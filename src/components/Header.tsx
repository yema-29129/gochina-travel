"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Globe, Menu, X, Megaphone, ChevronRight, Check, ChevronDown } from "lucide-react";
import { LANGS, Lang, href, t4, tx } from "@/lib/i18n";
import { UI } from "@/data/ui";
import { LangDetectBanner } from "@/components/LangDetectBanner";
import { GLOBAL_CURRENCIES, useCurrency } from "@/components/CurrencyContext";

const LANG_MENU_NAMES: Record<Lang, { native: string; code: string }> = {
  en: { native: "English", code: "EN" },
  zh: { native: "中文", code: "ZH" },
  ja: { native: "日本語", code: "JA" },
  ko: { native: "한국어", code: "KO" },
};

export function Header({ lang }: { lang: Lang }) {
  const t = UI[lang];
  const pathname = usePathname() || `/${lang}`;
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [currOpen, setCurrOpen] = useState(false);
  const [langBannerVisible, setLangBannerVisible] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const currMenuRef = useRef<HTMLDivElement>(null);
  const { currency, setCurrency } = useCurrency();

  useEffect(() => {
    if (!langOpen && !currOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
      if (currMenuRef.current && !currMenuRef.current.contains(e.target as Node)) {
        setCurrOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLangOpen(false);
        setCurrOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [langOpen, currOpen]);

  const links = [
    { path: "/visa", label: t.nav.visa },
    { path: "/money", label: t.nav.money },
    { path: "/transport", label: t.nav.transport },
    { path: "/food", label: t.nav.food },
    { path: "/cities", label: t.nav.cities },
    { path: "/tools", label: t.nav.tools },
    { path: "/planner", label: t.nav.planner },
    { path: "/updates", label: tx(t4("Updates", "政策快讯", "最新情報", "정책 소식"), lang) },
  ];

  const rest = pathname.replace(/^\/(en|zh|ja|ko)(?=\/|$)/, "");
  const switchTo = (l: Lang) => `/${l}${rest}`;
  const isActive = (p: string) => rest === p || rest.startsWith(p + "/");
  const isVisaChecker = rest === "/tools/visa-checker";

  return (
    <header className="no-print sticky top-0 z-40">
      <LangDetectBanner currentLang={lang} onVisibilityChange={setLangBannerVisible} />

      {/* Hide red visa banner on /tools/visa-checker (no self-link) and whenever LangDetectBanner is active so at most 1 non-nav banner stacks above navbar */}
      {!isVisaChecker && !langBannerVisible && (
        <div className="bg-red-600 text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm">
            <Megaphone className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="line-clamp-1 break-words [word-break:normal]">{t.alert}</span>
            <Link
              href={href(lang, "/tools/visa-checker")}
              className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap font-semibold underline underline-offset-2 md:min-h-0"
            >
              {t.alertCta}
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}

      <div className="border-b border-slate-200/70 bg-white/78 backdrop-blur-2xl backdrop-saturate-[180%] md:border-slate-200 md:bg-white/95 md:backdrop-blur md:backdrop-saturate-100">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href={href(lang, "/")} className="flex items-center gap-2 max-md:min-h-[44px]">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-600 text-lg font-bold text-white">中</span>
            <span className="text-xl font-extrabold tracking-tight">
              Go<span className="text-red-600">China</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {links.map((l) => (
              <Link
                key={l.path}
                href={href(lang, l.path)}
                className={`whitespace-nowrap rounded-lg px-2.5 xl:px-3 py-2 text-[15px] font-medium transition-colors ${
                  isActive(l.path) ? "bg-red-50 text-red-700" : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Global Currency Switcher (synced with Planner & Cities) */}
            <div ref={currMenuRef} className="relative">
              <button
                type="button"
                aria-label={tx(t4("Switch currency", "切换货币", "通貨を切り替え", "통화 변경"), lang)}
                aria-haspopup="menu"
                aria-expanded={currOpen}
                onClick={() => {
                  setCurrOpen((v) => !v);
                  setLangOpen(false);
                  setOpen(false);
                }}
                className={`flex h-10 items-center gap-1 rounded-lg border px-2.5 text-xs font-bold transition max-md:min-h-[44px] max-md:min-w-[44px] ${
                  currOpen
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <span>{currency}</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-70" />
              </button>

              <div
                role="menu"
                aria-hidden={!currOpen}
                className={`absolute right-0 top-full z-50 mt-2 w-36 origin-top-right overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg shadow-slate-900/10 transition duration-150 ${
                  currOpen
                    ? "pointer-events-auto visible scale-100 opacity-100"
                    : "pointer-events-none invisible scale-95 opacity-0"
                }`}
              >
                <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {tx(t4("Currency", "货币", "通貨", "통화"), lang)}
                </div>
                {GLOBAL_CURRENCIES.map((c) => {
                  const active = c.code === currency;
                  const sym = lang === "ja" && c.code === "JPY" ? "円" : lang === "ja" && c.code === "CNY" ? "元" : c.symbol;
                  return (
                    <button
                      key={c.code}
                      type="button"
                      role="menuitem"
                      tabIndex={currOpen ? 0 : -1}
                      onClick={() => {
                        setCurrency(c.code);
                        setCurrOpen(false);
                      }}
                      className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition md:min-h-[36px] ${
                        active
                          ? "bg-red-50 font-semibold text-red-700"
                          : "font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      <span>
                        {c.code} <span className="text-xs text-slate-400">{sym}</span>
                      </span>
                      {active && <Check className="h-4 w-4 text-red-600" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div ref={langMenuRef} className="relative">
              <button
                type="button"
                aria-label={tx(t4("Switch language", "切换语言", "言語を切り替え", "언어 변경"), lang)}
                title={`${tx(t4("Language", "语言", "言語", "언어"), lang)}: ${LANG_MENU_NAMES[lang].native}`}
                aria-haspopup="menu"
                aria-expanded={langOpen}
                onClick={() => {
                  setLangOpen((v) => !v);
                  setCurrOpen(false);
                  setOpen(false);
                }}
                className={`flex h-11 w-11 items-center justify-center rounded-lg border transition md:h-10 md:w-10 ${
                  langOpen
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Globe className="h-[18px] w-[18px]" />
              </button>

              <div
                role="menu"
                aria-hidden={!langOpen}
                aria-label={tx(t4("Language options", "语言列表", "言語一覧", "언어 선택"), lang)}
                className={`absolute right-0 top-full z-50 mt-2 w-44 origin-top-right overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg shadow-slate-900/10 transition duration-150 ${
                  langOpen
                    ? "pointer-events-auto visible scale-100 opacity-100"
                    : "pointer-events-none invisible scale-95 opacity-0"
                }`}
              >
                <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {tx(t4("Language", "选择语言", "言語を選択", "언어 선택"), lang)}
                </div>
                {LANGS.map((l) => {
                  const active = l === lang;
                  return (
                    <Link
                      key={l}
                      role="menuitem"
                      tabIndex={langOpen ? 0 : -1}
                      href={switchTo(l)}
                      hrefLang={l === "zh" ? "zh-Hans" : l}
                      onClick={() => setLangOpen(false)}
                      className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-sm transition max-md:min-h-[44px] ${
                        active
                          ? "bg-red-50 font-semibold text-red-700"
                          : "font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="w-6 text-[11px] font-bold tracking-wide text-slate-400">
                          {LANG_MENU_NAMES[l].code}
                        </span>
                        <span>{LANG_MENU_NAMES[l].native}</span>
                      </span>
                      {active && <Check className="h-4 w-4 text-red-600" />}
                    </Link>
                  );
                })}
              </div>
            </div>
            <button
              type="button"
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => {
                setOpen(!open);
                setLangOpen(false);
                setCurrOpen(false);
              }}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 md:h-10 md:w-10 lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-slate-200 bg-white px-4 py-3 max-md:max-h-[calc(100dvh-12rem-env(safe-area-inset-bottom,0px))] max-md:overflow-y-auto max-md:rounded-b-2xl max-md:bg-white/88 max-md:shadow-xl max-md:backdrop-blur-2xl lg:hidden">
            <div className="mb-2 grid grid-cols-2 gap-2 border-b border-slate-100 pb-3">
              <Link
                href={href(lang, "/guides/arrival-immigration")}
                onClick={() => setOpen(false)}
                className="rounded-lg bg-slate-900 px-3 py-2 text-center text-xs font-semibold text-white max-md:flex max-md:min-h-[44px] max-md:items-center max-md:justify-center"
              >
                {tx(t4("Just Landed", "已落地·通关指引", "到着直後ガイド", "도착 직후 가이드"), lang)}
              </Link>
              <Link
                href={href(lang, "/tools/rescue-cards")}
                onClick={() => setOpen(false)}
                className="rounded-lg bg-red-600 px-3 py-2 text-center text-xs font-semibold text-white max-md:flex max-md:min-h-[44px] max-md:items-center max-md:justify-center"
              >
                {tx(t4("Need Help Now", "紧急求助卡", "緊急ヘルプカード", "긴급 도움 카드"), lang)}
              </Link>
            </div>
            {links.map((l) => (
              <Link
                key={l.path}
                href={href(lang, l.path)}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-3 py-2.5 font-medium max-md:flex max-md:min-h-[44px] max-md:items-center ${isActive(l.path) ? "bg-red-50 text-red-700" : "text-slate-700"}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
