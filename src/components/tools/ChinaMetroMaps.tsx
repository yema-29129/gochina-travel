"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  CreditCard,
  ExternalLink,
  Loader2,
  MapPin,
  Maximize2,
  Search,
  Smartphone,
  TrainFront,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { Lang, L, href, t4, tx } from "@/lib/i18n";

interface MetroCity {
  id: string;
  code: string; // MetroMan map code
  name: L;
  region: "hot" | "east" | "north" | "south" | "west" | "central" | "northeast";
  lines: number;
  tapCard: boolean;
  fare: L;
  hours: string;
  touristLines?: L[];
}

function toKrwRange(base: string): string {
  const m = base.match(/(\d+)\s*[–-]\s*(\d+)/);
  if (!m) return base;
  const lo = Math.round((Number(m[1]) * 192) / 10) * 10;
  const hi = Math.round((Number(m[2]) * 192) / 10) * 10;
  return `${base} (약 ₩${lo.toLocaleString("en-US")}–${hi.toLocaleString("en-US")})`;
}

function toJpyRange(base: string): string {
  const m = base.match(/(\d+)\s*[–-]\s*(\d+)/);
  if (!m) return base.replace(/¥(\d+)/g, "$1元");
  const lo = Math.round((Number(m[1]) * 21) / 5) * 5;
  const hi = Math.round((Number(m[2]) * 21) / 5) * 5;
  return `${m[1]}〜${m[2]}元（約${lo.toLocaleString("en-US")}〜${hi.toLocaleString("en-US")}円）`;
}

const fareRange = (base: string, usd: string): L =>
  t4(`${base} (~${usd})`, `${base}`, toJpyRange(base), toKrwRange(base));

const METRO_CITIES: MetroCity[] = [
  // Top 15 Tourist Cities
  {
    id: "beijing",
    code: "bj",
    name: t4("Beijing", "北京", "北京", "베이징"),
    region: "hot",
    lines: 27,
    tapCard: true,
    fare: fareRange("¥3–10", "$0.40–$1.40"),
    hours: "05:00 – 23:30",
    touristLines: [
      t4(
        "Line 1: Tiananmen Square, Forbidden City, Wangfujing & Universal Studios",
        "1 号线：天安门、故宫、王府井、环球影城",
        "1号線：天安門広場・故宮・王府井・ユニバーサル・スタジオ・北京",
        "1호선: 천안문 광장, 자금성, 왕푸징, 유니버설 스튜디오 베이징",
      ),
      t4(
        "Line 2 / 5: Lama Temple, Drum Tower & Temple of Heaven",
        "2 / 5 号线：雍和宫、鼓楼、天坛",
        "2・5号線：雍和宮・鼓楼・天壇公園",
        "2·5호선: 옹화궁, 고루, 천단공원",
      ),
      t4(
        "Line 8: Olympic Park (Bird's Nest) & Nanluoguxiang",
        "8 号线：奥林匹克公园（鸟巢）、南锣鼓巷",
        "8号線：オリンピック公園（鳥の巣）・南鑼鼓巷",
        "8호선: 올림픽 공원(냐오차오), 난뤄구샹",
      ),
      t4(
        "Capital & Daxing Airport Express: Direct to PEK (¥25) & PKX (¥35) — tap Visa/MC!",
        "首都 / 大兴机场线：直达两座机场，闸机直接拍外卡！",
        "首都／大興空港線：PEK 25元（約530円）・PKX 35元（約740円）へ直結。Visa／Mastercardタッチ決済対応！",
        "서우두·다싱 공항선: PEK(25위안)·PKX(35위안) 직통 — Visa/Mastercard 태그 승차 가능!",
      ),
    ],
  },
  {
    id: "shanghai",
    code: "sh",
    name: t4("Shanghai", "上海", "上海", "상하이"),
    region: "hot",
    lines: 20,
    tapCard: true,
    fare: fareRange("¥3–10", "$0.40–$1.40"),
    hours: "05:30 – 23:30",
    touristLines: [
      t4(
        "Line 2: Pudong Airport (PVG) ↔ Lujiazui ↔ The Bund (East Nanjing Rd) ↔ Hongqiao (SHA)",
        "2 号线：浦东机场 ↔ 陆家嘴 ↔ 南京东路/外滩 ↔ 虹桥枢纽",
        "2号線：浦東空港（PVG）↔ 陸家嘴 ↔ 南京東路・外灘 ↔ 虹橋空港（SHA）",
        "2호선: 푸둥공항(PVG) ↔ 루자쭈이 ↔ 난징동루·와이탄 ↔ 훙차오공항(SHA)",
      ),
      t4(
        "Line 10: Yu Garden, Xintiandi & French Concession",
        "10 号线：豫园、新天地、法租界",
        "10号線：豫園・新天地・旧フランス租界",
        "10호선: 예원, 신천지, 프랑스 조계지",
      ),
      t4(
        "Line 11: Shanghai Disneyland Resort",
        "11 号线：上海迪士尼乐园",
        "11号線：上海ディズニーランド直結",
        "11호선: 상하이 디즈니랜드 직통",
      ),
      t4(
        "Maglev & Airport Link Line: 8-min Maglev (¥40 w/ ticket) & 40-min PVG↔SHA express",
        "磁悬浮 & 市域机场线：8 分钟磁悬浮 + 40 分钟浦东直达虹桥",
        "リニア（8分／航空券提示 40元・約840円）＆市域機場連絡線（浦東↔虹橋を約40分で直結）",
        "자기부상열차(8분, 탑승권 제시 40위안) & 공항연결선(푸둥↔훙차오 40분 직통)",
      ),
    ],
  },
  {
    id: "guangzhou",
    code: "gz",
    name: t4("Guangzhou", "广州", "広州", "광저우"),
    region: "hot",
    lines: 16,
    tapCard: true,
    fare: fareRange("¥2–14", "$0.30–$1.95"),
    hours: "06:00 – 23:30",
    touristLines: [
      t4(
        "Line 3: Baiyun Airport (CAN) ↔ Zhujiang New Town ↔ Canton Tower",
        "3 号线：白云机场 ↔ 珠江新城 ↔ 广州塔",
        "3号線：白雲空港（CAN）↔ 珠江新城 ↔ 広州タワー",
        "3호선: 바이윈공항(CAN) ↔ 주장신청 ↔ 광저우 타워",
      ),
      t4(
        "Line 1 / 6: Shamian Island, Chen Clan Ancestral Hall & Beijing Rd",
        "1 / 6 号线：沙面岛、陈家祠、北京路步行街",
        "1・6号線：沙面島・陳家祠・北京路歩行街",
        "1·6호선: 사몐다오, 천자츠(진가사), 베이징루 보행자거리",
      ),
      t4(
        "Line 2: Guangzhou South High-Speed Railway Station",
        "2 号线：直达广州南高铁站",
        "2号線：広州南駅（高速鉄道）へ直結",
        "2호선: 광저우남역(고속철도) 직통",
      ),
    ],
  },
  {
    id: "shenzhen",
    code: "sz",
    name: t4("Shenzhen", "深圳", "深セン", "선전"),
    region: "hot",
    lines: 17,
    tapCard: true,
    fare: fareRange("¥2–14", "$0.30–$1.95"),
    hours: "06:20 – 23:30",
    touristLines: [
      t4(
        "Line 11: Bao'an Airport (SZX) ↔ Nanshan ↔ Futian CBD (spacious Business Class cars!)",
        "11 号线：宝安机场 ↔ 南山 ↔ 福田中心区（含宽敞商务车厢）",
        "11号線：宝安空港（SZX）↔ 南山 ↔ 福田CBD（ゆったり座れるビジネスクラス車両あり）",
        "11호선: 바오안공항(SZX) ↔ 난산 ↔ 푸톈 CBD (넓은 비즈니스 객차 운영)",
      ),
      t4(
        "Line 1 / 2: Window of the World, Huaqiangbei Electronics & Shekou Sea World",
        "1 / 2 号线：世界之窗、华强北、蛇口海上世界",
        "1・2号線：世界の窓・華強北電気街・蛇口シーワールド",
        "1·2호선: 세계지창, 화창베이 전자상가, 서커우 해상세계",
      ),
      t4(
        "Line 4: Direct to Futian Port (Hong Kong border) & Shenzhen North HSR",
        "4 号线：福田口岸（过关香港）与深圳北高铁站",
        "4号線：福田口岸（香港イミグレ）＆深セン北駅（高速鉄道）直結",
        "4호선: 푸톈 커우안(홍콩 출입국) & 선전북역(고속철도) 직통",
      ),
    ],
  },
  {
    id: "hongkong",
    code: "hk",
    name: t4("Hong Kong (MTR)", "香港（港铁 MTR）", "香港（MTR）", "홍콩 (MTR)"),
    region: "hot",
    lines: 10,
    tapCard: true,
    fare: fareRange("HK$5–60", "$0.65–$7.70"),
    hours: "05:50 – 00:50",
    touristLines: [
      t4(
        "Airport Express: 24 min direct from HKG to Kowloon & Central",
        "机场快线：24 分钟从香港机场直达九龙与中环",
        "エアポート・エクスプレス：香港空港から九龍・中環へ24分直通",
        "공항철도(AEL): 홍콩국제공항에서 구룡·센트럴까지 24분 직통",
      ),
      t4(
        "Tsuen Wan Line: Central ↔ Tsim Sha Tsui ↔ Mong Kok",
        "荃湾线：中环 ↔ 尖沙咀 ↔ 旺角",
        "荃湾線：中環（セントラル）↔ 尖沙咀（チムサーチョイ）↔ 旺角（モンコック）",
        "췐완선: 센트럴 ↔ 침사추이 ↔ 몽콕",
      ),
      t4(
        "East Rail Line: Direct to Lo Wu / Lok Ma Chau (Shenzhen border)",
        "东铁线：直达罗湖 / 落马洲深圳口岸",
        "東鉄線：羅湖／落馬洲（深セン越境ゲート）へ直通",
        "동철선: 로우 / 록마차우(선전 출입국) 직통",
      ),
    ],
  },
  {
    id: "chengdu",
    code: "cd",
    name: t4("Chengdu", "成都", "成都", "청두"),
    region: "hot",
    lines: 16,
    tapCard: false,
    fare: fareRange("¥2–12", "$0.30–$1.65"),
    hours: "06:00 – 23:30",
    touristLines: [
      t4(
        "Line 3: Panda Base (Panda Ave Station) & Chunxi Road / Taikoo Li",
        "3 号线：大熊猫基地（熊猫大道站）、春熙路 / 太古里",
        "3号線：パンダ基地（熊猫大道駅）・春熙路／太古里",
        "3호선: 판다 기지(슝마오다다오역), 춘시루 / 타이구리",
      ),
      t4(
        "Line 2 / 4: People's Park & Kuanzhai Alley (Wide & Narrow Alleys)",
        "2 / 4 号线：人民公园、宽窄巷子",
        "2・4号線：人民公園・寛窄巷子",
        "2·4호선: 인민공원, 콴자이샹쯔",
      ),
      t4(
        "Line 18 Express: Fast link to Tianfu Int'l Airport (TFU)",
        "18 号线直快车：直达天府国际机场 (TFU)",
        "18号線快速：天府国際空港（TFU）へスピード直結",
        "18호선 급행: 톈푸 국제공항(TFU) 직통",
      ),
    ],
  },
  {
    id: "chongqing",
    code: "cq",
    name: t4("Chongqing (CRT)", "重庆（轨道交通）", "重慶（都市鉄道）", "충칭 (도시철도)"),
    region: "hot",
    lines: 13,
    tapCard: false,
    fare: fareRange("¥2–10", "$0.30–$1.40"),
    hours: "06:30 – 23:00",
    touristLines: [
      t4(
        "Line 2 Monorail: Famous Liziba Station (train passes right through a residential building!)",
        "2 号线单轨：网红李子坝轻轨穿楼！",
        "2号線モノレール：マンションを貫通することで有名な「李子壩駅」を通過！",
        "2호선 모노레일: 아파트를 관통하는 명소 '리즈바역' 경유!",
      ),
      t4(
        "Line 1 / 6: Jiefangbei, Hongyadong & Raffles City",
        "1 / 6 号线：解放碑、洪崖洞、来福士",
        "1・6号線：解放碑・洪崖洞・ラッフルズシティ重慶",
        "1·6호선: 해방비, 홍야동, 래플스 시티",
      ),
      t4(
        "Line 10 Express: Jiangbei Int'l Airport (CKG) ↔ Downtown",
        "10 号线快车：江北机场直达市区",
        "10号線快速：江北国際空港（CKG）↔ 市内中心部",
        "10호선 급행: 장베이 국제공항(CKG) ↔ 시내 중심",
      ),
    ],
  },
  {
    id: "xian",
    code: "xa",
    name: t4("Xi'an", "西安", "西安", "시안"),
    region: "hot",
    lines: 12,
    tapCard: false,
    fare: fareRange("¥2–10", "$0.30–$1.40"),
    hours: "06:00 – 23:30",
    touristLines: [
      t4(
        "Line 2: Bell Tower, Muslim Quarter, South Gate (City Wall) & Xi'an North HSR",
        "2 号线：钟楼、回民街、南门城墙、西安北高铁站",
        "2号線：鐘楼・回民街・永寧門（城壁）・西安北駅（高速鉄道）",
        "2호선: 종루, 회족거리, 남문 성벽, 시안북역(고속철도)",
      ),
      t4(
        "Line 3 / 4: Giant Wild Goose Pagoda & Datang Everbright City",
        "3 / 4 号线：大雁塔、大唐不夜城",
        "3・4号線：大雁塔・大唐不夜城",
        "3·4호선: 대안탑, 대당불야성",
      ),
      t4(
        "Line 9: Huaqing Palace & shuttle connection to the Terracotta Army",
        "9 号线：华清池与兵马俑景区接驳专线",
        "9号線：華清池＆兵馬俑行きシャトルバス接続",
        "9호선: 화청지 및 병마용 셔틀버스 환승",
      ),
      t4(
        "Line 14: Xianyang Int'l Airport (XIY) ↔ Xi'an North HSR",
        "14 号线：咸阳国际机场直达西安北站",
        "14号線：咸陽国際空港（XIY）↔ 西安北駅",
        "14호선: 셴양 국제공항(XIY) ↔ 시안북역 직통",
      ),
    ],
  },
  {
    id: "hangzhou",
    code: "hz",
    name: t4("Hangzhou", "杭州", "杭州", "항저우"),
    region: "hot",
    lines: 12,
    tapCard: false,
    fare: fareRange("¥2–12", "$0.30–$1.65"),
    hours: "06:00 – 23:00",
    touristLines: [
      t4(
        "Line 1: West Lake (Longxiangqiao), Hangzhou East HSR & Xiaoshan Airport (HGH)",
        "1 号线：西湖（龙翔桥）、杭州东站、萧山国际机场",
        "1号線：西湖（龍翔橋駅）・杭州東駅・蕭山国際空港（HGH）",
        "1호선: 서호(룽샹차오역), 항저우동역, 샤오산 국제공항(HGH)",
      ),
      t4(
        "Line 19 Airport Express: Fastest link across West Lake, East HSR & HGH Airport",
        "19 号线机场快线：极速串联西站、东站与萧山机场",
        "19号線空港快速：西湖エリア・杭州東駅・蕭山空港を最速で直結",
        "19호선 공항급행: 서호·항저우동역·샤오산공항 최단 직통",
      ),
    ],
  },
  {
    id: "suzhou",
    code: "su",
    name: t4("Suzhou", "苏州", "蘇州", "쑤저우"),
    region: "hot",
    lines: 9,
    tapCard: false,
    fare: fareRange("¥2–10", "$0.30–$1.40"),
    hours: "05:40 – 23:00",
    touristLines: [
      t4(
        "Line 6: Humble Administrator's Garden, Suzhou Museum & Tiger Hill",
        "6 号线：拙政园、苏州博物馆、虎丘",
        "6号線：拙政園・蘇州博物館・虎丘",
        "6호선: 졸정원, 쑤저우 박물관, 호구(후추)",
      ),
      t4(
        "Line 1 / 4: Pingjiang Road, Jinji Lake & Suzhou Railway Station",
        "1 / 4 号线：平江路、金鸡湖、苏州站",
        "1・4号線：平江路・金鶏湖・蘇州駅",
        "1·4호선: 핑장루, 진지후, 쑤저우역",
      ),
      t4(
        "Line 11: Connects directly to Shanghai Metro Line 11!",
        "11 号线：直接无缝对接上海地铁 11 号线！",
        "11号線：上海地下鉄11号線とそのまま乗り継ぎ可能！",
        "11호선: 상하이 지하철 11호선과 바로 환승 연결!",
      ),
    ],
  },
  {
    id: "nanjing",
    code: "nj",
    name: t4("Nanjing", "南京", "南京", "난징"),
    region: "hot",
    lines: 13,
    tapCard: false,
    fare: fareRange("¥2–12", "$0.30–$1.65"),
    hours: "06:00 – 23:00",
    touristLines: [
      t4(
        "Line 2: Ming Xiaoling Mausoleum, Sun Yat-sen Mausoleum & Nanjing Museum",
        "2 号线：明孝陵、中山陵、南京博物院",
        "2号線：明孝陵・中山陵・南京博物院",
        "2호선: 명효릉, 중산릉, 난징박물원",
      ),
      t4(
        "Line 1 / 3: Confucius Temple (Fuzimiao), Xinjiekou & Nanjing South HSR",
        "1 / 3 号线：夫子庙、新街口、南京南站",
        "1・3号線：夫子廟・新街口・南京南駅",
        "1·3호선: 부자묘(푸쯔먀오), 신제커우, 난징남역",
      ),
    ],
  },
  {
    id: "wuhan",
    code: "wh",
    name: t4("Wuhan", "武汉", "武漢", "우한"),
    region: "hot",
    lines: 12,
    tapCard: false,
    fare: fareRange("¥2–10", "$0.30–$1.40"),
    hours: "06:00 – 23:00",
    touristLines: [
      t4("Line 5: Yellow Crane Tower (Huanghelou)", "5 号线：黄鹤楼", "5号線：黄鶴楼", "5호선: 황학루"),
      t4(
        "Line 2: Tianhe Airport (WUH), Jianghan Rd & Hankou Station",
        "2 号线：天河机场、江汉路、汉口站",
        "2号線：天河国際空港（WUH）・江漢路・漢口駅",
        "2호선: 톈허 국제공항(WUH), 장한루, 한커우역",
      ),
    ],
  },
  {
    id: "tianjin",
    code: "tj",
    name: t4("Tianjin", "天津", "天津", "톈진"),
    region: "hot",
    lines: 11,
    tapCard: false,
    fare: fareRange("¥2–10", "$0.30–$1.40"),
    hours: "06:00 – 23:00",
    touristLines: [
      t4(
        "Line 2 / 3: Tianjin Railway Station (30 min from Beijing!), Italian Style Town & Five Avenues",
        "2 / 3 号线：天津站（京津城际 30 分钟）、意式风情区、五大道",
        "2・3号線：天津駅（北京から高速鉄道30分）・イタリア風情区・五大道",
        "2·3호선: 톈진역(베이징에서 고속열차 30분), 이탈리아 풍정구, 오대도",
      ),
    ],
  },
  {
    id: "kunming",
    code: "km",
    name: t4("Kunming", "昆明", "昆明", "쿤밍"),
    region: "hot",
    lines: 6,
    tapCard: false,
    fare: fareRange("¥2–8", "$0.30–$1.10"),
    hours: "06:20 – 22:45",
    touristLines: [
      t4(
        "Line 6: Changshui Int'l Airport (KMG) ↔ Downtown transfer",
        "6 号线：长水国际机场进城快线",
        "6号線：長水国際空港（KMG）↔ 市内アクセス線",
        "6호선: 창수이 국제공항(KMG) ↔ 시내 연결선",
      ),
      t4(
        "Line 1 / 4: Kunming South HSR (trains to Dali 2h & Lijiang 3.5h)",
        "1 / 4 号线：昆明南高铁站（去大理 2h / 丽江 3.5h）",
        "1・4号線：昆明南駅（大理へ2時間／麗江へ3.5時間）",
        "1·4호선: 쿤밍남역(다리 2시간 / 리장 3.5시간)",
      ),
    ],
  },
  {
    id: "xiamen",
    code: "xm",
    name: t4("Xiamen", "厦门", "アモイ（廈門）", "샤먼"),
    region: "hot",
    lines: 3,
    tapCard: false,
    fare: fareRange("¥2–8", "$0.30–$1.10"),
    hours: "06:30 – 22:30",
    touristLines: [
      t4(
        "Line 1: Scenic ocean-crossing train (Spirited Away sea track!) & Zhongshan Rd (Gulangyu ferry)",
        "1 号线：网红海上跨海地铁、中山路（去鼓浪屿码头）",
        "1号線：海の上を走る絶景区間＆中山路（コロンス島フェリー乗り場）",
        "1호선: 바다 위를 달리는 절경 구간 & 중산루(구랑위 페리 선착장)",
      ),
    ],
  },

  // Remaining Chinese Metro / Urban Rail Cities (Complete National Directory)
  { id: "macau", code: "mo", name: t4("Macau (LRT)", "澳门（轻轨）", "マカオ（LRT）", "마카오 (LRT)"), region: "south", lines: 3, tapCard: false, fare: fareRange("MOP 6–12", "$0.75–$1.50"), hours: "06:30 – 23:15" },
  { id: "qingdao", code: "qd", name: t4("Qingdao", "青岛", "青島", "칭다오"), region: "east", lines: 8, tapCard: false, fare: fareRange("¥2–10", "$0.30–$1.40"), hours: "06:00 – 22:45" },
  { id: "changsha", code: "cs", name: t4("Changsha", "长沙", "長沙", "창사"), region: "central", lines: 7, tapCard: false, fare: fareRange("¥2–8", "$0.30–$1.10"), hours: "06:30 – 23:00" },
  { id: "zhengzhou", code: "zz", name: t4("Zhengzhou", "郑州", "鄭州", "정저우"), region: "central", lines: 12, tapCard: false, fare: fareRange("¥2–10", "$0.30–$1.40"), hours: "06:00 – 23:00" },
  { id: "ningbo", code: "nb", name: t4("Ningbo", "宁波", "寧波", "닝보"), region: "east", lines: 6, tapCard: false, fare: fareRange("¥2–10", "$0.30–$1.40"), hours: "06:00 – 22:30" },
  { id: "wuxi", code: "wx", name: t4("Wuxi", "无锡", "無錫", "우시"), region: "east", lines: 5, tapCard: false, fare: fareRange("¥2–9", "$0.30–$1.25"), hours: "06:00 – 22:30" },
  { id: "hefei", code: "hf", name: t4("Hefei", "合肥", "合肥", "허페이"), region: "east", lines: 6, tapCard: false, fare: fareRange("¥2–8", "$0.30–$1.10"), hours: "06:00 – 22:30" },
  { id: "fuzhou", code: "fz", name: t4("Fuzhou", "福州", "福州", "푸저우"), region: "east", lines: 5, tapCard: false, fare: fareRange("¥2–10", "$0.30–$1.40"), hours: "06:30 – 23:00" },
  { id: "jinan", code: "jn", name: t4("Jinan", "济南", "済南", "지난"), region: "east", lines: 3, tapCard: false, fare: fareRange("¥2–9", "$0.30–$1.25"), hours: "06:00 – 22:00" },
  { id: "dalian", code: "dl", name: t4("Dalian", "大连", "大連", "다롄"), region: "northeast", lines: 6, tapCard: false, fare: fareRange("¥2–8", "$0.30–$1.10"), hours: "06:00 – 22:30" },
  { id: "shenyang", code: "sy", name: t4("Shenyang", "沈阳", "瀋陽", "선양"), region: "northeast", lines: 6, tapCard: false, fare: fareRange("¥2–7", "$0.30–$1.00"), hours: "05:30 – 23:00" },
  { id: "harbin", code: "hb", name: t4("Harbin", "哈尔滨", "ハルビン", "하얼빈"), region: "northeast", lines: 3, tapCard: false, fare: fareRange("¥2–7", "$0.30–$1.00"), hours: "06:00 – 22:30" },
  { id: "changchun", code: "cc", name: t4("Changchun", "长春", "長春", "창춘"), region: "northeast", lines: 6, tapCard: false, fare: fareRange("¥2–7", "$0.30–$1.00"), hours: "05:50 – 21:30" },
  { id: "nanning", code: "nn", name: t4("Nanning", "南宁", "南寧", "난닝"), region: "south", lines: 5, tapCard: false, fare: fareRange("¥2–8", "$0.30–$1.10"), hours: "06:30 – 23:00" },
  { id: "nanchang", code: "nc", name: t4("Nanchang", "南昌", "南昌", "난창"), region: "central", lines: 4, tapCard: false, fare: fareRange("¥2–7", "$0.30–$1.00"), hours: "06:00 – 22:30" },
  { id: "guiyang", code: "gy", name: t4("Guiyang", "贵阳", "貴陽", "구이양"), region: "west", lines: 4, tapCard: false, fare: fareRange("¥2–9", "$0.30–$1.25"), hours: "06:20 – 23:00" },
  { id: "foshan", code: "fs", name: t4("Foshan", "佛山", "仏山", "포산"), region: "south", lines: 4, tapCard: false, fare: fareRange("¥2–10", "$0.30–$1.40"), hours: "06:00 – 23:00" },
  { id: "dongguan", code: "dg", name: t4("Dongguan", "东莞", "東莞", "둥관"), region: "south", lines: 1, tapCard: false, fare: fareRange("¥2–8", "$0.30–$1.10"), hours: "06:30 – 22:30" },
  { id: "shijiazhuang", code: "sjz", name: t4("Shijiazhuang", "石家庄", "石家荘", "스자좡"), region: "north", lines: 3, tapCard: false, fare: fareRange("¥2–6", "$0.30–$0.85"), hours: "06:30 – 22:00" },
  { id: "taiyuan", code: "ty", name: t4("Taiyuan", "太原", "太原", "타이위안"), region: "north", lines: 2, tapCard: false, fare: fareRange("¥2–6", "$0.30–$0.85"), hours: "06:00 – 22:00" },
  { id: "hohhot", code: "hhht", name: t4("Hohhot", "呼和浩特", "フフホト", "후허하오터"), region: "north", lines: 2, tapCard: false, fare: fareRange("¥2–6", "$0.30–$0.85"), hours: "06:00 – 22:00" },
  { id: "lanzhou", code: "lz", name: t4("Lanzhou", "兰州", "蘭州", "란저우"), region: "west", lines: 2, tapCard: false, fare: fareRange("¥2–6", "$0.30–$0.85"), hours: "06:30 – 22:30" },
  { id: "urumqi", code: "wlmq", name: t4("Urumqi", "乌鲁木齐", "ウルムチ", "우루무치"), region: "west", lines: 1, tapCard: false, fare: fareRange("¥2–7", "$0.30–$1.00"), hours: "07:40 – 23:30" },
  { id: "luoyang", code: "ly", name: t4("Luoyang", "洛阳", "洛陽", "뤄양"), region: "central", lines: 2, tapCard: false, fare: fareRange("¥2–6", "$0.30–$0.85"), hours: "06:30 – 22:30" },
  { id: "xuzhou", code: "xz", name: t4("Xuzhou", "徐州", "徐州", "쉬저우"), region: "east", lines: 3, tapCard: false, fare: fareRange("¥2–6", "$0.30–$0.85"), hours: "06:00 – 22:30" },
  { id: "changzhou", code: "cz", name: t4("Changzhou", "常州", "常州", "창저우"), region: "east", lines: 2, tapCard: false, fare: fareRange("¥2–7", "$0.30–$1.00"), hours: "06:00 – 22:00" },
  { id: "nantong", code: "nt", name: t4("Nantong", "南通", "南通", "난퉁"), region: "east", lines: 2, tapCard: false, fare: fareRange("¥2–7", "$0.30–$1.00"), hours: "06:00 – 22:00" },
  { id: "shaoxing", code: "sx", name: t4("Shaoxing", "绍兴", "紹興", "사오싱"), region: "east", lines: 2, tapCard: false, fare: fareRange("¥2–9", "$0.30–$1.25"), hours: "06:00 – 22:30" },
  { id: "wenzhou", code: "wz", name: t4("Wenzhou", "温州", "温州", "원저우"), region: "east", lines: 2, tapCard: false, fare: fareRange("¥2–10", "$0.30–$1.40"), hours: "06:20 – 21:30" },
  { id: "jinhua", code: "jh", name: t4("Jinhua / Yiwu", "金华 / 义乌", "金華・義烏", "진화 / 이우"), region: "east", lines: 2, tapCard: false, fare: fareRange("¥2–15", "$0.30–$2.10"), hours: "06:25 – 21:30" },
  { id: "taizhou", code: "tz", name: t4("Taizhou", "台州", "台州", "타이저우"), region: "east", lines: 1, tapCard: false, fare: fareRange("¥2–12", "$0.30–$1.65"), hours: "06:30 – 22:00" },
  { id: "wuhu", code: "whu", name: t4("Wuhu (Monorail)", "芜湖（单轨）", "蕪湖（モノレール）", "우후 (모노레일)"), region: "east", lines: 2, tapCard: false, fare: fareRange("¥2–6", "$0.30–$0.85"), hours: "06:30 – 22:00" },
  { id: "chuzhou", code: "chz", name: t4("Chuzhou (Nanjing Link)", "滁州（宁滁城际）", "滁州（寧滁都市間鉄道）", "추저우 (난징 연결선)"), region: "east", lines: 1, tapCard: false, fare: fareRange("¥2–9", "$0.30–$1.25"), hours: "06:10 – 22:00" },
  { id: "taipei", code: "tp", name: t4("Taipei (MRT)", "台北（捷运）", "台北（MRT）", "타이베이 (MRT)"), region: "south", lines: 6, tapCard: false, fare: fareRange("NT$20–65", "$0.65–$2.10"), hours: "06:00 – 00:00" },
];

const REGIONS: { id: "all" | MetroCity["region"]; label: L }[] = [
  {
    id: "all",
    label: t4(
      `All ${METRO_CITIES.length} Cities`,
      `全部 ${METRO_CITIES.length} 座城市`,
      `全${METRO_CITIES.length}都市`,
      `전체 ${METRO_CITIES.length}개 도시`,
    ),
  },
  {
    id: "hot",
    label: t4(
      "★ Top 15 Tourist Cities",
      "★ Top 15 热门旅游城市",
      "★ 人気観光15都市",
      "★ 인기 여행 도시 TOP 15",
    ),
  },
  { id: "east", label: t4("East China", "华东", "華東エリア", "화둥 (동부)") },
  { id: "south", label: t4("South & Greater Bay", "华南 / 港澳台", "華南・香港・マカオ・台湾", "화난·홍콩·마카오·대만") },
  { id: "north", label: t4("North China", "华北", "華北エリア", "화베이 (북부)") },
  { id: "west", label: t4("West China", "西南 / 西北", "西南・西北エリア", "서남·서북") },
  { id: "central", label: t4("Central China", "华中", "華中エリア", "화중 (중부)") },
  { id: "northeast", label: t4("Northeast", "东北", "東北エリア", "둥베이 (동북)") },
];

const DEFAULT_MAP_LANG: Record<Lang, "en" | "cn"> = {
  en: "en",
  zh: "cn",
  ja: "en",
  ko: "en",
};

export default function ChinaMetroMaps({ lang }: { lang: Lang }) {
  const [selectedId, setSelectedId] = useState<string>("beijing");
  const [query, setQuery] = useState<string>("");
  const [region, setRegion] = useState<"all" | MetroCity["region"]>("hot");
  const [mapLang, setMapLang] = useState<"en" | "cn">(DEFAULT_MAP_LANG[lang]);
  const [zoom, setZoom] = useState<number>(1);
  const [imgError, setImgError] = useState<boolean>(false);
  const [fullscreen, setFullscreen] = useState<boolean>(false);

  const city = useMemo(
    () => METRO_CITIES.find((c) => c.id === selectedId) ?? METRO_CITIES[0],
    [selectedId],
  );

  const filteredCities = useMemo(() => {
    const q = query.trim().toLowerCase();
    return METRO_CITIES.filter((c) => {
      const matchQuery =
        !q ||
        c.name.en.toLowerCase().includes(q) ||
        c.name.zh.toLowerCase().includes(q) ||
        (c.name.ja?.toLowerCase().includes(q) ?? false) ||
        (c.name.ko?.toLowerCase().includes(q) ?? false) ||
        c.id.includes(q) ||
        c.code.includes(q);
      const matchRegion = q ? true : region === "all" || c.region === region;
      return matchQuery && matchRegion;
    });
  }, [query, region]);

  const [imgLoading, setImgLoading] = useState(true);
  const mapUrl = `https://www.metroman.cn/assets/img/metro/mapwebp/routemap_${city.code}_${mapLang}.webp`;

  const selectCity = (id: string) => {
    if (id !== selectedId) setImgLoading(true);
    setSelectedId(id);
    setZoom(1);
    setImgError(false);
  };

  const cityDisplayTitle = `${tx(city.name, lang)}${
    tx(city.name, lang) === city.name.zh ? ` · ${city.name.en}` : ` · ${city.name.zh}`
  }`;

  return (
    <div className="space-y-6">
      {lang === "ja" && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5">
          <p className="text-xs font-bold tracking-wide text-amber-800">
            日本人旅行者必読｜中国地下鉄・移動の2大トラブル対策
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-amber-200/80 bg-white p-3.5 text-xs leading-relaxed text-slate-700">
              <p className="font-bold text-slate-900">
                1. iPhone標準「Appleマップ」が中国で自動高精度化
              </p>
              <p className="mt-1">
                中国本土に入ると、iPhone標準のAppleマップは自動的に高徳地図（Amap）の精密データへ切り替わり、日本語・中国語表示で地下鉄出口や乗換ルートを正確に案内します。位置ズレするGoogleマップを我慢して使う必要はありません。
              </p>
            </div>
            <div className="rounded-lg border border-amber-200/80 bg-white p-3.5 text-xs leading-relaxed text-slate-700">
              <p className="font-bold text-slate-900">
                2. 改札で通信切れ・充電切れになって出られない時
              </p>
              <p className="mt-1">
                QRコードが開けなくても焦らず、改札横の「有人窓口（客服中心）」へ行き、パスポートと乗車駅を伝えれば現金や代替決済で精算してもらえます。
              </p>
              <Link
                href={href(lang, "/tools/rescue-cards")}
                className="mt-2 inline-flex min-h-[36px] items-center font-semibold text-amber-800 underline underline-offset-2 hover:text-amber-950"
              >
                有人窓口で見せる中国語SOSカードを開く →
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Search + Region Filter + City Selector */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {tx(
                t4(
                  "All China Metro Maps Hub (English & Chinese)",
                  "中国全部城市地铁线路图大全（中英双语高清）",
                  "中国主要都市 地下鉄路線図ハブ（英語・中国語HD）",
                  "중국 주요 도시 지하철 노선도 모음 (영문·중문 고화질)",
                ),
                lang,
              )}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              {tx(
                t4(
                  `Browse ${METRO_CITIES.length} Chinese metro & rail cities in one place — zoomable bilingual maps, foreign-card tap status, fares & key tourist lines.`,
                  `一站式查看全国 ${METRO_CITIES.length} 座地铁城市：高清可缩放双语线网图、外卡拍闸支持状态、票价与游客必坐核心线路。`,
                  `中国全${METRO_CITIES.length}都市の地下鉄・都市鉄道をまとめてチェック。拡大可能な高画質路線図、クレジットカードタッチ決済対応状況、運賃、主要観光路線を網羅。`,
                  `중국 ${METRO_CITIES.length}개 도시 지하철 노선도를 한눈에 확인하세요. 확대 가능한 고화질 노선도, 해외카드 태그 승차 여부, 요금, 핵심 관광 노선까지 총정리.`,
                ),
                lang,
              )}
            </p>
          </div>
          <div className="relative shrink-0 sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && filteredCities.length === 1) {
                  e.preventDefault();
                  selectCity(filteredCities[0].id);
                }
              }}
              placeholder={tx(
                t4(
                  "Search city (e.g. Xi'an, 成都)...",
                  "搜索城市（如 西安 / 成都）...",
                  "都市を検索（例：上海・北京）",
                  "도시 검색 (예: 상하이, 칭다오)",
                ),
                lang,
              )}
              className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-xs font-medium text-slate-900 focus:border-slate-900 focus:outline-none sm:text-sm"
            />
          </div>
        </div>

        {/* Region Filter Tabs */}
        {!query.trim() && (
          <div className="mt-3.5 flex flex-wrap gap-1.5 border-b border-slate-100 pb-3">
            {REGIONS.map((r) => (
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
        )}

        {/* City Pills Grid */}
        <div className="mt-3.5 flex flex-wrap gap-2">
          {filteredCities.map((c) => {
            const active = c.id === city.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => selectCity(c.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-red-600 bg-red-600 text-white shadow-xs"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 hover:bg-white"
                }`}
              >
                <span>{tx(c.name, lang)}</span>
                <span className={`text-[10px] ${active ? "text-red-100" : "text-slate-400"}`}>
                  {c.lines}
                  {lang === "ko" ? "노선" : lang === "ja" ? "路線" : lang === "zh" ? "线" : "L"}
                </span>
                {c.tapCard && (
                  <span
                    title={tx(
                      t4(
                        "Tap foreign Visa/MC directly",
                        "支持直接拍境外外卡",
                        "海外発行Visa/Mastercardタッチ決済対応",
                        "해외 Visa/Mastercard 직접 태그 가능",
                      ),
                      lang,
                    )}
                    className={`rounded px-1 py-0.2 text-[9px] font-bold ${
                      active ? "bg-white/20 text-white" : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    VISA
                  </span>
                )}
              </button>
            );
          })}
          {filteredCities.length === 0 && (
            <div className="py-3 text-xs text-slate-500">
              {tx(
                t4(
                  "No matching city found. Try searching in English or Chinese.",
                  "未找到匹配城市，请换个关键词试试。",
                  "該当する都市が見つかりません。別のキーワードでお試しください。",
                  "일치하는 도시가 없습니다. 다른 검색어로 다시 시도해 보세요.",
                ),
                lang,
              )}
            </div>
          )}
        </div>
      </div>

      {/* Selected City Metro Dashboard & Interactive HD Map Viewer */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <TrainFront className="h-5 w-5 text-red-600" />
              <h3 className="text-xl font-extrabold text-slate-900">
                {cityDisplayTitle}
              </h3>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700">
                {city.lines} {tx(t4("Lines", "条线路", "路線", "개 노선"), lang)}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-2 text-xs">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold ${
                  city.tapCard ? "bg-emerald-50 text-emerald-800" : "bg-blue-50 text-blue-800"
                }`}
              >
                {city.tapCard ? <CreditCard className="h-3.5 w-3.5" /> : <Smartphone className="h-3.5 w-3.5" />}
                {city.tapCard
                  ? tx(
                      t4(
                        "Tap Foreign Visa / MC / Amex / JCB + Alipay QR",
                        "支持直接拍境外外卡 + 支付宝乘车码",
                        "海外Visa／MC／Amex／JCBタッチ決済＋Alipay乗車QR対応",
                        "해외 Visa/MC/Amex/JCB 직접 태그 + 알리페이 승차 QR 지원",
                      ),
                      lang,
                    )
                  : tx(
                      t4(
                        "Use Alipay Transport QR Code (10s setup)",
                        "使用支付宝「出行」乘车码（10 秒开通）",
                        "Alipay「Transport」乗車QRコード利用（10秒で開通）",
                        "알리페이 '교통(Transport)' 승차 QR 이용 (10초 발급)",
                      ),
                      lang,
                    )}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700">
                💰 {tx(city.fare, lang)}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700">
                🕒 {city.hours}
              </span>
            </div>
          </div>

          {/* Map Controls */}
          <div className="flex flex-wrap items-center gap-1.5">
            <div className="inline-flex overflow-hidden rounded-lg border border-slate-200 text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  if (mapLang !== "en") setImgLoading(true);
                  setMapLang("en");
                  setImgError(false);
                }}
                className={`px-2.5 py-1.5 ${mapLang === "en" ? "bg-slate-900 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}
              >
                {tx(t4("English Map", "英文图", "英語路線図", "영문 노선도"), lang)}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (mapLang !== "cn") setImgLoading(true);
                  setMapLang("cn");
                  setImgError(false);
                }}
                className={`px-2.5 py-1.5 ${mapLang === "cn" ? "bg-slate-900 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}
              >
                {tx(t4("Chinese Map", "中文图", "中国語路線図", "중문 노선도"), lang)}
              </button>
            </div>
            {!imgError && (
              <>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
                  className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-50"
                  title={tx(t4("Zoom out", "缩小", "縮小", "축소"), lang)}
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(3, Number((z + 0.5).toFixed(1))))}
                  className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-50"
                  title={tx(t4("Zoom in", "放大", "拡大", "확대"), lang)}
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setFullscreen(true)}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-600"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  {tx(t4("Fullscreen", "全屏看大图", "全画面表示", "전체 화면"), lang)}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Interactive Map Viewport */}
        <div
          className={`relative mt-4 rounded-xl border border-slate-200 bg-slate-50 ${
            zoom > 1 ? "overflow-auto" : "overflow-hidden"
          }`}
          style={zoom > 1 ? { maxHeight: "560px" } : undefined}
        >
          {!imgError ? (
            <div className="relative flex items-center justify-center p-2">
              {imgLoading && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-slate-50/90 py-20 text-xs font-medium text-slate-600">
                  <Loader2 className="h-6 w-6 animate-spin text-red-600" />
                  <span>
                    {tx(
                      t4("Loading HD metro map…", "正在加载高清地铁图…", "高画質路線図を読み込み中…", "고화질 지하철 노선도 불러오는 중…"),
                      lang
                    )}
                  </span>
                </div>
              )}
              <img
                key={`${city.code}-${mapLang}`}
                src={mapUrl}
                alt={`${city.name.en} (${city.name.zh}) Metro Subway Map`}
                onLoad={() => setImgLoading(false)}
                onError={() => {
                  setImgLoading(false);
                  setImgError(true);
                }}
                style={zoom > 1 ? { width: `${zoom * 100}%`, maxWidth: "none" } : undefined}
                className={`rounded-lg transition-opacity duration-200 ${
                  zoom > 1 ? "" : "h-auto max-h-[540px] w-full object-contain"
                } ${imgLoading ? "min-h-[260px] opacity-0" : "opacity-100"}`}
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
              <MapPin className="h-8 w-8 text-slate-400" />
              <div className="mt-2 text-sm font-bold text-slate-900">
                {tx(
                  t4(
                    `Open ${city.name.en} Interactive Live Metro Map`,
                    `打开 ${city.name.zh} 高清互动地铁全图`,
                    `${city.name.ja ?? city.name.en}の高画質インタラクティブ路線図を開く`,
                    `${city.name.ko ?? city.name.en} 고화질 인터랙티브 노선도 열기`,
                  ),
                  lang,
                )}
              </div>
              <p className="mt-1 max-w-md text-xs text-slate-600">
                {tx(
                  t4(
                    "View the latest zoomable bilingual map, live route planner & exact transfer fares on MetroMan.",
                    "点击下方按钮直达 MetroMan 查看该城市最新高清双语线网图、换乘规划与实时票价。",
                    "下のボタンからMetroManを開くと、最新の拡大路線図・乗換案内・正確な運賃を確認できます。",
                    "아래 버튼으로 MetroMan에 접속해 최신 확대 노선도, 환승 경로, 정확한 요금을 확인하세요.",
                  ),
                  lang,
                )}
              </p>
              <a
                href="https://www.metroman.cn/maps"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-red-600"
              >
                {tx(
                  t4(
                    "Open Interactive Map on MetroMan",
                    "前往 MetroMan 查看高清地铁图",
                    "MetroManで高画質路線図を見る",
                    "MetroMan에서 고화질 노선도 보기",
                  ),
                  lang,
                )}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            {tx(
              t4(
                "Tip: Click Zoom (+) or Fullscreen to read station names clearly, or open the live route planner.",
                "提示：点「+」放大或「全屏看大图」清晰查看每个站点，也可以打开在线换乘规划器。",
                "ヒント：「+」で拡大または「全画面表示」にすると駅名までくっきり読めます。",
                "팁: '+' 확대 버튼이나 '전체 화면'을 누르면 역 이름을 선명하게 볼 수 있습니다.",
              ),
              lang,
            )}
          </span>
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-slate-700 hover:text-red-600"
          >
            {tx(t4("Open Original HD Image", "新窗口打开原图", "原寸高画質画像を開く", "원본 고화질 이미지 열기"), lang)}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Key Tourist Lines Cheat Sheet (for Top 15 cities) */}
        {city.touristLines && city.touristLines.length > 0 && (
          <div className="mt-4 rounded-xl border border-slate-200 border-l-4 border-l-slate-900 bg-slate-50/70 p-4">
            <div className="text-xs font-bold uppercase tracking-wide text-slate-900">
              ⭐{" "}
              {tx(
                t4(
                  `Must-Know Tourist Lines in ${city.name.en}`,
                  `${city.name.zh} 游客必坐核心地铁线路`,
                  `${city.name.ja ?? city.name.en}観光で押さえるべき主要路線`,
                  `${city.name.ko ?? city.name.en} 여행자 필수 핵심 지하철 노선`,
                ),
                lang,
              )}
            </div>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700">
              {city.touristLines.map((line, i) => (
                <li key={i}>• {tx(line, lang)}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Bonus Tip: How to pull up the full subway map in 2 seconds inside AMap */}
      <div className="rounded-xl border border-slate-200 border-l-4 border-l-sky-500 bg-white p-4 text-xs leading-relaxed text-slate-700">
        <strong className="text-slate-900">
          💡{" "}
          {tx(
            t4(
              "Pro Tip: How to open the live full-city subway map inside AMap (高德地图) in 2 seconds",
              "实用彩蛋：如何在高德地图（AMap）里 2 秒调出全城地铁图？",
              "旅の裏ワザ：高徳地図（AMap）で市内全域の地下鉄路線図を2秒で開く方法",
              "꿀팁: 고덕지도(AMap)에서 도시 전체 지하철 노선도를 2초 만에 여는 법",
            ),
            lang,
          )}
        </strong>
        <p className="mt-1">
          {tx(
            t4(
              'Even locals often miss this! Open AMap Global → tap the search bar → simply type “Subway” (or “地铁图”) and tap the “Subway Map” shortcut card at the top. You can tap any two stations directly on the map to get live transfer times and fares.',
              '连很多中国人都不知道这个隐藏入口！打开高德地图（AMap）→ 点顶部搜索框 → 直接输入“地铁图”（英文版搜“Subway”）→ 点顶部弹出的「地铁图」卡片即可调出全城交互式地铁图，点任意两站直接算时间和票价。',
              '現地の人でも意外と知らない便利機能！AMapを開いて検索バーに「Subway」（中国語版なら「地铁图」）と入力し、上部に表示される「Subway Map」カードをタップするだけ。路線図上で出発駅と到着駅をタップすれば、所要時間と運賃がすぐ分かります。',
              '현지인들도 잘 모르는 숨은 기능! 고덕지도(AMap) 검색창에 "Subway"(중문 버전은 "地铁图")를 입력하고 상단에 뜨는 "Subway Map" 카드를 누르세요. 노선도에서 두 역을 터치하면 실시간 환승 시간과 요금이 바로 계산됩니다.',
            ),
            lang,
          )}
        </p>
      </div>

      {/* Fullscreen Lightbox */}
      {fullscreen && !imgError && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 p-4"
          onClick={() => setFullscreen(false)}
        >
          <div className="mb-3 flex items-center justify-between text-white" onClick={(e) => e.stopPropagation()}>
            <span className="text-sm font-bold">
              {cityDisplayTitle} ({mapLang === "en" ? tx(t4("English", "英文", "英語", "영문"), lang) : tx(t4("Chinese", "中文", "中国語", "중문"), lang)})
            </span>
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              className="rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
              aria-label={tx(t4("Close", "关闭", "閉じる", "닫기"), lang)}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 overflow-auto rounded-xl bg-white p-2" onClick={(e) => e.stopPropagation()}>
            <img
              src={mapUrl}
              alt={`${city.name.en} Metro Map Fullscreen`}
              className="mx-auto min-w-[900px] w-full"
            />
          </div>
        </div>
      )}
    </div>
  );
}
