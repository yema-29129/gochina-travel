/**
 * Unified currency formatting helpers across all tools.
 * KRW & JPY strictly use Math.round() (no decimals), thousand-separator commas,
 * and symbol prefix (₩ / ¥) with NO redundant currency-code suffix.
 */
export function formatKRW(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `₩${safe.toLocaleString("en-US")}`;
}

export function formatCurrencyAmount(amount: number, code: string, symbol: string): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  if (code === "KRW" || code === "JPY") {
    return `${symbol}${Math.round(safe).toLocaleString("en-US")}`;
  }
  return `${symbol}${safe.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
