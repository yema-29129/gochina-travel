"use client";

import { useState } from "react";
import { Check, Download } from "lucide-react";
import { Lang, t4, tx } from "@/lib/i18n";

const LABELS = {
  idle: t4("Save as PNG", "保存为图片", "画像として保存", "이미지로 저장"),
  saved: t4("Saved PNG!", "已保存图片！", "保存しました！", "저장되었습니다!"),
};

/**
 * Unified single-locale PNG save button shared by ALL offline travel show-cards
 * (Dish Decoder, Allergy Card, Drink Order Card, Taxi Card, Pharmacy & Rescue Cards).
 */
export function SaveCardButton({
  lang,
  onSave,
  variant = "outline",
  className = "",
  disabled = false,
}: {
  lang: Lang;
  onSave: () => void;
  variant?: "outline" | "dark" | "pill";
  className?: string;
  disabled?: boolean;
}) {
  const [saved, setSaved] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled) return;
    onSave();
    setSaved(true);
    setTimeout(() => setSaved(false), 2400);
  };

  const baseCls =
    variant === "pill"
      ? "inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-red-600 disabled:opacity-40"
      : variant === "dark"
        ? "inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600 disabled:opacity-40"
        : "inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50 disabled:opacity-40";

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      className={`${baseCls} whitespace-nowrap ${className}`}
    >
      {saved ? (
        <Check className={`h-4 w-4 shrink-0 ${variant === "outline" ? "text-emerald-600" : "text-emerald-400"}`} />
      ) : (
        <Download className="h-4 w-4 shrink-0" />
      )}
      <span>{tx(saved ? LABELS.saved : LABELS.idle, lang)}</span>
    </button>
  );
}
