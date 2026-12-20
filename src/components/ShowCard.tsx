"use client";

import { useEffect, useState } from "react";
import { Check, Download, X } from "lucide-react";

export interface ShowContent {
  zh: string;
  pinyin?: string;
  /** Translation shown small under the Chinese text (in the reader's language). */
  meaning?: string;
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

function downloadShowCardPng(content: ShowContent) {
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

  // White card background
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  // Top red bar
  ctx.fillStyle = "#dc2626";
  ctx.fillRect(0, 0, width, 20);

  ctx.fillStyle = "#64748b";
  ctx.font = `600 28px Inter, -apple-system, "PingFang SC", sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText("请看这里 · SHOW TO LOCAL", width / 2, 82);

  // Main Chinese text
  let y = Math.max(headerH + 80, Math.round((height - bodyH) / 2) + zhSize * 0.4);
  ctx.fillStyle = "#0f172a";
  ctx.font = `700 ${zhSize}px "PingFang SC", "Hiragino Sans", "Microsoft YaHei", sans-serif`;
  for (const line of zhLines) {
    ctx.fillText(line, width / 2, y);
    y += zhLineH;
  }

  if (pinyinLines.length) {
    y += 28;
    ctx.fillStyle = "#475569";
    ctx.font = `500 32px Inter, -apple-system, sans-serif`;
    for (const line of pinyinLines) {
      ctx.fillText(line, width / 2, y);
      y += 46;
    }
  }

  if (meaningLines.length) {
    y += 20;
    ctx.fillStyle = "#64748b";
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
  a.download = "gochina-show-card.png";
  a.click();
}

/**
 * Full-screen card with large Chinese text, to show to taxi drivers, waiters, pharmacists, etc.
 * Includes 1-click Save-as-PNG for 100% offline use in photo gallery.
 * Usage: const sc = useShowCard(); sc.show({zh, pinyin, meaning}); <ShowCard {...sc} />
 */
export function ShowCard({ content, close }: { content: ShowContent | null; close: () => void }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!content) return;
    setSaved(false);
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

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    downloadShowCardPng(content);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-white" onClick={close} role="dialog" aria-modal="true">
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-3">
        <span className="text-sm font-medium text-slate-500">请看这里 · Please read</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-red-600"
          >
            {saved ? <Check className="h-4 w-4 text-emerald-400" /> : <Download className="h-4 w-4" />}
            <span>{saved ? "Saved PNG" : "Save PNG / 保存 / 画像保存 / 저장"}</span>
          </button>
          <button type="button" onClick={close} className="rounded-full bg-slate-100 p-2" aria-label="Close">
            <X className="h-6 w-6" />
          </button>
        </div>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-6 py-6 text-center">
        <div className={`whitespace-pre-line font-bold leading-snug text-slate-900 ${long ? "text-3xl sm:text-5xl" : "text-5xl sm:text-7xl"}`}>
          {content.zh}
        </div>
        {content.pinyin && <div className="mt-6 text-xl text-slate-500">{content.pinyin}</div>}
        {content.meaning && <div className="mt-3 max-w-2xl text-lg text-slate-400">{content.meaning}</div>}
      </div>
    </div>
  );
}

export function useShowCard() {
  const [content, setContent] = useState<ShowContent | null>(null);
  return { content, show: setContent, close: () => setContent(null) };
}
