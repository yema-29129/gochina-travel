"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Bell, CalendarPlus, Clock, ShieldAlert, Star } from "lucide-react";
import { Lang, L, t4, tx } from "@/lib/i18n";
import { AffiliateBox } from "@/components/AffiliateBox";

interface Attraction {
  id: string;
  name: L;
  advanceDays: number;
  bjtHour: number;
  bjtMinute: number;
  releaseNote: L;
  /** 0 = Sun, 1 = Mon, 2 = Tue, ...; null = no regular closed day */
  closedWeekday: number | null;
  closedNote: L;
  difficulty: number; // 1..5
  tip: L;
}

const ATTRACTIONS: Attraction[] = [
  {
    id: "forbidden_city",
    name: t4(
      "Forbidden City (Beijing)",
      "北京故宫博物院",
      "故宮博物院（紫禁城・北京）",
      "자금성 / 고궁박물원 (베이징)",
    ),
    advanceDays: 7,
    bjtHour: 20,
    bjtMinute: 0,
    releaseNote: t4(
      "20:00 Beijing Time, 7 days ahead",
      "提前 7 天北京时间 20:00",
      "7日前の北京時間 20:00 発売",
      "방문 7일 전 베이징 시간 20:00 오픈",
    ),
    closedWeekday: 1,
    closedNote: t4(
      "Closed Mondays (except public holidays)",
      "周一闭馆（法定假日除外）",
      "月曜休館（中国の祝日を除く）",
      "매주 월요일 휴관 (법정 공휴일 제외)",
    ),
    difficulty: 5,
    tip: t4(
      "Extremely hard! Book with passport on the official multilingual website, or book an English guided tour with guaranteed tickets.",
      "极难！在官方多语种网站用护照抢票，或提前预订含保底门票的英文导览团。",
      "争奪戦レベル！公式サイトでパスポート予約するか、入場券確約のガイド付きツアーを事前予約するのが安心です。",
      "티켓팅 난이도 최상! 공식 다국어 사이트에서 여권으로 예매하거나 입장권이 보장된 가이드 투어를 미리 예약하세요.",
    ),
  },
  {
    id: "nat_museum",
    name: t4(
      "National Museum of China (Beijing)",
      "中国国家博物馆",
      "中国国家博物館（北京）",
      "중국국가박물관 (베이징)",
    ),
    advanceDays: 7,
    bjtHour: 17,
    bjtMinute: 0,
    releaseNote: t4(
      "17:00 Beijing Time, 7 days ahead",
      "提前 7 天北京时间 17:00",
      "7日前の北京時間 17:00 発売",
      "방문 7일 전 베이징 시간 17:00 오픈",
    ),
    closedWeekday: 1,
    closedNote: t4(
      "Closed Mondays (except public holidays)",
      "周一闭馆（法定假日除外）",
      "月曜休館（中国の祝日を除く）",
      "매주 월요일 휴관 (법정 공휴일 제외)",
    ),
    difficulty: 5,
    tip: t4(
      "Extremely hard! Sells out within seconds of release.",
      "极难！准点秒空。",
      "超激戦！受付開始と同時に数秒で完売します。",
      "난이도 최상! 오픈과 동시에 수 초 만에 매진됩니다.",
    ),
  },
  {
    id: "tiananmen_sq",
    name: t4(
      "Tiananmen Square / Flag Raising",
      "天安门广场 / 升旗仪式",
      "天安門広場・国旗掲揚式",
      "천안문 광장 / 국기 게양식",
    ),
    advanceDays: 7,
    bjtHour: 0,
    bjtMinute: 0,
    releaseNote: t4(
      "00:00 / rolling, up to 7 days ahead",
      "提前 7 天 00:00 / 全天滚动放号",
      "7日前の 00:00〜／随時受付",
      "방문 7일 전 00:00 / 수시 오픈",
    ),
    closedWeekday: null,
    closedNote: t4("Open daily", "无常规闭馆日", "年中無休", "연중무휴"),
    difficulty: 3,
    tip: t4(
      "Must be reserved at least 1 day in advance — no same-day walk-in entry.",
      "必须至少提前 1 天预约，不接受现场临时进场。",
      "必ず前日までに事前予約が必要です。当日の飛び込み入場はできません。",
      "최소 방문 하루 전까지 예약해야 하며, 당일 현장 입장은 불가합니다.",
    ),
  },
  {
    id: "chair_mao",
    name: t4(
      "Chairman Mao Memorial Hall",
      "毛主席纪念堂",
      "毛主席紀念堂（北京）",
      "마오주석기념당 (베이징)",
    ),
    advanceDays: 6,
    bjtHour: 12,
    bjtMinute: 30,
    releaseNote: t4(
      "12:30 Beijing Time, 6 days ahead",
      "提前 6 天北京时间 12:30",
      "6日前の北京時間 12:30 発売",
      "방문 6일 전 베이징 시간 12:30 오픈",
    ),
    closedWeekday: 1,
    closedNote: t4(
      "Closed Mondays (open mornings only)",
      "周一闭馆（仅上午开放）",
      "月曜休館（午前中のみ開館）",
      "매주 월요일 휴관 (오전만 개방)",
    ),
    difficulty: 4,
    tip: t4(
      "No bags, cameras, or water bottles allowed inside — store them on the east side of the square first.",
      "严禁携带任何背包、相机、水杯入内（须先去广场东侧存包）。",
      "バッグ・カメラ・水筒などは一切持ち込み禁止。事前に広場東側の手荷物預かり所に預けてから向かってください。",
      "가방, 카메라, 물병 반입이 엄격히 금지됩니다. 입장 전 광장 동쪽 물품보관소에 먼저 맡기세요.",
    ),
  },
  {
    id: "shaanxi_hist",
    name: t4(
      "Shaanxi History Museum (Main Hall, Xi'an)",
      "陕西历史博物馆（本馆）",
      "陝西歴史博物館・本館（西安）",
      "산시역사박물관 본관 (시안)",
    ),
    advanceDays: 5,
    bjtHour: 17,
    bjtMinute: 0,
    releaseNote: t4(
      "17:00 Beijing Time, 5 days ahead",
      "提前 5 天北京时间 17:00",
      "5日前の北京時間 17:00 発売",
      "방문 5일 전 베이징 시간 17:00 오픈",
    ),
    closedWeekday: 1,
    closedNote: t4(
      "Closed Mondays (except public holidays)",
      "周一闭馆（法定假日除外）",
      "月曜休館（中国の祝日を除く）",
      "매주 월요일 휴관 (법정 공휴일 제외)",
    ),
    difficulty: 5,
    tip: t4(
      "Notoriously hard to book! Strongly consider the Qin–Han Branch instead (closed Tuesdays).",
      "地狱级难抢！强烈建议改约秦汉馆（秦汉馆为周二闭馆）。",
      "中国屈指の予約難関！取れない場合は「秦漢館」（火曜休館）への変更を強くおすすめします。",
      "예약이 극악으로 어렵기로 유명합니다! 대안으로 '진한관(화요일 휴관)' 방문을 적극 추천합니다.",
    ),
  },
  {
    id: "terracotta",
    name: t4(
      "Terracotta Army (Xi'an)",
      "秦始皇兵马俑",
      "秦始皇帝陵博物院・兵馬俑（西安）",
      "진시황 병마용갱 (시안)",
    ),
    advanceDays: 7,
    bjtHour: 0,
    bjtMinute: 0,
    releaseNote: t4(
      "All day (lock tickets 3+ days ahead in peak season)",
      "提前 7 天全天有票（旺季建议至少提前 3 天锁票）",
      "7日前から終日予約可（繁忙期は3日前までの確保推奨）",
      "방문 7일 전부터 상시 예매 (성수기엔 최소 3일 전 확보 권장)",
    ),
    closedWeekday: null,
    closedNote: t4("Open daily", "无常规闭馆日", "年中無休", "연중무휴"),
    difficulty: 2,
    tip: t4(
      "Ticket includes Lishan Garden; enter with your physical passport.",
      "门票含丽山园，持护照原件实名入场。",
      "チケットには麗山園も含まれます。入場時は必ずパスポート原本を持参してください。",
      "입장권에 여산원(리산위안)이 포함되어 있으며, 실물 여권으로 입장합니다.",
    ),
  },
  {
    id: "panda_base",
    name: t4(
      "Chengdu Giant Panda Base",
      "成都大熊猫繁育研究基地",
      "成都ジャイアントパンダ繁育研究基地",
      "청두 자이언트 판다 기지",
    ),
    advanceDays: 7,
    bjtHour: 0,
    bjtMinute: 0,
    releaseNote: t4(
      "All day, 7 days ahead (book the 07:30 morning slot)",
      "提前 7 天全天放票（抢 07:30 早场）",
      "7日前から終日予約可（07:30の早朝枠がおすすめ）",
      "방문 7일 전부터 상시 오픈 (07:30 오전 첫 타임 추천)",
    ),
    closedWeekday: null,
    closedNote: t4("Open daily", "无常规闭馆日", "年中無休", "연중무휴"),
    difficulty: 3,
    tip: t4(
      "Always choose a morning slot — pandas mostly sleep in the afternoon.",
      "务必选上午场，下午大熊猫大多在睡觉。",
      "必ず午前の枠を選びましょう。午後になるとパンダはほとんど寝てしまいます。",
      "반드시 오전 타임을 선택하세요. 오후에는 판다들이 대부분 잠들어 있습니다.",
    ),
  },
  {
    id: "suzhou_mus",
    name: t4(
      "Suzhou Museum (Main Hall)",
      "苏州博物馆（本馆）",
      "蘇州博物館・本館（蘇州）",
      "쑤저우 박물관 본관 (쑤저우)",
    ),
    advanceDays: 7,
    bjtHour: 8,
    bjtMinute: 0,
    releaseNote: t4(
      "08:00 Beijing Time, 7 days ahead",
      "提前 7 天北京时间 08:00",
      "7日前の北京時間 08:00 発売",
      "방문 7일 전 베이징 시간 08:00 오픈",
    ),
    closedWeekday: 1,
    closedNote: t4(
      "Closed Mondays (except public holidays)",
      "周一闭馆（法定假日除外）",
      "月曜休館（中国の祝日を除く）",
      "매주 월요일 휴관 (법정 공휴일 제외)",
    ),
    difficulty: 5,
    tip: t4(
      "Extremely hard! Backup option: Suzhou Museum West.",
      "极难！备选：苏州博物馆西馆。",
      "超激戦！取れない場合は「蘇州博物館西館」がおすすめです。",
      "예약 매우 어려움! 대안으로 '쑤저우 박물관 서관'을 추천합니다.",
    ),
  },
  {
    id: "humble_garden",
    name: t4(
      "Humble Administrator's Garden (Suzhou)",
      "苏州拙政园",
      "拙政園（蘇州）",
      "졸정원 (쑤저우)",
    ),
    advanceDays: 7,
    bjtHour: 0,
    bjtMinute: 0,
    releaseNote: t4(
      "00:00 / timed slots, 7 days ahead",
      "提前 7 天 00:00 / 全天分时段",
      "7日前の 00:00〜／時間帯指定枠",
      "방문 7일 전 00:00 / 시간대별 예매",
    ),
    closedWeekday: null,
    closedNote: t4("Open daily", "无常规闭馆日", "年中無休", "연중무휴"),
    difficulty: 3,
    tip: t4(
      "Pick the earliest 07:30 entry slot for the smallest crowds.",
      "选最早 07:30 第一波入园人最少。",
      "朝一番の 07:30 入場枠を選ぶと混雑を避けて静かに散策できます。",
      "가장 이른 07:30 첫 입장 타임을 고르면 인파가 가장 적어 쾌적합니다.",
    ),
  },
  {
    id: "shanghai_mus_e",
    name: t4(
      "Shanghai Museum East (Pudong)",
      "上海博物馆东馆（浦东）",
      "上海博物館・東館（浦東）",
      "상하이 박물관 동관 (푸둥)",
    ),
    advanceDays: 7,
    bjtHour: 12,
    bjtMinute: 0,
    releaseNote: t4(
      "Walk-in with passport (special exhibitions: 12:00, 7 days ahead)",
      "常规免预约持护照现场入（特展提前 7 天 12:00）",
      "常設展はパスポート提示で予約不要（特別展は7日前12:00発売）",
      "상설전은 여권 지참 시 현장 입장 (특별전은 7일 전 12:00 오픈)",
    ),
    closedWeekday: 2,
    closedNote: t4(
      "Closed TUESDAYS (People's Square Hall is closed Mondays!)",
      "周二闭馆（注意：人民广场馆是周一闭馆！）",
      "火曜休館（人民広場館は月曜休館なので注意！）",
      "매주 화요일 휴관 (인민광장 본관은 월요일 휴관!)",
    ),
    difficulty: 1,
    tip: t4(
      "Watch out: Pudong East Hall is closed on Tuesdays, while the People's Square Hall is closed on Mondays.",
      "注意区分：浦东东馆是周二闭馆，人民广场馆是周一闭馆！",
      "休館日に注意：浦東の東館は火曜休館、人民広場館は月曜休館です。",
      "휴관일 주의: 푸둥 동관은 화요일 휴관, 인민광장 본관은 월요일 휴관입니다.",
    ),
  },
  {
    id: "zhangjiajie_tianmen",
    name: t4(
      "Zhangjiajie National Forest Park & Tianmen Mountain",
      "张家界国家森林公园 / 天门山索道",
      "張家界国家森林公園・天門山ロープウェイ",
      "장가계 국가삼림공원 · 천문산 케이블카",
    ),
    advanceDays: 7,
    bjtHour: 0,
    bjtMinute: 0,
    releaseNote: t4(
      "Timed cableway slots open 3–7 days ahead (sell out 3 days early in peak season)",
      "提前 3–7 天分时段放票（旺季 A/B 线索道提前 3 天售罄）",
      "3〜7日前に時間帯指定券発売（繁忙期は3日前に完売）",
      "방문 3~7일 전 시간대별 예매 오픈 (성수기엔 3일 전 A/B 코스 매진)",
    ),
    closedWeekday: null,
    closedNote: t4("Open daily", "全年开放", "年中無休", "연중무휴"),
    difficulty: 4,
    tip: t4(
      "Book Line A (big cableway up) or Line B on Trip.com with your foreign passport 3–7 days ahead.",
      "建议提前 3–7 天在 Trip.com 用护照锁定天门山 A/B 线时段票与武陵源 4 日票。",
      "A線（大ロープウェイ上り）またはB線枠を3〜7日前にTrip.comでパスポート予約すると確実です。",
      "천문산 A코스(대케이블카 상행) 또는 B코스 시간대를 3~7일 전 트립닷컴에서 한국 여권으로 미리 예매하세요.",
    ),
  },
  {
    id: "shanghai_disney",
    name: t4(
      "Shanghai Disneyland",
      "上海迪士尼乐园",
      "上海ディズニーランド",
      "상하이 디즈니랜드",
    ),
    advanceDays: 30,
    bjtHour: 0,
    bjtMinute: 0,
    releaseNote: t4(
      "Tickets open up to 30 days ahead (Early Bird discounts 10+ days ahead)",
      "提前 30 天开售（提前 10 天以上享早鸟优惠）",
      "30日前から販売開始（10日以上前の早割あり）",
      "방문 30일 전부터 예매 오픈 (10일 전 얼리버드 할인)",
    ),
    closedWeekday: null,
    closedNote: t4("Open daily", "全年开放", "年中無休", "연중무휴"),
    difficulty: 3,
    tip: t4(
      "Link your passport ticket inside the Shanghai Disney Resort app before arrival to buy Disney Premier Access.",
      "购票后提前绑定上海迪士尼官方 App，入园刷护照原件，可实时看排队时间。",
      "購入後すぐ公式アプリに紐付け、当日はパスポート原本で入園してください。",
      "예매 후 상하이 디즈니 공식 앱에 여권 티켓을 미리 등록하면 입장 후 실시간 대기 시간 확인과 DPA 구매가 편합니다.",
    ),
  },
  {
    id: "tsingtao_beer",
    name: t4(
      "Tsingtao Beer Museum (Qingdao)",
      "青岛啤酒博物馆",
      "青島ビール博物館（青島）",
      "칭다오 맥주박물관 (칭다오)",
    ),
    advanceDays: 7,
    bjtHour: 0,
    bjtMinute: 0,
    releaseNote: t4(
      "Tickets open 7 days ahead (weekends & holidays busy)",
      "提前 7 天开售（周末与节假日建议提前锁定）",
      "7日前から予約可能（週末・連休は事前購入推奨）",
      "방문 7일 전부터 예매 가능 (주말·연휴 사전 예매 권장)",
    ),
    closedWeekday: null,
    closedNote: t4("Open daily", "全年开放", "年中無休", "연중무휴"),
    difficulty: 2,
    tip: t4(
      "Book the tasting ticket (includes freshly brewed unfiltered raw beer + honey peanuts).",
      "推荐买含品鉴体验的门票（含原浆鲜啤 + 经典啤酒豆），刷护照或二维码入馆。",
      "生ビール試飲＋ピーナッツ付きチケットがおすすめ。Trip.comで簡単予約できます。",
      "원장 생맥주 시음권 포함 티켓을 트립닷컴에서 미리 예매하면 현장 대기 없이 QR로 바로 입장합니다.",
    ),
  },
];

const TZ_FRIENDLY_KO: Record<string, string> = {
  "Asia/Seoul": "한국 서울 (KST, UTC+9)",
  "Asia/Tokyo": "일본 도쿄 (JST, UTC+9)",
  "Asia/Shanghai": "중국 베이징·상하이 (CST, UTC+8)",
  "Asia/Hong_Kong": "홍콩 (HKT, UTC+8)",
  "Asia/Taipei": "대만 타이베이 (CST, UTC+8)",
  "Asia/Singapore": "싱가포르 (SGT, UTC+8)",
  "Asia/Bangkok": "태국 방콕 (ICT, UTC+7)",
  "Asia/Jakarta": "인도네시아 자카르타 (WIB, UTC+7)",
  "Asia/Dubai": "UAE 두바이 (GST, UTC+4)",
  "America/New_York": "미국 뉴욕 (EST/EDT)",
  "America/Chicago": "미국 시카고 (CST/CDT)",
  "America/Denver": "미국 덴버 (MST/MDT)",
  "America/Los_Angeles": "미국 LA (PST/PDT)",
  "America/Toronto": "캐나다 토론토 (EST/EDT)",
  "America/Vancouver": "캐나다 밴쿠버 (PST/PDT)",
  "America/Mexico_City": "멕시코 멕시코시티 (CST, UTC-6)",
  "America/Sao_Paulo": "브라질 상파울루 (BRT, UTC-3)",
  "Europe/London": "영국 런던 (GMT/BST)",
  "Europe/Paris": "프랑스 파리 (CET/CEST)",
  "Europe/Berlin": "독일 베를린 (CET/CEST)",
  "Europe/Madrid": "스페인 마드리드 (CET, UTC+1)",
  "Europe/Rome": "이탈리아 로마 (CET, UTC+1)",
  "Europe/Amsterdam": "네덜란드 암스테르담 (CET, UTC+1)",
  "Europe/Zurich": "스위스 취리히 (CET, UTC+1)",
  "Europe/Stockholm": "스웨덴 스톡홀름 (CET, UTC+1)",
  "Europe/Moscow": "러시아 모스크바 (MSK, UTC+3)",
  "Australia/Sydney": "호주 시드니 (AEST/AEDT)",
  "Pacific/Auckland": "뉴질랜드 오클랜드 (NZDT, UTC+13)",
};

const TZ_FRIENDLY_JA: Record<string, string> = {
  "Asia/Tokyo": "日本 東京 (JST, UTC+9)",
  "Asia/Seoul": "韓国 ソウル (KST, UTC+9)",
  "Asia/Shanghai": "中国 北京・上海 (CST, UTC+8)",
  "Asia/Hong_Kong": "香港 (HKT, UTC+8)",
  "Asia/Taipei": "台湾 台北 (CST, UTC+8)",
  "Asia/Singapore": "シンガポール (SGT, UTC+8)",
  "America/New_York": "米国 ニューヨーク (EST/EDT)",
  "America/Los_Angeles": "米国 ロサンゼルス (PST/PDT)",
  "Europe/London": "英国 ロンドン (GMT/BST)",
  "Australia/Sydney": "豪州 シドニー (AEST/AEDT)",
};

function formatTzLabel(tz: string, lang: Lang): string {
  if (lang === "ko" && TZ_FRIENDLY_KO[tz]) return TZ_FRIENDLY_KO[tz];
  if (lang === "ja" && TZ_FRIENDLY_JA[tz]) return TZ_FRIENDLY_JA[tz];
  return tz;
}

function renderTimeWithNoWrapTz(str: string) {
  // Split nicely between Korean/Japanese weekday+date and time (오전/오후/午前/午後) while keeping timezone atomic
  const koSplit = str.match(/^(.*요일)\s+((?:오전|오후)\s*\d{1,2}:\d{2})\s+((?:GMT[+-]\d+(?::\d+)?|UTC[+-]\d+(?::\d+)?|[A-Z]{2,5}))$/);
  if (koSplit) {
    return (
      <>
        <span className="inline-block">{koSplit[1]}</span>{" "}
        <span className="inline-block whitespace-nowrap">
          {koSplit[2]} {koSplit[3]}
        </span>
      </>
    );
  }
  const m = str.match(/^(.*?)(\s+(?:GMT[+-]\d+(?::\d+)?|UTC[+-]\d+(?::\d+)?|[A-Z]{2,5}))$/);
  if (!m) return str;
  return (
    <>
      {m[1]}{" "}
      <span className="whitespace-nowrap">{m[2].trim()}</span>
    </>
  );
}

const PRESET_TIMEZONES = [
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Toronto",
  "America/Vancouver",
  "America/Mexico_City",
  "America/Sao_Paulo",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Europe/Madrid",
  "Europe/Rome",
  "Europe/Amsterdam",
  "Europe/Zurich",
  "Europe/Stockholm",
  "Europe/Moscow",
  "Asia/Dubai",
  "Asia/Bangkok",
  "Asia/Jakarta",
  "Asia/Singapore",
  "Asia/Hong_Kong",
  "Asia/Taipei",
  "Asia/Shanghai",
  "Asia/Seoul",
  "Asia/Tokyo",
  "Australia/Sydney",
  "Pacific/Auckland",
];

const INTL_LOCALE: Record<Lang, string> = {
  en: "en-US",
  zh: "zh-CN",
  ja: "ja-JP",
  ko: "ko-KR",
};

function formatInTz(date: Date, timeZone: string, lang: Lang): string {
  try {
    return new Intl.DateTimeFormat(INTL_LOCALE[lang], {
      timeZone,
      weekday: "long",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZoneName: "short",
    }).format(date);
  } catch {
    return date.toISOString();
  }
}

function toIcsUtc(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    date.getUTCFullYear() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    "T" +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    "Z"
  );
}

const WEEKDAY_NAMES: L[] = [
  t4("Sunday", "星期日", "日曜日", "일요일"),
  t4("Monday", "星期一", "月曜日", "월요일"),
  t4("Tuesday", "星期二", "火曜日", "화요일"),
  t4("Wednesday", "星期三", "水曜日", "수요일"),
  t4("Thursday", "星期四", "木曜日", "목요일"),
  t4("Friday", "星期五", "金曜日", "금요일"),
  t4("Saturday", "星期六", "土曜日", "토요일"),
];

function defaultFutureVisitDate(daysAhead = 14): string {
  const dt = new Date(Date.now() + daysAhead * 86_400_000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
}

export default function TicketAlarm({ lang }: { lang: Lang }) {
  const defaultTz =
    lang === "ko" ? "Asia/Seoul" : lang === "ja" ? "Asia/Tokyo" : lang === "zh" ? "Asia/Shanghai" : "America/New_York";
  const [attractionId, setAttractionId] = useState<string>(lang === "ko" ? "zhangjiajie_tianmen" : "forbidden_city");
  const [visitDate, setVisitDate] = useState<string>("");
  const [userTz, setUserTz] = useState<string>(defaultTz);
  const [detectedTz, setDetectedTz] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState<number>(0);

  useEffect(() => {
    setVisitDate((prev) => prev || defaultFutureVisitDate(14));
    setNowMs(Date.now());
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz) {
        setDetectedTz(tz);
        setUserTz(tz);
      }
    } catch {
      // Fallback stays locale defaultTz
    }
  }, []);

  const tzOptions = useMemo(() => {
    const base = [defaultTz, ...PRESET_TIMEZONES.filter((z) => z !== defaultTz)];
    if (detectedTz && !base.includes(detectedTz)) {
      return [detectedTz, ...base];
    }
    return base;
  }, [detectedTz, defaultTz]);

  const attraction = ATTRACTIONS.find((a) => a.id === attractionId) ?? ATTRACTIONS[0];

  const calc = useMemo(() => {
    const parts = visitDate.split("-").map(Number);
    if (parts.length !== 3 || parts.some((n) => !n)) return null;
    const [y, m, d] = parts;

    // Visit weekday in Beijing calendar (UTC noon avoids any date-line shift)
    const visitNoonUtc = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
    const weekday = visitNoonUtc.getUTCDay();

    const isClosedDay = attraction.closedWeekday !== null && weekday === attraction.closedWeekday;
    const isGoldenWeek = (m === 10 && d >= 1 && d <= 7) || (m === 5 && d >= 1 && d <= 5);

    // Exact release moment: (visitDate - advanceDays) at bjtHour:bjtMinute in UTC+8
    // UTC timestamp = Date.UTC(y, m-1, d - advanceDays, bjtHour - 8, bjtMinute, 0)
    const releaseUtc = new Date(Date.UTC(y, m - 1, d - attraction.advanceDays, attraction.bjtHour - 8, attraction.bjtMinute, 0));
    const alarmUtc = new Date(releaseUtc.getTime() - 5 * 60 * 1000);

    return {
      weekday,
      isClosedDay,
      isGoldenWeek,
      releaseUtc,
      alarmUtc,
      releaseBjtStr: formatInTz(releaseUtc, "Asia/Shanghai", lang),
      releaseLocalStr: formatInTz(releaseUtc, userTz, lang),
      alarmLocalStr: formatInTz(alarmUtc, userTz, lang),
    };
  }, [visitDate, attraction, userTz, lang]);

  const downloadIcs = () => {
    if (!calc) return;
    const endUtc = new Date(calc.releaseUtc.getTime() + 15 * 60 * 1000);
    const title = tx(
      t4(
        `Ticket Release Alarm: ${attraction.name.en} (Visit ${visitDate})`,
        `抢票提醒：${attraction.name.zh}（游览日 ${visitDate}）`,
        `チケット発売アラーム：${attraction.name.ja ?? attraction.name.en}（訪問日 ${visitDate}）`,
        `티켓팅 알림: ${attraction.name.ko ?? attraction.name.en} (방문일 ${visitDate})`,
      ),
      lang,
    );
    const desc = tx(
      t4(
        `Log in 5 minutes early and pre-fill passport numbers! Beijing release: ${calc.releaseBjtStr}. Backup guided tours with tickets: https://www.trip.com/things-to-do/`,
        `提前 5 分钟登录并填好同行人护照号！北京时间放票：${calc.releaseBjtStr}。保底含票导览团：https://www.trip.com/things-to-do/`,
        `5分前にログインして同行者のパスポート番号を事前入力しておきましょう！北京時間の発売時刻：${calc.releaseBjtStr}。チケット確約ツアー：https://www.trip.com/things-to-do/`,
        `5분 전에 미리 로그인해 동행인 여권번호를 입력해 두세요! 베이징 시간 오픈: ${calc.releaseBjtStr}. 입장권 보장 가이드 투어: https://www.trip.com/things-to-do/`,
      ),
      lang,
    );

    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//GoChina//TicketAlarm//EN",
      "BEGIN:VEVENT",
      `UID:${attraction.id}-${visitDate}@gochina.tools`,
      `DTSTAMP:${toIcsUtc(new Date())}`,
      `DTSTART:${toIcsUtc(calc.alarmUtc)}`,
      `DTEND:${toIcsUtc(endUtc)}`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${desc}`,
      "BEGIN:VALARM",
      "TRIGGER:-PT0M",
      "ACTION:DISPLAY",
      `DESCRIPTION:${title}`,
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gochina-${attraction.id}-${visitDate}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Inputs */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="text-lg font-bold text-slate-900">
          {tx(
            t4(
              "Choose Attraction, Visit Date & Your Timezone",
              "选择景点、游览日期与您当前所在时区",
              "観光スポット・訪問日・お住まいのタイムゾーンを選択",
              "관광지, 방문 날짜 및 현재 시간대 선택",
            ),
            lang,
          )}
        </h2>

        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.3fr]">
          <div className="min-w-0 md:col-span-2 lg:col-span-1">
            <label className="block text-sm font-semibold text-slate-800">
              {tx(
                t4(
                  `Attraction (${ATTRACTIONS.length} Top Sights)`,
                  `热门景点（${ATTRACTIONS.length} 大必抢景点）`,
                  `人気スポット（予約必須トップ${ATTRACTIONS.length}）`,
                  `인기 관광지 (예약 필수 TOP ${ATTRACTIONS.length})`,
                ),
                lang,
              )}
            </label>
            <select
              value={attractionId}
              onChange={(e) => setAttractionId(e.target.value)}
              className="mt-1.5 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
            >
              {ATTRACTIONS.map((a) => (
                <option key={a.id} value={a.id}>
                  {tx(a.name, lang)}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs font-medium text-slate-600 break-keep">
              {tx(t4("Selected:", "当前选中：", "選択中：", "선택한 관광지:"), lang)}{" "}
              <span className="font-semibold text-slate-900">{tx(attraction.name, lang)}</span>
            </p>
          </div>

          <div className="min-w-0">
            <label className="block text-sm font-semibold text-slate-800">
              {tx(
                t4(
                  "Planned Visit Date (China Date)",
                  "计划游览日期（中国日期）",
                  "訪問予定日（中国現地日付）",
                  "방문 예정일 (중국 현지 날짜)",
                ),
                lang,
              )}
            </label>
            <input
              type="date"
              value={visitDate}
              onChange={(e) => setVisitDate(e.target.value)}
              className="mt-1.5 w-full max-w-full min-w-0 rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
            />
          </div>

          <div className="min-w-0">
            <label className="block text-sm font-semibold text-slate-800">
              {tx(
                t4(
                  "Your Local Timezone",
                  "您当前所在时区",
                  "現在のタイムゾーン",
                  "현재 계신 시간대",
                ),
                lang,
              )}
            </label>
            <select
              value={userTz}
              onChange={(e) => setUserTz(e.target.value)}
              className="mt-1.5 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
            >
              {tzOptions.map((tz) => (
                <option key={tz} value={tz}>
                  {formatTzLabel(tz, lang)}{" "}
                  {tz === detectedTz ? tx(t4("(Auto-detected)", "（自动识别）", "（自動検出）", "(자동 감지)"), lang) : ""}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Attraction quick meta */}
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg bg-slate-50 p-3 text-xs text-slate-700">
          <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {tx(t4("Booking Difficulty:", "抢票难度：", "予約難易度：", "예약 난이도:"), lang)} {"★".repeat(attraction.difficulty)}
            {"☆".repeat(5 - attraction.difficulty)}
          </span>
          <span>·</span>
          <span>{tx(attraction.releaseNote, lang)}</span>
          <span>·</span>
          <span>{tx(attraction.closedNote, lang)}</span>
        </div>
      </div>

      {/* Closed Weekday Red Alert */}
      {calc?.isClosedDay && (
        <div className="rounded-xl border border-red-300 bg-red-50 p-5 text-red-950">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-red-600" />
            <div className="text-sm">
              <div className="text-base font-bold text-red-800">
                {tx(
                  t4(
                    `🚨 Closed Day Alert: ${visitDate} is a ${WEEKDAY_NAMES[calc.weekday].en}!`,
                    `🚨 闭馆拦截警报：${visitDate} 是${WEEKDAY_NAMES[calc.weekday].zh}！`,
                    `🚨 休館日アラート：${visitDate} は${WEEKDAY_NAMES[calc.weekday].ja ?? WEEKDAY_NAMES[calc.weekday].en}です！`,
                    `🚨 휴관일 주의: ${visitDate}은(는) ${WEEKDAY_NAMES[calc.weekday].ko ?? WEEKDAY_NAMES[calc.weekday].en}입니다!`,
                  ),
                  lang,
                )}
              </div>
              <p className="mt-1">
                {tx(
                  t4(
                    `${attraction.name.en} is closed on ${WEEKDAY_NAMES[calc.weekday].en}s (except certain public holidays). Please pick another day of the week!`,
                    `${attraction.name.zh}${WEEKDAY_NAMES[calc.weekday].zh}全天闭馆（部分法定节假日除外）。请将游览日期改选为其他日期！`,
                    `${attraction.name.ja ?? attraction.name.en}は毎週${WEEKDAY_NAMES[calc.weekday].ja ?? WEEKDAY_NAMES[calc.weekday].en}が休館日です（中国の祝日を除く）。別の日程をお選びください。`,
                    `${attraction.name.ko ?? attraction.name.en}은(는) 매주 ${WEEKDAY_NAMES[calc.weekday].ko ?? WEEKDAY_NAMES[calc.weekday].en} 휴관입니다(일부 법정 공휴일 제외). 다른 날짜를 선택해 주세요!`,
                  ),
                  lang,
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Golden Week Orange Warning */}
      {calc?.isGoldenWeek && (
        <div className="rounded-xl border border-orange-300 bg-orange-50 p-5 text-orange-950">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-orange-600" />
            <div className="text-sm">
              <div className="text-base font-bold text-orange-900">
                {tx(
                  t4(
                    "⚠️ China Golden Week Warning (Oct 1–7 / May 1–5)",
                    "⚠️ 中国黄金周长假高亮预警（10 月 1–7 日 / 5 月 1–5 日）",
                    "⚠️ 中国大型連休（国慶節・労働節）アラート（10/1〜7・5/1〜5）",
                    "⚠️ 중국 황금연휴 주의보 (국경절 10/1~7 · 노동절 5/1~5)",
                  ),
                  lang,
                )}
              </div>
              <p className="mt-1">
                {tx(
                  t4(
                    "Your selected date falls inside China's Golden Week national holiday. DIY ticket success rate is under 5% — strongly consider booking a guided tour with guaranteed tickets in advance.",
                    "您选中的日期正处于中国黄金周长假，散客自抢成功率低于 5%，强烈建议提前预订含保底门票的导览团！",
                    "選択された日程は中国の大型連休にあたります。個人でのチケット確保成功率は5%未満のため、入場券確約のガイド付きツアーの事前予約を強くおすすめします。",
                    "선택하신 날짜는 중국 대형 연휴 기간입니다. 개인 티켓팅 성공률이 5% 미만이므로, 입장권이 보장된 가이드 투어를 미리 예약하는 것을 강력히 추천합니다.",
                  ),
                  lang,
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Calculated Release & Local Alarm */}
      {calc && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <Clock className="h-4 w-4 shrink-0" />
                {tx(
                  t4(
                    "Official Beijing Release Time (UTC+8)",
                    "官方北京时间放票时刻（UTC+8）",
                    "公式発売時刻（北京時間 UTC+8）",
                    "공식 티켓 오픈 시간 (베이징 시간 UTC+8)",
                  ),
                  lang,
                )}
              </div>
              <div className="mt-2 break-keep text-[15px] font-bold leading-snug text-slate-900 sm:text-base">
                {renderTimeWithNoWrapTz(calc.releaseBjtStr)}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{tx(attraction.tip, lang)}</p>
            </div>

            <div className="rounded-xl border border-red-200 bg-red-50 p-4 sm:p-5">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-red-700">
                <Bell className="h-4 w-4 shrink-0" />
                {tx(
                  t4(
                    "Your Local Alarm Time (Set 5 Minutes Earlier!)",
                    "您的当地抢票闹钟时刻（已自动提前 5 分钟！）",
                    "現地アラーム時刻（発売5分前に自動設定）",
                    "내 현지 알람 시간 (오픈 5분 전 자동 설정!)",
                  ),
                  lang,
                )}
              </div>
              <div className="mt-2 break-keep text-[15px] font-bold leading-snug text-red-700 sm:text-base">
                {renderTimeWithNoWrapTz(calc.alarmLocalStr)}
              </div>
              <p className="mt-1 text-xs text-red-900">
                {tx(
                  t4(
                    `Exact release in ${formatTzLabel(userTz, lang)} (DST adjusted): ${calc.releaseLocalStr}. Log in 5 minutes early and pre-fill all travelers' passport numbers!`,
                    `${formatTzLabel(userTz, lang)} 精确开抢时间（已自动含夏令时/冬令时换算）：${calc.releaseLocalStr}。请提前 5 分钟登录并填好同行人护照号！`,
                    `${formatTzLabel(userTz, lang)} での正確な発売時刻（サマータイム対応）：${calc.releaseLocalStr}。5分前にログインして全員分のパスポート番号を事前入力しておきましょう！`,
                    `${formatTzLabel(userTz, lang)} 기준 정확한 오픈 시각(서머타임 자동 반영): ${calc.releaseLocalStr}. 5분 전 미리 로그인해 일행 여권번호를 입력해 두세요!`,
                  ),
                  lang,
                )}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {nowMs > 0 && Date.UTC(...(visitDate.split("-").map((v, i) => (i === 1 ? Number(v) - 1 : Number(v))) as [number, number, number])) + 86_400_000 < nowMs ? (
              <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-medium text-amber-950">
                {tx(
                  t4(
                    "Selected visit date has already passed. Choose a future date above to create a calendar alarm.",
                    "所选游览日期已过去，请在上方选择未来日期以生成抢票日历提醒。",
                    "選択された訪問日はすでに過ぎています。上の欄から今後の日付を選んでアラームを作成してください。",
                    "선택하신 방문 날짜가 이미 지났습니다. 위에서 미래 날짜를 선택해 캘린더 알람을 생성하세요.",
                  ),
                  lang,
                )}
              </div>
            ) : nowMs > 0 && calc.releaseUtc.getTime() <= nowMs ? (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-950">
                {tx(
                  t4(
                    "Release window already open (tickets are currently on sale). Check official availability directly—inventory is live and not guaranteed.",
                    "该日期的放票时间已过（当前已开售），无需再设提前闹钟。请直接前往官方预约通道查询实时余票（余票以官网实时显示为准）。",
                    "この日程はすでに予約受付中です。公式サイトで最新の空き状況を直接ご確認ください（残席はリアルタイム変動します）。",
                    "해당 날짜의 티켓 오픈 시간이 이미 지났습니다(현재 예매 가능). 공식 예약 채널에서 실시간 잔여석을 바로 확인해 보세요.",
                  ),
                  lang,
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={downloadIcs}
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
              >
                <CalendarPlus className="h-4 w-4" />
                {tx(
                  t4(
                    "Add 5-Min Early Alarm to Apple / Google Calendar (.ics)",
                    "导出 5 分钟提前抢票提醒到手机日历 (.ics)",
                    "5分前アラームをカレンダーに追加（.ics）",
                    "5분 전 티켓팅 알람 캘린더에 추가 (.ics)",
                  ),
                  lang,
                )}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Full 10-Attraction Quick Reference Table */}
      <details className="rounded-xl border border-slate-200 bg-white p-4">
        <summary className="cursor-pointer text-sm font-bold text-slate-900">
          {tx(
            t4(
              `Full ${ATTRACTIONS.length}-Attraction Ticket Release Schedule`,
              `附表：${ATTRACTIONS.length} 大热门景点放票规则与闭馆日总览`,
              `人気${ATTRACTIONS.length}スポット チケット発売ルール・休館日一覧`,
              `인기 관광지 ${ATTRACTIONS.length}곳 티켓 오픈 시간·휴관일 총정리`,
            ),
            lang,
          )}
        </summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2 pr-3">{tx(t4("Attraction", "景点", "スポット", "관광지"), lang)}</th>
                <th className="py-2 pr-3">{tx(t4("Release Rule (Beijing Time)", "放票规则（北京时间）", "発売ルール（北京時間）", "오픈 규칙 (베이징 시간)"), lang)}</th>
                <th className="py-2 pr-3">{tx(t4("Closed Day", "常规闭馆日", "休館日", "정기 휴관일"), lang)}</th>
                <th className="py-2">{tx(t4("Difficulty", "难度", "難易度", "난이도"), lang)}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ATTRACTIONS.map((a) => (
                <tr key={a.id} className={a.id === attractionId ? "bg-red-50/60" : ""}>
                  <td className="py-2 pr-3 font-semibold text-slate-900">{tx(a.name, lang)}</td>
                  <td className="py-2 pr-3 text-slate-700">{tx(a.releaseNote, lang)}</td>
                  <td className="py-2 pr-3 text-slate-700">{tx(a.closedNote, lang)}</td>
                  <td className="py-2 text-amber-500">
                    {"★".repeat(a.difficulty)}
                    {"☆".repeat(5 - a.difficulty)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>

      <AffiliateBox id="tripTours" lang={lang} />
    </div>
  );
}
