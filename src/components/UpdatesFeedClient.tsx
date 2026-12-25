"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ExternalLink, Search } from "lucide-react";
import { href, Lang, t4, tx } from "@/lib/i18n";
import type { PolicyUpdate } from "@/data/updates";

export interface SerializedUpdate {
  slug: string;
  date: string;
  dateLabel: string;
  featured?: boolean;
  tag: string;
  tagTone: PolicyUpdate["tagTone"];
  title: string;
  summary: string;
  impact: string;
  sourceName: string;
  sourceUrl?: string;
}

const TAG_STYLES: Record<PolicyUpdate["tagTone"], string> = {
  red: "border-red-200 bg-red-50 text-red-700",
  blue: "border-blue-200 bg-blue-50 text-blue-700",
  emerald: "border-emerald-200 bg-emerald-50 text-emerald-700",
  amber: "border-amber-200 bg-amber-50 text-amber-800",
  violet: "border-violet-200 bg-violet-50 text-violet-700",
  sky: "border-sky-200 bg-sky-50 text-sky-700",
};

const PAGE_SIZE = 10;

export function UpdatesFeedClient({ lang, items }: { lang: Lang; items: SerializedUpdate[] }) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string>("__all__");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const tags = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of items) {
      map.set(item.tag, (map.get(item.tag) ?? 0) + 1);
    }
    return Array.from(map.entries());
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (activeTag !== "__all__" && item.tag !== activeTag) return false;
      if (!q) return true;
      return `${item.title} ${item.summary} ${item.impact} ${item.tag} ${item.sourceName}`.toLowerCase().includes(q);
    });
  }, [items, query, activeTag]);

  const shown = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;

  const allLabel = tx(t4("All Updates", "全部快讯", "すべて", "전체 보기"), lang);
  const searchPh = tx(
    t4("Search visa, 240h, tax refund, power bank, Canton Fair...", "搜索免签、240 小时、退税、充电宝、广交会...", "ビザ免除・240時間・免税・モバイルバッテリーを検索...", "무비자, 240시간, 택스리펀, 보조배터리 검색..."),
    lang
  );
  const emptyLabel = tx(
    t4("No matching policy updates found.", "没有找到匹配的政策快讯。", "該当するポリシー速報が見つかりませんでした。", "일치하는 정책 소식이 없습니다."),
    lang
  );
  const loadMoreLabel = tx(
    t4("Load more updates", "加载更多快讯", "さらに表示する", "더 보기"),
    lang
  );
  const sourceLabel = tx(t4("Source", "官方来源", "公式ソース", "공식 출처"), lang);
  const featuredLabel = tx(t4("Featured Alert", "重点推荐", "注目速報", "핵심 추천"), lang);

  return (
    <div className="space-y-5">
      {/* Search & Category Filter Bar */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder={searchPh}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-400 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setActiveTag("__all__");
              setVisibleCount(PAGE_SIZE);
            }}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              activeTag === "__all__"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {allLabel} ({items.length})
          </button>
          {tags.map(([tag, count]) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setActiveTag(tag);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                activeTag === tag
                  ? "bg-red-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {tag} ({count})
            </button>
          ))}
        </div>
      </div>

      {/* Compact Timeline News Feed */}
      {shown.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white py-12 text-center text-sm text-slate-500">
          {emptyLabel}
        </div>
      ) : (
        <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          {shown.map((item) => (
            <article
              key={item.slug}
              className={`group flex flex-col gap-3 p-4 transition sm:flex-row sm:items-start sm:gap-5 sm:px-6 sm:py-4 ${
                item.featured ? "bg-red-50/45 hover:bg-red-50/75" : "hover:bg-slate-50/80"
              }`}
            >
              {/* Left Column: Date + Tag */}
              <div className="flex shrink-0 flex-wrap items-center gap-2 sm:w-36 sm:flex-col sm:items-start sm:gap-1.5">
                <time dateTime={item.date} className="font-mono text-xs font-semibold text-slate-500">
                  {item.dateLabel}
                </time>
                <div className="flex flex-wrap items-center gap-1.5">
                  {item.featured && (
                    <span className="inline-flex items-center rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-bold text-white">
                      {featuredLabel}
                    </span>
                  )}
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${TAG_STYLES[item.tagTone]}`}
                  >
                    {item.tag}
                  </span>
                </div>
              </div>

              {/* Right Column: Title + 1-line impact + Official Source */}
              <div className="min-w-0 flex-1">
                <h2 className="text-base font-bold leading-snug text-slate-900 group-hover:text-red-600">
                  <Link href={href(lang, `/updates/${item.slug}`)} className="hover:underline">
                    {item.title}
                  </Link>
                </h2>
                <p className="mt-1 line-clamp-2 text-sm text-slate-600">{item.impact}</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                  {item.sourceUrl ? (
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-slate-500 hover:text-slate-900 hover:underline"
                    >
                      <span>
                        {sourceLabel}: {item.sourceName}
                      </span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="font-medium text-slate-500">
                      {sourceLabel}: {item.sourceName}
                    </span>
                  )}
                </div>
              </div>

              <Link
                href={href(lang, `/updates/${item.slug}`)}
                aria-label={item.title}
                className="hidden shrink-0 self-center rounded-lg p-2 text-slate-400 transition group-hover:bg-red-50 group-hover:text-red-600 sm:inline-flex"
              >
                <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      )}

      {hasMore && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-900"
          >
            {loadMoreLabel} ({filtered.length - visibleCount})
          </button>
        </div>
      )}
    </div>
  );
}
