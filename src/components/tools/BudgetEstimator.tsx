"use client";

import { useMemo, useState } from "react";
import {
  BedDouble,
  Coins,
  Info,
  Ticket,
  TrainFront,
  TramFront,
  Utensils,
} from "lucide-react";
import { L, Lang, t4, tx } from "@/lib/i18n";

type TravelStyle = "backpacker" | "midrange" | "comfort";
type CityTier = "tier1" | "tier2";
type CurrencyCode = "USD" | "EUR" | "GBP" | "AUD" | "JPY" | "KRW" | "CNY";

interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  /** How many units of this currency equal 1 CNY? Stored as CNY per 1 unit of foreign currency, or rate from CNY. Let's use perCny = units of currency per 1 CNY for super clean JPY/KRW math. */
  perCny: number;
  decimals: number;
}

const CURRENCIES: CurrencyConfig[] = [
  { code: "USD", symbol: "$", perCny: 0.138, decimals: 0 },
  { code: "EUR", symbol: "€", perCny: 0.128, decimals: 0 },
  { code: "GBP", symbol: "£", perCny: 0.109, decimals: 0 },
  { code: "AUD", symbol: "A$", perCny: 0.212, decimals: 0 },
  { code: "JPY", symbol: "¥", perCny: 21.0, decimals: 0 },
  { code: "KRW", symbol: "₩", perCny: 192.0, decimals: 0 },
  { code: "CNY", symbol: "¥", perCny: 1.0, decimals: 0 },
];

/** Base daily costs in CNY */
const COST_TABLE: Record<
  TravelStyle,
  Record<
    CityTier,
    {
      hotelRoomPerNight: number; // per room (shared by up to 2 travelers; backpacker is per bed)
      isPerBed?: boolean;
      foodPerPerson: number;
      localTransitPerPerson: number;
      hsrAvgPerPerson: number; // amortized intercity high-speed rail per day
      ticketsPerPerson: number; // paid attractions average per day
    }
  >
> = {
  backpacker: {
    tier1: {
      hotelRoomPerNight: 140,
      isPerBed: true,
      foodPerPerson: 95,
      localTransitPerPerson: 25,
      hsrAvgPerPerson: 110,
      ticketsPerPerson: 80,
    },
    tier2: {
      hotelRoomPerNight: 95,
      isPerBed: true,
      foodPerPerson: 70,
      localTransitPerPerson: 20,
      hsrAvgPerPerson: 95,
      ticketsPerPerson: 70,
    },
  },
  midrange: {
    tier1: {
      hotelRoomPerNight: 520,
      foodPerPerson: 200,
      localTransitPerPerson: 65,
      hsrAvgPerPerson: 165,
      ticketsPerPerson: 130,
    },
    tier2: {
      hotelRoomPerNight: 340,
      foodPerPerson: 150,
      localTransitPerPerson: 45,
      hsrAvgPerPerson: 135,
      ticketsPerPerson: 110,
    },
  },
  comfort: {
    tier1: {
      hotelRoomPerNight: 1250,
      foodPerPerson: 420,
      localTransitPerPerson: 160,
      hsrAvgPerPerson: 290,
      ticketsPerPerson: 200,
    },
    tier2: {
      hotelRoomPerNight: 820,
      foodPerPerson: 310,
      localTransitPerPerson: 110,
      hsrAvgPerPerson: 230,
      ticketsPerPerson: 165,
    },
  },
};

const STYLES: { id: TravelStyle; title: L; desc: L }[] = [
  {
    id: "backpacker",
    title: t4("Backpacker", "穷游背包客", "バックパッカー", "배낭여행"),
    desc: t4(
      "Hostel dorms, street food & noodles, metro/bus, 2nd-class rail.",
      "青旅床位、街头小吃与面馆、地铁公交、高铁二等座。",
      "ホステル・屋台や麺類・地下鉄・新幹線2等車。",
      "호스텔 도미토리·로컬 식당·지하철·고속철 2등석."
    ),
  },
  {
    id: "midrange",
    title: t4("Mid-Range", "舒适中档", "スタンダード", "중급 스탠다드"),
    desc: t4(
      "Clean 3–4★ chain hotels (Atour/JI), local restaurants + cafés, metro + DiDi, 2nd-class rail.",
      "亚朵/全季等品质酒店、特色正餐与咖啡、地铁+滴滴、高铁二等座。",
      "中級ホテル（Atour/全季等）・人気店・地下鉄+DiDi・新幹線2等。",
      "3~4성급 깔끔한 호텔·현지 맛집·지하철+DiDi·고속철 2등석."
    ),
  },
  {
    id: "comfort",
    title: t4("Comfort / Boutique", "轻奢品质游", "コンフォート", "프리미엄·럭셔리"),
    desc: t4(
      "5★ / boutique hotels, signature dining, frequent DiDi Premier, 1st-class rail.",
      "五星/精品酒店、招牌餐厅体验、专车出行、高铁一等座。",
      "5つ星/ブティックホテル・名店ディナー・DiDi優先・新幹線1等車。",
      "5성급/부티크 호텔·파인다이닝·DiDi 프리미엄·고속철 1등석."
    ),
  },
];

const TIERS: { id: CityTier; title: L; desc: L }[] = [
  {
    id: "tier1",
    title: t4("Tier 1 Cities", "一线城市", "一線都市", "1선 도시"),
    desc: t4(
      "Beijing, Shanghai, Shenzhen, Guangzhou",
      "北京、上海、深圳、广州",
      "北京・上海・深圳・広州",
      "베이징·상하이·선전·광저우"
    ),
  },
  {
    id: "tier2",
    title: t4("Tier 2 / Scenic Cities", "新一线 / 热门旅游城市", "二線・人気観光都市", "2선·인기 관광도시"),
    desc: t4(
      "Chengdu, Xi'an, Hangzhou, Chongqing, Suzhou, Guilin",
      "成都、西安、杭州、重庆、苏州、桂林",
      "成都・西安・杭州・重慶・蘇州・桂林",
      "청두·시안·항저우·충칭·쑤저우·구이린"
    ),
  },
];

const U = {
  styleLabel: t4("1. Choose Travel Style", "1. 选择旅行方式", "1. 旅行スタイル", "1. 여행 스타일"),
  tierLabel: t4("2. Primary City Tier", "2. 主要城市档位", "2. 主な訪問都市", "2. 주요 방문 도시"),
  daysLabel: t4("Trip Days", "出行天数", "旅行日数", "여행 일수"),
  travelersLabel: t4("Travelers", "出行人数", "人数", "여행 인원"),
  currencyLabel: t4("Display Currency", "显示货币", "表示通貨", "표시 통화"),
  includeHsr: t4(
    "Include intercity High-Speed Rail (~1 leg every 3 days)",
    "包含城际高铁交通费（按每 3 天跨城 1 次估算）",
    "都市間の高速鉄道費を含める（3日に1回移動想定）",
    "도시 간 고속철(HSR) 비용 포함 (3일당 1회 이동 기준)"
  ),
  perPersonDay: t4("Est. Per Person / Day", "人均每日预算", "1人1日あたり目安", "1인 1일 예상 경비"),
  totalTrip: t4("Total Trip Estimate", "行程总预算", "旅行総額目安", "총 여행 경비 예상"),
  cnyRef: t4("In Chinese Yuan (CNY)", "折合人民币", "人民元換算", "위안화(CNY) 기준"),
  breakdownTitle: t4("Daily Cost Breakdown (Per Person)", "人均每日各项开支拆解", "1人1日あたりの内訳", "1인 1일 항목별 내역"),
  hotel: t4("Hotel / Stay", "酒店住宿", "宿泊費", "숙박비"),
  hotelSharedNote: t4("Room split", "双人间均摊", "2名1室割り勘", "2인 1실 분담"),
  hotelDormNote: t4("Per dorm bed", "按床位计", "ドミトリー1床", "도미토리 1인"),
  food: t4("Food & Drinks", "餐饮美食", "食事・カフェ", "식비·카페"),
  transit: t4("Metro & DiDi", "地铁与滴滴", "地下鉄・DiDi", "지하철·DiDi"),
  hsr: t4("Intercity High-Speed Rail", "城际高铁均摊", "高速鉄道（日割り）", "고속철 (일할 계산)"),
  tickets: t4("Attraction Tickets", "景区门票", "観光入場料", "관광지 입장료"),
  tipTitle: t4("Smart China Budgeting Tips (2026)", "中国旅行省钱与预算贴士（2026）", "中国旅行の予算節約コツ（2026）", "중국 여행 경비 절약 팁 (2026)"),
  tips: [
    t4(
      "Almost all major sights (Forbidden City, Terracotta Army, Zhangjiajie, Avatar Mountains) charge ¥40–¥230 entry tickets — always budget for tickets separately from flights/hotels.",
      "中国绝大多数知名景点（故宫、兵马俑、张家界等）均收 ¥40–¥230 门票，务必在机酒之外单独预留门票预算。",
      "故宮・兵馬俑・張家界など主要観光地はほぼ有料（40〜230元）。航空券・ホテルとは別に入場料を見込んでおきましょう。",
      "자금성·병마용·장가계 등 주요 명소는 대부분 유료(40~230위안)이므로 입장료 예산을 따로 잡아야 합니다."
    ),
    t4(
      "Alipay & WeChat Pay waive the 3% foreign card fee on single transactions ≤ ¥200 — most meals, metro rides, and DiDi trips fall below ¥200!",
      "支付宝与微信支付对单笔 ≤ ¥200 的外卡消费免收 3% 手续费，日常餐饮、地铁与滴滴基本都能享受零手续费。",
      "Alipay・WeChat Payは1回200元以下なら海外カード手数料3%無料。食事や地下鉄・DiDiの多くは200元以下に収まります。",
      "알리페이·위챗페이는 건당 200위안 이하 해외카드 수수료(3%)가 면제되어 식사·지하철·DiDi는 대부분 무료입니다."
    ),
    t4(
      "Hotel rates in China are charged per room (not per person). Traveling as a pair cuts your accommodation cost per person in half.",
      "中国酒店按「间」而非按「人」收费，两人同行住标间/大床房可让人均住宿成本直接减半。",
      "中国のホテルは1室料金制。2名でシェアすれば1人あたりの宿泊費が半額になります。",
      "중국 호텔은 1인당이 아닌 객실당 요금이라 2인이 함께 묵으면 숙박비가 절반으로 줄어듭니다."
    ),
  ],
  daysUnit: t4("days", "天", "日間", "일"),
  peopleUnit: t4("travelers", "人", "名", "명"),
  roomsUnit: t4("room(s)", "间房", "室", "객실"),
};

export default function BudgetEstimator({ lang }: { lang: Lang }) {
  const T = (l: L) => tx(l, lang);
  const defaultCurrency: CurrencyCode =
    lang === "ko" ? "KRW" : lang === "ja" ? "JPY" : lang === "zh" ? "CNY" : "USD";
  const defaultDays = lang === "ko" || lang === "ja" ? 4 : lang === "zh" ? 7 : 10;

  const [style, setStyle] = useState<TravelStyle>("midrange");
  const [tier, setTier] = useState<CityTier>("tier1");
  const [days, setDays] = useState<number>(defaultDays);
  const [travelers, setTravelers] = useState<number>(2);
  const [currencyCode, setCurrencyCode] = useState<CurrencyCode>(defaultCurrency);
  const [includeHsr, setIncludeHsr] = useState<boolean>(true);

  const currency = CURRENCIES.find((c) => c.code === currencyCode) ?? CURRENCIES[0];

  const fmt = (cny: number) => {
    const val = Math.round(cny * currency.perCny).toLocaleString("en-US");
    if (lang === "ja" && currency.code === "JPY") return `約${val}円`;
    if (lang === "ja" && currency.code === "CNY") return `${val}元`;
    return `${currency.symbol}${val}`;
  };

  const fmtCny = (cny: number) => {
    const val = Math.round(cny).toLocaleString("en-US");
    return lang === "ja" ? `${val}元` : `¥${val}`;
  };

  const calc = useMemo(() => {
    const safeDays = Math.max(1, Math.min(60, days || 1));
    const safeTravelers = Math.max(1, Math.min(12, travelers || 1));
    const base = COST_TABLE[style][tier];
    const rooms = base.isPerBed ? safeTravelers : Math.ceil(safeTravelers / 2);
    const hotelPerPersonDay = (base.hotelRoomPerNight * rooms) / safeTravelers;
    const foodPerPersonDay = base.foodPerPerson;
    const transitPerPersonDay = base.localTransitPerPerson;
    const hsrPerPersonDay = includeHsr ? base.hsrAvgPerPerson : 0;
    const ticketsPerPersonDay = base.ticketsPerPerson;

    const perPersonDay =
      hotelPerPersonDay +
      foodPerPersonDay +
      transitPerPersonDay +
      hsrPerPersonDay +
      ticketsPerPersonDay;

    const totalCny = perPersonDay * safeDays * safeTravelers;

    const items = [
      {
        id: "hotel",
        Icon: BedDouble,
        label: T(U.hotel),
        sub: base.isPerBed
          ? T(U.hotelDormNote)
          : `${rooms} ${T(U.roomsUnit)} · ${T(U.hotelSharedNote)}`,
        cny: hotelPerPersonDay,
        color: "bg-indigo-500",
      },
      {
        id: "food",
        Icon: Utensils,
        label: T(U.food),
        sub: "",
        cny: foodPerPersonDay,
        color: "bg-amber-500",
      },
      {
        id: "transit",
        Icon: TramFront,
        label: T(U.transit),
        sub: "",
        cny: transitPerPersonDay,
        color: "bg-sky-500",
      },
      {
        id: "hsr",
        Icon: TrainFront,
        label: T(U.hsr),
        sub: "",
        cny: hsrPerPersonDay,
        color: "bg-emerald-500",
      },
      {
        id: "tickets",
        Icon: Ticket,
        label: T(U.tickets),
        sub: "",
        cny: ticketsPerPersonDay,
        color: "bg-rose-500",
      },
    ];

    return { safeDays, safeTravelers, rooms, perPersonDay, totalCny, items };
  }, [style, tier, days, travelers, includeHsr, lang]);

  return (
    <div className="space-y-6">
      {/* Controls Card */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        {/* Travel Style */}
        <div>
          <label className="block text-sm font-bold text-slate-900">{T(U.styleLabel)}</label>
          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
            {STYLES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStyle(s.id)}
                className={`rounded-xl border p-3.5 text-left transition ${
                  style === s.id
                    ? "border-red-600 bg-red-50 text-red-950"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <div className="text-sm font-bold">{T(s.title)}</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{T(s.desc)}</p>
              </button>
            ))}
          </div>
        </div>

        {/* City Tier */}
        <div className="border-t border-slate-100 pt-5">
          <label className="block text-sm font-bold text-slate-900">{T(U.tierLabel)}</label>
          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
            {TIERS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTier(t.id)}
                className={`rounded-xl border p-3.5 text-left transition ${
                  tier === t.id
                    ? "border-red-600 bg-red-50 text-red-950"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <div className="text-sm font-bold">{T(t.title)}</div>
                <p className="mt-0.5 text-xs text-slate-600">{T(t.desc)}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Days, Travelers, Currency */}
        <div className="grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-3">
          <div>
            <label className="flex items-center justify-between text-sm font-semibold text-slate-800">
              <span>{T(U.daysLabel)}</span>
              <span className="font-bold text-red-600">
                {calc.safeDays} {T(U.daysUnit)}
              </span>
            </label>
            <input
              type="range"
              min={1}
              max={30}
              value={calc.safeDays}
              onChange={(e) => setDays(Number(e.target.value))}
              className="mt-2.5 w-full accent-red-600"
            />
          </div>

          <div>
            <label className="flex items-center justify-between text-sm font-semibold text-slate-800">
              <span>{T(U.travelersLabel)}</span>
              <span className="font-bold text-red-600">
                {calc.safeTravelers} {T(U.peopleUnit)}
              </span>
            </label>
            <input
              type="range"
              min={1}
              max={8}
              value={calc.safeTravelers}
              onChange={(e) => setTravelers(Number(e.target.value))}
              className="mt-2.5 w-full accent-red-600"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-800">{T(U.currencyLabel)}</label>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {CURRENCIES.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setCurrencyCode(c.code)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-bold transition ${
                    currencyCode === c.code
                      ? "border-red-600 bg-red-600 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {c.code}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* HSR Toggle */}
        <div className="border-t border-slate-100 pt-4">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              checked={includeHsr}
              onChange={(e) => setIncludeHsr(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-red-600 focus:ring-red-500"
            />
            {T(U.includeHsr)}
          </label>
        </div>
      </div>

      {/* Headline Totals */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-semibold text-slate-500">{T(U.perPersonDay)}</div>
          <div className="mt-1.5 text-3xl font-extrabold text-slate-900">{fmt(calc.perPersonDay)}</div>
          <div className="mt-1 text-xs font-medium text-slate-500">
            ≈ {fmtCny(calc.perPersonDay)} CNY / {T(U.daysUnit)}
          </div>
        </div>

        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-5">
          <div className="text-xs font-semibold text-emerald-800">
            {T(U.totalTrip)} ({calc.safeTravelers} {T(U.peopleUnit)} × {calc.safeDays} {T(U.daysUnit)})
          </div>
          <div className="mt-1.5 text-3xl font-extrabold text-emerald-900">{fmt(calc.totalCny)}</div>
          <div className="mt-1 text-xs font-semibold text-emerald-700">
            {currency.code} · {T(U.cnyRef)} {fmtCny(calc.totalCny)}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Coins className="h-3.5 w-3.5 text-amber-500" />
            {T(U.cnyRef)}
          </div>
          <div className="mt-1.5 text-3xl font-extrabold text-slate-900">{fmtCny(calc.totalCny)}</div>
          <div className="mt-1 text-xs font-medium text-slate-500">
            {fmtCny(calc.perPersonDay * calc.safeDays)} / {T(U.peopleUnit)}
          </div>
        </div>
      </div>

      {/* Breakdown Bars */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="text-base font-bold text-slate-900">{T(U.breakdownTitle)}</h2>
        <div className="mt-4 space-y-4">
          {calc.items.map((item) => {
            const Icon = item.Icon;
            const pct = calc.perPersonDay > 0 ? Math.round((item.cny / calc.perPersonDay) * 100) : 0;
            return (
              <div key={item.id}>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 font-semibold text-slate-800">
                    <Icon className="h-4 w-4 text-slate-500" />
                    <span>{item.label}</span>
                    {item.sub && (
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-500">
                        {item.sub}
                      </span>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-slate-900">{fmt(item.cny)}</span>
                    <span className="ml-2 text-xs text-slate-500">
                      ({fmtCny(item.cny)} · {pct}%)
                    </span>
                  </div>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${item.color}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tips Box */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <Info className="h-4 w-4 text-red-600" />
          {T(U.tipTitle)}
        </div>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-slate-600">
          {U.tips.map((tip, idx) => (
            <li key={idx}>{T(tip)}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
