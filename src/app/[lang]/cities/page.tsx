import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Compass,
  DollarSign,
  Globe,
  Landmark,
  Languages,
  MapPin,
  Phone,
  Plug,
  Sparkles,
  TrainFront,
  Users,
  Utensils,
} from "lucide-react";
import { notFound } from "next/navigation";
import { href, isLang, LANGS, t4, tx } from "@/lib/i18n";
import { buildMetadata, breadcrumbLd, collectionPageLd, faqLd } from "@/lib/seo";
import { CITIES } from "@/data/cities";
import { UI } from "@/data/ui";
import { CityCard } from "@/components/CityCard";
import { ProvinceDestinationsHub } from "@/components/ProvinceDestinationsHub";
import { MctOfficialAtlasSection } from "@/components/MctOfficialAtlasSection";
import { DynamicBudgetText } from "@/components/CurrencyContext";
import { Faq } from "@/components/Faq";
import { HelpContactCard } from "@/components/HelpContactCard";
import { JsonLd } from "@/components/JsonLd";
import { AFFILIATES } from "@/lib/affiliates";

type P = { params: Promise<{ lang: string }> };

const title = t4(
  "China Destinations, Classic Routes & 27-Province Guide",
  "中国旅游目的地、经典路线与全国 27 省市全攻略",
  "中国の観光エリア・王道ルート＆全国27省市ガイド",
  "중국 여행지·대표 코스 & 전국 27개 성·시 완벽 가이드"
);
const description = t4(
  "Plan your China trip like a pro: compare classic 7–14 day rail routes, explore 8 deep-dive city guides, browse 27 provinces & top attractions, and check China at a glance.",
  "一站式规划中国之旅：对比 7–14 天经典高铁路线、8 大核心城市深度指南、全国 27 省市热门景点大全与赴华速览常识。",
  "7〜14日間の王道高速鉄道ルート比較、8大都市の深掘りガイド、全国27省市の人気スポット、旅行の基本情報まで、中国旅の計画に必要な情報を一挙にまとめました。",
  "7~14일 대표 고속철 루트 비교부터 8대 핵심 도시 심층 가이드, 전국 27개 성·시 인기 명소, 중국 여행 기본 상식까지 한눈에 정리했습니다."
);

const FEATURED_TRIPS = [
  {
    badge: t4("Best for First-Timers", "首次来华必选", "初めての中国に最適", "첫 중국 여행 강추"),
    days: t4("10 Days", "10 天", "10日間", "10일"),
    title: t4("Classic China Golden Triangle", "中国经典黄金三角", "王道ゴールデントライアングル", "중국 클래식 골든 트라이앵글"),
    route: t4("Beijing → Xi'an → Shanghai", "北京 → 西安 → 上海", "北京 → 西安 → 上海", "베이징 → 시안 → 상하이"),
    budget: t4("~$1,100–$1,600 USD", "约 $1,100–$1,600 美元", "約1,100〜1,600米ドル", "약 $1,100–$1,600 USD"),
    image: "https://images.unsplash.com/photo-1599571234909-29ed5d1321d6?auto=format&fit=crop&w=900&q=80",
    summary: t4(
      "Great Wall, Forbidden City, Terracotta Warriors & The Bund — connected effortlessly by 350 km/h (217 mph) bullet trains.",
      "长城、故宫、兵马俑与上海外滩一网打尽，全程 350 km/h 复兴号高铁无缝串联。",
      "万里の長城・故宮・兵馬俑・上海外灘を時速350kmの高速鉄道でスムーズに巡る鉄板コースです。",
      "만리장성·자금성·병마용·상하이 와이탄까지 시속 350km 고속철로 막힘없이 연결하는 핵심 코스입니다."
    ),
  },
  {
    badge: t4("Nature & Cyberpunk", "自然奇观 + 赛博山城", "絶景＆近未来都市", "대자연 + 사이버펑크"),
    days: t4("12 Days", "12 天", "12日間", "12일"),
    title: t4("Pandas, Avatar Mountains & Karst", "大熊猫、阿凡达仙山与桂林山水", "パンダ・アバター絶景＆桂林山水", "판다·아바타 절벽 & 구이린 산수"),
    route: t4("Chengdu → Chongqing → Zhangjiajie → Guilin", "成都 → 重庆 → 张家界 → 桂林", "成都 → 重慶 → 張家界 → 桂林", "청두 → 충칭 → 장가계 → 구이린"),
    budget: t4("~$1,200–$1,800 USD", "约 $1,200–$1,800 美元", "約1,200〜1,800米ドル", "약 $1,200–$1,800 USD"),
    image: "https://images.unsplash.com/photo-1537531383496-f4749b8032cf?auto=format&fit=crop&w=900&q=80",
    summary: t4(
      "Giant Pandas, Chongqing's 8D monorail skyline, Zhangjiajie's floating peaks and bamboo rafting in Yangshuo.",
      "看大熊猫、打卡重庆轻轨穿楼与洪崖洞、探秘张家界阿凡达山与阳朔遇龙河竹筏。",
      "成都のジャイアントパンダ、重慶のビル貫通モノレールと洪崖洞、張家界の奇岩群、陽朔の竹いかだ下りを満喫。",
      "청두 자이언트 판다, 충칭 빌딩 관통 모노레일과 홍야동, 장가계 기암절벽, 양숴 대나무 뗏목까지 한 번에 즐깁니다."
    ),
  },
  {
    badge: t4("No Visa Needed", "免签 / 240h 过境友好", "ビザ免除・240時間トランジット対応", "무비자 · 240시간 경유 추천"),
    days: t4("7 Days", "7 天", "7日間", "7일"),
    title: t4("240-Hour Visa-Free Express", "240 小时过境免签精华线", "240時間トランジット厳選ルート", "240시간 경유 무비자 핵심 코스"),
    route: t4("Shanghai → Suzhou → Hangzhou → Beijing", "上海 → 苏州 → 杭州 → 北京", "上海 → 蘇州 → 杭州 → 北京", "상하이 → 쑤저우 → 항저우 → 베이징"),
    budget: t4("~$850–$1,300 USD", "约 $850–$1,300 美元", "約850〜1,300米ドル", "약 $850–$1,300 USD"),
    image: "https://images.unsplash.com/photo-1548919973-5cef591cdbc9?auto=format&fit=crop&w=900&q=80",
    summary: t4(
      "Designed for 240-hour visa-free transit travelers: tap Visa/Mastercard on subways, gardens, West Lake & Great Wall.",
      "专为 240 小时过境免签打造：地铁直接拍外卡，串游上海外滩、苏州园林、杭州西湖与北京长城。",
      "240時間トランジットビザ免除に最適。地下鉄はタッチ決済OK、上海・蘇州庭園・杭州西湖・北京の長城を効率よく巡れます。",
      "240시간 경유 무비자 여행자를 위한 코스. 해외카드 지하철 탭 결제로 상하이·쑤저우 정원·항저우 서호·만리장성을 알차게 돌아봅니다."
    ),
  },
  {
    badge: t4("Culture & Snow Peaks", "古道文化与高原雪山", "古都文化＆高原の雪山", "고도 문화 & 설산 트레킹"),
    days: t4("14 Days", "14 天", "14日間", "14일"),
    title: t4("Ancient Capitals & Yunnan Loop", "古都兵马俑与彩云之南大环线", "古都・兵馬俑＆雲南周遊ルート", "고도 병마용 & 윈난 대순환"),
    route: t4("Xi'an → Chengdu → Lijiang → Dali → Shangri-La", "西安 → 成都 → 丽江 → 大理 → 香格里拉", "西安 → 成都 → 麗江 → 大理 → シャングリラ", "시안 → 청두 → 리장 → 다리 → 샹그릴라"),
    budget: t4("~$1,500–$2,200 USD", "约 $1,500–$2,200 美元", "約1,500〜2,200米ドル", "약 $1,500–$2,200 USD"),
    image: "https://images.unsplash.com/photo-1677922069736-288fd584c916?auto=format&fit=crop&w=900&q=80",
    summary: t4(
      "Combine Silk Road heritage in Xi'an with Sichuan tea culture, Tiger Leaping Gorge and Tibetan monasteries in Shangri-La.",
      "串联丝路古都西安、巴适成都茶馆、丽江虎跳峡雪山与香格里拉藏传寺庙。",
      "シルクロードの起点・西安から成都の茶館、麗江の虎跳峡、シャングリラのチベット仏教寺院まで奥深い中国を体感。",
      "실크로드의 시작점 시안, 청두 찻집 문화, 리장 호도협, 샹그릴라 티베트 사원까지 깊이 있는 여정을 이어갑니다."
    ),
  },
];

const HIGHLIGHTS = [
  {
    Icon: Landmark,
    title: t4("5,000 Years of Living History", "五千年鲜活历史", "息づく5,000年の歴史", "살아 숨 쉬는 5,000년 역사"),
    desc: t4(
      "Walk the 600-year-old Ming City Wall in Xi'an, stand before 8,000 Terracotta Warriors, and explore imperial palaces & cliffside monasteries.",
      "骑行 600 年历史的西安明城墙，直面八千兵马俑，探访紫禁城与千年悬空寺。",
      "600年の歴史を誇る西安の城壁サイクリング、8,000体の兵馬俑、壮麗な紫禁城や断崖の懸空寺まで圧巻の遺産が揃います。",
      "600년 역사의 시안 성벽 라이딩, 8,000구 병마용, 장엄한 자금성과 절벽 위 현공사까지 압도적인 유산을 직접 만나보세요."
    ),
  },
  {
    Icon: TrainFront,
    title: t4("350 km/h (217 mph) Bullet Trains", "全球最快 350 km/h 高铁网", "時速350kmの高速鉄道網", "시속 350km 초고속 철도망"),
    desc: t4(
      "Zip 1,318 km (819 miles) from Beijing to Shanghai in 4.5 hours — cleaner, faster and more punctual than flying, with passport e-gates.",
      "北京到上海 1,318 公里仅需 4.5 小时，比坐飞机更准点舒适，直接刷护照进站。",
      "北京〜上海間1,318kmをわずか4.5時間で結ぶ快適さ。飛行機より定時性が高く、パスポートを改札にかざすだけで乗車できます。",
      "베이징~상하이 1,318km를 단 4시간 30분 만에 주파합니다. 비행기보다 정시성이 높고 여권 스캔만으로 간편하게 탑승할 수 있습니다."
    ),
  },
  {
    Icon: Utensils,
    title: t4("8 Regional Cuisines Under $5", "八大菜系，5 美元吃撑", "ワンコインで楽しむ中華八大料理", "5달러로 즐기는 중국 8대 요리"),
    desc: t4(
      "From hand-pulled Xi'an biangbiang noodles ($2.50) to Cantonese dim sum and fiery Sichuan hotpot — every province tastes like a different country.",
      "从西安 18 元油泼面、广式早茶到麻辣川渝火锅，每个省份都像换了一个美食国度。",
      "西安の手打ちビャンビャン麺（約2.5ドル）から広東飲茶、本場四川の麻辣火鍋まで、省が変わるたび別世界の味が待っています。",
      "시안 수타 뱡뱡면(약 2.5달러)부터 광둥 딤섬, 얼얼한 쓰촨 훠궈까지 성이 바뀔 때마다 완전히 새로운 미식 세계가 펼쳐집니다."
    ),
  },
  {
    Icon: Compass,
    title: t4("Otherworldly Landscapes", "电影级自然奇观", "映画のような大自然の絶景", "영화 속 같은 압도적 대자연"),
    desc: t4(
      "Karst peaks in Guilin, Avatar sandstone pillars in Zhangjiajie, rainbow Danxia hills in Gansu, and turquoise alpine lakes in Jiuzhaigou.",
      "桂林喀斯特峰林、张家界阿凡达悬浮山、张掖七彩丹霞与九寨沟翠海瀑布。",
      "桂林のカルスト峰林、張家界の『アバター』着想の石柱群、甘粛の七彩丹霞、九寨溝のエメラルドグリーンの湖沼群は必見です。",
      "구이린 카르스트 봉우리, 장가계 아바타 기암괴석, 간쑤 칠채단하, 주자이거우 에메랄드빛 호수까지 경이로운 풍경이 이어집니다."
    ),
  },
];

const AT_A_GLANCE = [
  { Icon: Landmark, label: t4("CAPITAL CITY", "首都", "首都", "수도"), value: t4("Beijing (北京)", "北京 (Beijing)", "北京（Beijing）", "베이징 (北京)") },
  { Icon: Users, label: t4("POPULATION", "人口", "人口", "인구"), value: t4("1.41 Billion", "约 14.1 亿", "約14.1億人", "약 14.1억 명") },
  { Icon: DollarSign, label: t4("CURRENCY", "货币", "通貨", "통화"), value: t4("Yuan (CNY / ¥) · ~$1 = ¥7.2", "人民币 (CNY / ¥) · $1≈¥7.2", "人民元（CNY / ¥）・1ドル≒7.2元", "위안화 (CNY / ¥) · $1≈¥7.2") },
  { Icon: Languages, label: t4("LANGUAGE", "语言", "言語", "언어"), value: t4("Mandarin Chinese", "普通话（各省有方言）", "中国語（普通話・各地に方言あり）", "중국어 (표준어 · 지역별 방언)") },
  { Icon: Clock, label: t4("TIME ZONE", "时区", "タイムゾーン", "시간대"), value: t4("CST (UTC+8, nationwide)", "北京时间 UTC+8（全国统一）", "中国標準時 UTC+8（日本より-1時間）", "중국 표준시 UTC+8 (한국보다 -1시간)") },
  { Icon: Phone, label: t4("CALLING CODE", "国际区号", "国際電話番号", "국가번호"), value: "+86" },
  { Icon: Plug, label: t4("ELECTRICITY", "电压与插座", "電圧・プラグ", "전압 · 콘센트"), value: t4("220V / 50Hz · Type A, C & I", "220V / 50Hz · 国标两孔/三孔", "220V / 50Hz・A / C / Oタイプ", "220V / 50Hz · A·C·I 타입") },
  { Icon: Globe, label: t4("VISA ACCESS", "免签政策", "ビザ免除制度", "무비자 정책"), value: t4("30-Day Visa-Free & 240h Transit", "30 天免签 + 240 小时过境免签", "30日間ビザ免除＆240時間トランジット", "30일 무비자 & 240시간 경유 무비자") },
];

const DEST_FAQS = [
  {
    q: t4(
      "How many days do I need for a first trip to China?",
      "第一次去中国旅游建议玩几天？",
      "初めての中国旅行は何日間がおすすめですか？",
      "첫 중국 여행은 며칠 정도가 적당한가요?"
    ),
    a: t4(
      "10 to 14 days is the sweet spot for first-timers: enough for 3–4 major cities (such as Beijing, Xi'an, Chengdu and Shanghai) connected by high-speed trains without rushing. If you only have 7–10 days, stick to 2–3 hubs.",
      "首次赴华最推荐 10–14 天，可以轻松串联 3–4 座核心城市（如北京、西安、成都、上海）而不赶路；若只有 7–10 天，建议精选 2–3 座高铁直达城市。",
      "初めてなら10〜14日間がベストです。北京・西安・成都・上海など主要3〜4都市を高速鉄道で無理なく回れます。7〜10日間の場合は2〜3都市に絞るとゆったり楽しめます。",
      "첫 방문이라면 10~14일이 가장 이상적입니다. 베이징·시안·청두·상하이 등 주요 3~4개 도시를 고속철로 여유롭게 연결할 수 있습니다. 7~10일 일정이라면 2~3개 거점 도시에 집중하는 것을 추천합니다."
    ),
  },
  {
    q: t4(
      "What is the best time of year to visit China?",
      "一年中什么时候去中国旅游最好？",
      "中国旅行のベストシーズンはいつですか？",
      "중국 여행하기 가장 좋은 시기는 언제인가요?"
    ),
    a: t4(
      "Spring (April–May) and Autumn (September–November) offer the mildest weather nationwide. Avoid Chinese public holidays — especially Spring Festival (Jan/Feb), May Day (May 1–5) and National Day Golden Week (Oct 1–7) — when trains and sights sell out.",
      "春季（4–5 月）和秋季（9–11 月）全国气候最宜人。务必避开中国法定长假——春节、五一（5 月 1–5 日）和国庆黄金周（10 月 1–7 日），期间高铁和景区一票难求。",
      "春（4〜5月）と秋（9〜11月）が全国的に穏やかで快適です。春節（1〜2月）、労働節（5月1〜5日）、国慶節（10月1〜7日）の大型連休は鉄道や観光地が激混みするため避けましょう。",
      "봄(4~5월)과 가을(9~11월)이 전국적으로 가장 쾌적합니다. 춘절(1~2월), 노동절(5월 1~5일), 국경절 연휴(10월 1~7일)에는 기차표와 입장권이 빠르게 매진되니 가급적 피하세요."
    ),
  },
  {
    q: t4(
      "Can I visit multiple provinces on the 240-hour visa-free transit?",
      "240 小时过境免签可以跨省游玩吗？",
      "240時間トランジットビザ免除で複数の省を周遊できますか？",
      "240시간 경유 무비자로 여러 성을 이동하며 여행할 수 있나요?"
    ),
    a: t4(
      "Yes! Since December 2024, China's 240-hour (10-day) visa-free transit allows cross-province travel across 24 eligible provinces and 65 ports — as long as your route is Country A → China → Country/Region C (e.g. USA → Beijing → Shanghai → Tokyo or Hong Kong).",
      "可以！240 小时（10 天）过境免签支持在 24 个开放省份、65 个口岸之间跨省游玩，只需满足 A 国 → 中国 → 第三国/地区 C（如美国 → 北京 → 上海 → 东京或香港）即可。",
      "はい、可能です！2024年12月より240時間（10日間）トランジットビザ免除は対象24省・65口岸での省をまたいだ移動が可能になりました。A国→中国→第三国・地域C（例：東京→北京→上海→香港など）のルートが条件です。",
      "네, 가능합니다! 2024년 12월부터 240시간(10일) 경유 무비자는 대상 24개 성·65개 출입국 항구 간 성을 넘나드는 이동을 허용합니다. A국 → 중국 → 제3국/지역 C(예: 서울 → 베이징 → 상하이 → 홍콩) 노선이면 이용할 수 있습니다."
    ),
  },
  {
    q: t4(
      "Which Chinese cities are easiest for non-Mandarin speakers?",
      "不会说中文，去中国哪些城市最轻松？",
      "中国語が話せなくても旅行しやすい都市はどこですか？",
      "중국어를 못해도 여행하기 편한 도시는 어디인가요?"
    ),
    a: t4(
      "Shanghai, Beijing, Hong Kong, Guangzhou, Shenzhen, Chengdu and Xi'an are the easiest: full English subway signage, contactless foreign Visa/Mastercard metro tapping (in BJ/SH/GZ/SZ/HK), and 100% English DiDi & Alipay support.",
      "上海、北京、香港、广州、深圳、成都和西安对外国游客最友好：地铁全英文标识，北上广深港支持直接拍境外外卡进站，且支付宝和滴滴全程英文。",
      "上海・北京・香港・広州・深圳・成都・西安が特に快適です。地下鉄の英語表記が充実しており、北京・上海・広州・深圳・香港では海外クレジットカードのタッチ決済で改札を通過可能。アリペイやDiDiも英語対応です。",
      "상하이·베이징·홍콩·광저우·선전·청두·시안이 가장 편합니다. 지하철 영문 안내가 잘 되어 있고, 베이징·상하이·광저우·선전·홍콩은 해외 비자/마스터카드 탭 결제로 개찰구를 통과할 수 있습니다. 알리페이와 디디도 영어를 지원합니다."
    ),
  },
];

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata({ lang, path: "/cities", title, description });
}

export default async function CitiesPage({ params }: P) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = UI[lang];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(lang, [
            { name: t.home, path: "/" },
            { name: t.nav.cities, path: "/cities" },
          ]),
          collectionPageLd(lang, {
            title: tx(title, lang),
            description: tx(description, lang),
            path: "/cities",
            items: CITIES.map((c) => ({ name: tx(c.name, lang), path: `/cities/${c.id}` })),
          }),
          faqLd(lang, DEST_FAQS),
        ]}
      />

      {/* 1. INTREPID-STYLE FULL-BLEED EDITORIAL HERO */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <img
          src="https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&fm=webp&w=1400&q=75"
          alt="Great Wall of China"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/30" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            {tx(
              t4(
                "2026 China Travel Hub · 27 Provinces & 8 Deep City Guides",
                "2026 中国旅游目的地大全 · 27 省市景点与 8 大深度城市指南",
                "2026年 中国旅行ハブ・全27省市＆8大都市ディープガイド",
                "2026 중국 여행 허브 · 전국 27개 성·시 & 8대 도시 심층 가이드"
              ),
              lang
            )}
          </div>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            {tx(
              t4(
                "China Destinations & Classic Trip Routes",
                "探索中国：热门目的地与经典路线",
                "中国の観光エリア＆王道モデルコース",
                "중국 여행지 & 대표 추천 코스"
              ),
              lang
            )}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {tx(
              t4(
                "From 5,000-year-old imperial capitals and 350 km/h bullet trains to neon cyberpunk skylines and Avatar peaks — find where to go, how long to stay, and the exact Chinese names for every must-see sight.",
                "从五千年皇城古都与 350 km/h 高铁网络，到赛博朋克魔幻山城与阿凡达奇峰——一站搞定去哪玩、玩几天、怎么串联与所有必去景点的中英文双语清单。",
                "5,000年の歴史を刻む古都や時速350kmの高速鉄道から、近未来的な夜景や『アバター』の奇岩絶景まで。行き先・必要日数・回り方・現地中国語名までまとめてチェックできます。",
                "5,000년 역사의 고도와 시속 350km 고속철부터 네온빛 사이버펑크 도시, 아바타 절벽 풍경까지—어디를 며칠간 어떻게 돌지, 필수 명소 중국어 이름과 함께 한 번에 정리했습니다."
              ),
              lang
            )}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#featured-trips"
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-red-700"
            >
              {tx(t4("Explore Classic Routes", "查看经典行程路线", "王道ルートを見る", "대표 코스 보기"), lang)}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#where-to-go"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-xs transition hover:bg-white/20"
            >
              <MapPin className="h-4 w-4" />
              {tx(t4("Browse All 27 Provinces", "按省份查全国热门景点", "全国27省市から探す", "전국 27개 성·시 둘러보기"), lang)}
            </a>
          </div>
        </div>
      </section>

      {/* QUICK SECTION ANCHOR BAR */}
      <nav className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-4 py-3.5 text-sm font-semibold text-slate-600 sm:px-6">
          {[
            { id: "#featured-trips", label: t4("Featured Routes", "经典路线", "王道ルート", "대표 코스") },
            { id: "#top-cities", label: t4("Top 8 City Guides", "8 大城市深度指南", "8大都市ガイド", "8대 도시 가이드") },
            { id: "#highlights", label: t4("China Highlights", "中国亮点", "中国の魅力", "중국 핵심 매력") },
            { id: "#at-a-glance", label: t4("China at a Glance", "中国速览", "基本情報", "한눈에 보는 중국") },
            { id: "#official-atlas", label: t4("Official 5A Map", "文旅部官方地图", "公式5A観光地図", "공식 5A 관광지도") },
            { id: "#where-to-go", label: t4("Where You Can Go (27 Provinces)", "全国 27 省市景点大全", "全国27省市スポット", "전국 27개 성·시 명소") },
            { id: "#faq", label: t4("Travel FAQs", "常见问题", "よくある質問", "자주 묻는 질문") },
          ].map((item) => (
            <a key={item.id} href={item.id} className="shrink-0 transition hover:text-red-600">
              {tx(item.label, lang)}
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        {/* Korean Blue-Ocean Spotlight: Hainan Sanya 30-Day Visa-Free */}
        {lang === "ko" && (
          <section className="mb-12 rounded-2xl border-2 border-sky-200 bg-gradient-to-br from-sky-50 via-white to-emerald-50/50 p-6 shadow-xs sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-sky-600 px-3 py-1 text-xs font-bold text-white">
                🇰🇷 한국인 인기 휴양지 특집
              </span>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                30일 무비자 · 인천/부산 약 4시간 직항
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              하이난 싼야(三亚) 30일 무비자 자유여행 핵심 정리 (2026)
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
              &ldquo;동양의 하와이&rdquo; 하이난 싼야는 한국 여권 <strong>30일 무비자</strong>로 비자 준비 없이 4시간 직항으로 떠날 수 있는 가성비 최고 5성급 리조트 휴양지입니다.
            </p>
            <div className="mt-5 grid gap-3 text-xs leading-relaxed sm:grid-cols-3 sm:text-sm">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="font-bold text-slate-900">🏖️ 야롱베이 vs 하이탕베이</div>
                <p className="mt-1 text-slate-600">
                  잔잔한 에메랄드 해변과 가성비 리조트는 <strong>야롱베이(亚龙湾)</strong>, 아틀란티스 워터파크·초대형 면세점·신축 럭셔리 호캉스는 <strong>하이탕베이(海棠湾)</strong>가 정석입니다.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="font-bold text-slate-900">✈️ 공항 픽업 &amp; 이동 팁</div>
                <p className="mt-1 text-slate-600">
                  싼야 펑황공항(SYX)에서 하이탕베이까지는 차로 45~55분 소요됩니다. 심야 도착·가족 여행은 사전 공항 픽업이나 알리페이 내 디디(DiDi) 6인승 호출이 안전합니다.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="font-bold text-slate-900">💳 싼야 결제 실전 팁</div>
                <p className="mt-1 text-slate-600">
                  5성급 리조트는 Visa/Mastercard 결제가 잘 되지만, 야시장·해산물 식당·택시는 <strong>알리페이·위챗페이(트래블월렛·트래블로그 연동)</strong>가 필수입니다.
                </p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="https://www.trip.com/hotels/sanya-hotels-list-43/"
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-sky-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-sky-800"
              >
                트립닷컴 싼야 리조트 특가 보기 <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={AFFILIATES.airportTransfer.url}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-sky-300 bg-white px-5 py-2.5 text-sm font-bold text-sky-900 transition hover:bg-sky-50"
              >
                싼야 공항 픽업 예약하기 <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href={href(lang, "/guides/visa-free-countries")}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
              >
                하이난 30일 무비자 규정 자세히 보기 →
              </Link>
            </div>
          </section>
        )}

        {/* 2. FEATURED TRIPS FOR CHINA (Intrepid-style 4-column route cards) */}
        <section id="featured-trips" className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {tx(t4("Featured trips for China", "赴华精选经典路线", "おすすめの中国モデルコース", "중국 여행 추천 대표 코스"), lang)}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {tx(
                  t4(
                    "Proven high-speed rail itineraries with live multi-currency budgets.",
                    "经实测最顺路的高铁串联行程，支持顶部一键切换多种货币预算。",
                    "高速鉄道で無理なく回れる実戦ルートとリアルな予算目安をまとめました。",
                    "고속철로 동선이 가장 깔끔한 검증된 일정과 현실적인 예산 기준을 확인하세요."
                  ),
                  lang
                )}
              </p>
            </div>
            <Link
              href={href(lang, "/planner")}
              className="inline-flex items-center gap-1 text-sm font-bold text-red-600 hover:underline"
            >
              {tx(t4("Build a custom itinerary", "自定义你的专属行程", "自分だけの旅程を作る", "나만의 일정 만들기"), lang)}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_TRIPS.map((trip, i) => (
              <div key={i} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:shadow-md">
                <div className="relative h-44 overflow-hidden bg-slate-200">
                  <img src={trip.image} alt={tx(trip.title, lang)} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  <span className="absolute left-3 top-3 rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[11px] font-bold text-white">
                    {tx(trip.badge, lang)}
                  </span>
                  <span className="absolute bottom-3 right-3 rounded-md bg-white/95 px-2 py-0.5 text-xs font-extrabold text-slate-900">
                    {tx(trip.days, lang)}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-base font-extrabold text-slate-900">{tx(trip.title, lang)}</h3>
                  <div className="mt-1 text-xs font-semibold text-red-600">{tx(trip.route, lang)}</div>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">{tx(trip.summary, lang)}</p>
                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                    <span className="font-bold text-slate-900">
                      {(() => {
                        const m = trip.budget.en.match(/([\d,]+)\s*[–—~-]\s*\$?([\d,]+)/);
                        if (m) {
                          const lo = Number(m[1].replace(/,/g, ""));
                          const hi = Number(m[2].replace(/,/g, ""));
                          if (lo && hi) {
                            return <DynamicBudgetText baseUnit="USD" low={lo} high={hi} lang={lang} />;
                          }
                        }
                        return tx(trip.budget, lang);
                      })()}
                    </span>
                    <a
                      href={AFFILIATES.tripHotels.url}
                      target="_blank"
                      rel="sponsored nofollow noopener noreferrer"
                      className="font-semibold text-slate-700 hover:text-red-600"
                    >
                      {tx(t4("Check Hotels ↗", "查沿线酒店 ↗", "沿線ホテルを見る ↗", "주변 호텔 보기 ↗"), lang)}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. TOP 8 DEEP-DIVE CITY GUIDES */}
        <section id="top-cities" className="mt-16 scroll-mt-24">
          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {tx(
              t4(
                "Deep-dive guides for China's top 8 cities",
                "首次赴华 8 大热门城市深度指南",
                "初めての中国におすすめ・人気8都市ガイド",
                "첫 중국 여행 필수 8대 인기 도시 심층 가이드"
              ),
              lang
            )}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {tx(
              t4(
                "Airports, ticket release times, 240-hour transit rules, must-eat dishes & metro tips for each city.",
                "包含每座城市的机场交通、热门景点放票时间、240 小时过境范围、必吃美食与地铁攻略。",
                "空港アクセス、人気施設のチケット発売時間、240時間トランジット対応エリア、必食グルメ、地下鉄の乗り方まで徹底解説。",
                "공항 이동, 인기 명소 티켓 오픈 시간, 240시간 경유 가능 범위, 필수 맛집, 지하철 이용 팁까지 도시별로 정리했습니다."
              ),
              lang
            )}
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CITIES.map((c) => (
              <CityCard key={c.id} c={c} lang={lang} />
            ))}
          </div>
        </section>

        {/* 4. CHINA HIGHLIGHTS (Intrepid-style editorial pillars) */}
        <section id="highlights" className="mt-16 scroll-mt-24 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {tx(t4("China highlights", "为什么一定要来中国？", "中国旅行が選ばれる理由", "중국 여행을 떠나야 하는 이유"), lang)}
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map((h, i) => (
              <div key={i} className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
                  <h.Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3.5 text-base font-bold text-slate-900">{tx(h.title, lang)}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{tx(h.desc, lang)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. CHINA AT A GLANCE (Direct Intrepid "Japan at a glance" facts grid) */}
        <section id="at-a-glance" className="mt-16 scroll-mt-24">
          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {tx(t4("China at a glance", "中国旅行速览（At a Glance）", "ひと目でわかる中国の基本情報", "한눈에 보는 중국 여행 기본 정보"), lang)}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AT_A_GLANCE.map((item, i) => (
              <div key={i} className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <item.Icon className="h-4 w-4 text-slate-700" />
                  <span>{tx(item.label, lang)}</span>
                </div>
                <div className="mt-2 text-sm font-extrabold text-slate-900">{tx(item.value, lang)}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. WHERE YOU CAN GO — VISUAL PROVINCE & TICKET HUB */}
        <div id="official-atlas" className="mt-16 scroll-mt-24">
          <MctOfficialAtlasSection lang={lang} />
        </div>
        <div id="where-to-go" className="scroll-mt-24">
          <ProvinceDestinationsHub lang={lang} />
        </div>

        {/* 7. BUSINESS, CANTON FAIR & SOURCING HUB (High-Ticket B2B Travelers) */}
        <section className="mt-16 rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-amber-400/20 px-3 py-0.5 text-xs font-bold text-amber-300">
                💼{" "}
                {tx(
                  t4(
                    "Business, Trade Fairs & Sourcing Trips",
                    "商务考察 · 广交会 · 义乌采购专区",
                    "ビジネス出張・展示会・仕入れサポート",
                    "비즈니스 출장 · 광저우 무역박람회 · 이우 사입"
                  ),
                  lang
                )}
              </span>
              <h2 className="mt-2.5 text-2xl font-extrabold text-white sm:text-3xl">
                {tx(
                  t4(
                    "Visiting China for Canton Fair, Yiwu Market or Shenzhen Tech?",
                    "来参加广交会、义乌采购或深圳华强北看厂？",
                    "広州交易会・義烏市場・深圳視察でご渡航ですか？",
                    "광저우 캔톤페어, 이우 시장, 선전 출장 예정이신가요?"
                  ),
                  lang
                )}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {tx(
                  t4(
                    "Skip the friction of business travel in China: book foreigner-friendly exhibition hotels near Pazhou / Yiwu, grab a 50 GB no-throttle business eSIM (Zoom & ChatGPT ready), and arrange fixed-price airport transfers.",
                    "商务客一站式搞定：预订琶洲/义乌外宾友好型酒店、配 50GB 不限速商务 eSIM（Zoom / ChatGPT 畅用）、预约英文举牌接机。",
                    "中国出張の段取りをワンストップで解決。琶洲・義烏エリアの外国人宿泊可ホテル予約、Zoom・ChatGPT対応の50GB高速ビジネスeSIM、定額の空港送迎までまとめて手配できます。",
                    "중국 출장의 번거로움을 한 번에 줄이세요. 파저우·이우 인근 외국인 투숙 가능 호텔, Zoom·ChatGPT가 원활한 50GB 무제한 속도 비즈니스 eSIM, 정찰제 공항 픽업까지 간편하게 준비할 수 있습니다."
                  ),
                  lang
                )}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-200">
                {[
                  t4("Canton Fair (Guangzhou)", "广州广交会", "広州交易会（広州）", "광저우 캔톤페어"),
                  t4("Yiwu Wholesale Market", "义乌国际商贸城", "義烏国際商貿城", "이우 국제상무성"),
                  t4("Shenzhen Huaqiangbei", "深圳华强北", "深圳・華強北", "선전 화창베이"),
                  t4("Shanghai CIIE / Tech Expos", "上海国际展会", "上海CIIE・各種展示会", "상하이 국제 박람회"),
                ].map((tag, i) => (
                  <span key={i} className="rounded-lg bg-white/10 px-2.5 py-1 font-semibold">
                    {tx(tag, lang)}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-2.5 sm:w-64">
              <a
                href={AFFILIATES.tripHotels.url}
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
              >
                {tx(t4("Foreigner-Friendly Hotels ↗", "查外宾商务酒店 ↗", "外国人OKの出張ホテル ↗", "외국인 가능 비즈니스 호텔 ↗"), lang)}
              </a>
              <Link
                href={href(lang, "/tools/esim-calculator")}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-900 transition hover:bg-slate-100"
              >
                {tx(t4("50 GB Business eSIM Finder →", "配 50GB 商务办公 eSIM →", "50GBビジネスeSIMを探す →", "50GB 비즈니스 eSIM 찾기 →"), lang)}
              </Link>
              <a
                href="https://www.klook.com/search/result/?query=China%20Airport%20Transfer"
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                {tx(t4("Book Airport Pickup on Klook ↗", "预订机场专车接机 ↗", "Klookで空港送迎を予約 ↗", "Klook 공항 픽업 예약 ↗"), lang)}
              </a>
            </div>
          </div>
        </section>

        {/* 8. FREE OFFLINE SURVIVAL RESOURCES (JNTO Resources Hub Style) */}
        <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-emerald-50 px-3 py-0.5 text-xs font-bold text-emerald-800">
                📥 {tx(t4("Free Offline Resources", "免费离线随身工具包", "無料オフライン携行ツール", "무료 오프라인 휴대 도구"), lang)}
              </span>
              <h2 className="mt-2 text-xl font-extrabold text-slate-900 sm:text-2xl">
                {tx(
                  t4(
                    "Download & Bookmark Before You Board",
                    "登机前必存的 4 件离线急救工具",
                    "搭乗前に保存しておきたい4つの必携ツール",
                    "탑승 전 꼭 저장해 둘 4가지 필수 오프라인 도구"
                  ),
                  lang
                )}
              </h2>
            </div>
            <Link href={href(lang, "/tools")} className="text-sm font-bold text-red-600 hover:underline">
              {tx(t4("View all 13 tools →", "查看全部 13 个工具 →", "全13ツールを見る →", "전체 13개 도구 보기 →"), lang)}
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                to: "/tools/esim-calculator",
                title: t4("Offline eSIM Cabin Card (PNG)", "机舱 eSIM 落地激活急救图", "機内用eSIM開通カード（PNG）", "기내용 eSIM 개통 카드 (PNG)"),
                desc: t4(
                  "1-click PNG wallpaper showing which SIM turns Data Roaming ON vs OFF.",
                  "一键存手机相册，落地不慌不断网。",
                  "どのSIMのデータローミングをON/OFFにするか一目でわかる待受画像をワンタップ保存。",
                  "어느 유심의 데이터 로밍을 켜고 꺼야 하는지 한눈에 보는 이미지를 원클릭 저장하세요."
                ),
              },
              {
                to: "/tools/china-metro-maps",
                title: t4("All China Metro Maps (49 Cities)", "全国 49 城高清中英文地铁图", "中国全49都市の地下鉄路線図", "중국 49개 도시 지하철 노선도"),
                desc: t4(
                  "Zoomable English & Chinese subway maps + Visa/MC tap list.",
                  "可缩放双语线网图与拍外卡城市全表。",
                  "拡大可能な中英路線図と、海外カードタッチ決済対応都市一覧を収録。",
                  "확대 가능한 중·영문 노선도와 해외카드 탭 결제 가능 도시 목록을 제공합니다."
                ),
              },
              {
                to: "/tools/allergy-card",
                title: t4("Chef-Proof Allergy & Diet Card", "中文食物过敏与忌口闪卡", "中国語アレルギー・食事制限カード", "중국어 알레르기·식단 카드"),
                desc: t4(
                  "Fullscreen Mandarin card naming exact oils & allergens to avoid.",
                  "全屏给厨师看，写明花生/麸质/素食要求。",
                  "ピーナッツ・グルテン・ベジタリアン対応などを中国語で全画面提示し、厨房に正確に伝えられます。",
                  "땅콩·글루텐·채식 등 피해야 할 식재료와 기름을 중국어 전체 화면으로 주방에 정확히 전달하세요."
                ),
              },
              {
                to: "/tools/rescue-cards",
                title: t4("Pharmacy & Emergency Show-Cards", "药店买药与紧急求助全屏卡", "薬局・緊急ヘルプ全画面カード", "약국·긴급 상황 전체화면 카드"),
                desc: t4(
                  "Symptom-to-Chinese-medicine lookup + 5 fullscreen rescue cards.",
                  "症状对照中文药名 + 10 张全屏救急卡。",
                  "症状から中国語の市販薬名を検索でき、いざという時に見せる5枚の緊急カード付き。",
                  "증상별 중국 약품명 검색과 위급 시 바로 보여주는 5종 전체화면 카드를 제공합니다."
                ),
              },
            ].map((res, i) => (
              <Link
                key={i}
                href={href(lang, res.to)}
                className="group rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-slate-400 hover:bg-white"
              >
                <div className="text-sm font-bold text-slate-900 group-hover:text-red-600">{tx(res.title, lang)}</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{tx(res.desc, lang)}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* 9. CHINA TRAVEL FAQs */}
        <section id="faq" className="mt-16 scroll-mt-24">
          <h2 className="mb-4 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {tx(t4("China travel FAQs", "中国目的地常见问题", "中国旅行のよくある質問", "중국 여행 자주 묻는 질문"), lang)}
          </h2>
          <Faq items={DEST_FAQS} lang={lang} />
        </section>

        <div className="mt-12">
          <HelpContactCard lang={lang} context="general" />
        </div>
      </div>
    </>
  );
}
