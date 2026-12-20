import type { Lang } from "@/lib/i18n";

/**
 * Unified currency formatting helpers across all tools.
 * - KRW: ₩ + Math.round() + thousand commas, zero decimals, no duplicate KRW suffix.
 * - JPY on /ja: Math.round() + thousand commas + 円 suffix (zero decimals, never shares ¥ with RMB).
 * - CNY on /ja: ○○元 (never uses ¥ on /ja so RMB & JPY are 100% unambiguous).
 */
export function formatKRW(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `₩${safe.toLocaleString("en-US")}`;
}

export function formatJPY(amount: number, opts?: { approx?: boolean; lang?: Lang }): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  const num = safe.toLocaleString("en-US");
  const lang = opts?.lang ?? "ja";
  if (lang === "ja") {
    return `${opts?.approx ? "約" : ""}${num}円`;
  }
  return `${opts?.approx ? "~" : ""}¥${num}`;
}

export function formatCNY(amount: number, lang: Lang, decimals = 0): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const formatted =
    decimals > 0
      ? safe.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
      : Math.round(safe).toLocaleString("en-US");
  if (lang === "ja") return `${formatted}元`;
  return `¥${formatted}`;
}

export function formatCurrencyAmount(
  amount: number,
  code: string,
  symbol: string,
  lang?: Lang,
): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  if (code === "KRW") {
    return `₩${Math.round(safe).toLocaleString("en-US")}`;
  }
  if (code === "JPY") {
    const num = Math.round(safe).toLocaleString("en-US");
    return lang === "ja" ? `${num}円` : `¥${num}`;
  }
  if (code === "CNY" && lang === "ja") {
    return `${safe.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元`;
  }
  return `${symbol}${safe.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatExchangeRate(
  code: string,
  cnyPerUnit: number,
  lang: Lang,
  quotePerCny?: boolean,
): string {
  const safe = cnyPerUnit > 0 ? cnyPerUnit : 1;
  if (code === "JPY" && lang === "ja") {
    return `1元 ≒ ${(1 / safe).toFixed(1)}円`;
  }
  if (code === "KRW" && lang === "ko") {
    return `1 CNY = 약 ${Math.round(1 / safe).toLocaleString("en-US")} KRW`;
  }
  if (quotePerCny) {
    const unitPerCny = code === "JPY" ? (1 / safe).toFixed(1) : Math.round(1 / safe).toLocaleString("en-US");
    if (lang === "ja") return `1元 ≒ ${unitPerCny} ${code}`;
    if (lang === "ko") return `1 CNY = 약 ${unitPerCny} ${code}`;
    if (lang === "zh") return `1 CNY ≈ ${unitPerCny} ${code}`;
    return `1 CNY ≈ ${unitPerCny} ${code}`;
  }
  if (lang === "ja") {
    return `1 ${code} = ${Number(safe.toFixed(2))}元`;
  }
  return `1 ${code} = ¥${Number(safe.toFixed(2))} CNY`;
}
