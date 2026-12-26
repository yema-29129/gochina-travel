"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, House, LifeBuoy, TrainFront, Wrench } from "lucide-react";
import { href, t4, tx, type Lang } from "@/lib/i18n";

const tabs = [
  { path: "/", label: t4("Home", "首页", "ホーム", "홈"), icon: House },
  { path: "/tools", label: t4("Tools", "工具", "ツール", "도구"), icon: Wrench },
  { path: "/tools/china-metro-maps", label: t4("Metro", "地铁", "地下鉄", "지하철"), icon: TrainFront },
  { path: "/planner", label: t4("Planner", "行程", "旅程", "일정"), icon: CalendarDays },
  { path: "/tools/rescue-cards", label: t4("SOS", "求助", "救援", "구조"), icon: LifeBuoy },
];

export function MobileAppTabBar({ lang }: { lang: Lang }) {
  const homeHref = href(lang, "/");
  const pathname = (usePathname() || homeHref).replace(/\/+$/, "");
  const links = tabs.map((tab) => ({ ...tab, url: href(lang, tab.path) }));
  // Prefer the more specific Metro and SOS routes over their parent Tools tab.
  const activeHref = links.findLast(({ url }) =>
    pathname === url || (url !== homeHref && pathname.startsWith(`${url}/`)),
  )?.url;

  return (
    <nav
      aria-label={tx(t4("Quick navigation", "快捷导航", "クイックナビ", "빠른 탐색"), lang)}
      className="ios-glass ios-safe-bottom no-print embed-hide fixed inset-x-3 bottom-3 z-40 grid grid-cols-5 gap-1 rounded-[28px] border border-white/70 bg-white/75 p-1 shadow-[0_10px_30px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.9)] md:hidden"
    >
      {links.map(({ url, label, icon: Icon }) => (
        <Link
          key={url}
          href={url}
          aria-current={pathname === url ? "page" : activeHref === url ? "location" : undefined}
          className={`flex min-h-[48px] min-w-0 flex-col items-center justify-center gap-0.5 rounded-full text-[11px] leading-none transition active:scale-95 motion-reduce:transition-none ${
            activeHref === url ? "bg-red-600/12 font-bold text-red-600" : "font-medium text-slate-700"
          }`}
        >
          <Icon aria-hidden="true" className="size-5 shrink-0" />
          <span>{tx(label, lang)}</span>
        </Link>
      ))}
    </nav>
  );
}
