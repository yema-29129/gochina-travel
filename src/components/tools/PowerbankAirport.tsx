"use client";

import { useState } from "react";
import { AlertTriangle, BatteryCharging, CheckCircle2, Plane, ShieldX, Clock } from "lucide-react";
import { Lang, L, t4, tx } from "@/lib/i18n";
import { PreFlightGearCard } from "@/components/PreFlightGearCard";
import { AffiliateBox } from "@/components/AffiliateBox";

type TransportType = "intl_only" | "domestic" | "hsr_only" | "hk_macau";
type CccStatus = "yes" | "no" | "unreadable";
type AirportPairId = "shanghai" | "chengdu" | "beijing";

interface AirportPair {
  id: AirportPairId;
  label: L;
  codes: string;
  distance: L;
  immigMin: number;
  baggageMin: number;
  crossCityMin: number;
  crossCityNote: L;
  cutoffMin: number;
  bufferMin: number;
  minSafeHours: number;
  dangerBelowHours: number;
  recommendedText: L;
}

const AIRPORT_PAIRS: AirportPair[] = [
  {
    id: "shanghai",
    label: t4(
      "Shanghai: Pudong (PVG) ↔ Hongqiao (SHA)",
      "上海：浦东（PVG）↔ 虹桥（SHA）",
      "上海：浦東（PVG）↔ 虹橋（SHA）",
      "상하이: 푸둥(PVG) ↔ 훙차오(SHA)",
    ),
    codes: "PVG ↔ SHA",
    distance: t4(
      "~55 km across Shanghai",
      "横跨上海约 55 公里",
      "上海市内を横断 約55km",
      "상하이 도심 횡단 약 55km",
    ),
    immigMin: 45,
    baggageMin: 30,
    crossCityMin: 55,
    crossCityNote: t4(
      "Airport Link Line express train (~40 min ride + 15 min wait/walk)",
      "市域机场联络线快铁（约 40 分钟车程 + 15 分钟候车步行）",
      "市域機場連絡線（乗車約40分＋待ち時間・徒歩約15分）",
      "공항연결선 급행열차 (탑승 약 40분 + 대기·도보 약 15분)",
    ),
    cutoffMin: 45,
    bufferMin: 45,
    minSafeHours: 4.5,
    dangerBelowHours: 3.5,
    recommendedText: t4(
      "At least 4.5–5 hours recommended (below 3.5 hours = very high risk of missing your flight).",
      "建议至少预留 4.5–5 小时以上（低于 3.5 小时极高概率误机）。",
      "最低4.5〜5時間以上の乗り継ぎ時間を推奨（3.5時間未満は乗り遅れリスクが極めて高いです）。",
      "최소 4.5~5시간 이상 권장 (3.5시간 미만은 비행기를 놓칠 위험이 매우 높습니다).",
    ),
  },
  {
    id: "chengdu",
    label: t4(
      "Chengdu: Tianfu (TFU) ↔ Shuangliu (CTU)",
      "成都：天府（TFU）↔ 双流（CTU）",
      "成都：天府（TFU）↔ 双流（CTU）",
      "청두: 톈푸(TFU) ↔ 솽류(CTU)",
    ),
    codes: "TFU ↔ CTU",
    distance: t4(
      "~70 km between airports",
      "两机场相距近 70 公里",
      "両空港間は約70km",
      "두 공항 간 거리 약 70km",
    ),
    immigMin: 45,
    baggageMin: 30,
    crossCityMin: 65,
    crossCityNote: t4(
      "Metro Line 18 → Line 19 direct express (~50–65 min + walking/waiting)",
      "地铁 18 号线换 19 号线直快车（约 50–65 分钟 + 换乘候车）",
      "地下鉄18号線→19号線快速直通（約50〜65分＋乗り換え・待ち時間）",
      "지하철 18호선 → 19호선 직통 급행 (약 50~65분 + 환승·대기)",
    ),
    cutoffMin: 45,
    bufferMin: 45,
    minSafeHours: 5.0,
    dangerBelowHours: 4.0,
    recommendedText: t4(
      "At least 5–5.5 hours recommended (below 4 hours = high risk of missing your flight).",
      "建议至少预留 5–5.5 小时以上（低于 4 小时高概率误机）。",
      "最低5〜5.5時間以上の乗り継ぎ時間を推奨（4時間未満は乗り遅れリスクが高いです）。",
      "최소 5~5.5시간 이상 권장 (4시간 미만은 비행기를 놓칠 위험이 높습니다).",
    ),
  },
  {
    id: "beijing",
    label: t4(
      "Beijing: Daxing (PKX) ↔ Capital (PEK)",
      "北京：大兴（PKX）↔ 首都（PEK）",
      "北京：大興（PKX）↔ 首都（PEK）",
      "베이징: 다싱(PKX) ↔ 서우두(PEK)",
    ),
    codes: "PKX ↔ PEK",
    distance: t4(
      "~85 km north–south across Beijing",
      "南北纵跨整个北京市近 85 公里",
      "北京市内を南北に縦断 約85km",
      "베이징 남북 종단 약 85km",
    ),
    immigMin: 50,
    baggageMin: 35,
    crossCityMin: 110,
    crossCityNote: t4(
      "Daxing Express + city metro transfer + Capital Airport Express, or taxi (~90–120 min)",
      "大兴机场线 + 市区地铁换乘 + 首都机场线，或打车（约 90–120 分钟）",
      "大興空港線＋市内地下鉄乗換＋首都空港線、またはタクシー（約90〜120分）",
      "다싱공항선 + 시내 지하철 환승 + 서우두공항선, 또는 택시 (약 90~120분)",
    ),
    cutoffMin: 45,
    bufferMin: 45,
    minSafeHours: 6.0,
    dangerBelowHours: 4.5,
    recommendedText: t4(
      "At least 6 hours recommended (below 4.5 hours = very high risk of missing your flight).",
      "建议至少预留 6 小时以上（低于 4.5 小时极高概率误机）。",
      "最低6時間以上の乗り継ぎ時間を推奨（4.5時間未満は乗り遅れリスクが極めて高いです）。",
      "최소 6시간 이상 권장 (4.5시간 미만은 비행기를 놓칠 위험이 매우 높습니다).",
    ),
  },
];

const U = {
  partA: t4(
    "Part A: Will My Power Bank Be Confiscated? (3-Step CCC Checker)",
    "子工具 A：我的充电宝在中国会被没收吗？（3 步 CCC 自检）",
    "ツールA：モバイルバッテリーは没収される？（3ステップCCCチェック）",
    "도구 A: 내 보조배터리, 중국에서 압수될까? (3단계 CCC 자가진단)",
  ),
  step1: t4(
    "Step 1 — What transport will you take in China?",
    "第 1 步——你在中国要坐哪种交通工具？",
    "ステップ1：中国国内で利用する交通機関は？",
    "1단계 — 중국에서 어떤 교통수단을 이용하나요?",
  ),
  tIntl: t4(
    "International Flight Entering China (No domestic leg)",
    "国际航班入境中国（不含境内国内段）",
    "国際線で中国入国（中国国内線なし）",
    "국제선 중국 입국 (중국 국내선 미이용)",
  ),
  tDom: t4(
    "China Domestic Flight / Domestic Transit",
    "中国国内航班 / 境内转机",
    "中国国内線 / 国内線乗り継ぎ",
    "중국 국내선 / 국내선 환승",
  ),
  tHsr: t4(
    "China High-Speed Rail (HSR) Only",
    "中国高铁 / 动车（不坐国内飞机）",
    "中国高速鉄道（新幹線）のみ",
    "중국 고속철도(HSR)만 이용",
  ),
  tHkMacau: t4(
    "Hong Kong / Macau Transit",
    "香港 / 澳门机场中转",
    "香港・マカオ空港での乗り継ぎ",
    "홍콩 / 마카오 공항 경유",
  ),
  rescueTitle: t4(
    "Stopped at Security? 3-Step Rescue Plan",
    "安检被拦 3 步救援方案（别白白扔掉！）",
    "保安検査で止められた時の3ステップ対処法",
    "보안검색에서 걸렸을 때 3단계 대처 방법",
  ),
  step2: t4(
    "Step 2 — Does your power bank have a clear oval CCC logo?",
    "第 2 步——充电宝外壳是否清晰印有椭圆形 CCC 标志？",
    "ステップ2：本体に楕円形の「CCC」マークが鮮明に印字されていますか？",
    "2단계 — 보조배터리에 타원형 CCC 인증 마크가 선명하게 찍혀 있나요?",
  ),
  cccYes: t4(
    "Yes — clear oval CCC logo printed",
    "有——清晰印有椭圆形 CCC 标志",
    "あり（楕円形のCCCマークがはっきり読める）",
    "있음 — 타원형 CCC 마크가 선명함",
  ),
  cccNo: t4(
    "No — bought overseas (only CE / FCC / UL)",
    "没有——海外购买（只有 CE / FCC / UL 标志）",
    "なし（日本・海外で購入／PSE・CE・FCC・ULのみ）",
    "없음 — 한국/해외 구매 (KC·CE·FCC·UL 마크만 있음)",
  ),
  cccBad: t4(
    "Scratched off / Unreadable",
    "字迹磨损 / 看不清参数",
    "印字がかすれて読めない・容量表記がない",
    "글씨가 지워짐 / 용량 표기 판독 불가",
  ),
  compareLeft: t4(
    "Overseas marks (NOT accepted on China domestic flights)",
    "海外常见标志（中国国内航班不认可）",
    "海外・日本の認証マーク（中国国内線では不可）",
    "해외 인증 마크 (중국 국내선 미인정)",
  ),
  compareRight: t4(
    "China Compulsory Certification (Required for domestic flights)",
    "中国强制性产品认证（国内航班必备）",
    "中国強制認証 CCCマーク（中国国内線で必須）",
    "중국 강제인증(CCC) 마크 (국내선 탑승 필수)",
  ),
  step3: t4(
    "Step 3 — Power bank capacity (mAh & cell voltage)",
    "第 3 步——充电宝容量参数（mAh 与电芯电压）",
    "ステップ3：バッテリー容量（mAh）と定格電圧（V）",
    "3단계 — 보조배터리 용량(mAh) 및 셀 전압(V)",
  ),
  mahLabel: t4("Capacity (mAh)", "容量（mAh）", "容量（mAh）", "용량 (mAh)"),
  voltLabel: t4("Nominal Cell Voltage (V)", "标称电芯电压（V）", "定格セル電圧（V）", "정격 셀 전압 (V)"),
  voltHint: t4(
    "Default is 3.7V (internal battery cell voltage). Do NOT use the 5V USB output voltage!",
    "默认 3.7V（内部电芯电压）。注意不要误看成 USB 输出口电压 5V！",
    "標準は 3.7V（内蔵セルの電圧）です。USB出力の 5V と間違えないようご注意ください。",
    "기본값은 3.7V(내부 배터리 셀 전압)입니다. USB 출력 전압인 5V와 혼동하지 마세요!",
  ),
  energyLabel: t4("Calculated Rated Energy", "计算额定能量", "計算された定格電力量", "계산된 정격 에너지"),
  partB: t4(
    "Part B: Same-City Airport Transfer Time Calculator",
    "子工具 B：同城双机场转机最小安全时间计算器",
    "ツールB：同一都市・異空港乗り継ぎ 必要時間シミュレーター",
    "도구 B: 같은 도시 다른 공항 환승 최소 안전시간 계산기",
  ),
  partBIntro: t4(
    "Shanghai, Chengdu and Beijing each have two major airports far apart. Check if your layover is safe before booking.",
    "上海、成都和北京各有两个相距很远的大型机场。订票前先算清你的转机时间够不够。",
    "上海・成都・北京には互いに大きく離れた2つの主要空港があります。航空券を予約する前に乗り継ぎ時間が足りるか確認しましょう。",
    "상하이·청두·베이징에는 서로 멀리 떨어진 대형 공항이 2곳씩 있습니다. 항공권 예매 전 환승 시간이 충분한지 미리 계산해 보세요.",
  ),
  pairLabel: t4("Select airport transfer pair", "选择跨场转机机场组合", "乗り継ぎ空港の組み合わせを選択", "환승할 공항 조합 선택"),
  layoverLabel: t4("Your scheduled layover time (hours)", "你预留的转机总时间（小时）", "予定している乗り継ぎ時間（時間）", "예정된 총 환승 시간 (시간)"),
  breakdownTitle: t4("Minimum Safe Time Breakdown (T_min)", "最短安全时间拆解（T_min）", "最低限必要な時間の内訳（T_min）", "최소 안전시간 상세 내역 (T_min)"),
  immig: t4("Immigration & border control", "入境边检", "入国審査", "입국 심사"),
  baggage: t4("Baggage claim", "提取行李", "受託手荷物の受け取り", "수하물 수취"),
  cross: t4("Cross-city airport transfer", "跨机场交通与候车步行", "空港間移動（待ち時間・徒歩含む）", "공항 간 이동 (대기·도보 포함)"),
  cutoff: t4("Next flight check-in cutoff", "下程人工柜台截载", "次便チェックイン締切", "다음 항공편 체크인 마감"),
  buffer: t4("Safety buffer", "防延误缓冲时间", "遅延対策の余裕時間", "지연 대비 여유 시간"),
  totalMin: t4("Calculated minimum (T_min)", "计算最短耗时（T_min）", "算出された最低必要時間（T_min）", "계산된 최소 소요 시간 (T_min)"),
  hoursUnit: t4("hours", "小时", "時間", "시간"),
  minsUnit: t4("min", "分钟", "分", "분"),
};

export default function PowerbankAirport({ lang }: { lang: Lang }) {
  const T = (l: L) => tx(l, lang);

  // Sub-tool A state
  const [transport, setTransport] = useState<TransportType>("domestic");
  const [ccc, setCcc] = useState<CccStatus>("no");
  const [mah, setMah] = useState<string>("20000");
  const [volt, setVolt] = useState<string>("3.7");

  // Sub-tool B state
  const [pairId, setPairId] = useState<AirportPairId>("shanghai");
  const [layover, setLayover] = useState<number>(4);

  const mahNum = Math.max(0, Number(mah) || 0);
  const voltNum = Math.max(0, Number(volt) || 0);
  const wh = (mahNum * voltNum) / 1000;

  // Evaluate power bank verdict
  type Verdict = { tone: "red" | "amber" | "green"; title: L; body: L; tip?: L };
  let verdict: Verdict;

  if (ccc === "unreadable") {
    verdict = {
      tone: "red",
      title: t4(
        "CONFISCATED — Unreadable Capacity / Markings",
        "100% 没收——参数磨损模糊不清",
        "没収確実 — 容量・仕様の印字が判読不可",
        "100% 압수 — 용량 및 표기 판독 불가",
      ),
      body: t4(
        "Whether on a domestic or international flight, any power bank with scratched-off or unreadable capacity markings is 100% confiscated at Chinese airport security. High-speed trains also require clear markings.",
        "无论国内还是国际航班，参数模糊不清或字迹磨损的充电宝在中国机场安检 100% 当场没收！高铁同样要求标志清晰。",
        "国際線・国内線を問わず、容量表記がかすれたり消えたりしているモバイルバッテリーは中国の空港保安検査で100%没収されます。高速鉄道でも鮮明な印字が必要です。",
        "국제선·국내선 모두 용량이나 사양 표기가 지워져 읽을 수 없는 보조배터리는 중국 공항 보안검색에서 100% 압수됩니다. 고속철도 역시 선명한 표기가 필요합니다.",
      ),
    };
  } else if (wh > 160) {
    verdict = {
      tone: "red",
      title: t4(
        `PROHIBITED (${wh.toFixed(1)} Wh > 160 Wh)`,
        `严禁携带登机（${wh.toFixed(1)} Wh > 160 Wh）`,
        `持ち込み禁止（${wh.toFixed(1)} Wh > 160 Wh）`,
        `반입 금지 (${wh.toFixed(1)} Wh > 160 Wh)`,
      ),
      body: t4(
        "Power banks over 160 Wh are strictly banned on all flights (carry-on and checked) and on Chinese high-speed trains (limit 100 Wh).",
        "超过 160 Wh 的充电宝严禁携带登机（随身和托运均不可），也不能带上中国高铁（上限 100 Wh）。",
        "160Whを超えるモバイルバッテリーは、すべての航空便で機内持ち込み・預け入れともに厳禁です。中国の高速鉄道（上限100Wh）にも持ち込めません。",
        "160Wh를 초과하는 보조배터리는 모든 항공편(기내·위탁 모두)에서 반입이 엄격히 금지되며, 중국 고속철도(한도 100Wh)에도 반입할 수 없습니다.",
      ),
    };
  } else if (wh > 100) {
    if (transport === "hsr_only") {
      verdict = {
        tone: "red",
        title: t4(
          `NOT ALLOWED ON HIGH-SPEED TRAINS (${wh.toFixed(1)} Wh > 100 Wh)`,
          `不可带上高铁（${wh.toFixed(1)} Wh > 100 Wh）`,
          `高速鉄道への持ち込み不可（${wh.toFixed(1)} Wh > 100 Wh）`,
          `고속철도 반입 불가 (${wh.toFixed(1)} Wh > 100 Wh)`,
        ),
        body: t4(
          "Chinese high-speed trains limit a single power bank to 100 Wh (≈27,000 mAh at 3.7V). A power bank over 100 Wh will be stopped at station security.",
          "中国高铁规定单块充电宝不得超过 100 Wh（3.7V 下约 27,000 mAh）。超过 100 Wh 无法通过火车站安检。",
          "中国の高速鉄道では、モバイルバッテリー1個あたりの上限が100Wh（3.7V換算で約27,000mAh）と定められています。100Wh超は駅の保安検査で止められます。",
          "중국 고속철도는 보조배터리 1개당 100Wh(3.7V 기준 약 27,000mAh) 이하로 제한합니다. 100Wh를 초과하면 기차역 보안검색을 통과할 수 없습니다.",
        ),
      };
    } else {
      verdict = {
        tone: "amber",
        title: t4(
          `REQUIRES AIRLINE APPROVAL (${wh.toFixed(1)} Wh: 100–160 Wh)`,
          `需航空公司书面批准（${wh.toFixed(1)} Wh：100–160 Wh）`,
          `航空会社の事前承認が必要（${wh.toFixed(1)} Wh：100〜160 Wh）`,
          `항공사 사전 승인 필요 (${wh.toFixed(1)} Wh: 100~160 Wh)`,
        ),
        body: t4(
          "Power banks between 100 Wh and 160 Wh require written approval from the airline check-in counter (max 2 units) — very inconvenient and not recommended. Also note: domestic flights still require a clear CCC logo, and high-speed trains ban >100 Wh.",
          "100 Wh 至 160 Wh 的充电宝需要航空公司柜台书面批准（限带 2 块），极度麻烦，不建议携带！另请注意：国内航班仍要求清晰 CCC 标志，且高铁禁止超过 100 Wh。",
          "100Wh〜160Whのモバイルバッテリーはチェックインカウンターで航空会社の書面承認が必要（最大2個まで）となり大変手間がかかるためおすすめしません。なお中国国内線ではCCCマークも必須、高速鉄道は100Wh超が持ち込み不可です。",
          "100Wh~160Wh 보조배터리는 항공사 카운터의 서면 승인이 필요해(최대 2개) 매우 번거로우므로 지참을 권장하지 않습니다. 또한 중국 국내선은 CCC 마크가 필수이며, 고속철도는 100Wh 초과 반입이 금지됩니다.",
        ),
      };
    }
  } else if (transport === "domestic" && ccc === "no") {
    verdict = {
      tone: "red",
      title: t4(
        "CONFISCATION ALERT — No CCC Logo on Domestic Flight!",
        "没收预警——无 CCC 标志严禁带上国内航班！",
        "没収注意 — CCCマークなしは中国国内線持ち込み禁止！",
        "압수 주의 — CCC 마크 없는 보조배터리는 국내선 반입 금지!",
      ),
      body: t4(
        "Under mandatory CAAC rules, China domestic flights require ≤ 100 Wh in carry-on PLUS a clear oval CCC logo (and non-recalled batch). Even overseas Anker or Apple MagSafe battery packs WILL be confiscated at domestic security when flying e.g. Shanghai → Xi'an or Chengdu.",
        "根据中国民航局强制规定，中国国内航班/国内中转除需 ≤ 100 Wh 且随身携带外，外壳必须清晰印有椭圆形 CCC 标志且非召回批次！哪怕是海外版 Anker 或 MagSafe 磁吸充电宝，在国内段安检也会被当场没收。",
        "中国民用航空局（CAAC）の規定により、中国国内線では100Wh以下・機内持ち込みに加え、本体に鮮明な楕円形CCCマーク（リコール対象外）が必須です。日本・海外版のAnkerやMagSafeバッテリーでも国内線保安検査でその場で没収されます。",
        "중국 민용항공국(CAAC) 규정에 따라 중국 국내선은 100Wh 이하·기내 반입 조건 외에 선명한 타원형 CCC 마크(리콜 대상 제외)가 필수입니다. 해외판 Anker나 맥세이프(MagSafe) 보조배터리도 국내선 보안검색에서 현장 압수됩니다.",
      ),
      tip: t4(
        "Smart fix: Leave pricey non-CCC power banks at home. Rent shared power banks everywhere in China via Alipay, or buy a CCC-marked backup at Xiaomi Store / convenience store (~¥79–¥129).",
        "省钱解法：贵重无 CCC 充电宝留在家中！落地中国随处可用支付宝租借共享充电宝，或在小米之家/便利店花 ¥79–¥129 买一块带 CCC 标的国产快充电源。",
        "賢い対策：高価なCCCなしバッテリーは自宅に置いていきましょう。中国では街中のシェアバッテリーをAlipayで気軽に借りられ、Xiaomi StoreやコンビニでCCC認証品（79〜129元）もすぐ買えます。",
        "현명한 해결책: 비싼 무CCC 보조배터리는 집에 두고 오세요. 중국에서는 알리페이로 공유 보조배터리를 어디서나 대여하거나 샤오미 스토어·편의점에서 CCC 인증 제품(79~129위안)을 쉽게 살 수 있습니다.",
      ),
    };
  } else if (transport === "hsr_only") {
    verdict = {
      tone: "green",
      title: t4(
        `ALLOWED ON HIGH-SPEED TRAINS (${wh.toFixed(1)} Wh ≤ 100 Wh — NO CCC CHECK)`,
        `可放心带上中国高铁（${wh.toFixed(1)} Wh ≤ 100 Wh · 高铁不查 CCC）`,
        `中国高速鉄道に持ち込みOK（${wh.toFixed(1)} Wh ≤ 100 Wh・CCC確認なし）`,
        `중국 고속철도 반입 가능 (${wh.toFixed(1)} Wh ≤ 100 Wh · CCC 미단속)`,
      ),
      body: t4(
        "Do NOT throw your overseas power bank away! Chinese high-speed trains (HSR) do NOT check for the CCC logo—any clearly labeled power bank ≤ 100 Wh passes railway station security smoothly.",
        "千万别白扔！中国高铁不查 CCC 标志，只要参数清晰且不超过 100 Wh，海外版充电宝可以顺利通过火车站安检。",
        "絶対に捨てないでください！中国の高速鉄道（新幹線）はCCCマークの有無を審査しません。印字が鮮明で100Wh以下なら海外製バッテリーもそのまま通過できます。",
        "절대 버리지 마세요! 중국 고속철도(HSR)는 CCC 마크를 검사하지 않습니다. 용량 표기가 선명하고 100Wh 이하라면 해외 보조배터리도 그대로 통과합니다.",
      ),
    };
  } else if (transport === "hk_macau") {
    verdict = {
      tone: "green",
      title: t4(
        `ALLOWED IN HONG KONG / MACAU TRANSIT (${wh.toFixed(1)} Wh ≤ 100 Wh)`,
        `香港 / 澳门中转可随身携带（${wh.toFixed(1)} Wh ≤ 100 Wh）`,
        `香港・マカオ乗り継ぎOK（${wh.toFixed(1)} Wh ≤ 100 Wh）`,
        `홍콩 / 마카오 경유 기내 반입 가능 (${wh.toFixed(1)} Wh ≤ 100 Wh)`,
      ),
      body: t4(
        "Hong Kong (HKG) and Macau (MFM) airports follow standard ICAO international aviation rules: ≤ 100 Wh in carry-on luggage only, with no Mainland CCC logo check. (Note: if you later fly a Mainland domestic flight, CCC rules apply there.)",
        "香港与澳门机场遵循国际民航（ICAO）通用规则：≤ 100 Wh 随身携带即可，不查内地 CCC 标志。（注意：若后续在内地转乘国内航班，仍须符合 CCC 规定。）",
        "香港（HKG）・マカオ（MFM）空港は国際民間航空（ICAO）基準が適用されるため、100Wh以下の機内持ち込みでOK（中国本土のCCCマーク不要）。ただし中国本土の国内線に乗る場合はCCCが必要です。",
        "홍콩(HKG)·마카오(MFM) 공항은 국제민간항공(ICAO) 규정을 따르므로 100Wh 이하 기내 반입이 가능하며 중국 본토 CCC 마크를 요구하지 않습니다. (단, 이후 중국 본토 국내선을 타면 CCC 규정 적용)"
      ),
    };
  } else if (transport === "intl_only") {
    verdict = {
      tone: "green",
      title: t4(
        `ALLOWED IN CARRY-ON (${wh.toFixed(1)} Wh ≤ 100 Wh)`,
        `可随身带上国际航班（${wh.toFixed(1)} Wh ≤ 100 Wh）`,
        `国際線の機内持ち込みOK（${wh.toFixed(1)} Wh ≤ 100 Wh）`,
        `국제선 기내 반입 가능 (${wh.toFixed(1)} Wh ≤ 100 Wh)`,
      ),
      body: t4(
        "Allowed in your carry-on bag (NEVER in checked luggage). Just remember: if you later add any China domestic flight leg, a power bank without a CCC logo will be stopped.",
        "可放入随身行李携带登机（严禁托运）。请记住：如果你后续临时增加任何中国境内国内航班，无 CCC 标志的充电宝会被拦截。",
        "機内持ち込み手荷物として持ち込めます（預け入れ荷物には絶対に入れないでください）。なお、後から中国国内線を追加する場合はCCCマークがないと没収対象になる点にご注意ください。",
        "기내 수하물로 반입할 수 있습니다(위탁 수하물 절대 금지). 단, 추후 중국 국내선 일정을 추가하게 되면 CCC 마크가 없는 경우 압수될 수 있으니 유의하세요.",
      ),
    };
  } else {
    verdict = {
      tone: "green",
      title: t4(
        `ALLOWED ON DOMESTIC FLIGHTS (${wh.toFixed(1)} Wh + CCC)`,
        `可带上国内航班（${wh.toFixed(1)} Wh + CCC 标志）`,
        `中国国内線の機内持ち込みOK（${wh.toFixed(1)} Wh＋CCCマーク）`,
        `중국 국내선 기내 반입 가능 (${wh.toFixed(1)} Wh + CCC 마크)`,
      ),
      body: t4(
        "Your power bank is ≤ 100 Wh and has a clear CCC logo. Keep it in your carry-on bag only (never in checked luggage).",
        "你的充电宝不超过 100 Wh 且有清晰的 CCC 标志。请务必随身携带登机（严禁放入托运行李）。",
        "100Wh以下でCCCマークも鮮明なため問題なく持ち込めます。必ず機内持ち込み手荷物に入れ、預け入れ荷物には入れないでください。",
        "100Wh 이하이고 CCC 마크도 선명해 기내 반입이 가능합니다. 반드시 기내 수하물로 휴대하시고 위탁 수하물에는 넣지 마세요.",
      ),
    };
  }

  // Sub-tool B calculation
  const pair = AIRPORT_PAIRS.find((p) => p.id === pairId) ?? AIRPORT_PAIRS[0];
  const totalMin = pair.immigMin + pair.baggageMin + pair.crossCityMin + pair.cutoffMin + pair.bufferMin;
  const totalHours = totalMin / 60;

  let transferTone: "red" | "amber" | "green" = "green";
  let transferHeadline: L;
  if (layover < pair.dangerBelowHours) {
    transferTone = "red";
    transferHeadline = t4(
      `DANGER (${layover} h) — Very high chance of missing your flight!`,
      `极高风险（${layover} 小时）——极大概率误机！`,
      `危険（${layover}時間）— 乗り遅れる可能性が極めて高いです！`,
      `위험 (${layover}시간) — 비행기를 놓칠 확률이 매우 높습니다!`,
    );
  } else if (layover < pair.minSafeHours) {
    transferTone = "amber";
    transferHeadline = t4(
      `TIGHT (${layover} h) — Any flight delay or long immigration queue could make you miss it.`,
      `偏紧（${layover} 小时）——一旦航班晚点或边检排长队就可能误机。`,
      `ややタイト（${layover}時間）— 遅延や入国審査の混雑があると乗り遅れる恐れがあります。`,
      `촉박함 (${layover}시간) — 항공편 지연이나 입국심사 대기열이 길어지면 놓칠 수 있습니다.`,
    );
  } else {
    transferTone = "green";
    transferHeadline = t4(
      `SAFE (${layover} h) — Enough time for immigration, cross-city transfer and check-in.`,
      `安全（${layover} 小时）——足够完成入境、跨机场交通和下程值机。`,
      `安心（${layover}時間）— 入国審査・空港間移動・次便チェックインまで十分に間に合います。`,
      `안전 (${layover}시간) — 입국심사, 공항 간 이동, 다음 항공편 체크인까지 충분합니다.`,
    );
  }

  const toneStyle = {
    red: "border-red-300 bg-red-50 text-red-900",
    amber: "border-amber-300 bg-amber-50 text-amber-900",
    green: "border-emerald-300 bg-emerald-50 text-emerald-900",
  };

  const radioBtn = (active: boolean) =>
    `rounded-lg border px-3.5 py-2.5 text-left text-sm transition ${
      active ? "border-red-500 bg-red-50 font-semibold text-red-800" : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
    }`;

  return (
    <div className="space-y-10">
      {/* Sub-tool A: Power Bank CCC Checker */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
          <BatteryCharging className="h-5 w-5 text-red-600" /> {T(U.partA)}
        </h2>

        {/* Step 1 */}
        <div className="mt-5">
          <label className="mb-2 block text-sm font-bold text-slate-800">{T(U.step1)}</label>
          <div className="grid gap-2 sm:grid-cols-2">
            {(
              [
                ["intl_only", U.tIntl],
                ["domestic", U.tDom],
                ["hsr_only", U.tHsr],
                ["hk_macau", U.tHkMacau],
              ] as const
            ).map(([val, lbl]) => (
              <button key={val} type="button" onClick={() => setTransport(val)} className={`min-h-[44px] ${radioBtn(transport === val)}`}>
                {T(lbl)}
              </button>
            ))}
          </div>
        </div>

        {/* Step 2 + Visual Comparison */}
        <div className="mt-6">
          <label className="mb-2 block text-sm font-bold text-slate-800">{T(U.step2)}</label>

          {/* Simple SVG/CSS Comparison of CE/FCC vs Oval CCC */}
          <div className="mb-3 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
            <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-3 text-center">
              <div className="flex flex-wrap items-center justify-center gap-2.5 text-slate-700">
                <span className="font-sans text-xl font-extrabold tracking-widest">CE</span>
                <span className="rounded border-2 border-slate-700 px-1.5 py-0.5 text-base font-black">FC</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-700 text-xs font-black">UL</span>
                <span className="rounded border-2 border-slate-700 px-1.5 py-0.5 text-sm font-black">KC</span>
                <span className="rounded-full border-2 border-slate-700 px-2 py-0.5 text-xs font-black">PSE</span>
              </div>
              <span className="mt-2 text-xs text-slate-500">{T(U.compareLeft)}</span>
            </div>
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-emerald-400 bg-emerald-50/40 p-3 text-center">
              <svg viewBox="0 0 120 64" className="h-11 w-24" aria-label="CCC certification mark">
                <ellipse cx="60" cy="32" rx="52" ry="26" fill="none" stroke="#0f172a" strokeWidth="4" />
                <text x="60" y="41" textAnchor="middle" fontFamily="sans-serif" fontWeight="900" fontSize="28" fill="#0f172a" letterSpacing="2">
                  CCC
                </text>
              </svg>
              <span className="mt-1 text-xs font-medium text-emerald-800">{T(U.compareRight)}</span>
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-3">
            {(
              [
                ["yes", U.cccYes],
                ["no", U.cccNo],
                ["unreadable", U.cccBad],
              ] as const
            ).map(([val, lbl]) => (
              <button key={val} type="button" onClick={() => setCcc(val)} className={radioBtn(ccc === val)}>
                {T(lbl)}
              </button>
            ))}
          </div>
        </div>

        {/* Step 3 */}
        <div className="mt-6">
          <label className="mb-2 block text-sm font-bold text-slate-800">{T(U.step3)}</label>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <span className="mb-1 block text-xs font-medium text-slate-600">{T(U.mahLabel)}</span>
              <input
                type="number"
                min={0}
                step={1000}
                value={mah}
                onChange={(e) => setMah(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-red-500 focus:outline-none"
              />
            </div>
            <div>
              <span className="mb-1 block text-xs font-medium text-slate-600">{T(U.voltLabel)}</span>
              <input
                type="number"
                min={0}
                step={0.1}
                value={volt}
                onChange={(e) => setVolt(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-red-500 focus:outline-none"
              />
            </div>
            <div className="flex flex-col justify-center rounded-lg bg-slate-100 px-4 py-2">
              <span className="text-xs text-slate-500">{T(U.energyLabel)}</span>
              <span className="text-xl font-extrabold text-slate-900">{wh.toFixed(1)} Wh</span>
              <span className="text-[11px] text-slate-500">
                ({mahNum} × {voltNum}V) ÷ 1000
              </span>
            </div>
          </div>
          <p className="mt-2 text-xs text-slate-500">{T(U.voltHint)}</p>
        </div>

        {/* Verdict */}
        <div className={`mt-6 rounded-xl border-2 p-4 sm:p-5 ${toneStyle[verdict.tone]}`}>
          <div className="flex items-start gap-3">
            {verdict.tone === "red" && <ShieldX className="mt-0.5 h-6 w-6 shrink-0 text-red-600" />}
            {verdict.tone === "amber" && <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />}
            {verdict.tone === "green" && <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />}
            <div>
              <div className="text-base font-extrabold sm:text-lg">{T(verdict.title)}</div>
              <p className="mt-1.5 text-sm leading-relaxed">{T(verdict.body)}</p>
              {verdict.tip && (
                <div className="mt-3 rounded-lg bg-white/80 p-3 text-sm font-semibold text-slate-900">
                  👉 {T(verdict.tip)}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Compliant Replacement Power Bank Card when stopped or restricted */}
        {(verdict.tone === "red" || verdict.tone === "amber") && (
          <PreFlightGearCard lang={lang} variant="powerbank-alert" />
        )}

        {/* 3-Step Airport Security Rescue Plan */}
        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5 text-sm text-amber-950">
          <h3 className="font-bold text-amber-950">🛟 {T(U.rescueTitle)}</h3>
          <ol className="mt-2.5 list-decimal space-y-1.5 pl-5 text-xs leading-relaxed sm:text-sm">
            <li>
              {tx(
                t4(
                  "Mail it via the airport courier desk (~¥20 RMB): Most major Chinese airports (PEK, PKX, PVG, SHA, CAN, CTU, TFU) have a paid SF Express / courier counter right next to security—you can mail a non-CCC power bank to your next Chinese hotel or a friend's address instead of surrendering it.",
                  "机场安检旁付费寄走（约 ¥20）：北上广蓉等大机场安检区旁通常设有顺丰/快递柜台，可花约 ¥20 寄往中国酒店或朋友地址，不必直接丢弃。",
                  "空港保安検査横の宅配カウンターで郵送（約20元）：北京・上海・広州・成都などの主要空港では検査場横に宅配カウンターがあり、約20元で中国のホテルや知人宅へ郵送できます。",
                  "공항 보안검색 옆 택배 카운터로 발송(약 20위안): 베이징·상하이·광저우·청두 등 대형 공항 검색대 옆 유료 택배(SF Express 등)에서 약 20위안으로 중국 호텔이나 지인 주소로 보낼 수 있습니다.",
                ),
                lang,
              )}
            </li>
            <li>
              {tx(
                t4(
                  "Leave pricey overseas Anker/MagSafe banks at home: If your itinerary includes any China domestic flight, don't risk bringing an expensive non-CCC battery.",
                  "贵重无 CCC 充电宝留在家中：只要行程包含中国国内航班，千万别带昂贵的海外版 Anker / MagSafe 充电宝冒险。",
                  "高価な日本・海外製バッテリーは自宅に置いていく：中国国内線に乗る予定があるなら、AnkerやMagSafeなどの高額品は持参しないのが一番安全です。",
                  "비싼 해외판 Anker·맥세이프 배터리는 집에 보관: 중국 국내선 일정이 포함되어 있다면 고가의 무CCC 보조배터리는 가져오지 마세요.",
                ),
                lang,
              )}
            </li>
            <li>
              {tx(
                t4(
                  "Rent shared power banks via Alipay or buy CCC locally: Almost every restaurant, mall, and cafe in China has shared power bank kiosks (~¥2–¥4/hr via Alipay scan), or buy a CCC-marked backup at Xiaomi Store / convenience stores / Meituan delivery.",
                  "落地随手租借或买带 CCC 标国产电源：中国餐厅、商场、便利店随处可用支付宝扫码租共享充电宝（约 ¥2–¥4/小时），或在小米之家/便利店/外卖买一块带 CCC 标的备用电源。",
                  "現地でAlipayレンタルまたはCCC認証品を購入：中国の飲食店・モール・カフェの至る所でAlipayスキャンによるシェアバッテリー（1時間2〜4元）が借りられるほか、コンビニ・Xiaomi Store・デリバリーでCCC認証品を安く購入できます。",
                  "현지 알리페이 대여 또는 CCC 인증품 구매: 중국 식당·쇼핑몰·카페 어디서나 알리페이 스캔으로 공유 보조배터리(시간당 2~4위안)를 빌릴 수 있고, 샤오미 스토어·편의점·배달 앱으로 CCC 인증 제품을 저렴하게 살 수 있습니다.",
                ),
                lang,
              )}
            </li>
          </ol>
        </div>
      </section>

      {/* Sub-tool B: Same-City Airport Transfer Calculator */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
          <Plane className="h-5 w-5 text-red-600" /> {T(U.partB)}
        </h2>
        <p className="mt-1 text-sm text-slate-600">{T(U.partBIntro)}</p>

        <div className="mt-5">
          <label className="mb-2 block text-sm font-bold text-slate-800">{T(U.pairLabel)}</label>
          <div className="grid gap-2 sm:grid-cols-3">
            {AIRPORT_PAIRS.map((p) => (
              <button key={p.id} type="button" onClick={() => setPairId(p.id)} className={radioBtn(pairId === p.id)}>
                <div className="font-bold">{p.codes}</div>
                <div className="mt-0.5 text-xs opacity-80">{T(p.label)}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between">
            <label className="text-sm font-bold text-slate-800">{T(U.layoverLabel)}</label>
            <span className="rounded-lg bg-slate-900 px-3 py-1 text-sm font-bold text-white">
              {layover} {T(U.hoursUnit)}
            </span>
          </div>
          <input
            type="range"
            min={1.5}
            max={9}
            step={0.5}
            value={layover}
            onChange={(e) => setLayover(Number(e.target.value))}
            className="mt-3 w-full accent-red-600"
          />
          <div className="mt-1 flex justify-between text-xs text-slate-400">
            <span>1.5 h</span>
            <span>3.5 h</span>
            <span>5.0 h</span>
            <span>7.0 h</span>
            <span>9.0 h</span>
          </div>
        </div>

        {/* Verdict */}
        <div className={`mt-5 rounded-xl border-2 p-4 ${toneStyle[transferTone]}`}>
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <div className="font-extrabold">{T(transferHeadline)}</div>
              <p className="mt-1 text-sm">{T(pair.recommendedText)}</p>
              <p className="mt-1 text-xs opacity-85">
                {T(pair.distance)} · {T(pair.crossCityNote)}
              </p>
            </div>
          </div>
        </div>

        {/* T_min Breakdown */}
        <div className="mt-5 rounded-xl bg-slate-50 p-4">
          <div className="mb-3 text-sm font-bold text-slate-800">{T(U.breakdownTitle)}</div>
          <dl className="space-y-2 text-sm">
            {[
              [U.immig, `${pair.immigMin} ${T(U.minsUnit)}`],
              [U.baggage, `${pair.baggageMin} ${T(U.minsUnit)}`],
              [U.cross, `${pair.crossCityMin} ${T(U.minsUnit)}`],
              [U.cutoff, `${pair.cutoffMin} ${T(U.minsUnit)}`],
              [U.buffer, `${pair.bufferMin} ${T(U.minsUnit)}`],
            ].map(([label, val]) => (
              <div key={(label as L).en} className="flex justify-between border-b border-slate-200/70 pb-1.5 text-slate-700">
                <dt>{T(label as L)}</dt>
                <dd className="font-semibold text-slate-900">{val as string}</dd>
              </div>
            ))}
            <div className="flex justify-between pt-1 text-base font-bold text-slate-900">
              <dt>{T(U.totalMin)}</dt>
              <dd>
                {totalMin} {T(U.minsUnit)} ({totalHours.toFixed(1)} {T(U.hoursUnit)})
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <AffiliateBox id="airportTransfer" lang={lang} />
    </div>
  );
}
