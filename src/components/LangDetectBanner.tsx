"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Globe, X } from "lucide-react";
import type { Lang } from "@/lib/i18n";

const SUGGESTIONS: Record<Lang, { prompt: string; cta: string }> = {
  en: { prompt: "Prefer English?", cta: "Switch to English →" },
  ja: { prompt: "日本語版をご覧になりますか？", cta: "日本語ページへ切替 →" },
  ko: { prompt: "한국어 버전으로 보시겠어요?", cta: "한국어 페이지로 전환 →" },
  zh: { prompt: "需要切换为简体中文版吗？", cta: "切换到中文版 →" },
};

function detectBrowserLang(): Lang | null {
  if (typeof navigator === "undefined") return null;
  const raw = (navigator.languages?.[0] || navigator.language || "").toLowerCase();
  if (raw.startsWith("ja")) return "ja";
  if (raw.startsWith("ko")) return "ko";
  if (raw.startsWith("zh")) return "zh";
  if (raw.startsWith("en")) return "en";
  return null;
}

export function LangDetectBanner({ currentLang }: { currentLang: Lang }) {
  const pathname = usePathname() || `/${currentLang}`;
  const [suggested, setSuggested] = useState<Lang | null>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("gochina_lang_banner_dismissed") === "1") return;
    } catch {}
    const detected = detectBrowserLang();
    if (detected && detected !== currentLang) {
      setSuggested(detected);
    }
  }, [currentLang]);

  if (!suggested) return null;

  const restPath = pathname.replace(/^\/(en|zh|ja|ko)(?=\/|$)/, "");
  const targetHref = `/${suggested}${restPath}`;
  const copy = SUGGESTIONS[suggested];

  const dismiss = () => {
    setSuggested(null);
    try {
      sessionStorage.setItem("gochina_lang_banner_dismissed", "1");
    } catch {}
  };

  return (
    <div className="no-print border-b border-sky-200 bg-sky-50 px-4 py-2 text-xs text-sky-950">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <Globe className="h-3.5 w-3.5 shrink-0 text-sky-700" />
          {copy.prompt}
        </span>
        <a
          href={targetHref}
          className="rounded-full bg-sky-700 px-3 py-0.5 font-semibold text-white transition hover:bg-sky-800"
        >
          {copy.cta}
        </a>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss language suggestion"
          className="rounded p-0.5 text-sky-700 hover:bg-sky-100"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
