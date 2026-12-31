"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Bookmark, Check, Dices, Info, Maximize2, RotateCw, Search } from "lucide-react";
import { href, t4, tx, type Lang } from "@/lib/i18n";
import {
  FOOD_REGIONS,
  FOOD_TOUR_SLOTS,
  MUST_EAT_COURSES,
  MUST_EAT_DISHES,
  ORDER_MODIFIERS,
  PRICE_REALITY_NOTE,
  PROVINCE_DISH_COUNTS,
  PROVINCE_FOOD_META,
  type FoodRegionId,
  type MustEatCourse,
  type MustEatDish,
  type OrderModifierId,
  type ProvinceId,
} from "@/data/must-eat";
import { AFFILIATE_DISCLOSURE } from "@/config/affiliates";
import { ShowCard, useShowCard } from "@/components/ShowCard";

const KEY = "gochina-must-eat-v2";
type Checklist = Record<string, { saved: boolean; tried: boolean }>;
type View = "current" | "saved" | "tried";
type Comfort = "nonspicy" | "safe" | "veg" | "porkFree";

const S = {
  step: t4("Where are you traveling?", "选择目的地省份", "旅の行き先は？", "여행할 지역을 선택하세요"),
  grouped: t4("View All 25 Provinces (Grouped by Province)", "按省份分组浏览全国 25 省", "全25地域を地域別に見る", "25개 지역을 지역별로 모두 보기"),
  cities: t4("Key food cities", "代表美食城市", "主なグルメ都市", "대표 미식 도시"),
  cityGuide: t4("Read City Travel Guide →", "查看目的地城市攻略 →", "都市旅行ガイドを見る →", "도시 여행 가이드 보기 →"),
  journey: t4("Your tasting journey", "你的美食打卡", "食べ歩きの記録", "나의 미식 여행"),
  tried: t4("Tried", "已尝", "食べた", "먹어봄"),
  saved: t4("Saved", "想吃", "保存", "찜"),
  current: t4("Current Province", "当前省份", "選択中の地域", "현재 지역"),
  allDishes: t4("All Dishes", "全部美食", "すべての料理", "전체 음식"),
  savedList: t4("My Saved List", "我的想吃清单", "食べたいリスト", "찜한 음식"),
  triedList: t4("Tried ✓", "已尝 ✓", "食べた ✓", "먹어봄 ✓"),
  search: t4("Search dishes, provinces, Chinese or pinyin…", "搜索菜品、省份、中文或拼音…", "料理・地域・中国語・ピンインで検索…", "음식·지역·중국어·병음 검색…"),
  filters: t4("2 · Find your dish", "2 · 筛选适合你的菜", "2 · 料理を選ぶ", "2 · 음식 고르기"),
  comfort: t4("Diet & comfort", "辣度与饮食忌口", "辛さと食事制限", "맵기와 식단"),
  nonspicy: t4("Non-Spicy 0🌶️", "不辣 0🌶️", "辛さなし 0🌶️", "안 매운맛 0🌶️"),
  safe: t4("First-Timer Safe", "新手友好", "初めてでも安心", "첫 여행자 추천"),
  veg: t4("Vegetarian Friendly", "可做素食", "菜食対応可", "채식 가능"),
  porkFree: t4("Pork-Free / Halal", "无猪肉 / 清真", "豚肉なし・ハラール", "돼지고기 없음 · 할랄"),
  halal: t4("Halal (清真) Common", "常见清真餐馆", "清真の店が多い", "할랄(清真) 매장 흔함"),
  porkBadge: t4("Pork-Free", "不含猪肉", "豚肉不使用", "돼지고기 없음"),
  modifiers: t4("Waiter card requests", "点菜卡备注", "注文カードへの追加事項", "주문 카드 요청 사항"),
  spin: t4("Can't decide what to eat in {province}? Pick one for me", "不知道在{province}吃什么？帮我选一道", "{province}で何を食べる？一品選んで", "{province}에서 무엇을 먹을까요? 하나 골라줘"),
  pick: t4("Your pick", "为你推荐", "おすすめ", "추천 음식"),
  respin: t4("Pick again", "换一道", "もう一度選ぶ", "다시 뽑기"),
  show: t4("Show to Waiter", "给服务员看", "店員に見せる", "직원에게 보여주기"),
  want: t4("Want to Try", "想吃", "食べたい", "먹고 싶어요"),
  triedIt: t4("Tried It ✓", "吃过了 ✓", "食べた ✓", "먹어봤어요 ✓"),
  where: t4("How & where to order", "怎么点、去哪吃", "注文方法とお店選び", "주문 방법과 가게 선택"),
  caution: t4("Before you order / watch out", "点餐前注意", "注文前の注意", "주문 전 주의"),
  empty: t4("No dishes match these filters. Try clearing one.", "没有符合条件的菜，请取消一项筛选。", "該当する料理がありません。条件を一つ外してください。", "조건에 맞는 음식이 없어요. 필터를 하나 해제해 주세요."),
  tours: t4("Local guided food tours", "当地美食向导体验", "現地ガイドのグルメツアー", "현지 가이드 미식 투어"),
  random: t4("🎲 Random Pick", "🎲 随机选一道", "🎲 おまかせ", "🎲 무작위 추천"),
  orderCard: t4("Order Card", "点菜卡", "注文カード", "주문 카드"),
  note: t4("Tip:", "提示：", "ヒント：", "팁:"),
  optional: t4("Waiter card requests (optional)", "点菜卡备注（可选）", "注文カードへの追加事項（任意）", "주문 카드 요청 사항(선택)"),
};

export function MustEatHubClient({ lang }: { lang: Lang }) {
  const [state, setState] = useState<Checklist>({});
  const [hydrated, setHydrated] = useState(false);
  const [region, setRegion] = useState<"all" | FoodRegionId>("all");
  const [activeProvince, setActiveProvince] = useState<ProvinceId | "all-grouped">("beijing");
  const [course, setCourse] = useState<"all" | MustEatCourse>("all");
  const [comfort, setComfort] = useState<Comfort[]>([]);
  const [query, setQuery] = useState("");
  const [view, setView] = useState<View>("current");
  const [mods, setMods] = useState<OrderModifierId[]>([]);
  const [pick, setPick] = useState<string | null>(null);
  const pickRef = useRef<HTMLDivElement>(null);
  const sc = useShowCard();

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("province");
    const match = PROVINCE_FOOD_META.find((province) => province.id === requested);
    if (match) {
      setActiveProvince(match.id);
      setRegion(match.region);
    }
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          const clean: Checklist = {};
          for (const dish of MUST_EAT_DISHES) {
            const entry = (parsed as Record<string, unknown>)[dish.id];
            if (entry && typeof entry === "object") {
              clean[dish.id] = {
                saved: (entry as { saved?: unknown }).saved === true,
                tried: (entry as { tried?: unknown }).tried === true,
              };
            }
          }
          setState(clean);
        }
      }
    } catch {
      // Storage can be unavailable in private browsing.
    }
    setHydrated(true);
  }, []);

  const toggle = (id: string, key: "saved" | "tried") => {
    setState((previous) => {
      const next = {
        ...previous,
        [id]: {
          saved: previous[id]?.saved ?? false,
          tried: previous[id]?.tried ?? false,
          [key]: !previous[id]?.[key],
        },
      };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        // The checklist still works for this session.
      }
      return next;
    });
  };

  const selectRegion = (id: "all" | FoodRegionId) => {
    setRegion(id);
    setPick(null);
    if (id !== "all" && !PROVINCE_FOOD_META.some((province) => province.id === activeProvince && province.region === id)) {
      const first = PROVINCE_FOOD_META.find((province) => province.region === id);
      if (first) setActiveProvince(first.id);
    }
  };

  const toggleModifier = (id: OrderModifierId) => {
    setMods((previous) => {
      if (previous.includes(id)) return previous.filter((value) => value !== id);
      const compatible = previous.filter((value) =>
        !(id === "no-spicy" && value === "mild-spicy") &&
        !(id === "mild-spicy" && value === "no-spicy")
      );
      return [...compatible, id];
    });
  };

  const savedCount = hydrated ? Object.values(state).filter((entry) => entry.saved).length : 0;
  const triedCount = hydrated ? Object.values(state).filter((entry) => entry.tried).length : 0;
  const province = PROVINCE_FOOD_META.find((item) => item.id === activeProvince);
  const provinceOptions = PROVINCE_FOOD_META.filter((item) => region === "all" || item.region === region);
  const searchText = query.trim().toLowerCase();

  const visible = useMemo(() => MUST_EAT_DISHES.filter((dish) => {
    const origin = PROVINCE_FOOD_META.find((item) => item.id === dish.provinceId);
    const hay = [dish.id, dish.zh, dish.pinyin, ...Object.values(dish.name), ...Object.values(dish.originCity),
      ...(origin ? [...Object.values(origin.name), origin.zhShort, ...Object.values(origin.cuisineSchool)] : [])]
      .join(" ").toLowerCase();
    return (
      (view !== "current" || !!searchText || activeProvince === "all-grouped" || dish.provinceId === activeProvince) &&
      (view === "current" || (view === "saved" ? state[dish.id]?.saved : state[dish.id]?.tried)) &&
      (course === "all" || dish.course === course) &&
      (!comfort.includes("nonspicy") || dish.spice === 0) &&
      (!comfort.includes("safe") || dish.firstTimerSafe) &&
      (!comfort.includes("veg") || dish.vegetarianFriendly) &&
      (!comfort.includes("porkFree") || dish.porkFree || dish.halalCertifiedCommon) &&
      (!searchText || hay.includes(searchText))
    );
  }), [activeProvince, course, comfort, searchText, state, view]);

  const groups = PROVINCE_FOOD_META.map((item) => ({
    province: item,
    dishes: visible.filter((dish) => dish.provinceId === item.id),
  })).filter((group) => group.dishes.length > 0);

  const randomPick = () => {
    if (!province) return;
    const matches = visible.filter((dish) => dish.provinceId === province.id);
    if (!matches.length) return;
    const untried = matches.filter((dish) => !state[dish.id]?.tried);
    const pool = untried.length ? untried : matches;
    const alternatives = pool.filter((dish) => dish.id !== pick);
    const choices = alternatives.length ? alternatives : pool;
    setPick(choices[Math.floor(Math.random() * choices.length)].id);
    requestAnimationFrame(() => pickRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }));
  };

  const show = (dish: MustEatDish) => {
    const chosen = ORDER_MODIFIERS.filter((modifier) => mods.includes(modifier.id));
    const baseZh = dish.defaultOrderZh.startsWith("您好")
      ? dish.defaultOrderZh
      : `您好，我想点：\n${dish.defaultOrderZh}`;
    sc.show({
      zh: `${baseZh}${chosen.length ? `\n备注：${chosen.map((modifier) => modifier.zh).join("；")}` : ""}`,
      pinyin: `${dish.pinyin}${chosen.length ? ` · ${chosen.map((modifier) => modifier.pinyin).join("; ")}` : ""}`,
      meaning: `${tx(dish.name, lang)} (${tx(dish.originCity, lang)}) — ${tx(dish.portionSpec, lang)}`,
    });
  };

  const selected = MUST_EAT_DISHES.find((dish) => dish.id === pick);

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <h2 className="text-lg font-bold tracking-tight text-slate-900">{tx(S.step, lang)}</h2>
          <div className="flex flex-wrap items-center gap-1.5">
            {(["current", "saved", "tried"] as const).map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={view === item}
                onClick={() => setView(item)}
                className={`min-h-9 rounded-full border px-3 text-xs font-semibold transition max-md:min-h-10 ${view === item ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-slate-400"}`}
              >
                {tx(item === "current" ? activeProvince === "all-grouped" ? S.allDishes : S.current : item === "saved" ? S.saved : S.triedList, lang)}
                {item !== "current" ? ` (${item === "saved" ? savedCount : triedCount})` : ""}
              </button>
            ))}
            <button
              type="button"
              onClick={randomPick}
              disabled={!province || !visible.some((dish) => dish.provinceId === province.id)}
              className="min-h-9 rounded-full border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition hover:border-slate-900 disabled:cursor-not-allowed disabled:opacity-40 max-md:min-h-10"
              title={province ? tx(S.spin, lang).replace("{province}", tx(province.name, lang)) : tx(S.random, lang)}
            >
              {tx(S.random, lang)}
            </button>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {FOOD_REGIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={region === item.id}
              onClick={() => selectRegion(item.id)}
              className={`min-h-9 rounded-full px-3 text-xs font-semibold transition max-md:min-h-10 ${region === item.id ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
            >
              {tx(item.label, lang)}
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {provinceOptions.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={activeProvince === item.id}
              onClick={() => { setActiveProvince(item.id); setPick(null); setView("current"); }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-sm transition max-md:min-h-11 md:min-h-[38px] ${activeProvince === item.id ? "border-red-600 bg-red-600 text-white" : "border-slate-200 bg-white text-slate-800 hover:border-red-300"}`}
            >
              <span className={`inline-flex h-6 min-w-6 items-center justify-center rounded-md px-1 text-xs font-extrabold ${activeProvince === item.id ? "bg-white/20 text-white" : "bg-red-50 text-red-700"}`}>{item.zhShort}</span>
              <span className={`whitespace-nowrap ${activeProvince === item.id ? "font-bold" : "font-semibold"}`}>{tx(item.name, lang)}</span>
              <span className="text-xs opacity-75">({PROVINCE_DISH_COUNTS[item.id]})</span>
            </button>
          ))}
          <button
            type="button"
            aria-pressed={activeProvince === "all-grouped"}
            onClick={() => { setActiveProvince("all-grouped"); setRegion("all"); setPick(null); setView("current"); }}
            className={`inline-flex items-center rounded-xl border border-dashed px-2.5 py-1.5 text-sm font-bold transition max-md:min-h-11 md:min-h-[38px] ${activeProvince === "all-grouped" ? "border-red-600 bg-red-600 text-white" : "border-red-300 text-red-700 hover:bg-red-50"}`}
          >
            {tx(S.grouped, lang)}
          </button>
        </div>
      </div>

      {province && view === "current" && !searchText && (
        <div className="rounded-2xl border border-slate-200 bg-stone-50 p-5 sm:p-6">
          <div className="flex items-start gap-4 border-l-2 border-red-700 pl-4">
            <span className="flex h-12 min-w-12 items-center justify-center rounded-lg bg-white text-xl font-bold text-red-700">{province.zhShort}</span>
            <div className="min-w-0">
              <h2 className="text-xl font-bold tracking-tight text-slate-900">{tx(province.name, lang)}</h2>
              <p className="mt-0.5 text-sm font-medium text-slate-600">{tx(province.cuisineSchool, lang)}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{tx(province.flavorSignature, lang)}</p>
              <p className="mt-2 text-xs text-slate-500"><strong>{tx(S.cities, lang)}:</strong> {tx(province.keyCities, lang)}</p>
              {province.linkedCitySlug && (
                <Link href={href(lang, `/cities/${province.linkedCitySlug}`)} className="mt-2 inline-flex text-xs font-semibold text-red-700 hover:underline">
                  {tx(S.cityGuide, lang)}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      <aside className="flex gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-2.5 text-xs leading-relaxed text-slate-600">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p><strong className="text-slate-700">{tx(PRICE_REALITY_NOTE.title, lang)}:</strong> {tx(PRICE_REALITY_NOTE.body, lang)}</p>
      </aside>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={tx(S.search, lang)}
            aria-label={tx(S.search, lang)}
            className="min-h-10 w-full rounded-lg border border-slate-200 pl-9 pr-3 text-sm outline-none focus:border-slate-500 max-md:min-h-11"
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {MUST_EAT_COURSES.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={course === item.id}
              onClick={() => setCourse(item.id)}
              className={`min-h-9 rounded-full border px-3 text-xs font-semibold transition max-md:min-h-10 ${course === item.id ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 text-slate-600 hover:border-slate-400"}`}
            >
              {tx(item.label, lang)}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
          {(["nonspicy", "safe", "veg", "porkFree"] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={comfort.includes(item)}
              onClick={() => setComfort((previous) => previous.includes(item) ? previous.filter((value) => value !== item) : [...previous, item])}
              className={`min-h-9 rounded-full border px-3 text-xs font-semibold transition max-md:min-h-10 ${comfort.includes(item) ? "border-red-300 bg-red-50 text-red-800" : "border-slate-200 text-slate-600 hover:border-slate-400"}`}
            >
              {tx(S[item], lang)}
            </button>
          ))}
        </div>
        <details className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-600">
          <summary className="cursor-pointer font-semibold hover:text-slate-900">{tx(S.optional, lang)}{mods.length ? ` · ${mods.length}` : ""}</summary>
          <div className="mt-3 flex flex-wrap gap-2">
            {ORDER_MODIFIERS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={mods.includes(item.id)}
                onClick={() => toggleModifier(item.id)}
                className={`min-h-9 rounded-lg border px-3 text-left text-xs max-md:min-h-10 ${mods.includes(item.id) ? "border-red-300 bg-red-50 text-red-800" : "border-slate-200 hover:border-slate-400"}`}
              >
                <span className="font-semibold">{tx(item.label, lang)}</span> <span className="opacity-70">{item.zh}</span>
              </button>
            ))}
          </div>
        </details>
      </div>

      {selected && province?.id === selected.provinceId && (
        <div ref={pickRef} className="rounded-xl border border-slate-300 bg-stone-50 p-5">
          <div className="text-xs font-bold uppercase tracking-wide text-slate-500">{tx(S.pick, lang)} · {tx(province.name, lang)}</div>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900">{lang === "zh" ? selected.zh : `${tx(selected.name, lang)} · ${selected.zh}`}</h2>
          <p className="mt-1 text-sm text-slate-600">{tx(selected.authenticNote, lang)}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => show(selected)} className="min-h-10 rounded-lg border border-slate-900 bg-slate-900 px-3 text-xs font-semibold text-white hover:bg-slate-700">{tx(S.orderCard, lang)}</button>
            <button type="button" onClick={randomPick} className="flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-slate-900"><RotateCw className="h-3.5 w-3.5" />{tx(S.respin, lang)}</button>
          </div>
        </div>
      )}

      {!visible.length && <p className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-slate-600">{tx(S.empty, lang)}</p>}
      {groups.map(({ province: item, dishes }) => (
        <section key={item.id} aria-labelledby={`province-${item.id}`} className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
            <span className="flex h-11 min-w-11 items-center justify-center rounded-xl bg-red-50 text-xl font-black text-red-700">{item.zhShort}</span>
            <div><h2 id={`province-${item.id}`} className="text-xl font-extrabold text-slate-900">{tx(item.name, lang)} <span className="text-sm font-semibold text-slate-500">({dishes.length})</span></h2>
              <p className="text-sm text-slate-600">{tx(item.cuisineSchool, lang)}</p></div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {dishes.map((dish, index) => (
              <article
                key={dish.id}
                id={dish.id}
                className={`group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300 ${pick === dish.id ? "border-slate-900 ring-1 ring-slate-900" : ""}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="pt-1 font-mono text-xs font-semibold text-slate-400">{String(index + 1).padStart(2, "0")}</span>
                      <div className="min-w-0">
                        <h3 className="text-lg font-bold tracking-tight text-slate-900">{lang === "zh" ? dish.zh : tx(dish.name, lang)}</h3>
                        <p className="mt-0.5 text-xs">
                          {lang !== "zh" && <span className="font-medium text-slate-700">{dish.zh} </span>}
                          <span className="italic text-slate-400">{lang === "zh" ? dish.pinyin : `· ${dish.pinyin}`}</span>
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 gap-1.5">
                      <button
                        type="button"
                        title={tx(S.want, lang)}
                        aria-label={tx(S.want, lang)}
                        aria-pressed={hydrated && !!state[dish.id]?.saved}
                        onClick={() => toggle(dish.id, "saved")}
                        className={`flex h-8 w-8 items-center justify-center rounded-lg border transition max-md:h-10 max-md:w-10 ${state[dish.id]?.saved ? "border-red-200 bg-red-50 text-red-600" : "border-slate-200 text-slate-400 hover:text-slate-700"}`}
                      >
                        <Bookmark className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        title={tx(S.triedIt, lang)}
                        aria-label={tx(S.triedIt, lang)}
                        aria-pressed={hydrated && !!state[dish.id]?.tried}
                        onClick={() => toggle(dish.id, "tried")}
                        className={`flex h-8 w-8 items-center justify-center rounded-lg border transition max-md:h-10 max-md:w-10 ${state[dish.id]?.tried ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-slate-200 text-slate-400 hover:text-slate-700"}`}
                      >
                        <Check className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-slate-500">
                    <span>{tx(dish.originCity, lang)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{tx(MUST_EAT_COURSES.find((entry) => entry.id === dish.course)?.label ?? "", lang)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{dish.spice === 0 ? tx(t4("Non-spicy", "不辣", "辛さなし", "맵지 않음"), lang) : "🌶️".repeat(dish.spice)}</span>
                    {dish.halalCertifiedCommon ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-emerald-700">{tx(S.halal, lang)}</span>
                      </>
                    ) : dish.porkFree ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{tx(S.porkBadge, lang)}</span>
                      </>
                    ) : dish.vegetarianFriendly ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{tx(t4("Veg option", "可做素食", "菜食対応可", "채식 가능"), lang)}</span>
                      </>
                    ) : null}
                    <span aria-hidden="true">·</span>
                    <span>{tx(dish.portionSpec, lang)}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{tx(dish.authenticNote, lang)}</p>
                </div>
                <div className="mt-4 flex items-end justify-between gap-4 border-t border-slate-100 pt-3">
                  <p className="min-w-0 flex-1 text-xs leading-relaxed text-slate-500">
                    <strong className="font-semibold text-slate-600">{tx(S.note, lang)} </strong>
                    {tx(dish.whereToOrderTip, lang).replace(/[。.]+$/, "")} · {tx(dish.pitfallTip, lang)}
                  </p>
                  <button
                    type="button"
                    onClick={() => show(dish)}
                    className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white max-md:min-h-[42px]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    {tx(S.orderCard, lang)}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      {FOOD_TOUR_SLOTS.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-xl font-bold text-slate-900">{tx(S.tours, lang)}</h2>
          <p className="mt-1 text-xs text-slate-500">{tx(AFFILIATE_DISCLOSURE, lang)}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {FOOD_TOUR_SLOTS.filter((slot) => !!slot.url && (activeProvince === "all-grouped" || slot.provinceId === activeProvince)).map((slot) => (
              <a key={slot.provinceId} href={slot.url} rel="sponsored nofollow noopener noreferrer" target="_blank"
                className="rounded-xl border border-slate-200 p-4 font-semibold text-slate-900 hover:border-red-300">{tx(slot.title, lang)}</a>
            ))}
          </div>
        </section>
      )}
      <ShowCard {...sc} lang={lang} />
    </section>
  );
}
