import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "high-speed-trains",
  category: "transport",
  icon: "train",
  title: t4(
    "China High-Speed Trains: Booking, Seat Classes, Refunds & Kids",
    "中国高铁全攻略：订票、席别、退改签与儿童票",
    "中国新幹線（高鉄）完全ガイド：12306予約・座席クラス・荷物・払戻・子供料金（2026）",
    "중국 고속철도 완벽 가이드: 12306 예매·좌석 등급·수하물·환불·어린이 요금 (2026)"
  ),
  seoTitle: t4(
    "China High Speed Train & Tickets (2026): 12306 vs Trip.com, Classes & Luggage",
    "中国高铁席别详解与 12306 vs Trip.com 订票指南（2026）",
    "中国新幹線12306 vs Trip.com予約比較＆座席クラス完全解説（2026）",
    "중국 고속철도 좌석 등급 비교 & 12306 vs 트립닷컴 예매 가이드 (2026)"
  ),
  summary: t4(
    "Book China high speed train tickets with your passport: 12306 vs Trip.com, Second/First/Business Class, bullet train luggage rules, refunds & kids.",
    "用护照订中国高铁：12306 与 Trip.com 对比、二等座/一等座/商务座区别、行李限制、退票手续费、儿童票与车站实用提示。",
    "パスポートだけで乗れる中国新幹線（高鉄）の乗り方。公式12306とTrip.comの比較、二等席・一等席・商務席の違い、大型スーツケースと順豊エクスプレス配送、払戻手数料や子供チケットまで徹底解説。",
    "여권만으로 타는 중국 고속철도 총정리: 공식 12306 vs 트립닷컴 비교, 2등석·1등석·비즈니스석 차이, 28인치 캐리어·순풍택배 배송, 환불 수수료, 어린이 표 및 역 이용 팁."
  ),
  updated: "2026-12-26",
  readMin: 12,
  keyPoints: [
    t4(
      "Tickets go on sale 15 days ahead. Book on the 12306 English app or Trip.com, with your name exactly as in your passport.",
      "车票提前 15 天开售。用 12306 英文版 App 或 Trip.com 订票，姓名必须与护照完全一致。",
      "乗車券は乗車日の15日前から発売。中国新幹線12306（英語版アプリ）またはTrip.comで、パスポート表記と一字一句同じ氏名で予約しましょう。",
      "기차표는 출발 15일 전부터 예매 오픈됩니다. 중국 고속철도 12306 영문 앱이나 트립닷컴에서 여권 영문명과 띄어쓰기까지 정확히 일치하게 예약하세요."
    ),
    t4(
      "Business Class is the HIGHEST class on Chinese trains (like airline First Class). Second Class is the best value.",
      "商务座是中国高铁的最高等级（相当于飞机头等舱）。二等座性价比最高。",
      "「商務席（Business Class）」が最高クラス（飛行機のファーストクラス相当）です。コスパ最強は二等席。",
      "중국 고속철도는 '비즈니스석(商务座)'이 최고 등급(비행기 퍼스트클래스급)입니다. 가성비는 2등석이 가장 좋습니다."
    ),
    t4(
      "Never buy a \"No Seat\" ticket for a long trip: it costs the same as Second Class but you stand.",
      "长途千万别买“无座”票：价格与二等座相同，但你要一路站着。",
      "長距離で「無座（立ち席）」は絶対NG：二等席と同額なのにずっと立ちっぱなしになります。",
      "장거리 구간에서 '무좌(无座·입석)' 표는 절대 피하세요: 2등석과 가격이 똑같은데 내내 서서 가야 합니다."
    ),
    t4(
      "Arrive 40–45 minutes early. Gates open about 15 minutes and close 5 minutes before departure. Foreign passports use the manual lane or passport e-gates.",
      "提前 40–45 分钟到站。检票口约在发车前 15 分钟开放、前 5 分钟关闭。外国护照走人工通道或护照自助闸机。",
      "駅には発車40〜45分前に到着を。改札は発車約15分前に開き5分前に締まります。外国パスポートは有人レーンまたはパスポート対応自動改札へ。",
      "출발 40~45분 전에는 역에 도착하세요. 개찰구는 출발 약 15분 전 열리고 5분 전에 닫힙니다. 외국 여권은 유인 통로 또는 여권 전용 자동개찰구를 이용합니다."
    ),
    t4(
      "Refunds are free 8+ days before departure; one free change per ticket.",
      "距发车 8 天以上退票免手续费；每张票可免费改签 1 次。",
      "発車8日以上前の払戻は手数料無料。乗車変更も1枚につき1回無料で手続きできます。",
      "출발 8일 이상 전 취소 시 환불 수수료 무료이며, 티켓당 1회 무료 변경이 가능합니다."
    ),
    t4(
      "Children under 6 ride free, but you must add the free child declaration in 12306 after buying the adult ticket.",
      "未满 6 岁儿童免票，但买完大人票后必须在 12306 里添加“免费乘车儿童申报”。",
      "6歳未満の幼児は無料ですが、大人券の購入後に12306アプリで「無料乗車児童申告」の紐付けが必須です。",
      "만 6세 미만 어린이는 무료 탑승 가능하지만, 성인 표 구매 후 12306에서 반드시 '무료 탑승 어린이 신고'를 등록해야 합니다."
    ),
  ],
  sections: [
    {
      id: "booking",
      heading: t4(
        "12306 vs. Trip.com: Which Is Better for Foreigners?",
        "12306 vs Trip.com 对比：外国人买高铁票选哪个？",
        "中国新幹線12306 vs Trip.com：外国人にはどっちがいい？",
        "중국 고속철도 12306 vs 트립닷컴(Trip.com): 외국인은 어디서 예매할까?"
      ),
      blocks: [
        t4b(
          "p",
          "China's high-speed rail network is the fastest and most comfortable way to travel between cities. Every ticket is real-name and electronic: it is linked directly to your passport number, so your physical passport IS your ticket (no paper ticket needed).",
          "中国高铁网络是城市间出行最快、最舒适的方式。每张车票都是实名电子票，直接与你的护照号绑定，进站刷护照原件即可（完全无需取纸质车票）。",
          "中国の高速鉄道（新幹線）は都市間移動で最も速く快適な交通手段です。切符はすべて実名制の電子チケットでパスポート番号に直接紐づくため、紙の発券は不要。パスポート原本そのものが乗車券になります。",
          "중국 고속철도는 도시 간 이동에서 가장 빠르고 쾌적한 교통수단입니다. 모든 승차권은 여권 번호와 직접 연동되는 실명 전자 티켓이므로 종이 표를 발권할 필요 없이 여권 원본만 있으면 바로 탑승합니다."
        ),
        {
          type: "table",
          head: [
            t4("", "", "", ""),
            t4("Railway 12306 (English app)", "铁路 12306（英文版 App）", "中国新幹線12306（英語版アプリ）", "중국 철도 12306 (영문 앱)"),
            t4("Trip.com", "Trip.com（携程国际版）", "Trip.com", "트립닷컴 (Trip.com)"),
          ],
          rows: [
            [
              t4("Price", "价格", "料金", "가격"),
              t4("Official price, no booking fee", "官方原价，无订票服务费", "公式定価・発券手数料なし", "공식 정가, 예매 수수료 없음"),
              t4("Official price plus a small service fee (~$3–$5)", "官方价格加少量服务费（约 $3–$5）", "公式定価＋少額の手数料（約3〜5米ドル）", "공식 정가 + 소액 발권 수수료(약 $3~$5)"),
            ],
            [
              t4("Payment", "支付", "決済方法", "결제 수단"),
              t4("Alipay, WeChat Pay or foreign cards (can be unreliable)", "支付宝、微信支付或外卡（有时不稳定）", "アリペイ・WeChat Pay・海外クレカ（カード決済は不安定なことも）", "알리페이·위챗페이·해외카드(해외카드는 가끔 오류 발생)"),
              t4("Foreign Visa/Mastercard work smoothly, no 3% QR-code fee", "境外 Visa/Mastercard 支付顺畅，无 3% 扫码手续费", "日本・海外のVisa/Mastercardでスムーズ決済（3%のQR手数料なし）", "해외 Visa/Mastercard 결제 매우 원활(3% QR 수수료 없음)"),
            ],
            [
              t4("Account setup", "注册", "アカウント登録", "회원가입"),
              t4("Register with passport; identity check can take time", "用护照注册；身份核验可能需要等待", "パスポート登録が必要（本人確認に時間がかかる場合あり）", "여권 등록 필수(본인 인증 승인에 시간이 걸릴 수 있음)"),
              t4("Easy sign-up with email + pre-order ticket-sniping", "邮箱即可注册，支持放票前预约抢票", "メールだけで簡単登録＋発売前の事前予約（自動確保）対応", "이메일로 간편 가입 + 15일 전 오픈 사전 예약 대행 지원"),
            ],
            [
              t4("Changes & child declaration", "改签与儿童申报", "変更・無料幼児登録", "변경·어린이 신고"),
              t4("Full control: changes, refunds, free child declaration", "完全自主：改签、退票、免费儿童申报", "変更・払戻・6歳未満の無料乗車申告まで全て自分で完結", "변경·환불·6세 미만 무료 어린이 신고까지 직접 처리"),
              t4("24/7 English support handles changes & refunds", "24/7 英文客服协助改签退票", "24時間対応サポートが変更・払戻を代行フォロー", "24시간 한국어/영어 고객센터가 변경·환불 지원"),
            ],
            [
              t4("Foreign card refunds", "外卡退票速度", "海外クレカ返金速度", "해외카드 환불 속도"),
              t4("Slow (often 5–15 business days to foreign Visa/MC)", "较慢（外卡原路退回通常需 5–15 个工作日）", "遅め（海外カードへの返金に5〜15営業日かかる場合あり）", "느림 (해외카드 환불까지 보통 5~15영업일 소요)"),
              t4("Fast — refunded back to your foreign card in minutes", "极快——退票后几分钟内原路退回境外信用卡", "非常に速い — キャンセル後数分でクレカへ返金", "매우 빠름 — 취소 후 몇 분 내 해외 신용카드로 즉시 환불"),
            ],
            [
              t4("Seat selection & boarding", "选座与进站方式", "座席指定＆改札通過", "좌석 선택 및 탑승"),
              t4("Pick A/B/C/D/F seat letters; scan physical passport at gate (changes at staffed window)", "可选 A/B/C/D/F 座位；刷护照原件过闸机，人工窗口均可改签", "A/B/C/D/F座席指定可；パスポート原本で改札通過（窓口変更OK）", "A/B/C/D/F 좌석 선택; 여권 원본 스캔 탑승 (유인 창구 변경 가능)"),
              t4("Easy English seat-preference picker; identical passport e-gate boarding & station counter changes", "全英文选座偏好；与 12306 完全一致刷护照原件过闸机，人工窗口均可改签", "日本語・英語で座席希望指定可；同じくパスポート原本で改札通過＆窓口変更OK", "한국어/영어 좌석 선호 선택; 동일하게 여권 원본 스캔 탑승 및 역 창구 변경 가능"),
            ],
            [
              t4("Best for", "适合", "おすすめな人", "추천 대상"),
              t4("Budget-minded travelers & frequent riders", "精打细算、多程乘车的游客", "手数料を抑えたい方・何度も乗る周遊派", "수수료를 아끼고 싶은 분·여러 구간을 타는 여행자"),
              t4("First-time visitors who want stress-free English booking", "想要省心英文下单与客服兜底的首次来华游客", "初めての中国旅行で日本語/英語サポート重視の方", "첫 중국 여행에서 한국어 지원과 간편 결제를 원하는 분"),
            ],
          ],
        },
        {
          type: "callout",
          tone: "warn",
          title: t4(
            "12306 Foreign Passport Verification Failed? 3 Root Causes & MRZ Name Format",
            "12306 外籍护照核验失败？3 大主因与护照 MRZ 姓名格式指南",
            "12306の外国人パスポート認証エラー3大原因＆MRZ氏名入力ルール",
            "12306 외국인 여권 실명 인증 실패 3대 원인 & 여권 MRZ 성명 형식"
          ),
          text: t4(
            "1) ID Type left on Chinese Resident ID: you MUST manually switch ID Type to 'Passport (Foreign)'. 2) Name doesn't match the Passport MRZ line: enter your name letter-for-letter matching the two machine-readable lines at the very bottom of your passport (e.g. SMITH JOHN MICHAEL — ALL CAPS, spaces only, no hyphens). 3) Web version fails to send Gmail verification codes: switch to the Railway 12306 mobile App to upload your passport bio page + selfie holding your passport. Note: booking with minors frequently triggers mandatory in-person 'station counter verification'.",
            "1）证件类型未手动切换为「外国护照 (Passport)」；2）姓名未按护照最底部两行机读区（MRZ）一字不差填写（必须全大写、无连字符、按姓+名顺序如 SMITH JOHN MICHAEL）；3）网页版常收不到 Gmail 验证邮件——请改用 12306 手机 App 上传护照资料页 + 手持护照自拍完成核验（注意：带未成年人同行尤易触发“车站人工窗口核验”）。",
            "①書類種別を必ず手動で「Passport（外国パスポート）」に変更すること。②氏名はパスポート最下部の機械読取領域（MRZ）通りに一字一句一致させること（例：YAMADA TARO、ハイフン不可・全大文字）。③Web版ではGmail認証メールが届かないことが多いため、12306公式スマホアプリからパスポート顔写真面＋パスポートを持った自撮り写真をアップロードしてください（未成年同伴時は「駅窓口での本人確認」を求められやすい点に注意）。",
            "1) 신분증 유형을 반드시 수동으로 'Passport(외국 여권)'로 변경하세요. 2) 이름은 여권 맨 아래 기계판독영역(MRZ) 표기와 한 글자도 틀리지 않게 입력해야 합니다(예: KIM MINSU, 대문자·하이픈 금지). 3) 웹 버전은 Gmail 인증 메일이 안 오는 경우가 많으므로 12306 모바일 앱에서 여권 사진면 + 여권 들고 찍은 셀카를 업로드하세요(미성년자 동반 시 '역 창구 대면 확인'이 뜨기 쉽습니다)."
          ),
        },
        {
          type: "callout",
          tone: "tip",
          title: t4("12306 vs. Trip.com verdict", "一句话选型结论", "12306とTrip.comの使い分け結論", "12306 vs 트립닷컴 한 줄 결론"),
          text: t4(
            "Short trip (1–3 train rides)? Use Trip.com — the small ~$3–$5 fee buys effortless foreign credit card checkout, pre-release ticket sniping, and 24/7 English support. Doing 5+ rides or traveling with a free child under 6? Verify your passport on Railway 12306 to save fees and manage free child declarations directly.",
            "只坐 1–3 趟高铁？直接用 Trip.com，花几美元服务费换来外卡秒付、预约抢票和 24/7 英文客服。如果坐 5 趟以上或带 6 岁以下免票儿童，建议在 12306 英文版完成护照核验，省服务费且能直接办免费儿童申报。",
            "乗車が1〜3回だけならTrip.comが圧倒的にラク。数百円の手数料で海外クレカ即決・発売前の事前予約・24時間サポートが手に入ります。5回以上乗る周遊旅や6歳未満の無料幼児連れなら、公式12306でパスポート認証を済ませておくと手数料ゼロ＆幼児登録も直接できて便利です。",
            "1~3회만 탄다면 트립닷컴이 훨씬 편합니다. 소액 수수료로 해외카드 간편 결제·오픈 전 사전 예약·24시간 고객센터를 누릴 수 있습니다. 5회 이상 이동하거나 만 6세 미만 무료 어린이를 동반한다면 공식 12306에서 여권 인증을 받아 수수료를 아끼고 무료 어린이 신고까지 직접 처리하세요."
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "Tickets are released 15 days before departure. Popular trains sell out fast, so book as soon as you know your dates.",
              "车票在发车前 15 天放票。热门车次很快售罄，确定日期后尽早订票。",
              "切符は乗車15日前に発売開始。人気区間はすぐ満席になるため、日程が決まり次第すぐ手配しましょう。",
              "승차권은 출발 15일 전부터 판매됩니다. 인기 노선은 금방 매진되니 일정이 확정되면 바로 예매하세요."
            ),
            t4(
              "Enter your name EXACTLY as printed in your passport (same spelling and order). A mismatch means the gate will not let you in.",
              "姓名必须与护照上印的完全一致（拼写和顺序相同）。不一致会导致无法进站。",
              "氏名はパスポート記載のスペル・語順と完全に一致させてください。1文字でも違うと改札を通れません。",
              "성명은 여권에 인쇄된 영문 철자와 순서가 100% 일치해야 합니다. 한 글자라도 다르면 개찰구를 통과할 수 없습니다."
            ),
            t4(
              "Group travel seating warning: Even when booking multiple tickets together on 12306, the system does NOT guarantee adjacent seats (especially once a train fills up). If sitting together with family or kids is essential, book right at the 15-day release, pick seat letters when offered, or purchase/adjust seats at a staffed station counter.",
              "多人同行座位提醒：即使在 12306 同一个订单里买多张票，系统也不保证自动分配连座（尤其余票紧张时）。如果带家人孩子必须坐在一起，请提前 15 天准点抢票并在有选座功能时选好字母，或直接到车站人工售票窗口买票/调座。",
              "グループ・家族旅行の座席注意：12306で複数枚まとめて予約しても、残席が少ないと隣同士にならないことがあります。家族や子連れで並び席が必須なら、15日前の発売直後に座席指定（A/B/C/D/F）を行うか、駅の有人窓口で購入・調整しましょう。",
              "동행 좌석 주의: 12306에서 여러 장을 한 번에 예매해도 잔여석이 적으면 연석이 보장되지 않습니다. 가족·아이와 꼭 나란히 앉아야 한다면 15일 전 오픈 직후 좌석 선택(A/B/C/D/F)을 하거나 역 유인 매표소에서 발권·조정하세요."
            ),
            t4(
              "Small stations & unmanned kiosks: At smaller county or scenic-town stations, ticket windows may be unmanned and self-service kiosks frequently fail to scan foreign passports. Always pre-book online via 12306 or Trip.com (or use Trip.com's ticket-sniping / staffed counters at major hub stations) instead of planning to buy at a small station.",
              "小车站无人窗口与自助机陷阱：部分县级或景区小站可能没有人工售票窗口，且现场自助售票机常无法识别外国护照。切勿指望到小站现场买票，务必提前在 12306 或 Trip.com 订妥（热门线路可用 Trip.com 预约抢票，或在大枢纽站人工窗口处理）。",
              "地方の小駅・自動券売機の落とし穴：観光地や地方の小駅は有人窓口が閉まっていることが多く、自動券売機も外国パスポートを読み取れないケースが大半です。現地購入に頼らず、必ず事前に12306かTrip.comでオンライン予約しておきましょう。",
              "소도시 역·무인 키오스크 주의: 지방이나 관광지 소규모 역은 유인 창구가 없거나 자동발권기가 외국 여권을 인식하지 못하는 경우가 많습니다. 현장에서 사려 하지 말고 반드시 사전에 12306이나 트립닷컴으로 예매해 두세요."
            ),
          ],
        },
        { type: "widget", widget: "railway12306" },
        { type: "affiliate", id: "tripTrains" },
      ],
    },
    {
      id: "train-types",
      heading: t4(
        "All China train letter codes explained (G / C / D / S / Z / T / K / Y / L)",
        "中国火车车次字母全解（G / C / D / S / Z / T / K / Y / L）",
        "中国鉄道の列車記号まるわかり（G / C / D / S / Z / T / K / Y / L）",
        "중국 열차 알파벳 등급 총정리 (G / C / D / S / Z / T / K / Y / L)"
      ),
      blocks: [
        t4b(
          "p",
          "Every Chinese train number starts with a letter (or 4 digits) that tells you its top speed, comfort level, and how many stops it makes. Here is the complete list currently in service:",
          "中国每一趟火车的车次都以特定字母（或纯 4 位数字）开头，直接代表了它的最高时速、车型档次与停站密度。以下是目前所有在运行的车次字母完整对照：",
          "中国の列車番号は先頭のアルファベット（または4桁の数字）で最高速度・設備グレード・停車駅の多さが一目で分かります。現在運行中の全種別一覧はこちら：",
          "중국 열차 번호는 맨 앞 알파벳(또는 4자리 숫자)만으로 최고 속도, 쾌적도, 정차역 수를 바로 알 수 있습니다. 현재 운행 중인 전체 열차 등급은 다음과 같습니다:"
        ),
        {
          type: "table",
          head: [
            t4("Code", "字母", "記号", "코드"),
            t4("Train Type", "车型名称", "列車種別", "열차 종류"),
            t4("Top Speed", "最高时速", "最高時速", "최고 속도"),
            t4("What to expect & best for", "特点与适用场景", "特徴とおすすめシーン", "특징 및 추천 용도"),
          ],
          rows: [
            [
              "G",
              t4("High-Speed Bullet (高铁)", "高速动车组（高铁）", "高速鉄道（高鉄）", "고속철도 (까오티에)"),
              "300–350 km/h",
              t4(
                "Fastest & newest flagship trains on dedicated high-speed lines. First choice for almost all city-to-city travel.",
                "速度最快、设施最新，运行在高速铁路专线，跨城出行的绝对首选。",
                "最速＆最新鋭のフラッグシップ新幹線。専用軌道を走り、都市間移動の第一候補。",
                "가장 빠르고 최신 설비를 갖춘 고속철 전용선 열차. 도시 간 이동 시 무조건 1순위."
              ),
            ],
            [
              "C",
              t4("Intercity Bullet (城际)", "城际动车组（城际）", "都市間高速鉄道（城際）", "도시간 고속철 (청지)"),
              "160–350 km/h",
              t4(
                "Frequent short-haul shuttles linking neighboring cities (e.g. Beijing–Tianjin, Guangzhou–Shenzhen, Shanghai–Nanjing).",
                "往返相邻城市的高频短途动车（如京津、广深、沪宁），随到随走。",
                "隣接都市を結ぶ高頻度シャトル（北京〜天津、広州〜深圳、上海〜南京など）。",
                "인접 도시를 수시로 오가는 단거리 셔틀 고속열차(베이징–톈진, 광저우–선전, 상하이–난징 등)."
              ),
            ],
            [
              "D",
              t4("Bullet Train (动车)", "普通动车组（动车）", "動車組（準高速鉄道）", "동처 (준고속열차)"),
              "160–250 km/h",
              t4(
                "Slightly slower and cheaper than G trains. Includes modern overnight high-speed sleeper trains (动卧) on long routes.",
                "比 G 字头略慢且票价更实惠；长途线路还包含舒适的夜间动车卧铺（动卧）。",
                "G列車より少し遅く割安。長距離路線には快適な高速寝台列車（動臥）も運行。",
                "G열차보다 조금 느리지만 저렴합니다. 장거리 구간에는 쾌적한 야간 고속 침대열차(동워)도 운행."
              ),
            ],
            [
              "S",
              t4("Suburban / Commuter (市郊)", "市域 / 市郊列车", "近郊・観光鉄道（市郊）", "교외·통근열차 (스자오)"),
              "80–160 km/h",
              t4(
                "Connects city centers to suburbs & scenic spots (e.g. Beijing S2 train to Badaling Great Wall). Often accepts transit cards.",
                "连接主城区与近郊或景区（如北京开往八达岭长城的 S2 线），部分支持直接刷交通卡。",
                "都心と郊外・観光地を結ぶ路線（北京から八達嶺長城へ行くS2線など）。交通カード対応も多い。",
                "도심과 교외·관광지를 연결(예: 베이징 팔달령 만리장성행 S2선). 교통카드 승차 지원 노선도 많음."
              ),
            ],
            [
              "Z",
              t4("Direct Express (直达特快)", "直达特快列车（直特）", "直達特快（在来線最速）", "직달특쾌 (Z열차)"),
              "160 km/h",
              t4(
                "Fastest conventional locomotive train with very few intermediate stops; mostly overnight sleepers — great budget choice.",
                "普速列车中最快的级别，中途几乎不停站，多为夕发朝至的卧铺车，高性价比长途选择。",
                "在来線最速クラスで途中停車が極少。多くが夜行寝台で、宿泊費を浮かせる長距離移動に人気。",
                "일반 열차 중 가장 빠르며 중간 정차가 거의 없음. 대부분 야간 침대열차로 가성비 장거리 이동에 적합."
              ),
            ],
            [
              "T",
              t4("Express Train (特快)", "特快列车（特快）", "特快列車（在来線特急）", "특쾌열차 (T열차)"),
              "140 km/h",
              t4(
                "Conventional train stopping mainly at provincial capitals and major hubs; offers hard/soft seats and sleepers.",
                "普速特快，主要停靠省会和大型枢纽城市，提供硬座、硬卧、软卧。",
                "省都や主要駅のみ停車する在来線特急。硬座・硬臥・軟臥（個室寝台）あり。",
                "성도와 주요 거점 위주로 정차하는 일반 특급. 경좌·경와·연와(침대칸) 제공."
              ),
            ],
            [
              "K",
              t4("Fast Train (快速)", "快速列车（快速）", "快速列車（緑皮車）", "쾌속열차 (K열차)"),
              "120 km/h",
              t4(
                "Classic green-painted train stopping at many mid-sized cities. Very cheap, slower, reaches smaller towns without HSR.",
                "经典绿皮普速列车，停站较多、票价很低，可直达尚未通高铁的中小城市。",
                "昔ながらの緑色の在来線。格安で、新幹線が通っていない地方都市へもアクセス可能。",
                "전통적인 초록색 일반 열차. 요금이 매우 저렴하며 고속철이 없는 중소 도시까지 연결."
              ),
            ],
            [
              "Y",
              t4("Tourist Special (旅游列车)", "旅游专列（游字头）", "観光専用列車", "관광 전용 열차"),
              "100–160 km/h",
              t4(
                "Dedicated sightseeing trains running on scenic routes or seasonal tourist itineraries.",
                "面向热门风景区的专线或季节性旅游观光专列。",
                "人気観光地や季節限定ルートを走る観光専用列車。",
                "인기 관광지나 시즌별 여행 코스를 운행하는 관광 전용 열차."
              ),
            ],
            [
              "L",
              t4("Temporary / Extra (临时客车)", "临时旅客列车（临客）", "臨時列車", "임시 열차"),
              "100–120 km/h",
              t4(
                "Extra trains added temporarily during peak holidays (Spring Festival, National Day) to handle crowds.",
                "春运、国庆等节假日高峰期临时加开的列车，用于缓解客流压力。",
                "春節・国慶節などの大型連休に増発される臨時列車。",
                "춘절·국경절 등 명절 연휴 혼잡 시기에 임시 증편되는 열차."
              ),
            ],
            [
              t4("4 digits (e.g. 6001)", "4 位纯数字（如 6001）", "4桁数字（例：6001）", "4자리 숫자 (예: 6001)"),
              t4("Local Slow Train (普快 / 普客)", "普通旅客快车 / 慢车", "普通・各駅停車", "완행 일반열차"),
              "60–100 km/h",
              t4(
                "Stops at almost every small county & rural station. Ultra-cheap nostalgic local experience, very slow.",
                "几乎站站停的公益/乡村慢车，票价极低但耗时很长，适合深度慢旅行体验。",
                "ほぼ各駅停車の超格安ローカル列車。時間はかかるがディープな中国鉄道旅向き。",
                "거의 모든 시골 역에 정차하는 초저가 완행열차. 느리지만 색다른 로컬 기차 여행용."
              ),
            ],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: t4(
            "Simple rule for tourists: book G, C or D for fast daytime travel (clean, quiet, 220V sockets). Only pick Z/T/K if you intentionally want a budget overnight sleeper or a town without high-speed rail.",
            "游客选车口诀：白天跨城优先选 G / C / D（快、干净、带插座）；只有想省一晚住宿体验卧铺、或去没通高铁的小城时，再选 Z / T / K。",
            "旅行者の選び方の鉄則：日中の移動は迷わず G / C / D（速くて清潔・電源付き）。Z / T / Kは夜行寝台を楽しみたい時や新幹線未開通の地方へ行く時だけでOKです。",
            "여행자 선택 공식: 낮 시간 이동은 무조건 G / C / D(빠르고 쾌적, 220V 콘센트 완비). Z / T / K는 야간 침대열차를 체험하거나 고속철이 없는 소도시로 갈 때만 선택하세요."
          ),
        },
      ],
    },
    {
      id: "at-the-station",
      heading: t4(
        "At the station: names, security and gates",
        "在车站：站名、安检与检票口",
        "駅での乗車手順：駅名確認・荷物検査・改札通過",
        "기차역 이용 순서: 역명 확인, 보안검색, 개찰구 통과"
      ),
      blocks: [
        {
          type: "steps",
          items: [
            t4(
              "Check the exact station name. Big cities have several: Beijing South, Beijing West, Beijing (main) and Beijing Chaoyang are different stations far apart. Shanghai and Shanghai Hongqiao are also different.",
              "确认准确的站名。大城市有多个车站：北京南站、北京西站、北京站和北京朝阳站是相距很远的不同车站。上海站和上海虹桥站也不是同一个。",
              "正確な駅名を必ず確認：大都市には複数の駅があります（北京南・北京西・北京・北京朝陽はすべて別の離れた駅。上海駅と上海虹橋駅も別）。",
              "정확한 역 이름을 확인하세요: 대도시에는 역이 여러 개입니다(베이징남역·베이징서역·베이징역·베이징차오양역은 서로 멀리 떨어진 별개 역, 상하이역과 상하이홍차오역도 다름)."
            ),
            t4(
              "Arrive 40–45 minutes before departure. Big stations are huge and queues for ID check and security can be long.",
              "发车前 40–45 分钟到站。大车站非常大，验证和安检排队可能很长。",
              "発車40〜45分前に到着：中国の高速鉄道駅は空港並みに巨大で、本人確認と荷物検査に行列ができることがあります。",
              "출발 40~45분 전 도착: 대형 고속철도역은 공항만큼 넓어 신분 확인과 보안검색 줄이 길 수 있습니다."
            ),
            t4(
              "At the entrance, show your passport for the ID check (foreigners use the manual lane), then pass airport-style security for you and your bags.",
              "在进站口出示护照验证（外国人走人工通道），然后像机场一样对人和行李进行安检。",
              "駅入口でパスポートを提示（外国人は有人レーン）し、空港同様のX線荷物検査とボディチェックを通過します。",
              "역 입구에서 여권 신분 확인(외국인은 유인 통로)을 거친 뒤 공항식 X-ray 수하물·신체 보안검색을 통과합니다."
            ),
            t4(
              "Find your train number on the departure boards to see your gate number (检票口).",
              "在发车屏幕上找到你的车次，查看检票口编号。",
              "待合室の電光掲示板で自分の列車番号を探し、改札番号（検票口）を確認します。",
              "대합실 전광판에서 열차 번호를 찾아 탑승 개찰구 번호(检票口)를 확인하세요."
            ),
            t4(
              "Gates open about 15 minutes before departure and close 5 minutes before. After that you cannot board.",
              "检票口约在发车前 15 分钟开放，发车前 5 分钟关闭。之后无法上车。",
              "改札は発車約15分前に開始し、発車5分前に完全締切。締切後は一切乗車できません。",
              "개찰구는 출발 약 15분 전에 열리고 5분 전에 마감됩니다. 마감 후에는 절대 탑승할 수 없습니다."
            ),
            t4(
              "At the gate, use the passport e-gate if it accepts your passport; otherwise go to the staffed manual lane (人工通道) and hand over your passport.",
              "在检票口，如果护照自助闸机能识别你的护照就直接刷；否则去有工作人员的人工通道递交护照。",
              "改札ではパスポート対応の自動改札にかざすか、反応しない場合は係員のいる「人工通道（有人レーン）」でパスポートを渡します。",
              "개찰구에서 여권 인식 자동개찰구를 이용하거나, 인식이 안 되면 직원이 있는 '인공통도(人工通道·유인 통로)'에 여권을 건네세요."
            ),
            t4(
              "On the platform, stand at the marker showing your carriage number (车厢). Your seat number is in your booking.",
              "在站台上，站在标有你车厢号的位置。座位号在你的订单里。",
              "ホームでは床の色分け表示に従って自分の号車（車廂）の位置に並びます。座席番号は予約画面で確認できます。",
              "승강장 바닥의 호차 번호(车厢) 표시에 맞춰 줄을 서세요. 좌석 번호는 예약 내역에서 확인할 수 있습니다."
            ),
          ],
        },
        t4b(
          "p",
          "Lost? Show this card to any station staff member (replace G123 with your train number):",
          "迷路了？把这张卡片给任何车站工作人员看（把 G123 换成你的车次）：",
          "駅で迷ったら、下のカードを駅員に見せてください（G123を自分の列車番号に読み替え）：",
          "역에서 길을 잃었다면 아래 카드를 직원에게 보여주세요 (G123을 본인 열차 번호로 확인):"
        ),
        {
          type: "show",
          zh: "工作人员您好！我持外国护照已买好电子客票，请问我的车次【G123】在几号检票口？人工通道在哪里？",
          meaning: t4(
            "Hello! I have a foreign passport and have already bought an e-ticket. Which gate is my train [G123] at? Where is the manual lane?",
            "工作人员您好！我持外国护照已买好电子客票，请问我的车次【G123】在几号检票口？人工通道在哪里？",
            "すみません！外国パスポートで電子チケットを購入済みです。列車【G123】は何番改札ですか？有人レーンはどこですか？",
            "안녕하세요! 외국 여권으로 전자 승차권을 예매했습니다. 열차 [G123]은 몇 번 개찰구인가요? 유인 통로는 어디인가요?"
          ),
        },
      ],
    },
    {
      id: "seat-classes",
      heading: t4(
        "Seat classes explained: Second vs First vs Business",
        "席别详解：二等座、一等座、商务座",
        "座席クラス徹底比較：二等席・一等席・商務席",
        "좌석 등급 완벽 비교: 2등석 vs 1등석 vs 비즈니스석"
      ),
      blocks: [
        t4b(
          "p",
          "The biggest confusion: Chinese trains have Second Class, First Class, Premium First Class and Business Class. They do not mean the same as on airlines.",
          "最大的困惑：中国高铁有二等座、一等座、优选一等座和商务座。它们和飞机舱位的含义不一样。",
          "初めての方が最も混乱するポイント：中国新幹線には「二等席・一等席・優選一等席・商務席」があり、飛行機のクラス序列とは逆転しています。",
          "가장 헷갈리는 부분: 중국 고속철도에는 2등석·1등석·프리미엄 1등석·비즈니스석이 있으며, 항공사 좌석 등급과 순서가 다릅니다."
        ),
        {
          type: "table",
          head: [
            t4("Class", "席别", "クラス", "좌석 등급"),
            t4("Seat layout", "座位排布", "座席配列", "좌석 배열"),
            t4("Price (Second Class = 1.0)", "价格系数（二等座 = 1.0）", "料金目安（二等席＝1.0）", "요금 배수 (2등석 = 1.0)"),
            t4("Real experience & advice", "真实体验与选购建议", "乗り心地と選び方", "실제 탑승감 및 추천"),
          ],
          rows: [
            [
              t4("Second Class (二等座)", "二等座（Second Class）", "二等席（Second Class）", "2등석 (二等座 / Second Class)"),
              t4("3 + 2 (A/B/C + aisle + D/F)", "3 + 2（A/B/C + 过道 + D/F）", "3＋2（A/B/C＋通路＋D/F）", "3 + 2 (A/B/C + 통로 + D/F)"),
              t4("1.0× (e.g. Beijing–Shanghai, 4.5 h: about ¥553–662)", "1.0×（如京沪 4.5 小时约 553–662 元）", "1.0倍（例：北京〜上海4.5時間で約553〜662元）", "1.0배 (예: 베이징–상하이 4.5시간 약 553~662위안)"),
              t4(
                "Best value! Twice the legroom of a budget-airline economy seat. 220 V power sockets and USB ports under or between seats; free 100 °C hot-water machine and large luggage racks at the carriage ends. For trips under 3 hours, just buy Second Class.",
                "性价比之王！腿部空间是欧美廉航经济舱的两倍。座位下方或两座之间有 220 V 电源插座和 USB 口；车厢连接处有免费 100 °C 开水机和大件行李架。3 小时以内的短途直接买二等座。",
                "コスパ最強！日本の新幹線の普通車並みに足元が広く、220V電源・USBポート完備。デッキに無料給湯器と大型荷物棚あり。3時間以内の移動なら二等席で十分快適です。",
                "가성비 최고! 저가항공 이코노미의 두 배 수준인 넉넉한 레그룸과 220V 콘센트·USB 포트 완비. 객차 끝에 무료 온수기와 대형 수하물 선반이 있습니다. 3시간 이내 구간은 2등석으로 충분합니다."
              ),
            ],
            [
              t4("First Class (一等座)", "一等座（First Class）", "一等席（First Class）", "1등석 (一等座 / First Class)"),
              t4("2 + 2 (A/C + aisle + D/F)", "2 + 2（A/C + 过道 + D/F）", "2＋2（A/C＋通路＋D/F）", "2 + 2 (A/C + 통로 + D/F)"),
              t4("About 1.6×", "约 1.6×", "約1.6倍", "약 1.6배"),
              t4(
                "Wider, softer seats with footrest and small pillow; the carriage is much quieter with fewer running kids. Good for 3–6 hour trips: about US$20+ more for double the comfort.",
                "座椅更宽更软，带脚踏板和小靠枕；车厢人少，安静得多，少有孩子跑动喧哗。适合 3–6 小时中长途：多花二十几美元，舒适度翻倍。",
                "日本のグリーン車相当。フットレスト・ヘッドレスト付きで車内がとても静か。3〜6時間の中長距離ならプラス数千円で快適度が倍増します。",
                "넓고 푹신한 좌석에 발받침과 머리 쿠션이 있고 객차가 훨씬 조용합니다. 3~6시간 중장거리라면 약 20달러 이상만 더해 쾌적함을 두 배로 높일 수 있습니다."
              ),
            ],
            [
              t4("Business Class (商务座)", "商务座（Business Class）", "商務席（Business Class）", "비즈니스석 (商务座 / Business Class)"),
              t4("1 + 1 or 1 + 2 private herringbone pods", "1 + 1 或 1 + 2 独立鱼骨式座舱", "1＋1 または 1＋2 の半個室シェル", "1 + 1 또는 1 + 2 독립형 풀플랫 좌석"),
              t4("About 3.2–3.5×", "约 3.2–3.5×", "約3.2〜3.5倍", "약 3.2~3.5배"),
              t4(
                "This is the HIGHEST class (two levels above First Class, like airline First Class). VIP lounge with no queuing, seats recline 180° into a bed, free freshly cooked hot meal, unlimited drinks and snack box, eye mask and slippers.",
                "这是最高等级（比一等座高两级，相当于飞机头等舱）。专属 VIP 休息室免排队，座椅 180° 放平成床，免费现做热餐、无限畅饮饮料和零食礼盒、眼罩和拖鞋。",
                "一等席より2段階上の最高グレード（グランクラス／飛行機ファーストクラス相当）。専用VIPラウンジ＆優先改札、180度フルフラット座席、温かい無料食事・ドリンク・スリッパ付き。",
                "1등석보다 두 단계 위인 최고 등급(비행기 퍼스트클래스급). 전용 VIP 라운지·우선 탑승, 180도 풀플랫 침대 좌석, 무료 따뜻한 식사·음료·스낵 박스·슬리퍼가 제공됩니다."
              ),
            ],
            [
              t4("No Seat (无座 / Standing)", "无座（No Seat / 站票）", "無座（立ち席）", "무좌 (无座 / 입석)"),
              t4("No fixed seat", "无固定座位", "指定席なし", "지정 좌석 없음"),
              t4("Same as Second Class", "与二等座原价相同", "二等席と同額", "2등석과 동일 가격"),
              t4(
                "Warning: when seats sell out, popular trains release No Seat tickets at exactly the Second Class price, but you stand the whole way with your bags (or buy a coffee in the dining car to sit). Never buy No Seat by mistake for a long trip!",
                "警告：座位卖光后，热门车次会放出无座票，价格与二等座一分不差，但你要拎着行李站一路（或去餐车买杯咖啡蹭座）。长途千万别误买无座！",
                "要注意：満席時に発売される立ち席切符で、料金は二等席と全く同じなのにデッキで立ちっぱなしになります（食堂車でドリンクを買って座る手はあり）。長距離で誤購入しないよう確認を！",
                "주의: 좌석 매진 시 풀리는 입석 표로, 2등석과 가격이 1원도 다르지 않지만 짐을 들고 내내 서 있어야 합니다(식당칸에서 음료를 사서 앉는 방법 외엔 자리 없음). 장거리에서 실수로 구매하지 마세요!"
              ),
            ],
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: t4(
            "Premium First Class (优选一等座) on some trains is a First Class seat with extra service, priced between First and Business Class.",
            "部分车次的优选一等座是带额外服务的一等座，价格介于一等座和商务座之间。",
            "一部列車にある「優選一等席（Premium First Class）」は一等席と商務席の中間グレードで、よりゆったりした座席と追加サービスが付きます。",
            "일부 열차의 '프리미엄 1등석(优选一等座)'은 1등석과 비즈니스석 중간 등급으로, 한층 여유로운 좌석과 추가 서비스가 제공됩니다."
          ),
        },
      ],
    },
    {
      id: "luggage-sf-express",
      heading: t4(
        "Luggage Reality (28-Inch Suitcases) & the SF Express Forwarding Hack",
        "高铁行李真相（28 寸大箱子）与顺丰寄行李神技",
        "大型スーツケース（28インチ）持込のリアル＆順豊エクスプレス配送の裏ワザ",
        "고속철 수하물 현실(28인치 캐리어) & 순풍택배(SF Express) 짐 배송 꿀팁"
      ),
      blocks: [
        t4b(
          "p",
          "Official China Railway rules state 20 kg per adult and 130 cm total linear dimensions (length + width + height) on bullet trains—which on paper sounds smaller than a standard 28-inch checked suitcase. Here is what actually happens on the ground:",
          "中国铁路官方规定动车组每名成人免费携带 20 kg、长宽高之和不超过 130 cm——光看字面比标准 28 寸托运箱还小。但现场真实情况完全不同：",
          "中国鉄道の公式規定では「大人1人20kgまで・3辺合計130cm以内」とされており、標準的な28インチ大型スーツケースより小さく見えます。しかし実際の現場は次の通りです：",
          "중국 철도 공식 규정은 성인 1인당 20kg·가로+세로+높이 합 130cm 이하로, 28인치 대형 캐리어보다 작아 보입니다. 하지만 실제 현장 상황은 완전히 다릅니다:"
        ),
        {
          type: "list",
          items: [
            t4(
              "Official rule vs. reality: station security and gate staff almost NEVER weigh or measure standard rolling luggage like airlines do. Regular 26–28 inch suitcases board high-speed trains every single day without issue.",
              "纸面规定 vs 现实：火车站安检和检票员几乎从不象航空公司那样称重或卡尺寸，普通 26–28 寸大行李箱每天都顺利正常上高铁。",
              "規定と現実：駅で航空会社のように重さやサイズを計測されることはまずありません。一般的な26〜28インチのスーツケースは毎日問題なく持ち込まれています。",
              "규정 vs 현실: 기차역 보안검색이나 개찰구에서 항공사처럼 캐리어 무게나 크기를 재는 일은 거의 없습니다. 일반 26~28인치 캐리어도 매일 문제없이 탑승합니다."
            ),
            t4(
              "Where big bags go (board early!): large suitcases go in the dedicated Large Luggage Racks at the front and back ends of each carriage. Those racks fill up fast on popular routes, so line up when the gate opens (~15 min before departure). Carry-ons (20–22 in) fit in the overhead rack, and a slim case can also tuck behind the very last row of seats or between back-to-back seats. Never hoist a heavy 28-inch bag overhead.",
              "大箱子放哪儿（早点排队上车！）：大行李箱放在每节车厢首尾的大件行李架。热门车次很快摆满，建议检票口一开放（发车前约 15 分钟）就尽快登车占位置；20–22 寸登机箱放头顶行李架，较薄的箱子也可放在每节车厢最后一排座椅背后或背靠背座椅夹缝中。切勿把沉重的 28 寸箱举到头顶架上。",
              "大型荷物の置き場（早めの乗車が鍵！）：大きなスーツケースは各車両前後にある大型荷物置き場へ。人気便はすぐ埋まるため改札開始（発車15分前）と同時に並ぶのがコツ。機内持込サイズ（20〜22インチ）は頭上の棚へ、薄型なら最後列シート裏にも収まります。重い28インチを頭上棚に載せるのは危険なのでNG。",
              "큰 캐리어 보관 위치(일찍 탑승 필수!): 대형 캐리어는 각 객차 양끝 대형 수하물 선반에 둡니다. 인기 열차는 금방 차므로 개찰구 오픈(출발 15분 전)과 동시에 줄 서서 먼저 타는 것이 좋습니다. 20~22인치 기내용은 머리 위 선반에, 얇은 캐리어는 객차 맨 뒷좌석 뒤 공간에도 들어갑니다. 무거운 28인치를 머리 위 선반에 올리지 마세요."
            ),
            t4(
              "Bring smooth 4-wheel spinners: Chinese high-speed rail stations are airport-sized hubs with long walks between security, waiting halls, and platforms—sturdy spinner wheels save your arms.",
              "务必选顺滑万向轮箱：中国高铁站规模堪比机场，安检、候车厅到站台步行距离长，顺滑的四轮万向箱会省力太多。",
              "静音4輪キャスターが快適：中国の高速鉄道駅は空港規模で、保安検査からホームまでかなり歩きます。滑らかな4輪スーツケースが断然ラクです。",
              "부드러운 4바퀴 캐리어 추천: 중국 고속철도역은 공항 규모로 보안검색대·대합실·승강장 이동 거리가 꽤 길어 튼튼한 4바퀴 스피너 캐리어가 훨씬 편합니다."
            ),
            t4(
              "SF Express (顺丰速运) Luggage Forwarding Hack: tired of hauling a 28-inch suitcase through stations and subways? Ship it ahead to your next hotel via SF Express (China's gold-standard courier) for roughly ¥40–¥80 ($6–$11) with 1–2 day door-to-door delivery. Drop off at SF Express counters inside major train stations/airports, or simply ask your hotel front desk to summon an SF courier to pick it up from the lobby—and notify your next hotel to hold it at reception.",
              "顺丰速运（SF Express）寄行李神技：不想拖着 28 寸大箱挤地铁赶高铁？直接用顺丰把大箱子提前寄到下一站酒店，跨城约 ¥40–¥80、1–2 天直达前台。各大高铁站和机场内都有顺丰寄件柜台，或者直接请当前酒店前台帮忙叫顺丰上门取件，再提前告知下一家酒店前台代收即可，轻装坐高铁爽到飞起！",
              "手ぶら移動の裏ワザ「順豊エクスプレス（SF Express）」：28インチの重い箱を引いて移動したくないなら、中国最高品質の宅配便「順豊エクスプレス」で次のホテルへ配送しましょう。都市間でも約40〜80元（1〜2日到着）。主要駅・空港内のカウンター、または今泊まっているホテルのフロントに集荷を頼み、次のホテルに受取連絡をしておけば身軽に観光できます！",
              "순풍택배(SF Express) 짐 배송 꿀팁: 28인치 캐리어를 끌고 지하철·기차역을 누비기 힘들다면 중국 최고급 택배 '순풍택배'로 다음 호텔로 미리 보내세요. 도시 간 배송비 약 40~80위안, 1~2일이면 도착합니다. 주요 역·공항 내 순풍 카운터나 현재 호텔 프런트에 픽업을 부탁하고 다음 호텔에 대리 수령만 알려두면 가볍게 여행할 수 있습니다!"
            ),
          ],
        },
        {
          type: "show",
          zh: "你好！请问可以帮我叫顺丰速运（SF Express）把这件行李箱寄到我下一个城市的酒店吗？这是收件酒店的中文地址和电话，谢谢！",
          pinyin: "Nǐ hǎo! Qǐng wèn kě yǐ bāng wǒ jiào Shùn fēng sù yùn bǎ zhè jiàn xíng lǐ xiāng jì dào wǒ xià yī gè chéng shì de jiǔ diàn ma? Zhè shì shōu jiàn jiǔ diàn de zhōng wén dì zhǐ hé diàn huà, xiè xie!",
          meaning: t4(
            "Hello! Could you help me arrange SF Express to ship this suitcase to my hotel in the next city? Here is the destination hotel's Chinese address and phone number. Thank you!",
            "请酒店前台帮忙叫顺丰寄行李到下一家酒店的沟通卡（点击可全屏展示）",
            "すみません、順豊エクスプレス（SF Express）を呼んでこのスーツケースを次の都市のホテルへ送るのを手伝っていただけますか？送り先ホテルの中国語住所と電話番号はこちらです。（タップで全画面表示）",
            "안녕하세요! 순풍택배(SF Express)를 불러 이 캐리어를 다음 도시 호텔로 보내는 걸 도와주실 수 있나요? 받는 호텔 중국어 주소와 전화번호입니다. 감사합니다! (탭하여 전체화면 표시)"
          ),
        },
        { type: "ad" },
      ],
    },
    {
      id: "refunds-changes",
      heading: t4(
        "Changes and refund fees",
        "改签与退票手续费",
        "乗車変更と払い戻し手数料",
        "열차 변경 및 환불 수수료"
      ),
      blocks: [
        t4b(
          "p",
          "Free change: each ticket can be changed once for free, before departure or later on the same day (as long as a later train that day still has seats). You pay or get back the fare difference; changes after departure may carry a fee under current railway rules.",
          "免费改签：每张票可在开车前或开车后当日内免费改签 1 次（只要当天后面的车次还有余票）。差价多退少补；开车后改签可能按当期铁路规程收取手续费。",
          "無料変更：乗車券は1枚につき1回、発車前または発車後の当日便（空席がある場合）へ変更できます。運賃差額は精算され、発車後の変更は現行規定により手数料がかかる場合があります。",
          "무료 변경: 티켓당 1회 출발 전 또는 출발 후 당일 후속 열차(잔여석 있는 경우)로 변경할 수 있습니다. 운임 차액은 정산되며, 출발 후 변경 시 규정에 따라 수수료가 부과될 수 있습니다."
        ),
        {
          type: "table",
          head: [
            t4("When you refund", "退票时间", "払い戻しタイミング", "취소 시점"),
            t4("Refund fee", "退票手续费", "払戻手数料", "환불 수수료"),
          ],
          rows: [
            [
              t4("8 days (192 hours) or more before departure", "距发车 ≥ 8 天（192 小时）", "発車の8日（192時間）以上前", "출발 8일(192시간) 이상 전"),
              t4("Free (0%)", "免费（0%）", "無料（0%）", "무료 (0%)"),
            ],
            [t4("48 hours to 8 days before", "距发车 48 小时至 8 天", "発車の48時間〜8日前", "출발 48시간 ~ 8일 전"), "5%"],
            [t4("24 to 48 hours before", "距发车 24 至 48 小时", "発車の24〜48時間前", "출발 24시간 ~ 48시간 전"), "10%"],
            [t4("Less than 24 hours before", "距发车不足 24 小时", "発車24時間未満", "출발 24시간 미만"), "20%"],
            [
              t4("After the train has left", "列车发车后", "列車の発車後", "열차 출발 후"),
              t4(
                "No refund; you can only change to a later train the same day",
                "不可退票；只能改签当日后续列车",
                "払い戻し不可（当日の後続便への変更のみ可）",
                "환불 불가 (당일 후속 열차로 변경만 가능)"
              ),
            ],
          ],
        },
      ],
    },
    {
      id: "children",
      heading: t4("Traveling with children", "带孩子坐高铁", "子連れ乗車・子供料金ルール", "어린이 동반 탑승 및 요금 규정"),
      blocks: [
        t4b(
          "p",
          "China Railway now prices children by their real age (real-name system), not only by height.",
          "中国铁路现在按孩子的实际年龄（实名制）定票价，而不再单纯按身高。",
          "現在、中国鉄道の子供料金は身長ではなく実年齢（パスポート実名制）で判定されます。",
          "현재 중국 철도의 어린이 요금은 키가 아닌 실제 나이(여권 실명제) 기준으로 적용됩니다."
        ),
        {
          type: "table",
          head: [t4("Age", "年龄", "年齢", "연령"), t4("Ticket", "车票", "乗車券ルール", "승차권 규정")],
          rows: [
            [
              t4("Under 6", "未满 6 周岁", "6歳未満", "만 6세 미만"),
              t4(
                "Free when riding with an adult (1 free child per adult). After buying the adult ticket you MUST add the free child declaration (添加免费乘车儿童申报) in the 12306 order and link the child's passport number, or the gate will not let the child in.",
                "随成人乘车免票（每名成人限带 1 名免费儿童）。买完大人票后必须在 12306 订单里点击“添加免费乘车儿童申报”并绑定孩子护照号，否则孩子进不了闸机。",
                "大人1名につき幼児1名まで無料（座席なし）。大人券の購入後、必ず12306の予約画面で「無料乗車児童申告（添加免费乘车儿童申报）」から子供のパスポート番号を紐付けてください。未登録だと改札を通れません。",
                "성인 1명당 어린이 1명 무료(좌석 미제공). 성인 표 예매 후 반드시 12306 주문 내역에서 '무료 탑승 어린이 신고(添加免费乘车儿童申报)'를 눌러 아이 여권 번호를 연동해야 개찰구를 통과할 수 있습니다."
              ),
            ],
            [
              t4("6 to under 14", "6 周岁至未满 14 周岁", "6歳以上〜14歳未満", "만 6세 이상 ~ 만 14세 미만"),
              t4("Child ticket (about half price, with own seat)", "儿童优惠票（约半价，有独立座位）", "子供割引券（約半額・座席あり）", "어린이 할인권 (약 반값, 독립 좌석 제공)"),
            ],
            [
              t4("14 and over", "满 14 周岁", "14歳以上", "만 14세 이상"),
              t4("Full-price adult ticket", "全价成人票", "大人通常料金", "성인 정상 요금"),
            ],
          ],
        },
      ],
    },
    {
      id: "popular-routes",
      heading: t4("Popular routes: times and prices", "热门线路：时间与票价", "人気ルートの所要時間と料金目安", "인기 노선 소요 시간 및 요금"),
      blocks: [
        { type: "widget", widget: "trainSearch" },
        {
          type: "table",
          head: [
            t4("Route", "线路", "区間", "노선"),
            t4("Fastest time", "最快用时", "最短所要時間", "최단 소요 시간"),
            t4("Second Class (approx.)", "二等座（约）", "二等席（目安）", "2등석 (약)"),
          ],
          rows: [
            [t4("Beijing – Shanghai", "北京 – 上海", "北京 〜 上海", "베이징 – 상하이"), t4("about 4.5 h", "约 4.5 小时", "約4.5時間", "약 4.5시간"), "¥553–662"],
            [t4("Beijing – Xi'an", "北京 – 西安", "北京 〜 西安", "베이징 – 시안"), t4("about 4.5 h", "约 4.5 小时", "約4.5時間", "약 4.5시간"), "¥515"],
            [t4("Shanghai – Hangzhou", "上海 – 杭州", "上海 〜 杭州", "상하이 – 항저우"), t4("about 45–60 min", "约 45–60 分钟", "約45〜60分", "약 45~60분"), "¥73"],
            [t4("Shanghai – Suzhou", "上海 – 苏州", "上海 〜 蘇州", "상하이 – 쑤저우"), t4("about 25–30 min", "约 25–30 分钟", "約25〜30分", "약 25~30분"), "¥40"],
            [t4("Guangzhou – Shenzhen", "广州 – 深圳", "広州 〜 深圳", "광저우 – 선전"), t4("about 30 min", "约 30 分钟", "約30分", "약 30분"), "¥75"],
            [t4("Shenzhen Futian – Hong Kong West Kowloon", "深圳福田 – 香港西九龙", "深圳福田 〜 香港西九龍", "선전 푸톈 – 홍콩 서구룡"), t4("about 14 min", "约 14 分钟", "約14分", "약 14분"), "¥70"],
            [t4("Chengdu – Chongqing", "成都 – 重庆", "成都 〜 重慶", "청두 – 충칭"), t4("about 1 h", "约 1 小时", "約1時間", "약 1시간"), "¥96–154"],
            [t4("Xi'an – Chengdu", "西安 – 成都", "西安 〜 成都", "시안 – 청두"), t4("about 3–3.5 h", "约 3–3.5 小时", "約3〜3.5時間", "약 3~3.5시간"), "¥263"],
            [t4("Kunming – Dali", "昆明 – 大理", "昆明 〜 大理", "쿤밍 – 다리"), t4("about 2 h", "约 2 小时", "約2時間", "약 2시간"), "¥145"],
            [t4("Kunming – Lijiang", "昆明 – 丽江", "昆明 〜 麗江", "쿤밍 – 리장"), t4("about 3.5 h", "约 3.5 小时", "約3.5時間", "약 3.5시간"), "¥200"],
            [t4("Guilin – Yangshuo", "桂林 – 阳朔", "桂林 〜 陽朔", "구이린 – 양숴"), t4("about 25 min", "约 25 分钟", "約25分", "약 25분"), "¥25"],
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: t4(
            "Prices are approximate and vary by train and season. Check the live price when booking.",
            "票价为近似值，因车次和季节而异。订票时请以实时价格为准。",
            "料金は目安であり、列車や時期によって変動します。予約時のリアルタイム価格をご確認ください。",
            "요금은 대략적인 기준이며 열차와 시즌에 따라 변동됩니다. 예매 시 실시간 요금을 확인하세요."
          ),
        },
      ],
    },
    {
      id: "holidays",
      heading: t4("Holiday sell-outs", "节假日一票难求", "大型連休の満席注意", "명절 연휴 매진 주의"),
      blocks: [
        {
          type: "callout",
          tone: "warn",
          title: t4("Avoid Chinese public holidays", "避开中国法定节假日", "中国の大型連休は要注意", "중국 법정 공휴일 피하기"),
          text: t4(
            "During Spring Festival (Chinese New Year), the May Day holiday (May 1–5) and National Day Golden Week (October 1–7), hundreds of millions travel and trains sell out within minutes of release. Book exactly 15 days ahead, or travel on other dates.",
            "春节、五一假期（5 月 1–5 日）和国庆黄金周（10 月 1–7 日）期间，数亿人出行，车票放票几分钟内就会售罄。务必在提前 15 天放票时立刻抢票，或改在其他日期出行。",
            "春節（旧正月）、労働節（5月1〜5日）、国慶節（10月1〜7日）は数億人が大移動するため、発売開始から数分で満席になります。15日前の発売瞬間に確保するか、日程をずらすのが賢明です。",
            "춘절(설날), 노동절(5월 1~5일), 국경절 황금연휴(10월 1~7일)에는 수억 명이 이동해 예매 오픈 몇 분 만에 전석 매진됩니다. 15일 전 오픈 정각에 예매하거나 다른 날짜로 일정을 조정하세요."
          ),
        },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "Is Business Class better than First Class on Chinese trains?",
        "中国高铁商务座比一等座好吗？",
        "中国新幹線では「商務席」の方が「一等席」より上ですか？",
        "중국 고속철도 비즈니스석이 1등석보다 좋은가요?"
      ),
      a: t4(
        "Yes. Business Class is the highest class, two levels above First Class, with lie-flat seats, a VIP lounge and free meals. It costs about 3.2–3.5 times the Second Class fare.",
        "是的。商务座是最高等级，比一等座高两级，有可放平的座椅、VIP 休息室和免费餐食。价格约为二等座的 3.2–3.5 倍。",
        "はい。商務席が一等席より2段階上の最高クラスで、フルフラット座席・VIPラウンジ・無料食事付きです。料金は二等席の約3.2〜3.5倍です。",
        "네. 비즈니스석이 1등석보다 두 단계 위인 최고 등급으로, 풀플랫 좌석·VIP 라운지·무료 식사가 제공됩니다. 가격은 2등석의 약 3.2~3.5배입니다."
      ),
    },
    {
      q: t4(
        "Can foreigners book China trains online?",
        "外国人能在网上订中国火车票吗？",
        "外国人でもオンラインで中国新幹線の切符を買えますか？",
        "외국인도 온라인으로 중국 기차표를 예매할 수 있나요?"
      ),
      a: t4(
        "Yes. Use the Railway 12306 English app or Trip.com with your passport. Enter your name exactly as in your passport. Tickets open 15 days ahead.",
        "能。用护照在铁路 12306 英文版 App 或 Trip.com 订票。姓名需与护照完全一致。车票提前 15 天开售。",
        "はい。パスポートを使って中国新幹線12306（英語版アプリ）またはTrip.comで予約できます。氏名はパスポートと完全一致させ、乗車15日前の発売開始に合わせて手配しましょう。",
        "네. 여권으로 중국 철도 12306 영문 앱이나 트립닷컴에서 예매할 수 있습니다. 영문 이름은 여권과 정확히 일치시켜야 하며, 승차권은 출발 15일 전에 열립니다."
      ),
    },
    {
      q: t4(
        "Do I need to print a ticket?",
        "需要打印车票吗？",
        "紙の切符を発券・印刷する必要はありますか？",
        "종이 기차표를 출력하거나 발권해야 하나요?"
      ),
      a: t4(
        "No. Tickets are electronic and linked to your passport. Show your passport at the ID check and at the gate (manual lane or passport e-gate).",
        "不需要。车票是电子票，与护照绑定。在验证处和检票口出示护照即可（人工通道或护照自助闸机）。",
        "不要です。すべてパスポート連動の電子チケットなので、入口の本人確認と改札（自動改札または有人レーン）でパスポート原本を見せるだけで乗車できます。",
        "필요 없습니다. 여권과 연동되는 전자 티켓이므로 역 입구 신분 확인과 개찰구(유인 통로 또는 여권 자동개찰구)에서 여권 원본만 제시하면 됩니다."
      ),
    },
    {
      q: t4(
        "How early should I arrive at the station?",
        "应该提前多久到车站？",
        "発車の何分前までに駅へ着けばいいですか？",
        "기차 출발 얼마나 전에 역에 도착해야 하나요?"
      ),
      a: t4(
        "40–45 minutes before departure. Gates open about 15 minutes before and close 5 minutes before departure.",
        "发车前 40–45 分钟。检票口约在发车前 15 分钟开放，发车前 5 分钟关闭。",
        "発車の40〜45分前が安心です。改札は発車約15分前に開き、5分前に閉まります。",
        "출발 40~45분 전 도착을 권장합니다. 개찰구는 출발 약 15분 전에 열리고 5분 전에 닫힙니다."
      ),
    },
    {
      q: t4(
        "What does a refund cost?",
        "退票要多少手续费？",
        "払い戻し手数料はいくらかかりますか？",
        "기차표 환불 수수료는 얼마인가요?"
      ),
      a: t4(
        "Free 8+ days before departure, 5% from 48 hours to 8 days, 10% from 24 to 48 hours, 20% under 24 hours. No refund after departure, only a same-day change.",
        "距发车 8 天以上免费，48 小时至 8 天扣 5%，24 至 48 小时扣 10%，不足 24 小时扣 20%。发车后不可退票，只能改签当日车次。",
        "発車8日以上前は無料、48時間〜8日前は5%、24〜48時間前は10%、24時間未満は20%です。発車後は払戻不可で、当日後続便への変更のみ可能です。",
        "출발 8일 이상 전 무료, 48시간~8일 전 5%, 24~48시간 전 10%, 24시간 미만 20%입니다. 출발 후에는 환불이 불가하며 당일 후속 열차로 변경만 가능합니다."
      ),
    },
    {
      q: t4(
        "Can I bring a 28-inch suitcase on a China high-speed train, or can I ship luggage ahead?",
        "28 寸大行李箱能带上中国高铁吗？能提前寄行李吗？",
        "28インチの大型スーツケースは中国新幹線に持ち込めますか？事前配送もできますか？",
        "28인치 대형 캐리어를 중국 고속철도에 들고 탈 수 있나요? 미리 배송할 수도 있나요?"
      ),
      a: t4(
        "Yes—although the official limit is 20 kg / 130 cm, station staff almost never measure or weigh standard 26–28 inch suitcases. Board early to grab space in the car-end large luggage rack. If you want to travel hands-free, ship big bags to your next hotel via SF Express (顺丰速运) for about ¥40–¥80 (1–2 days transit) from train station counters or via your hotel front desk.",
        "可以。虽然官方纸面标准是 20 kg / 130 cm，但车站几乎不会称重或量尺寸，普通 26–28 寸行李箱都能顺利上车，早点登车放车厢两端大件行李架即可。想彻底轻装出行，可用顺丰速运（SF Express）直接从车站柜台或请酒店前台帮忙寄到下一站酒店，约 ¥40–¥80，1–2 天送达。",
        "はい、持ち込めます。公式規定は20kg・130cmですが、通常の26〜28インチスーツケースを計測されることはほぼありません。早めに並んで車両両端の大型荷物棚を確保しましょう。手ぶら移動なら順豊エクスプレス（SF Express）で駅カウンターやホテルフロントから次のホテルへ約40〜80元（1〜2日着）で送れます。",
        "네, 가능합니다. 공식 기준은 20kg·130cm이지만 일반 26~28인치 캐리어는 거의 측정하지 않습니다. 일찍 탑승해 객차 양끝 대형 수하물 선반을 선점하세요. 가볍게 이동하고 싶다면 순풍택배(SF Express)로 역 카운터나 호텔 프런트에서 다음 호텔로 약 40~80위안(1~2일 소요)에 보낼 수 있습니다."
      ),
    },
    {
      q: t4(
        "Do babies and toddlers need a train ticket?",
        "婴幼儿需要买火车票吗？",
        "赤ちゃんや幼児も新幹線の切符が必要ですか？",
        "영유아도 중국 기차표를 사야 하나요?"
      ),
      a: t4(
        "Children under 6 ride free with an adult, but you must add the free child declaration in your 12306 order with the child's passport number.",
        "未满 6 岁儿童随成人免票，但必须在 12306 订单中添加免费乘车儿童申报并填入孩子护照号。",
        "6歳未満は大人同伴で無料ですが、12306の予約画面から子供のパスポート番号で「無料乗車児童申告」を必ず登録してください。",
        "만 6세 미만은 성인 동반 시 무료지만, 12306 주문 내역에 아이 여권 번호로 '무료 탑승 어린이 신고'를 반드시 등록해야 합니다."
      ),
    },
  ],
  related: ["airports", "metro-didi-maps", "domestic-flights", "240-hour-transit", "when-to-go", "essential-apps"],
};

function t4b(type: "p", en: string, zh: string, ja: string, ko: string) {
  return { type, text: t4(en, zh, ja, ko) } as const;
}

export default guide;
