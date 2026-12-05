import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "240-hour-transit",
  category: "visa",
  icon: "visa",
  title: t4(
    "China 240-Hour Visa-Free Transit (2026): Rules, 65 Ports, HK Rail Trap & TIMATIC Card",
    "中国 240 小时过境免签（2026）：65 口岸、香港西九龙大坑与航司 TIMATIC 救命卡",
    "中国240時間トランジットビザ免除（2026）：全65口岸・香港高速鉄道の罠・空港TIMATIC提示カード",
    "중국 240시간 경유 무비자 완벽 가이드 (2026): 65개 입국항·홍콩 고속철 주의·TIMATIC 카드"
  ),
  seoTitle: t4(
    "China 240-Hour Visa-Free Transit Rules (2026): US Citizens, 65 Ports, HK Rail & TIMATIC Card",
    "2026 中国 240 小时过境免签规则：65 口岸全表、香港西九龙能出不能进与值机救命卡",
    "中国240時間ビザ免除トランジット完全解説（2026）：A→中国→Cルール・全65口岸・空港提示カード",
    "중국 240시간 무비자 경유 규정 (2026): A→중국→C 조건·65개 입국항·공항 체크인 카드"
  ),
  summary: t4(
    "China's 240-hour visa-free transit explained: A→China→C rule, all 65 ports, interactive Airline Check-In TIMATIC Rescue Card, Hong Kong West Kowloon entry vs exit trap, and Urumqi technical-stop ban.",
    "中国 240 小时过境免签终极实操：A→中国→C 规则、65 个口岸全表、一键全屏航司值机 TIMATIC 救命卡、香港西九龙能出不能进暗雷与国内经停禁区。",
    "中国240時間（10日間）トランジットビザ免除の完全ガイド。A→中国→Cルール、全65口岸、空港チェックイン拒否を防ぐTIMATIC提示カード、香港西九龍駅の入出国ルールまで網羅。",
    "중국 240시간(10일) 경유 무비자 실전 가이드: A→중국→C 규정, 65개 입국항, 공항 체크인 거부 방지 TIMATIC 카드, 홍콩 서구룡역 출입국 함정까지 완벽 정리."
  ),
  updated: "2026-11-25",
  readMin: 13,
  keyPoints: [
    t4(
      "Only the leg immediately before and after Mainland China counts: A → Mainland China → C, and A must not equal C.",
      "只看紧邻中国内地的前后航段：A → 中国内地 → C，且 A 不能等于 C。",
      "中国本土の直前（A）と直後（C）の区間のみ判定され、A≠Cである必要があります。",
      "중국 본토 직전(A)과 직후(C) 구간만 따지며 반드시 A ≠ C여야 합니다."
    ),
    t4(
      "Hong Kong, Macau & Taiwan count as separate regions — West Kowloon High-Speed Rail Station IS an eligible 240h entry port (since Nov 5, 2025), while ordinary Shenzhen/Zhuhai land borders (Luohu, Futian, Huanggang, Shenzhen Bay, Gongbei) are EXIT-only and NOT eligible for 240h entry!",
      "香港/澳门/台湾算第三地——注意区分口岸：香港西九龙高铁站口岸自 2025 年 11 月 5 日起已纳入 240h 入境口岸；但罗湖、福田、皇岗、深圳湾、拱北等普通陆路口岸仅支持出境、不支持 240h 过境免签入境！",
      "香港・マカオ・台湾は第三地域扱い。香港西九龍高速鉄道駅は2025年11月5日より240時間入国口岸に追加済みですが、羅湖・福田・深圳湾などの一般陸路国境は出国専用（入国NG）なので要注意。",
      "홍콩·마카오·대만은 제3국 인정! 홍콩 서구룡 고속철역은 2025년 11월 5일부터 240시간 입국항에 포함되었으나, 뤄후·푸톈·선전만 등 일반 육로 국경은 출국 전용(입국 불가)입니다."
    ),
    t4(
      "The 240 hours start at 00:00 the day after you land, so you get the rest of your arrival day free.",
      "240 小时从落地次日 00:00 开始计算，所以落地当天剩余时间是白送的。",
      "240時間は入国翌日の00:00からカウント開始（到着当日は実質無料）。",
      "240시간은 입국 다음 날 00:00부터 계산되어 도착 당일 남은 시간은 보너스입니다."
    ),
    t4(
      "Beware domestic technical stops (e.g. Europe → Urumqi → Chengdu): if the first stop in China is NOT one of the 65 ports, airlines will deny boarding.",
      "警惕国内经停暗雷（如欧洲→乌鲁木齐→成都）：只要第一落地经停点不在 65 个口岸内，始发地直接拒登机！",
      "中国国内の経由便（例：欧州→ウルムチ→成都）に注意。最初の到着地が65口岸外だと搭乗拒否されます。",
      "중국 내 경유 항공편 주의(예: 유럽→우루무치→청두): 첫 경유지가 65개 입국항에 없으면 탑승 거부됩니다."
    ),
    t4(
      "Carry our fullscreen Airline Check-In TIMATIC Rescue Card below + printed onward ticket & hotel confirmations in case departure airport staff don't know the 2026 rule.",
      "出发前存好下方的“航司值机 TIMATIC 救命卡”并打印英文联程票与酒店单，防止海外小机场地勤因不熟新政误拒登机。",
      "海外空港の係員が最新ルールを知らない場合に備え、下の「TIMATIC提示カード」と印刷済みの第三国行き航空券・ホテル予約票を必ず持参。",
      "해외 공항 체크인 직원이 최신 규정을 모를 때를 대비해 아래 'TIMATIC 안내 카드'와 영문 출국 항공권·호텔 예약서를 출력해 지참하세요."
    ),
  ],
  sections: [
    {
      id: "check-your-route",
      heading: t4("Check your route first", "先检查你的路线", "まずはルートが条件を満たすかチェック", "먼저 내 일정이 조건에 맞는지 확인하세요"),
      blocks: [
        {
          type: "p",
          text: t4(
            "240-hour visa-free transit lets citizens of 57 countries (including the USA, Mexico, Indonesia and Vietnam) stay in China for up to 10 days without a visa — if the route and the areas you visit follow the rules. One mistake and you can be refused boarding at the airport. Use our checker to validate your itinerary and calculate your exact exit deadline.",
            "240 小时过境免签让 57 国公民（含美国、墨西哥、印度尼西亚和越南）可以免签在中国停留最长 10 天——前提是路线和游览区域符合规定。错一条就可能在机场被拒登机。使用我们的检测器验证你的行程并算出精确的最晚离境时间。",
            "240時間トランジットビザ免除を使えば、米国・メキシコ・インドネシア・ベトナムなど57カ国の国民が最長10日間ビザなしで中国に滞在できます。ただし、ルートや滞在エリアの条件を1つでも外すと出発空港で搭乗拒否になる恐れがあります。下のチェッカーで旅程と正確な出国期限を確認しましょう。",
            "240시간 경유 무비자를 이용하면 미국, 멕시코, 인도네시아, 베트남 등 57개국 국민이 최대 10일간 비자 없이 중국을 여행할 수 있습니다. 단, 노선이나 방문 지역 규정을 하나라도 어기면 출발 공항에서 탑승 거부될 수 있습니다. 아래 체커로 일정과 정확한 출국 마감 시간을 먼저 확인하세요."
          ),
        },
        { type: "tool", tool: "visa-checker" },
      ],
    },
    {
      id: "a-china-c-rule",
      heading: t4(
        "The A → Mainland China → C rule (A ≠ C)",
        "“A → 中国内地 → C”规则（A ≠ C）",
        "「A → 中国本土 → C」ルール（A ≠ C）",
        "'A → 중국 본토 → C' 규정 (A ≠ C)"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Border officers and airline systems do not look at where your whole trip starts. They only look at where the flight INTO Mainland China departs from (A) and where the flight, train or ship LEAVING Mainland China arrives (C). A and C must be different countries or regions.",
            "边检官和航司系统不看你整个行程的起点，只看飞进中国内地那趟航班的起飞地（A），以及离开中国内地那趟航班、列车或轮船的落脚地（C）。A 和 C 必须是不同的国家或地区。",
            "入国審査官や航空会社システムが見るのは、旅行全体の出発地ではありません。中国本土へ「入る直前の出発地（A）」と、中国本土から「出た直後の到着地（C）」だけです。AとCは必ず異なる国・地域でなければなりません。",
            "출입국 심사관과 항공사 시스템은 전체 여행의 출발지를 보지 않습니다. 중국 본토로 '들어오는 직전 출발지(A)'와 중국 본토에서 '나가는 직후 도착지(C)'만 확인합니다. A와 C는 반드시 서로 다른 국가 또는 지역이어야 합니다."
          ),
        },
        {
          type: "callout",
          tone: "danger",
          title: t4(
            "The trap: Los Angeles → Tokyo → Shanghai → Tokyo → Los Angeles",
            "陷阱：洛杉矶 → 东京 → 上海 → 东京 → 洛杉矶",
            "典型的な落とし穴：ロサンゼルス → 東京 → 上海 → 東京 → ロサンゼルス",
            "대표적인 함정: 로스앤젤레스 → 도쿄 → 상하이 → 도쿄 → 로스앤젤레스"
          ),
          text: t4(
            "A US traveller books Los Angeles → connect at Tokyo Narita → Shanghai (6 days) → connect at Tokyo Haneda → Los Angeles. He thinks it is a US round trip, but to the border officers his immediate legs are Japan → Mainland China → Japan (A = C = Japan). That is a prohibited round trip and he will be refused a boarding pass at Tokyo — 100% of the time.",
            "一名美国游客买了联程票：洛杉矶 → 东京成田转机 → 上海（玩 6 天）→ 东京羽田转机 → 洛杉矶。他以为自己是美国往返，但在边检眼里，他的紧邻航段是“日本 → 中国内地 → 日本”（A = C = 日本）。这属于违规折返，100% 会在东京机场被拒发登机牌。",
            "米国人旅行者が「ロサンゼルス → 成田乗継 → 上海（6日間）→ 羽田乗継 → ロサンゼルス」と予約した場合、本人は米国往復のつもりでも、入国審査上は「日本 → 中国本土 → 日本（A＝C＝日本）」の単純往復扱いとなり、東京で100%搭乗券の発券を拒否されます。",
            "미국 여행객이 'LA → 도쿄 나리타 경유 → 상하이(6일) → 도쿄 하네다 경유 → LA'로 발권한 경우, 본인은 미국 왕복이라고 생각하지만 출입국 심사 기준으로는 '일본 → 중국 본토 → 일본(A = C = 일본)' 단순 왕복에 해당해 도쿄 공항에서 100% 탑승권 발급이 거부됩니다."
          ),
        },
        {
          type: "callout",
          tone: "tip",
          title: t4("The fix", "正确改法", "正しいルートへの変更方法", "올바른 해결 방법"),
          text: t4(
            "Keep the outbound Los Angeles → Tokyo → Shanghai, but change the return to Shanghai (or fly to Guangzhou and take the high-speed train) → Hong Kong / Seoul / Taipei → Los Angeles. For immigration purposes, Hong Kong, Macau and Taiwan all count as separate regions outside Mainland China.",
            "去程保持“洛杉矶 → 东京 → 上海”，回程改为“上海（或飞到广州坐高铁）→ 中国香港 / 首尔 / 台北 → 洛杉矶”。在出入境管理中，中国香港、中国澳门、中国台湾都算作中国内地以外的独立地区。",
            "往路は「ロサンゼルス → 東京 → 上海」のままで、復路を「上海（または広州経由の高速鉄道）→ 香港／ソウル／台北 → ロサンゼルス」に変更すればOK。出入国管理上、香港・マカオ・台湾はいずれも中国本土とは別の第三地域として扱われます。",
            "가는 편은 'LA → 도쿄 → 상하이'로 유지하고, 돌아오는 편만 '상하이(또는 광저우 이동 후 고속철) → 홍콩 / 서울 / 타이베이 → LA'로 바꾸면 됩니다. 출입국 관리상 홍콩·마카오·대만은 모두 중국 본토와 별개인 제3지역으로 인정됩니다."
          ),
        },
        { type: "affiliate", id: "tripFlights" },
      ],
    },
    {
      id: "documents",
      heading: t4("Document requirements", "证件要求", "必要書類・持ち物", "필수 준비 서류"),
      blocks: [
        {
          type: "list",
          items: [
            t4(
              "Passport valid for at least 3 months.",
              "护照有效期不少于 3 个月。",
              "残存有効期間が3カ月以上あるパスポート。",
              "잔여 유효기간이 3개월 이상 남은 여권."
            ),
            t4(
              "Before boarding, you must hold a ticket (flight, ship or train) to a third country or region departing within 240 hours, with a confirmed date and seat number.",
              "登机前必须持有 240 小时内前往第三国或地区、已确定日期及座位号的机票、船票或列车票。",
              "搭乗前に、240時間以内に第三国・地域へ出発する日付・座席確定済みの航空券・乗船券・列車チケットを所持していること。",
              "탑승 전에 240시간 이내 제3국 또는 지역으로 출발하는 날짜와 좌석이 확정된 항공권·승선권·기차표를 보유하고 있어야 합니다."
            ),
            t4(
              "Standby tickets are not valid.",
              "候补票（Standby）无效。",
              "スタンバイ（空席待ち）航空券は不可。",
              "대기 항공권(Standby)은 인정되지 않습니다."
            ),
            t4(
              "Print an English itinerary of your onward ticket and carry it with you.",
              "打印英文版联程行程单并随身携带。",
              "第三国行きチケットの英文eチケット控えを紙で印刷して持参すること。",
              "제3국 출국 티켓의 영문 여정표(e-티켓)를 종이로 출력해 지참하세요."
            ),
          ],
        },
      ],
    },
    {
      id: "how-240-hours-are-counted",
      heading: t4("How the 240 hours are counted", "240 小时怎么计算", "240時間の正確な数え方", "240시간 정확한 계산법"),
      blocks: [
        {
          type: "p",
          text: t4(
            "The 240 hours (10 days) do NOT start when your wheels touch down. They start at 00:00 on the day after you enter. Your deadline to pass exit immigration is 23:59:59 on the 10th day after your arrival day.",
            "240 小时（10 天）并不是从飞机落地那一刻开始算，而是从入境次日 00:00 开始算。最晚过边检出境的截止时间是落地日之后第 10 天的 23:59:59。",
            "240時間（10日間）は着陸した瞬間からではなく、入国翌日の00:00からカウントが始まります。出国審査を通過する期限は、到着日から数えて10日目の23:59:59です。",
            "240시간(10일)은 비행기가 착륙한 시각이 아니라 입국 다음 날 00:00부터 계산됩니다. 출국 심사를 통과해야 하는 마감 시한은 도착일로부터 10일 차의 23:59:59입니다."
          ),
        },
        {
          type: "table",
          head: [t4("Step", "步骤", "ステップ", "단계"), t4("Example", "示例", "具体例", "예시")],
          rows: [
            [
              t4("You land", "落地", "到着", "도착"),
              t4("06:00 on 1 October at Shanghai Pudong", "10 月 1 日 06:00 降落上海浦东", "10月1日 06:00 上海浦東空港に到着", "10월 1일 06:00 상하이 푸둥공항 도착"),
            ],
            [
              t4("Free hours on arrival day", "落地当天白送的时间", "到着日のボーナス時間", "도착 당일 보너스 시간"),
              t4("18 hours (06:00–24:00 on 1 October)", "18 小时（10 月 1 日 06:00–24:00）", "18時間（10月1日 06:00〜24:00）", "18시간 (10월 1일 06:00~24:00)"),
            ],
            [
              t4("Hour 1 starts", "第 1 小时开始", "カウント開始", "1시간 차 시작"),
              t4("00:00 on 2 October", "10 月 2 日 00:00", "10月2日 00:00", "10월 2일 00:00"),
            ],
            [
              t4("Exit deadline", "最晚出境时间", "出国リミット", "최종 출국 마감"),
              t4("23:59 on 11 October", "10 月 11 日 23:59", "10月11日 23:59", "10월 11일 23:59"),
            ],
            [
              t4("Total time in China", "实际在华总时长", "実質滞在時間", "실제 중국 체류 시간"),
              t4("258 hours (18 + 240)", "258 小时（18 + 240）", "合計258時間（18＋240）", "총 258시간 (18 + 240)"),
            ],
          ],
        },
      ],
    },
    {
      id: "ports-and-areas",
      heading: t4(
        "All 24 provinces and 65 ports, with allowed areas",
        "全部 24 个省份、65 个口岸及允许活动区域",
        "対象24省・全65口岸と滞在可能エリア一覧",
        "전체 24개 성·시, 65개 입국항 및 허용 체류 구역"
      ),
      blocks: [
        {
          type: "callout",
          tone: "warn",
          text: t4(
            "Many bloggers say you can travel freely in all 24 provinces. That is wrong. 19 provinces allow travel province-wide, but Sichuan, Yunnan, Guangxi, Shanxi, Jiangxi and Heilongjiang only allow specific cities. Going into one wrong city counts as illegal stay.",
            "很多博主说 240 小时过境免签可以在 24 个省随便玩——这是错的。19 个省份允许全省活动，但四川、云南、广西、山西、江西和黑龙江只允许去指定城市。去错一个城市就构成非法居留。",
            "「24省どこでも自由に回れる」と書くブログも多いですが誤りです。全省OKなのは19省市のみで、四川・雲南・広西・山西・江西・黒竜江の6省は指定都市のみ許可。対象外の市に一歩でも入ると不法滞在扱いになります。",
            "많은 블로그에서 24개 성 전체를 자유롭게 여행할 수 있다고 하지만 틀린 정보입니다. 19개 성·시는 전역 이동이 가능하지만 쓰촨, 윈난, 광시, 산시(山西), 장시, 헤이룽장 6개 성은 지정 도시만 허용됩니다. 허용 외 도시로 이동하면 불법 체류로 간주됩니다."
          ),
        },
        {
          type: "table",
          head: [
            t4("#", "序号", "No.", "번호"),
            t4("Province", "省份", "省・直轄市", "성·직할시"),
            t4("Entry/exit ports", "入境/出境口岸", "入出国口岸", "입출국항"),
            t4("Where you may stay and travel", "允许停留和活动的范围", "滞在・移動可能エリア", "체류 및 이동 허용 구역"),
          ],
          rows: [
            [
              "1",
              t4("Beijing", "北京市", "北京市", "베이징시"),
              t4(
                "1. Beijing Capital International Airport (PEK); 2. Beijing Daxing International Airport (PKX)",
                "1. 北京首都国际机场（PEK）；2. 北京大兴国际机场（PKX）",
                "1. 北京首都国際空港（PEK）／2. 北京大興国際空港（PKX）",
                "1. 베이징 서우두 국제공항(PEK) / 2. 베이징 다싱 국제공항(PKX)"
              ),
              t4("All of Beijing", "北京市全域", "北京市全域", "베이징시 전역"),
            ],
            [
              "2",
              t4("Tianjin", "天津市", "天津市", "톈진시"),
              t4(
                "3. Tianjin Binhai International Airport (TSN); 4. Tianjin International Cruise Home Port (seaport, passenger)",
                "3. 天津滨海国际机场（TSN）；4. 天津国际邮轮母港（海港口岸客运）",
                "3. 天津浜海国際空港（TSN）／4. 天津国際クルーズ母港（海港・旅客）",
                "3. 톈진 빈하이 국제공항(TSN) / 4. 톈진 국제 크루즈 모항(항만 여객)"
              ),
              t4("All of Tianjin", "天津市全域", "天津市全域", "톈진시 전역"),
            ],
            [
              "3",
              t4("Hebei", "河北省", "河北省", "허베이성"),
              t4(
                "5. Shijiazhuang Zhengding International Airport (SJW); 6. Qinhuangdao Seaport (passenger)",
                "5. 石家庄正定国际机场（SJW）；6. 秦皇岛海港口岸（客运）",
                "5. 石家荘正定国際空港（SJW）／6. 秦皇島海港口岸（旅客）",
                "5. 스자좡 정딩 국제공항(SJW) / 6. 친황다오 항만 입국항(여객)"
              ),
              t4("All of Hebei", "河北省全域", "河北省全域", "허베이성 전역"),
            ],
            [
              "4",
              t4("Liaoning", "辽宁省", "遼寧省", "랴오닝성"),
              t4(
                "7. Shenyang Taoxian International Airport (SHE); 8. Dalian Zhoushuizi International Airport (DLC); 9. Dalian Seaport (passenger)",
                "7. 沈阳桃仙国际机场（SHE）；8. 大连周水子国际机场（DLC）；9. 大连海港口岸（客运）",
                "7. 瀋陽桃仙国際空港（SHE）／8. 大連周水子国際空港（DLC）／9. 大連海港口岸（旅客）",
                "7. 선양 타오셴 국제공항(SHE) / 8. 다롄 저우수이쯔 국제공항(DLC) / 9. 다롄 항만 입국항(여객)"
              ),
              t4("All of Liaoning", "辽宁省全域", "遼寧省全域", "랴오닝성 전역"),
            ],
            [
              "5",
              t4("Shanghai", "上海市", "上海市", "상하이시"),
              t4(
                "10. Shanghai Pudong International Airport (PVG); 11. Shanghai Hongqiao International Airport (SHA); 12. Shanghai Seaport (Wusongkou International Cruise Terminal / International Passenger Center)",
                "10. 上海浦东国际机场（PVG）；11. 上海虹桥国际机场（SHA）；12. 上海海港口岸（吴淞口国际邮轮港/国客中心客运）",
                "10. 上海浦東国際空港（PVG）／11. 上海虹橋国際空港（SHA）／12. 上海海港口岸（呉淞口国際クルーズ港・国際客運センター）",
                "10. 상하이 푸둥 국제공항(PVG) / 11. 상하이 훙차오 국제공항(SHA) / 12. 상하이 항만 입국항(우쑹커우 국제크루즈항·국제여객터미널)"
              ),
              t4("All of Shanghai", "上海市全域", "上海市全域", "상하이시 전역"),
            ],
            [
              "6",
              t4("Jiangsu", "江苏省", "江蘇省", "장쑤성"),
              t4(
                "13. Nanjing Lukou International Airport (NKG); 14. Sunan Shuofang International Airport (Wuxi/Suzhou, WUX); 15. Yangzhou Taizhou International Airport (YTY); 16. Lianyungang Seaport (passenger)",
                "13. 南京禄口国际机场（NKG）；14. 苏南硕放国际机场（无锡/苏州，WUX）；15. 扬州泰州国际机场（YTY）；16. 连云港海港口岸（客运）",
                "13. 南京禄口国際空港（NKG）／14. 蘇南碩放国際空港（無錫・蘇州、WUX）／15. 揚州泰州国際空港（YTY）／16. 連雲港海港口岸（旅客）",
                "13. 난징 루커우 국제공항(NKG) / 14. 쑤난 숴팡 국제공항(우시·쑤저우, WUX) / 15. 양저우 타이저우 국제공항(YTY) / 16. 롄윈강 항만 입국항(여객)"
              ),
              t4(
                "All of Jiangsu (incl. Suzhou, Nanjing, Wuxi, Yangzhou)",
                "江苏省全域（含苏州、南京、无锡、扬州等）",
                "江蘇省全域（蘇州・南京・無錫・揚州など）",
                "장쑤성 전역 (쑤저우·난징·우시·양저우 등 포함)"
              ),
            ],
            [
              "7",
              t4("Zhejiang", "浙江省", "浙江省", "저장성"),
              t4(
                "17. Hangzhou Xiaoshan International Airport (HGH); 18. Ningbo Lishe International Airport (NGB); 19. Wenzhou Longwan International Airport (WNZ); 20. Yiwu Airport (YIW); 21. Wenzhou Port (passenger); 22. Zhoushan Port (passenger)",
                "17. 杭州萧山国际机场（HGH）；18. 宁波栎社国际机场（NGB）；19. 温州龙湾国际机场（WNZ）；20. 义乌机场（YIW）；21. 温州港口岸（客运）；22. 舟山港口岸（客运）",
                "17. 杭州蕭山国際空港（HGH）／18. 寧波櫟社国際空港（NGB）／19. 温州龍湾国際空港（WNZ）／20. 義烏空港（YIW）／21. 温州港口岸（旅客）／22. 舟山港口岸（旅客）",
                "17. 항저우 샤오산 국제공항(HGH) / 18. 닝보 리서 국제공항(NGB) / 19. 원저우 룽완 국제공항(WNZ) / 20. 이우 공항(YIW) / 21. 원저우항(여객) / 22. 저우산항(여객)"
              ),
              t4(
                "All of Zhejiang (incl. Hangzhou, Wuzhen/Jiaxing, Ningbo, Yiwu)",
                "浙江省全域（含杭州、乌镇嘉兴、宁波、义乌等）",
                "浙江省全域（杭州・烏鎮／嘉興・寧波・義烏など）",
                "저장성 전역 (항저우·우전/자싱·닝보·이우 등 포함)"
              ),
            ],
            [
              "8",
              t4("Anhui", "安徽省", "安徽省", "안후이성"),
              t4(
                "23. Hefei Xinqiao International Airport (HFE); 24. Huangshan Tunxi International Airport (TXN)",
                "23. 合肥新桥国际机场（HFE）；24. 黄山屯溪国际机场（TXN）",
                "23. 合肥新橋国際空港（HFE）／24. 黄山屯渓国際空港（TXN）",
                "23. 허페이 신차오 국제공항(HFE) / 24. 황산 툰시 국제공항(TXN)"
              ),
              t4(
                "All of Anhui (Huangshan and Hongcun are allowed)",
                "安徽省全域（可前往黄山、宏村）",
                "安徽省全域（黄山・宏村も訪問可能）",
                "안후이성 전역 (황산·훙춘 방문 가능)"
              ),
            ],
            [
              "9",
              t4("Fujian", "福建省", "福建省", "푸젠성"),
              t4(
                "25. Xiamen Gaoqi International Airport (XMN); 26. Fuzhou Changle International Airport (FOC); 27. Quanzhou Jinjiang International Airport (JJN); 28. Wuyishan Airport (WUS); 29. Xiamen Seaport (Wutong Passenger Terminal / International Cruise Center)",
                "25. 厦门高崎国际机场（XMN）；26. 福州长乐国际机场（FOC）；27. 泉州晋江国际机场（JJN）；28. 武夷山机场（WUS）；29. 厦门海港口岸（五通客运码头/国际邮轮中心）",
                "25. アモイ高崎国際空港（XMN）／26. 福州長楽国際空港（FOC）／27. 泉州晋江国際空港（JJN）／28. 武夷山空港（WUS）／29. アモイ海港口岸（五通旅客ターミナル・国際クルーズセンター）",
                "25. 샤먼 가오치 국제공항(XMN) / 26. 푸저우 창러 국제공항(FOC) / 27. 취안저우 진장 국제공항(JJN) / 28. 우이산 공항(WUS) / 29. 샤먼 항만 입국항(우퉁 여객부두·국제크루즈센터)"
              ),
              t4("All of Fujian", "福建省全域", "福建省全域", "푸젠성 전역"),
            ],
            [
              "10",
              t4("Shandong", "山东省", "山東省", "산둥성"),
              t4(
                "30. Qingdao Jiaodong International Airport (TAO); 31. Jinan Yaoqiang International Airport (TNA); 32. Yantai Penglai International Airport (YNT); 33. Weihai Dashuibo International Airport (WEH); 34. Qingdao Seaport (passenger)",
                "30. 青岛胶东国际机场（TAO）；31. 济南遥墙国际机场（TNA）；32. 烟台蓬莱国际机场（YNT）；33. 威海大水泊国际机场（WEH）；34. 青岛海港口岸（客运）",
                "30. 青島膠東国際空港（TAO）／31. 済南遥牆国際空港（TNA）／32. 煙台蓬莱国際空港（YNT）／33. 威海大水泊国際空港（WEH）／34. 青島海港口岸（旅客）",
                "30. 칭다오 자오둥 국제공항(TAO) / 31. 지난 야오창 국제공항(TNA) / 32. 옌타이 펑라이 국제공항(YNT) / 33. 웨이하이 다수이보 국제공항(WEH) / 34. 칭다오 항만 입국항(여객)"
              ),
              t4("All of Shandong", "山东省全域", "山東省全域", "산둥성 전역"),
            ],
            [
              "11",
              t4("Henan", "河南省", "河南省", "허난성"),
              t4("35. Zhengzhou Xinzheng International Airport (CGO)", "35. 郑州新郑国际机场（CGO）", "35. 鄭州新鄭国際空港（CGO）", "35. 정저우 신정 국제공항(CGO)"),
              t4(
                "All of Henan (incl. Luoyang Longmen Grottoes, Kaifeng, Shaolin Temple in Dengfeng)",
                "河南省全域（含洛阳龙门石窟、开封、登封少林寺）",
                "河南省全域（洛陽龍門石窟・開封・登封少林寺など）",
                "허난성 전역 (뤄양 용문석굴·카이펑·덩펑 소림사 포함)"
              ),
            ],
            [
              "12",
              t4("Hubei", "湖北省", "湖北省", "후베이성"),
              t4("36. Wuhan Tianhe International Airport (WUH)", "36. 武汉天河国际机场（WUH）", "36. 武漢天河国際空港（WUH）", "36. 우한 톈허 국제공항(WUH)"),
              t4(
                "All of Hubei (incl. Wuhan, Yichang Three Gorges, Enshi, Wudang Mountains)",
                "湖北省全域（含武汉、宜昌三峡、恩施、武当山）",
                "湖北省全域（武漢・宜昌三峡・恩施・武当山など）",
                "후베이성 전역 (우한·이창 싼샤·언스·무당산 포함)"
              ),
            ],
            [
              "13",
              t4("Hunan", "湖南省", "湖南省", "후난성"),
              t4(
                "37. Changsha Huanghua International Airport (CSX); 38. Zhangjiajie Hehua International Airport (DYG)",
                "37. 长沙黄花国际机场（CSX）；38. 张家界荷花国际机场（DYG）",
                "37. 長沙黄花国際空港（CSX）／38. 張家界荷花国際空港（DYG）",
                "37. 창사 황화 국제공항(CSX) / 38. 장자제 허화 국제공항(DYG)"
              ),
              t4(
                "All of Hunan (incl. Changsha, Zhangjiajie 'Avatar' peaks, Fenghuang Ancient Town)",
                "湖南省全域（含长沙、张家界阿凡达峰林、凤凰古城）",
                "湖南省全域（長沙・張家界・鳳凰古城など）",
                "후난성 전역 (창사·장자제·봉황고성 포함)"
              ),
            ],
            [
              "14",
              t4("Guangdong", "广东省", "広東省", "광둥성"),
              t4(
                "39. Guangzhou Baiyun International Airport (CAN); 40. Shenzhen Bao'an International Airport (SZX); 41. Jieyang Chaoshan International Airport (SWA); 42. Guangzhou Nansha Port (passenger); 43. Shenzhen Shekou Cruise Home Port (passenger); 44. Guangzhou Pazhou Hong Kong–Macau Passenger Port; 45. Zhuhai Hengqin Port (to Macau); 46. Hong Kong–Zhuhai–Macau Bridge Zhuhai Port (to Hong Kong/Macau); 47. Zhongshan Port (passenger); 48. Guangzhou–Shenzhen–Hong Kong Express Rail Link, Hong Kong West Kowloon Station Port",
                "39. 广州白云国际机场（CAN）；40. 深圳宝安国际机场（SZX）；41. 揭阳潮汕国际机场（SWA）；42. 广州南沙港口岸（客运）；43. 深圳蛇口邮轮母港口岸（客运）；44. 广州琶洲港澳客运口岸；45. 珠海横琴口岸（通澳门）；46. 港珠澳大桥珠海公路口岸（通港澳）；47. 中山港口岸（客运）；48. 广深港高铁香港西九龙站口岸",
                "39. 広州白雲国際空港（CAN）／40. 深圳宝安国際空港（SZX）／41. 掲陽潮汕国際空港（SWA）／42. 広州南沙港口岸（旅客）／43. 深圳蛇口クルーズ母港（旅客）／44. 広州琶洲港澳旅客港／45. 珠海横琴口岸（マカオ方面）／46. 港珠澳大橋珠海公路口岸（香港・マカオ方面）／47. 中山港口岸（旅客）／48. 広深港高速鉄道・香港西九龍駅口岸",
                "39. 광저우 바이윈 국제공항(CAN) / 40. 선전 바오안 국제공항(SZX) / 41. 제양 차오산 국제공항(SWA) / 42. 광저우 난사항(여객) / 43. 선전 서커우 크루즈 모항(여객) / 44. 광저우 파저우 홍콩·마카오 여객항 / 45. 주하이 헝친 통상구(마카오 방면) / 46. 강주아오 대교 주하이 통상구(홍콩·마카오 방면) / 47. 중산항(여객) / 48. 광선강 고속철 홍콩 서구룡역 입국항"
              ),
              t4(
                "All of Guangdong. Special rule: after entering the Mainland, you may exit not only through these 10 ports but also through ANY open passenger port in Guangdong (e.g. Shenzhen Luohu, Futian, Shenzhen Bay, Huanggang, Zhuhai Gongbei) and walk across to Hong Kong or Macau. (Entry must still be through the 10 ports listed.)",
                "广东省全域。特别政策：入境内地后，离境时不仅可走左列 10 个口岸，还可从广东省内任何对外开放客运口岸（如深圳罗湖、福田、深圳湾、皇岗、珠海拱北）步行出境前往港澳。（入境仍须走左列 10 个指定口岸。）",
                "広東省全域。特例：中国本土への入国は左記10口岸に限られますが、出国時はこれら10口岸に加え、広東省内のすべての開放旅客口岸（羅湖・福田・深圳湾・皇崗・珠海拱北など）から徒歩で香港・マカオへ抜けることも可能です。",
                "광둥성 전역. 특별 규정: 본토 입국은 반드시 좌측 10개 지정 입국항을 이용해야 하지만, 출국 시에는 이 10개 항구뿐 아니라 광둥성 내 모든 개방 여객 통상구(선전 뤄후·푸톈·선전만·황강, 주하이 궁베이 등)를 통해 도보로 홍콩·마카오로 출국할 수 있습니다."
              ),
            ],
            [
              "15",
              t4("Hainan", "海南省", "海南省", "하이난성"),
              t4(
                "49. Haikou Meilan International Airport (HAK); 50. Sanya Phoenix International Airport (SYX)",
                "49. 海口美兰国际机场（HAK）；50. 三亚凤凰国际机场（SYX）",
                "49. 海口美蘭国際空港（HAK）／50. 三亜鳳凰国際空港（SYX）",
                "49. 하이커우 메이란 국제공항(HAK) / 50. 싼야 펑황 국제공항(SYX)"
              ),
              t4("All of Hainan", "海南省全域", "海南省全域", "하이난성 전역"),
            ],
            [
              "16",
              t4("Chongqing", "重庆市", "重慶市", "충칭시"),
              t4("51. Chongqing Jiangbei International Airport (CKG)", "51. 重庆江北国际机场（CKG）", "51. 重慶江北国際空港（CKG）", "51. 충칭 장베이 국제공항(CKG)"),
              t4("All of Chongqing", "重庆市全域", "重慶市全域", "충칭시 전역"),
            ],
            [
              "17",
              t4("Guizhou", "贵州省", "貴州省", "구이저우성"),
              t4("52. Guiyang Longdongbao International Airport (KWE)", "52. 贵阳龙洞堡国际机场（KWE）", "52. 貴陽龍洞堡国際空港（KWE）", "52. 구이양 룽둥바오 국제공항(KWE)"),
              t4(
                "All of Guizhou (incl. Huangguoshu Waterfall, Xijiang Miao Village, Libo Xiaoqikong)",
                "贵州省全域（含黄果树瀑布、千户苗寨、荔波小七孔）",
                "貴州省全域（黄果樹の滝・西江千戸苗寨・荔波小七孔など）",
                "구이저우성 전역 (황궈수 폭포·시장이 먀오족 마을·리보 샤오치쿵 포함)"
              ),
            ],
            [
              "18",
              t4("Shaanxi", "陕西省", "陝西省", "산시성(陕西)"),
              t4("53. Xi'an Xianyang International Airport (XIY)", "53. 西安咸阳国际机场（XIY）", "53. 西安咸陽国際空港（XIY）", "53. 시안 셴양 국제공항(XIY)"),
              t4(
                "All of Shaanxi (incl. Xi'an Terracotta Army, Mount Hua, Yan'an)",
                "陕西省全域（含西安兵马俑、华山、延安）",
                "陝西省全域（西安兵馬俑・華山・延安など）",
                "산시성 전역 (시안 병마용·화산·옌안 포함)"
              ),
            ],
            [
              "19",
              t4("Sichuan", "四川省", "四川省", "쓰촨성"),
              t4(
                "54. Chengdu Tianfu International Airport (TFU); 55. Chengdu Shuangliu International Airport (CTU)",
                "54. 成都天府国际机场（TFU）；55. 成都双流国际机场（CTU）",
                "54. 成都天府国際空港（TFU）／55. 成都双流国際空港（CTU）",
                "54. 청두 톈푸 국제공항(TFU) / 55. 청두 솽류 국제공항(CTU)"
              ),
              t4(
                "⚠️ ONLY 11 cities: Chengdu, Leshan (Leshan Giant Buddha / Mount Emei), Ya'an, Meishan, Deyang (Sanxingdui), Zigong, Luzhou, Suining, Neijiang, Yibin, Ziyang. ❌ Forbidden: Jiuzhaigou / Huanglong (Aba Prefecture), Daocheng Yading / Kangding (Garzê Prefecture), Xichang (Liangshan Prefecture), Mianyang.",
                "⚠️ 仅限 11 个市：成都、乐山（乐山大佛/峨眉山）、雅安、眉山、德阳（三星堆）、自贡、泸州、遂宁、内江、宜宾、资阳。❌ 严禁前往：九寨沟/黄龙（属阿坝州）、稻城亚丁/康定（属甘孜州）、西昌（属凉山州）、绵阳。",
                "⚠️ 11市のみ：成都・楽山（楽山大仏／峨眉山）・雅安・眉山・徳陽（三星堆）・自貢・瀘州・遂寧・内江・宜賓・資陽。❌ 不可：九寨溝／黄龍（アバ州）・稲城亜丁／康定（カンゼ州）・西昌（涼山州）・綿陽。",
                "⚠️ 11개 도시만 허용: 청두, 러산(러산대불·어메이산), 야안, 메이산, 더양(삼성퇴), 쯔궁, 루저우, 쑤이닝, 네이장, 이빈, 쯔양. ❌ 불가: 주자이거우/황룽(아바주), 다오청 야딩/캉딩(간쯔주), 시창(량산주), 몐양."
              ),
            ],
            [
              "20",
              t4("Yunnan", "云南省", "雲南省", "윈난성"),
              t4(
                "56. Kunming Changshui International Airport (KMG); 57. Lijiang Sanyi International Airport (LJG); 58. Mohan Railway Port (China–Laos Railway trains)",
                "56. 昆明长水国际机场（KMG）；57. 丽江三义国际机场（LJG）；58. 磨憨铁路口岸（中老铁路列车入出境）",
                "56. 昆明長水国際空港（KMG）／57. 麗江三義国際空港（LJG）／58. 磨憨鉄道口岸（中国ラオス鉄道）",
                "56. 쿤밍 창수이 국제공항(KMG) / 57. 리장 산이 국제공항(LJG) / 58. 모한 철도 입국항(중국-라오스 철도)"
              ),
              t4(
                "⚠️ ONLY 9 cities/prefectures: Kunming, Dali, Lijiang, Xishuangbanna, Yuxi, Chuxiong, Honghe, Wenshan, Pu'er. ❌ Forbidden: Shangri-La / Meili Snow Mountain (Dêqên Tibetan Prefecture), Tengchong (Baoshan), Ruili (Dehong Prefecture).",
                "⚠️ 仅限 9 个市州：昆明、大理、丽江、西双版纳、玉溪、楚雄、红河、文山、普洱。❌ 严禁前往：香格里拉/梅里雪山（属迪庆藏族自治州）、腾冲（属保山市）、瑞丽（属德宏州）。",
                "⚠️ 9市州のみ：昆明・大理・麗江・西双版納・玉渓・楚雄・紅河・文山・普洱。❌ 不可：シャングリラ／梅里雪山（デチェン州）・騰衝（保山市）・瑞麗（徳宏州）。",
                "⚠️ 9개 시·주만 허용: 쿤밍, 다리, 리장, 시솽반나, 위시, 추슝, 훙허, 원산, 푸얼. ❌ 불가: 샹그릴라/메이리 설산(디칭주), 텅충(바오산시), 루이리(더훙주)."
              ),
            ],
            [
              "21",
              t4("Guangxi", "广西壮族自治区", "広西チワン族自治区", "광시 좡족 자치구"),
              t4(
                "59. Nanning Wuxu International Airport (NNG); 60. Guilin Liangjiang International Airport (KWL); 61. Beihai Fucheng Airport (BHY); 62. Beihai Seaport (passenger)",
                "59. 南宁吴圩国际机场（NNG）；60. 桂林两江国际机场（KWL）；61. 北海福成机场（BHY）；62. 北海海港口岸（客运）",
                "59. 南寧呉圩国際空港（NNG）／60. 桂林両江国際空港（KWL）／61. 北海福成空港（BHY）／62. 北海海港口岸（旅客）",
                "59. 난닝 우쉬 국제공항(NNG) / 60. 구이린 량장 국제공항(KWL) / 61. 베이하이 푸청 공항(BHY) / 62. 베이하이 항만 입국항(여객)"
              ),
              t4(
                "⚠️ ONLY 12 cities: Guilin (incl. Yangshuo), Nanning, Beihai, Liuzhou, Wuzhou, Fangchenggang, Qinzhou, Guigang, Yulin, Hezhou, Hechi, Laibin. ❌ Forbidden: Chongzuo (the famous Detian cross-border waterfall is in Daxin County, Chongzuo — not reachable on transit), Baise.",
                "⚠️ 仅限 12 个市：桂林（含阳朔）、南宁、北海、柳州、梧州、防城港、钦州、贵港、玉林、贺州、河池、来宾。❌ 严禁前往：崇左市（著名的德天跨国瀑布在崇左大新县，过境免签去不了）、百色市。",
                "⚠️ 12市のみ：桂林（陽朔含む）・南寧・北海・柳州・梧州・防城港・欽州・貴港・玉林・賀州・河池・来賓。❌ 不可：崇左市（有名な徳天滝は崇左市大新県のため不可）・百色市。",
                "⚠️ 12개 도시만 허용: 구이린(양숴 포함), 난닝, 베이하이, 류저우, 우저우, 팡청강, 친저우, 구이강, 위린, 허저우, 허츠, 라이빈. ❌ 불가: 충쭤시(유명한 더톈 폭포는 충쭤 다신현 소재로 불가), 바이써시."
              ),
            ],
            [
              "22",
              t4("Shanxi", "山西省", "山西省", "산시성(山西)"),
              t4("63. Taiyuan Wusu International Airport (TYN)", "63. 太原武宿国际机场（TYN）", "63. 太原武宿国際空港（TYN）", "63. 타이위안 우수 국제공항(TYN)"),
              t4(
                "⚠️ ONLY 2 cities: Taiyuan and Datong (Yungang Grottoes, Hanging Temple). ❌ Forbidden: Pingyao Ancient City (Jinzhong — very easy to stray into by mistake), Mount Wutai (Xinzhou), Hukou Waterfall (Linfen).",
                "⚠️ 仅限 2 个市：太原市、大同市（可看云冈石窟、悬空寺）。❌ 严禁前往：平遥古城（属晋中市，极易误闯越界）、五台山（属忻州市）、壶口瀑布（属临汾市）。",
                "⚠️ 2市のみ：太原市・大同市（雲岡石窟・懸空寺はOK）。❌ 不可：平遥古城（晋中市のためうっかり越境しやすい）・五台山（忻州市）・壺口瀑布（臨汾市）。",
                "⚠️ 2개 도시만 허용: 타이위안시, 다퉁시(윈강 석굴·현공사 가능). ❌ 불가: 핑야오 고성(진중시 소속으로 실수로 넘어가기 쉬움), 우타이산(신저우시), 후커우 폭포(린펀시)."
              ),
            ],
            [
              "23",
              t4("Jiangxi", "江西省", "江西省", "장시성"),
              t4("64. Nanchang Changbei International Airport (KHN)", "64. 南昌昌北国际机场（KHN）", "64. 南昌昌北国際空港（KHN）", "64. 난창 창베이 국제공항(KHN)"),
              t4(
                "⚠️ ONLY 2 cities: Nanchang and Jingdezhen (the porcelain capital). ❌ Forbidden: Wuyuan / Mount Sanqing (Shangrao), Mount Lu (Jiujiang).",
                "⚠️ 仅限 2 个市：南昌市、景德镇市（瓷都）。❌ 严禁前往：婺源/三清山（属上饶市）、庐山（属九江市）。",
                "⚠️ 2市のみ：南昌市・景徳鎮市（陶磁器の都）。❌ 不可：婺源／三清山（上饒市）・廬山（九江市）。",
                "⚠️ 2개 도시만 허용: 난창시, 징더전시(도자기의 도시). ❌ 불가: 우위안/산칭산(상라오시), 루산(주장시)."
              ),
            ],
            [
              "24",
              t4("Heilongjiang", "黑龙江省", "黒竜江省", "헤이룽장성"),
              t4("65. Harbin Taiping International Airport (HRB)", "65. 哈尔滨太平国际机场（HRB）", "65. ハルビン太平国際空港（HRB）", "65. 하얼빈 타이핑 국제공항(HRB)"),
              t4(
                "⚠️ ONLY 1 city: within Harbin's administrative area (Ice and Snow World, Central Street and Yabuli Ski Resort are all in Harbin). ❌ Forbidden: China Snow Town / Xuexiang (Hailin, Mudanjiang — if you take a car there from Harbin, your passport is scanned at check-in and an out-of-area alert is triggered immediately), Mohe.",
                "⚠️ 仅限 1 个市：哈尔滨市行政区划内（冰雪大世界、中央大街、亚布力滑雪场均属哈尔滨市）。❌ 严禁前往：中国雪乡（属牡丹江海林市，从哈尔滨包车去雪乡一旦住店刷护照立刻触发越界报警）、漠河。",
                "⚠️ 1市のみ：ハルビン市行政区内（氷雪大世界・中央大街・亜布力スキー場はハルビン市内）。❌ 不可：中国雪郷（牡丹江市海林市のため、宿泊チェックイン時にパスポートをスキャンした瞬間エリア外アラートが発動）・漠河。",
                "⚠️ 1개 도시만 허용: 하얼빈시 행정구역 내(빙설대세계·중앙대가·야부리 스키장은 하얼빈시 소속). ❌ 불가: 중국 설향(무단장시 하이린시 소속이라 숙소 체크인 시 여권 스캔과 동시에 구역 이탈 경보 발생), 모허."
              ),
            ],
          ],
        },
      ],
    },
    {
      id: "cross-province",
      heading: t4("Crossing provinces is allowed", "允许跨省联游", "省をまたぐ周遊もOK", "성(省)을 넘나드는 연계 여행 가능"),
      blocks: [
        {
          type: "p",
          text: t4(
            "As long as you stay inside the allowed areas above, you can combine provinces freely within your 240 hours.",
            "只要在上述允许停留的区域内，你可以在 240 小时内任意跨省组合。",
            "上記の許可エリア内であれば、240時間以内に複数の省・都市を自由に組み合わせて周遊できます。",
            "위 허용 구역 안에서라면 240시간 동안 여러 성·도시를 자유롭게 묶어서 여행할 수 있습니다."
          ),
        },
        {
          type: "steps",
          items: [
            t4("Enter at Beijing Daxing Airport (PKX).", "从北京大兴机场（PKX）入境。", "北京大興国際空港（PKX）から入国。", "베이징 다싱 공항(PKX)으로 입국."),
            t4(
              "High-speed train to Datong, Shanxi, for the Yungang Grottoes.",
              "坐高铁去山西大同看云冈石窟。",
              "高速鉄道で山西省大同へ行き、雲岡石窟を観光。",
              "고속철로 산시성 다퉁으로 이동해 윈강 석굴 관람."
            ),
            t4(
              "Fly to Xi'an, Shaanxi, for the Terracotta Army.",
              "飞去陕西西安看兵马俑。",
              "国内線で陝西省西安へ飛び、兵馬俑を見学。",
              "국내선으로 산시성 시안으로 이동해 병마용 관람."
            ),
            t4(
              "High-speed train to Chengdu, Sichuan, for the pandas.",
              "坐高铁去四川成都看熊猫。",
              "高速鉄道で四川省成都へ移動し、パンダ基地へ。",
              "고속철로 쓰촨성 청두로 이동해 판다 기지 방문."
            ),
            t4(
              "High-speed train to Chongqing for hotpot.",
              "坐高铁去重庆吃火锅。",
              "高速鉄道で重慶へ移動して本場の火鍋を満喫。",
              "고속철로 충칭으로 이동해 본토 훠궈 즐기기."
            ),
            t4(
              "Fly to Shenzhen and exit to Hong Kong through the Hong Kong West Kowloon high-speed rail port.",
              "飞到深圳，从香港西九龙站高铁口岸出境去香港。",
              "深圳へ飛び、香港西九龍駅の高速鉄道口岸から香港へ出国。",
              "선전으로 비행 이동 후 홍콩 서구룡역 고속철 통상구로 홍콩 출국."
            ),
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: t4(
            "That route crosses 6 provinces and cities and is 100% legal.",
            "这条路线跨越 6 个省市，100% 合法。",
            "このルートは6省市をまたいでいますが、100%合法です。",
            "이 루트는 6개 성·시를 넘나들지만 100% 합법적인 일정입니다."
          ),
        },
      ],
    },
    {
      id: "forbidden-spots",
      heading: t4(
        "High-risk spots you cannot visit on 240-hour transit",
        "240 小时过境免签不能去的高危景点",
        "240時間トランジット免除では行けない要注意スポット",
        "240시간 경유 무비자로 갈 수 없는 주의 관광지"
      ),
      blocks: [
        {
          type: "table",
          head: [
            t4("Spot", "景点/城市", "観光地・都市", "관광지/도시"),
            t4("Actual administrative area", "所属真实行政区", "実際の行政区分", "실제 행정구역"),
            t4("Verdict", "判定结果", "判定・代替案", "판정 결과"),
          ],
          rows: [
            [
              t4("Jiuzhaigou / Huanglong", "九寨沟/黄龙", "九寨溝・黄龍", "주자이거우/황룽"),
              t4("Aba Prefecture, Sichuan", "四川省阿坝州", "四川省アバ・チベット族チャン族自治州", "쓰촨성 아바주"),
              t4(
                "❌ Out of area. Sichuan only allows 11 cities such as Chengdu and Leshan, not Aba. Alternative: Zhangjiajie (all of Hunan is open).",
                "❌ 越界。四川仅开放成都、乐山等 11 市，不含阿坝州。替代推荐：张家界（湖南全省开放）。",
                "❌ エリア外。四川省は成都・楽山など11市のみでアバ州は不可。代替案：張家界（湖南省は全域OK）。",
                "❌ 구역 이탈. 쓰촨성은 청두·러산 등 11개 시만 허용(아바주 제외). 추천 대안: 장자제(후난성 전역 허용)."
              ),
            ],
            [
              t4("Daocheng Yading / Kangding", "稻城亚丁/康定", "稲城亜丁・康定", "다오청 야딩/캉딩"),
              t4("Garzê Prefecture, Sichuan", "四川省甘孜州", "四川省カンゼ・チベット族自治州", "쓰촨성 간쯔주"),
              t4(
                "❌ Out of area. Garzê is not one of Sichuan's 11 allowed cities.",
                "❌ 越界。甘孜州不在四川 11 市允许名单内。",
                "❌ エリア外。カンゼ州は四川省の許可11市に含まれません。",
                "❌ 구역 이탈. 간쯔주는 쓰촨성 허용 11개 도시에 포함되지 않습니다."
              ),
            ],
            [
              t4("Shangri-La / Meili Snow Mountain", "香格里拉/梅里雪山", "シャングリラ・梅里雪山", "샹그릴라/메이리 설산"),
              t4("Dêqên Prefecture, Yunnan", "云南省迪庆州", "雲南省デチェン・チベット族自治州", "윈난성 디칭주"),
              t4(
                "❌ Out of area. Yunnan only allows 9 cities/prefectures such as Kunming, Dali, Lijiang and Xishuangbanna, not Dêqên.",
                "❌ 越界。云南仅开放昆明、大理、丽江、版纳等 9 市州，不含迪庆州。",
                "❌ エリア外。雲南省は昆明・大理・麗江・西双版納など9市州のみでデチェン州は不可。",
                "❌ 구역 이탈. 윈난성은 쿤밍·다리·리장·시솽반나 등 9개 시·주만 허용(디칭주 제외)."
              ),
            ],
            [
              t4("Tengchong", "腾冲", "騰衝", "텅충"),
              t4("Baoshan, Yunnan", "云南省保山市", "雲南省保山市", "윈난성 바오산시"),
              t4(
                "❌ Out of area. Baoshan is not on Yunnan's allowed list.",
                "❌ 越界。保山市不在云南开放名单内。",
                "❌ エリア外。保山市は雲南省の許可リスト外です。",
                "❌ 구역 이탈. 바오산시는 윈난성 허용 목록에 없습니다."
              ),
            ],
            [
              t4("Pingyao Ancient City", "平遥古城", "平遥古城", "핑야오 고성"),
              t4("Jinzhong, Shanxi", "山西省晋中市", "山西省晋中市", "산시성 진중시"),
              t4(
                "❌ Very common mistake. Shanxi only allows Taiyuan and Datong; checking into a hotel in Pingyao with your passport triggers an out-of-area alert immediately.",
                "❌ 高频误闯。山西仅开放太原市、大同市，在晋中市平遥古城住店刷护照会立刻触发越界报警。",
                "❌ 非常に多いうっかり違反。山西省は太原・大同の2市のみで、平遥でホテルチェックイン時にパスポートをスキャンした瞬間エリア外アラートが出ます。",
                "❌ 매우 흔한 실수. 산시성은 타이위안·다퉁만 허용되며, 핑야오 숙소에서 여권을 스캔하는 즉시 구역 이탈 경보가 뜹니다."
              ),
            ],
            [
              t4("Mount Wutai", "五台山", "五台山", "우타이산"),
              t4("Xinzhou, Shanxi", "山西省忻州市", "山西省忻州市", "산시성 신저우시"),
              t4(
                "❌ Out of area. Shanxi only allows Taiyuan and Datong.",
                "❌ 越界。山西仅限太原与大同两市。",
                "❌ エリア外。山西省は太原と大同の2市のみ許可。",
                "❌ 구역 이탈. 산시성은 타이위안과 다퉁 두 도시만 허용됩니다."
              ),
            ],
            [
              t4("China Snow Town / Xuexiang", "中国雪乡", "中国雪郷（シェシャン）", "중국 설향"),
              t4("Mudanjiang, Heilongjiang", "黑龙江牡丹江市", "黒竜江省牡丹江市", "헤이룽장성 무단장시"),
              t4(
                "❌ Very common mistake. Heilongjiang only allows Harbin; Snow Town is in Hailin, Mudanjiang, and is strictly off-limits on transit.",
                "❌ 高频误闯。黑龙江仅限哈尔滨市行政区，雪乡属牡丹江海林市，严禁过境免签前往。",
                "❌ 非常に多いうっかり違反。黒竜江省はハルビン市のみ許可で、牡丹江市海林市にある雪郷はトランジット免除では厳禁です。",
                "❌ 매우 흔한 실수. 헤이룽장성은 하얼빈시만 허용되며, 무단장시 하이린시에 있는 설향은 경유 무비자로 절대 갈 수 없습니다."
              ),
            ],
            [
              t4("Wuyuan / Mount Sanqing", "婺源/三清山", "婺源・三清山", "우위안/산칭산"),
              t4("Shangrao, Jiangxi", "江西省上饶市", "江西省上饒市", "장시성 상라오시"),
              t4(
                "❌ Out of area. Jiangxi only allows Nanchang and Jingdezhen.",
                "❌ 越界。江西仅限南昌市与景德镇市。",
                "❌ エリア外。江西省は南昌市と景徳鎮市の2市のみ許可。",
                "❌ 구역 이탈. 장시성은 난창시와 징더전시만 허용됩니다."
              ),
            ],
            [
              t4("Detian Waterfall", "德天跨国瀑布", "徳天跨国瀑布", "더톈 폭포"),
              t4("Chongzuo, Guangxi", "广西崇左市", "広西省崇左市", "광시 충쭤시"),
              t4(
                "❌ Out of area. Guangxi allows 12 cities such as Guilin, Nanning and Beihai, not Chongzuo.",
                "❌ 越界。广西开放桂林、南宁、北海等 12 市，不含崇左市。",
                "❌ エリア外。広西は桂林・南寧・北海など12市のみで崇左市は不可。",
                "❌ 구역 이탈. 광시는 구이린·난닝·베이하이 등 12개 시만 허용(충쭤시 제외)."
              ),
            ],
            [
              t4("Lhasa / all of Tibet", "拉萨/西藏全境", "ラサ・チベット全域", "라싸/티베트 전역"),
              t4("Tibet Autonomous Region", "西藏自治区", "チベット自治区", "티베트 자치구"),
              t4(
                "❌ Absolutely off-limits. Neither 30-day visa-free entry nor 240-hour transit lets you go to Tibet on your own (you need an L visa + Tibet Travel Permit + a tour group).",
                "❌ 绝对禁区。无论 30 天免签还是 240 小时过境免签，均不可自行入藏（须办 L 签 + 入藏函跟团）。",
                "❌ 絶対不可。30日免除・240時間トランジット免除ともに個人でのチベット入境は不可（Lビザ＋チベット入境許可証＋ツアー手配が必要）。",
                "❌ 절대 불가. 30일 무비자든 240시간 경유든 개인 티베트 입경은 불가합니다(L비자 + 입경허가서 + 투어 동행 필수)."
              ),
            ],
            [
              t4("Urumqi / Kashgar (all of Xinjiang)", "乌鲁木齐/喀什（新疆全境）", "ウルムチ・カシュガル（新疆全域）", "우루무치/카슈가르(신장 전역)"),
              t4("Xinjiang Uyghur Autonomous Region", "新疆维吾尔自治区", "新疆ウイグル自治区", "신장 위구르 자치구"),
              t4(
                "❌ Not covered by transit. Xinjiang is not one of the 24 provinces for 240-hour transit (but travellers with 30-day visa-free entry can visit its open cities).",
                "❌ 过境免签不支持。新疆不在 240 小时过境免签的 24 省份名单内（但 30 天免签国游客可去开放城市）。",
                "❌ トランジット免除対象外。新疆は240時間の対象24省に含まれません（30日ビザ免除対象国籍なら開放都市へ訪問可）。",
                "❌ 경유 무비자 미대상. 신장은 240시간 대상 24개 성에 포함되지 않습니다(단, 30일 무비자 대상국 국민은 개방 도시 방문 가능)."
              ),
            ],
          ],
        },
        { type: "affiliate", id: "tripFlights" },
      ],
    },
    {
      id: "hidden-traps-nobody-mentions",
      heading: t4(
        "5 hidden 240-hour traps most travel blogs never mention",
        "99% 攻略没提过的 5 个 240 小时隐形大坑",
        "旅行ブログが見落としがちな240時間トランジットの罠5選",
        "여행 블로그에서 잘 안 알려주는 240시간 경유 숨은 함정 5가지"
      ),
      blocks: [
        {
          type: "callout",
          tone: "danger",
          title: t4(
            "Trap 1: Shenzhen & Zhuhai land borders (Luohu/Futian/Shenzhen Bay) — EXIT OK, ENTRY DENIED!",
            "大坑 1：深圳/珠海普通陆路口岸（罗湖/福田/深圳湾/拱北）——“能出不能进”！",
            "罠1：深圳・珠海の一般陸路国境（羅湖・福田・深圳湾・拱北）は「出国OK・入国NG」！",
            "함정 1: 선전·주하이 일반 육로 국경(뤄후·푸톈·선전만·궁베이) — 출국 OK, 입국 불가!"
          ),
          text: t4(
            "Do not mix up Hong Kong's rail port with ordinary land borders: West Kowloon High-Speed Rail Station (香港西九龙站口岸) WAS officially added as an eligible 240-hour ENTRY port on Nov 5, 2025 (along with Guangzhou/Shenzhen/Jieyang airports, Nansha/Shekou/Pazhou ferry ports, and HZMB Zhuhai port). However, ordinary walk-across land crossings — Luohu, Futian, Huanggang, Shenzhen Bay and Gongbei — are EXIT-only and CANNOT be used to enter Mainland China on 240-hour transit!",
            "切勿混淆西九龙高铁口岸和普通陆路口岸：自 2025 年 11 月 5 日起，香港西九龙站口岸、港珠澳大桥珠海公路口岸、琶洲客运港等已正式纳入广东 240 小时过境免签“入境口岸”；但罗湖、福田、皇岗、深圳湾、拱北等普通步行陆路口岸仍仅支持出境，绝不能用来申请 240 小时过境免签入境！",
            "香港西九龍の高速鉄道口岸と一般陸路国境を混同しないでください。香港西九龍駅口岸や港珠澳大橋珠海口岸・琶洲フェリー港は2025年11月5日より正式に240時間「入国口岸」に追加されましたが、羅湖・福田・皇崗・深圳湾・拱北などの徒歩国境は出国専用で、240時間トランジットでの入国はできません！",
            "홍콩 서구룡 고속철 입국항과 일반 육로 국경을 혼동하지 마세요. 홍콩 서구룡역, 강주아오 대교 주하이 통상구, 파저우 여객항 등은 2025년 11월 5일부터 정식 240시간 '입국항'에 추가되었지만, 뤄후·푸톈·황강·선전만·궁베이 등 일반 도보 육로 국경은 여전히 출국 전용이며 240시간 경유 입국에 사용할 수 없습니다!"
          ),
        },
        {
          type: "callout",
          tone: "warn",
          title: t4(
            "Trap 2: Airline check-in agents are often stricter than Chinese immigration",
            "大坑 2：海外航司值机地勤往往比中国边检更严（误拒登机）",
            "罠2：中国の入国審査より出発空港の航空会社チェックイン係員の方が厳しい",
            "함정 2: 중국 출입국 심사보다 출발 공항 항공사 체크인 직원이 더 까다롭다"
          ),
          text: t4(
            "Check-in agents at smaller US or European airports frequently don't know China expanded transit to 240 hours with cross-province travel, and may demand a visa on the spot. Always arrive 30 minutes earlier, bring printed English onward flight + hotel bookings, and show our TIMATIC Rescue Card below so the agent checks the live TIMATIC database (or calls +86-12367).",
            "欧美二三线机场的航司地勤经常不了解中国已升级为 240 小时跨省过境免签，会直接要求看签证。务必提前 30 分钟到机场，打印英文联程机票和酒店单，直接把下面这张 TIMATIC 救命卡全屏递给地勤核对系统（或致电 +86-12367）。",
            "欧米の地方空港などでは、チェックイン係員が中国の240時間・省跨ぎトランジット免除を知らず、その場でビザを要求されるケースが少なくありません。必ず30分早めに空港へ着き、印刷した英文の第三国行き航空券・ホテル予約票と、下のTIMATIC提示カードを全画面で見せてシステム確認（または +86-12367 への照会）を依頼しましょう。",
            "미국·유럽 중소 공항 체크인 직원은 중국의 240시간·성 간 이동 허용 규정을 잘 몰라 현장에서 비자를 요구하는 경우가 잦습니다. 반드시 30분 일찍 공항에 도착해 출력한 영문 출국 항공권·호텔 예약서와 함께 아래 TIMATIC 안내 카드를 전체 화면으로 보여주며 실시간 TIMATIC 조회(또는 +86-12367 확인)를 요청하세요."
          ),
        },
        { type: "widget", widget: "timaticRescueCard" },
        {
          type: "list",
          items: [
            t4(
              "Trap 3 — Domestic technical-stop trap: never book a flight whose first landing inside China is outside the 65 listed ports (for example, Europe → Urumqi technical stop → Chengdu). Even if you stay on the plane, Urumqi is not a 240h port and check-in will deny boarding.",
              "大坑 3 —— 境内经停暗雷：千万别买第一落地经停点不在 65 个口岸内的航班（例如欧洲 → 乌鲁木齐经停 → 成都）。哪怕不下飞机，只要乌鲁木齐不在过境口岸名单内，始发地就会直接拒登机。",
              "罠3：中国国内のテクニカルストップ（経由便）に注意。中国で最初に着陸する空港が65口岸外にある便（例：欧州 → ウルムチ経由 → 成都）は絶対に予約しないでください。機内待機であってもウルムチが対象外のため出発地で搭乗拒否されます。",
              "함정 3 — 중국 내 경유(테크니컬 스톱) 주의: 중국에서 첫 착륙하는 공항이 65개 입국항에 포함되지 않는 항공편(예: 유럽 → 우루무치 경유 → 청두)은 절대 예매하지 마세요. 기내에서 내리지 않더라도 우루무치가 240시간 대상항이 아니므로 출발 공항에서 탑승이 거부됩니다."
            ),
            t4(
              "Trap 4 — 24-hour residence registration if NOT staying in a hotel: licensed hotels register your passport automatically, but if you stay at a friend's apartment or private short-term rental, you or your host MUST register within 24 hours via NIA's nationwide online registration service (rolled out nationwide Sept 21, 2026) or at the local police station.",
              "大坑 4 —— 住朋友家/非旅馆民宿的 24 小时住宿登记：住正规酒店前台会自动申报；住亲友家或私人短租，须在入住后 24 小时内由本人或留宿人通过国家移民管理局全国推广的官方网上登记渠道（2026 年 9 月 21 日起全国推行）或前往当地派出所办理临时住宿登记。",
              "罠4：ホテル以外に泊まる場合の24時間宿泊登録。正規ホテルはフロントが自動登録してくれますが、友人宅や個人短期賃貸に滞在する場合は、到着24時間以内にNIAの全国オンライン宿泊登録サービス（2026年9月21日全国展開）または管轄の派出所で必ず登録してください。",
              "함정 4 — 호텔 외 숙소 체류 시 24시간 거주 등록(주숙등기): 정식 호텔은 프런트에서 자동 등록해 주지만, 지인 집이나 개인 단기 숙소에 묵을 경우 입실 후 24시간 이내에 NIA 전국 온라인 등록 서비스(2026년 9월 21일 전국 시행) 또는 관할 파출소에서 반드시 임시 거주 등록을 해야 합니다."
            ),
            t4(
              "Trap 5 — Passport condition & extra questions: ensure your passport has at least 2 blank pages and no torn cover/loose bio-page. Travelers with multiple past stays in countries like Turkey may receive a few extra itinerary questions at immigration—handing over printed hotel confirmations and your onward ticket clears it in 30 seconds.",
              "大坑 5 —— 护照品相与边检附加问询：确保护照至少留 2 页空白页且无封面撕裂/芯片损坏。如果护照上有多次土耳其等国长期停留章，边检可能会多问几句行程，直接递上打印好的全程酒店单和离境机票确认单即可 30 秒顺利放行。",
              "罠5：パスポートの状態と追加質問への備え。査証欄の余白が2ページ以上あり、表紙破れやICページ剥がれがないか確認を。トルコなどへの複数回渡航歴がある場合は入国審査で旅程を少し詳しく聞かれることがありますが、印刷したホテル予約票と出国航空券を差し出せば30秒ほどでスムーズに通過できます。",
              "함정 5 — 여권 상태 및 추가 질문 대비: 여권 사증란 여백이 2페이지 이상 남아 있고 표지 찢어짐이나 훼손이 없는지 확인하세요. 튀르키예 등 특정 국가 장기 체류 이력이 여러 번 있으면 입국심사에서 일정 질문을 몇 가지 더 받을 수 있는데, 출력한 호텔 예약서와 출국 항공권을 바로 보여주면 30초 만에 무난히 통과됩니다."
            ),
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "Can I take the Hong Kong West Kowloon high-speed train into Shenzhen on 240-hour transit?",
        "可以坐香港西九龙高铁入境深圳使用 240 小时过境免签吗？",
        "香港西九龍駅から高速鉄道で深圳へ入国し、240時間トランジット免除を使えますか？",
        "홍콩 서구룡역에서 고속철을 타고 선전으로 입국해 240시간 경유 무비자를 쓸 수 있나요?"
      ),
      a: t4(
        "Yes! Effective Nov 5, 2025, Hong Kong West Kowloon Station Port was officially added as an eligible 240-hour transit ENTRY port—provided your full route satisfies A ≠ C (for example, Hong Kong → Mainland China → Japan/USA, with a confirmed onward ticket) and you stay within allowed regions. Note that ordinary Shenzhen walk-across land borders (Luohu, Futian, Huanggang, Shenzhen Bay) are still EXIT-only and NOT eligible for 240-hour entry.",
        "可以！自 2025 年 11 月 5 日起，香港西九龙站口岸已正式纳入 240 小时过境免签入境口岸——前提是你的联程路线满足 A ≠ C（例如香港 → 中国内地 → 日本/美国，并持有已确定日期和座位的离境机票）。但注意罗湖、福田、皇岗、深圳湾等普通陆路口岸仍仅支持出境、不支持 240h 入境。",
        "はい、可能です！2025年11月5日より香港西九龍駅口岸が正式に240時間トランジットの入国口岸に追加されました。旅程がA≠C（例：香港 → 中国本土 → 日本／米国、確定済み出国チケットあり）を満たし、許可エリア内に滞在すれば利用できます。なお羅湖・福田・皇崗・深圳湾などの一般徒歩国境は引き続き出国専用（入国不可）なのでご注意ください。",
        "네, 가능합니다! 2025년 11월 5일부터 홍콩 서구룡역 통상구가 정식 240시간 경유 무비자 입국항에 추가되었습니다. 전체 일정이 A ≠ C 조건(예: 홍콩 → 중국 본토 → 한국/일본/미국, 확정 출국 티켓 소지)을 충족하고 허용 구역 내에 머물면 됩니다. 단, 뤄후·푸톈·황강·선전만 등 일반 도보 육로 국경은 여전히 출국 전용이며 240시간 입국은 불가합니다."
      ),
    },
    {
      q: t4(
        "What if my airline check-in agent refuses boarding without a Chinese visa?",
        "如果出发地航司地勤不认 240 小时过境免签、不给打登机牌怎么办？",
        "出発空港のチェックイン係員に「中国ビザがないと乗れない」と言われたらどうすればいいですか？",
        "출발 공항 항공사 체크인 직원이 중국 비자가 없다며 탑승권을 안 주면 어떻게 하나요?"
      ),
      a: t4(
        "Stay calm, ask for a supervisor, and show our Airline Check-In TIMATIC Rescue Card above. Ask them to run a live TIMATIC query for China 240-Hour Transit Without Visa (TWOV) with your exact passport and A → China → C route, or call China's 24/7 NIA English hotline at +86-12367.",
        "保持冷静，请主管到场，并全屏展示上方的航司 TIMATIC 救命卡。请对方按你的护照国籍与 A→中国→C 航段实时查询 TIMATIC 中的 China 240-Hour TWOV 规则，或直接拨打中国移民局 24 小时英文官方热线 +86-12367 核实。",
        "落ち着いてスーパーバイザー（責任者）を呼び、ページ上部の「TIMATIC提示カード」を全画面で見せてください。自分のパスポート国籍とA→中国→CのルートでTIMATICの「China 240-Hour TWOV」を最新照会してもらうか、中国移民局24時間英語ホットライン（+86-12367）へ確認を依頼しましょう。",
        "침착하게 책임자(슈퍼바이저)를 요청한 뒤 위쪽의 'TIMATIC 안내 카드'를 전체 화면으로 보여주세요. 본인 여권 국적과 A → 중국 → C 일정으로 TIMATIC의 'China 240-Hour TWOV' 규정을 실시간 조회해 달라고 요청하거나, 중국 이민관리국 24시간 영문 핫라인(+86-12367)으로 확인을 부탁하시면 됩니다."
      ),
    },
    {
      q: t4(
        "Does Hong Kong count as a third country for China's 240-hour transit visa?",
        "香港算 240 小时过境免签的第三地吗？",
        "香港は240時間トランジット免除の「第三国・地域」として認められますか？",
        "홍콩도 중국 240시간 경유 무비자의 제3국(지역)으로 인정되나요?"
      ),
      a: t4(
        "Yes. For immigration purposes Hong Kong, Macau and Taiwan are separate regions. Japan → Shanghai → Hong Kong is a valid A ≠ C route.",
        "算。在出入境管理中，中国香港、澳门、台湾均为独立地区。“日本 → 上海 → 香港”是符合 A ≠ C 的合法路线。",
        "はい、認められます。出入国管理上、香港・マカオ・台湾はいずれも別地域扱いなので「日本 → 上海 → 香港」はA≠Cを満たす有効なルートです。",
        "네, 인정됩니다. 출입국 관리상 홍콩·마카오·대만은 모두 별도 지역으로 취급되므로 '한국/일본 → 상하이 → 홍콩'은 A ≠ C 조건을 충족하는 합법 노선입니다."
      ),
    },
    {
      q: t4(
        "Can I visit Jiuzhaigou or Pingyao on 240-hour visa-free transit?",
        "240 小时过境免签可以去九寨沟或平遥吗？",
        "240時間トランジット免除で九寨溝や平遥古城へ行けますか？",
        "240시간 경유 무비자로 주자이거우나 핑야오 고성에 갈 수 있나요?"
      ),
      a: t4(
        "No. Jiuzhaigou is in Aba Prefecture (Sichuan only allows 11 cities) and Pingyao is in Jinzhong (Shanxi only allows Taiyuan and Datong). Both are off-limits.",
        "不可以。九寨沟属阿坝州（四川仅开放 11 个市），平遥属晋中市（山西仅开放太原和大同），两地均不允许前往。",
        "いいえ、行けません。九寨溝はアバ州（四川省は11市のみ許可）、平遥は晋中市（山西省は太原・大同のみ許可）にあるため、どちらも対象外です。",
        "아니요, 갈 수 없습니다. 주자이거우는 아바주(쓰촨성 허용 11개 시 제외), 핑야오는 진중시(산시성 타이위안·다퉁 제외) 소속이라 두 곳 모두 방문 불가입니다."
      ),
    },
    {
      q: t4(
        "Can I fly a round trip, e.g. Tokyo → Shanghai → Tokyo?",
        "可以买往返票吗，比如东京 → 上海 → 东京？",
        "「東京 → 上海 → 東京」のような往復航空券でも利用できますか？",
        "'도쿄 → 상하이 → 도쿄' 같은 단순 왕복 항공권도 가능한가요?"
      ),
      a: t4(
        "Not on 240-hour transit. A = C counts as a round trip and you will be refused boarding. Change the return leg to Hong Kong, Macau, Seoul or Taipei.",
        "240 小时过境免签不行。A = C 属于折返，会被拒登机。请把回程改为经香港、澳门、首尔或台北。",
        "240時間トランジット免除では不可です。A＝Cの単純往復となり搭乗拒否されます。復路を香港・マカオ・ソウル・台北経由に変更してください。",
        "240시간 경유 무비자로는 불가합니다. A = C 단순 왕복에 해당해 탑승이 거부되므로, 귀국편을 홍콩·마카오·서울·타이베이 경유로 변경해야 합니다."
      ),
    },
    {
      q: t4(
        "When exactly do my 240 hours end?",
        "我的 240 小时到底什么时候结束？",
        "240時間は正確にいつ終了しますか？",
        "240시간 체류 기한은 정확히 언제 끝나나요?"
      ),
      a: t4(
        "At 23:59 on the 10th day after your arrival day. Land at 06:00 on 1 October and you must exit by 23:59 on 11 October — 258 hours in total.",
        "在落地日之后第 10 天的 23:59 结束。10 月 1 日 06:00 落地，最晚须在 10 月 11 日 23:59 前出境——共计 258 小时。",
        "到着日の翌日から数えて10日目の23:59までです。10月1日06:00に着陸した場合、10月11日23:59までに出国すればよく、実質258時間滞在できます。",
        "도착일 다음 날부터 10일 차의 23:59에 종료됩니다. 10월 1일 06:00에 도착했다면 10월 11일 23:59까지 출국하면 되며 총 258시간 체류할 수 있습니다."
      ),
    },
    {
      q: t4(
        "Can I leave Guangdong by walking into Hong Kong at Luohu?",
        "可以从罗湖步行出境去香港吗？",
        "広東省から羅湖口岸を通って徒歩で香港へ出国できますか？",
        "광둥성에서 뤄후 통상구로 걸어서 홍콩으로 출국할 수 있나요?"
      ),
      a: t4(
        "Yes. If you entered through one of the 10 listed Guangdong ports, you may exit through any open passenger port in Guangdong, including Luohu, Futian, Shenzhen Bay, Huanggang and Gongbei.",
        "可以。只要你是从广东 10 个指定口岸之一入境的，离境时可走广东省内任何对外开放客运口岸，包括罗湖、福田、深圳湾、皇岗和拱北。",
        "はい、可能です。広東省の指定10口岸のいずれかから入国していれば、出国時は羅湖・福田・深圳湾・皇崗・拱北を含む広東省内のすべての開放旅客口岸を利用できます。",
        "네, 가능합니다. 광둥성 지정 10개 입국항 중 한 곳으로 입국했다면 출국 시에는 뤄후, 푸톈, 선전만, 황강, 궁베이를 포함한 광둥성 내 모든 개방 여객 통상구로 나갈 수 있습니다."
      ),
    },
    {
      q: t4(
        "Can I use a standby ticket as my onward ticket?",
        "可以用候补票作为联程票吗？",
        "スタンバイ（空席待ち）航空券を第三国行きチケットとして使えますか？",
        "대기 항공권(스탠바이)도 제3국 출국 티켓으로 인정되나요?"
      ),
      a: t4(
        "No. You need a ticket with a confirmed date and seat departing within 240 hours. Carry a printed English itinerary.",
        "不可以。你需要一张 240 小时内出发、已确定日期和座位的客票，并随身携带打印的英文行程单。",
        "いいえ、使えません。240時間以内に出発する日付・座席確定済みのチケットが必要で、英文の控えを印刷して持参してください。",
        "아니요, 인정되지 않습니다. 240시간 이내 출발하는 날짜와 좌석이 확정된 티켓이 필요하며, 영문 여정표를 출력해 지참하셔야 합니다."
      ),
    },
  ],
  related: ["visa-free-countries", "special-visa-free", "online-arrival-card", "arrival-immigration", "airports"],
};

export default guide;
