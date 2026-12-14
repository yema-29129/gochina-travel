import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "domestic-flights",
  category: "transport",
  icon: "plane",
  title: t4(
    'Flying Domestic in China (2026): The "CCC" Power Bank Ban & Budget Traps',
    "中国国内航班：充电宝 CCC 规定与廉航陷阱",
    "中国国内線の注意点（2026年）：モバイルバッテリー「CCC」規制とLCC手荷物の罠",
    "중국 국내선 탑승 주의사항 (2026): 보조배터리 CCC 인증 규정 & 저가항공 수하물 함정"
  ),
  seoTitle: t4(
    "China Domestic Flight Power Bank 3C (CCC) Rule & Budget Airline Baggage Traps (2026)",
    "中国国内航班充电宝 3C（CCC）认证规定与廉航行李陷阱（2026 外国人版）",
    "中国国内線モバイルバッテリー3C（CCC）マーク規制とLCC手荷物ルール（2026年版）",
    "중국 국내선 보조배터리 3C(CCC) 마크 규정 & 저가항공 수하물 함정 완벽 정리 (2026)"
  ),
  summary: t4(
    "Your Anker power bank from Amazon US can fly INTO China, but domestic security WILL confiscate it without a Chinese CCC oval mark. Check your battery & avoid 0 kg budget fares.",
    "在美国/海外买的 Anker 充电宝能飞进中国，但国内航段没有椭圆 CCC 标会被直接没收！3 秒自检充电宝并避开 0 kg 免费托运的廉航陷阱。",
    "海外で買ったAnker等のモバイルバッテリーは国際線で中国へ持ち込めても、楕円形の中国CCCマークがないと国内線保安検査で確実に没収されます。事前チェック法とLCCの無料受託0kgの罠を解説。",
    "해외에서 산 앤커(Anker) 보조배터리는 국제선으로 중국에 들고 들어올 수 있지만, 중국 타원형 CCC 마크가 없으면 국내선 보안검색에서 압수됩니다. 사전 점검법과 저가항공 0kg 수하물 함정을 확인하세요."
  ),
  updated: "2026-12-15",
  readMin: 6,
  keyPoints: [
    t4(
      "Domestic CCC Ban (Active Now) + Dec 2026 CAAC Draft Upgrade: Power banks without a crisp Chinese oval CCC mark are confiscated on China domestic flights even if ≤100Wh (max 2 units, carry-on only). CAAC's Dec 11, 2026 draft further proposes expanding checks to international flights departing China, banning ALL in-flight use (keep switch OFF), and adopting China's GB 47372-2026 standard in 2027.",
      "国内航段 CCC 严查（现行）+ 2026 年 12 月民航局新规升级草案：无清晰椭圆 CCC 标的充电宝在国内航班安检一律禁带（≤100Wh、每人限带 2 个、严禁托运）；民航局 12 月 11 日最新征求意见稿更拟将要求扩至境内始发国际/地区航班、明确机上全程禁用且开关须关闭，并拟在 2027 年衔接新国标 GB 47372-2026。",
      "国内線CCC規制（現行）＋2026年12月CAAC強化案：鮮明な中国楕円CCCマークがないバッテリーは100Wh以下でも国内線で没収対象（1人2個まで・機内持込のみ）。2026年12月11日の改正案では中国発国際線への拡大・機内使用全面禁止（電源OFF）・2027年新基準GB 47372-2026導入も提案中です。",
      "국내선 CCC 단속(현행) + 2026년 12월 CAAC 강화안: 선명한 중국 타원형 CCC 마크가 없으면 100Wh 이하라도 국내선에서 압수됩니다(1인 최대 2개·기내 휴대만 가능). 2026년 12월 11일 개정안에서는 중국 출발 국제선 확대, 기내 사용 전면 금지(전원 OFF), 2027년 신국가표준(GB 47372-2026) 도입도 추진 중입니다."
    ),
    t4(
      "Easy $14 Fix: Leave expensive overseas Anker/Belkin (CE/FCC/UL only) banks at home, or buy a CCC Xiaomi fast-charging bank in China for ¥79–¥129 (~$11–$18 USD).",
      "14 美元省心解法：别带只有 CE/FCC/UL 标的昂贵海外充电宝飞国内段；落地任意小米之家花 ¥79–¥129（约 $11–$18 美元）买一块带 CCC 标的小米充电宝即可。",
      "約2,000円で解決：PSE/CE/FCCのみの高級モバイルバッテリーは国内線に持ち込まず、到着後に中国の小売店（Xiaomi Store等）でCCC認証付きXiaomi急速充電モデルを79〜129元で買うのが最も確実です。",
      "약 2만 원 해결책: KC·CE·FCC 마크만 있는 비싼 해외 보조배터리는 국내선에 가져가지 말고, 중국 도착 후 샤오미 매장(小米之家)에서 CCC 인증 고속충전 보조배터리를 79~129위안에 사는 것이 가장 편합니다."
    ),
    t4(
      'Budget Airline Trap: Cheapest fares on Spring (9C), 9 Air & West Air include 0 kg (0 lbs) checked bags and a tiny 20×30×40 cm (7.8"×11.8"×15.7") carry-on limit — standard 22" rollers WILL be charged at the gate!',
      '廉航行李大坑：春秋 (9C)、九元、西部等最低价票免费托运为 0 kg (0 磅)，手提仅限 20×30×40 cm（7.8"×11.8"×15.7" 英寸，仅小双肩包大小），标准 20–22 寸登机箱必被现场高价罚托运！',
      "LCC手荷物の罠：春秋航空（9C）・九元航空・西部航空などの最安運賃は無料受託手荷物0kg、機内持込も20×30×40cm（小型リュック程度）まで。通常の機内持込スーツケースはゲートで高額料金を請求されます！",
      "저가항공 수하물 함정: 춘추항공(9C)·주위안·서부항공 등의 최저가 운임은 무료 위탁수하물 0kg에 기내 수하물도 20×30×40cm(작은 백팩 크기)로 제한됩니다. 일반 기내용 캐리어는 현장에서 비싼 추가 요금을 물게 됩니다!"
    ),
    t4(
      "Prefer the Big Four: Air China (CA), China Eastern (MU), China Southern (CZ) & Hainan (HU) include 20 kg (44 lbs) checked bags and a hot meal. Arrive 2 hours early for manual foreign passport check-in.",
      "优先选四大航：国航 (CA)、东航 (MU)、南航 (CZ)、海航 (HU) 含 20 kg (44 磅) 免费托运与热餐。外籍护照需提前 2 小时到人工柜台值机。",
      "大手4社がおすすめ：中国国際航空（CA）・中国東方航空（MU）・中国南方航空（CZ）・海南航空（HU）なら受託手荷物20kgと機内食付き。外国パスポートは有人カウンター手続きのため出発2時間前には空港へ。",
      "4대 대형 항공사 추천: 중국국제항공(CA)·동방항공(MU)·남방항공(CZ)·하이난항공(HU)은 20kg 무료 위탁수하물과 기내식이 포함됩니다. 외국 여권은 유인 카운터 수속이 필요하므로 출발 2시간 전 도착을 권장합니다."
    ),
  ],
  sections: [
    {
      id: "power-bank-ccc",
      heading: t4(
        "Trap 1: the “CCC” power bank ban (visual check)",
        "大坑一：充电宝 CCC 认证标志一眼识别与自检",
        "落とし穴1：モバイルバッテリー「CCC」マーク規制と3秒チェック",
        "함정 1: 보조배터리 'CCC' 인증 마크 단속 및 자가 점검"
      ),
      blocks: [
        { type: "widget", widget: "cccVisualSpotter" },
        { type: "widget", widget: "inlinePowerBankChecker" },
        {
          type: "table",
          head: [
            t4("Your Route", "你的行程", "利用区間", "이용 구간"),
            t4(
              "Non-CCC Power Bank (≤100 Wh, Clear Print)",
              "无 CCC 充电宝（≤100 Wh，字迹清晰）",
              "CCCマークなしバッテリー（100Wh以下・印字鮮明）",
              "CCC 미인증 보조배터리 (≤100Wh, 표기 선명)"
            ),
          ],
          rows: [
            [
              t4(
                "Int'l Arrival / Departure (e.g. NYC → PVG → NRT)",
                "国际/港澳台航班（如纽约 → 上海 → 东京）",
                "国際線・香港/マカオ/台湾便（例：成田 ↔ 上海）",
                "국제선·홍콩/마카오/대만 노선 (예: 인천 ↔ 상하이)"
              ),
              t4("✅ Allowed (≤100 Wh)", "✅ 准予携带（≤100 Wh）", "✅ 持込可（100Wh以下）", "✅ 기내 반입 가능 (≤100Wh)"),
            ],
            [
              t4("High-Speed Rail & City Metro", "高铁与城市地铁", "高速鉄道・市内地下鉄", "고속열차 & 시내 지하철"),
              t4(
                "✅ Allowed (≤100 Wh, no CCC check)",
                "✅ 准予携带（≤100 Wh，目前不查 CCC）",
                "✅ 持込可（100Wh以下・CCC確認なし）",
                "✅ 반입 가능 (≤100Wh, CCC 검사 없음)"
              ),
            ],
            [
              t4(
                "China Domestic Flights (e.g. PVG → XIY / CTU)",
                "中国国内航班（如上海 → 西安 / 成都）",
                "中国国内線（例：上海 → 西安・成都）",
                "중국 국내선 (예: 상하이 → 시안·청두)"
              ),
              t4(
                "❌ STRICTLY BANNED without oval CCC",
                "❌ 严格没收（必须有清晰椭圆 CCC 标）",
                "❌ 厳格没収（鮮明な楕円CCCマーク必須）",
                "❌ 엄격 압수 (선명한 타원형 CCC 마크 필수)"
              ),
            ],
            [
              t4("Scratched / Unreadable Capacity Print", "标识磨损 / 看不清容量", "容量表示がかすれて読めないもの", "용량 표기가 지워져 식별 불가"),
              t4(
                "❌ Confiscated on EVERY flight",
                "❌ 国内国际所有航班一律当场没收",
                "❌ 国際線・国内線問わず全便で没収",
                "❌ 국제선·국내선 모든 항공편에서 즉시 압수"
              ),
            ],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: t4("Formula & Buy-Local Fix", "容量公式与落地购买建议", "容量の計算式＆現地購入のコツ", "용량 계산 공식 & 현지 구매 팁"),
          text: t4(
            "Formula: Wh = mAh × 3.7 V ÷ 1000 (example: 20,000 mAh = 74 Wh). Never put power banks in checked bags. Need a compliant one? Walk into any Xiaomi Store (小米之家) or JD convenience store and buy a CCC fast-charging power bank for ¥79–¥129 (~$11–$18 USD).",
            "计算公式：Wh = mAh × 3.7 V ÷ 1000（例：20,000 mAh = 74 Wh），一律禁止托运。如需在国内飞，落地任意小米之家或京东便利店花 ¥79–¥129（约 $11–$18 美元）即可买到全新带 CCC 标的快充充电宝。",
            "計算式：Wh = mAh × 3.7V ÷ 1000（例：20,000mAh = 74Wh）。受託手荷物への預け入れは厳禁です。国内線に乗る場合は、現地のXiaomi Store（小米之家）や京東コンビニで79〜129元のCCC認証付き急速充電バッテリーを買うのが一番手軽です。",
            "계산식: Wh = mAh × 3.7V ÷ 1000 (예: 20,000mAh = 74Wh). 보조배터리는 위탁수하물 반입이 절대 금지됩니다. 국내선을 탄다면 현지 샤오미 매장(小米之家)이나 징둥 편의점에서 79~129위안에 CCC 인증 고속충전 보조배터리를 구매하세요."
          ),
        },
        { type: "ad" },
      ],
    },
    {
      id: "budget-airlines",
      heading: t4(
        "Trap 2: budget airline baggage & foreign passport check-in",
        "大坑二：廉航行李尺寸对比与外籍护照值机",
        "落とし穴2：LCCの手荷物サイズ比較＆外国パスポートの搭乗手続き",
        "함정 2: 저가항공 수하물 규정 비교 & 외국 여권 체크인"
      ),
      blocks: [
        { type: "widget", widget: "budgetVsFullServiceCards" },
        {
          type: "callout",
          tone: "warn",
          title: t4(
            "Foreign Passport Rule: Arrive 2 Hours Early",
            "外籍护照值机提醒：务必提前 2 小时到机场",
            "外国パスポートは必ず出発2時間前に空港へ",
            "외국 여권 주의: 반드시 출발 2시간 전 공항 도착"
          ),
          text: t4(
            "Mobile online check-in and self-service kiosks rarely work for foreign passports on Chinese domestic flights. Head straight to the staffed airline counter at least 2 hours before departure to verify your passport & entry stamp and pick up a paper boarding pass.",
            "外籍护照在中国国内航班通常无法用手机或自助机值机。请至少提前 2 小时前往航司人工柜台核验护照与入境章，领取纸质登机牌。",
            "中国国内線では外国パスポートによるオンラインチェックインや自動チェックイン機が使えないケースがほとんどです。出発の2時間前までに航空会社の有人カウンターへ行き、パスポートと入国スタンプの確認を受けて紙の搭乗券を発券してもらいましょう。",
            "중국 국내선은 외국 여권으로 모바일 체크인이나 셀프 키오스크를 이용하기 어려운 경우가 대부분입니다. 최소 출발 2시간 전 항공사 유인 카운터에 가서 여권과 입국 도장을 확인받고 종이 탑승권을 발권받으세요."
          ),
        },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "Can I bring my Amazon Anker power bank on a domestic flight in China?",
        "在美国亚马逊买的 Anker 充电宝能坐中国国内航班吗？",
        "日本や海外のAmazonで買ったAnkerのモバイルバッテリーは中国国内線に持ち込めますか？",
        "한국이나 해외에서 산 앤커(Anker) 보조배터리를 중국 국내선에 들고 탈 수 있나요?"
      ),
      a: t4(
        "No, unless it has a clear Chinese oval CCC mark printed on it (most overseas models only have CE/FCC/UL). It is fine on international arrivals and high-speed trains, but confiscated on domestic flights.",
        "除非外壳印有清晰的中国椭圆形 CCC 标志（绝大多数海外版只有 CE/FCC/UL）。国际航班和高铁可以带，但国内航班安检会被没收。",
        "本体に鮮明な中国楕円形CCCマークが印字されていない限り不可です（海外販売品の多くはPSE/CE/FCC/ULのみ）。国際線や高速鉄道では問題ありませんが、中国国内線の保安検査では没収されます。",
        "본체에 선명한 중국 타원형 CCC 마크가 인쇄되어 있지 않다면 불가합니다(해외 모델 대부분은 KC·CE·FCC·UL만 표기). 국제선과 고속열차에서는 문제없지만 중국 국내선 보안검색에서는 압수됩니다."
      ),
    },
    {
      q: t4(
        "Where can I buy a CCC power bank in China and how much is it?",
        "在中国哪里买 CCC 充电宝？多少钱？",
        "中国でCCCマーク付きモバイルバッテリーはどこで買えますか？相場は？",
        "중국에서 CCC 인증 보조배터리는 어디서 살 수 있고 가격은 얼마인가요?"
      ),
      a: t4(
        "Any Xiaomi Store (小米之家) in major malls or JD convenience stores, for ¥79–¥129 (~$11–$18 USD).",
        "各大商场里的小米之家或京东便利店均有售，价格约 ¥79–¥129（约 $11–$18 美元）。",
        "大型ショッピングモールのXiaomi Store（小米之家）や京東コンビニなどで購入でき、価格は79〜129元（約1,600〜2,700円）程度です。",
        "대형 쇼핑몰 내 샤오미 매장(小米之家)이나 징둥 편의점에서 구매할 수 있으며, 가격은 79~129위안(약 1.5~2.5만 원) 선입니다."
      ),
    },
    {
      q: t4(
        "Can foreigners check in online for Chinese domestic flights?",
        "外国人能在网上办理中国国内航班值机吗？",
        "外国人は中国国内線でオンラインチェックインできますか？",
        "외국인도 중국 국내선 온라인 체크인이 가능한가요?"
      ),
      a: t4(
        "Usually not. Plan to arrive 2 hours early and check in at the staffed counter with your passport.",
        "通常不行。请计划至少提前 2 小时到人工柜台持护照办理值机。",
        "ほとんどの場合できません。出発の2時間前には空港へ到着し、パスポートを持って有人カウンターでチェックインしてください。",
        "대부분 불가능합니다. 출발 2시간 전까지 공항에 도착해 여권을 지참하고 유인 카운터에서 체크인하세요."
      ),
    },
  ],
  related: ["airports", "high-speed-trains", "safety-health", "essential-apps", "metro-didi-maps"],
};

export default guide;
