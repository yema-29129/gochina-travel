"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";

export type GlobalCurrency = "USD" | "KRW" | "JPY" | "EUR" | "CNY";

export const GLOBAL_CURRENCIES: { code: GlobalCurrency; symbol: string; perCny: number; perUsd: number }[] = [
  { code: "USD", symbol: "$", perCny: 0.138, perUsd: 1 },
  { code: "EUR", symbol: "€", perCny: 0.128, perUsd: 0.92 },
  { code: "JPY", symbol: "¥", perCny: 21.0, perUsd: 152 },
  { code: "KRW", symbol: "₩", perCny: 192.0, perUsd: 1390 },
  { code: "CNY", symbol: "¥", perCny: 1.0, perUsd: 7.25 },
];

const STORAGE_KEY = "gochina-global-currency";

export function defaultCurrencyForLang(lang: Lang): GlobalCurrency {
  if (lang === "ko") return "KRW";
  if (lang === "ja") return "JPY";
  if (lang === "zh") return "CNY";
  return "USD";
}

interface CurrencyContextValue {
  currency: GlobalCurrency;
  setCurrency: (next: GlobalCurrency) => void;
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: "USD",
  setCurrency: () => {},
});

export function CurrencyProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<GlobalCurrency>(() => defaultCurrencyForLang(lang));

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as GlobalCurrency | null;
      if (saved && GLOBAL_CURRENCIES.some((c) => c.code === saved)) {
        setCurrencyState(saved);
      } else {
        setCurrencyState(defaultCurrencyForLang(lang));
      }
    } catch {}
  }, [lang]);

  const setCurrency = (next: GlobalCurrency) => {
    setCurrencyState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}

/**
 * Formats a CNY range (e.g. "¥500–900 / day") or USD range (e.g. "~$1,100–$1,600 USD")
 * dynamically in the globally selected currency.
 */
export function DynamicBudgetText({
  baseUnit,
  low,
  high,
  perDay = false,
  lang,
}: {
  baseUnit: "CNY" | "USD";
  low: number;
  high: number;
  perDay?: boolean;
  lang: Lang;
}) {
  const { currency } = useCurrency();
  const meta = GLOBAL_CURRENCIES.find((c) => c.code === currency) ?? GLOBAL_CURRENCIES[0];

  const cnyLow = baseUnit === "CNY" ? low : Math.round((low * 7.25) / 100) * 100;
  const cnyHigh = baseUnit === "CNY" ? high : Math.round((high * 7.25) / 100) * 100;

  const mult = baseUnit === "CNY" ? meta.perCny : meta.perUsd;
  const rawLow = low * mult;
  const rawHigh = high * mult;
  const step =
    currency === "KRW"
      ? rawHigh >= 500000
        ? 10000
        : 1000
      : currency === "JPY"
        ? rawHigh >= 50000
          ? 1000
          : 100
        : rawHigh >= 500
          ? 10
          : 5;

  const vLow = Math.max(1, Math.round(rawLow / step) * step);
  const vHigh = Math.max(vLow, Math.round(rawHigh / step) * step);
  const daySuffix = perDay
    ? lang === "zh"
      ? " / 天"
      : lang === "ja"
        ? "／日"
        : lang === "ko"
          ? " / 일"
          : " / day"
    : "";

  if (currency === "CNY") {
    if (lang === "ja") {
      return (
        <>
          {cnyLow.toLocaleString("en-US")}〜{cnyHigh.toLocaleString("en-US")}元{daySuffix}
        </>
      );
    }
    return (
      <>
        ¥{cnyLow.toLocaleString("en-US")}–{cnyHigh.toLocaleString("en-US")}
        {daySuffix}
      </>
    );
  }

  if (currency === "JPY" && lang === "ja") {
    return (
      <>
        約{vLow.toLocaleString("en-US")}〜{vHigh.toLocaleString("en-US")}円{daySuffix}（
        {cnyLow.toLocaleString("en-US")}〜{cnyHigh.toLocaleString("en-US")}元）
      </>
    );
  }

  if (currency === "KRW") {
    return (
      <>
        ₩{vLow.toLocaleString("en-US")}–₩{vHigh.toLocaleString("en-US")}
        {daySuffix} (¥{cnyLow.toLocaleString("en-US")}–{cnyHigh.toLocaleString("en-US")})
      </>
    );
  }

  return (
    <>
      {meta.symbol}
      {vLow.toLocaleString("en-US")}–{meta.symbol}
      {vHigh.toLocaleString("en-US")} {currency}
      {daySuffix} ({lang === "ja" ? `${cnyLow.toLocaleString("en-US")}〜${cnyHigh.toLocaleString("en-US")}元` : `¥${cnyLow.toLocaleString("en-US")}–${cnyHigh.toLocaleString("en-US")}`})
    </>
  );
}
