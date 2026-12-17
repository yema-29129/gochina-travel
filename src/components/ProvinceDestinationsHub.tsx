"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ExternalLink,
  MapPin,
  Search,
  ShieldCheck,
  Ticket,
} from "lucide-react";
import { href, Lang, L, t4, tx } from "@/lib/i18n";

type RegionId = "all" | "north" | "east" | "southwest" | "south" | "central" | "nwne";
type ThemeId = "all" | "unesco" | "nature" | "cyberpunk" | "family" | "business";

interface AttractionItem {
  name: L;
  /** If ticketed, opens a direct Klook search URL (auto-monetized by Travelpayouts Drive!) */
  klookQuery?: string;
  /** Approx ticket price in USD for Western anchor */
  priceUsd?: string;
}

interface CitySpot {
  city: L;
  guideId?: string;
  spots: AttractionItem[];
}

interface ProvinceEntry {
  id: string;
  region: Exclude<RegionId, "all">;
  themes: Exclude<ThemeId, "all">[];
  province: L;
  tagline: L;
  hook: L;
  /** Strictly verified exact-landmark photo ONLY — omit if not visually verified */
  image?: string;
  /** Bespoke editorial Chinese watermark + gradient when no verified landmark photo is set */
  emblem?: string;
  gradient?: string;
  transit240?: boolean;
  specialNote?: L;
  bestTime: L;
  klookDestQuery: string;
  cities: CitySpot[];
}

const klookUrl = (q: string, lang: Lang) => {
  const prefix = lang === "en" ? "/en-US" : lang === "ja" ? "/ja" : lang === "ko" ? "/ko" : "";
  return `https://www.klook.com${prefix}/search/result/?query=${encodeURIComponent(q)}`;
};

const tripToursUrl = (q: string) =>
  `https://www.trip.com/things-to-do/list?keyword=${encodeURIComponent(q)}`;

const PROVINCES: ProvinceEntry[] = [
  /* ===================== NORTH CHINA ===================== */
  {
    id: "beijing",
    region: "north",
    themes: ["unesco", "family"],
    province: t4("Beijing", "北京市", "北京市", "베이징시"),
    tagline: t4("Imperial Palaces & Great Wall", "千年皇城与万里长城", "千年の古都と万里の長城", "천년 황성과 만리장성"),
    hook: t4(
      "Walk 600-year-old emperor halls by morning, toast Peking duck in lantern-lit hutongs by night.",
      "上午登万里长城逛紫禁城，晚上钻灯笼胡同吃烤鸭。",
      "朝は600年の歴史を誇る紫禁城と万里の長城を巡り、夜は提灯が灯る胡同で本場の北京ダックを堪能。",
      "오전에는 600년 역사의 자금성과 만리장성을 걷고, 밤에는 홍등 켜진 후퉁에서 정통 베이징덕을 즐겨보세요."
    ),
    image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=900&q=75",
    transit240: true,
    bestTime: t4("Apr–May, Sep–Oct", "4–5 月、9–10 月", "4〜5月・9〜10月", "4~5월, 9~10월"),
    klookDestQuery: "Beijing attractions tickets",
    cities: [
      {
        city: t4("Beijing", "北京", "北京", "베이징"),
        guideId: "beijing",
        spots: [
          { name: t4("Forbidden City (故宫)", "故宫博物院", "故宮博物院（紫禁城）", "자금성 (고궁박물원)"), klookQuery: "Forbidden City Beijing ticket", priceUsd: "$9" },
          { name: t4("Mutianyu Great Wall (慕田峪长城)", "慕田峪长城", "慕田峪長城", "무톈위 만리장성"), klookQuery: "Mutianyu Great Wall ticket shuttle", priceUsd: "$22" },
          { name: t4("Temple of Heaven (天坛)", "天坛公园", "天壇公園", "천단공원"), klookQuery: "Temple of Heaven Beijing ticket", priceUsd: "$5" },
          { name: t4("Summer Palace (颐和园)", "颐和园", "頤和園", "이화원"), klookQuery: "Summer Palace Beijing ticket", priceUsd: "$8" },
          { name: t4("Universal Beijing Resort (环球影城)", "北京环球影城", "ユニバーサル・北京・リゾート", "유니버설 베이징 리조트"), klookQuery: "Universal Studios Beijing ticket", priceUsd: "$65" },
        ],
      },
    ],
  },
  {
    id: "shanxi",
    region: "north",
    themes: ["unesco"],
    province: t4("Shanxi", "山西省", "山西省", "산시성 (山西)"),
    tagline: t4("Black Myth: Wukong & Ancient Grottoes", "黑神话取景地 · 千年古建", "『黒神話：悟空』聖地＆古建築", "‘검은 신화: 오공’ 성지 & 천년 고건축"),
    hook: t4(
      "Cliff-hanging wooden monasteries, 51,000 carved Buddhas, and China's best-preserved walled ancient town.",
      "悬崖千年悬空寺、五万尊云冈石窟大佛与平遥古城。",
      "断崖絶壁に建つ懸空寺、5万体超の雲岡石窟、明清の街並みが残る世界遺産・平遥古城が見どころ。",
      "절벽 위 현공사, 5만여 불상이 새겨진 운강석굴, 가장 잘 보존된 핑야오 고성을 만날 수 있습니다."
    ),
    emblem: "晋",
    gradient: "from-amber-950 via-stone-900 to-slate-950",
    transit240: true,
    bestTime: t4("May–Oct", "5–10 月", "5〜10月", "5~10월"),
    klookDestQuery: "Datong Pingyao Shanxi tour",
    cities: [
      {
        city: t4("Datong & Pingyao", "大同 / 平遥", "大同・平遥", "다퉁 · 핑야오"),
        spots: [
          { name: t4("Yungang Grottoes (云冈石窟)", "云冈石窟", "雲岡石窟", "운강석굴"), klookQuery: "Yungang Grottoes Datong tour", priceUsd: "$17" },
          { name: t4("Hanging Temple (悬空寺)", "恒山悬空寺", "恒山・懸空寺", "항산 현공사"), klookQuery: "Hanging Temple Datong tour", priceUsd: "$18" },
          { name: t4("Pingyao Ancient City (平遥古城)", "平遥古城", "平遥古城", "핑야오 고성"), klookQuery: "Pingyao Ancient City ticket", priceUsd: "$18" },
        ],
      },
    ],
  },
  {
    id: "tianjin",
    region: "north",
    themes: ["cyberpunk"],
    province: t4("Tianjin", "天津市", "天津市", "톈진시"),
    tagline: t4("30-Min Bullet Train Day Trip from Beijing", "京津 30 分钟欧风海河城", "北京から高速鉄道30分・洋風港町", "베이징에서 고속철 30분 · 유럽풍 야경"),
    hook: t4(
      "European-style villas, neon Haihe river bridges, and a giant Ferris wheel built right over a river.",
      "五大道欧式洋楼、海河夜景与跨河摩天轮天津之眼。",
      "歴史ある洋館が並ぶ五大道、ライトアップされた海河の橋並み、橋の上に立つ大観覧車「天津之眼」が人気。",
      "유럽풍 저택이 늘어선 오대도, 화려한 하이허 강 야경, 다리 위 대관람차 ‘톈진의 눈’이 매력적입니다."
    ),
    emblem: "津",
    gradient: "from-sky-950 via-slate-900 to-indigo-950",
    transit240: true,
    bestTime: t4("Apr–Jun, Sep–Oct", "4–6 月、9–10 月", "4〜6月・9〜10月", "4~6월, 9~10월"),
    klookDestQuery: "Tianjin day tour from Beijing",
    cities: [
      {
        city: t4("Tianjin", "天津", "天津", "톈진"),
        spots: [
          { name: t4("Five Great Avenues (五大道)", "五大道风貌区", "五大道歴史建築エリア", "오대도 역사거리") },
          { name: t4("Tianjin Eye Ferris Wheel (天津之眼)", "天津之眼摩天轮", "天津之眼（大観覧車）", "톈진의 눈 대관람차"), klookQuery: "Tianjin Eye Ferris Wheel", priceUsd: "$11" },
          { name: t4("Porcelain House (瓷房子)", "瓷房子", "瓷房子（磁器ハウス）", "도자기 박물관 (츠팡즈)"), klookQuery: "Tianjin day tour", priceUsd: "$7" },
        ],
      },
    ],
  },

  /* ===================== EAST CHINA ===================== */
  {
    id: "shanghai",
    region: "east",
    themes: ["cyberpunk", "family", "business"],
    province: t4("Shanghai", "上海市", "上海市", "상하이시"),
    tagline: t4("Futuristic Skyline, Art Deco & Disney", "魔都天际线 · 迪士尼 · 国际展会", "近未来摩天楼・ディズニー・国際都市", "미래형 스카이라인 · 디즈니 · 국제 전시"),
    hook: t4(
      "1920s jazz-age Bund architecture facing Blade Runner skyscrapers — China's easiest gateway for first-timers.",
      "外滩百年万国建筑隔江对望未来摩天群，老外赴华最丝滑第一站。",
      "1920年代の西洋建築が並ぶ外灘と近未来の浦東摩天楼が向かい合う絶景。初めての中国旅行に最も快適な玄関口です。",
      "1920년대 와이탄 근대 건축물과 미래형 푸둥 마천루가 마주 보는 도시. 첫 중국 여행의 가장 편한 관문입니다."
    ),
    image: "https://images.unsplash.com/photo-1548919973-5cef591cdbc9?auto=format&fit=crop&w=900&q=75",
    transit240: true,
    bestTime: t4("Mar–May, Oct–Nov", "3–5 月、10–11 月", "3〜5月・10〜11月", "3~5월, 10~11월"),
    klookDestQuery: "Shanghai attractions tickets",
    cities: [
      {
        city: t4("Shanghai", "上海", "上海", "상하이"),
        guideId: "shanghai",
        spots: [
          { name: t4("Shanghai Disneyland (上海迪士尼)", "上海迪士尼乐园", "上海ディズニーランド", "상하이 디즈니랜드"), klookQuery: "Shanghai Disneyland ticket", priceUsd: "$65" },
          { name: t4("Shanghai Tower Observatory (上海中心 118F)", "上海中心大厦观光厅", "上海タワー展望台（118階）", "상하이 타워 전망대 (118층)"), klookQuery: "Shanghai Tower Observatory ticket", priceUsd: "$25" },
          { name: t4("Yu Garden (豫园)", "豫园", "豫園（よえん）", "예원"), klookQuery: "Yu Garden Shanghai tour", priceUsd: "$6" },
          { name: t4("Huangpu River Night Cruise (黄浦江夜游)", "黄浦江夜景游船", "黄浦江ナイトクルーズ", "황푸강 야경 유람선"), klookQuery: "Huangpu River cruise Shanghai", priceUsd: "$18" },
          { name: t4("The Bund & Wukang Rd (外滩与武康路)", "外滩 & 武康路", "外灘＆武康路", "와이탄 & 우캉루") },
        ],
      },
    ],
  },
  {
    id: "zhejiang",
    region: "east",
    themes: ["nature", "unesco", "business"],
    province: t4("Zhejiang", "浙江省", "浙江省", "저장성"),
    tagline: t4("West Lake, Water Towns & Yiwu Trade", "诗画西湖 · 乌镇水乡 · 义乌采购", "西湖の絶景・烏鎮水郷＆義烏市場", "서호 풍경 · 우전 수향마을 · 이우 시장"),
    hook: t4(
      "Misty willow-lined West Lake, lantern-lit canal boats in Wuzhen — plus the world's largest wholesale market in Yiwu.",
      "烟雨西湖泛舟、乌镇摇橹船夜景，外加全球最大义乌商贸城。",
      "柳が揺れる世界遺産・西湖や提灯が水面に映る烏鎮の運河散策に加え、世界最大級の卸売市場・義烏も擁します。",
      "버드나무 드리운 항저우 서호와 낭만적인 우전 수향 야경, 세계 최대 도매시장 이우까지 모두 만날 수 있습니다."
    ),
    image: "https://images.unsplash.com/photo-1731152603302-60bf370dd1f9?auto=format&fit=crop&w=900&q=75",
    transit240: true,
    bestTime: t4("Mar–May, Sep–Nov", "3–5 月、9–11 月", "3〜5月・9〜11月", "3~5월, 9~11월"),
    klookDestQuery: "Hangzhou Wuzhen tour tickets",
    cities: [
      {
        city: t4("Hangzhou, Wuzhen & Yiwu", "杭州 / 乌镇 / 义乌", "杭州・烏鎮・義烏", "항저우 · 우전 · 이우"),
        spots: [
          { name: t4("West Lake Boat & Impression Show (西湖游船与印象西湖)", "西湖游船 & 最忆是杭州演出", "西湖遊覧船＆水上ショー", "서호 유람선 & 인상서호 공연"), klookQuery: "Hangzhou West Lake tour", priceUsd: "$15" },
          { name: t4("Lingyin Temple (灵隐寺)", "灵隐寺 & 飞来峰", "霊隠寺＆飛来峰", "영은사 & 비래봉"), klookQuery: "Lingyin Temple Hangzhou", priceUsd: "$10" },
          { name: t4("Wuzhen Water Town (乌镇西栅)", "乌镇西栅景区", "烏鎮（西柵エリア）", "우전 서책 수향마을"), klookQuery: "Wuzhen Water Town ticket tour", priceUsd: "$21" },
          { name: t4("Yiwu International Trade City (义乌国际商贸城)", "义乌国际商贸城（商务采购）", "義烏国際商貿城（仕入れ市場）", "이우 국제상무성 (도매 시장)") },
        ],
      },
    ],
  },
  {
    id: "jiangsu",
    region: "east",
    themes: ["unesco"],
    province: t4("Jiangsu", "江苏省", "江蘇省", "장쑤성"),
    tagline: t4("Venice of the East & Ming Capitals", "苏州古典园林 · 六朝古都南京", "東洋のベニス蘇州庭園＆古都南京", "동양의 베니스 쑤저우 정원 & 고도 난징"),
    hook: t4(
      "Only 25 minutes by bullet train from Shanghai: UNESCO scholar gardens, silk canals and Ming Dynasty tombs.",
      "上海高铁 25 分钟直达：东方威尼斯苏州园林与南京明孝陵。",
      "上海から高速鉄道でわずか25分。世界遺産の蘇州古典庭園や運河の街並み、南京の明代史跡を気軽に巡れます。",
      "상하이에서 고속철로 단 25분! 유네스코 세계유산 쑤저우 정원과 운하, 난징 명효릉을 가볍게 다녀올 수 있습니다."
    ),
    image: "https://images.unsplash.com/photo-1694918398482-a0b6778cda01?auto=format&fit=crop&w=900&q=75",
    transit240: true,
    bestTime: t4("Mar–May, Sep–Nov", "3–5 月、9–11 月", "3〜5月・9〜11月", "3~5월, 9~11월"),
    klookDestQuery: "Suzhou Nanjing day tour tickets",
    cities: [
      {
        city: t4("Suzhou & Nanjing", "苏州 / 南京", "蘇州・南京", "쑤저우 · 난징"),
        spots: [
          { name: t4("Humble Administrator's Garden (拙政园)", "拙政园", "拙政園（蘇州庭園）", "졸정원"), klookQuery: "Humble Administrator Garden Suzhou", priceUsd: "$11" },
          { name: t4("Suzhou Museum by I.M. Pei (苏州博物馆)", "贝聿铭苏州博物馆", "蘇州博物館（I.M.ペイ設計）", "쑤저우 박물관 (I.M. 페이 설계)") },
          { name: t4("Ming Xiaoling & Qinhuai River (明孝陵与秦淮河)", "南京明孝陵 & 夫子庙秦淮游船", "南京・明孝陵＆秦淮河クルーズ", "난징 명효릉 & 친화이강 유람선"), klookQuery: "Nanjing tour tickets", priceUsd: "$10" },
        ],
      },
    ],
  },
  {
    id: "anhui",
    region: "east",
    themes: ["nature", "unesco"],
    province: t4("Anhui", "安徽省", "安徽省", "안후이성"),
    tagline: t4("Sea of Clouds on Yellow Mountain", "水墨黄山云海 · 徽派宏村", "水墨画の雲海・黄山＆宏村古村", "수묵화 같은 황산 운해 & 훙춘 고촌"),
    hook: t4(
      "Granite peaks piercing seas of clouds that inspired 1,000 years of Chinese ink paintings, paired with white-walled villages.",
      "千年水墨画原型黄山奇松云海，配粉墙黛瓦宏村水墨倒影。",
      "千年の水墨画のモデルとなった奇松と雲海の名峰・黄山、白壁黒瓦が湖面に映る世界遺産・宏村を満喫。",
      "천년 수묵화의 영감이 된 황산의 기암과 운해, 흰 벽과 검은 기와가 어우러진 훙춘 고촌이 어우러집니다."
    ),
    image: "https://images.unsplash.com/photo-1751891312036-14ec49afbf6b?auto=format&fit=crop&w=900&q=75",
    transit240: true,
    bestTime: t4("Apr–Jun, Sep–Nov", "4–6 月、9–11 月", "4〜6月・9〜11月", "4~6월, 9~11월"),
    klookDestQuery: "Mount Huangshan Yellow Mountain ticket",
    cities: [
      {
        city: t4("Huangshan", "黄山", "黄山", "황산"),
        spots: [
          { name: t4("Mount Huangshan & Cableway (黄山风景区与索道)", "黄山门票 + 索道", "黄山風景区＆ロープウェイ", "황산 풍경구 & 케이블카"), klookQuery: "Huangshan Mountain ticket cable car", priceUsd: "$27" },
          { name: t4("Hongcun Ancient Village (宏村古村)", "宏村景区", "宏村（世界遺産古村）", "훙춘 고촌"), klookQuery: "Hongcun Village Huangshan", priceUsd: "$14" },
        ],
      },
    ],
  },
  {
    id: "fujian",
    region: "east",
    themes: ["unesco"],
    province: t4("Fujian", "福建省", "福建省", "푸젠성"),
    tagline: t4("Round Tulou Fortresses & Car-Free Island", "世遗福建土楼 · 鼓浪屿海岛", "世界遺産の円形土楼＆コロンス島", "세계유산 원형 토루 & 구랑위 섬"),
    hook: t4(
      "Giant circular earthen clan fortresses straight out of Mulan, plus Xiamen's car-free piano island.",
      "《花木兰》同款圆形世遗土楼群，与厦门无车钢琴小岛鼓浪屿。",
      "映画『ムーラン』にも登場する巨大な円形集合住宅・福建土楼と、車の走らない美しいピアノの島・鼓浪嶼（コロンス島）。",
      "영화 ‘뮬란’에 등장한 거대한 원형 토루 군락과 차 없는 피아노의 섬 샤먼 구랑위가 기다립니다."
    ),
    emblem: "闽",
    gradient: "from-teal-950 via-emerald-950 to-slate-950",
    transit240: true,
    bestTime: t4("Mar–May, Oct–Dec", "3–5 月、10–12 月", "3〜5月・10〜12月", "3~5월, 10~12월"),
    klookDestQuery: "Xiamen Gulangyu Fujian Tulou tour",
    cities: [
      {
        city: t4("Xiamen & Zhangzhou", "厦门 / 漳州", "廈門・漳州", "샤먼 · 장저우"),
        spots: [
          { name: t4("Fujian Tulou Day Tour (福建土楼一日游)", "南靖 / 永定土楼群", "福建土楼日帰りツアー", "푸젠 토루 일일 투어"), klookQuery: "Fujian Tulou tour from Xiamen", priceUsd: "$35" },
          { name: t4("Gulangyu Island Ferry & Gardens (鼓浪屿)", "鼓浪屿船票与景点", "鼓浪嶼（コロンス島）フェリー＆散策", "구랑위 페리 & 정원"), klookQuery: "Gulangyu Island Xiamen", priceUsd: "$12" },
        ],
      },
    ],
  },
  {
    id: "jiangxi",
    region: "east",
    themes: ["nature", "unesco"],
    province: t4("Jiangxi", "江西省", "江西省", "장시성"),
    tagline: t4("1,000-Year Porcelain Capital & Cliff Village", "千年瓷都景德镇 · 悬崖望仙谷", "陶磁器の都・景徳鎮＆断崖の望仙谷", "천년 도자기 도시 징더전 & 절벽 왕셴구"),
    hook: t4(
      "Watch master artisans throw blue-and-white porcelain in Jingdezhen and stay at a glowing fairy-tale cliff village.",
      "在千年瓷都体验青花瓷手作，夜游悬崖瀑布仙侠村望仙谷。",
      "千年の歴史を誇る磁器の都・景徳鎮で職人の技を間近に見学し、夜は断崖に灯る幻想的な望仙谷へ。",
      "천년 도자기의 고장 징더전에서 청화백자 공예를 보고, 밤에는 절벽 위 환상적인 왕셴구 마을을 거닐어 보세요."
    ),
    emblem: "赣",
    gradient: "from-blue-950 via-slate-900 to-cyan-950",
    transit240: true,
    bestTime: t4("Mar–May, Sep–Nov", "3–5 月、9–11 月", "3〜5月・9〜11月", "3~5월, 9~11월"),
    klookDestQuery: "Jingdezhen Wangxian Valley tour",
    cities: [
      {
        city: t4("Jingdezhen & Shangrao", "景德镇 / 上饶", "景徳鎮・上饒", "징더전 · 상라오"),
        spots: [
          { name: t4("Wangxian Valley Cliff Village (望仙谷)", "上饶望仙谷", "上饒・望仙谷（断崖の村）", "상라오 왕셴구 절벽 마을"), klookQuery: "Wangxian Valley ticket", priceUsd: "$18" },
          { name: t4("Wuyuan Huangling Village (婺源篁岭)", "婺源篁岭索道门票", "婺源・篁嶺（ロープウェイ付き）", "우위안 황링 마을"), klookQuery: "Wuyuan Huangling", priceUsd: "$20" },
          { name: t4("Jingdezhen Imperial Kiln Museum (御窑博物馆)", "景德镇御窑博物馆", "景徳鎮・御窯博物館", "징더전 어요 박물관") },
        ],
      },
    ],
  },

  /* ===================== SOUTHWEST CHINA ===================== */
  {
    id: "sichuan",
    region: "southwest",
    themes: ["family", "nature", "unesco"],
    province: t4("Sichuan", "四川省", "四川省", "쓰촨성"),
    tagline: t4("Giant Pandas, Fiery Hotpot & Jiuzhaigou", "大熊猫故乡 · 川菜火锅 · 九寨沟", "パンダの故郷・本場火鍋＆九寨溝", "판다의 고향 · 쓰촨 훠궈 · 주자이거우"),
    hook: t4(
      "See baby giant pandas munching bamboo at 8 AM, sip jasmine tea in bamboo parks, and explore turquoise alpine lakes.",
      "清晨看顶流大熊猫啃竹子、公园竹椅喝盖碗茶，奔赴九寨沟童话彩池。",
      "朝8時に元気な子パンダに会い、公園の茶館でゆったり過ごし、エメラルドグリーンの九寨溝へ足を延ばせます。",
      "아침 8시에 대나무 먹는 아기 판다를 만나고, 공원 찻집에서 여유를 즐긴 뒤 에메랄드빛 주자이거우로 떠나보세요."
    ),
    image: "https://images.unsplash.com/photo-1729862564072-a7b749321b90?auto=format&fit=crop&w=900&q=75",
    transit240: true,
    bestTime: t4("Mar–Jun, Sep–Nov", "3–6 月、9–11 月", "3〜6月・9〜11月", "3~6월, 9~11월"),
    klookDestQuery: "Chengdu Panda Jiuzhaigou Leshan tickets",
    cities: [
      {
        city: t4("Chengdu & Western Sichuan", "成都 / 川西", "成都・川西", "청두 · 쓰촨 서부"),
        guideId: "chengdu",
        spots: [
          { name: t4("Chengdu Giant Panda Base (大熊猫基地)", "成都大熊猫基地", "成都ジャイアントパンダ基地", "청두 자이언트 판다 기지"), klookQuery: "Chengdu Giant Panda Base ticket", priceUsd: "$8" },
          { name: t4("Leshan Giant Buddha (乐山大佛)", "乐山大佛游船/门票", "楽山大仏（クルーズ・入場）", "러산 대불 (유람선/입장권)"), klookQuery: "Leshan Giant Buddha tour from Chengdu", priceUsd: "$12" },
          { name: t4("Sanxingdui Museum (三星堆博物馆)", "三星堆博物馆", "三星堆博物館", "삼성퇴 박물관"), klookQuery: "Sanxingdui Museum ticket", priceUsd: "$10" },
          { name: t4("Jiuzhaigou Valley (九寨沟)", "九寨沟门票+观光车", "九寨溝（入場＋園内バス）", "주자이거우 (입장권+셔틀)"), klookQuery: "Jiuzhaigou Valley ticket tour", priceUsd: "$38" },
        ],
      },
    ],
  },
  {
    id: "chongqing",
    region: "southwest",
    themes: ["cyberpunk"],
    province: t4("Chongqing", "重庆市", "重慶市", "충칭시"),
    tagline: t4("8D Cyberpunk City & Monorail Through Buildings", "8D 魔幻山城 · 轻轨穿楼", "8Dサイバー都市＆ビル貫通モノレール", "8D 사이버펑크 도시 & 빌딩 관통 열차"),
    hook: t4(
      "Step out on the 22nd floor and find yourself on a street! Glowing cliffside stilt houses and sizzling hotpot.",
      "22 楼出门还是大马路！打卡李子坝轻轨穿楼与千与千寻洪崖洞夜景。",
      "22階から外に出るとそこが地上道路！ビルを貫くモノレールや千と千尋の世界のような洪崖洞夜景、激旨火鍋が待っています。",
      "22층에서 문을 열면 도로가 펼쳐지는 마법 같은 입체 도시! 빌딩 관통 모노레일, 홍야동 야경, 정통 훠궈를 즐겨보세요."
    ),
    image: "https://images.unsplash.com/photo-1646715658442-4026aabeaeac?auto=format&fit=crop&w=900&q=75",
    transit240: true,
    bestTime: t4("Mar–May, Sep–Nov", "3–5 月、9–11 月", "3〜5月・9〜11月", "3~5월, 9~11월"),
    klookDestQuery: "Chongqing tour Wulong cruise tickets",
    cities: [
      {
        city: t4("Chongqing", "重庆", "重慶", "충칭"),
        guideId: "chongqing",
        spots: [
          { name: t4("Wulong Karst Three Natural Bridges (武隆天生三桥)", "武隆天生三桥", "武隆カルスト・天生三橋", "우룽 카르스트 천생삼교"), klookQuery: "Wulong Karst Chongqing tour", priceUsd: "$42" },
          { name: t4("Two Rivers Night Cruise (两江夜游)", "重庆两江夜游船票", "重慶・両江ナイトクルーズ", "충칭 양강 야경 유람선"), klookQuery: "Chongqing Two Rivers Night Cruise", priceUsd: "$22" },
          { name: t4("Hongyadong & Liziba Monorail (洪崖洞与李子坝)", "洪崖洞 & 李子坝轻轨穿楼", "洪崖洞＆李子壩モノレール", "홍야동 & 리즈바 모노레일") },
        ],
      },
    ],
  },
  {
    id: "yunnan",
    region: "southwest",
    themes: ["nature", "unesco"],
    province: t4("Yunnan", "云南省", "雲南省", "윈난성"),
    tagline: t4("Snow Peaks, Ancient Towns & Tiger Leaping Gorge", "玉龙雪山 · 丽江大理 · 虎跳峡", "雪山・麗江＆大理古鎮・虎跳峡", "옥룡설산 · 리장·다리 고성 · 호도협"),
    hook: t4(
      "China's eternal-spring playground: cobblestone canal towns, 4,500m snow cable cars, and Himalayan-edge trekking.",
      "四季如春的彩云之南：雪山冰川索道、大理洱海骑行与虎跳峡世界级徒步。",
      "一年中春のように過ごしやすい雲南省。石畳の麗江古城、標高4,500mの玉龍雪山ロープウェイ、虎跳峡トレッキングが人気。",
      "사계절 봄처럼 온화한 윈난성. 운하가 흐르는 리장 고성, 해발 4,500m 옥룡설산 케이블카, 호도협 트레킹을 즐겨보세요."
    ),
    image: "https://images.unsplash.com/photo-1677922069736-288fd584c916?auto=format&fit=crop&w=900&q=75",
    transit240: true,
    bestTime: t4("Year-round (best Mar–May, Sep–Nov)", "四季皆宜", "通年（特に3〜5月・9〜11月）", "연중 쾌적 (추천 3~5월, 9~11월)"),
    klookDestQuery: "Lijiang Dali Shangri-La Yunnan tour",
    cities: [
      {
        city: t4("Lijiang, Dali & Shangri-La", "丽江 / 大理 / 香格里拉", "麗江・大理・シャングリラ", "리장 · 다리 · 샹그릴라"),
        guideId: "yunnan",
        spots: [
          { name: t4("Jade Dragon Snow Mountain (玉龙雪山)", "玉龙雪山冰川索道", "玉龍雪山（氷河ロープウェイ）", "옥룡설산 (빙하 케이블카)"), klookQuery: "Jade Dragon Snow Mountain Lijiang", priceUsd: "$45" },
          { name: t4("Tiger Leaping Gorge Trek (虎跳峡)", "虎跳峡徒步", "虎跳峡トレッキング", "호도협 트레킹"), klookQuery: "Tiger Leaping Gorge tour", priceUsd: "$30" },
          { name: t4("Songzanlin Monastery (松赞林寺)", "香格里拉松赞林寺", "シャングリラ・松賛林寺", "샹그릴라 송찬림사"), klookQuery: "Shangri-La Yunnan tour", priceUsd: "$13" },
        ],
      },
    ],
  },

  /* ===================== SOUTH CHINA & GREATER BAY ===================== */
  {
    id: "guangxi",
    region: "south",
    themes: ["nature"],
    province: t4("Guangxi", "广西壮族自治区", "広西チワン族自治区", "광시 좡족 자치구"),
    tagline: t4("20-Yuan Karst Peaks & Bamboo Rafting", "甲天下桂林山水 · 阳朔竹筏", "20元札の絶景・桂林山水＆竹いかだ", "20위안 지폐 절경 · 구이린 산수 & 뗏목"),
    hook: t4(
      "Drift past surreal limestone mountains printed on China's ¥20 banknote and watch sunrise over dragon-spine rice terraces.",
      "乘竹筏漂流 20 元人民币实景漓江山水，看龙脊梯田日出云海。",
      "20元札に描かれた幻想的なカルスト峰林を漓江クルーズで巡り、龍脊棚田の朝日と雲海を堪能できます。",
      "중국 20위안 지폐 속 환상적인 카르스트 봉우리 사이를 유람선으로 누비고, 용척계단식 논 일출을 감상하세요."
    ),
    image: "https://images.unsplash.com/photo-1537531383496-f4749b8032cf?auto=format&fit=crop&w=900&q=75",
    transit240: true,
    bestTime: t4("Apr–Oct", "4–10 月", "4〜10月", "4~10월"),
    klookDestQuery: "Guilin Yangshuo Li River cruise",
    cities: [
      {
        city: t4("Guilin & Yangshuo", "桂林 / 阳朔", "桂林・陽朔", "구이린 · 양숴"),
        guideId: "guilin",
        spots: [
          { name: t4("Li River 4-Star Cruise (漓江精华游船)", "漓江四星游船", "漓江4つ星クルーズ", "리강 4성급 유람선"), klookQuery: "Li River Cruise Guilin Yangshuo", priceUsd: "$55" },
          { name: t4("Yulong River Bamboo Rafting (遇龙河竹筏)", "阳朔遇龙河竹筏", "陽朔・遇龍河竹いかだ下り", "양숴 위룽강 대나무 뗏목"), klookQuery: "Yulong River bamboo rafting Yangshuo", priceUsd: "$28" },
          { name: t4("Longji Rice Terraces (龙脊梯田)", "龙脊梯田一日游", "龍脊棚田日帰りツアー", "용척계단식 논 일일 투어"), klookQuery: "Longji Rice Terraces tour Guilin", priceUsd: "$35" },
        ],
      },
    ],
  },
  {
    id: "guangdong",
    region: "south",
    themes: ["business", "cyberpunk"],
    province: t4("Guangdong", "广东省", "広東省", "광둥성"),
    tagline: t4("Canton Fair, Dim Sum & Drone-Delivery Tech", "广交会 · 粤式早茶 · 深圳硬核科技", "広州交易会・本場飲茶＆深圳テック", "캔톤페어 · 광둥 딤섬 · 선전 테크"),
    hook: t4(
      "Order lunch delivered by autonomous drones in Shenzhen, feast on Cantonese dim sum, and attend the global Canton Fair.",
      "在深圳体验无人机空投外卖、打卡华强北硬核科技，在广州逛广交会叹早茶。",
      "深圳ではドローン配達や華強北の最新ガジェットを体験、広州では本場の飲茶や世界最大級の広州交易会を楽しめます。",
      "선전에서는 드론 배달과 화창베이 최첨단 테크를 체험하고, 광저우에서는 정통 딤섬과 캔톤페어를 함께 즐길 수 있습니다."
    ),
    image: "https://images.unsplash.com/photo-1568904536453-763a39512530?auto=format&fit=crop&w=900&q=75",
    transit240: true,
    bestTime: t4("Oct–Mar", "10 月–次年 3 月", "10月〜翌3月", "10월~이듬해 3월"),
    klookDestQuery: "Guangzhou Shenzhen attractions tickets",
    cities: [
      {
        city: t4("Guangzhou & Shenzhen", "广州 / 深圳", "広州・深圳", "광저우 · 선전"),
        spots: [
          { name: t4("Canton Tower & Pearl River Cruise (广州塔与珠江夜游)", "广州塔 & 珠江夜游", "広州タワー＆珠江ナイトクルーズ", "광저우 타워 & 주강 야경 유람선"), klookQuery: "Canton Tower Guangzhou ticket", priceUsd: "$21" },
          { name: t4("Chimelong Safari Park (长隆野生动物世界)", "广州长隆野生动物世界", "広州長隆野生動物世界", "광저우 창룽 사파리 파크"), klookQuery: "Chimelong Safari Park Guangzhou", priceUsd: "$42" },
          { name: t4("Canton Fair / Huaqiangbei Tech (广交会 / 华强北)", "广交会琶洲馆 / 深圳华强北", "広州交易会 / 深圳・華強北", "캔톤페어 / 선전 화창베이") },
        ],
      },
    ],
  },
  {
    id: "hk-macau",
    region: "south",
    themes: ["cyberpunk", "family", "business"],
    province: t4("Hong Kong & Macau", "香港 & 澳门", "香港＆マカオ", "홍콩 & 마카오"),
    tagline: t4("Victoria Harbour, Disney & Portuguese Heritage", "维港夜景 · 迪士尼 · 澳门大三巴", "ビクトリア港夜景・ディズニー＆マカオ", "빅토리아 하버 · 디즈니 · 마카오 유산"),
    hook: t4(
      "Ride the 14-minute bullet train straight into Mainland China after dim sum, Victoria Peak views, and Macau egg tarts.",
      "太平山顶俯瞰维港、逛香港迪士尼与澳门大三巴，14 分钟高铁无缝直达内地。",
      "ビクトリアピークからの百万ドルの夜景、香港ディズニー、マカオの世界遺産を満喫し、高速鉄道14分で中国本土へ直行。",
      "빅토리아 피크 야경, 홍콩 디즈니랜드, 마카오 에그타르트를 즐긴 뒤 고속철 14분이면 바로 중국 본토로 이동합니다."
    ),
    image: "https://images.unsplash.com/photo-1536599018102-9f803c140fc1?auto=format&fit=crop&w=900&q=75",
    specialNote: t4(
      "Separate immigration from Mainland China",
      "与内地分属不同口岸",
      "中国本土とは出入国審査が別になります",
      "중국 본토와 출입국 심사가 별도로 진행됩니다"
    ),
    bestTime: t4("Oct–Apr", "10 月–次年 4 月", "10月〜翌4月", "10월~이듬해 4월"),
    klookDestQuery: "Hong Kong Macau attractions tickets",
    cities: [
      {
        city: t4("Hong Kong & Macau", "香港 / 澳门", "香港・マカオ", "홍콩 · 마카오"),
        spots: [
          { name: t4("Victoria Peak Tram & Sky Terrace (太平山顶缆车)", "太平山顶缆车套票", "ピークトラム＆スカイテラス", "빅토리아 피크트램 & 스카이테라스"), klookQuery: "Hong Kong Peak Tram ticket", priceUsd: "$18" },
          { name: t4("Hong Kong Disneyland (香港迪士尼)", "香港迪士尼乐园", "香港ディズニーランド", "홍콩 디즈니랜드"), klookQuery: "Hong Kong Disneyland ticket", priceUsd: "$82" },
          { name: t4("Ngong Ping 360 Cable Car (昂坪 360 缆车)", "昂坪 360 水晶缆车", "昂坪360ケーブルカー", "옹핑 360 케이블카"), klookQuery: "Ngong Ping 360 cable car Hong Kong", priceUsd: "$32" },
        ],
      },
    ],
  },

  /* ===================== CENTRAL CHINA ===================== */
  {
    id: "hunan",
    region: "central",
    themes: ["nature"],
    province: t4("Hunan", "湖南省", "湖南省", "후난성"),
    tagline: t4("Avatar Floating Mountains & Waterfall Town", "阿凡达悬浮山 · 凤凰古城 · 芙蓉镇", "『アバター』奇岩群＆滝の古鎮", "아바타 절벽산 · 펑황고성 · 부용진"),
    hook: t4(
      "Ride the world's tallest outdoor glass elevator up Avatar's sandstone pillars, then sleep beside a glowing waterfall town.",
      "乘世界最高百龙天梯直冲阿凡达仙境，夜宿挂在瀑布上的千年芙蓉镇。",
      "世界最高クラスの屋外エレベーターで『アバター』の奇岩絶景へ。夜は滝の上に浮かぶ幻想的な芙蓉鎮に宿泊。",
      "세계 최고 높이 야외 유리 엘리베이터로 아바타 기암괴석에 오르고, 폭포 위 반짝이는 부용진에서 하룻밤을 보내세요."
    ),
    image: "https://images.unsplash.com/photo-1561031454-4f1331bd2a34?auto=format&fit=crop&w=900&q=75",
    transit240: true,
    bestTime: t4("Apr–Jun, Sep–Nov", "4–6 月、9–11 月", "4〜6月・9〜11月", "4~6월, 9~11월"),
    klookDestQuery: "Zhangjiajie Tianmen Mountain tickets",
    cities: [
      {
        city: t4("Zhangjiajie & Fenghuang", "张家界 / 凤凰古城", "張家界・鳳凰古城", "장자제 · 펑황고성"),
        guideId: "zhangjiajie",
        spots: [
          { name: t4("Zhangjiajie National Forest Park (武陵源阿凡达山)", "张家界森林公园 4 日票", "張家界国家森林公園（4日間券）", "장자제 국가삼림공원 (4일권)"), klookQuery: "Zhangjiajie National Forest Park ticket", priceUsd: "$32" },
          { name: t4("Tianmen Mountain Cableway (天门山索道)", "天门山索道门票", "天門山ロープウェイ入場券", "천문산 케이블카 입장권"), klookQuery: "Tianmen Mountain Zhangjiajie ticket", priceUsd: "$38" },
          { name: t4("Grand Canyon Glass Bridge (大峡谷玻璃桥)", "大峡谷玻璃桥", "張家界大峡谷ガラス橋", "장자제 대협곡 유리다리"), klookQuery: "Zhangjiajie Glass Bridge ticket", priceUsd: "$30" },
          { name: t4("Fenghuang & Furong Ancient Towns (凤凰与芙蓉镇)", "凤凰古城 & 芙蓉镇", "鳳凰古城＆芙蓉鎮", "펑황고성 & 부용진"), klookQuery: "Fenghuang Furong Ancient Town tour", priceUsd: "$15" },
        ],
      },
    ],
  },
  {
    id: "henan",
    region: "central",
    themes: ["unesco"],
    province: t4("Henan", "河南省", "河南省", "허난성"),
    tagline: t4("Shaolin Kung Fu & 100,000 Cliffside Buddhas", "嵩山少林功夫 · 龙门石窟", "少林寺カンフー＆龍門石窟", "소림사 쿵푸 & 룽먼 석굴"),
    hook: t4(
      "Watch real Shaolin monks perform martial arts at their birthplace and gaze at giant Tang Dynasty stone Buddhas.",
      "探访功夫发源地嵩山少林寺，仰望盛唐皇家雕刻艺术巅峰龙门石窟。",
      "中国武術の聖地・嵩山少林寺で迫力の演武を鑑賞し、10万体もの石仏が並ぶ世界遺産・龍門石窟に圧倒されます。",
      "중국 무술의 본고장 숭산 소림사에서 생생한 쿵푸 공연을 보고, 당나라 석굴 예술의 정점 룽먼 석굴을 만나보세요."
    ),
    emblem: "豫",
    gradient: "from-red-950 via-stone-900 to-slate-950",
    transit240: true,
    bestTime: t4("Apr–May, Sep–Oct", "4–5 月、9–10 月", "4〜5月・9〜10月", "4~5월, 9~10월"),
    klookDestQuery: "Luoyang Longmen Grottoes Shaolin Temple",
    cities: [
      {
        city: t4("Luoyang & Dengfeng", "洛阳 / 登封", "洛陽・登封", "뤄양 · 덩펑"),
        spots: [
          { name: t4("Longmen Grottoes (龙门石窟)", "洛阳龙门石窟", "洛陽・龍門石窟", "뤄양 룽먼 석굴"), klookQuery: "Longmen Grottoes Luoyang ticket", priceUsd: "$13" },
          { name: t4("Shaolin Temple & Kung Fu Show (少林寺)", "嵩山少林寺与功夫表演", "嵩山少林寺＆カンフー演武", "숭산 소림사 & 쿵푸 공연"), klookQuery: "Shaolin Temple Luoyang tour", priceUsd: "$15" },
        ],
      },
    ],
  },

  /* ===================== NORTHWEST & NORTHEAST ===================== */
  {
    id: "shaanxi",
    region: "nwne",
    themes: ["unesco"],
    province: t4("Shaanxi", "陕西省", "陝西省", "산시성 (陕西)"),
    tagline: t4("8,000 Terracotta Warriors & Silk Road Night Markets", "兵马俑奇迹 · 大唐不夜城", "8,000体の兵馬俑＆シルクロード夜市", "8,000구 병마용 & 실크로드 야시장"),
    hook: t4(
      "Cycle atop China's most complete ancient city wall, stand before Emperor Qin's clay army, and feast in the Muslim Quarter.",
      "骑行千年古城墙、震撼直面八千秦兵马俑，在回民街和大唐不夜城梦回盛唐。",
      "壮大な城壁の上をサイクリングし、圧巻の秦始皇帝・兵馬俑と対面。夜は回民街や大唐不夜城で賑やかな美食を満喫。",
      "고성벽 위 자전거 라이딩, 압도적인 진시황 병마용 관람, 회민거리와 대당불야성에서 당나라의 밤을 체험하세요."
    ),
    image: "https://images.unsplash.com/photo-1523946963389-207478f6cb2e?auto=format&fit=crop&w=900&q=75",
    transit240: true,
    bestTime: t4("Mar–May, Sep–Nov", "3–5 月、9–11 月", "3〜5月・9〜11月", "3~5월, 9~11월"),
    klookDestQuery: "Xian Terracotta Warriors tickets tour",
    cities: [
      {
        city: t4("Xi'an", "西安", "西安", "시안"),
        guideId: "xian",
        spots: [
          { name: t4("Terracotta Warriors Museum (兵马俑)", "秦始皇兵马俑门票/讲解", "秦始皇兵馬俑博物館", "진시황 병마용 박물관"), klookQuery: "Terracotta Warriors Xian ticket", priceUsd: "$17" },
          { name: t4("Xi'an Ancient City Wall (西安明城墙)", "西安古城墙门票", "西安城壁（明代）", "시안 고성벽"), klookQuery: "Xian City Wall ticket", priceUsd: "$8" },
          { name: t4("Mount Huashan Plank Walk (华山长空栈道)", "华山索道一日游", "華山ロープウェイ日帰り", "화산 케이블카 일일 투어"), klookQuery: "Mount Huashan tour from Xian", priceUsd: "$45" },
        ],
      },
    ],
  },
  {
    id: "gansu",
    region: "nwne",
    themes: ["unesco", "nature"],
    province: t4("Gansu", "甘肃省", "甘粛省", "간쑤성"),
    tagline: t4("Silk Road Desert Caves & Rainbow Mountains", "敦煌莫高窟 · 张掖七彩丹霞", "シルクロード敦煌莫高窟＆七彩丹霞", "실크로드 둔황 막고굴 & 칠채단하"),
    hook: t4(
      "Ride camels to a crescent oasis in the Gobi Desert, step inside 1,600-year-old painted Buddhist caves, and see rainbow hills.",
      "大漠骑骆驼看月牙泉日落、探秘千年敦煌莫高窟壁画与张掖七彩丹霞。",
      "砂漠のオアシス・月牙泉へラクダで向かい、1,600年前の壁画が残る敦煌莫高窟と虹色の大地・張掖七彩丹霞を巡ります。",
      "사막 속 초승달 오아시스 월아천에서 낙타를 타고, 1,600년 불교 벽화 둔황 막고굴과 무지갯빛 칠채단하를 감상하세요."
    ),
    emblem: "陇",
    gradient: "from-orange-950 via-amber-900 to-stone-950",
    bestTime: t4("May–Oct", "5–10 月", "5〜10月", "5~10월"),
    klookDestQuery: "Dunhuang Mogao Caves Zhangye tour",
    cities: [
      {
        city: t4("Dunhuang & Zhangye", "敦煌 / 张掖", "敦煌・張掖", "둔황 · 장예"),
        spots: [
          { name: t4("Mogao Caves (敦煌莫高窟)", "敦煌莫高窟", "敦煌・莫高窟", "둔황 막고굴"), klookQuery: "Dunhuang Mogao Caves tour", priceUsd: "$33" },
          { name: t4("Crescent Lake & Singing Dunes (鸣沙山月牙泉)", "鸣沙山月牙泉", "鳴沙山・月牙泉", "명사산 · 월아천"), klookQuery: "Dunhuang Crescent Lake", priceUsd: "$15" },
          { name: t4("Zhangye Rainbow Mountains (张掖七彩丹霞)", "张掖七彩丹霞", "張掖・七彩丹霞", "장예 칠채단하"), klookQuery: "Zhangye Danxia Rainbow Mountains", priceUsd: "$13" },
        ],
      },
    ],
  },
  {
    id: "heilongjiang",
    region: "nwne",
    themes: ["nature", "family"],
    province: t4("Heilongjiang", "黑龙江省", "黒竜江省", "헤이룽장성"),
    tagline: t4("World's Largest Ice & Snow Castle Kingdom", "哈尔滨冰雪大世界 · 俄式风情", "世界最大の氷雪王国・ハルビン", "세계 최대 하얼빈 빙등제 & 러시아풍 거리"),
    hook: t4(
      "Full-size glowing ice palaces sculpted from frozen river blocks in -20°C winter magic — China's #1 winter bucket list.",
      "零下 20 度的巨型发光冰雪城堡王国，全球最震撼的冬季奇观！",
      "氷点下20度の世界に松花江の氷で築かれた実物大の光の氷城——一生に一度は訪れたい中国No.1の冬絶景です。",
      "영하 20도의 추위 속에 거대한 얼음 궁전이 빛나는 환상적인 겨울 왕국, 중국 겨울 여행 버킷리스트 1위입니다."
    ),
    emblem: "黑",
    gradient: "from-sky-900 via-blue-950 to-slate-950",
    transit240: true,
    bestTime: t4("Dec–Feb (Ice Festival)", "12 月–次年 2 月（冰雪季）", "12月〜翌2月（氷祭りシーズン）", "12월~2월 (빙등제 시즌)"),
    klookDestQuery: "Harbin Ice and Snow World tickets",
    cities: [
      {
        city: t4("Harbin", "哈尔滨", "ハルビン", "하얼빈"),
        spots: [
          { name: t4("Harbin Ice & Snow World (冰雪大世界)", "哈尔滨冰雪大世界", "ハルビン氷雪大世界", "하얼빈 빙설대세계"), klookQuery: "Harbin Ice and Snow World ticket", priceUsd: "$46" },
          { name: t4("Siberian Tiger Park & St. Sophia (东北虎林园与索菲亚教堂)", "东北虎林园 & 圣索菲亚教堂", "東北虎林園＆聖ソフィア大聖堂", "동북호림원 & 성 소피아 성당"), klookQuery: "Harbin Siberian Tiger Park", priceUsd: "$18" },
        ],
      },
    ],
  },
  {
    id: "hainan",
    region: "south",
    themes: ["nature", "family"],
    province: t4("Hainan", "海南省", "海南省", "하이난성"),
    tagline: t4("30-Day Visa-Free Tropical Beach Escape", "59 国 30 天免签热带海岛", "30日間ビザ免除・南国ビーチリゾート", "30일 무비자 열대 휴양지"),
    hook: t4(
      "China's Hawaii: palm-lined resorts in Sanya, turquoise diving islands, and duty-free luxury shopping.",
      "东方夏威夷：三亚椰林沙滩、蜈支洲岛潜水与免税购物天堂。",
      "「東洋のハワイ」と呼ばれる三亜のビーチリゾート。透明度抜群の離島ダイビングや大型免税ショッピングが楽しめます。",
      "‘동양의 하와이’ 싼야의 야자수 해변 리조트, 에메랄드빛 우즈저우 섬 다이빙, 면세 쇼핑까지 한 번에 즐기세요."
    ),
    emblem: "琼",
    gradient: "from-cyan-900 via-teal-950 to-slate-950",
    transit240: true,
    specialNote: t4("81-Country 30-Day Hainan Visa-Free (108 Total)", "81 国 30 天海南免签（叠加共 108 国）", "81か国対象・海南30日間ビザ免除（計108か国）", "81개국 대상 하이난 30일 무비자 (총 108개국)"),
    bestTime: t4("Nov–Apr", "11 月–次年 4 月", "11月〜翌4月", "11월~4월"),
    klookDestQuery: "Sanya Hainan Wuzhizhou tickets",
    cities: [
      {
        city: t4("Sanya", "三亚", "三亜", "싼야"),
        spots: [
          { name: t4("Wuzhizhou Island (蜈支洲岛)", "蜈支洲岛船票与潜水", "蜈支洲島（フェリー＆マリン体験）", "우즈저우 섬 (페리 & 다이빙)"), klookQuery: "Wuzhizhou Island Sanya ticket", priceUsd: "$20" },
          { name: t4("Nanshan Guanyin Cultural Park (南山海上观音)", "南山文化旅游区", "南山文化旅游区（海上観音）", "남산 문화관광구 (해상관음)"), klookQuery: "Nanshan Temple Sanya ticket", priceUsd: "$18" },
        ],
      },
    ],
  },
];

const THEME_TABS: { id: ThemeId; icon: string; label: L }[] = [
  { id: "all", icon: "🇨🇳", label: t4("All Vibes", "全部特色主题", "すべてのテーマ", "전체 테마") },
  { id: "unesco", icon: "🏛️", label: t4("Imperial & UNESCO", "千年古迹与世遗", "古都・世界遺産", "고도 · 세계유산") },
  { id: "nature", icon: "🏔️", label: t4("Surreal Nature", "电影级自然奇观", "大自然・絶景", "대자연 · 절경") },
  { id: "cyberpunk", icon: "🤖", label: t4("Cyberpunk & Modern", "赛博都市与科技", "近未来・サイバー都市", "사이버펑크 · 테크") },
  { id: "family", icon: "🐼", label: t4("Pandas & Theme Parks", "大熊猫与主题乐园", "パンダ・テーマパーク", "판다 · 테마파크") },
  { id: "business", icon: "💼", label: t4("Business & Trade Fairs", "广交会 / 义乌商务", "展示会・ビジネス出張", "박람회 · 비즈니스") },
];

const REGION_TABS: { id: RegionId; label: L }[] = [
  { id: "all", label: t4("All Regions", "全国大区", "全エリア", "전국 전체") },
  { id: "north", label: t4("North", "华北", "華北", "화북") },
  { id: "east", label: t4("East", "华东", "華東", "화동") },
  { id: "southwest", label: t4("Southwest", "西南", "西南", "서남") },
  { id: "south", label: t4("South & HK", "华南 / 港澳", "華南・香港マカオ", "화남 · 홍콩/마카오") },
  { id: "central", label: t4("Central", "华中", "華中", "화중") },
  { id: "nwne", label: t4("NW & NE", "西北 / 东北", "西北・東北", "서북 · 동북") },
];

export function ProvinceDestinationsHub({ lang }: { lang: Lang }) {
  const [theme, setTheme] = useState<ThemeId>("all");
  const [region, setRegion] = useState<RegionId>("all");
  const [query, setQuery] = useState<string>("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROVINCES.filter((p) => {
      if (q) {
        const hay = [
          p.province.en,
          p.province.zh,
          p.province.ja,
          p.province.ko,
          p.tagline.en,
          p.tagline.zh,
          p.tagline.ja,
          p.tagline.ko,
          p.hook.en,
          p.hook.zh,
          p.hook.ja,
          p.hook.ko,
          ...p.cities.flatMap((c) => [
            c.city.en,
            c.city.zh,
            c.city.ja,
            c.city.ko,
            ...c.spots.flatMap((s) => [s.name.en, s.name.zh, s.name.ja, s.name.ko]),
          ]),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      }
      const matchTheme = theme === "all" || p.themes.includes(theme);
      const matchRegion = region === "all" || p.region === region;
      return matchTheme && matchRegion;
    });
  }, [theme, region, query]);

  return (
    <section className="mt-14 border-t border-slate-200 pt-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-block rounded-full bg-red-600 px-3 py-0.5 text-xs font-bold text-white">
            {tx(
              t4(
                "Explore by Vibe or Province · Instant Ticket Links",
                "按特色主题或省份探索 · 一键直达英文购票",
                "テーマ別・省別に探す・チケット予約リンク付き",
                "테마별 · 성별 탐색 · 바로 예매 링크 제공"
              ),
              lang
            )}
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {tx(
              t4(
                "Where You Can Go: China's Best Provinces & Bookable Sights",
                "探索中国最具特色的目的地与必去门票景点",
                "どこへ行く？中国の人気省＆おすすめ観光スポット",
                "어디로 갈까? 중국 대표 성별 여행지 & 인기 명소"
              ),
              lang
            )}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
            {tx(
              t4(
                "Filter by travel vibe (Avatar peaks, Cyberpunk cities, Pandas, UNESCO, or Canton Fair) or region. Click any 🎟️ Tickets badge to check live English ticket prices & skip-the-line tours.",
                "按旅行风格（阿凡达仙山、赛博都市、大熊猫、千年世遗、广交会商务）或地理大区一键筛选；带 🎟️ 徽章的景点均可一键直达英文购票与免排队导览。",
                "旅のテーマ（絶景・サイバー都市・パンダ・世界遺産・展示会）やエリアで簡単絞り込み。チケットボタンから日本語対応の最新料金や優先入場ツアーをすぐ確認できます。",
                "여행 스타일(아바타 절경, 사이버 도시, 판다, 세계유산, 비즈니스)이나 권역별로 필터링하세요. 티켓 버튼을 누르면 실시간 요금과 패스트트랙 투어를 바로 확인할 수 있습니다."
              ),
              lang
            )}
          </p>
        </div>

        <div className="relative md:w-72">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tx(
              t4(
                "Search Panda, Avatar, Disneyland, 敦煌...",
                "搜索大熊猫、迪士尼、兵马俑、广交会...",
                "パンダ・ディズニー・兵馬俑・敦煌で検索...",
                "판다, 디즈니랜드, 병마용, 둔황 검색..."
              ),
              lang
            )}
            className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
          />
        </div>
      </div>

      {/* Theme Vibe Filter (Emotional Discovery) */}
      {!query.trim() && (
        <div className="mt-5 space-y-2.5">
          <div className="flex flex-wrap gap-2">
            {THEME_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                  theme === t.id
                    ? "border-red-600 bg-red-600 text-white shadow-xs"
                    : "border-slate-200 bg-white text-slate-800 hover:border-slate-400"
                }`}
              >
                <span>{t.icon}</span>
                <span>{tx(t.label, lang)}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold text-slate-400">
              {tx(t4("Region:", "按大区：", "エリア：", "권역:"), lang)}
            </span>
            {REGION_TABS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRegion(r.id)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  region === r.id
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {tx(r.label, lang)}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Rich Visual Province Cards with Bookable Attraction Ticket Links */}
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:shadow-md"
          >
            {/* Visual Cover Header (100% verified landmark photo OR bespoke Chinese-emblem editorial cover) */}
            <div
              className={`relative h-40 overflow-hidden ${
                p.image ? "bg-slate-900" : `bg-gradient-to-br ${p.gradient || "from-slate-900 to-slate-800"}`
              }`}
            >
              {p.image ? (
                <>
                  <img
                    src={p.image}
                    alt={tx(p.province, lang)}
                    className="h-full w-full object-cover opacity-85 transition duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
                </>
              ) : (
                <div className="pointer-events-none absolute -right-3 -top-5 select-none font-serif text-[130px] font-black leading-none text-white/10">
                  {p.emblem}
                </div>
              )}
              {p.transit240 && (
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-emerald-600/95 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-xs">
                  <ShieldCheck className="h-3 w-3" />
                  {tx(t4("240h Visa-Free", "240h 过境免签", "240時間免除対象", "240h 경유 무비자"), lang)}
                </span>
              )}
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-amber-300">
                  {tx(p.tagline, lang)}
                </div>
                <h3 className="text-xl font-extrabold leading-tight">{tx(p.province, lang)}</h3>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-4">
              <p className="text-xs leading-relaxed text-slate-600">{tx(p.hook, lang)}</p>

              {p.specialNote && (
                <div className="mt-2.5 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] font-semibold text-amber-900">
                  ⚠️ {tx(p.specialNote, lang)}
                </div>
              )}

              {/* Cities + Direct Ticket Links */}
              <div className="mt-3.5 flex-1 space-y-3">
                {p.cities.map((c, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1 text-xs font-extrabold uppercase tracking-wide text-slate-900">
                        <MapPin className="h-3.5 w-3.5 text-red-600" />
                        <span>{tx(c.city, lang)}</span>
                      </div>
                      {c.guideId && (
                        <Link
                          href={href(lang, `/cities/${c.guideId}`)}
                          className="inline-flex items-center gap-0.5 text-xs font-bold text-red-600 hover:underline"
                        >
                          {tx(t4("Full City Guide", "深度指南", "都市ガイド", "상세 가이드"), lang)}
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      )}
                    </div>

                    <ul className="mt-2 space-y-1.5">
                      {c.spots.map((s, si) => (
                        <li
                          key={si}
                          className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs"
                        >
                          <span className="font-medium text-slate-800">{tx(s.name, lang)}</span>
                          {s.klookQuery ? (
                            <a
                              href={klookUrl(s.klookQuery, lang)}
                              target="_blank"
                              rel="sponsored nofollow noopener noreferrer"
                              className="inline-flex shrink-0 items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-red-600 shadow-2xs ring-1 ring-red-200 transition hover:bg-red-600 hover:text-white"
                            >
                              <Ticket className="h-3 w-3" />
                              <span>{s.priceUsd ? `${s.priceUsd} ` : ""}{tx(t4("Tickets", "购票", "予約", "티켓"), lang)}</span>
                            </a>
                          ) : (
                            <span className="shrink-0 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                              {tx(t4("Free", "免费", "無料", "무료"), lang)}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Footer: Best Season + Dual-Platform Compare Bar (Klook + Trip.com) */}
              <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-3">
                <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  <span>{tx(t4("Best season:", "最佳季节：", "ベストシーズン：", "추천 시기:"), lang)} {tx(p.bestTime, lang)}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={klookUrl(p.klookDestQuery, lang)}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-red-600"
                  >
                    <span>{tx(t4("Klook Tickets", "Klook 门票", "Klook チケット", "Klook 티켓"), lang)}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={tripToursUrl(p.province.en)}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-800 transition hover:border-slate-900 hover:bg-slate-50"
                  >
                    <span>{tx(t4("Trip.com Tours", "Trip.com 导览", "Trip.com ツアー", "Trip.com 투어"), lang)}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          {tx(
            t4(
              "No matching destination found. Try clearing filters or another keyword.",
              "未找到匹配的目的地，请切换筛选或换个关键词。",
              "該当する目的地が見つかりませんでした。条件をリセットするか、別のキーワードでお試しください。",
              "일치하는 여행지가 없습니다. 필터를 초기화하거나 다른 키워드로 검색해 보세요."
            ),
            lang
          )}
        </div>
      )}
    </section>
  );
}
