"use client";

import { useState } from "react";
import { Check, Code2, Copy } from "lucide-react";
import { t4, tx, type Lang } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import type { ToolId } from "@/data/types";

export function EmbedWidgetCard({
  lang,
  toolId,
  toolTitle,
}: {
  lang: Lang;
  toolId: ToolId;
  toolTitle: string;
}) {
  const [copied, setCopied] = useState(false);

  const canonicalUrl = `${SITE.url}/${lang}/tools/${toolId}`;
  const embedUrl = `${canonicalUrl}?embed=1`;
  const snippet = `<iframe src="${embedUrl}" width="100%" height="760" style="border:1px solid #e2e8f0;border-radius:12px;" loading="lazy" title="${toolTitle.replace(/"/g, "&quot;")}"></iframe>\n<p style="font-size:12px;margin-top:6px;"><a href="${canonicalUrl}" target="_blank" rel="noopener">Powered by GoChinaDesk.com</a></p>`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <details className="no-print embed-hide mt-6 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
      <summary className="flex min-h-[40px] cursor-pointer list-none items-center justify-between gap-2 text-sm font-bold text-slate-800 hover:text-red-600">
        <span className="inline-flex items-center gap-2">
          <Code2 className="h-4 w-4 text-slate-500" />
          {tx(
            t4(
              "Embed this free tool on your blog or website",
              "免费将此工具嵌入您的博客或网站",
              "この無料ツールをブログ・サイトに埋め込む",
              "이 무료 도구를 내 블로그·웹사이트에 임베드하기"
            ),
            lang
          )}
        </span>
        <span className="text-xs font-medium text-slate-400">iframe</span>
      </summary>

      <div className="mt-3 border-t border-slate-100 pt-3">
        <p className="text-xs text-slate-600">
          {tx(
            t4(
              "Copy the HTML snippet below to embed a clean, header-free version of this calculator on your travel blog or guide.",
              "复制下方 HTML 代码，即可在您的旅游博客或攻略页中嵌入无页头/页脚的纯净版交互工具。",
              "以下のHTMLコードをコピーするだけで、ヘッダーなしのシンプルなツールをブログ記事内に埋め込めます。",
              "아래 HTML 코드를 복사해 여행 블로그나 가이드 페이지에 헤더 없는 깔끔한 계산기를 무료로 삽입할 수 있습니다."
            ),
            lang
          )}
        </p>

        <pre className="mt-2.5 overflow-x-auto rounded-lg bg-slate-900 p-3 text-[11px] leading-relaxed text-slate-100">
          <code>{snippet}</code>
        </pre>

        <button
          type="button"
          onClick={handleCopy}
          className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-red-600"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied
            ? tx(t4("Copied embed code!", "已复制嵌入代码！", "コードをコピーしました！", "임베드 코드가 복사되었습니다!"), lang)
            : tx(t4("Copy embed code", "一键复制嵌入代码", "埋め込みコードをコピー", "임베드 코드 복사"), lang)}
        </button>
      </div>
    </details>
  );
}
