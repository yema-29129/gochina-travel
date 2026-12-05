import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "airports",
  category: "transport",
  icon: "plane",
  title: t4(
    "Where to Land in China: Top 12 International Airports & Layover Trap Guide",
    "去中国飞哪个机场？中国 12 大入境国际机场进城交通与跨场转机陷阱",
    "中国旅行どの空港に着くべき？主要12国際空港アクセス＆乗継ガイド（2026）",
    "중국 어느 공항으로 입국할까? 12대 국제공항 시내 이동 & 환승 가이드 (2026)"
  ),
  seoTitle: t4(
    "Best Airport in China to Fly Into (2026): Where to Land, Downtown Transfers & Layover Traps",
    "去中国飞哪个机场最好（2026）：12 大国际机场进城交通、外卡拍闸与双机场转机时间",
    "中国12大国際空港ガイド（2026）：上海浦東・北京・成都の市内アクセスと乗継時間",
    "중국 12대 국제공항 가이드 (2026): 상하이·베이징·청두 시내 이동 및 환승 시간"
  ),
  summary: t4(
    "Deciding where to land in China? Compare China's 12 main arrival airports (Shanghai PVG, Beijing PEK/PKX, Guangzhou CAN, Chengdu TFU, Hong Kong HKG): exact CNY/USD downtown transit, 24/7 foreigner desks & dual-airport layover minimums.",
    "去中国旅游飞哪个机场最方便？全面对比上海浦东 PVG、北京 PEK/PKX、广州 CAN、成都 TFU、香港 HKG 等 12 大入境机场：进城交通票价、24 小时外籍服务台与同城双机场最短转机时间。",
    "初めての中国旅行でどの空港を選ぶべきか徹底比較。上海浦東(PVG)・北京(PEK/PKX)・広州(CAN)・成都(TFU)・香港(HKG)の市内移動料金と24時間案内カウンターを網羅。",
    "중국 여행 입국 공항 선택 가이드: 상하이 푸동(PVG)·베이징(PEK/PKX)·광저우(CAN)·청두(TFU)·홍콩(HKG) 시내 교통비, 외국인 서비스 데스크, 공항 간 최소 환승 시간 총정리."
  ),
  updated: "2026-12-01",
  readMin: 8,
  keyPoints: [
    t4(
      "Tap Foreign Visa/Mastercard at Airport Trains: Shanghai Maglev (¥40 / ~$5.50), Beijing Capital Express (¥25 / ~$3.50) & Daxing Express (¥35 / ~$4.90) accept contactless cards directly at the gate.",
      "机场快轨支持直接拍外卡：上海磁悬浮（¥40 / 约 $5.50）、北京首都机场线（¥25 / 约 $3.50）和大兴机场线（¥35 / 约 $4.90）闸机均可直接拍境外 Visa/Mastercard。",
      "空港鉄道で海外クレカのタッチ決済OK：上海リニア（40元）、北京首都空港線（25元）、大興空港線（35元）は改札でそのままVisa/Mastercardが使えます。",
      "공항철도 해외카드 직접 태그 가능: 상하이 자기부상열차(40위안), 베이징 수도공항선(25위안), 다싱공항선(35위안) 개찰구에서 해외 Visa/Mastercard를 바로 찍고 탈 수 있습니다."
    ),
    t4(
      "24/7 Foreigner Service Desks: PVG (T1/T2), PEK (T2/T3) and CAN (T2) have One-Stop Visitor Desks right opposite international arrivals to help set up Alipay, SIMs & transit cards.",
      "24 小时外籍一站式服务台：上海浦东（T1/T2）、北京首都（T2/T3）和广州白云（T2）国际到达出口正对面设专属服务台，免费协助绑支付宝、办电话卡和交通卡。",
      "24時間外国人ワンストップ案内所：上海浦東（T1/T2）・北京首都（T2/T3）・広州白雲（T2）の国際線到着出口正面にあり、アリペイ設定・SIM・交通カード購入を無料サポート。",
      "24시간 외국인 원스톱 서비스 데스크: 상하이 푸동(T1/T2)·베이징 수도(T2/T3)·광저우 바이윈(T2) 국제선 입국장 출구 맞은편에서 알리페이 설정·유심·교통카드 발급을 무료로 도와줍니다."
    ),
    t4(
      "Dual-Airport Layover Traps: Shanghai PVG↔SHA (60 km / 37 mi) needs ≥4.5–5h, Chengdu TFU↔CTU (70 km / 43 mi) needs ≥5–5.5h, and Beijing PKX↔PEK (85 km / 53 mi) needs ≥6h.",
      "警惕同城双机场转机大坑：上海 PVG↔SHA（60 km / 37 英里）至少留 4.5–5 小时，成都 TFU↔CTU（70 km / 43 英里）至少留 5–5.5 小时，北京 PKX↔PEK（85 km / 53 英里）至少留 6 小时。",
      "同一都市の別空港乗継に要注意：上海PVG↔SHA（60km）は最低4.5〜5時間、成都TFU↔CTU（70km）は5〜5.5時間、北京PKX↔PEK（85km）は6時間以上の確保が必須。",
      "같은 도시 내 다른 공항 환승 함정 주의: 상하이 PVG↔SHA(60km)는 최소 4.5~5시간, 청두 TFU↔CTU(70km)는 5~5.5시간, 베이징 PKX↔PEK(85km)는 최소 6시간 이상 확보하세요."
    ),
    t4(
      "Hong Kong (HKG) Money-Saving Shortcut: Fly into HKG → take the 30-min airside ferry to Shenzhen Shekou or the 14-min West Kowloon bullet train to Futian — both support 30-day visa-free & 240h transit!",
      "飞香港（HKG）省钱捷径：从香港机场免入境坐 30 分钟快船直达深圳蛇口，或从西九龙坐 14 分钟高铁到深圳福田——两大口岸均支持 30 天免签与 240 小时过境免签！",
      "香港（HKG）経由の裏ワザ：香港空港から入国審査なしで高速船30分（深圳・蛇口行き）、または西九龍から高速鉄道14分（深圳・福田行き）で中国本土へ。どちらも30日免ビザ・240時間トランジット対応！",
      "홍콩(HKG) 경유 알뜰 루트: 홍콩공항에서 입국심사 없이 고속 페리 30분(선전 서커우) 또는 서구룡역 고속철 14분(선전 푸톈)으로 바로 진입 가능—두 곳 모두 30일 무비자 및 240시간 경유 무비자 지원!"
    ),
  ],
  sections: [
    {
      id: "top-12-airports",
      heading: t4(
        "Select your arrival airport (all 12 major gateways)",
        "选择您的入境机场（全部 12 大国际枢纽）",
        "到着空港を選ぶ（主要12国際ゲートウェイ）",
        "도착 공항 선택하기 (주요 12대 국제공항)"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Follow official Airport Express, Metro, or Taxi/DiDi signs right after customs — never go with anyone soliciting rides inside the arrival hall. Pick your arrival city or search by 3-letter IATA code below:",
            "出海关后务必认准官方机场快轨、地铁或正规出租车/滴滴标识，切勿跟到达厅内主动拉客的人走。在下方点选您的入境城市或输入三字代码查看专属进城卡片：",
            "税関を出たら公式の空港鉄道・地下鉄・正規タクシー／DiDi乗り場案内に従ってください（到着ロビーでの客引きは絶対にNG）。下から到着都市を選ぶか3レターコードで検索できます：",
            "세관을 나오면 공식 공항철도·지하철·정식 택시/디디 표지판을 따라 이동하세요(입국장 호객 행위는 절대 금지). 아래에서 도착 도시를 고르거나 공항 코드(3자리)를 검색해 시내 이동 정보를 확인하세요:"
          ),
        },
        { type: "widget", widget: "airportBentoHub" },
        { type: "widget", widget: "arrivalTransferCard" },
        { type: "ad" },
      ],
    },
    {
      id: "dual-airport-transfer-times",
      heading: t4(
        "The “dual-airport” layover trap: visual time breakdown",
        "同城双机场转机陷阱：分段耗时可视化",
        "「別空港乗継」の落とし穴：所要時間の内訳チャート",
        "'이중 공항' 환승 함정: 구간별 소요 시간 한눈에 보기"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Self-transferring between two airports in Shanghai, Chengdu, or Beijing is the #1 reason foreign travelers miss connecting flights. Always factor in immigration + baggage claim + cross-city transit + manual foreign passport check-in cutoff (45 min before departure):",
            "在上海、成都或北京跨机场转机是外国游客误机的头号原因。以下时间条已包含入境边检、取行李、跨城交通与外籍人工柜台截载（起飞前 45 分钟）：",
            "上海・成都・北京での別空港への自力乗継は、外国人旅行者が乗り遅れる最大の原因です。入国審査・荷物受取・空港間移動に加え、外国籍の有人チェックイン締切（出発45分前）まで織り込んだ所要時間を確認してください：",
            "상하이·청두·베이징에서 다른 공항으로 직접 이동해 환승하는 것은 외국인 여행자가 비행기를 놓치는 1순위 원인입니다. 입국심사·수하물 수취·공항 간 이동과 외국인 유인 카운터 수속 마감(출발 45분 전)까지 모두 계산해야 합니다:"
          ),
        },
        { type: "widget", widget: "dualAirportTimeBars" },
        {
          type: "callout",
          tone: "warn",
          title: t4(
            "Megacity commute & multi-leg transfer buffer warning",
            "特大城市通勤与多段联程缓冲时间预警",
            "メガシティの渋滞と乗継バッファ時間の警告",
            "초대형 도시 교통체증 및 환승 여유 시간 주의"
          ),
          text: t4(
            "Beijing, Shanghai, and Chengdu are gigantic megacities where rush-hour ring-road traffic (07:30–09:30 & 17:00–19:30) can easily double a 45-minute DiDi/taxi ride to 90+ minutes. Always add a generous 60–90 minute safety buffer on top of map estimates for airport-to-train-station or dual-airport transfers, and default to Airport Express / Metro trains during peak hours so gridlock never costs you a flight or bullet train.",
            "北京、上海、成都均为超大型城市，早晚高峰（07:30–09:30 与 17:00–19:30）环路拥堵很容易把原本 45 分钟的滴滴/出租车行程拉长到 90 分钟以上。机场转高铁站或同城双机场转机时，务必在导航预计时间之外额外预留 60–90 分钟安全缓冲；高峰时段优先坐机场快轨或地铁，避免堵车误机误车。",
            "北京・上海・成都は超巨大都市のため、朝夕のラッシュ時（07:30〜09:30／17:00〜19:30）は通常45分の車移動が90分以上かかることも珍しくありません。空港⇔高速鉄道駅や別空港への乗継は地図の予測時間に＋60〜90分の余裕を見ておき、ラッシュ時は迷わず空港鉄道・地下鉄を選びましょう。",
            "베이징·상하이·청두는 초대형 도시라 출퇴근 시간(07:30~09:30, 17:00~19:30)에는 평소 45분 걸리는 택시·디디 구간이 90분 이상으로 늘어납니다. 공항↔고속철도역이나 공항 간 환승 시 지도 예상 시간에 60~90분의 여유를 더하고, 혼잡 시간대에는 반드시 공항철도나 지하철을 이용하세요."
          ),
        },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "Can I tap my foreign Visa or Mastercard on airport trains in China?",
        "中国机场快轨能直接拍境外 Visa/Mastercard 卡吗？",
        "中国の空港鉄道は海外発行のVisa/Mastercardでタッチ決済できますか？",
        "중국 공항철도에서 해외 Visa/Mastercard를 바로 태그할 수 있나요?"
      ),
      a: t4(
        "Yes — Shanghai's Maglev, Beijing Capital Airport Express (PEK), Daxing Airport Express (PKX) and Chengdu Airport Express all accept contactless foreign Visa/Mastercard directly at the turnstiles.",
        "可以——上海磁悬浮、北京首都机场线（PEK）、大兴机场线（PKX）和成都机场快线均支持直接在闸机拍境外 Visa/Mastercard 实体卡进站。",
        "はい。上海リニア、北京首都空港線（PEK）、大興空港線（PKX）、成都空港線はいずれも改札で海外Visa/Mastercardのタッチ決済に対応しています。",
        "네. 상하이 자기부상열차, 베이징 수도공항선(PEK), 다싱공항선(PKX), 청두 공항선 모두 개찰구에서 해외 Visa/Mastercard 실물 카드를 바로 태그해 탑승할 수 있습니다."
      ),
    },
    {
      q: t4(
        "How long do I need to transfer between Shanghai Pudong (PVG) and Hongqiao (SHA)?",
        "上海浦东（PVG）和虹桥（SHA）之间转机要留多久？",
        "上海浦東（PVG）と虹橋（SHA）の空港間乗継はどれくらい必要？",
        "상하이 푸동(PVG)과 홍차오(SHA) 공항 간 환승 시간은 얼마나 필요하나요?"
      ),
      a: t4(
        "Leave at least 4.5–5 hours (they are 60 km / 37 miles apart). Under 3.5 hours is a red-zone missed flight risk once you include immigration, baggage, the 40-min Airport Link Line, and counter check-in cutoffs.",
        "至少留 4.5–5 小时（两场相距 60 km / 37 英里）。算上入境边检、取行李、40 分钟市域机场线和人工柜台截载，低于 3.5 小时极易误机。",
        "最低でも4.5〜5時間は確保してください（両空港は約60km離れています）。入国審査・荷物受取・市域空港線（40分）・チェックイン締切を含めると、3.5時間未満は乗り遅れリスクが非常に高いです。",
        "최소 4.5~5시간을 확보해야 합니다(두 공항 간 거리 60km). 입국심사·수하물 수취·시역공항선(40분)·카운터 수속 마감을 합치면 3.5시간 미만은 환승 실패 위험이 매우 높습니다."
      ),
    },
    {
      q: t4(
        "Which Chengdu airport do international flights arrive at?",
        "成都国际航班降落在哪个机场？",
        "成都の国際線はどちらの空港に到着しますか？",
        "청두 국제선 항공편은 어느 공항으로 도착하나요?"
      ),
      a: t4(
        "All international and HK/Macau/Taiwan flights arrive at Chengdu Tianfu (TFU), 60 km (37 miles) from downtown. Shuangliu (CTU) serves domestic routes only.",
        "所有国际及港澳台航班全部降落在距市区 60 km（37 英里）的成都天府机场（TFU）；双流机场（CTU）仅执飞国内航线。",
        "すべての国際線および香港・マカオ・台湾線は市内から約60kmの「成都天府国際空港（TFU）」発着です。双流空港（CTU）は国内線専用となっています。",
        "모든 국제선 및 홍콩·마카오·대만 노선은 시내에서 60km 떨어진 청두 톈푸 국제공항(TFU)으로 도착합니다. 솽류 공항(CTU)은 국내선 전용입니다."
      ),
    },
    {
      q: t4(
        "Should I book a pre-arranged airport pickup if I land after 11:00 PM?",
        "深夜 11 点后落地建议提前订接机吗？",
        "23時以降の深夜着の場合、空港送迎を事前予約すべきですか？",
        "밤 11시 이후 심야 도착 시 공항 픽업을 미리 예약하는 게 좋을까요?"
      ),
      a: t4(
        "Yes — especially at far-out airports like Beijing Daxing (PKX), Shanghai Pudong (PVG), and Chengdu Tianfu (TFU), where metros close around 22:30–23:00 and late-night taxi queues can be long.",
        "非常建议，尤其是大兴（PKX）、浦东（PVG）、天府（TFU）这类远郊机场，22:30–23:00 地铁停运且夜间出租车排队较长。",
        "はい、強くおすすめです。特に北京大興（PKX）・上海浦東（PVG）・成都天府（TFU）など郊外型空港は22:30〜23:00頃に地下鉄が終電となり、深夜のタクシー乗り場も長蛇の列になりがちです。",
        "네, 강력히 추천합니다. 특히 베이징 다싱(PKX)·상하이 푸동(PVG)·청두 톈푸(TFU) 같은 외곽 공항은 밤 10시 30분~11시경 지하철이 끊기고 심야 택시 대기줄도 매우 깁니다."
      ),
    },
  ],
  related: ["domestic-flights", "metro-didi-maps", "240-hour-transit", "arrival-immigration", "high-speed-trains"],
};

export default guide;
