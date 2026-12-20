"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, Check, CheckCircle2, ChevronDown, Clock, MapPin, Plane, Search, ShieldAlert, X, XCircle } from "lucide-react";
import { Lang, t4, tx } from "@/lib/i18n";
import {
  ALL_SPOTS,
  ALLOWED_SPOTS,
  BLACKLIST_SPOTS,
  COUNTRIES,
  GD_SPECIAL_EXITS,
  OTHER_PORT,
  PORTS,
  PROVINCES,
  REGIONS,
  RULE_180_90,
  TRANSIT_EXAMPLE,
  TRANSIT_NOTES,
  UNILATERAL_NOTES,
  findPort,
  findProvince,
  findRegion,
  tiersOf,
} from "@/data/visa";
import { AffiliateBox } from "@/components/AffiliateBox";

type Validity = "gt6" | "3to6" | "lt3";

const SPECIAL_REGION_NAMES: Record<string, { en: string; zh: string; ja: string; ko: string }> = {
  HK: { en: "Hong Kong SAR", zh: "中国香港特别行政区", ja: "香港特別行政区", ko: "홍콩 특별행정구" },
  MO: { en: "Macau SAR", zh: "中国澳门特别行政区", ja: "マカオ特別行政区", ko: "마카오 특별행정구" },
  TW: { en: "Taiwan", zh: "中国台湾", ja: "台湾", ko: "대만" },
};

function getRegionDisplayNames(lang: Lang): Intl.DisplayNames | null {
  if (lang !== "ja" && lang !== "ko") return null;
  try {
    return new Intl.DisplayNames([lang], { type: "region" });
  } catch {
    return null;
  }
}

function localizedCountryName(
  c: { code: string; en: string; zh: string },
  lang: Lang,
  displayNames: Intl.DisplayNames | null,
): string {
  const special = SPECIAL_REGION_NAMES[c.code];
  if (special) return special[lang];
  if (lang === "zh") return c.zh;
  if (lang === "en") return c.en;
  if (displayNames) {
    try {
      const name = displayNames.of(c.code);
      if (name) return name;
    } catch {
      // Fall back to English
    }
  }
  return c.en;
}

function parseChinaDateTime(dateStr: string, timeStr: string): Date | null {
  if (!dateStr) return null;
  const [y, m, d] = dateStr.split("-").map(Number);
  const [hh, mm] = (timeStr || "00:00").split(":").map(Number);
  if (!y || !m || !d || Number.isNaN(hh) || Number.isNaN(mm)) return null;
  return new Date(Date.UTC(y, m - 1, d, hh, mm, 0));
}

function addUtcDays(dateStr: string, days: number): { y: number; m: number; d: number } | null {
  if (!dateStr) return null;
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return null;
  const dt = new Date(Date.UTC(y, m - 1, d + days, 0, 0, 0));
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
}

function fmtDate(parts: { y: number; m: number; d: number }, lang: Lang): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  switch (lang) {
    case "zh":
      return `${parts.y} 年 ${parts.m} 月 ${parts.d} 日`;
    case "ja":
      return `${parts.y}年${parts.m}月${parts.d}日`;
    case "ko":
      return `${parts.y}년 ${parts.m}월 ${parts.d}일`;
    default:
      return `${parts.y}-${pad(parts.m)}-${pad(parts.d)}`;
  }
}

function futureDateStr(daysAhead: number): string {
  const dt = new Date(Date.now() + daysAhead * 86_400_000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
}

const PORT_LOCALIZED: Record<string, { ja: string; ko: string }> = {
  PEK: { ja: "北京首都国際空港（PEK）", ko: "베이징 서우두 국제공항 (PEK)" },
  PKX: { ja: "北京大興国際空港（PKX）", ko: "베이징 다싱 국제공항 (PKX)" },
  TSN: { ja: "天津浜海国際空港（TSN）", ko: "톈진 빈하이 국제공항 (TSN)" },
  "tj-cruise": { ja: "天津国際クルーズ母港（海港）", ko: "톈진 국제 크루즈 모항 (항구)" },
  SJW: { ja: "石家荘正定国際空港（SJW）", ko: "스자좡 정딩 국제공항 (SJW)" },
  "qhd-sea": { ja: "秦皇島海港口岸（旅客）", ko: "친황다오 항구 (여객)" },
  SHE: { ja: "瀋陽桃仙国際空港（SHE）", ko: "선양 타오셴 국제공항 (SHE)" },
  DLC: { ja: "大連周水子国際空港（DLC）", ko: "다롄 저우수이쯔 국제공항 (DLC)" },
  "dl-sea": { ja: "大連海港口岸（旅客）", ko: "다롄 항구 (여객)" },
  PVG: { ja: "上海浦東国際空港（PVG）", ko: "상하이 푸동 국제공항 (PVG)" },
  SHA: { ja: "上海虹橋国際空港（SHA）", ko: "상하이 홍차오 국제공항 (SHA)" },
  "sh-sea": { ja: "上海海港口岸（呉淞口国際クルーズ港）", ko: "상하이 항구 (우쑹커우 국제 크루즈항)" },
  NKG: { ja: "南京禄口国際空港（NKG）", ko: "난징 루커우 국제공항 (NKG)" },
  WUX: { ja: "無錫・蘇州 蘇南碩放国際空港（WUX）", ko: "우시·쑤저우 쑤난숴팡 국제공항 (WUX)" },
  YTY: { ja: "揚州泰州国際空港（YTY）", ko: "양저우 타이저우 국제공항 (YTY)" },
  "lyg-sea": { ja: "連雲港海港口岸（旅客）", ko: "롄윈강 항구 (여객)" },
  HGH: { ja: "杭州蕭山国際空港（HGH）", ko: "항저우 샤오산 국제공항 (HGH)" },
  NGB: { ja: "寧波櫟社国際空港（NGB）", ko: "닝보 리서 국제공항 (NGB)" },
  WNZ: { ja: "温州龍湾国際空港（WNZ）", ko: "원저우 룽완 국제공항 (WNZ)" },
  YIW: { ja: "義烏空港（YIW）", ko: "이우 공항 (YIW)" },
  "wz-sea": { ja: "温州港口岸（旅客）", ko: "원저우 항구 (여객)" },
  "zs-sea": { ja: "舟山港口岸（旅客）", ko: "저우산 항구 (여객)" },
  HFE: { ja: "合肥新橋国際空港（HFE）", ko: "허페이 신차오 국제공항 (HFE)" },
  TXN: { ja: "黄山屯渓国際空港（TXN）", ko: "황산 툰시 국제공항 (TXN)" },
  XMN: { ja: "廈門高崎国際空港（XMN）", ko: "샤먼 가오치 국제공항 (XMN)" },
  FOC: { ja: "福州長楽国際空港（FOC）", ko: "푸저우 창러 국제공항 (FOC)" },
  JJN: { ja: "泉州晋江国際空港（JJN）", ko: "취안저우 진장 국제공항 (JJN)" },
  WUS: { ja: "武夷山空港（WUS）", ko: "우이산 공항 (WUS)" },
  "xm-sea": { ja: "廈門海港口岸（五通旅客ターミナル）", ko: "샤먼 항구 (우퉁 여객 터미널·국제 크루즈센터)" },
  TAO: { ja: "青島膠東国際空港（TAO）", ko: "칭다오 자오둥 국제공항 (TAO)" },
  TNA: { ja: "済南遥牆国際空港（TNA）", ko: "지난 야오창 국제공항 (TNA)" },
  YNT: { ja: "煙台蓬莱国際空港（YNT）", ko: "옌타이 펑라이 국제공항 (YNT)" },
  WEH: { ja: "威海大水泊国際空港（WEH）", ko: "웨이하이 다수이보 국제공항 (WEH)" },
  "qd-sea": { ja: "青島海港口岸（旅客）", ko: "칭다오 항구 (여객)" },
  CGO: { ja: "鄭州新鄭国際空港（CGO）", ko: "정저우 신정 국제공항 (CGO)" },
  WUH: { ja: "武漢天河国際空港（WUH）", ko: "우한 톈허 국제공항 (WUH)" },
  CSX: { ja: "長沙黄花国際空港（CSX）", ko: "창사 황화 국제공항 (CSX)" },
  DYG: { ja: "張家界荷花国際空港（DYG）", ko: "장가계 허화 국제공항 (DYG)" },
  CAN: { ja: "広州白雲国際空港（CAN）", ko: "광저우 바이윈 국제공항 (CAN)" },
  SZX: { ja: "深圳宝安国際空港（SZX）", ko: "선전 바오안 국제공항 (SZX)" },
  SWA: { ja: "掲陽潮汕国際空港（SWA）", ko: "제양 차오산 국제공항 (SWA)" },
  "gz-nansha": { ja: "広州南沙港口岸（旅客）", ko: "광저우 난사 항구 (여객)" },
  "sz-shekou": { ja: "深圳蛇口クルーズ母港（旅客）", ko: "선전 서커우 크루즈 모항 (여객)" },
  "gz-pazhou": { ja: "広州琶洲 香港・マカオ旅客港", ko: "광저우 파저우 홍콩·마카오 여객 페리항" },
  "zh-hengqin": { ja: "珠海横琴口岸（マカオ方面）", ko: "주하이 헝친 출입국항 (마카오 방면)" },
  "zh-hzmb": { ja: "港珠澳大橋 珠海公路口岸（香港・マカオ方面）", ko: "강주아오 대교 주하이 도로 출입국항 (홍콩·마카오 방면)" },
  "zs-port": { ja: "中山港口岸（旅客）", ko: "중산 항구 (여객)" },
  "west-kowloon": { ja: "香港西九龍 高速鉄道駅口岸", ko: "홍콩 서구룡 고속철역 출입국항" },
  HAK: { ja: "海口美蘭国際空港（HAK）", ko: "하이커우 메이란 국제공항 (HAK)" },
  SYX: { ja: "三亜鳳凰国際空港（SYX）", ko: "싼야 펑황 국제공항 (SYX)" },
  CKG: { ja: "重慶江北国際空港（CKG）", ko: "충칭 장베이 국제공항 (CKG)" },
  KWE: { ja: "貴陽龍洞堡国際空港（KWE）", ko: "구이양 룽둥바오 국제공항 (KWE)" },
  XIY: { ja: "西安咸陽国際空港（XIY）", ko: "시안 셴양 국제공항 (XIY)" },
  TFU: { ja: "成都天府国際空港（TFU）", ko: "청두 톈푸 국제공항 (TFU)" },
  CTU: { ja: "成都双流国際空港（CTU）", ko: "청두 솽류 국제공항 (CTU)" },
  KMG: { ja: "昆明長水国際空港（KMG）", ko: "쿤밍 창수이 국제공항 (KMG)" },
  LJG: { ja: "麗江三義国際空港（LJG）", ko: "리장 싼이 국제공항 (LJG)" },
  "mohan-rail": { ja: "磨憨鉄道口岸（中国・ラオス鉄道）", ko: "모한 철도 출입국항 (중국·라오스 국제열차)" },
  NNG: { ja: "南寧呉圩国際空港（NNG）", ko: "난닝 우쉬 국제공항 (NNG)" },
  KWL: { ja: "桂林両江国際空港（KWL）", ko: "구이린 량장 국제공항 (KWL)" },
  BHY: { ja: "北海福成空港（BHY）", ko: "베이하이 푸청 공항 (BHY)" },
  "bh-sea": { ja: "北海海港口岸（旅客）", ko: "베이하이 항구 (여객)" },
  TYN: { ja: "太原武宿国際空港（TYN）", ko: "타이위안 우수 국제공항 (TYN)" },
  KHN: { ja: "南昌昌北国際空港（KHN）", ko: "난창 창베이 국제공항 (KHN)" },
  HRB: { ja: "ハルビン太平国際空港（HRB）", ko: "하얼빈 타이핑 국제공항 (HRB)" },
  "gd-luohu": { ja: "深圳羅湖口岸（香港へ徒歩出国）", ko: "선전 뤄후 출입국항 (홍콩 도보 출국)" },
  "gd-futian": { ja: "深圳福田口岸（香港へ徒歩出国）", ko: "선전 푸톈 출입국항 (홍콩 도보 출국)" },
  "gd-szbay": { ja: "深圳湾口岸（香港行き）", ko: "선전만 출입국항 (홍콩행)" },
  "gd-huanggang": { ja: "深圳皇崗口岸（香港行き）", ko: "선전 황강 출입국항 (홍콩행)" },
  "gd-gongbei": { ja: "珠海拱北口岸（マカオへ徒歩出国）", ko: "주하이 궁베이 출입국항 (마카오 도보 출국)" },
  "gd-other": { ja: "広東省内その他開放旅客口岸（香港・マカオ行き）", ko: "광둥성 기타 개방 여객 출입국항 (홍콩·마카오행)" },
};

function localizedPortName(p: { id: string; en: string; zh: string }, lang: Lang, otherLabel: string): string {
  if (p.id === OTHER_PORT.id) return otherLabel;
  if (lang === "zh") return p.zh;
  if (lang === "en") return p.en;
  const hit = PORT_LOCALIZED[p.id];
  if (hit) return hit[lang];
  if (lang === "ja") {
    return p.en
      .replace("International Airport", "国際空港")
      .replace("Airport", "空港")
      .replace("Seaport (passenger)", "海港口岸（旅客）")
      .replace("Port (passenger)", "港口岸（旅客）");
  }
  return p.en
    .replace("International Airport", "국제공항")
    .replace("Airport", "공항")
    .replace("Seaport (passenger)", "항구 (여객)")
    .replace("Port (passenger)", "항구 (여객)");
}

export default function VisaChecker({ lang }: { lang: Lang }) {
  const tr = (en: string, zh: string, ja: string, ko: string) => tx(t4(en, zh, ja, ko), lang);
  const regionDisplayNames = useMemo(() => getRegionDisplayNames(lang), [lang]);
  const cName = (c: { code: string; en: string; zh: string }) => localizedCountryName(c, lang, regionDisplayNames);
  const otherPortLabel = tr(
    OTHER_PORT.en,
    OTHER_PORT.zh,
    "その他の国際口岸（対象65口岸リスト外）",
    "기타 국제 출입국항 (지정 65개 출입국항 외)",
  );
  const portLabel = (p: { id: string; en: string; zh: string }) => localizedPortName(p, lang, otherPortLabel);

  const defaultPassport = lang === "ko" ? "KR" : lang === "ja" ? "JP" : "US";
  const defaultRegionC = lang === "ko" ? "KR" : lang === "ja" ? "JP" : "HK";
  const defaultExitPort = lang === "ko" || lang === "ja" ? "PVG" : "PEK";
  const defaultSpots = lang === "ko" ? ["shanghai", "zhangjiajie"] : ["shanghai", "beijing"];

  const [passport, setPassport] = useState(defaultPassport);
  const [passportQuery, setPassportQuery] = useState("");
  const [passportOpen, setPassportOpen] = useState(false);
  const passportComboRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!passportOpen) return;
    const onDown = (e: MouseEvent) => {
      if (passportComboRef.current && !passportComboRef.current.contains(e.target as Node)) {
        setPassportOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPassportOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [passportOpen]);
  const [validity, setValidity] = useState<Validity>("gt6");
  const [regionA, setRegionA] = useState(defaultPassport);
  const [entryPort, setEntryPort] = useState("PVG");
  const [arrDate, setArrDate] = useState("");
  const [arrTime, setArrTime] = useState("14:30");
  const [selectedSpots, setSelectedSpots] = useState<string[]>(defaultSpots);
  const [spotQuery, setSpotQuery] = useState("");
  const [exitPort, setExitPort] = useState(defaultExitPort);
  const [regionC, setRegionC] = useState(defaultRegionC);
  const [depDate, setDepDate] = useState("");
  const [depTime, setDepTime] = useState("22:15");
  const [isExample, setIsExample] = useState(false);

  const loadExample = () => {
    setPassport(defaultPassport);
    setValidity("gt6");
    setRegionA(defaultPassport);
    setEntryPort("PVG");
    setArrDate(futureDateStr(14));
    setArrTime("14:30");
    setSelectedSpots(defaultSpots);
    setExitPort(defaultExitPort);
    setRegionC(defaultRegionC);
    setDepDate(futureDateStr(lang === "ko" || lang === "ja" ? 18 : 24));
    setDepTime("22:15");
    setIsExample(true);
  };

  const hasDates = Boolean(arrDate && depDate);
  const isPastArrival = Boolean(arrDate && arrDate < futureDateStr(0));

  const filteredCountries = useMemo(() => {
    const q = passportQuery.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter((c) => {
      const local = localizedCountryName(c, lang, regionDisplayNames).toLowerCase();
      return c.en.toLowerCase().includes(q) || c.zh.includes(q) || local.includes(q) || c.code.toLowerCase().includes(q);
    });
  }, [passportQuery, lang, regionDisplayNames]);

  const filteredAllowedSpots = useMemo(() => {
    const q = spotQuery.trim().toLowerCase();
    if (!q) return ALLOWED_SPOTS;
    return ALLOWED_SPOTS.filter(
      (s) =>
        s.name.en.toLowerCase().includes(q) ||
        s.name.zh.includes(q) ||
        tx(s.name, lang).toLowerCase().includes(q) ||
        s.area.en.toLowerCase().includes(q),
    );
  }, [spotQuery, lang]);

  const filteredBlacklistSpots = useMemo(() => {
    const q = spotQuery.trim().toLowerCase();
    if (!q) return BLACKLIST_SPOTS;
    return BLACKLIST_SPOTS.filter(
      (s) =>
        s.name.en.toLowerCase().includes(q) ||
        s.name.zh.includes(q) ||
        tx(s.name, lang).toLowerCase().includes(q) ||
        s.area.en.toLowerCase().includes(q),
    );
  }, [spotQuery, lang]);

  const toggleSpot = (id: string) => {
    setSelectedSpots((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const result = useMemo(() => {
    const tiers = tiersOf(passport);
    const hasUnilateral = tiers.includes("unilateral");
    const hasMutual = tiers.includes("mutual");
    const has30Day = hasUnilateral || hasMutual;
    const hasTransit = tiers.includes("transit");

    const arrDt = parseChinaDateTime(arrDate, arrTime);
    const depDt = parseChinaDateTime(depDate, depTime);

    // Calendar day difference (counted from 00:00 the day after arrival)
    const arrDayUtc = arrDate ? Date.UTC(...(arrDate.split("-").map((v, i) => (i === 1 ? Number(v) - 1 : Number(v))) as [number, number, number])) : 0;
    const depDayUtc = depDate ? Date.UTC(...(depDate.split("-").map((v, i) => (i === 1 ? Number(v) - 1 : Number(v))) as [number, number, number])) : 0;
    const stayDays = arrDate && depDate ? Math.round((depDayUtc - arrDayUtc) / 86_400_000) : 0;

    // 240h exact clock
    const [arrH, arrM] = (arrTime || "00:00").split(":").map(Number);
    const arrHourFloat = (Number.isNaN(arrH) ? 0 : arrH) + (Number.isNaN(arrM) ? 0 : arrM) / 60;
    const actualMaxHours = 24 - arrHourFloat + 240;
    const startParts = addUtcDays(arrDate, 1);
    const deadlineParts = addUtcDays(arrDate, 10);
    const deadlineDt = deadlineParts
      ? new Date(Date.UTC(deadlineParts.y, deadlineParts.m - 1, deadlineParts.d, 23, 59, 59))
      : null;

    const overstayHours =
      depDt && deadlineDt && depDt.getTime() > deadlineDt.getTime()
        ? (depDt.getTime() - deadlineDt.getTime()) / 3_600_000
        : 0;
    const remainingHours =
      depDt && deadlineDt && depDt.getTime() <= deadlineDt.getTime()
        ? (deadlineDt.getTime() - depDt.getTime()) / 3_600_000
        : 0;
    const depBeforeArr = Boolean(arrDt && depDt && depDt.getTime() <= arrDt.getTime());

    // Channel selection
    type Channel = "stopped_validity" | "visa_free_30" | "transit_240" | "visa_required";
    let channel: Channel = "visa_required";
    if (validity === "lt3") {
      channel = "stopped_validity";
    } else if (has30Day && stayDays <= 30 && !depBeforeArr) {
      channel = "visa_free_30";
    } else if (hasTransit && !depBeforeArr) {
      channel = "transit_240";
    } else {
      channel = "visa_required";
    }

    // Check 1: Validity
    const check1Pass = validity !== "lt3";

    // Check 2: Channel eligibility
    const check2Pass = channel === "visa_free_30" || channel === "transit_240";

    // Check 3: Direction A != C (required only for 240h transit)
    const isRoundTrip = regionA === regionC;
    const check3Pass = channel === "visa_free_30" ? true : !isRoundTrip;

    // Check 4: Time limit
    const check4Pass =
      !depBeforeArr &&
      (channel === "visa_free_30" ? stayDays <= 30 : channel === "transit_240" ? overstayHours === 0 : false);

    // Check 5: Ports & restricted spots
    const entryIn65 = PORTS.some((p) => p.id === entryPort);
    const exitIn65 = PORTS.some((p) => p.id === exitPort);
    const exitInGdSpecial = GD_SPECIAL_EXITS.some((p) => p.id === exitPort);
    const entryOk = channel === "visa_free_30" ? true : entryIn65;
    const exitOk = channel === "visa_free_30" ? true : exitIn65 || exitInGdSpecial;

    const chosenSpots = ALL_SPOTS.filter((s) => selectedSpots.includes(s.id));
    const alwaysForbiddenHits = chosenSpots.filter((s) => s.alwaysForbidden);
    const transitBlacklistHits = chosenSpots.filter(
      (s) => !s.alwaysForbidden && BLACKLIST_SPOTS.some((b) => b.id === s.id),
    );
    const activeSpotViolations =
      channel === "visa_free_30" ? alwaysForbiddenHits : [...alwaysForbiddenHits, ...transitBlacklistHits];

    const check5Pass = entryOk && exitOk && activeSpotViolations.length === 0;

    const overallPass = check1Pass && check2Pass && check3Pass && check4Pass && check5Pass;

    return {
      tiers,
      hasUnilateral,
      hasMutual,
      has30Day,
      hasTransit,
      channel,
      stayDays,
      actualMaxHours,
      startParts,
      deadlineParts,
      overstayHours,
      remainingHours,
      depBeforeArr,
      isRoundTrip,
      entryIn65,
      exitIn65,
      exitInGdSpecial,
      entryOk,
      exitOk,
      alwaysForbiddenHits,
      transitBlacklistHits,
      activeSpotViolations,
      check1Pass,
      check2Pass,
      check3Pass,
      check4Pass,
      check5Pass,
      overallPass,
      hasRule18090: RULE_180_90.includes(passport),
      unilateralNote: UNILATERAL_NOTES[passport],
      transitNote: TRANSIT_NOTES[passport],
    };
  }, [passport, validity, regionA, entryPort, arrDate, arrTime, selectedSpots, exitPort, regionC, depDate, depTime]);

  const passportObj = COUNTRIES.find((c) => c.code === passport);
  const regionAObj = findRegion(regionA);
  const regionCObj = findRegion(regionC);
  const entryPortObj = findPort(entryPort);
  const exitPortObj = findPort(exitPort);
  const regionALabel = regionAObj ? cName(regionAObj) : regionA;
  const regionCLabel = regionCObj ? cName(regionCObj) : regionC;

  return (
    <div className="space-y-6">
      {/* Input Form */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {tr(
                "Enter Your Trip Details (9 Inputs)",
                "填写您的行程信息（9 项输入）",
                "旅程の詳細を入力（9項目）",
                "여행 일정 입력 (9개 항목)",
              )}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {tr(
                "All calculations run locally in your browser. Checks 30-day visa-free (49 countries extended to Dec 31, 2028 + Brunei), mutual exemption, and 57-country 240-hour transit rules (verified 2026-12-15).",
                "所有校验均在您的浏览器本地即时完成，自动匹配 30 天单方面免签（49 国已延至 2028 年 12 月 31 日 + 文莱）、双边互免与 57 国 240 小时过境免签政策（规则复核日：2026-12-15）。",
                "判定はすべてブラウザ内で即時完結します。30日間ビザ免除（49カ国は2028年12月31日まで延長確定＋ブルネイ）・相互免除・57カ国240時間トランジット免除を自動照合（2026-12-15確認済）。",
                "모든 판정은 브라우저에서 즉시 처리됩니다. 30일 단방 무비자(49개국 2028년 12월 31일까지 연장 + 브루나이), 상호 무비자, 57개국 240시간 경유 무비자 규정을 자동 대조합니다(2026-12-15 기준).",
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={loadExample}
            className="shrink-0 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white"
          >
            {tr(
              "Try an example (US → PVG/PEK → HK)",
              "载入示例行程（美→沪/京→港）",
              "サンプル旅程で試す（日本→上海/北京→日本）",
              "예시 일정 불러오기 (한국→상하이/장가계→한국)",
            )}
          </button>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {/* Input 1: Passport Country — Single Searchable Combobox */}
          <div className="flex flex-col justify-between" ref={passportComboRef}>
            <label className="block text-sm font-semibold text-slate-800">
              1. {tr("Your Passport Country", "护照国籍", "パスポートの国籍", "여권 국적")}
            </label>
            <div className="relative mt-1.5">
              {(() => {
                const selectedCountry = COUNTRIES.find((c) => c.code === passport) ?? COUNTRIES[0];
                const selectedLabel = `${selectedCountry.flag} ${
                  lang === "en" ? `${selectedCountry.en} (${selectedCountry.code})` : `${cName(selectedCountry)} (${selectedCountry.en})`
                }`;
                return (
                  <>
                    <button
                      type="button"
                      role="combobox"
                      aria-expanded={passportOpen}
                      aria-haspopup="listbox"
                      onClick={() => {
                        setPassportOpen((v) => !v);
                        setPassportQuery("");
                      }}
                      className="flex min-h-[42px] w-full items-center justify-between gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-left text-sm font-medium text-slate-900 transition hover:border-slate-400 focus:border-red-500 focus:outline-none"
                    >
                      <span className="truncate">{selectedLabel}</span>
                      <ChevronDown className={`h-4 w-4 shrink-0 text-slate-400 transition ${passportOpen ? "rotate-180" : ""}`} />
                    </button>

                    {passportOpen && (
                      <div className="absolute left-0 right-0 top-full z-30 mt-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
                        <div className="relative border-b border-slate-100 p-2">
                          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                          <input
                            type="text"
                            autoFocus
                            value={passportQuery}
                            onChange={(e) => setPassportQuery(e.target.value)}
                            placeholder={tr(
                              "Type country name or code (e.g. US, UK, Japan)...",
                              "输入国家名或代码（如 美国、英国、日本）...",
                              "国名・コードで検索（例：日本、アメリカ）...",
                              "국가명 또는 코드 검색 (예: 대한민국, 미국)...",
                            )}
                            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-8 pr-3 text-sm text-slate-900 focus:border-red-500 focus:bg-white focus:outline-none"
                          />
                        </div>
                        <ul role="listbox" className="max-h-60 overflow-y-auto p-1">
                          {filteredCountries.length === 0 ? (
                            <li className="px-3 py-2.5 text-xs text-slate-500">
                              {tr("No matching country found.", "未找到匹配国家。", "該当する国が見つかりません。", "일치하는 국가가 없습니다.")}
                            </li>
                          ) : (
                            filteredCountries.map((c) => {
                              const active = c.code === passport;
                              return (
                                <li key={c.code}>
                                  <button
                                    type="button"
                                    role="option"
                                    aria-selected={active}
                                    onClick={() => {
                                      setPassport(c.code);
                                      setPassportOpen(false);
                                      setPassportQuery("");
                                    }}
                                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition ${
                                      active ? "bg-red-50 font-semibold text-red-700" : "text-slate-700 hover:bg-slate-100"
                                    }`}
                                  >
                                    <span className="truncate">
                                      {c.flag} {lang === "en" ? `${c.en} (${c.code})` : `${cName(c)} (${c.en})`}
                                    </span>
                                    {active && <Check className="h-4 w-4 shrink-0 text-red-600" />}
                                  </button>
                                </li>
                              );
                            })
                          )}
                        </ul>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          </div>

          {/* Input 2: Passport Validity */}
          <div className="flex flex-col justify-between">
            <label className="block text-sm font-semibold text-slate-800">
              2. {tr("Passport Validity Remaining", "护照剩余有效期", "パスポートの残存有効期間", "여권 잔여 유효기간")}
            </label>
            <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {(
                [
                  { id: "gt6", label: t4("More than 6 months", "6 个月以上", "6カ月以上", "6개월 이상") },
                  { id: "3to6", label: t4("3 to 6 months", "3 至 6 个月", "3〜6カ月", "3~6개월") },
                  { id: "lt3", label: t4("Less than 3 months", "不足 3 个月", "3カ月未満", "3개월 미만") },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setValidity(opt.id)}
                  className={`min-h-[42px] rounded-lg border px-3 py-2 text-xs font-semibold transition sm:text-sm ${
                    validity === opt.id
                      ? opt.id === "lt3"
                        ? "border-red-600 bg-red-50 text-red-700"
                        : "border-red-600 bg-red-600 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {tx(opt.label, lang)}
                </button>
              ))}
            </div>
          </div>

          {/* Input 3: Region A — anchored at bottom so 3 & 4 selects align strictly */}
          <div className="flex flex-col justify-between">
            <div>
              <label className="block text-sm font-semibold text-slate-800">
                3.{" "}
                {tr(
                  "Immediate Origin BEFORE Mainland China (Region A)",
                  "飞进中国大陆前紧邻的起飞地（区域 A）",
                  "中国本土へ入る直前の出発地（エリアA）",
                  "중국 본토 입국 직전 출발지 (지역 A)",
                )}
              </label>
              <p className="mt-0.5 text-xs text-slate-500">
                {tr(
                  "Look at your LAST flight leg! e.g., NYC → Tokyo transit → Shanghai means you must select Japan. HK, Macau & Taiwan count separately.",
                  "看最后一段航程！例如 纽约 → 东京转机 → 上海，此处必须选日本。中国香港、中国澳门、中国台湾均算独立地区。",
                  "中国到着直前の便で判定されます！例：ニューヨーク→東京乗継→上海なら「日本」を選択。香港・マカオ・台湾も独立エリア扱いです。",
                  "중국 본토로 들어오기 직전 구간 기준입니다! 예: 뉴욕→도쿄 경유→상하이라면 '일본'을 선택하세요. 홍콩·마카오·대만도 별도 지역으로 인정됩니다.",
                )}
              </p>
            </div>
            <select
              value={regionA}
              onChange={(e) => setRegionA(e.target.value)}
              className="mt-2 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
            >
              {REGIONS.map((r) => (
                <option key={r.code} value={r.code}>
                  {r.flag} {lang === "en" ? r.en : `${cName(r)} (${r.en})`}
                </option>
              ))}
            </select>
          </div>

          {/* Input 4: Region C — anchored at bottom to align strictly with Input 3 */}
          <div className="flex flex-col justify-between">
            <div>
              <label className="block text-sm font-semibold text-slate-800">
                4.{" "}
                {tr(
                  "Immediate Destination AFTER Mainland China (Region C)",
                  "离开中国大陆后紧邻的落脚地（区域 C）",
                  "中国本土を出た直後の到着地（エリアC）",
                  "중국 본토 출국 직후 도착지 (지역 C)",
                )}
              </label>
              <p className="mt-0.5 text-xs text-slate-500">
                {tr(
                  "Must be DIFFERENT from Region A for 240-hour transit (Hong Kong, Macau, Taiwan, Seoul or Tokyo all count).",
                  "240 小时过境免签要求区域 C 必须与区域 A 不同（香港、澳门、台湾、首尔或东京均算第三方地区）。",
                  "240時間トランジット免除ではエリアAと異なる国・地域が必須です（香港・マカオ・台湾・ソウル・東京なども第三国/地域扱い）。",
                  "240시간 경유 무비자는 지역 C가 지역 A와 반드시 달라야 합니다(홍콩·마카오·대만·서울·도쿄 모두 제3국/지역 인정).",
                )}
              </p>
            </div>
            <select
              value={regionC}
              onChange={(e) => setRegionC(e.target.value)}
              className="mt-2 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
            >
              {REGIONS.map((r) => (
                <option key={r.code} value={r.code}>
                  {r.flag} {lang === "en" ? r.en : `${cName(r)} (${r.en})`}
                </option>
              ))}
            </select>
          </div>

          {/* Input 5: Entry Port */}
          <div>
            <label className="block text-sm font-semibold text-slate-800">
              5. {tr("Mainland China Entry Port", "中国大陆入境口岸", "中国本土の入国口岸（空港・港）", "중국 본토 입국 출입국항")}
            </label>
            <select
              value={entryPort}
              onChange={(e) => setEntryPort(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
            >
              <optgroup
                label={tr(
                  "65 Official 240-Hour Transit Ports",
                  "官方 65 个 240 小时过境免签口岸",
                  "公式 240時間トランジット対象65口岸",
                  "공식 240시간 경유 무비자 65개 출입국항",
                )}
              >
                {PORTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {portLabel(p)}
                  </option>
                ))}
              </optgroup>
              <optgroup label={tr("Other Ports", "其他口岸", "その他の口岸", "기타 출입국항")}>
                <option value={OTHER_PORT.id}>{otherPortLabel}</option>
              </optgroup>
            </select>
          </div>

          {/* Input 6: Exit Port */}
          <div>
            <label className="block text-sm font-semibold text-slate-800">
              6. {tr("Mainland China Exit Port", "中国大陆出境口岸", "中国本土の出国口岸（空港・港）", "중국 본토 출국 출입국항")}
            </label>
            <select
              value={exitPort}
              onChange={(e) => setExitPort(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
            >
              <optgroup
                label={tr(
                  "65 Official 240-Hour Transit Ports",
                  "官方 65 个 240 小时过境免签口岸",
                  "公式 240時間トランジット対象65口岸",
                  "공식 240시간 경유 무비자 65개 출입국항",
                )}
              >
                {PORTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {portLabel(p)}
                  </option>
                ))}
              </optgroup>
              <optgroup
                label={tr(
                  "Guangdong Exit-Only Bonus Ports (to HK / Macau)",
                  "广东全省出境特例口岸（赴港澳）",
                  "広東省・出国専用特例口岸（香港・マカオ行き）",
                  "광둥성 출국 전용 특례 출입국항 (홍콩·마카오행)",
                )}
              >
                {GD_SPECIAL_EXITS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {portLabel(p)}
                  </option>
                ))}
              </optgroup>
              <optgroup label={tr("Other Ports", "其他口岸", "その他の口岸", "기타 출입국항")}>
                <option value={OTHER_PORT.id}>{otherPortLabel}</option>
              </optgroup>
            </select>
          </div>

          {/* Input 7: Arrival Date & Time */}
          <div>
            <label className="block text-sm font-semibold text-slate-800">
              7.{" "}
              {tr(
                "Arrival Date & Time (Local China Time)",
                "航班落地日期与时间（北京时间）",
                "到着日時（中国現地時間）",
                "도착 날짜 및 시간 (중국 현지시간 · 선택)",
              )}
            </label>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <input
                type="date"
                value={arrDate}
                onChange={(e) => setArrDate(e.target.value)}
                className="w-full max-w-full min-w-0 rounded-lg border border-slate-300 px-2.5 py-2 text-sm text-slate-900 focus:border-red-500 focus:outline-none sm:px-3"
              />
              <input
                type="time"
                value={arrTime}
                onChange={(e) => setArrTime(e.target.value)}
                className="w-full max-w-full min-w-0 rounded-lg border border-slate-300 px-2.5 py-2 text-sm text-slate-900 focus:border-red-500 focus:outline-none sm:px-3"
              />
            </div>
          </div>

          {/* Input 8: Planned Departure Date & Time */}
          <div>
            <label className="block text-sm font-semibold text-slate-800">
              8.{" "}
              {tr(
                "Planned Departure Date & Time (Local China Time)",
                "计划离境日期与时间（北京时间）",
                "出国予定日時（中国現地時間）",
                "출국 예정 날짜 및 시간 (중국 현지시간 · 선택)",
              )}
            </label>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <input
                type="date"
                value={depDate}
                onChange={(e) => setDepDate(e.target.value)}
                className="w-full max-w-full min-w-0 rounded-lg border border-slate-300 px-2.5 py-2 text-sm text-slate-900 focus:border-red-500 focus:outline-none sm:px-3"
              />
              <input
                type="time"
                value={depTime}
                onChange={(e) => setDepTime(e.target.value)}
                className="w-full max-w-full min-w-0 rounded-lg border border-slate-300 px-2.5 py-2 text-sm text-slate-900 focus:border-red-500 focus:outline-none sm:px-3"
              />
            </div>
          </div>
        </div>

        {/* Input 9: Multi-select Cities / Spots */}
        <div className="mt-5 border-t border-slate-100 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-sm font-semibold text-slate-800">
              9.{" "}
              {tr(
                "Cities / Spots You Plan to Visit (Multi-select)",
                "计划游览的城市或景点（可多选）",
                "訪問予定の都市・観光地（複数選択可）",
                "방문 예정 도시·관광지 (복수 선택 가능)",
              )}
            </label>
            {selectedSpots.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedSpots([])}
                className="text-xs font-medium text-slate-500 hover:text-red-600"
              >
                {tr("Clear all", "清空已选", "選択をすべて解除", "선택 초기화")}
              </button>
            )}
          </div>

          {/* Selected tags */}
          {selectedSpots.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {selectedSpots.map((id) => {
                const spot = ALL_SPOTS.find((s) => s.id === id);
                if (!spot) return null;
                const isRisk = BLACKLIST_SPOTS.some((b) => b.id === id);
                return (
                  <span
                    key={id}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                      isRisk ? "bg-red-100 text-red-800" : "bg-slate-900 text-white"
                    }`}
                  >
                    {tx(spot.name, lang)}
                    <button type="button" onClick={() => toggleSpot(id)} aria-label="Remove">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </span>
                );
              })}
            </div>
          )}

          {/* Filter */}
          <div className="relative mt-2.5">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={spotQuery}
              onChange={(e) => setSpotQuery(e.target.value)}
              placeholder={tr(
                "Filter cities or spots (e.g. Jiuzhaigou, Pingyao, Tibet, Chengdu)...",
                "筛选城市或景点（如九寨沟、平遥、西藏、成都）...",
                "都市・スポットを検索（例：九寨溝、平遥、チベット、成都）...",
                "도시·관광지 검색 (예: 주자이거우, 핑야오, 티베트, 청두)...",
              )}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-red-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="mt-3 space-y-3">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {tr(
                  "Popular Cities Inside 240-Hour Allowed Areas",
                  "240 小时过境免签允许区域内的热门城市",
                  "240時間トランジット滞在許可エリア内の人気都市",
                  "240시간 경유 허용 구역 내 인기 도시",
                )}
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {filteredAllowedSpots.map((s) => {
                  const active = selectedSpots.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => toggleSpot(s.id)}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                        active
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      {tx(s.name, lang)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-red-600">
                {tr(
                  "High-Risk / Restricted Spots (Check Before You Go!)",
                  "高危越界 / 需特别许可景点（出行前务必核对！）",
                  "要注意・立入制限スポット（訪問前に必ず確認！）",
                  "경유 제한 / 특별 허가 필요 지역 (방문 전 필수 확인!)",
                )}
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {filteredBlacklistSpots.map((s) => {
                  const active = selectedSpots.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => toggleSpot(s.id)}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                        active
                          ? "border-red-600 bg-red-600 text-white"
                          : "border-red-200 bg-red-50 text-red-800 hover:border-red-300"
                      }`}
                    >
                      {tx(s.name, lang)}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Instant Passport Status for 30-Day Visa-Free Passports OR Pending Dates Prompt */}
      {!hasDates ? (
        result.has30Day && validity !== "lt3" && result.alwaysForbiddenHits.length === 0 ? (
          <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-5 text-emerald-950">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
              <div className="flex-1">
                <div className="text-lg font-bold">
                  {tr(
                    `30-Day Visa-Free Eligible (${passportObj ? cName(passportObj) : passport})`,
                    `适用 30 天免签入境（${passportObj ? cName(passportObj) : passport}）`,
                    `30日間ビザ免除で入国可能（${passportObj ? cName(passportObj) : passport}）`,
                    `30일 무비자 입국 가능 (${passportObj ? cName(passportObj) : passport})`,
                  )}
                </div>
                <p className="mt-1 text-sm leading-relaxed opacity-90">
                  {tr(
                    "Round-trip flights and any open Mainland China port are allowed for stays up to 30 days (excluding Tibet). Enter arrival & departure dates above only if you want to verify exact stay days or 240h rules.",
                    "30 天以内旅游/商务/探亲可任意开放口岸往返（西藏需另办入藏函）。如需核对具体停留天数，可在上方选填出入境日期。",
                    "観光・ビジネス・親族訪問で30日以内なら往復便・全開放口岸からそのまま入国可能です（チベットのみ入域許可証が必要）。正確な滞在日数を確認したい場合のみ上の日付をご入力ください。",
                    "관광·비즈니스·가족 방문 목적 30일 이내 체류라면 왕복 항공편 및 중국 모든 개방 공항·항구로 바로 입국 가능합니다(티베트 제외). 정확한 체류 일수 검증이 필요할 때만 위 날짜를 입력하세요.",
                  )}
                </p>
                {result.unilateralNote && (
                  <p className="mt-1.5 text-xs font-medium text-emerald-800">{tx(result.unilateralNote, lang)}</p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center">
            <Clock className="mx-auto h-7 w-7 text-slate-400" />
            <h3 className="mt-2 text-base font-bold text-slate-900">
              {tr(
                "Enter your arrival & departure dates to see your 240-hour transit verdict",
                "请先填写您的入境与离境日期以获取准确判定",
                "到着日と出国日を入力すると判定結果が表示されます",
                "입국일과 출국일을 입력하면 정확한 판정 결과가 표시됩니다",
              )}
            </h3>
            <p className="mx-auto mt-1 max-w-lg text-sm text-slate-600">
              {tr(
                "We will not display a green Eligible status until your actual dates, ports and regions are entered — or load a sample future route to preview how it works.",
                "在您填写实际出行日期、口岸与航段前，系统不会默认亮绿灯；您也可以点击下方按钮载入一条未来示例行程预览校验效果。",
                "実際の日程・口岸・出発地／到着地が入力されるまで「通過」表示は行いません。下のボタンからサンプル旅程を読み込んで動作を試すこともできます。",
                "실제 일정·출입국항·노선을 입력하기 전에는 통과 표시가 뜨지 않습니다. 아래 버튼으로 예시 일정을 불러와 먼저 체험해 보세요.",
              )}
            </p>
            <button
              type="button"
              onClick={loadExample}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
            >
              {tr("Try an example route", "载入示例行程体验", "サンプル旅程を試す", "예시 일정으로 체험하기")}
            </button>
          </div>
        )
      ) : (
        <>
          {isExample && (
            <div className="rounded-lg border border-sky-200 bg-sky-50 px-4 py-2.5 text-xs font-medium text-sky-900">
              {tr(
                "Example mode: showing a sample US → Shanghai/Beijing → Hong Kong future trip. Replace with your real passport, ports and dates above.",
                "当前为示例行程（美国护照 → 上海进/北京出 → 香港）。请在上方替换为您本人的真实护照、口岸与出行日期。",
                "サンプル表示中（日本パスポート → 上海・北京 往復）。上のフォームをご自身の国籍・口岸・日程に書き換えてください。",
                "예시 모드입니다(대한민국 여권 → 상하이·장가계 왕복). 위 입력란을 본인의 실제 여권·출입국항·일정으로 변경하세요.",
              )}
            </div>
          )}
          {isPastArrival && (
            <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-950">
              {tr(
                "Your selected arrival date is in the past. Please update it to your actual future travel date before relying on this result.",
                "您选择的入境日期已过去，请更改为未来的实际出行日期后再参考校验结果。",
                "選択された到着日が過去の日付になっています。実際の今後の渡航日に変更してから結果を確認してください。",
                "선택한 입국 날짜가 과거입니다. 실제 예정된 출국/입국 날짜로 수정한 뒤 결과를 확인하세요.",
              )}
            </div>
          )}
          {/* Overall Verdict Banner */}
          <div
            className={`rounded-xl border p-5 ${
              result.overallPass && !isPastArrival
                ? "border-emerald-300 bg-emerald-50 text-emerald-950"
                : "border-red-300 bg-red-50 text-red-950"
            }`}
          >
            <div className="flex items-start gap-3">
              {result.overallPass ? (
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-red-600" />
              )}
              <div className="flex-1">
                <div className="text-lg font-bold">
                  {result.overallPass
                    ? result.channel === "visa_free_30"
                      ? tr(
                          "Eligible: 30-Day Visa-Free Entry",
                          "校验通过：适用 30 天免签入境",
                          "通過：30日間ビザ免除で入国可能",
                          "통과: 30일 무비자 입국 가능",
                        )
                      : tr(
                          "Eligible: 240-Hour (10-Day) Visa-Free Transit",
                          "校验通过：适用 240 小时（10 天）过境免签",
                          "通過：240時間（10日間）トランジットビザ免除が適用",
                          "통과: 240시간(10일) 경유 무비자 적용 가능",
                        )
                    : tr(
                        "Route Blocked — Action Required Before Boarding",
                        "行程未通过校验 — 登机前必须调整或办签",
                        "要修正 — 搭乗前に旅程変更またはビザ取得が必要です",
                        "조건 미충족 — 탑승 전 일정 수정 또는 비자 발급 필요",
                      )}
                </div>
                <p className="mt-1 text-sm opacity-90">
                  <span className="font-semibold">{tr("Passport:", "护照：", "パスポート：", "여권:")}</span>{" "}
                  {passportObj ? `${passportObj.flag} ${cName(passportObj)}` : passport}
                  <span className="mx-2 opacity-50">·</span>
                  <span className="font-semibold">{tr("Route:", "行程：", "ルート：", "노선:")}</span>{" "}
                  {regionALabel} → {tr("Mainland China", "中国大陆", "中国本土", "중국 본토")} → {regionCLabel}
                </p>
                {result.unilateralNote && (
                  <p className="mt-1.5 text-xs font-medium text-emerald-800">{tx(result.unilateralNote, lang)}</p>
                )}
                {result.transitNote && (
                  <p className="mt-1.5 text-xs font-medium text-slate-700">{tx(result.transitNote, lang)}</p>
                )}
              </div>
            </div>
          </div>

          {/* 5-Gate Validation Breakdown */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900">
              {tr("5-Gate Validation Results", "5 道关卡逐项校验结果", "5つのチェック項目別 判定結果", "5단계 조건별 상세 판정 결과")}
            </h3>

            {/* Gate 1: Passport Validity */}
            <div
              className={`rounded-xl border p-4 ${
                result.check1Pass ? "border-emerald-200 bg-white" : "border-red-300 bg-red-50"
              }`}
            >
              <div className="flex items-start gap-2.5">
                <span className="text-base leading-6">{result.check1Pass ? "✅" : "❌"}</span>
                <div className="flex-1 text-sm">
                  <div className="font-bold text-slate-900">
                    {tr(
                      "Gate 1: Passport Validity Check",
                      "第一关：护照有效期校验",
                      "第1関門：パスポート残存有効期間",
                      "1단계: 여권 잔여 유효기간 확인",
                    )}
                  </div>
                  {validity === "lt3" ? (
                    <p className="mt-1 font-medium text-red-700">
                      {tr(
                        "STOP: Regardless of visa-free policy, a passport with less than 3 months of validity remaining will be denied entry. Renew your passport first!",
                        "红色终止警告：无论何种免签政策，护照有效期不足 3 个月均会被拒绝入境，请先换发新护照！",
                        "入国不可：どのビザ免除制度でも、パスポート残存期間が3カ月未満の場合は入国拒否となります。先にパスポートを更新してください！",
                        "입국 불가: 어떤 무비자 제도를 이용하든 여권 잔여 유효기간이 3개월 미만이면 입국이 거절됩니다. 먼저 여권을 재발급받으세요!",
                      )}
                    </p>
                  ) : validity === "3to6" ? (
                    <p className="mt-1 text-amber-800">
                      {tr(
                        "Meets the 3-month minimum for visa-free transit, but many airlines enforce a 6-month passport validity rule. Confirm with your airline before flying.",
                        "满足过境免签最低 3 个月要求，但部分航空公司值机柜台会按 6 个月有效期查验，出发前请与航司确认。",
                        "トランジット免除の最低条件（3カ月）は満たしますが、残存6カ月以上を求める航空会社も多いため、出発前に必ず利用航空会社へご確認ください。",
                        "경유 무비자 최소 기준(3개월)은 충족하지만, 체크인 시 6개월 이상을 요구하는 항공사도 많으니 출발 전 항공사에 꼭 확인하세요.",
                      )}
                    </p>
                  ) : (
                    <p className="mt-1 text-slate-600">
                      {tr(
                        "More than 6 months remaining — meets all entry requirements.",
                        "剩余有效期超过 6 个月，符合所有入境要求。",
                        "残存期間6カ月以上 — すべての入国要件を満たしています。",
                        "잔여 유효기간 6개월 이상 — 모든 입국 기준을 충족합니다.",
                      )}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Gate 2: Visa-Free Channel Match */}
            <div
              className={`rounded-xl border p-4 ${
                result.check2Pass ? "border-emerald-200 bg-white" : "border-red-300 bg-red-50"
              }`}
            >
              <div className="flex items-start gap-2.5">
                <span className="text-base leading-6">{result.check2Pass ? "✅" : "❌"}</span>
                <div className="flex-1 text-sm">
                  <div className="font-bold text-slate-900">
                    {tr(
                      "Gate 2: Best Visa-Free Channel Match",
                      "第二关：最优免签通道自动匹配",
                      "第2関門：最適なビザ免除枠の自動判定",
                      "2단계: 최적 무비자 경로 자동 매칭",
                    )}
                  </div>
                  {result.channel === "visa_free_30" && (
                    <div className="mt-1 space-y-1.5 text-slate-700">
                      <p>
                        {result.hasUnilateral
                          ? tr(
                              `Matched: 30-day unilateral visa-free list (50 countries; 49 trial countries officially extended through Dec 31, 2028). Planned stay: ${result.stayDays} day(s) (max 30 days, counted from 00:00 the day after arrival). Direct round-trips (A = C) are legal, and you can travel nationwide (except Tibet, which always needs a permit).`,
                              `命中：30 天单方面免签名单（共 50 国，其中法国、英加、日韩澳等 49 国已官宣延期至 2028 年 12 月 31 日 24 时）。计划停留 ${result.stayDays} 天（自入境次日零时起算，最长 30 天）。直飞往返（A = C）合法，无 65 口岸与省内部分市限制（除西藏等需许可地区外全国畅行）。`,
                              `該当：30日間一方的ビザ免除対象国（計50カ国・うち49カ国は2028年12月31日まで延長確定）。予定滞在日数：${result.stayDays}日間（入国翌日の0時から起算・最大30日間）。直行往復（A＝C）も問題なく、チベット（要入域許可）を除き中国全土を自由に移動できます。`,
                              `해당: 30일 단방 무비자 대상국(총 50개국, 중 49개국 2028년 12월 31일까지 연장 확정). 예정 체류 ${result.stayDays}일(입국 다음 날 0시부터 기산, 최대 30일). 직항 왕복(A = C) 가능하며, 별도 허가가 필요한 티베트를 제외하고 중국 전역 여행이 가능합니다.`,
                            )
                          : tr(
                              `Matched: Bilateral mutual visa-exemption list (29 countries). Planned stay: ${result.stayDays} day(s) (max 30 days per entry). Direct round-trips (A = C) are legal, and you can travel nationwide (except Tibet).`,
                              `命中：双边互免签证名单（29 国）。计划停留 ${result.stayDays} 天（单次最长 30 天）。直飞往返（A = C）合法，全国畅行（西藏除外）。`,
                              `該当：二国間相互ビザ免除対象国（29カ国）。予定滞在日数：${result.stayDays}日間（1回最大30日間）。直行往復（A＝C）可能で、チベットを除き全国を自由に旅行できます。`,
                              `해당: 양국 상호 무비자 협정국(29개국). 예정 체류 ${result.stayDays}일(1회 최대 30일). 직항 왕복(A = C) 가능하며 티베트를 제외하고 중국 전역 여행이 가능합니다.`,
                            )}
                      </p>
                      {result.hasRule18090 && (
                        <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-900">
                          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                          <span>
                            {tr(
                              "180/90 Rule Reminder: Mutual-exemption stays for your passport are capped at 90 cumulative days in any 180-day period (max 30 days per entry).",
                              "180/90 天提醒：您的互免协议规定每 180 天内累计停留不得超过 90 天（单次不超过 30 天）。",
                              "180日/90日ルール注意：この相互ビザ免除協定では、直近180日間での累計滞在は最大90日まで（1回あたり最大30日）と定められています。",
                              "180일/90일 규정 주의: 해당 상호 무비자 협정은 180일 내 누적 체류 최대 90일(1회 최대 30일)로 제한됩니다.",
                            )}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                  {result.channel === "transit_240" && (
                    <p className="mt-1 text-slate-700">
                      {tr(
                        "Matched: 240-hour (10-day) visa-free transit list (57 countries). You must pass Gates 3, 4, and 5 below.",
                        "命中：240 小时（10 天）过境免签名单（57 国）。您必须同时通过下方第三、四、五关严格校验。",
                        "該当：240時間（10日間）トランジットビザ免除対象国（57カ国）。下の第3〜第5関門もすべてクリアする必要があります。",
                        "해당: 240시간(10일) 경유 무비자 대상국(57개국). 아래 3·4·5단계 조건을 모두 통과해야 합니다.",
                      )}
                    </p>
                  )}
                  {result.channel === "visa_required" && (
                    <p className="mt-1 font-medium text-red-700">
                      {result.has30Day && result.stayDays > 30
                        ? tr(
                            `Your planned stay (${result.stayDays} days) exceeds the 30-day visa-free limit. You must apply in advance for an L tourist visa at a Chinese Visa Application Service Center (CVASC).`,
                            `您的计划停留天数（${result.stayDays} 天）超过了 30 天免签上限。您必须提前在中国签证申请服务中心（CVASC）办理 L 字旅游签证。`,
                            `予定滞在日数（${result.stayDays}日間）が30日間のビザ免除上限を超えています。事前に中国ビザ申請サービスセンター（CVASC）で観光ビザ（Lビザ）を取得してください。`,
                            `예정 체류 기간(${result.stayDays}일)이 30일 무비자 한도를 초과합니다. 출발 전 중국비자신청서비스센터(CVASC)에서 관광(L) 비자를 발급받아야 합니다.`,
                          )
                        : tr(
                            "Your passport or itinerary does not qualify for visa-free entry. You must apply in advance for an L tourist visa at a Chinese Visa Application Service Center (CVASC).",
                            "您的护照或行程未命中免签通道，必须提前在中国签证申请服务中心（CVASC）办理 L 字旅游签证。",
                            "お使いのパスポートまたは旅程はビザ免除の対象外です。事前に中国ビザ申請サービスセンター（CVASC）で観光ビザ（Lビザ）を取得してください。",
                            "선택하신 여권 또는 일정은 무비자 대상이 아닙니다. 출발 전 중국비자신청서비스센터(CVASC)에서 관광(L) 비자를 신청해야 합니다.",
                          )}
                    </p>
                  )}
                  {result.channel === "stopped_validity" && (
                    <p className="mt-1 text-red-700">
                      {tr(
                        "Blocked at Gate 1 due to passport validity under 3 months.",
                        "因护照有效期不足 3 个月已在第一关被拦截。",
                        "パスポート残存有効期間が3カ月未満のため、第1関門で停止しました。",
                        "여권 잔여 유효기간이 3개월 미만이어서 1단계에서 차단되었습니다.",
                      )}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Gate 3: 240h Direction A != C */}
            <div
              className={`rounded-xl border p-4 ${
                result.check3Pass ? "border-emerald-200 bg-white" : "border-red-300 bg-red-50"
              }`}
            >
              <div className="flex items-start gap-2.5">
                <span className="text-base leading-6">{result.check3Pass ? "✅" : "❌"}</span>
                <div className="flex-1 text-sm">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <Plane className="h-4 w-4 text-slate-500" />
                    {tr(
                      "Gate 3: Transit Direction Rule (Region A ≠ Region C)",
                      "第三关：240 小时过境方向铁律（区域 A ≠ 区域 C）",
                      "第3関門：トランジット方向ルール（エリアA ≠ エリアC）",
                      "3단계: 경유 노선 규정 (지역 A ≠ 지역 C)",
                    )}
                  </div>
                  {result.channel === "visa_free_30" ? (
                    <p className="mt-1 text-slate-600">
                      {tr(
                        "Not restricted under 30-day visa-free entry — direct round-trips (A = C) are completely legal.",
                        "30 天免签通道不受此限，直飞往返（A = C）完全合法。",
                        "30日間ビザ免除ではこの制限は適用されず、直行往復（A＝C）も完全に認められています。",
                        "30일 무비자 입국에는 해당 제한이 없으므로 직항 왕복(A = C)도 문제없습니다.",
                      )}
                    </p>
                  ) : result.isRoundTrip ? (
                    <p className="mt-1 font-medium text-red-700">
                      {tr(
                        `FATAL ERROR — Invalid round-trip! Immigration only checks the immediate legs before and after Mainland China. Your route (${regionALabel} → Mainland China → ${regionCLabel}) is a round-trip (A = C) and airlines will 100% deny boarding! Change your return leg to transit via Hong Kong, Macau, Seoul, or Taipei.`,
                        `致命错误 — 违规往返行程！边检只看紧邻中国大陆的前后航段。您的路线（${regionALabel} → 中国大陆 → ${regionCLabel}）构成折返（A = C），航司将 100% 拒绝发放登机牌！建议将回程改为经停中国香港、中国澳门、首尔或台北。`,
                        `重大エラー — 往復ルート不可！入国審査は中国本土の直前・直後の区間のみで判定します。現在のルート（${regionALabel} → 中国本土 → ${regionCLabel}）は往復（A＝C）となるため、航空会社から100%搭乗拒否されます。復路を香港・マカオ・ソウル・台北経由などに変更してください。`,
                        `치명적 오류 — 왕복 노선 불가! 출입국 심사는 중국 본토 직전·직후 구간만 확인합니다. 현재 노선(${regionALabel} → 중국 본토 → ${regionCLabel})은 왕복(A = C)에 해당해 항공사 체크인 시 100% 탑승이 거절됩니다. 귀국편을 홍콩·마카오·서울·타이베이 경유 등으로 변경하세요.`,
                      )}
                    </p>
                  ) : (
                    <p className="mt-1 text-slate-700">
                      {tr(
                        `Passed: ${regionALabel} → Mainland China → ${regionCLabel} (valid third-country/region transit).`,
                        `方向校验通过：${regionALabel} → 中国大陆 → ${regionCLabel}（合规第三方过境路线）。`,
                        `通過：${regionALabel} → 中国本土 → ${regionCLabel}（有効な第三国・地域へのトランジット経路）。`,
                        `통과: ${regionALabel} → 중국 본토 → ${regionCLabel} (규정에 맞는 제3국/지역 경유 노선).`,
                      )}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Gate 4: Exact 240h Deadline & Duration */}
            <div
              className={`rounded-xl border p-4 ${
                result.check4Pass ? "border-emerald-200 bg-white" : "border-red-300 bg-red-50"
              }`}
            >
              <div className="flex items-start gap-2.5">
                <span className="text-base leading-6">{result.check4Pass ? "✅" : "❌"}</span>
                <div className="flex-1 text-sm">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <Clock className="h-4 w-4 text-slate-500" />
                    {tr(
                      "Gate 4: Exact Stay Deadline & Clock Calculation",
                      "第四关：精确停留截止钟点计算",
                      "第4関門：滞在期限・240時間カウント計算",
                      "4단계: 정확한 체류 기한 및 시간 계산",
                    )}
                  </div>

                  {result.depBeforeArr ? (
                    <p className="mt-1 font-medium text-red-700">
                      {tr(
                        "Planned departure time must be after arrival time.",
                        "计划离境时间必须晚于航班落地时间。",
                        "出国予定日時は到着日時より後に設定してください。",
                        "출국 예정 시각은 도착 시각보다 이후여야 합니다.",
                      )}
                    </p>
                  ) : result.channel === "visa_free_30" ? (
                    <p className="mt-1 text-slate-700">
                      {tr(
                        `Planned stay: ${result.stayDays} day(s) (counted from 00:00 the day after arrival). Within the 30-day limit.`,
                        `计划停留 ${result.stayDays} 天（自入境次日 00:00 起算），在 30 天允许上限内。`,
                        `予定滞在日数：${result.stayDays}日間（入国翌日の00:00から起算）。30日以内の上限に収まっています。`,
                        `예정 체류 ${result.stayDays}일(입국 다음 날 00:00부터 기산). 30일 허용 한도 이내입니다.`,
                      )}
                    </p>
                  ) : (
                    <div className="mt-1.5 space-y-2">
                      {result.startParts && result.deadlineParts && (
                        <div className="grid gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 sm:grid-cols-3">
                          <div>
                            <div className="text-xs text-slate-500">
                              {tr("240h Clock Starts", "240 小时起算零点", "240時間カウント開始", "240시간 기산 시점")}
                            </div>
                            <div className="font-bold text-slate-900">{fmtDate(result.startParts, lang)} 00:00</div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500">
                              {tr("Hard Exit Deadline", "最晚过边检出境截止", "最終出国期限", "최종 출국 마감 시각")}
                            </div>
                            <div className="font-bold text-red-600">{fmtDate(result.deadlineParts, lang)} 23:59:59</div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500">
                              {tr("Actual Max Hours in China", "实际最长在华总小时数", "実質的な最大滞在可能時間", "실제 최대 체류 가능 시간")}
                            </div>
                            <div className="font-bold text-slate-900">
                              {result.actualMaxHours.toFixed(1)} {tr("hours", "小时", "時間", "시간")}
                            </div>
                          </div>
                        </div>
                      )}
                      {result.overstayHours > 0 ? (
                        <p className="font-medium text-red-700">
                          {tr(
                            `OVERSTAY ALERT: Your planned departure exceeds the legal 240-hour deadline by ${result.overstayHours.toFixed(1)} hours! Move your flight earlier or apply for an L visa.`,
                            `超时警报：您的计划离境时刻超出 240 小时法定截止时间 ${result.overstayHours.toFixed(1)} 小时！请提前离境航班或改办 L 签。`,
                            `超過警告：出国予定時刻が法定240時間期限を ${result.overstayHours.toFixed(1)} 時間オーバーしています！出国便を早めるか、観光ビザ（Lビザ）を取得してください。`,
                            `초과 경고: 출국 예정 시각이 법정 240시간 기한을 ${result.overstayHours.toFixed(1)}시간 초과합니다! 출국편을 앞당기거나 관광(L) 비자를 발급받으세요.`,
                          )}
                        </p>
                      ) : (
                        <p className="text-emerald-800">
                          {tr(
                            `Within limit! You have ${result.remainingHours.toFixed(1)} hours of buffer before the 23:59:59 deadline.`,
                            `在允许时限内！距离 23:59:59 截止时刻还有 ${result.remainingHours.toFixed(1)} 小时余量。`,
                            `期限内です！23:59:59の最終期限まで ${result.remainingHours.toFixed(1)} 時間の余裕があります。`,
                            `허용 기한 이내입니다! 23:59:59 마감까지 ${result.remainingHours.toFixed(1)}시간의 여유가 있습니다.`,
                          )}
                        </p>
                      )}
                      <p className="text-xs text-slate-500">{tx(TRANSIT_EXAMPLE, lang)}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Gate 5: Ports & Restricted Spots */}
            <div
              className={`rounded-xl border p-4 ${
                result.check5Pass ? "border-emerald-200 bg-white" : "border-red-300 bg-red-50"
              }`}
            >
              <div className="flex items-start gap-2.5">
                <span className="text-base leading-6">{result.check5Pass ? "✅" : "❌"}</span>
                <div className="flex-1 text-sm">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <MapPin className="h-4 w-4 text-slate-500" />
                    {tr(
                      "Gate 5: Entry/Exit Ports & Allowed Areas Check",
                      "第五关：出入境口岸与省内禁区黑名单校验",
                      "第5関門：出入国口岸・滞在可能エリア確認",
                      "5단계: 출입국항 및 체류 허용 구역 확인",
                    )}
                  </div>

                  <div className="mt-1.5 space-y-2">
                    {/* Port checks */}
                    {result.channel !== "visa_free_30" && (
                      <div className="space-y-1">
                        <div className={result.entryOk ? "text-slate-700" : "font-medium text-red-700"}>
                          {result.entryOk ? "✅" : "❌"}{" "}
                          {tr("Entry Port:", "入境口岸：", "入国口岸：", "입국 출입국항:")}{" "}
                          {entryPortObj ? portLabel(entryPortObj) : entryPort}
                          {!result.entryOk &&
                            ` — ${tr(
                              "Not in the 65 official 240-hour transit ports!",
                              "不在官方 65 个 240 小时过境免签口岸名单内！",
                              "公式の240時間トランジット対象65口岸に含まれていません！",
                              "공식 240시간 경유 무비자 65개 출입국항에 포함되지 않습니다!",
                            )}`}
                        </div>
                        <div className={result.exitOk ? "text-slate-700" : "font-medium text-red-700"}>
                          {result.exitOk ? "✅" : "❌"}{" "}
                          {tr("Exit Port:", "出境口岸：", "出国口岸：", "출국 출입국항:")}{" "}
                          {exitPortObj ? portLabel(exitPortObj) : exitPort}
                          {!result.exitOk &&
                            ` — ${tr(
                              "Not in the 65 official ports or Guangdong exit-only bonus ports!",
                              "不在官方 65 个口岸或广东全省赴港澳出境特例名单内！",
                              "公式65口岸および広東省の香港・マカオ行き出国特例口岸に含まれていません！",
                              "공식 65개 출입국항 또는 광둥성 홍콩·마카오행 특례 출국항에 포함되지 않습니다!",
                            )}`}
                        </div>
                        {result.exitInGdSpecial && (
                          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2.5 text-xs text-emerald-900">
                            {tx(findProvince("guangdong")!.allowed, lang)}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Spot violations */}
                    {result.activeSpotViolations.length > 0 ? (
                      <div className="space-y-2 pt-1">
                        {result.activeSpotViolations.map((s) => (
                          <div key={s.id} className="rounded-lg border border-red-200 bg-white p-3">
                            <div className="flex items-center gap-1.5 font-bold text-red-700">
                              <ShieldAlert className="h-4 w-4 shrink-0" />
                              {tx(s.name, lang)} ({tx(s.area, lang)})
                            </div>
                            {s.warning && <p className="mt-1 text-xs text-red-800">{tx(s.warning, lang)}</p>}
                            {s.alt && <p className="mt-1 text-xs text-slate-600">{tx(s.alt, lang)}</p>}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-slate-600">
                        {tr(
                          "All selected destinations are permitted under your matched entry channel.",
                          "您勾选的所有目的地均在当前免签通道的允许范围内。",
                          "選択した目的地はすべて、今回の入国枠で訪問可能です。",
                          "선택하신 모든 방문지가 현재 무비자 경로의 허용 범위 안에 있습니다.",
                        )}
                      </p>
                    )}

                    {/* Info note if Xinjiang is selected on 30-day */}
                    {result.channel === "visa_free_30" && selectedSpots.includes("xinjiang") && (
                      <div className="rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-900">
                        {tx(BLACKLIST_SPOTS.find((s) => s.id === "xinjiang")!.alt!, lang)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Restricted Provinces Quick Reference */}
      <details className="rounded-xl border border-slate-200 bg-white p-4">
        <summary className="cursor-pointer text-sm font-bold text-slate-900">
          {tr(
            "Reference: The 6 Partially Restricted Provinces under 240-Hour Transit (Sichuan, Yunnan, Guangxi, Shanxi, Jiangxi, Heilongjiang)",
            "附表：240 小时过境免签 6 个「仅限部分城市」省份对照（四川、云南、广西、山西、江西、黑龙江）",
            "参考：240時間トランジットで一部都市のみ許可の6省（四川・雲南・広西・山西・江西・黒竜江）",
            "참고: 240시간 경유 무비자 '일부 도시만 허용' 6개 성 (쓰촨·윈난·광시·산시·장시·헤이룽장)",
          )}
        </summary>
        <div className="mt-3 space-y-2.5 text-xs">
          {PROVINCES.filter((p) => p.restricted).map((p) => (
            <div key={p.id} className="rounded-lg border border-slate-100 bg-slate-50 p-3">
              <div className="font-bold text-slate-900">{tx(p.name, lang)}</div>
              <p className="mt-1 text-emerald-800">✅ {tx(p.allowed, lang)}</p>
              {p.forbidden && <p className="mt-1 text-red-700">❌ {tx(p.forbidden, lang)}</p>}
            </div>
          ))}
        </div>
      </details>

      <AffiliateBox id="tripFlights" lang={lang} />
    </div>
  );
}
