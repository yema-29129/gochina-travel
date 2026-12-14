import { L, t4 } from "@/lib/i18n";

export interface CountryVisaSpec {
  slug: string;
  country: L;
  policyType: "30-day-free" | "240h-transit";
  headline: L;
  seoTitle: L;
  summary: L;
  verdict: L;
  rules: L[];
  docs: L[];
  faq: { q: L; a: L }[];
}

export interface TrainRouteSpec {
  slug: string;
  routeName: L;
  seoTitle: L;
  summary: L;
  duration: L;
  distanceKm: number;
  frequency: L;
  secondClass: L;
  firstClass: L;
  businessClass: L;
  stations: L;
  tips: L[];
  faq: { q: L; a: L }[];
}

export interface CityMetroSpec {
  slug: string;
  cityName: L;
  zhName: string;
  seoTitle: L;
  summary: L;
  linesCount: number;
  tapForeignCard: boolean;
  fareRange: L;
  hours: L;
  airportLine: L;
  keyLines: L[];
  tips: L[];
  faq: { q: L; a: L }[];
}

export const COUNTRY_VISAS: CountryVisaSpec[] = [
  {
    slug: "us",
    country: t4("United States (US Citizens)", "美国护照", "アメリカ国籍", "미국 여권"),
    policyType: "240h-transit",
    headline: t4(
      "China Visa for US Citizens (2026): 240-Hour Visa-Free Transit & 10-Year L Visa",
      "美国护照来华签证与 240 小时过境免签攻略（2026）",
      "アメリカ国籍の中国入国ガイド（2026）：240時間トランジット免除と10年Lビザ",
      "미국 시민권자 중국 입국 가이드 (2026): 240시간 경유 무비자 및 10년 L비자"
    ),
    seoTitle: t4(
      "China Visa for US Citizens (2026): 240-Hour Visa-Free Transit Rules & 10-Year Visa",
      "2026 美国公民去中国需要签证吗？240 小时过境免签与 10 年多次 L 签指南",
      "アメリカ国籍の中国ビザ（2026）：240時間トランジット免除条件と観光ビザ",
      "미국 여권 중국 비자 (2026): 240시간 경유 무비자 조건 및 10년 관광비자"
    ),
    summary: t4(
      "US passport holders are not on China's 30-day visa-free list, but CAN stay up to 240 hours (10 days) visa-free on an A → China → C transit route across 24 provinces & 65 ports, or apply for a 10-year L visa.",
      "美国护照目前不在 30 天免签名单，但可凭 A → 中国 → 第三国/港澳台联程机票免签停留 240 小时（10 天，跨 24 省 65 口岸），或申请 10 年多次 L 旅游签。",
      "米国パスポートは30日免除対象外ですが、第3国・地域（香港・マカオ・台湾含む）へ抜ける乗継ルートなら240時間（10日間）ビザなしで24省を周遊可能です。",
      "미국 여권은 30일 무비자 대상이 아니지만, 제3국·지역(홍콩·마카오·대만 포함)으로 출국하는 환승 노선이면 240시간(10일) 무비자로 24개 성을 여행할 수 있습니다."
    ),
    verdict: t4(
      "240-Hour (10-Day) Visa-Free Transit Eligible · 10-Year L Visa for longer trips",
      "适用 240 小时（10 天）过境免签 · 超过 10 天办 10 年 L 签",
      "240時間（10日間）トランジット免除対象・長期滞在は10年Lビザ",
      "240시간(10일) 경유 무비자 가능 · 장기 체류 시 10년 L비자 신청"
    ),
    rules: [
      t4(
        "Route MUST be Country A → Mainland China → Country/Region C (e.g., Los Angeles → Shanghai → Tokyo or Hong Kong). Round-trip US → China → US does NOT qualify.",
        "必须满足 A 地 → 中国大陆 → C 地（如洛杉矶 → 上海 → 东京或香港）；美国往返中国直飞不符合过境免签。",
        "必ず「A国 → 中国本土 → 第3国・地域C」（例：米国 → 上海 → 東京・香港）の片道乗継ルートが必要です。米国往復は対象外です。",
        "반드시 A국 → 중국 본토 → 제3국·지역 C(예: 미국 → 상하이 → 서울·홍콩) 노선이어야 합니다. 미국 왕복은 불가합니다."
      ),
      t4(
        "Cross-province travel is allowed across 24 eligible provinces and 65 ports (including Hong Kong West Kowloon HSR entry since Nov 5, 2025).",
        "可在 24 个开放省市、65 个口岸跨省自由旅行（2025 年 11 月 5 日起支持香港西九龙高铁入境）。",
        "24省・65口岸をまたぐ跨省移動が可能（香港西九龍高速鉄道駅からの入国にも対応）。",
        "24개 성·65개 입출국항 간 자유로운 성 간 이동이 가능합니다(홍콩 서구룡 고속철 입국 포함)."
      ),
      t4(
        "Need more than 10 days or a direct US round-trip? US citizens can apply for a 10-year multiple-entry L visa (no hotel/flight bookings required for US applicants since 2024).",
        "若停留超过 10 天或直飞往返，可申请美国 10 年多次 L 旅游签证（美国申请人免交机票和酒店订单）。",
        "10日以上の滞在や米国直行往復の場合は、10年マルチL観光ビザを申請します（米国申請者は航空券・ホテル予約不要）。",
        "10일 이상 체류하거나 미국 직항 왕복이라면 10년 복수 L 관광비자를 신청하세요(미국 신청자는 항공권·호텔 예약서 면제)."
      ),
    ],
    docs: [
      t4("US passport valid for at least 3 months (6+ months recommended)", "有效期 3 个月以上美国护照（建议 6 个月以上）", "残存期間3カ月以上の米国パスポート（6カ月以上推奨）", "유효기간 3개월 이상 미국 여권(6개월 이상 권장)"),
      t4("Confirmed onward ticket to a 3rd country/region within 240 hours (printed PDF)", "240 小时内前往第三国/地区的已确认联程机票（建议打印）", "240時間以内に第3国・地域へ出国する確定済み航空券（印刷推奨）", "240시간 이내 제3국·지역행 확정 출국 항공권(출력 권장)"),
      t4("China Online Arrival Card QR code (NIA 12367, fill 24–72h before flight)", "提前 24–72 小时填报中国网上入境卡（NIA 12367 二维码）", "オンライン入国カード（NIA 12367）のQRコード", "중국 온라인 입국카드(NIA 12367) QR코드"),
    ],
    faq: [
      {
        q: t4("Does US → Beijing → Hong Kong → US qualify for 240-hour visa-free transit?", "美国 → 北京 → 香港 → 美国符合 240 小时过境免签吗？", "米国 → 北京 → 香港 → 米国は240時間トランジット免除の対象ですか？", "미국 → 베이징 → 홍콩 → 미국 일정은 240시간 경유 무비자가 되나요?"),
        a: t4("Yes! Hong Kong, Macau, and Taiwan count as third regions under China's 240-hour transit policy.", "符合！香港、澳门和台湾在 240 小时过境免签政策中均算作第三地区。", "はい、対象です。香港・マカオ・台湾は第3地域として認められます。", "네, 가능합니다! 홍콩·마카오·대만은 모두 제3지역으로 인정됩니다."),
      },
    ],
  },
  {
    slug: "australia",
    country: t4("Australia (Australian Citizens)", "澳大利亚护照", "オーストラリア国籍", "호주 여권"),
    policyType: "30-day-free",
    headline: t4(
      "China Visa for Australians (2026): 30-Day Visa-Free Entry Rules & Extension",
      "澳大利亚护照来华 30 天免签全指南（2026）",
      "オーストラリア国籍の中国30日ビザ免除ガイド（2026）",
      "호주 여권 중국 30일 무비자 입국 가이드 (2026)"
    ),
    seoTitle: t4(
      "China Visa Australia (2026): 30-Day Visa-Free Rules, Documents & Extension",
      "2026 澳大利亚护照去中国免签吗？30 天免签规则、入境材料与延期说明",
      "オーストラリア国籍の中国ビザ免除（2026）：30日滞在条件と必要書類",
      "호주 여권 중국 무비자 (2026): 30일 체류 조건, 준비물 및 연장 안내"
    ),
    summary: t4(
      "Australian passport holders enjoy 30-day unilateral visa-free entry to China (officially extended through Dec 31, 2028) for tourism, business, family visits, and transit — no embassy visit needed.",
      "澳大利亚普通护照持有人可免签入境中国最长 30 天（已正式延期至 2028 年 12 月 31 日，适用于旅游、商贸、探亲与过境），无需跑使领馆。",
      "オーストラリアの一般旅券保有者は2028年12月31日まで延長された30日間ビザ免除で、観光・商用・親族訪問・乗継にて中国へ入国できます。",
      "호주 일반 여권 소지자는 2028년 12월 31일까지 연장된 30일 단방 무비자로 관광·상용·친지 방문 목적의 중국 입국이 가능합니다."
    ),
    verdict: t4(
      "30-Day Visa-Free Entry Eligible (Extended to Dec 31, 2028)",
      "享有 30 天单方面免签（已延至 2028-12-31，直接飞免签证）",
      "30日間ビザ免除対象（2028年12月31日まで延長・申請不要）",
      "30일 일방 무비자 대상 (2028년 12월 31일까지 연장)"
    ),
    rules: [
      t4("Valid for tourism, business, family visits, exchange, and transit up to 30 calendar days from the day after entry.", "适用于旅游、商贸、探亲、交流访问和过境，入境次日起最长停留 30 个自然日。", "観光・商用・親族訪問・交流・乗継が対象で、入国翌日から最大30日間滞在可能です。", "관광·상용·친지 방문·교류·경유 목적이며 입국 다음 날부터 최대 30일 체류 가능합니다."),
      t4("Enter through any open Chinese international airport, seaport, or land border (including Hong Kong West Kowloon train & Shenzhen ports).", "可从中国所有对外开放海陆空口岸入境（含香港西九龙高铁及深圳陆路口岸）。", "中国本土のすべての開放された空港・港・陸路国境（香港西九龍含む）から入国できます。", "중국 본토의 모든 개방 공항·항구·육로 국경(홍콩 서구룡 포함)으로 입국할 수 있습니다."),
      t4("Need to stay longer than 30 days? You cannot routinely extend visa-free stays for tourism — exit to Hong Kong/Macau or apply for an L visa in Australia first.", "如需停留超过 30 天，旅游目的通常不能在境内常规延期，建议离境至港澳再入境或在澳洲提前办 L 签。", "30日を超える観光滞在の現地延長は原則不可のため、香港等へ一度出国するか事前にLビザを取得してください。", "30일 초과 관광 체류는 현지 연장이 어려우므로 홍콩 등으로 출국 후 재입국하거나 호주에서 L비자를 미리 받으세요."),
    ],
    docs: [
      t4("Australian ordinary passport valid for your entire stay", "覆盖全程有效期的澳大利亚普通护照", "滞在期間中有効なオーストラリア一般旅券", "체류 기간 전체를 커버하는 호주 일반 여권"),
      t4("Return or onward flight booking + first hotel address", "回程/离境机票订单与首晚酒店中文地址", "帰国・出国航空券と最初のホテル予約確認書", "귀국·출국 항공권 및 첫 숙소 예약 확인서"),
      t4("NIA 12367 Online Arrival Card QR code (submit 24–72h before flight)", "提前 24–72 小时填好 NIA 12367 网上入境卡二维码", "出発24〜72時間前にNIA 12367オンライン入国カードを登録", "출발 24~72시간 전 NIA 12367 온라인 입국카드 작성"),
    ],
    faq: [
      {
        q: t4("Can Australians fly direct Sydney → Shanghai → Sydney visa-free?", "澳大利亚人直飞悉尼 → 上海 → 悉尼可以免签吗？", "シドニー⇔上海の直行往復でもビザ免除ですか？", "시드니 ↔ 상하이 직항 왕복도 무비자 입국이 되나요?"),
        a: t4("Yes! Under the 30-day unilateral visa-free policy, direct round-trip flights qualify with no third-country transit requirement.", "可以！30 天单方面免签支持直飞往返，不需要经停第三国。", "はい！30日免除は直行往復でもそのまま利用でき、第3国経由は不要です。", "네! 30일 무비자는 직항 왕복도 그대로 이용 가능하며 제3국 경유 조건이 없습니다."),
      },
    ],
  },
  {
    slug: "uk",
    country: t4("United Kingdom (UK Citizens)", "英国护照", "イギリス国籍", "영국 여권"),
    policyType: "30-day-free",
    headline: t4(
      "China 30-Day Visa-Free Guide for UK Citizens (Extended Through Dec 31, 2028)",
      "英国护照来华 30 天单方面免签攻略（已延期至 2028 年 12 月 31 日）",
      "イギリス国籍の中国30日ビザ免除ガイド（2028年12月31日まで延長）",
      "영국 여권 중국 30일 무비자 입국 가이드 (2028년 12월 31일까지 연장)"
    ),
    seoTitle: t4(
      "China Visa for UK Citizens (2026–2028): 30-Day Visa-Free Entry Rules & Documents",
      "英国护照去中国免签吗？30 天单方面免签（延至 2028 年底）与入境指南",
      "イギリス国籍の中国30日ビザ免除（2026–2028）：入国条件と必要書類",
      "영국 시민권자 중국 30일 무비자 (2026~2028): 입국 조건 및 준비 서류"
    ),
    summary: t4(
      "UK ordinary passport holders enjoy 30-day unilateral visa-free entry to China (included since Feb 17, 2026 and officially extended through Dec 31, 2028 by MFA notice) for tourism, business, family visits, and transit — direct London round-trips included.",
      "英国普通护照持有人已自 2026 年 2 月 17 日起纳入中国 30 天单方面免签，并于 2026 年 12 月 1 日官宣延期至 2028 年 12 月 31 日 24 时；直飞往返伦敦即可免签停留 30 天。",
      "英国の一般旅券保有者は2026年2月17日より30日一方的ビザ免除の対象となり、2026年12月1日の外交部発表で2028年12月31日まで延長されました。ロンドン直行往復もそのまま入国可能です。",
      "영국 일반 여권 소지자는 2026년 2월 17일부터 중국 30일 단방 무비자 대상에 포함되었으며, 2026년 12월 1일 외교부 공지로 2028년 12월 31일까지 연장되어 런던 직항 왕복도 비자 없이 입국할 수 있습니다."
    ),
    verdict: t4(
      "30-Day Visa-Free Entry Eligible (Extended to Dec 31, 2028)",
      "享有 30 天单方面免签（已延至 2028-12-31，直飞往返免签）",
      "30日間ビザ免除対象（2028年12月31日まで延長・直行往復OK）",
      "30일 일방 무비자 대상 (2028년 12월 31일까지 연장 · 직항 왕복 OK)"
    ),
    rules: [
      t4("Valid for tourism, business, visiting family/friends, exchange, and transit for up to 30 calendar days from 00:00 the day after arrival — officially extended through 24:00 on December 31, 2028.", "适用于旅游观光、经商、探亲访友、交流访问与过境，自入境次日零时起最长停留 30 个自然日，政策已正式延期至 2028 年 12 月 31 日 24 时。", "観光・商用・親族訪問・交流・乗継で入国翌日から最大30日間滞在可能。2028年12月31日24時までの延長が公式発表されています。", "관광·비즈니스·친지 방문·교류·경유 목적으로 입국 다음 날 0시부터 최대 30일 체류 가능하며, 2028년 12월 31일 24시까지 연장되었습니다."),
      t4("Direct London/Manchester ↔ Beijing/Shanghai round-trips and Hong Kong West Kowloon HSR / Shenzhen land crossings all qualify with no third-country transit rule.", "伦敦/曼彻斯特直飞往返中国，或经香港西九龙高铁、深圳陆路口岸进出均完全合规，无需第三国过境。", "ロンドン・マンチェスター発の直行往復便や、香港西九龍高速鉄道・深圳陸路国境からの入国も第三国経由不要で利用できます。", "런던·맨체스터 직항 왕복이나 홍콩 서구룡 고속철·선전 육로 입국 모두 제3국 경유 조건 없이 가능합니다."),
      t4("Staying over 30 days, working, or studying? Apply in advance for the appropriate visa via CVASC (London, Manchester, Edinburgh, Belfast). Emergency travel documents do NOT qualify for visa-free entry.", "如需单次停留超过 30 天，或赴华工作、留学，仍须提前通过中国签证中心（伦敦/曼彻斯特/爱丁堡/贝尔法斯特）办理签证；英国紧急旅行证件不适用免签。", "30日超の滞在・就労・留学は事前に英国各地のCVASCでビザを取得してください。緊急渡航文書はビザ免除対象外です。", "30일 초과 체류나 취업·유학 시에는 영국 내 CVASC에서 사전에 비자를 발급받아야 합니다. 긴급여행증명서는 무비자 대상이 아닙니다."),
    ],
    docs: [
      t4("UK ordinary passport valid beyond exit date (6+ months recommended)", "覆盖全程有效期的英国普通护照（建议剩余 6 个月以上）", "滞在期間中有効な英国一般旅券（残存6カ月以上推奨）", "체류 기간 전체를 커버하는 영국 일반 여권 (6개월 이상 권장)"),
      t4("Return or onward flight booking & first hotel confirmation", "返程或离境机票订单与首晚酒店预订单", "帰国・出国航空券と最初のホテル予約確認書", "귀국·출국 항공권 및 첫 숙소 예약 확인서"),
      t4("NIA 12367 Online Arrival Card QR code (submit 24–72h before flight)", "NIA 12367 网上入境卡二维码（起飞前 24–72 小时填报）", "NIA 12367 オンライン入国カードQR（出発24〜72時間前に登録）", "NIA 12367 온라인 입국카드 QR코드 (출발 24~72시간 전 작성)"),
    ],
    faq: [
      {
        q: t4("Can UK citizens fly direct London → Shanghai → London without a visa?", "英国人直飞伦敦 → 上海 → 伦敦可以免签吗？", "英国籍はロンドン⇔上海の直行往復でもビザ免除ですか？", "영국 여권으로 런던 ↔ 상하이 직항 왕복도 무비자가 되나요?"),
        a: t4("Yes! Under China's 30-day unilateral visa-free policy (extended through December 31, 2028), UK ordinary passport holders can fly direct round-trips and enter via any open Chinese air, sea, rail, or land port.", "可以！英国已纳入中国 30 天单方面免签名单（延期至 2028 年 12 月 31 日），直飞往返以及从香港西九龙高铁、深圳口岸进出均完全合规。", "はい！英国は2028年12月31日まで延長された30日一方的ビザ免除対象のため、直行往復でも中国本土の全開放口岸から入国できます。", "네! 영국은 2028년 12월 31일까지 연장된 30일 단방 무비자 대상국이므로 직항 왕복과 중국 본토 모든 개방 입국항 이용이 가능합니다."),
      },
    ],
  },
  {
    slug: "canada",
    country: t4("Canada (Canadian Citizens)", "加拿大护照", "カナダ国籍", "캐나다 여권"),
    policyType: "30-day-free",
    headline: t4(
      "China 30-Day Visa-Free Guide for Canadian Citizens (Extended Through Dec 31, 2028)",
      "加拿大护照来华 30 天单方面免签攻略（已延期至 2028 年 12 月 31 日）",
      "カナダ国籍の中国30日ビザ免除ガイド（2028年12月31日まで延長）",
      "캐나다 여권 중국 30일 무비자 입국 가이드 (2028년 12월 31일까지 연장)"
    ),
    seoTitle: t4(
      "China Visa for Canadians (2026–2028): 30-Day Visa-Free Entry Rules & Documents",
      "加拿大护照去中国免签吗？30 天单方面免签（延至 2028 年底）与入境指南",
      "カナダ国籍の中国30日ビザ免除（2026–2028）：入国条件と必要書類",
      "캐나다 시민권자 중국 30일 무비자 (2026~2028): 입국 조건 및 준비 서류"
    ),
    summary: t4(
      "Canadian ordinary passport holders enjoy 30-day unilateral visa-free entry to China (included since Feb 17, 2026 and officially extended through Dec 31, 2028 by MFA notice) for tourism, business, family visits, and transit — direct Canada round-trips included.",
      "加拿大普通护照持有人已自 2026 年 2 月 17 日起纳入中国 30 天单方面免签，并于 2026 年 12 月 1 日官宣延期至 2028 年 12 月 31 日 24 时；温哥华/多伦多直飞往返即可免签停留 30 天。",
      "カナダの一般旅券保有者は2026年2月17日より30日一方的ビザ免除の対象となり、2026年12月1日の外交部発表で2028年12月31日まで延長されました。バンクーバー・トロント発の直行往復もそのまま入国可能です。",
      "캐나다 일반 여권 소지자는 2026년 2월 17일부터 중국 30일 단방 무비자 대상에 포함되었으며, 2026년 12월 1일 외교부 공지로 2028년 12월 31일까지 연장되어 직항 왕복도 비자 없이 입국할 수 있습니다."
    ),
    verdict: t4(
      "30-Day Visa-Free Entry Eligible (Extended to Dec 31, 2028)",
      "享有 30 天单方面免签（已延至 2028-12-31，直飞往返免签）",
      "30日間ビザ免除対象（2028年12月31日まで延長・直行往復OK）",
      "30일 일방 무비자 대상 (2028년 12월 31일까지 연장 · 직항 왕복 OK)"
    ),
    rules: [
      t4("Valid for tourism, business, visiting family/friends, exchange, and transit for up to 30 calendar days from 00:00 the day after arrival — officially extended through 24:00 on December 31, 2028.", "适用于旅游观光、经商、探亲访友、交流访问与过境，自入境次日零时起最长停留 30 个自然日，政策已正式延期至 2028 年 12 月 31 日 24 时。", "観光・商用・親族訪問・交流・乗継で入国翌日から最大30日間滞在可能。2028年12月31日24時までの延長が公式発表されています。", "관광·비즈니스·친지 방문·교류·경유 목적으로 입국 다음 날 0시부터 최대 30일 체류 가능하며, 2028년 12월 31일 24시까지 연장되었습니다."),
      t4("Direct Vancouver/Toronto ↔ Beijing/Shanghai round-trips and nationwide cross-province travel (except Tibet, which always needs a permit) are fully allowed with no third-country transit requirement.", "温哥华/多伦多直飞往返北京、上海及全国跨省自由行（西藏等需许可地区除外）均完全合规，无需第三国过境。", "バンクーバー・トロント発の直行往復便や中国全土の跨省旅行（要許可のチベット除く）も第三国経由不要で可能です。", "밴쿠버·토론토 직항 왕복과 중국 전역 여행(별도 허가가 필요한 티베트 제외) 모두 제3국 경유 없이 가능합니다."),
      t4("Staying over 30 days, working, or studying? Apply in advance via CVASC (Toronto, Vancouver, Montreal, Calgary, Ottawa).", "若计划单次停留超过 30 天，或赴华工作、留学，仍须提前通过加拿大中国签证中心（多伦多/温哥华/蒙特利尔/卡尔加里/渥太华）办理签证。", "30日超の滞在・就労・留学は事前にカナダ各地のCVASCでビザを申請してください。", "30일 초과 체류나 취업·유학 시에는 캐나다 내 CVASC에서 사전에 비자를 신청하세요."),
    ],
    docs: [
      t4("Canadian ordinary passport valid beyond exit date (6+ months recommended)", "覆盖全程有效期的加拿大普通护照（建议剩余 6 个月以上）", "滞在期間中有効なカナダ一般旅券（残存6カ月以上推奨）", "체류 기간 전체를 커버하는 캐나다 일반 여권 (6개월 이상 권장)"),
      t4("Return or onward flight booking & first hotel confirmation", "返程或离境机票订单与首晚酒店预订单", "帰国・出国航空券と最初のホテル予約確認書", "귀국·출국 항공권 및 첫 숙소 예약 확인서"),
      t4("NIA 12367 Online Arrival Card QR (submit 24–72h before flight)", "NIA 12367 网上入境卡二维码（起飞前 24–72 小时填报）", "NIA 12367 オンライン入国カードQR（出発24〜72時間前に登録）", "NIA 12367 온라인 입국카드 QR (출발 24~72시간 전 작성)"),
    ],
    faq: [
      {
        q: t4("Can Canadians fly direct Vancouver → Shanghai → Vancouver visa-free?", "加拿大人直飞温哥华 → 上海 → 温哥华可以免签吗？", "カナダ国籍はバンクーバー⇔上海の直行往復でもビザ免除ですか？", "캐나다 여권으로 밴쿠버 ↔ 상하이 직항 왕복도 무비자가 되나요?"),
        a: t4("Yes! Canada is on China's 30-day unilateral visa-free list (extended through December 31, 2028), so direct round-trips and visits to any open provinces across China are fully permitted without a visa.", "可以！加拿大已纳入中国 30 天单方面免签名单（延期至 2028 年 12 月 31 日），直飞往返及全国跨省旅行均无需办理签证。", "はい！カナダは2028年12月31日まで延長された30日一方的ビザ免除対象のため、直行往復・国内周遊ともにビザ不要です。", "네! 캐나다는 2028년 12월 31일까지 연장된 30일 단방 무비자 대상국이므로 직항 왕복 및 중국 전역 여행 모두 비자가 필요 없습니다."),
      },
    ],
  },
  {
    slug: "japan",
    country: t4("Japan (Japanese Citizens)", "日本护照", "日本国籍（日本人）", "일본 여권"),
    policyType: "30-day-free",
    headline: t4(
      "China 30-Day Visa-Free Guide for Japanese Travelers (2026)",
      "日本护照来华 30 天免签与入境全攻略（2026）",
      "日本人の中国ビザ免除（30日間）完全ガイド（2026年最新）",
      "일본 여권 중국 30일 무비자 입국 가이드 (2026)"
    ),
    seoTitle: t4(
      "China Visa-Free for Japanese Citizens (2026): 30-Day Rules & Arrival Card",
      "2026 日本人去中国 30 天免签规则、入境卡与支付宝准备指南",
      "中国 ビザ免除 30日 日本人（2026最新）：条件・オンライン入国カード・必要書類",
      "일본인 중국 30일 무비자 (2026): 입국 조건 및 온라인 입국카드 안내"
    ),
    summary: t4(
      "Japanese ordinary passport holders can visit China visa-free for up to 30 days (officially extended through Dec 31, 2028) for tourism, business, family visits, and transit — direct round-trips included.",
      "日本普通护照持有人可免签入境中国最长 30 天（已正式延期至 2028 年 12 月 31 日，适用于旅游/商务/探亲/过境），直飞往返无需任何第三国要求。",
      "日本の一般パスポート保有者は、2028年12月31日まで延長された30日間ビザ免除で観光・出張・親族訪問・乗継にて中国へ入国できます。必要書類やNIA 12367オンライン入国カードの登録手順を分かりやすく解説。",
      "일본 일반 여권 소지자는 2028년 12월 31일까지 연장된 30일 무비자로 관광·상용·친지 방문 목적의 중국 입국이 가능합니다."
    ),
    verdict: t4("30-Day Visa-Free Entry Eligible (Extended to Dec 31, 2028)", "享有 30 天单方面免签（已延至 2028-12-31）", "30日間ビザ免除対象（2028年12月31日まで延長・直行往復OK）", "30일 일방 무비자 대상 (2028년 12월 31일까지 연장)"),
    rules: [
      t4("Stay up to 30 calendar days from the day after arrival for tourism, business meetings, family visits, or transit.", "入境次日起算最长停留 30 个自然日，支持旅游、商务出差、探亲与过境。", "入国日の翌日から数えて最大30日間、観光・商用・親族訪問・乗継で滞在可能です。", "입국 다음 날부터 최대 30일간 관광·출장·친지 방문·경유 체류가 가능합니다."),
      t4("Pre-fill China's NIA 12367 Online Arrival Card 24–72 hours before departure to skip paper queues at Pudong/Beijing immigration.", "出发前 24–72 小时在线填报 NIA 12367 外国人入境卡，落地浦东/首都机场直接扫码通关省 20 分钟。", "出発24〜72時間前に「NIA 12367」オンライン入国カードを登録しQRを保存しておくと、上海浦東や北京の入国審査がスムーズです。", "출발 24~72시간 전 NIA 12367 온라인 입국카드를 작성해 QR을 저장하면 공항 입국 심사가 훨씬 빠릅니다."),
      t4("For trips over 30 days, apply for a China L Tourist Visa (中国Lビザ) at the Chinese Visa Application Service Center in Tokyo, Osaka, or Nagoya.", "若单次停留超过 30 天，需提前在东京/大阪/名古屋中国签证中心申请中国 L 签。", "30日を超える滞在の場合は、東京・大阪・名古屋の中国ビザ申請サービスセンターで「中国Lビザ」を事前取得してください。", "30일 초과 체류 시에는 도쿄·오사카·나고야 중국비자신청센터에서 중국 L비자를 발급받아야 합니다."),
    ],
    docs: [
      t4("Japanese ordinary passport valid for your stay", "有效期覆盖全程的日本普通护照", "滞在期間中有効な日本の一般旅券", "체류 기간 유효한 일본 일반 여권"),
      t4("Return flight ticket & hotel reservation (with Chinese address)", "回程机票与首晚酒店订单（含中文地址）", "帰国航空券・ホテル予約確認書（中国語住所入り）", "귀국 항공권 및 호텔 예약 확인서(중국어 주소 포함)"),
      t4("Online Arrival Card QR code (NIA 12367)", "NIA 12367 网上入境卡二维码截图", "オンライン入国カード（NIA 12367）のQRスクリーンショット", "NIA 12367 온라인 입국카드 QR 스크린샷"),
    ],
    faq: [
      {
        q: t4("Do Japanese travelers need to register with the police after arriving in China?", "日本人到中国后需要去派出所登记吗？", "日本人が中国に到着後、派出所での臨時宿泊登録は必要ですか？", "일본인이 중국 도착 후 파출소에 임시숙박등록을 해야 하나요?"),
        a: t4("If you stay at a hotel, the front desk registers your passport automatically. You only need to register online or at a local police station within 24 hours if staying at a friend's home or private apartment.", "住酒店由前台自动上报；仅在借住亲友家或私人公寓时，才需在 24 小时内线上或到辖区派出所登记。", "ホテル宿泊時はフロントが自動登録してくれます。友人宅や民泊に泊まる場合のみ、到着24時間以内にオンラインまたは最寄り派出所での登録が必要です。", "호텔 투숙 시 프런트에서 자동 등록해 줍니다. 지인 집이나 개인 숙소에 머물 때만 24시간 내 등록이 필요합니다."),
      },
    ],
  },
  {
    slug: "korea",
    country: t4("South Korea (Korean Citizens)", "韩国护照", "韓国国籍", "대한민국 여권 (한국인)"),
    policyType: "30-day-free",
    headline: t4(
      "China 30-Day Visa-Free Guide for Korean Travelers (2026)",
      "韩国护照来华 30 天免签与自由行全攻略（2026）",
      "韓国国籍の中国30日ビザ免除ガイド（2026）",
      "한국인 중국 30일 무비자 입국 완벽 가이드 (2026 최신)"
    ),
    seoTitle: t4(
      "China Visa-Free for Koreans (2026): 30-Day Entry Rules, Arrival Card & Tips",
      "2026 韩国人去中国 30 天免签规则、入境卡与自由行必看指南",
      "韓国国籍の中国30日ビザ免除（2026）：入国条件と準備リスト",
      "중국 무비자 30일 한국인 (2026 최신): 입국 조건·온라인 입국카드·주의사항"
    ),
    summary: t4(
      "South Korean ordinary passport holders enjoy 30-day visa-free entry to China (officially extended through Dec 31, 2028) for tourism, business, family visits, and transit — ideal for Shanghai, Beijing, Qingdao, and Zhangjiajie.",
      "韩国普通护照持有人可免签入境中国最长 30 天（已正式延期至 2028 年 12 月 31 日），直飞上海、北京、青岛、张家界说走就走。",
      "韓国の一般旅券保有者は2028年12月31日まで延長された30日間ビザ免除で中国へ入国でき、上海・北京・青島・張家界などへ気軽に旅行できます。",
      "한국 일반 여권 소지자는 2028년 12월 31일까지 연장된 30일 무비자로 관광·출장·친지 방문 목적의 중국 입국이 가능합니다. 상하이·베이징·칭다오·장가계 여행 전 필수 준비물과 온라인 입국카드 작성법을 정리했습니다."
    ),
    verdict: t4("30-Day Visa-Free Entry Eligible (Extended to Dec 31, 2028)", "享有 30 天单方面免签（已延至 2028-12-31）", "30日間ビザ免除対象（2028年12月31日まで延長）", "30일 일방 무비자 대상 (2028년 12월 31일까지 연장 · 직항 왕복 OK)"),
    rules: [
      t4("Up to 30 days visa-free for tourism, business, family visits, and transit — no prior registration or K-ETA-style fee required.", "旅游、商贸、探亲、过境均可免签停留 30 天，无任何预先收费申请。", "観光・商用・親族訪問・乗継で最大30日間ビザなし滞在可能（事前申請・手数料不要）。", "관광·상용·친지 방문·경유 목적으로 최대 30일 무비자 체류 가능하며, 별도 사전 신청이나 수수료가 없습니다."),
      t4("Fill out China's NIA 12367 Online Arrival Card 24–72 hours before flying to breeze through airport immigration.", "起飞前 24–72 小时提前填报 NIA 12367 网上入境卡，落地秒过边检。", "出発24〜72時間前にNIA 12367オンライン入国カードを済ませておくと入国審査が快適です。", "출국 24~72시간 전 NIA 12367 온라인 입국카드를 미리 작성하고 QR을 저장하면 공항 입국 심사를 빠르게 통과합니다."),
      t4("Install Alipay, WeChat Pay, AMap Global, and a Singapore-routed roaming eSIM before leaving Incheon/Gimpo Airport.", "从仁川/金浦出发前务必绑好支付宝、微信支付、高德地图英文版并装好漫游 eSIM。", "仁川・金浦出発前にアリペイ・WeChatPay・高徳地図・ローミングeSIMを必ず準備してください。", "인천·김포공항 출국 전 알리페이·위챗페이 해외카드 등록, 고덕지도, 로밍 eSIM을 반드시 완료하고 출발하세요."),
    ],
    docs: [
      t4("South Korean ordinary passport valid for your stay", "有效期覆盖全程的韩国普通护照", "滞在期間中有効な韓国一般旅券", "체류 기간 유효한 한국 일반 여권"),
      t4("Return flight ticket & Trip.com hotel confirmation (foreign-guest eligible)", "回程机票与可接待外宾的酒店订单", "帰国航空券・外国人宿泊可能ホテル予約確認書", "귀국 항공권 및 외국인 투숙 가능 호텔 예약 확인서"),
      t4("NIA 12367 Online Arrival Card QR screenshot", "NIA 12367 网上入境卡二维码截图", "NIA 12367 オンライン入国カードQR", "NIA 12367 온라인 입국카드 QR 스크린샷"),
    ],
    faq: [
      {
        q: t4("Can Korean tourists tap their Korean Visa/Mastercard on Shanghai and Beijing subways?", "韩国游客能直接用韩国 Visa/Mastercard 拍上海和北京地铁吗？", "韓国のVisa/Mastercardは上海・北京の地下鉄でタッチ決済できますか？", "한국에서 발급받은 Visa/Mastercard로 상하이·베이징 지하철 태그 결제가 되나요?"),
        a: t4("Yes! Beijing, Shanghai, Guangzhou, and Shenzhen subways support contactless foreign Visa/Mastercard tap-to-ride, or you can activate Alipay Transport QR in 10 seconds.", "可以！北京、上海、广州、深圳地铁均支持境外 Visa/Mastercard 拍卡进站，或 10 秒开通支付宝乘车码。", "はい！北京・上海・広州・深圳の地下鉄は海外Visa/Mastercardのタッチ決済に対応しています。", "네! 베이징·상하이·광저우·선전 지하철은 해외 Visa/Mastercard 컨택리스 태그 승차가 가능하며, 알리페이 교통 QR도 10초 만에 개통됩니다."),
      },
    ],
  },
  {
    slug: "singapore",
    country: t4("Singapore (Singapore Citizens)", "新加坡护照", "シンガポール国籍", "싱가포르 여권"),
    policyType: "30-day-free",
    headline: t4(
      "China 30-Day Mutual Visa-Free Guide for Singaporeans (2026)",
      "新加坡护照来华 30 天互免签证全攻略（2026）",
      "シンガポール国籍の中国30日相互ビザ免除ガイド（2026）",
      "싱가포르 여권 중국 30일 상호 무비자 가이드 (2026)"
    ),
    seoTitle: t4(
      "China Visa-Free for Singaporeans (2026): 30-Day Mutual Agreement & Entry Tips",
      "2026 新加坡护照去中国免签多久？30 天互免规则与入境卡指南",
      "シンガポール国籍の中国30日ビザ免除（2026）：入国ルールと準備",
      "싱가포르 여권 중국 30일 무비자 (2026): 입국 조건 및 준비 가이드"
    ),
    summary: t4(
      "Singapore citizens enjoy permanent 30-day mutual visa-free entry to China (cumulative up to 90 days in any 180-day period) for tourism, business, and family visits.",
      "新加坡公民享有中新永久 30 天互免签证政策（任意 180 天内累计停留不超过 90 天），适用于旅游、商贸与探亲。",
      "シンガポール国籍は恒久的な30日間相互ビザ免除（180日以内の累計90日まで）で中国へ入国できます。",
      "싱가포르 여권은 영구적 30일 상호 무비자 협정(180일 내 누적 최대 90일)으로 중국에 자유롭게 입국할 수 있습니다."
    ),
    verdict: t4("30-Day Mutual Visa-Free (Up to 90 Days / 180 Days)", "永久 30 天互免签证（180 天内累计 ≤ 90 天）", "30日間相互ビザ免除（180日以内累計90日まで）", "30일 상호 무비자 (180일 내 누적 90일)"),
    rules: [
      t4("Each stay up to 30 days; cumulative stays capped at 90 days within any rolling 180-day window.", "单次停留不超过 30 天，任意 180 天内累计停留不超过 90 天。", "1回最大30日間、過去180日間で累計90日まで滞在可能です。", "1회 최대 30일, 최근 180일 기준 누적 최대 90일까지 체류할 수 있습니다."),
      t4("Remember to submit the NIA 12367 Online Arrival Card 24–72h before departure and link your Singapore card (or YouTrip/Trust/Wise) to Alipay & WeChat Pay.", "出发前 24–72 小时填好 NIA 12367 网上入境卡，并将新加坡卡（如 YouTrip/Trust/Wise）绑进支付宝和微信。", "出発前にNIA 12367オンライン入国カードを登録し、Wiseや海外カードをアリペイに紐付けておきましょう。", "출발 전 NIA 12367 온라인 입국카드를 작성하고 해외 카드를 알리페이·위챗페이에 연결하세요."),
    ],
    docs: [
      t4("Singapore passport valid 6+ months recommended", "建议有效期 6 个月以上新加坡护照", "残存6カ月以上推奨のシンガポール旅券", "유효기간 6개월 이상 권장 싱가포르 여권"),
      t4("Return flight & hotel confirmation", "回程机票与酒店订单", "帰国航空券・ホテル予約確認書", "귀국 항공권 및 호텔 예약 확인서"),
      t4("NIA 12367 Online Arrival Card QR", "NIA 12367 网上入境卡二维码", "NIA 12367 オンライン入国カードQR", "NIA 12367 온라인 입국카드 QR"),
    ],
    faq: [
      {
        q: t4("Can Singaporeans use YouTrip or Trust card inside Alipay in China?", "新加坡游客可以在支付宝里绑 YouTrip 或 Trust 卡吗？", "シンガポールのYouTripやTrustカードはアリペイで使えますか？", "싱가포르 YouTrip·Trust 카드를 알리페이에 연결해 쓸 수 있나요?"),
        a: t4("Yes! Both YouTrip and Trust (Visa/Mastercard) link smoothly to Alipay and WeChat Pay with zero foreign-transaction markup from the bank.", "可以！YouTrip 和 Trust 卡均可顺畅绑定支付宝和微信支付，且无银行端外币转换费。", "はい、YouTripやTrustカード（Visa/Mastercard）はアリペイ・WeChatPayに問題なく登録できます。", "네! YouTrip과 Trust 카드 모두 알리페이·위챗페이에 원활하게 등록해 결제할 수 있습니다."),
      },
    ],
  },
  {
    slug: "germany",
    country: t4("Germany (German Citizens)", "德国护照", "ドイツ国籍", "독일 여권"),
    policyType: "30-day-free",
    headline: t4(
      "China 30-Day Visa-Free Guide for German Citizens (2026)",
      "德国护照来华 30 天免签全指南（2026）",
      "ドイツ国籍の中国30日ビザ免除ガイド（2026）",
      "독일 여권 중국 30일 무비자 입국 가이드 (2026)"
    ),
    seoTitle: t4(
      "China Visa Germany (2026): 30-Day Visa-Free Rules, Documents & Entry Guide",
      "2026 德国护照去中国免签吗？30 天单方面免签与入境准备指南",
      "ドイツ国籍の中国ビザ免除（2026）：30日滞在ルールと必要書類",
      "독일 여권 중국 30일 무비자 (2026): 입국 조건 및 준비 가이드"
    ),
    summary: t4(
      "German ordinary passport holders enjoy 30-day visa-free entry to China (officially extended through Dec 31, 2028) for tourism, business, trade fairs (Canton Fair), and family visits.",
      "德国普通护照持有人可免签入境中国最长 30 天（已正式延期至 2028 年 12 月 31 日），广泛适用于旅游、商务考察（如广交会）及探亲。",
      "ドイツの一般旅券保有者は2028年12月31日まで延長された30日間ビザ免除で、観光・商用（広交会など）・親族訪問にて中国へ入国できます。",
      "독일 일반 여권 소지자는 2028년 12월 31일까지 연장된 30일 무비자로 관광·비즈니스(캔톤페어 등)·친지 방문 목적의 중국 입국이 가능합니다."
    ),
    verdict: t4("30-Day Visa-Free Entry Eligible (Extended to Dec 31, 2028)", "享有 30 天单方面免签（已延至 2028-12-31）", "30日間ビザ免除対象（2028年12月31日まで延長）", "30일 일방 무비자 대상 (2028년 12월 31일까지 연장)"),
    rules: [
      t4("Covers tourism, business meetings, trade shows, family visits, and transit up to 30 days from the day after arrival.", "覆盖旅游、商务洽谈、展会、探亲与过境，入境次日起最长停留 30 天。", "観光・商談・展示会・親族訪問・乗継で入国翌日から最大30日間滞在できます。", "관광·비즈니스·전시회·친지 방문·경유 목적으로 입국 다음 날부터 최대 30일 체류 가능합니다."),
      t4("Direct Frankfurt/Munich → Beijing/Shanghai flights qualify with zero transit restrictions.", "法兰克福/慕尼黑直飞北京/上海往返即可直接享受免签。", "フランクフルト・ミュンヘン発の直行往復便でもそのまま免除対象です。", "프랑크푸르트·뮌헨 직항 왕복 항공편도 그대로 무비자 입국이 가능합니다."),
    ],
    docs: [
      t4("German ordinary passport valid for your entire stay", "覆盖全程有效期的德国普通护照", "滞在期間中有効なドイツ一般旅券", "체류 기간 유효한 독일 일반 여권"),
      t4("Return flight ticket & hotel booking", "回程机票与酒店订单", "帰国航空券・ホテル予約確認書", "귀국 항공권 및 호텔 예약 확인서"),
      t4("NIA 12367 Online Arrival Card QR", "NIA 12367 网上入境卡二维码", "NIA 12367 オンライン入国カードQR", "NIA 12367 온라인 입국카드 QR"),
    ],
    faq: [
      {
        q: t4("Do German business travelers attending the Canton Fair need a China M visa?", "德国商务旅客参加广交会还需要办 M 商务签证吗？", "広交会に参加するドイツ人ビジネス客はMビザが必要ですか？", "캔톤페어에 참가하는 독일 출장자도 M 상용비자가 필요한가요?"),
        a: t4("No, as long as your stay is 30 days or less, business and trade-fair visits are covered by the 30-day visa-free policy.", "不需要，只要单次停留不超过 30 天，商务考察与展会均在 30 天免签范围内。", "いいえ、30日以内の滞在であれば商用・展示会参加も30日ビザ免除の対象です。", "아니요, 30일 이내 체류라면 비즈니스 및 전시회 참가도 30일 무비자 대상에 포함됩니다."),
      },
    ],
  },
];

export const TRAIN_ROUTES: TrainRouteSpec[] = [
  {
    slug: "beijing-shanghai",
    routeName: t4("Beijing ↔ Shanghai High-Speed Train", "北京 ↔ 上海高铁", "北京⇔上海 新幹線（高鉄）", "베이징 ↔ 상하이 고속철도"),
    seoTitle: t4(
      "Beijing to Shanghai Bullet Train (2026): 4.5h Fuxing Schedule, Fares & Foreigner Booking",
      "2026 北京到上海高铁全攻略：4.5 小时复兴号票价、车站与外国护照乘车指南",
      "北京〜上海 新幹線ガイド（2026）：最短4.5時間・料金・12306/Trip.com予約方法",
      "베이징-상하이 고속철도 가이드 (2026): 최단 4.5시간·요금·12306/트립닷컴 예매"
    ),
    summary: t4(
      "China's flagship 350 km/h Fuxing bullet train connects Beijing South to Shanghai Hongqiao in 4h 18m – 4h 35m. Compare 2nd/1st/Business Class fares and book with a foreign passport.",
      "350 km/h 复兴号标杆车从北京南站直达上海虹桥站仅需 4 小时 18 分–4 小时 35 分。附二等/一等/商务座票价对比与外籍护照刷证进站攻略。",
      "時速350kmの復興号で北京南駅から上海虹橋駅まで最短4時間18分。二等・一等・ビジネス席の料金比較と外国人パスポートでの乗車手順を解説。",
      "시속 350km 푸싱호로 베이징남역에서 상하이홍차오역까지 최단 4시간 18분! 2등석·1등석·비즈니스석 요금 비교와 외국인 여권 탑승법을 정리했습니다."
    ),
    duration: t4("4h 18m – 5h 45m (Fuxing 350 km/h)", "4 小时 18 分 – 5 小时 45 分", "4時間18分〜5時間45分", "4시간 18분 ~ 5시간 45분"),
    distanceKm: 1318,
    frequency: t4("45+ daily G-trains (06:20 – 19:30)", "每日 45+ 趟 G 字头高铁", "毎日45本以上（06:20〜19:30）", "매일 45회 이상 운행 (06:20~19:30)"),
    secondClass: t4("¥553 – ¥662 (~$77–$92)", "¥553 – ¥662", "553〜662元（約11,500〜13,800円）", "553~662위안 (약 11만~13만원)"),
    firstClass: t4("¥933 – ¥1,060 (~$130–$147)", "¥933 – ¥1,060", "933〜1,060元（約19,500〜22,000円）", "933~1,060위안 (약 18만~21만원)"),
    businessClass: t4("¥1,998 – ¥2,318 (~$278–$322)", "¥1,998 – ¥2,318", "1,998〜2,318元（フルフラット）", "1,998~2,318위안 (풀플랫 좌석)"),
    stations: t4("Beijing South (北京南站) ↔ Shanghai Hongqiao (上海虹桥站)", "北京南站 ↔ 上海虹桥站", "北京南駅 ↔ 上海虹橋駅", "베이징남역(北京南站) ↔ 상하이홍차오역(上海虹桥站)"),
    tips: [
      t4("Pick 1-digit or 2-digit G-trains (G1–G27) for the fastest 4h 20m non-stop Fuxing service.", "优先选个位/两位数 G 字头标杆车（G1–G27），仅停 1–2 站，4 小时 20 分直达。", "1桁〜2桁のG列車（G1〜G27など）を選ぶと途中停車が少なく最短4時間20分で到着します。", "G1~G27 등 한두 자리 번호 열차가 정차역이 적어 최단 4시간 20분 만에 도착합니다."),
      t4("Your passport IS your e-ticket — scan it directly at the automatic gate; no paper ticket pickup needed.", "外国护照本身就是电子车票，在闸机直接刷护照即可进站，无需取纸质票。", "パスポートがそのまま乗車券になります。自動改札にパスポートをかざすだけで紙の切符は不要です。", "여권이 곧 승차권입니다. 종이 티켓 발권 없이 자동 개찰구에 여권을 스캔하고 바로 탑승하세요."),
      t4("Tickets open 15 days ahead; book on Railway 12306 (0 fee) or Trip.com (English UI, foreign cards).", "车票提前 15 天开售；可通过铁路 12306（免手续费）或 Trip.com（英文界面/外卡直付）预订。", "発売は15日前から。手数料無料の12306公式アプリか、日本語対応のTrip.comで予約できます。", "승차권은 15일 전 오픈됩니다. 수수료 없는 12306 또는 한국어 지원 트립닷컴에서 예매하세요."),
    ],
    faq: [
      {
        q: t4("Is the bullet train or flying better between Beijing and Shanghai?", "北京到上海坐高铁还是坐飞机更好？", "北京〜上海は新幹線と飛行機どちらがおすすめですか？", "베이징-상하이 이동은 고속철과 비행기 중 뭐가 더 좋나요?"),
        a: t4("The 4.5-hour bullet train wins for most travelers: city-center stations, zero weather delays, generous 28-inch luggage space, and no CCC power bank confiscation.", "绝大多数游客推荐 4.5 小时高铁：准点不延误、大行李友好、不受国内航班充电宝 3C 限制。", "遅延が少なく荷物制限も緩やかで、国内線のようなCCCバッテリー没収もないため、4.5時間の新幹線が圧倒的におすすめです。", "연착이 거의 없고 수하물·보조배터리 CCC 제약이 없는 4.5시간 고속철이 대부분 여행객에게 훨씬 편합니다."),
      },
    ],
  },
  {
    slug: "hong-kong-guangzhou",
    routeName: t4("Hong Kong ↔ Guangzhou High-Speed Train", "香港西九龙 ↔ 广州高铁", "香港西九龍⇔広州 高速鉄道", "홍콩 서구룡 ↔ 광저우 고속철도"),
    seoTitle: t4(
      "Hong Kong to Guangzhou Bullet Train (2026): 47-Min Schedule, West Kowloon Border & Fares",
      "2026 香港西九龙到广州高铁攻略：47 分钟直达、一地两检通关与票价",
      "香港〜広州 高速鉄道ガイド（2026）：47分直通・西九龍一地両検・料金",
      "홍콩-광저우 고속철도 가이드 (2026): 47분 직통·서구룡 출입국·요금"
    ),
    summary: t4(
      "Travel from Hong Kong West Kowloon to Guangzhou South in 47 minutes or Guangzhou East in 1h 35m. Complete both HK exit and Mainland immigration inside West Kowloon Station before boarding.",
      "香港西九龙站 47 分钟直达广州南站，或 1 小时 35 分直达市中心广州东站；在西九龙站内一次完成香港出境与中国内地入境（一地两检）。",
      "香港西九龍駅から広州南駅へ最短47分、市街地の広州東駅へ約1時間35分。西九龍駅内で香港出国と中国入国（一地両検）をまとめて済ませられます。",
      "홍콩 서구룡역에서 광저우남역까지 47분, 시내 중심 광저우동역까지 1시간 35분! 서구룡역 안에서 홍콩 출국과 중국 입국 심사를 한 번에 마칩니다."
    ),
    duration: t4("47 min (Guangzhou South) / 1h 35m (Guangzhou East)", "47 分钟（广州南）/ 1 小时 35 分（广州东）", "47分（広州南）／1時間35分（広州東）", "47분(광저우남) / 1시간 35분(광저우동)"),
    distanceKm: 142,
    frequency: t4("35+ daily trains", "每日 35+ 趟", "毎日35本以上", "매일 35회 이상"),
    secondClass: t4("¥215 (~$30 / HK$235)", "¥215（约 HK$235）", "215元（約4,500円）", "215위안 (약 4만 2천원)"),
    firstClass: t4("¥323 – ¥344 (~$45–$48)", "¥323 – ¥344", "323〜344元", "323~344위안"),
    businessClass: t4("¥452 – ¥645 (~$63–$90)", "¥452 – ¥645", "452〜645元", "452~645위안"),
    stations: t4("Hong Kong West Kowloon ↔ Guangzhou South / Guangzhou East", "香港西九龙 ↔ 广州南 / 广州东", "香港西九龍 ↔ 広州南／広州東", "홍콩 서구룡 ↔ 광저우남 / 광저우동"),
    tips: [
      t4("Arrive at West Kowloon Station at least 60 minutes early (75 min on weekends) to clear both HK exit and China immigration.", "务必提前 60 分钟（周末 75 分钟）到达香港西九龙站办理一地两检通关。", "香港西九龍駅での一地両検（出国＋入国審査）のため、発車60分前（週末は75分前）に到着してください。", "서구룡역 출국+입국 심사를 위해 출발 최소 60분 전(주말 75분 전)에 도착하세요."),
      t4("Choose Guangzhou East (广州东) if staying in Tianhe/central Guangzhou; choose Guangzhou South (广州南) for faster 47-min trains or Canton Fair connections.", "住天河市中心优先选广州东站；追求 47 分钟最快车程或换乘高铁选广州南站。", "市内中心部（天河エリア）なら広州東駅、47分の最速便や乗り継ぎなら広州南駅が便利です。", "시내 중심(톈허) 숙소라면 광저우동역, 47분 최단 시간이나 환승은 광저우남역이 유리합니다."),
    ],
    faq: [
      {
        q: t4("Can I use 240-hour visa-free transit entering from Hong Kong West Kowloon?", "从香港西九龙坐高铁去广州可以用 240 小时过境免签吗？", "香港西九龍駅から広州へ240時間トランジット免除で入国できますか？", "홍콩 서구룡역에서 광저우로 240시간 경유 무비자 입국이 되나요?"),
        a: t4("Yes (since Nov 5, 2025), as long as your onward exit from Mainland China is to a THIRD country/region (NOT back to Hong Kong).", "可以（2025 年 11 月 5 日起支持），前提是离开中国大陆时前往第三国/地区（不能再回香港）。", "はい、可能です。ただし中国本土からの出国先は香港以外の第3国・地域である必要があります。", "네, 가능합니다. 단 중국 본토에서 출국할 때 홍콩이 아닌 제3국·지역으로 나가야 합니다."),
      },
    ],
  },
  {
    slug: "hong-kong-shenzhen",
    routeName: t4("Hong Kong ↔ Shenzhen Bullet Train", "香港西九龙 ↔ 深圳福田/深圳北高铁", "香港西九龍⇔深圳 高速鉄道", "홍콩 서구룡 ↔ 선전 고속철도"),
    seoTitle: t4(
      "Hong Kong to Shenzhen Train (2026): 14-Min Bullet Train vs. MTR Lo Wu/Lok Ma Chau",
      "2026 香港到深圳高铁攻略：14 分钟直达福田、票价与港铁口岸对比",
      "香港〜深圳 高速鉄道（2026）：14分で福田直通・MTR羅湖との比較",
      "홍콩-선전 고속철도 (2026): 14분 푸톈 직통·요금 및 MTR 국경 비교"
    ),
    summary: t4(
      "Zip from Hong Kong West Kowloon to Shenzhen Futian in just 14 minutes (or Shenzhen North in 18 minutes) with co-located border control inside West Kowloon Station.",
      "香港西九龙 14 分钟直达深圳福田站、18 分钟直达深圳北站，全程空调舒适且站内一次完成两地通关。",
      "香港西九龍から深圳福田駅までわずか14分（深圳北駅まで18分）。西九龍駅内でまとめて出入国審査を済ませられます。",
      "홍콩 서구룡에서 선전 푸톈역까지 단 14분(선전북역 18분)! 서구룡역 내에서 출입국 심사를 한 번에 마칩니다."
    ),
    duration: t4("14 min (Futian) / 18 min (Shenzhen North)", "14 分钟（福田）/ 18 分钟（深圳北）", "14分（福田）／18分（深圳北）", "14분(푸톈) / 18분(선전북)"),
    distanceKm: 26,
    frequency: t4("100+ daily trains (every 10–15 min)", "每日 100+ 趟（每 10–15 分钟一班）", "毎日100本以上（10〜15分間隔）", "매일 100회 이상 (10~15분 간격)"),
    secondClass: t4("¥68–¥75 (~$9.50–$10.50)", "¥68–¥75", "68〜75元（約1,400〜1,600円）", "68~75위안 (약 1만 3천~1만 5천원)"),
    firstClass: t4("¥109–¥120 (~$15–$17)", "¥109–¥120", "109〜120元", "109~120위안"),
    businessClass: t4("¥204–¥225 (~$28–$31)", "¥204–¥225", "204〜225元", "204~225위안"),
    stations: t4("Hong Kong West Kowloon ↔ Futian (福田) / Shenzhen North (深圳北)", "香港西九龙 ↔ 福田 / 深圳北", "香港西九龍 ↔ 福田／深圳北", "홍콩 서구룡 ↔ 푸톈 / 선전북"),
    tips: [
      t4("Choose Futian (福田) for central Shenzhen shopping & Huaqiangbei; choose Shenzhen North (深圳北) for onward bullet trains to Guilin, Xiamen, or Changsha.", "去深圳福田中心区或华强北选福田站；换乘长途高铁去桂林/厦门/长沙选深圳北站。", "中心部や華強北へは福田駅、桂林・厦門など長距離新幹線への乗継は深圳北駅を選びましょう。", "선전 시내·화창베이는 푸톈역, 구이린·샤먼 등 장거리 고속철 환승은 선전북역이 편리합니다."),
    ],
    faq: [
      {
        q: t4("Is the 14-min HSR or MTR East Rail to Lo Wu/Lok Ma Chau cheaper?", "14 分钟高铁和港铁罗湖/落马洲哪个更便宜？", "14分高速鉄道とMTR羅湖・落馬洲はどちらが安いですか？", "14분 고속철과 MTR 로우/록마차우 중 어느 쪽이 저렴한가요?"),
        a: t4("MTR to Lo Wu/Lok Ma Chau costs ~HK$45–50 and needs no reservation, while HSR costs ~HK$75–85 but is much faster and more comfortable with big suitcases.", "港铁约 HK$45–50 且随到随走；高铁约 HK$75–85 但带大箱子更舒适快捷，且支持 240 小时过境免签入境。", "MTRは約HK$45〜50で予約不要、高速鉄道は約HK$75〜85ですがスーツケース移動が圧倒的に快適です。", "MTR은 약 HK$45~50로 예약이 필요 없고, 고속철은 약 HK$75~85지만 큰 캐리어로 이동할 때 훨씬 쾌적합니다."),
      },
    ],
  },
  {
    slug: "shanghai-hangzhou",
    routeName: t4("Shanghai ↔ Hangzhou Bullet Train", "上海 ↔ 杭州高铁", "上海⇔杭州 新幹線（高鉄）", "상하이 ↔ 항저우 고속철도"),
    seoTitle: t4(
      "Shanghai to Hangzhou High-Speed Train (2026): 45-Min Day Trip Guide & Fares",
      "2026 上海到杭州高铁攻略：45 分钟直达西湖一日游票价与车站选择",
      "上海〜杭州 新幹線ガイド（2026）：45分で西湖日帰り・料金と駅選び",
      "상하이-항저우 고속철도 가이드 (2026): 45분 서호 당일치기 요금 및 역 선택"
    ),
    summary: t4(
      "Shanghai Hongqiao to Hangzhou East takes just 45 minutes with trains every 10–15 minutes — China's easiest bullet-train day trip to West Lake & Longjing Tea Village.",
      "上海虹桥到杭州东站最快仅 45 分钟、每 10–15 分钟一班，是去西湖与龙井茶村最轻松的一日游高铁路线。",
      "上海虹橋駅から杭州東駅まで最短45分・10〜15分間隔で運行。西湖や龍井茶村への日帰り旅行に最適です。",
      "상하이홍차오역에서 항저우동역까지 최단 45분, 10~15분 간격 운행! 서호와 룽징 차밭 당일치기 최고의 노선입니다."
    ),
    duration: t4("45 min – 1h 05m", "45 分钟 – 1 小时 05 分", "45分〜1時間5分", "45분 ~ 1시간 5분"),
    distanceKm: 175,
    frequency: t4("120+ daily trains", "每日 120+ 趟", "毎日120本以上", "매일 120회 이상"),
    secondClass: t4("¥73 – ¥82 (~$10–$11.50)", "¥73 – ¥82", "73〜82元（約1,500〜1,700円）", "73~82위안 (약 1만 4천~1만 6천원)"),
    firstClass: t4("¥117 – ¥131 (~$16–$18)", "¥117 – ¥131", "117〜131元", "117~131위안"),
    businessClass: t4("¥219 – ¥268 (~$30–$37)", "¥219 – ¥268", "219〜268元", "219~268위안"),
    stations: t4("Shanghai Hongqiao (上海虹桥) ↔ Hangzhou East (杭州东) / Hangzhou (杭州站)", "上海虹桥 ↔ 杭州东 / 杭州站", "上海虹橋 ↔ 杭州東／杭州駅", "상하이홍차오 ↔ 항저우동 / 항저우역"),
    tips: [
      t4("Hangzhou Station (杭州站) is closest to West Lake (10 min by metro/taxi), while Hangzhou East (杭州东) has the most frequent 45-min departures.", "杭州站离西湖最近（地铁/打车 10 分钟），杭州东站班次最密（45 分钟直达）。", "西湖に一番近いのは杭州駅（地下鉄10分）、本数が圧倒的に多いのは杭州東駅です。", "서호와 가장 가까운 곳은 항저우역(지하철 10분), 배차가 가장 많은 곳은 항저우동역입니다."),
    ],
    faq: [
      {
        q: t4("Can I do Hangzhou as a day trip from Shanghai?", "从上海当天往返杭州一日游来得及吗？", "上海から杭州へ日帰り旅行は可能ですか？", "상하이에서 항저우 당일치기 여행이 가능한가요?"),
        a: t4("Easily! Catch an 08:00 train from Shanghai Hongqiao, spend the day around West Lake & Longjing Village, and take a 20:00 train back.", "完全来得及！早 8 点上海虹桥出发，白天逛西湖+龙井茶村，晚 8 点坐 45 分钟高铁回上海非常轻松。", "余裕で可能です！朝8時に上海虹橋を出て西湖と龍井茶村を満喫し、夜20時の新幹線で戻れます。", "충분히 가능합니다! 오전 8시 상하이홍차오 출발, 서호와 룽징 차밭을 둘러보고 저녁 8시 열차로 돌아오면 완벽합니다."),
      },
    ],
  },
  {
    slug: "chengdu-chongqing",
    routeName: t4("Chengdu ↔ Chongqing High-Speed Train", "成都 ↔ 重庆高铁", "成都⇔重慶 新幹線（高鉄）", "청두 ↔ 충칭 고속철도"),
    seoTitle: t4(
      "Chengdu to Chongqing Bullet Train (2026): 1-Hour Schedule, Stations & Fares",
      "2026 成都到重庆高铁攻略：1 小时直达票价、成都东/沙坪坝/重庆北站选择",
      "成都〜重慶 新幹線ガイド（2026）：最短62分・料金・駅選び完全解説",
      "청두-충칭 고속철도 가이드 (2026): 최단 62분·요금 및 역 선택 총정리"
    ),
    summary: t4(
      "Link Chengdu's Giant Pandas with Chongqing's cyberpunk skyline in just 62 minutes via 350 km/h Fuxing bullet trains departing every 10–15 minutes.",
      "350 km/h 复兴号仅需 62 分钟即可把成都大熊猫基地与重庆 8D 赛博夜景无缝串联，每 10–15 分钟一班。",
      "成都のパンダ基地と重慶のサイバーパンク夜景を最短62分で結ぶ時速350kmの復興号。10〜15分間隔で運行しています。",
      "청두 판다 기지와 충칭 사이버펑크 야경을 최단 62분 만에 연결하는 시속 350km 푸싱호! 10~15분 간격으로 운행됩니다."
    ),
    duration: t4("62 min – 1h 30m", "62 分钟 – 1 小时 30 分", "62分〜1時間30分", "62분 ~ 1시간 30분"),
    distanceKm: 308,
    frequency: t4("90+ daily trains", "每日 90+ 趟", "毎日90本以上", "매일 90회 이상"),
    secondClass: t4("¥146 – ¥157 (~$20–$22)", "¥146 – ¥157", "146〜157元（約3,000〜3,300円）", "146~157위안 (약 2만 8천~3만원)"),
    firstClass: t4("¥233 – ¥252 (~$32–$35)", "¥233 – ¥252", "233〜252元", "233~252위안"),
    businessClass: t4("¥438 – ¥495 (~$61–$69)", "¥438 – ¥495", "438〜495元", "438~495위안"),
    stations: t4("Chengdu East (成都东) ↔ Chongqing North (重庆北) / Shapingba (沙坪坝)", "成都东 ↔ 重庆北 / 沙坪坝", "成都東 ↔ 重慶北／沙坪壩", "청두동 ↔ 충칭북 / 사핑바"),
    tips: [
      t4("Shapingba (沙坪坝) gets the fastest 62-min trains; Chongqing North (重庆北) is closest to Jiefangbei & Hongyadong.", "沙坪坝站停靠最快 62 分钟车次；去解放碑和洪崖洞选重庆北站最顺路。", "最速62分便は沙坪壩駅発着。解放碑・洪崖洞エリアへは重慶北駅が近くて便利です。", "최단 62분 열차는 사핑바역, 해방비·홍야동 숙소는 충칭북역이 가장 가깝습니다."),
    ],
    faq: [
      {
        q: t4("Do I need to book Chengdu–Chongqing trains far in advance?", "成都到重庆高铁需要提前很久抢票吗？", "成都〜重慶の新幹線は早めに予約すべきですか？", "청두-충칭 고속철은 미리 예매해야 하나요?"),
        a: t4("On normal weekdays you can often book 1–3 days ahead, but book 7–15 days early for Friday–Sunday weekends and Chinese holidays.", "平时提前 1–3 天一般都有票，但周五至周日及节假日建议提前 7–15 天锁定。", "平日は1〜3日前でも取れますが、金〜日曜や連休は7〜15日前の予約が安心です。", "평일은 1~3일 전에도 여유가 있지만, 금~일 주말과 연휴에는 7~15일 전 예매를 권장합니다."),
      },
    ],
  },
  {
    slug: "beijing-xian",
    routeName: t4("Beijing ↔ Xi'an High-Speed Train", "北京 ↔ 西安高铁", "北京⇔西安 新幹線（高鉄）", "베이징 ↔ 시안 고속철도"),
    seoTitle: t4(
      "Beijing to Xi'an Bullet Train (2026): 4h 11m Schedule, Fares & Overnight Sleeper",
      "2026 北京西到西安北高铁攻略：4 小时 11 分票价、车次与动卧对比",
      "北京〜西安 新幹線ガイド（2026）：最短4時間11分・料金・予約方法",
      "베이징-시안 고속철도 가이드 (2026): 최단 4시간 11분·요금 및 예매 팁"
    ),
    summary: t4(
      "Reach Xi'an's Terracotta Warriors from Beijing West in just 4h 11m by high-speed bullet train (plus overnight D-sleeper options). Fares, stations & foreign passport tips.",
      "从北京西站乘复兴号最快 4 小时 11 分直达西安北站看兵马俑，也有夕发朝至动卧可选。",
      "北京西駅から兵馬俑のある西安北駅まで新幹線で最短4時間11分。料金・駅アクセス・外国人パスポート乗車を解説。",
      "베이징서역에서 병마용이 있는 시안북역까지 고속철 최단 4시간 11분! 요금·역 이동·외국인 탑승 팁을 정리했습니다."
    ),
    duration: t4("4h 11m – 5h 30m", "4 小时 11 分 – 5 小时 30 分", "4時間11分〜5時間30分", "4시간 11분 ~ 5시간 30분"),
    distanceKm: 1216,
    frequency: t4("25+ daily G-trains", "每日 25+ 趟", "毎日25本以上", "매일 25회 이상"),
    secondClass: t4("¥515 – ¥585 (~$72–$81)", "¥515 – ¥585", "515〜585元（約10,800〜12,200円）", "515~585위안 (약 10만~11만 5천원)"),
    firstClass: t4("¥824 – ¥936 (~$114–$130)", "¥824 – ¥936", "824〜936元", "824~936위안"),
    businessClass: t4("¥1,627 – ¥1,980 (~$226–$275)", "¥1,627 – ¥1,980", "1,627〜1,980元", "1,627~1,980위안"),
    stations: t4("Beijing West (北京西) ↔ Xi'an North (西安北)", "北京西 ↔ 西安北", "北京西駅 ↔ 西安北駅", "베이징서역(北京西) ↔ 시안북역(西安北)"),
    tips: [
      t4("Xi'an North connects directly to Metro Line 2 & Line 4 (30 min to Bell Tower / Muslim Quarter).", "西安北站直连地铁 2 号线和 4 号线，30 分钟直达钟楼和回民街。", "西安北駅は地下鉄2号線・4号線に直結しており、鐘楼・回民街まで約30分です。", "시안북역은 지하철 2·4호선과 직결되어 종루·회민거리까지 약 30분이면 도착합니다."),
    ],
    faq: [
      {
        q: t4("Which Beijing station do Xi'an bullet trains depart from?", "北京去西安的高铁在哪个火车站坐？", "北京発西安行きの新幹線はどの駅から出ますか？", "베이징에서 시안행 고속철은 어느 역에서 타나요?"),
        a: t4("Almost all Beijing–Xi'an high-speed trains depart from Beijing West Station (北京西站), NOT Beijing South.", "几乎全部北京至西安高铁均从北京西站发车，切勿走错去北京南站。", "ほぼ全便が「北京西駅」発着です。北京南駅と間違えないようご注意ください。", "거의 모든 베이징-시안 고속철은 베이징남역이 아니라 '베이징서역(北京西站)'에서 출발합니다."),
      },
    ],
  },
  {
    slug: "shanghai-suzhou",
    routeName: t4("Shanghai ↔ Suzhou Bullet Train", "上海 ↔ 苏州高铁", "上海⇔蘇州 新幹線（高鉄）", "상하이 ↔ 쑤저우 고속철도"),
    seoTitle: t4(
      "Shanghai to Suzhou Bullet Train (2026): 25-Min Classical Gardens Day Trip & Fares",
      "2026 上海到苏州高铁攻略：25 分钟园林一日游票价与苏州站选择",
      "上海〜蘇州 新幹線ガイド（2026）：25分で世界遺産庭園へ日帰り・料金",
      "상하이-쑤저우 고속철도 가이드 (2026): 25분 고전 정원 당일치기 요금 및 역"
    ),
    summary: t4(
      "Shanghai to Suzhou takes just 25 minutes and costs under $6 — one of the best half-day or full-day bullet train trips from Shanghai.",
      "上海到苏州高铁仅需 25 分钟、票价不到 40 元，是游览拙政园与平江路最省心的当日往返路线。",
      "上海から蘇州へわずか25分・約800円。拙政園や平江路を巡る日帰り旅行に最適です。",
      "상하이에서 쑤저우까지 단 25분, 약 7천원대! 졸정원과 평강로를 둘러보는 최고의 당일치기 코스입니다."
    ),
    duration: t4("23 – 35 min", "23 – 35 分钟", "23〜35分", "23~35분"),
    distanceKm: 84,
    frequency: t4("150+ daily trains", "每日 150+ 趟", "毎日150本以上", "매일 150회 이상"),
    secondClass: t4("¥35 – ¥40 (~$5–$5.50)", "¥35 – ¥40", "35〜40元（約750〜850円）", "35~40위안 (약 7천~8천원)"),
    firstClass: t4("¥56 – ¥65 (~$8–$9)", "¥56 – ¥65", "56〜65元", "56~65위안"),
    businessClass: t4("¥119 – ¥139 (~$16–$19)", "¥119 – ¥139", "119〜139元", "119~139위안"),
    stations: t4("Shanghai / Shanghai Hongqiao ↔ Suzhou Station (苏州站)", "上海站 / 上海虹桥 ↔ 苏州站", "上海駅／上海虹橋 ↔ 蘇州駅", "상하이역 / 상하이홍차오 ↔ 쑤저우역"),
    tips: [
      t4("Always book Suzhou Station (苏州站), NOT Suzhou North — Suzhou Station is 10 minutes from Humble Administrator's Garden & Pingjiang Road.", "务必买到“苏州站”（不要买苏州北站），苏州站离拙政园、苏州博物馆和平江路仅 10 分钟。", "必ず「蘇州駅」着を選んでください（蘇州北駅は郊外です）。蘇州駅から拙政園まで約10分です。", "반드시 '쑤저우역(苏州站)' 도착으로 예매하세요(쑤저우북역은 외곽). 졸정원까지 10분 거리입니다."),
    ],
    faq: [
      {
        q: t4("Can I buy Shanghai–Suzhou tickets on the same day?", "上海到苏州高铁能当天买票吗？", "上海〜蘇州の新幹線は当日券で買えますか？", "상하이-쑤저우 고속철은 당일 예매도 가능한가요?"),
        a: t4("Yes on weekdays, though booking 2–3 days ahead guarantees your preferred morning departure time.", "工作日通常可当天买到，但提前 2–3 天买更能锁定理想的早班时间。", "平日は当日でも購入可能ですが、希望の朝便を確保するには2〜3日前の予約がおすすめです。", "평일은 당일 예매도 가능하지만, 원하는 오전 시간대를 잡으려면 2~3일 전 예매를 추천합니다."),
      },
    ],
  },
  {
    slug: "guangzhou-guilin",
    routeName: t4("Guangzhou ↔ Guilin / Yangshuo Bullet Train", "广州南 ↔ 桂林/阳朔高铁", "広州南⇔桂林・陽朔 新幹線", "광저우남 ↔ 구이린·양숴 고속철도"),
    seoTitle: t4(
      "Guangzhou to Guilin & Yangshuo Bullet Train (2026): 2.5h Schedule, Stations & Fares",
      "2026 广州南到桂林/阳朔高铁攻略：2.5 小时直达喀斯特山水票价与车站",
      "広州〜桂林・陽朔 新幹線ガイド（2026）：約2.5時間・料金・駅アクセス",
      "광저우-구이린·양숴 고속철도 가이드 (2026): 2시간 30분 요금 및 역 안내"
    ),
    summary: t4(
      "Ride from Guangzhou South to Yangshuo in 2h 10m or Guilin in 2h 35m — the fastest gateway from Hong Kong & Guangzhou to the Li River karst mountains.",
      "从广州南站 2 小时 10 分直达阳朔站、2 小时 35 分直达桂林西/桂林北站，是从香港与广州前往漓江山水的最快通道。",
      "広州南駅から陽朔駅まで2時間10分、桂林まで2時間35分。香港・広州から漓江の絶景へ向かう最速ルートです。",
      "광저우남역에서 양숴역까지 2시간 10분, 구이린까지 2시간 35분! 홍콩·광저우에서 리강 카르스트 절경으로 가는 가장 빠른 길입니다."
    ),
    duration: t4("2h 10m (Yangshuo) / 2h 35m (Guilin)", "2 小时 10 分（阳朔）/ 2 小时 35 分（桂林）", "2時間10分（陽朔）／2時間35分（桂林）", "2시간 10분(양숴) / 2시간 35분(구이린)"),
    distanceKm: 440,
    frequency: t4("40+ daily D/G trains", "每日 40+ 趟动车/高铁", "毎日40本以上", "매일 40회 이상"),
    secondClass: t4("¥139 – ¥165 (~$19–$23)", "¥139 – ¥165", "139〜165元（約2,900〜3,500円）", "139~165위안 (약 2만 7천~3만 2천원)"),
    firstClass: t4("¥222 – ¥264 (~$31–$37)", "¥222 – ¥264", "222〜264元", "222~264위안"),
    businessClass: t4("¥420 – ¥500 (~$58–$70)", "¥420 – ¥500", "420〜500元", "420~500위안"),
    stations: t4("Guangzhou South (广州南) ↔ Yangshuo (阳朔) / Guilin West (桂林西)", "广州南 ↔ 阳朔 / 桂林西", "広州南 ↔ 陽朔／桂林西", "광저우남 ↔ 양숴 / 구이린서"),
    tips: [
      t4("Yangshuo Station is in Xingping (15 min to the ¥20 banknote viewpoint, 45 min by shuttle bus to Yangshuo West Street).", "阳朔站位于兴坪古镇旁（距 20 元人民币打卡点 15 分钟，乘专线大巴 45 分钟到阳朔西街）。", "陽朔駅は興坪古鎮のすぐ近く（20元札の絶景ポイントまで15分、西街まではバス約45分）。", "양숴역은 싱핑 고진 인근(20위안 지폐 배경지 15분, 양숴 서가까지 셔틀버스 45분)에 있습니다."),
    ],
    faq: [
      {
        q: t4("Is there a direct train from Hong Kong West Kowloon to Guilin?", "香港西九龙有直达桂林的高铁吗？", "香港西九龍から桂林への直通新幹線はありますか？", "홍콩 서구룡에서 구이린까지 직통 고속철이 있나요?"),
        a: t4("Yes — 1 direct daily G-train (~3h 15m), plus dozens of easy 1-transfer connections via Guangzhou South or Shenzhen North.", "有！每天有 1 趟香港西九龙直达桂林西高铁（约 3 小时 15 分），另可在广州南或深圳北轻松中转。", "はい、1日1本の直通便（約3時間15分）があるほか、広州南駅乗り継ぎで多数運行されています。", "네, 하루 1회 직통 열차(약 3시간 15분)가 있으며 광저우남역 환승편도 매우 많습니다."),
      },
    ],
  },
];

export const CITY_METROS: CityMetroSpec[] = [
  {
    slug: "shanghai",
    cityName: t4("Shanghai", "上海", "上海", "상하이"),
    zhName: "上海地铁",
    seoTitle: t4(
      "Shanghai Metro Map (2026 HD English): 20 Lines, Tap Visa/MC, Maglev & Airport Link",
      "2026 上海地铁线路图高清（中英双语）：拍外卡进站、浦东磁悬浮与市域机场线",
      "上海地下鉄路線図 2026 最新版（日本語・英語）：クレカタッチ決済・リニア・浦東空港線",
      "상하이 지하철 노선도 2026 최신판: 해외카드 태그·푸동 공항철도·알리페이 QR"
    ),
    summary: t4(
      "Navigate Shanghai's 20-line metro network in 2026: tap foreign Visa/Mastercard directly at gates, ride the 8-min Maglev or 40-min PVG↔SHA Airport Link Line, and use Alipay Transport QR.",
      "2026 上海地铁 20 条线路完全指南：支持直接拍境外 Visa/Mastercard 进站，含浦东磁悬浮、40 分钟浦东↔虹桥市域机场线与支付宝乘车码攻略。",
      "全20路線の上海地下鉄完全ガイド。海外Visa/Mastercardのタッチ決済、浦東リニア（8分）、浦東⇔虹橋空港連絡線（40分）の乗り方を解説。",
      "20개 노선 상하이 지하철 완벽 가이드! 해외 Visa/Mastercard 태그 승차, 푸동 자기부상열차(8분), 푸동↔홍차오 공항철도(40분) 및 알리페이 교통 QR 안내."
    ),
    linesCount: 20,
    tapForeignCard: true,
    fareRange: t4("¥3 – ¥10 (~$0.40–$1.40)", "¥3 – ¥10", "3〜10元（約65〜210円）", "3~10위안 (약 600~2,000원)"),
    hours: t4("05:30 – 23:00 (Fri/Sat extended to 00:00 on core lines)", "05:30 – 23:00（周五/六核心线延至 00:00）", "05:30〜23:00（金土は主要路線0:00まで）", "05:30~23:00 (금·토 주요 노선 00:00 연장)"),
    airportLine: t4("Line 2 (PVG↔SHA), Maglev (¥40 w/ boarding pass), Airport Link Line (40 min PVG↔SHA)", "2 号线、磁悬浮（凭登机牌 ¥40）、市域机场线（40 分钟连浦东虹桥）", "2号線・リニア（搭乗券提示40元）・空港連絡線（浦東⇔虹橋40分）", "2호선·자기부상열차(탑승권 제시 40위안)·공항연결선(푸동↔홍차오 40분)"),
    keyLines: [
      t4("Line 2 (Green): Pudong Airport ↔ Lujiazui ↔ Nanjing East Rd (The Bund) ↔ People's Square ↔ Jing'an Temple ↔ Hongqiao", "2 号线：浦东机场 ↔ 陆家嘴 ↔ 南京东路（外滩）↔ 人民广场 ↔ 静安寺 ↔ 虹桥", "2号線：浦東空港 ↔ 陸家嘴 ↔ 南京東路（外灘）↔ 人民広場 ↔ 静安寺 ↔ 虹橋", "2호선: 푸동공항 ↔ 루자쭈이 ↔ 난징동루(와이탄) ↔ 인민광장 ↔ 징안쓰 ↔ 홍차오"),
      t4("Line 10 (Lilac): Yu Garden ↔ Xintiandi ↔ South Shaanxi Rd ↔ Hongqiao Airport/Station", "10 号线：豫园 ↔ 新天地 ↔ 陕西南路 ↔ 虹桥机场/高铁站", "10号線：豫園 ↔ 新天地 ↔ 陝西南路 ↔ 虹橋空港・駅", "10호선: 예원 ↔ 신톈디 ↔ 산시난루 ↔ 홍차오공항·역"),
      t4("Line 11 (Maroon): Direct to Shanghai Disney Resort (迪士尼站)", "11 号线：直达上海迪士尼度假区", "11号線：上海ディズニーリゾート直結", "11호선: 상하이 디즈니랜드 직결"),
    ],
    tips: [
      t4("Tap contactless Visa/Mastercard/Amex/JCB directly at any Shanghai Metro gate, or activate the free Alipay Shanghai Metro QR code.", "全网支持直接拍境外 Visa/Mastercard/Amex/JCB 实体卡，或免费开通支付宝上海地铁乘车码。", "全駅で海外Visa/Mastercard/JCBのタッチ決済、またはアリペイ上海地下鉄QRが使えます。", "전 역에서 해외 Visa/Mastercard 태그 승차 또는 알리페이 상하이 지하철 QR을 사용할 수 있습니다."),
      t4("Every bag must pass through the X-ray security scanner before entering turnstiles.", "所有背包和手提袋进闸前均须过 X 光安检。", "改札前にすべての荷物をX線検査に通す必要があります。", "개찰구 진입 전 모든 가방은 X선 보안 검색대를 통과해야 합니다."),
    ],
    faq: [
      {
        q: t4("Can I buy a Shanghai Pass at Pudong Airport?", "浦东机场可以买 Shanghai Pass 上海交通卡吗？", "浦東空港でShanghai Passは買えますか？", "푸동공항에서 상하이 패스(Shanghai Pass)를 살 수 있나요?"),
        a: t4("Yes, at the Pudong Airport (PVG) T1/T2 service desks — though tapping a contactless foreign credit card or using Alipay QR costs zero card deposit.", "可以，在浦东 T1/T2 服务台有售；但如果直接拍境外信用卡或用支付宝乘车码则完全免购卡费。", "はい、浦東空港T1/T2案内所で購入できます。ただしクレカタッチやアリペイQRならカード代不要でより手軽です。", "네, 푸동공항 T1/T2 안내 데스크에서 구매 가능하지만 해외카드 태그나 알리페이 QR이 카드 비용 없이 더 간편합니다."),
      },
    ],
  },
  {
    slug: "beijing",
    cityName: t4("Beijing", "北京", "北京", "베이징"),
    zhName: "北京地铁",
    seoTitle: t4(
      "Beijing Subway Map (2026 HD English): 27 Lines, Tap Visa/MC, Forbidden City & Airport Express",
      "2026 北京地铁线路图高清（中英双语）：全线拍外卡、故宫天安门与双机场快轨",
      "北京地下鉄路線図 2026 最新版（日本語・英語）：全線クレカタッチ・故宮・空港線",
      "베이징 지하철 노선도 2026 최신판: 전 노선 해외카드 태그·자금성·공항철도"
    ),
    summary: t4(
      "Every Beijing Subway line plus Capital & Daxing Airport Express accepts direct foreign Visa/Mastercard tap-to-ride in 2026. Key tourist lines for Forbidden City, Temple of Heaven & Summer Palace.",
      "2026 北京地铁全线及首都/大兴双机场快轨均支持直接拍境外 Visa/Mastercard 进站。含故宫、天安门、天坛、颐和园核心线路速查。",
      "北京地下鉄は全路線＋首都/大興空港エクスプレスで海外Visa/Mastercardタッチ決済に対応。故宮・天壇・頤和園への路線をまとめました。",
      "베이징 지하철 전 노선과 수도·다싱 공항철도 모두 해외 Visa/Mastercard 태그 승차 지원! 자금성·천단·이화원 핵심 노선을 정리했습니다."
    ),
    linesCount: 27,
    tapForeignCard: true,
    fareRange: t4("¥3 – ¥9 (~$0.40–$1.25)", "¥3 – ¥9", "3〜9元（約65〜190円）", "3~9위안 (약 600~1,800원)"),
    hours: t4("05:00 – 23:15", "05:00 – 23:15", "05:00〜23:15", "05:00~23:15"),
    airportLine: t4("Capital Airport Express (¥25, 20 min) & Daxing Airport Express (¥35, 19 min)", "首都机场线（¥25，20 分钟）、大兴机场线（¥35，19 分钟）", "首都空港線（25元・20分）・大興空港線（35元・19分）", "수도공항선(25위안·20분) & 다싱공항선(35위안·19분)"),
    keyLines: [
      t4("Line 1 (Red): Tiananmen West/East (Forbidden City) ↔ Wangfujing ↔ Guomao ↔ Universal Beijing Resort", "1 号线：天安门东/西（故宫）↔ 王府井 ↔ 国贸 ↔ 环球度假区", "1号線：天安門東/西（故宮）↔ 王府井 ↔ 国貿 ↔ ユニバーサル北京", "1호선: 천안문 동/서(자금성) ↔ 왕푸징 ↔ 궈마오 ↔ 유니버설 베이징"),
      t4("Line 4 (Teal): Beijing South Railway Station ↔ Xidan ↔ Summer Palace (Beigongmen)", "4 号线：北京南站 ↔ 西单 ↔ 颐和园（北宫门）", "4号線：北京南駅 ↔ 西単 ↔ 頤和園（北宮門）", "4호선: 베이징남역 ↔ 시단 ↔ 이화원(북궁문)"),
      t4("Line 5 & Line 8: Temple of Heaven East Gate (Line 5), Qianmen & Olympic Park (Line 8)", "5/8 号线：天坛东门（5 号线）、前门与奥林匹克公园（8 号线）", "5/8号線：天壇東門（5号線）・前門・オリンピック公園（8号線）", "5·8호선: 천단동문(5호선), 전문·올림픽공원(8호선)"),
    ],
    tips: [
      t4("Tap the SAME physical Visa/Mastercard on both entry and exit turnstiles — zero app setup needed.", "进出闸机拍同一张境外 Visa/Mastercard 实体卡即可，完全免开 App。", "入出場とも同じ海外Visa/MastercardをタッチするだけでOKです。", "입출구 모두 동일한 해외 Visa/Mastercard를 태그하면 앱 설정 없이 바로 이용됩니다."),
    ],
    faq: [
      {
        q: t4("Which Beijing subway exit is best for the Forbidden City?", "去故宫坐北京地铁哪一站下最好？", "故宮博物院へはどの地下鉄駅が最寄りですか？", "자금성은 베이징 지하철 어느 역에서 내려야 하나요?"),
        a: t4("Line 1 Tiananmen East (天安门东) or Tiananmen West (天安门西) — note you need a Tiananmen Square or Forbidden City reservation to clear the street security checkpoint.", "1 号线天安门东或天安门西站，注意过街安检须持故宫或天安门广场预约记录与护照原件。", "1号線の天安門東駅または天安門西駅です。駅出口の保安検査で予約画面とパスポート原本が必要です。", "1호선 천안문동역 또는 천안문서역이며, 출구 보안 검색 시 예약 내역과 여권 원본이 필요합니다."),
      },
    ],
  },
  {
    slug: "shenzhen",
    cityName: t4("Shenzhen", "深圳", "深圳", "선전"),
    zhName: "深圳地铁",
    seoTitle: t4(
      "Shenzhen Metro Map (2026 HD English): 17 Lines, Hong Kong Border, Huaqiangbei & Tap Card",
      "2026 深圳地铁线路图高清（中英双语）：福田/罗湖口岸、华强北与拍外卡指南",
      "深圳地下鉄路線図 2026 最新版（日本語・英語）：香港国境・華強北・クレカタッチ対応",
      "선전 지하철 노선도 2026 최신판: 홍콩 국경·화창베이·해외카드 태그 승차"
    ),
    summary: t4(
      "Navigate Shenzhen's 17-line metro in 2026: direct border connections at Luohu (Line 1), Futian Checkpoint (Line 4/10), Shenzhen Bay (Line 13), and Huaqiangbei tech market.",
      "2026 深圳地铁 17 条线路速查：无缝对接罗湖口岸（1 号线）、福田口岸（4/10 号线）、深圳湾口岸（13 号线）与华强北，支持境外外卡拍闸。",
      "2026年最新・全17路線の深圳地下鉄ガイド。羅湖（1号線）・福田口岸（4/10号線）・華強北へのアクセスと海外クレカタッチ決済を網羅。",
      "2026 최신 선전 지하철 17개 노선 가이드! 로우(1호선)·푸톈(4·10호선) 홍콩 국경 및 화창베이 노선, 해외카드 태그 승차 방법을 정리했습니다."
    ),
    linesCount: 17,
    tapForeignCard: true,
    fareRange: t4("¥2 – ¥11 (~$0.30–$1.50)", "¥2 – ¥11", "2〜11元（約45〜230円）", "2~11위안 (약 400~2,200원)"),
    hours: t4("06:20 – 23:00", "06:20 – 23:00", "06:20〜23:00", "06:20~23:00"),
    airportLine: t4("Line 11 Express (30 min from SZX Airport to Futian CBD)", "11 号线快线（30 分钟从宝安机场直达福田中心区）", "11号線快速（宝安空港〜福田CBD約30分）", "11호선 급행 (바오안공항 ↔ 푸톈 도심 30분)"),
    keyLines: [
      t4("Line 1 (Green): Luohu HK Border ↔ Dongmen ↔ Huaqiang Rd (Huaqiangbei) ↔ Window of the World", "1 号线：罗湖口岸 ↔ 东门 ↔ 华强路（华强北）↔ 世界之窗", "1号線：羅湖国境 ↔ 東門 ↔ 華強路（華強北）↔ 世界の窓", "1호선: 로우 국경 ↔ 둥먼 ↔ 화창루(화창베이) ↔ 세계의 창"),
      t4("Line 4 (Red): Futian Checkpoint (HK Lok Ma Chau) ↔ Convention Center ↔ Shenzhen North HSR", "4 号线：福田口岸 ↔ 会展中心 ↔ 深圳北高铁站", "4号線：福田口岸 ↔ 会展中心 ↔ 深圳北新幹線駅", "4호선: 푸톈 국경 ↔ 컨벤션센터 ↔ 선전북 고속철역"),
      t4("Line 11 (Purple): SZX Airport ↔ Qianhai ↔ Futian HSR Station", "11 号线：深圳宝安机场 ↔ 前海 ↔ 福田高铁站", "11号線：深圳宝安空港 ↔ 前海 ↔ 福田高速鉄道駅", "11호선: 선전 바오안공항 ↔ 첸하이 ↔ 푸톈 고속철역"),
    ],
    tips: [
      t4("Shenzhen Metro accepts contactless foreign Visa/Mastercard and Alipay Shenzhen Metro QR at every station.", "深圳地铁全线支持拍境外 Visa/Mastercard 与支付宝深圳地铁乘车码。", "深圳地下鉄は海外Visa/Mastercardタッチ決済およびアリペイ深圳地下鉄QRに対応しています。", "선전 지하철은 전 역에서 해외 Visa/Mastercard 태그 및 알리페이 교통 QR을 지원합니다."),
    ],
    faq: [
      {
        q: t4("Which metro stop is Huaqiangbei electronics market?", "去深圳华强北电子市场坐地铁哪一站？", "華強北（ファーチャンベイ）電気街の最寄り駅は？", "선전 화창베이 전자상가는 어느 지하철역인가요?"),
        a: t4("Huaqiang North (华强北站 on Line 2/7) or Huaqiang Road (华强路站 on Line 1) — both drop you right in the middle of the markets.", "2/7 号线华强北站或 1 号线华强路站，出站即达核心电子城。", "2/7号線の「華強北駅」または1号線の「華強路駅」が電気街のど真ん中です。", "2·7호선 화창베이역(华强北站) 또는 1호선 화창루역(华强路站)에서 내리면 바로 전자상가 중심입니다."),
      },
    ],
  },
  {
    slug: "guangzhou",
    cityName: t4("Guangzhou", "广州", "広州", "광저우"),
    zhName: "广州地铁",
    seoTitle: t4(
      "Guangzhou Metro Map (2026 HD English): 16 Lines, Canton Fair, Baiyun Airport & Tap Card",
      "2026 广州地铁线路图高清（中英双语）：广交会琶洲、白云机场与拍外卡指南",
      "広州地下鉄路線図 2026 最新版（日本語・英語）：広交会・白雲空港・クレカタッチ対応",
      "광저우 지하철 노선도 2026 최신판: 캔톤페어·바이윈공항·해외카드 태그 승차"
    ),
    summary: t4(
      "Navigate Guangzhou Metro in 2026: tap foreign Visa/Mastercard directly at gates, reach Canton Fair (Line 8 Xingangdong/Pazhou), Baiyun Airport (Line 3), and Canton Tower.",
      "2026 广州地铁完全指南：支持全线拍境外外卡，直达广交会（8 号线新港东/琶洲）、白云机场（3 号线）与广州塔。",
      "2026年最新の広州地下鉄ガイド。海外クレカタッチ決済対応で、広交会（8号線）・白雲空港（3号線）・広州タワーへスムーズにアクセス。",
      "2026 최신 광저우 지하철 가이드! 해외카드 태그 승차 지원, 캔톤페어(8호선)·바이윈공항(3호선)·광저우 타워 핵심 노선 정리."
    ),
    linesCount: 16,
    tapForeignCard: true,
    fareRange: t4("¥2 – ¥14 (~$0.30–$2.00)", "¥2 – ¥14", "2〜14元（約45〜290円）", "2~14위안 (약 400~2,800원)"),
    hours: t4("06:00 – 23:30", "06:00 – 23:30", "06:00〜23:30", "06:00~23:30"),
    airportLine: t4("Line 3 North Extension (Baiyun Airport T1/T2 ↔ Zhujiang New Town / Canton Tower, 45 min)", "3 号线北延段（白云机场 T1/T2 ↔ 珠江新城/广州塔，45 分钟）", "3号線北延伸（白雲空港T1/T2 ↔ 珠江新城・広州タワー約45分）", "3호선 북연장선 (바이윈공항 T1/T2 ↔ 주장신성·광저우타워 45분)"),
    keyLines: [
      t4("Line 3 (Orange): Baiyun Airport ↔ Tiyu Xilu ↔ Zhujiang New Town ↔ Canton Tower", "3 号线：白云机场 ↔ 体育西路 ↔ 珠江新城 ↔ 广州塔", "3号線：白雲空港 ↔ 体育西路 ↔ 珠江新城 ↔ 広州タワー", "3호선: 바이윈공항 ↔ 티위시루 ↔ 주장신성 ↔ 광저우 타워"),
      t4("Line 8 (Teal): Canton Fair (Xingangdong & Pazhou) ↔ Chen Clan Academy", "8 号线：广交会（新港东/琶洲）↔ 陈家祠", "8号線：広交会（新港東・琶洲）↔ 陳家祠", "8호선: 캔톤페어(신강둥·파저우) ↔ 진가사"),
      t4("Line 2 (Blue): Guangzhou South HSR ↔ Haizhu Square ↔ Yuexiu Park", "2 号线：广州南高铁站 ↔ 海珠广场 ↔ 越秀公园", "2号線：広州南新幹線駅 ↔ 海珠広場 ↔ 越秀公園", "2호선: 광저우남 고속철역 ↔ 하이주광장 ↔ 웨슈공원"),
    ],
    tips: [
      t4("Avoid Line 3 Tiyu Xilu transfer between 08:00–09:30 and 17:30–19:30 — it is China's busiest metro interchange.", "尽量避开早 08:00–09:30 与晚 17:30–19:30 在体育西路站换乘 3 号线。", "朝8:00〜9:30・夕17:30〜19:30の体育西路駅（3号線）は中国屈指の混雑となるため避けるのが無難です。", "출퇴근 시간대(08:00~09:30, 17:30~19:30) 3호선 티위시루역 환승은 극심하게 혼잡하니 피하세요."),
    ],
    faq: [
      {
        q: t4("Which metro station is for the Canton Fair?", "去广交会展馆坐广州地铁哪一站？", "広交会（カントンフェア）の最寄り地下鉄駅は？", "광저우 캔톤페어 전시장 지하철역은 어디인가요?"),
        a: t4("Line 8 Xingangdong (新港东站) for Area A and Pazhou (琶洲站) for Areas B & C.", "8 号线新港东站直达 A 区，琶洲站直达 B/C 区。", "8号線の「新港東駅」がA館、「琶洲駅」がB・C館の最寄りです。", "8호선 신강둥역(A관)과 파저우역(B·C관)에서 바로 연결됩니다."),
      },
    ],
  },
  {
    slug: "chengdu",
    cityName: t4("Chengdu", "成都", "成都", "청두"),
    zhName: "成都地铁",
    seoTitle: t4(
      "Chengdu Metro Map (2026 HD English): 16 Lines, Panda Base Line 3 & Tianfu Airport Line 18",
      "2026 成都地铁线路图高清（中英双语）：大熊猫基地、天府机场 18 号线与春熙路",
      "成都地下鉄路線図 2026 最新版（日本語・英語）：パンダ基地・天府空港18号線・アリペイQR",
      "청두 지하철 노선도 2026 최신판: 판다 기지·톈푸공항 18호선·알리페이 QR"
    ),
    summary: t4(
      "Navigate Chengdu's 16-line metro in 2026: ride Line 3 to the Giant Panda Base, Line 18 express from Tianfu Airport (TFU), and activate Alipay Chengdu Metro QR in 10 seconds.",
      "2026 成都地铁 16 条线路全攻略：3 号线直达大熊猫基地、18 号线快车连天府机场（TFU），10 秒开通支付宝成都地铁乘车码。",
      "成都地下鉄全16路線ガイド。パンダ基地（3号線）、天府空港エクスプレス（18号線）、春熙路への行き方とアリペイQRの使い方を解説。",
      "청두 지하철 16개 노선 가이드! 판다 기지(3호선), 톈푸공항 급행(18호선), 춘시루 이동법과 알리페이 교통 QR 개통 방법을 안내합니다."
    ),
    linesCount: 16,
    tapForeignCard: false,
    fareRange: t4("¥2 – ¥12 (~$0.30–$1.65)", "¥2 – ¥12", "2〜12元（約45〜250円）", "2~12위안 (약 400~2,400원)"),
    hours: t4("06:00 – 23:00", "06:00 – 23:00", "06:00〜23:00", "06:00~23:00"),
    airportLine: t4("Line 18 Express (TFU Airport ↔ South Railway Station, 33–45 min, ¥11) & Line 10 (CTU Airport)", "18 号线快车（天府机场 ↔ 火车南站，33–45 分钟，¥11）与 10 号线（双流机场）", "18号線快速（天府空港〜火車南駅33〜45分・11元）・10号線（双流空港）", "18호선 급행(톈푸공항 ↔ 화차남역 33~45분, 11위안) & 10호선(솽류공항)"),
    keyLines: [
      t4("Line 3 (Magenta): Panda Avenue (熊猫大道, South Gate shuttle to Panda Base) ↔ Chunxi Rd ↔ Wuhou Shrine", "3 号线：熊猫大道（换摆渡车去熊猫基地南门）↔ 春熙路 ↔ 武侯祠", "3号線：熊猫大道（パンダ基地南門シャトル）↔ 春熙路 ↔ 武侯祠", "3호선: 판다다다오(판다기지 남문 셔틀) ↔ 춘시루 ↔ 무후사"),
      t4("Line 2 (Orange): Chengdu East HSR ↔ Chunxi Rd ↔ Tianfu Square ↔ People's Park", "2 号线：成都东站 ↔ 春熙路 ↔ 天府广场 ↔ 人民公园", "2号線：成都東駅 ↔ 春熙路 ↔ 天府広場 ↔ 人民公園", "2호선: 청두동역 ↔ 춘시루 ↔ 톈푸광장 ↔ 인민공원"),
    ],
    tips: [
      t4("Open Alipay → Transport → select 'Chengdu' to activate the free Chengdu Metro QR code before landing.", "落地前在支付宝 → 出行 → 切换成都，10 秒免费领成都地铁乘车码。", "到着前にアリペイの「モビリティ（出行）」で成都の地下鉄QRを有効化しておくとスムーズです。", "도착 전 알리페이 'Transport'에서 청두를 선택해 무료 지하철 QR을 미리 활성화하세요."),
    ],
    faq: [
      {
        q: t4("How do I get from Chengdu Metro to the Giant Panda Base?", "坐成都地铁怎么去大熊猫基地？", "成都地下鉄でパンダ基地へ行く方法は？", "청두 지하철로 자이언트 판다 기지에 어떻게 가나요?"),
        a: t4("Take Line 3 to Panda Avenue (熊猫大道站, Exit A) and hop on the ¥2 official shuttle bus right outside to the South Gate (10 min).", "坐 3 号线到熊猫大道站 A 口，出站换乘 ¥2 景区直通摆渡车 10 分钟直达南门。", "3号線の「熊猫大道駅」A出口から公式シャトルバス（2元・約10分）で南門へ直行できます。", "3호선 판다다다오역 A출구에서 공식 셔틀버스(2위안·10분)를 타면 남문 정문에 바로 도착합니다."),
      },
    ],
  },
  {
    slug: "chongqing",
    cityName: t4("Chongqing", "重庆", "重慶", "충칭"),
    zhName: "重庆轨道交通",
    seoTitle: t4(
      "Chongqing CRT Metro & Monorail Map (2026 English HD): Liziba Line 2 & Hongyadong",
      "2026 重庆轨道交通线路图高清（中英双语）：李子坝 2 号线穿楼、洪崖洞与江北机场",
      "重慶モノレール・地下鉄路線図（2026最新）：李子壩2号線・洪崖洞・江北空港",
      "충칭 지하철·모노레일 노선도 (2026 최신): 리쯔바 2호선·홍야동·장베이공항"
    ),
    summary: t4(
      "Ride Chongqing's famous sky-high monorails & subways in 2026: Line 2 through the Liziba apartment building, Line 1/6 to Jiefangbei & Hongyadong, and Line 10 from CKG Airport.",
      "2026 重庆魔幻轻轨与地铁攻略：2 号线李子坝穿楼、1/6 号线解放碑与洪崖洞、10 号线江北机场进城全解析。",
      "ビルを貫通する2号線「李子壩駅」で有名な重慶モノレール・地下鉄ガイド。洪崖洞・解放碑・江北空港アクセスを網羅。",
      "건물을 관통하는 2호선 리쯔바역으로 유명한 충칭 모노레일·지하철 가이드! 해방비·홍야동·장베이공항 노선 총정리."
    ),
    linesCount: 13,
    tapForeignCard: false,
    fareRange: t4("¥2 – ¥10 (~$0.30–$1.40)", "¥2 – ¥10", "2〜10元（約45〜210円）", "2~10위안 (약 400~2,000원)"),
    hours: t4("06:30 – 23:00", "06:30 – 23:00", "06:30〜23:00", "06:30~23:00"),
    airportLine: t4("Line 10 (CKG Airport T2/T3 ↔ Chongqing North HSR ↔ Nanping, 35 min)", "10 号线（江北机场 T2/T3 ↔ 重庆北站 ↔ 市中心，35 分钟）", "10号線（江北空港T2/T3 ↔ 重慶北駅・市内約35分）", "10호선 (장베이공항 T2/T3 ↔ 충칭북역·시내 35분)"),
    keyLines: [
      t4("Line 2 (Monorail): Jiaochangkou ↔ Liziba (穿楼) ↔ Chongqing Zoo", "2 号线（单轨）：较场口 ↔ 李子坝（轻轨穿楼）↔ 重庆动物园", "2号線（モノレール）：較場口 ↔ 李子壩（ビル貫通）↔ 重慶動物園", "2호선(모노레일): 자오창커우 ↔ 리쯔바(건물 관통) ↔ 충칭동물원"),
      t4("Line 1 & Line 6: Xiaoshizi (小什字, Hongyadong & Raffles City) ↔ Ciqikou Ancient Town", "1/6 号线：小什字（洪崖洞/来福士）↔ 磁器口古镇", "1/6号線：小什字（洪崖洞・ラッフルズシティ）↔ 磁器口古鎮", "1·6호선: 샤오스쯔(홍야동·래플스시티) ↔ 츠치커우 고진"),
    ],
    tips: [
      t4("Use Alipay Transport QR ('Chongqing') — and don't panic if Exit 1 and Exit 4 are 10 floors apart vertically in Chongqing's 8D terrain!", "用支付宝重庆乘车码扫码进站；重庆 8D 地形下同一车站不同出口可能相差 10 层楼，出站务必看准高德指引。", "アリペイ重慶QRが使えます。立体都市のため同じ駅の出口でも高低差が大きいので、高徳地図の出口番号を確認しましょう。", "알리페이 충칭 교통 QR을 쓰세요. 8D 입체 지형이라 출구마다 층고가 다르니 고덕지도 출구 번호를 꼭 확인하세요."),
    ],
    faq: [
      {
        q: t4("Where do I stand to film the Liziba train going through the building?", "拍李子坝轻轨穿楼应该在哪个位置？", "李子壩のビル貫通モノレールはどこから撮るのがベスト？", "리쯔바 건물 관통 모노레일은 어디서 찍는 게 가장 좋나요?"),
        a: t4("Exit Liziba Station (Line 2) to the ground-level viewing platform across the street (Exit 1, take the elevator down to Floor 1).", "坐 2 号线到李子坝站，从 1 号口坐电梯下到 1 楼过马路即是官方观景平台。", "2号線「李子壩駅」1番出口からエレベーターで1階へ降り、道路を渡った公式展望台がベストスポットです。", "2호선 리쯔바역 1번 출구 엘리베이터로 1층까지 내려와 길을 건너면 공식 전망대가 바로 있습니다."),
      },
    ],
  },
  {
    slug: "xian",
    cityName: t4("Xi'an", "西安", "西安", "시안"),
    zhName: "西安地铁",
    seoTitle: t4(
      "Xi'an Metro Map (2026 English HD): Terracotta Warriors Line 9, Bell Tower & Airport",
      "2026 西安地铁线路图高清（中英双语）：兵马俑 9 号线、钟楼大雁塔与咸阳机场",
      "西安地下鉄路線図（2026最新）：兵馬俑9号線・鐘楼・大雁塔・空港線",
      "시안 지하철 노선도 (2026 최신): 병마용 9호선·종루·대안탑·공항선"
    ),
    summary: t4(
      "Explore ancient Xi'an by metro in 2026: Line 2 to Bell Tower & Xi'an North HSR, Line 4 to Giant Wild Goose Pagoda, and Line 9 to Huaqing Pool & the Terracotta Warriors bus.",
      "2026 西安地铁全攻略：2 号线直达钟楼与西安北站，4 号线大雁塔，9 号线华清池换乘直达兵马俑。",
      "西安地下鉄ガイド。2号線（鐘楼・西安北駅）、4号線（大雁塔）、9号線（華清池・兵馬俑行きバス乗換）の乗り方を解説。",
      "시안 지하철 가이드! 2호선(종루·시안북역), 4호선(대안탑), 9호선(화청지·병마용 셔틀 환승) 노선을 한눈에 확인하세요."
    ),
    linesCount: 11,
    tapForeignCard: false,
    fareRange: t4("¥2 – ¥10 (~$0.30–$1.40)", "¥2 – ¥10", "2〜10元（約45〜210円）", "2~10위안 (약 400~2,000원)"),
    hours: t4("06:00 – 23:30", "06:00 – 23:30", "06:00〜23:30", "06:00~23:30"),
    airportLine: t4("Line 14 (Xi'an Xianyang Airport XIY ↔ Xi'an North HSR, 33 min, ¥16)", "14 号线（咸阳机场 ↔ 西安北站，33 分钟，¥16）", "14号線（咸陽空港 ↔ 西安北駅33分・16元）", "14호선 (셴양공항 ↔ 시안북역 33분, 16위안)"),
    keyLines: [
      t4("Line 2 (Red): Xi'an North HSR ↔ Bell Tower (钟楼) ↔ Yongningmen (City Wall South Gate) ↔ Xiaozhai", "2 号线：西安北站 ↔ 钟楼 ↔ 永宁门（城墙南门）↔ 小寨", "2号線：西安北駅 ↔ 鐘楼 ↔ 永寧門（城壁南門）↔ 小寨", "2호선: 시안북역 ↔ 종루 ↔ 영녕문(성벽 남문) ↔ 샤오자이"),
      t4("Line 4 (Mint): Xi'an North HSR ↔ Big Wild Goose Pagoda (大雁塔) ↔ Tang Paradise", "4 号线：西安北站 ↔ 大雁塔 ↔ 大唐芙蓉园", "4号線：西安北駅 ↔ 大雁塔 ↔ 大唐芙蓉園", "4호선: 시안북역 ↔ 대안탑 ↔ 대당부용원"),
      t4("Line 9 (Orange): Fangzhicheng ↔ Huaqing Pool (华清池, transfer to Bus 613/602 for Terracotta Warriors)", "9 号线：纺织城 ↔ 华清池（换 613/602 路直达兵马俑）", "9号線：紡織城 ↔ 華清池（バス613/602番で兵馬俑へ）", "9호선: 팡즈청 ↔ 화청지(613·602번 버스로 병마용 이동)"),
    ],
    tips: [
      t4("Activate Alipay Xi'an Metro QR before arriving; stations inside the City Wall have clear English signage.", "提前开通支付宝西安地铁乘车码，城墙内核心站点英文标识清晰。", "アリペイ西安地下鉄QRを事前登録しておくと便利です。中心部の駅は英語表記が整っています。", "알리페이 시안 지하철 QR을 미리 등록해 두세요. 성벽 안쪽 주요 역은 영문 안내가 잘 되어 있습니다."),
    ],
    faq: [
      {
        q: t4("Does the Xi'an Metro go directly to the Terracotta Warriors?", "西安地铁能直达兵马俑吗？", "西安地下鉄は兵馬俑まで直結していますか？", "시안 지하철로 병마용까지 바로 갈 수 있나요?"),
        a: t4("Take Line 9 to Huaqing Pool (华清池站, Exit C), then take the 15-min Bus 613/602 (¥5) or a ¥25 DiDi straight to the Terracotta Warriors entrance.", "坐 9 号线到华清池站 C 口，再换 15 分钟公交 613/602 路（¥5）或打滴滴约 ¥25 直达兵马俑景区入口。", "9号線「華清池駅」C出口からバス613/602番（15分・5元）またはDiDi（約25元）で兵馬俑入口へ着きます。", "9호선 화청지역 C출구에서 613·602번 버스(15분·5위안) 또는 디디(약 25위안)로 병마용 입구까지 바로 갑니다."),
      },
    ],
  },
  {
    slug: "hangzhou",
    cityName: t4("Hangzhou", "杭州", "杭州", "항저우"),
    zhName: "杭州地铁",
    seoTitle: t4(
      "Hangzhou Metro Map (2026 HD English): 12 Lines, West Lake Line 1 & Airport Express Line 19",
      "2026 杭州地铁线路图高清（中英双语）：西湖 1 号线、萧山机场 19 号线与支付宝扫码",
      "杭州地下鉄路線図 2026 最新版（日本語・英語）：西湖1号線・蕭山空港19号線・アリペイQR",
      "항저우 지하철 노선도 2026 최신판: 서호 1호선·샤오산공항 19호선·알리페이 QR"
    ),
    summary: t4(
      "Navigate Hangzhou's 12-line metro in 2026: Line 1 straight to West Lake (Longxiangqiao), Line 19 Airport Express from Xiaoshan Airport (HGH) & Hangzhou East HSR.",
      "2026 杭州地铁 12 条线路攻略：1 号线龙翔桥直达西湖核心，19 号线机场快线串联萧山机场（HGH）与杭州东站。",
      "杭州地下鉄全12路線ガイド。西湖最寄りの1号線（龍翔橋駅）や蕭山空港・杭州東駅を結ぶ19号線快速を分かりやすく解説。",
      "항저우 지하철 12개 노선 가이드! 서호 바로 앞 1호선 룽샹차오역과 샤오산공항·항저우동역을 잇는 19호선 급행을 정리했습니다."
    ),
    linesCount: 12,
    tapForeignCard: false,
    fareRange: t4("¥2 – ¥11 (~$0.30–$1.50)", "¥2 – ¥11", "2〜11元（約45〜230円）", "2~11위안 (약 400~2,200원)"),
    hours: t4("06:00 – 23:00", "06:00 – 23:00", "06:00〜23:00", "06:00~23:00"),
    airportLine: t4("Line 19 Express (HGH Airport ↔ Hangzhou East HSR ↔ West Lake Cultural Square, 25–35 min)", "19 号线机场快线（萧山机场 ↔ 杭州东站 ↔ 西湖文化广场，25–35 分钟）", "19号線空港快速（蕭山空港 ↔ 杭州東駅・西湖文化広場25〜35分）", "19호선 공항급행 (샤오산공항 ↔ 항저우동역·서호문화광장 25~35분)"),
    keyLines: [
      t4("Line 1 (Pink): Hangzhou East HSR ↔ Longxiangqiao (龙翔桥, 2 min walk to West Lake) ↔ Hangzhou Station", "1 号线：杭州东站 ↔ 龙翔桥（步行 2 分钟到西湖）↔ 杭州站", "1号線：杭州東駅 ↔ 龍翔橋（西湖まで徒歩2分）↔ 杭州駅", "1호선: 항저우동역 ↔ 룽샹차오(서호 도보 2분) ↔ 항저우역"),
      t4("Line 19 (Teal): Xiaoshan Airport (HGH) ↔ Hangzhou East ↔ Hangzhou West", "19 号线：萧山国际机场 ↔ 杭州东站 ↔ 杭州西站", "19号線：蕭山国際空港 ↔ 杭州東駅 ↔ 杭州西駅", "19호선: 샤오산 국제공항 ↔ 항저우동역 ↔ 항저우서역"),
    ],
    tips: [
      t4("Hangzhou is Alipay's hometown — Alipay Hangzhou Metro QR works seamlessly across all metro lines and West Lake buses.", "杭州是支付宝大本营，支付宝杭州乘车码全城地铁和西湖公交无缝通用。", "杭州はアリペイの本拠地。アリペイ杭州QRひとつで地下鉄も西湖バスもすべて乗車できます。", "항저우는 알리페이 본사가 있는 도시로, 알리페이 교통 QR 하나로 지하철과 서호 버스를 모두 이용할 수 있습니다."),
    ],
    faq: [
      {
        q: t4("Which metro stop is closest to West Lake?", "去杭州西湖坐地铁哪一站最近？", "西湖に一番近い地下鉄駅はどこですか？", "항저우 서호에서 가장 가까운 지하철역은 어디인가요?"),
        a: t4("Line 1 Longxiangqiao Station (龙翔桥站, Exit C) puts you 200 meters from West Lake's lakeside promenade and musical fountain.", "1 号线龙翔桥站 C 口出站步行 200 米即到西湖湖滨与音乐喷泉。", "1号線「龍翔橋駅」C出口から徒歩200mで西湖畔と音楽噴水に到着します。", "1호선 룽샹차오역 C출구에서 도보 200m면 서호 호반과 음악분수에 바로 닿습니다."),
      },
    ],
  },
];

export const getCountryVisa = (slug: string) => COUNTRY_VISAS.find((c) => c.slug === slug);
export const getTrainRoute = (slug: string) => TRAIN_ROUTES.find((r) => r.slug === slug);
export const getCityMetro = (slug: string) => CITY_METROS.find((m) => m.slug === slug);
