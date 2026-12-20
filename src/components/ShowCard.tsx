"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { isLang, Lang, t4, tx } from "@/lib/i18n";
import { SaveCardButton } from "@/components/SaveCardButton";

export interface ShowContent {
  zh: string;
  pinyin?: string;
  /** Translation shown small under the Chinese text (in the reader's language). */
  meaning?: string;
  /** Visual theme: "light" (default) or "dark" (high-contrast navy + bright yellow, e.g. Taxi Card) */
  theme?: "light" | "dark";
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const out: string[] = [];
  for (const para of text.split("\n")) {
    if (!para) {
      out.push("");
      continue;
    }
    let line = "";
    for (const ch of Array.from(para)) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxWidth && line) {
        out.push(line);
        line = ch;
      } else {
        line = test;
      }
    }
    if (line) out.push(line);
  }
  return out;
}

export function downloadShowCardPng(content: ShowContent, filename = "gochina-show-card.png") {
  const width = 1080;
  const padX = 80;
  const maxWidth = width - padX * 2;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const isLong = content.zh.length > 40;
  const zhSize = isLong ? 56 : 88;
  const zhLineH = Math.round(zhSize * 1.38);

  ctx.font = `700 ${zhSize}px "PingFang SC", "Hiragino Sans", "Microsoft YaHei", sans-serif`;
  const zhLines = wrapLines(ctx, content.zh, maxWidth);

  ctx.font = `500 32px Inter, -apple-system, sans-serif`;
  const pinyinLines = content.pinyin ? wrapLines(ctx, content.pinyin, maxWidth) : [];

  ctx.font = `500 28px Inter, -apple-system, "Apple SD Gothic Neo", "Hiragino Sans", sans-serif`;
  const meaningLines = content.meaning ? wrapLines(ctx, content.meaning, maxWidth) : [];

  const headerH = 120;
  const bodyH =
    zhLines.length * zhLineH +
    (pinyinLines.length ? 48 + pinyinLines.length * 46 : 0) +
    (meaningLines.length ? 36 + meaningLines.length * 42 : 0);
  const footerH = 110;
  const height = Math.max(960, headerH + bodyH + footerH + 140);

  canvas.width = width;
  canvas.height = height;

  // Card background (light or dark high-contrast)
  const isDark = content.theme === "dark";
  ctx.fillStyle = isDark ? "#0f172a" : "#ffffff";
  ctx.fillRect(0, 0, width, height);

  // Top accent bar
  ctx.fillStyle = isDark ? "#facc15" : "#dc2626";
  ctx.fillRect(0, 0, width, 20);

  ctx.fillStyle = isDark ? "#94a3b8" : "#64748b";
  ctx.font = `600 28px Inter, -apple-system, "PingFang SC", sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText(isDark ? "请打表 · TAXI ADDRESS CARD" : "请看这里 · SHOW TO LOCAL", width / 2, 82);

  // Main Chinese text
  let y = Math.max(headerH + 80, Math.round((height - bodyH) / 2) + zhSize * 0.4);
  ctx.fillStyle = isDark ? "#fde047" : "#0f172a";
  ctx.font = `700 ${zhSize}px "PingFang SC", "Hiragino Sans", "Microsoft YaHei", sans-serif`;
  for (const line of zhLines) {
    ctx.fillText(line, width / 2, y);
    y += zhLineH;
  }

  if (pinyinLines.length) {
    y += 28;
    ctx.fillStyle = isDark ? "#e2e8f0" : "#475569";
    ctx.font = `500 32px Inter, -apple-system, sans-serif`;
    for (const line of pinyinLines) {
      ctx.fillText(line, width / 2, y);
      y += 46;
    }
  }

  if (meaningLines.length) {
    y += 20;
    ctx.fillStyle = isDark ? "#94a3b8" : "#64748b";
    ctx.font = `500 28px Inter, -apple-system, "Apple SD Gothic Neo", "Hiragino Sans", sans-serif`;
    for (const line of meaningLines) {
      ctx.fillText(line, width / 2, y);
      y += 42;
    }
  }

  // Footer watermark
  ctx.fillStyle = "#94a3b8";
  ctx.font = `600 24px Inter, -apple-system, sans-serif`;
  ctx.fillText("gochinadesk.com · Offline Travel Show-Card", width / 2, height - 48);

  const a = document.createElement("a");
  a.href = canvas.toDataURL("image/png");
  a.download = filename;
  a.click();
}

/**
 * Full-screen card with large Chinese text, to show to taxi drivers, waiters, pharmacists, etc.
 * Includes 1-click Save-as-PNG for 100% offline use in photo gallery.
 * Usage: const sc = useShowCard(); sc.show({zh, pinyin, meaning}); <ShowCard {...sc} />
 */
export function ShowCard({
  content,
  close,
  lang: langProp,
}: {
  content: ShowContent | null;
  close: () => void;
  lang?: Lang;
}) {
  const pathname = usePathname() || "";
  const seg = pathname.split("/")[1] || "";
  const lang: Lang = langProp ?? (isLang(seg) ? seg : "en");

  useEffect(() => {
    if (!content) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    let lock: { release: () => Promise<void> } | null = null;
    const nav = navigator as Navigator & { wakeLock?: { request: (t: "screen") => Promise<{ release: () => Promise<void> }> } };
    nav.wakeLock?.request("screen").then((l) => (lock = l)).catch(() => {});
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lock?.release().catch(() => {});
    };
  }, [content, close]);

  if (!content) return null;
  const long = content.zh.length > 40;
  const isDark = content.theme === "dark";

  const headerHint = tx(
    t4(
      "请看这里 · Please read",
      "请看这里",
      "请看这里（店員・運転手に提示）",
      "请看这里 (현지인에게 보여주세요)"
    ),
    lang
  );

  return (
    <div
      className={`fixed inset-0 z-[100] flex h-dvh min-h-[100dvh] w-full flex-col ${isDark ? "bg-slate-950" : "bg-white"}`}
      onClick={close}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`flex shrink-0 items-center justify-between gap-2 border-b px-4 py-3 ${
          isDark ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
        }`}
      >
        <span className={`min-w-0 truncate text-sm font-medium ${isDark ? "text-amber-300" : "text-slate-500"}`}>{headerHint}</span>
        <div className="flex shrink-0 items-center gap-2">
          <SaveCardButton
            lang={lang}
            variant="pill"
            className={isDark ? "!min-h-[40px] !bg-amber-400 !text-slate-950 hover:!bg-amber-300" : "!min-h-[40px]"}
            onSave={() => downloadShowCardPng(content)}
          />
          <button
            type="button"
            onClick={close}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
              isDark ? "bg-slate-800 text-white hover:bg-slate-700" : "bg-slate-100 text-slate-900 hover:bg-slate-200"
            }`}
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-5 py-6 text-center">
        <div className="mx-auto flex min-h-full max-w-4xl flex-col items-center justify-center">
          <div
            className={`w-full whitespace-pre-line font-bold leading-snug [text-wrap:pretty] ${
              isDark ? "text-amber-300" : "text-slate-900"
            } ${long ? "text-xl sm:text-4xl" : "text-4xl sm:text-7xl"}`}
          >
            {content.zh}
          </div>
          {content.pinyin && (
            <div
              className={`mt-6 max-w-3xl rounded-xl border px-4 py-2.5 text-sm sm:text-base ${
                isDark
                  ? "border-slate-800 bg-slate-900/90 text-slate-200"
                  : "border-slate-200 bg-slate-50 text-slate-600"
              }`}
            >
              <span className="mr-1.5 font-semibold not-italic">
                {tx(t4("Say it:", "发音：", "読み方：", "발음:"), lang)}
              </span>
              <span className="italic">{content.pinyin}</span>
            </div>
          )}
          {content.meaning && (
            <div className={`mt-3 max-w-2xl text-sm sm:text-base ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              {content.meaning}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function useShowCard() {
  const [content, setContent] = useState<ShowContent | null>(null);
  return { content, show: setContent, close: () => setContent(null) };
}
