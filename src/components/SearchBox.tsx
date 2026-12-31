import { Lang, t4, tx } from "@/lib/i18n";
import { GUIDES } from "@/data/guides";
import { TOOLS } from "@/data/tools";
import { CITIES } from "@/data/cities";
import { MUST_EAT_DISHES, PROVINCE_FOOD_META } from "@/data/must-eat";
import { SearchBoxClient, SearchItem } from "./SearchBoxClient";

/** Server wrapper: builds a compact search index so initial HTML stays lean (<120 KB). */
export function SearchBox({ lang }: { lang: Lang }) {
  const index: SearchItem[] = [
    {
      title: ({ en: "China Regional Must-Eat Guide", zh: "中国 25 省必吃美食图鉴", ja: "中国25地域・必食郷土料理図鑑", ko: "중국 25개 지역 대표 미식 도감" })[lang],
      path: "/food",
      type: "guide" as const,
      hay: "food regional cuisine must eat 中国美食 地方菜 郷土料理 지역 음식",
    },
    ...PROVINCE_FOOD_META.map((province) => {
      const dishes = MUST_EAT_DISHES.filter((dish) => dish.provinceId === province.id);
      return {
        title: `${tx(province.name, lang)} ${tx(t4("Must-Eat Dishes", "必吃美食", "必食郷土料理", "대표 음식"), lang)} (${tx(province.cuisineSchool, lang)}) — ${dishes.slice(0, 2).map((dish) => tx(dish.name, lang)).join(", ")}`,
        path: `/food?province=${province.id}`,
        type: "guide" as const,
        hay: [
          province.id,
          province.zhShort,
          ...Object.values(province.name),
          ...Object.values(province.cuisineSchool),
          ...dishes.flatMap((dish) => [dish.zh, dish.pinyin, ...Object.values(dish.name)]),
        ].join(" "),
      };
    }),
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
