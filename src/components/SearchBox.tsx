import { Lang, tx } from "@/lib/i18n";
import { GUIDES } from "@/data/guides";
import { TOOLS } from "@/data/tools";
import { CITIES } from "@/data/cities";
import { SearchBoxClient, SearchItem } from "./SearchBoxClient";

/** Server wrapper: builds a compact search index so initial HTML stays lean (<120 KB). */
export function SearchBox({ lang }: { lang: Lang }) {
  const index: SearchItem[] = [
    ...TOOLS.map((x) => ({
      title: tx(x.title, lang),
      path: `/tools/${x.id}`,
      type: "tool" as const,
      hay: x.id,
    })),
    ...CITIES.map((c) => ({
      title: `${tx(c.name, lang)} ${c.zh}`,
      path: `/cities/${c.id}`,
      type: "city" as const,
      hay: c.id,
    })),
    ...GUIDES.map((g) => ({
      title: tx(g.title, lang),
      path: `/guides/${g.slug}`,
      type: "guide" as const,
      hay: g.slug,
    })),
  ];
  return <SearchBoxClient lang={lang} index={index} />;
}
