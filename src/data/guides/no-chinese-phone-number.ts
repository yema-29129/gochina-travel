import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "no-chinese-phone-number",
  category: "practical",
  icon: "apps",
  title: t4(
    "Surviving China Without a Chinese (+86) Phone Number (2026 Guide)",
    "没有中国 +86 手机号怎么玩转中国？（2026 实测生存指南）",
    "中国の電話番号（+86）なしでも大丈夫？SMS認証・配車・予約の対処法【2026最新】",
    "중국 전화번호(+86) 없이 중국 여행 생존 완벽 가이드 (2026)"
  ),
  seoTitle: t4(
    "Do You Need a Chinese Phone Number (+86) in China? Workarounds & SIM Warning (2026)",
    "2026 去中国旅游需要办 +86 手机号吗？无号避坑攻略与临时卡回收警告",
    "中国旅行に中国の電話番号は必要？+86なしで乗り切る方法と短期SIMの注意点【2026最新】",
    "중국 여행 시 중국 번호(+86) 꼭 필요할까? 대체 방법과 단기 유심 주의사항 (2026)"
  ),
  summary: t4(
    "Can you travel China without a +86 phone number? Yes—for 95% of your trip. Learn exact workarounds for vending machines, food delivery, free attractions, rural minibuses, plus the recycled-SIM trap.",
    "不办中国 +86 手机号能玩转中国吗？95% 的场景完全可以。一文解决自动售货机、美团/免费景点预约、非高铁地区小巴、酒店前台代劳，以及短期旅游卡被回收的风险警告。",
    "中国の電話番号（+86）がなくても中国旅行の95%は問題なし！Alipay・WeChat・DiDi・高鉄の登録法から、SMS認証・自販機・予約で困った時の対処法、短期SIMの番号再利用リスクまで解説。",
    "중국 +86 번호 없이도 여행의 95%는 가능합니다. 자판기·배달·무료 관광지 예약·지방 미니버스 대처법, 호텔 프런트 도움 요청법, 그리고 단기 유심 재활용 경고까지 정리했습니다."
  ),
  updated: "2026-12-15",
  readMin: 8,
  keyPoints: [
    t4(
      "You do NOT need a +86 number for the essentials: Alipay, WeChat Pay, Didi, Amap, Trip.com, and 12306 high-speed trains all register with your overseas phone number and passport.",
      "核心刚需全都不需要 +86 手机号：支付宝、微信支付、滴滴、高德地图、Trip.com 和 12306 高铁均支持直接用境外手机号 + 护照注册。",
      "旅行の必須アプリ（Alipay・WeChat Pay・DiDi・高徳地図・Trip.com・12306高速鉄道）はすべて海外の電話番号とパスポートで登録可能です。",
      "핵심 앱(알리페이·위챗페이·디디·가오더지도·Trip.com·12306 고속열차)은 모두 해외 전화번호와 여권만으로 가입 및 이용이 가능합니다."
    ),
    t4(
      "Where +86 still trips travelers up: smart vending machines & power-bank lockers (requiring Sesame Credit/WeChat Pay Score), Meituan/Dianping restaurant queues, some free attraction mini-programs (like Harbin Ice & Snow World), and rural intercity minibuses.",
      "真正会卡住老外的 4 个场景：需芝麻信用/微信支付分的智能售货机与充电宝柜、美团/大众点评取号、部分需 +86 验证码的景区小程序（如哈尔滨冰雪大世界）、以及非高铁地区的城际小巴。",
      "+86番号でつまずきやすい4場面：信用スコアが必要な自販機・モバイルバッテリー貸出、美団/大衆点評の順番待ち、一部無料観光地の予約、地方のミニバス。",
      "+86 번호가 발목을 잡는 4가지 상황: 신용점수가 필요한 스마트 자판기·보조배터리, 메이퇀/따종디엔핑 웨이팅, 일부 무료 관광지 예약, 고속철 미개통 지역 미니버스."
    ),
    t4(
      "For trips under 2–3 weeks, skipping a local SIM and using an international roaming eSIM + Ele.me (inside Alipay) + hotel front desk help is faster, cheaper, and keeps all your international apps working.",
      "2–3 周以内的短期旅行，直接用国际漫游 eSIM + 支付宝内饿了么外卖 + 酒店前台协助，比落地办本地卡更省时、更省钱，且所有海外常用 App 都能正常打开。",
      "2〜3週間以内の旅行なら、現地SIMを買わず国際ローミングeSIM＋Alipay内の餓了麼（Ele.me）＋ホテルフロントの協力で乗り切る方が速くて快適です。",
      "2~3주 이내 단기 여행이라면 현지 유심 대신 국제 로밍 eSIM + 알리페이 내 어러머(Ele.me) + 호텔 프런트 도움 조합이 훨씬 빠르고 편리합니다."
    ),
    t4(
      "CRITICAL WARNING if you do buy a short-term tourist +86 SIM: tourist numbers fail many automated SMS codes AND carriers recycle inactive numbers after you leave—ALWAYS unbind Alipay, WeChat, and bank/travel accounts before flying home.",
      "重磅警告：如果你买了短期旅游 +86 手机卡，它们不仅经常收不到验证码，而且离境停机后会被运营商二次回收放号——离境前务必解绑支付宝、微信、12306 等账号！",
      "重要警告：短期観光用+86 SIMはSMS認証の失敗が多く、帰国後に番号が再利用されます。出国前にAlipay・WeChatなどの紐付けを必ず解除してください。",
      "중요 경고: 단기 관광용 +86 유심은 SMS 인증 실패가 잦고 출국 후 번호가 재활용됩니다. 귀국 전 반드시 알리페이·위챗 등 계정 연동을 해제하세요."
    ),
  ],
  sections: [
    {
      id: "what-works-without-86",
      heading: t4(
        "What works seamlessly with your home phone number",
        "用你的境外手机号就能直接搞定的 95% 场景",
        "日本の電話番号のままで快適に使える95%のサービス",
        "해외 전화번호만으로 문제없이 해결되는 95%의 여행 상황"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Before spending 30 minutes at an airport telecom counter, know that China's major travel platforms have been thoroughly upgraded for international visitors. You can set up almost everything from home before you even board your flight:",
            "在决定要不要花半小时去机场营业厅排队办卡前，先明确一件事：中国最核心的出行与支付 App 已经全面支持境外手机号 + 护照注册，出发前在家就能全部配好：",
            "空港の通信カウンターで30分並ぶ前に知っておきたいのは、中国の主要旅行プラットフォームが訪中客向けに大幅アップデートされたこと。出発前に自宅でほぼすべての設定を完了できます。",
            "공항 통신사 카운터에서 30분씩 줄 서기 전에 알아두세요. 중국의 핵심 결제·교통 앱은 외국인 관광객을 위해 대폭 개선되어, 출국 전 집에서 거의 모든 준비를 마칠 수 있습니다."
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "Payments: Alipay and WeChat Pay both register with foreign mobile numbers, verify with your passport, and link Visa/Mastercard.",
              "支付：支付宝和微信支付均支持境外手机号注册 + 护照实名 + 绑定 Visa/Mastercard。",
              "決済：Alipay・WeChat Payともに海外の携帯番号で登録でき、パスポート本人確認＋Visa/Mastercard紐付けに対応しています。",
              "결제: 알리페이와 위챗페이 모두 해외 휴대폰 번호 가입, 여권 실명 인증, Visa/Mastercard 연동을 지원합니다."
            ),
            t4(
              "Transport: Didi (built into Alipay & WeChat), metro QR codes, 12306 Railway app, and Trip.com trains/flights all accept foreign numbers.",
              "交通：支付宝/微信内的滴滴出行、各城地铁乘车码、12306 铁路官方 App 和 Trip.com 订票都不需要 +86 号码。",
              "交通：DiDi（Alipay・WeChat内蔵）、各都市の地下鉄QRコード、中国鉄路12306アプリ、Trip.comの列車・航空券予約も海外番号でOK。",
              "교통: 디디(알리페이·위챗 내 미니프로그램), 각 도시 지하철 QR코드, 12306 철도 앱, Trip.com 기차·항공 예매 모두 해외 번호로 가능합니다."
            ),
            t4(
              "Maps & Hotels: Amap (Gaode Maps) English mode, Apple Maps, Trip.com, and Booking.com work without a Chinese SIM.",
              "地图与住宿：高德地图英文版、苹果地图、Trip.com、Booking.com 均无需中国手机号。",
              "地図・ホテル：高徳地図（Amap）英語モード、Appleマップ、Trip.com、Booking.comは中国SIM不要で使えます。",
              "지도 및 숙소: 가오더지도(Amap) 영문 모드, 애플지도, Trip.com, Booking.com 모두 중국 유심 없이 작동합니다."
            ),
            t4(
              "Food delivery: Ele.me (饿了么) mini-program inside Alipay accepts foreign phone numbers in most Tier-1 and Tier-2 cities (your hotel front desk number can be entered if a rider needs to call).",
              "外卖：支付宝里的“饿了么”小程序在绝大多数一二线城市支持境外号下单（备注留酒店前台座机号即可配合机器人送餐）。",
              "フードデリバリー：Alipay内の「餓了麼（Ele.me）」ミニプログラムは主要都市で海外番号のまま注文可能（配達員からの連絡用にホテルフロント番号を備考に記入すればロボット配達にも対応）。",
              "배달 음식: 알리페이 내 어러머(Ele.me) 미니프로그램은 주요 1·2선 도시에서 해외 번호 주문을 지원합니다(배달원 연락이 필요할 경우를 대비해 메모에 호텔 프런트 번호를 남기면 로봇 배달까지 매끄럽게 연결됩니다)."
            ),
          ],
        },
      ],
    },
    {
      id: "exact-pain-points",
      heading: t4(
        "The 4 real pain points without a +86 number (and exact workarounds)",
        "没有 +86 手机号真正会踩的 4 个坑（及实操解法）",
        "+86番号なしで本当に困る4つの場面（と具体的な回避策）",
        "+86 번호가 없을 때 실제로 부딪히는 4가지 난관 (및 해결법)"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Travelers on Reddit consistently report hitting the same four friction points when traveling without a Chinese SIM. None of them will ruin your trip if you know the workaround in advance:",
            "结合大量外籍游客的真实吐槽，没有 +86 号码最常卡壳的就是以下 4 个具体场景。提前知道替代方案，完全不会影响行程：",
            "現地SIMなしで旅した旅行者が共通して直面するのは、実は次の4つの場面だけ。事前に回避策を知っておけば旅の支障にはなりません。",
            "중국 유심 없이 여행한 외국인 여행자들이 공통적으로 겪는 불편은 딱 아래 4가지입니다. 대처법만 미리 알아두면 여행에 전혀 지장이 없습니다."
          ),
        },
        {
          type: "steps",
          items: [
            t4(
              "1. Smart vending machines, self-service lockers & shared power banks: Many modern grab-and-go fridges and rental power-bank stations (Meituan/Monster) require Sesame Credit (芝麻信用) or WeChat Pay Score (微信支付分), which are generally restricted to Mainland ID holders or +86 verified accounts. Workaround: Buy drinks and snacks at 7-Eleven, FamilyMart, Lawson, or local corner stores (Alipay/WeChat Pay works 100%), and carry your own CCC-certified power bank.",
              "1. 智能自提售货柜、寄存柜与共享充电宝：很多扫码开门的冰柜和充电宝机柜依赖“芝麻信用”或“微信支付分”，外籍账号往往无法免押开启。解法：直接去 7-11、全家、罗森或街边便利店扫码付款，并随身自带符合 CCC 认证的充电宝。",
              "1. スマート自販機・コインロッカー・シェアモバイルバッテリー：QRで開く無人冷蔵棚やレンタルバッテリー（美団・Monster等）は中国国内向けの信用スコア（芝麻信用／WeChat Pay Score）が必要で海外アカウントでは開かないことが多め。回避策：飲み物や軽食はセブン・ファミマ・ローソン等のコンビニで買い、CCC認証済みの自前モバイルバッテリーを持ち歩きましょう。",
              "1. 스마트 자판기·무인 보관함·공유 보조배터리: QR로 문을 여는 무인 냉장고나 공유 보조배터리(메이퇀·몬스터 등)는 중국 신용점수(즈마신용/위챗페이 스코어)가 필요해 해외 계정으로는 결제가 막히는 경우가 많습니다. 해결법: 음료·간식은 세븐일레븐·패밀리마트·로손 등 편의점에서 구매하고, CCC 인증이 있는 개인 보조배터리를 챙기세요."
            ),
            t4(
              "2. Meituan, Dianping & free/local attraction mini-programs: Meituan food delivery, Dianping restaurant queue tickets, and certain municipal attraction portals (such as Harbin Ice & Snow World's official mini-program, smaller city museums, or local park reservations) often demand a +86 SMS code. Workaround: Use Ele.me inside Alipay for delivery; book major attractions on Trip.com (which handles passport booking in English); or ask your hotel front desk to register your passport under their local phone number.",
              "2. 美团、大众点评与部分景区/免费场馆小程序：美团外卖、大众点评热门餐厅线上排号，以及部分地方景区小程序（如哈尔滨冰雪大世界官方入口、部分免费市级博物馆）常强制校验 +86 短信。解法：外卖改用支付宝内“饿了么”；景区优先通过 Trip.com 订票；免费预约场馆直接请酒店前台用他们的工作号代填你的护照预约。",
              "2. 美団・大衆点評・一部地方観光地の予約ミニプログラム：美団デリバリー、大衆点評の人気店順番待ち、一部自治体の観光予約（ハルビン氷雪大世界の公式ミニプログラムや地方博物館など）は+86のSMS認証を求めることがあります。回避策：デリバリーはAlipay内の餓了麼を使い、主要観光地はTrip.comで予約。無料施設はホテルフロントに仕事用番号で代理予約を頼みましょう。",
              "2. 메이퇀·따종디엔핑 및 일부 지역 명소 미니프로그램: 메이퇀 배달, 따종디엔핑 식당 웨이팅, 일부 지방 관광지(하얼빈 빙설대세계 공식 미니프로그램, 지방 무료 박물관 등)는 +86 문자 인증을 요구합니다. 해결법: 배달은 알리페이 내 어러머(Ele.me)를 쓰고, 주요 명소는 Trip.com에서 예매하세요. 무료 입장 시설은 호텔 프런트에 직원 번호로 여권 대리 예약을 부탁하면 됩니다."
            ),
            t4(
              "3. Intercity minibuses & local transport in non-HSR regions: Once you leave the high-speed rail network (rural Yunnan, western Sichuan, Xinjiang, Inner Mongolia, small mountain towns), local coach stations and shared minibuses often book through WeChat mini-programs that require a +86 number so the driver can call you 15 minutes before pickup. Workaround: Ask your guesthouse or hotel host to book the seat and act as the phone contact, use Trip.com bus/transfer bookings where available, or hire a Didi/chartered car.",
              "3. 非高铁地区的城际小巴与乡镇班车：离开高铁网后（如云南偏远县城、川西、新疆、内蒙古等），当地客运小程序或拼车司机通常必须留 +86 手机号以便发车前致电确认上车点。解法：请客栈老板或酒店前台帮忙代订并留他们的电话沟通，或在 Trip.com 预订点对点接驳/包车。",
              "3. 高速鉄道のない地方の都市間ミニバス：雲南の奥地・四川西部・新疆・内モンゴルなど高速鉄道網の外へ出ると、長距離バスや乗合ミニバスは運転手が乗車15分前に電話連絡するため+86番号が必須になることがあります。回避策：宿のオーナーやホテルフロントに予約と連絡窓口をお願いするか、Trip.comの送迎・チャーター車を手配しましょう。",
              "3. 고속철 미개통 지역의 시외 미니버스: 윈난 외곽·쓰촨 서부·신장·내몽골 등 고속철이 닿지 않는 지역에서는 기사가 출발 15분 전 전화로 탑승 위치를 확인하기 위해 +86 번호를 요구하는 경우가 많습니다. 해결법: 숙소 호스트나 호텔 프런트에 대신 예약 및 연락 창구 역할을 부탁하거나 Trip.com 셔틀·전용차를 이용하세요."
            ),
            t4(
              "4. Public Wi-Fi SMS walls: Airport, mall, and cafe Wi-Fi portals in China almost universally require a +86 SMS code to log in (though major airports have passport-scanning Wi-Fi kiosks). Workaround: Stay on your international roaming eSIM data—it's faster, more private, and never asks for an SMS login.",
              "4. 公共 Wi-Fi 短信登录墙：中国商场、餐厅和部分车站的公共 Wi-Fi 基本都需要 +86 短信验证码（大机场可用自助机扫护照取号）。解法：全程开国际漫游 eSIM 流量，省心又顺畅。",
              "4. 公共Wi-FiのSMS認証の壁：商業施設やカフェ、駅の無料Wi-Fiはほぼ+86のSMS認証が必要です（主要空港にはパスポートスキャン式Wi-Fi発券機あり）。回避策：国際ローミングeSIMのモバイルデータを使い続けるのが最速・安全でストレスゼロです。",
              "4. 공공 와이파이 문자 인증: 중국 쇼핑몰·카페·기차역의 무료 와이파이는 대부분 +86 문자 인증이 필요합니다(대형 공항에는 여권 스캔 와이파이 키오스크 구비). 해결법: 국제 로밍 eSIM 데이터를 계속 쓰는 편이 훨씬 빠르고 안전하며 번거로움이 없습니다."
            ),
          ],
        },
      ],
    },
    {
      id: "skip-sim-vs-airport-sim",
      heading: t4(
        "Skip local SIM vs. Buy an airport +86 SIM: honest comparison",
        "不办本地卡 vs 机场买短期 +86 卡：客观对比",
        "現地SIMなし vs 空港で短期+86 SIM購入：本音の徹底比較",
        "현지 유심 생략 vs 공항 단기 +86 유심 구매: 솔직 비교"
      ),
      blocks: [
        {
          type: "table",
          head: [
            t4("Factor", "对比维度", "比較項目", "비교 항목"),
            t4("Skip Local SIM (Roaming eSIM + Ele.me + Hotel Desk)", "不办本地卡（国际漫游 eSIM + 饿了么 + 酒店前台）", "現地SIMなし（ローミングeSIM＋餓了麼＋フロント活用）", "현지 유심 생략 (로밍 eSIM + 어러머 + 호텔 프런트)"),
            t4("Buy Short-Term Airport +86 SIM", "落地机场买短期 +86 旅游卡", "空港で短期+86観光SIMを購入", "공항에서 단기 +86 관광 유심 구매"),
          ],
          rows: [
            [
              t4("Setup time & cost", "耗时与费用", "準備時間・費用", "준비 시간 및 비용"),
              t4("2 min before flight; ~$10–25 depending on data", "出发前 2 分钟装好；约 $10–25 按流量计费", "出発前に2分で設定完了／約$10〜25（データ量による）", "출국 전 2분 만에 설정 / 데이터 용량에 따라 약 $10~25"),
              t4("20–45 min queue + passport/face scan; ~$15–30 (¥100–200)", "机场排队+护照人脸认证约 20–45 分钟；约 ¥100–200（$15–30）", "空港で20〜45分待機＋パスポート＆顔認証／約100〜200元（$15〜30）", "공항 대기 및 여권·안면 인증 20~45분 / 약 100~200위안 ($15~30)"),
            ],
            [
              t4("International apps (Google, WhatsApp, Instagram)", "海外常用 App 连通性", "海外アプリ（Google/LINE/Instagram等）", "해외 앱 연결성 (구글·카카오톡·인스타그램)"),
              t4("Works directly out of the box via roaming", "走国际漫游，Google/WhatsApp/IG 等直接可用", "国際ローミング経由でそのまま利用可能", "국제 로밍망을 통해 별도 설정 없이 바로 사용 가능"),
              t4("Local Chinese network only (same restrictions as direct hotel Wi-Fi)", "仅限本地网络（与直连酒店 Wi-Fi 相同限制）", "中国国内回線のみ（ホテルWi-Fi直結と同じ制限）", "중국 현지 망만 이용 (호텔 와이파이 직결과 동일한 제한)"),
            ],
            [
              t4("SMS verification reliability", "收短信验证码成功率", "SMS認証コードの受信率", "SMS 인증번호 수신 안정성"),
              t4("Uses your home number (works on Alipay/WeChat/Didi/12306)", "用境外号（支付宝/微信/滴滴/12306 均可收）", "普段の海外番号を使用（Alipay/WeChat/DiDi/12306は受信OK）", "본인 해외 번호 사용 (알리페이·위챗·디디·12306 모두 수신)"),
              t4("Surprisingly patchy—short-term tourist SIMs still fail ~40–50% of strict domestic SMS checks", "实测坑多：短期旅游卡在很多国内 App 仍会收不到约一半验证码", "意外と不安定：短期観光SIMは国内アプリの厳格なSMS認証の約40〜50%で届かない", "의외로 불안정: 단기 관광 유심도 중국 내 까다로운 앱 문자 인증의 약 40~50%가 실패"),
            ],
            [
              t4("Post-trip account risk", "离境后账号风险", "帰国後のアカウントリスク", "귀국 후 계정 보안 위험"),
              t4("Zero—your home number stays yours forever", "零风险——你的海外手机号永久归你所有", "ゼロ（自分の番号なので永久に安全）", "없음 (본인 번호가 영구 유지됨)"),
              t4("HIGH—carriers recycle inactive numbers; must unbind every app before leaving", "高风险——停机后号码会被运营商回收重卖，离境前必须逐一解绑", "高リスク：解約後に番号が再利用されるため、出国前に全アプリの紐付け解除が必須", "높음: 만료 후 통신사가 번호를 재할당하므로 출국 전 모든 앱 연동 해제 필수"),
            ],
            [
              t4("Best for", "最适合人群", "おすすめな人", "추천 대상"),
              t4("95% of tourists staying 3 days to 3 weeks", "95% 停留 3 天至 3 周的自由行游客", "3日〜3週間の一般的な旅行者の95%", "3일~3주 일정 일반 자유여행객의 95%"),
              t4("Long stays (1–3+ months), rural off-grid travel, or business travelers needing local voice calls", "停留 1–3 个月以上、深度偏远地区自驾/背包客，或有大量本地通话需求的商务客", "1〜3か月以上の長期滞在、秘境・地方の深掘り旅、現地通話が多い出張者", "1~3개월 이상 장기 체류, 오지·지방 심층 여행, 현지 통화가 잦은 출장자"),
            ],
          ],
        },
        {
          type: "callout",
          tone: "danger",
          title: t4(
            "CRITICAL WARNING: Tourist +86 SIMs fail SMS checks AND get recycled!",
            "重磅警告：短期旅游卡不仅常收不到验证码，而且离境后会被回收！",
            "重要警告：短期+86観光SIMはSMS失敗が多い上、帰国後に番号が再利用されます！",
            "중요 경고: 단기 +86 관광 유심은 문자 인증 실패가 잦고 귀국 후 번호가 재활용됩니다!"
          ),
          text: t4(
            "Two hard lessons learned by travelers who bought a 15-day or 30-day airport SIM: (1) Short-term tourist plans are frequently flagged as low-trust or virtual-tier numbers by domestic platforms, so roughly half of automated SMS verification codes simply never arrive. (2) Once your plan expires after you fly home, China's telecom carriers recycle that +86 number to a brand-new customer within months. If your Alipay, WeChat, Didi, or 12306 account is still bound to that tourist number, the next owner can trigger password resets or lock your account. ALWAYS switch your accounts back to your home number (or unbind the +86 SIM) before you board your departure flight!",
            "无数买过 15 天/30 天机场旅游卡的游客踩过两个大坑：（1）短期旅游卡经常被国内风控识别为临时/低权重号段，大约一半的平台短信验证码根本收不到；（2）离境后一旦套餐到期停机，运营商几个月内就会把这个 +86 号码回收并卖给下一个人。如果你把支付宝、微信、滴滴或 12306 绑定在了这张临时卡上，下一任号主就可能误登或锁死你的账号。登机离境前务必全部换绑回你的海外手机号！",
            "空港で15日・30日SIMを購入した旅行者が経験する2つの落とし穴：①短期観光プランの番号は国内プラットフォーム側で信用度の低い番号帯と判定されやすく、自動SMS認証コードの約半数が届きません。②帰国後にプランが失効すると、数か月以内にその+86番号は別の新規契約者へ再割り当てされます。Alipay・WeChat・DiDi・12306に紐付けたままにすると、次の持ち主がパスワード再設定やログインを試みる危険があります。帰国便に乗る前に必ず元の海外番号へ戻してください！",
            "공항에서 15일·30일 유심을 샀던 여행객들이 겪는 두 가지 함정: ① 단기 관광 요금제 번호는 중국 플랫폼에서 신뢰도가 낮은 번호로 분류되는 경우가 많아 자동 SMS 인증번호의 절반 가까이가 도착하지 않습니다. ② 귀국 후 요금제가 만료되면 몇 달 내로 통신사가 해당 +86 번호를 새 가입자에게 재할당합니다. 알리페이·위챗·디디·12306에 연동한 채 방치하면 다음 사용자가 비밀번호를 재설정하거나 계정이 잠길 수 있습니다. 귀국 비행기를 타기 전 반드시 원래 해외 번호로 변경(연동 해제)하세요!"
          ),
        },
        { type: "affiliate", id: "esim" },
      ],
    },
    {
      id: "hotel-reception-help",
      heading: t4(
        "How to ask hotel reception for help (with tappable Chinese cards)",
        "如何请酒店前台帮忙代劳？（直接展示中文卡片）",
        "ホテルのフロントに頼むコツ（そのまま見せる中国語カード付き）",
        "호텔 프런트에 도움 요청하기 (바로 보여주는 중국어 카드)"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Chinese hotel front desks—especially at chains like Atour (亚朵), Ji Hotel (全季), and international brands—are remarkably helpful with foreign guests. Need a +86 number to book a free museum slot, receive a food delivery call, or confirm a local minibus pickup? Just walk up to reception with a smile and show one of the cards below:",
            "中国正规酒店前台（尤其是亚朵、全季及国际连锁）对帮外宾处理小麻烦非常热心。只要遇到必须填 +86 手机号的免费景点预约、外卖接听或小巴确认，微笑走到前台出示下面任意一张中文卡即可：",
            "中国のホテルフロント（特に亜朶ホテル・全季ホテルや外資系チェーン）は外国人宿泊客へのサポートがとても親切です。無料博物館の予約やデリバリーの受け取り、地方バスの連絡先で+86番号が必要になったら、笑顔で下のカードを見せてみてください。",
            "중국 호텔 프런트(특히 아투어·지호텔 및 글로벌 체인)는 외국인 투숙객을 매우 친절히 도와줍니다. 무료 박물관 예약, 배달 연락처, 지방 미니버스 픽업 확인 등으로 +86 번호가 필요하다면 미소 지으며 아래 카드를 보여 주세요."
          ),
        },
        {
          type: "show",
          zh: "你好！我是住店客人，我没有中国手机号。请问能麻烦您用前台电话帮我预约一下这个景点/餐厅吗？这是我的护照，非常感谢！",
          pinyin: "Nǐ hǎo! Wǒ shì zhù diàn kè rén, wǒ méi yǒu Zhōng guó shǒu jī hào. Qǐng wèn néng má fan nín yòng qián tái diàn huà bāng wǒ yù yuē yī xià zhè ge jǐng diǎn / cān tīng ma? Zhè shì wǒ de hù zhào, fēi cháng gǎn xiè!",
          meaning: t4(
            "Hello! I'm a hotel guest and don't have a Chinese phone number. Could you help me book this attraction/restaurant using the front desk phone? Here is my passport—thank you so much!",
            "请酒店前台帮忙用本地号码预约景点或餐厅（点击全屏展示）",
            "ホテルのフロントに現地番号で観光地やレストランの予約をお願いするカード（タップで全画面表示）",
            "호텔 프런트에 현지 번호로 관광지·식당 대리 예약을 부탁하는 카드 (탭하여 전체 화면)"
          ),
        },
        {
          type: "show",
          zh: "你好！我想点一份外卖（或预约当地班车），但需要填中国手机号。请问我可以填酒店前台的电话吗？到了请通知我房间号，谢谢！",
          pinyin: "Nǐ hǎo! Wǒ xiǎng diǎn yī fèn wài mài (huò yù yuē dāng dì bān chē), dàn xū yào tián Zhōng guó shǒu jī hào. Qǐng wèn wǒ kě yǐ tián jiǔ diàn qián tái de diàn huà ma? Dào le qǐng tōng zhī wǒ fáng jiān hào, xiè xie!",
          meaning: t4(
            "Hello! I'd like to order food delivery (or book a local bus) that requires a Chinese phone number. May I enter the hotel front desk number and have you call my room when it arrives? Thank you!",
            "请酒店前台帮忙留电话收外卖或确认当地接驳车（点击全屏展示）",
            "デリバリー受取や地方バス予約の連絡先にホテルフロント番号を使ってよいか確認するカード（タップで全画面表示）",
            "배달 수령이나 현지 셔틀 연락처로 호텔 프런트 번호를 써도 될지 묻는 카드 (탭하여 전체 화면)"
          ),
        },
        {
          type: "callout",
          tone: "tip",
          title: t4(
            "Pro tip: Dual-SIM hybrid for 3+ week trips",
            "进阶技巧：3 周以上长途旅行的双卡方案",
            "上級テクニック：3週間以上の長期旅はデュアルSIM併用が最強",
            "프로 팁: 3주 이상 장기 여행이라면 듀얼심(Dual-SIM) 조합"
          ),
          text: t4(
            "If you are traveling for a month or heading deep into rural Yunnan, Xinjiang, or Heilongjiang and truly want a +86 number, keep your international roaming eSIM active as your primary data line and insert a cheap physical +86 SIM strictly for local calls and one-off booking SMS—never tie your main Alipay/WeChat login to the temporary SIM.",
            "如果你打算玩满一个月或深入云南、新疆、东北偏远地区且确实需要本地通话，建议把国际漫游 eSIM 设为主流量卡，再插一张廉价实体 +86 卡仅用于打本地电话和临时订车——绝对不要把主支付宝/微信账号绑在临时卡上。",
            "1か月以上の滞在や雲南・新疆・黒竜江省の地方深掘り旅でどうしても+86番号が欲しい場合は、国際ローミングeSIMをメインのデータ回線にしつつ、安価な物理+86 SIMを現地通話・一時予約専用として挿すのがベスト。メインのAlipay・WeChatアカウントは絶対に短期SIMへ紐付けないでください。",
            "한 달 이상 체류하거나 윈난·신장·헤이룽장성 등 외곽 지역을 깊이 여행해 +86 번호가 꼭 필요하다면, 국제 로밍 eSIM을 메인 데이터 회선으로 두고 저렴한 실물 +86 유심은 현지 통화·일회성 예약용으로만 쓰세요. 메인 알리페이·위챗 계정은 절대 임시 유심에 연동하지 마세요."
          ),
        },
        { type: "tool", tool: "esim-calculator" },
        { type: "tool", tool: "app-checker" },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "Can I receive Alipay and WeChat Pay verification SMS on my foreign phone number?",
        "用境外手机号注册支付宝和微信支付，能正常收到短信验证码吗？",
        "海外の電話番号でAlipayやWeChat PayのSMS認証コードは届きますか？",
        "해외 전화번호로 알리페이와 위챗페이 SMS 인증번호를 받을 수 있나요?"
      ),
      a: t4(
        "Yes—make sure you register and verify both apps BEFORE leaving home while your home SIM has normal signal, or enable free incoming SMS roaming on your home carrier (receiving SMS abroad is free on almost all carriers, just turn off data roaming on your home SIM).",
        "可以。最稳妥的做法是出发前在家完成注册与实名认证；在华期间保留本国卡开启“仅收短信/关闭数据漫游”（绝大多数运营商境外收短信免费）。",
        "はい。出発前に自宅で登録・本人確認を済ませておくのが最も確実です。現地では日本のSIMのデータローミングをオフにしておけばSMS受信は原則無料です。",
        "네. 출국 전 집에서 가입과 여권 인증을 마쳐 두는 것이 가장 안전합니다. 현지에서는 한국 유심의 데이터 로밍만 꺼 두면 문자 수신은 대부분 무료입니다."
      ),
    },
    {
      q: t4(
        "Can I order food delivery in China without a +86 phone number?",
        "没有 +86 手机号可以在中国点外卖吗？",
        "+86番号なしで中国のフードデリバリーを注文できますか？",
        "+86 번호 없이 중국에서 배달 음식을 시킬 수 있나요?"
      ),
      a: t4(
        "Yes! Open Alipay, search for the Ele.me (饿了么) mini-program, and switch Alipay's built-in translation on. Ele.me works with foreign numbers in major cities; write your hotel's Chinese name, room number, and front desk phone in the delivery note so the hotel robot can bring it straight to your door.",
        "可以！打开支付宝搜索“饿了么”小程序即可直接下单（可开支付宝内置翻译）。地址填酒店中文名和房号，备注写上前台座机号，多数酒店会由外卖机器人直接送到房门口。",
        "可能です。Alipay内の「餓了麼（Ele.me）」ミニプログラムなら海外番号のまま注文でき、ホテルの部屋番号とフロント電話番号を備考に書けば配達ロボットが部屋まで届けてくれます。",
        "네! 알리페이 안의 어러머(Ele.me) 미니프로그램은 해외 번호로도 주문 가능하며, 메모에 호텔 객실 번호와 프런트 전화번호를 남기면 배달 로봇이 문 앞까지 가져다줍니다."
      ),
    },
    {
      q: t4(
        "Why did a vending machine or power bank station reject my Alipay/WeChat Pay?",
        "为什么街边的自动售货机或共享充电宝拒绝我的支付宝/微信支付？",
        "自販機やモバイルバッテリー貸出機でAlipay/WeChat Payが使えないのはなぜですか？",
        "자판기나 공유 보조배터리에서 알리페이·위챗페이 결제가 거절되는 이유는 뭔가요?"
      ),
      a: t4(
        "Smart cabinets and rental stations use China's local credit-score deposit waivers (Sesame Credit / WeChat Pay Score), which most foreign accounts cannot activate. Regular store QR codes at 7-Eleven, Lawson, restaurants, and supermarkets do NOT require a credit score and work smoothly.",
        "这类扫码开门柜和免押充电宝依赖“芝麻信用”或“微信支付分”，外籍账号通常无法开通。普通的便利店（7-11/罗森）、餐厅和超市扫码付款完全不需要信用分，均可正常支付。",
        "スマート自販機やレンタル機器は中国国内向けの信用スコア（芝麻信用・WeChat Pay Score）によるデポジット免除が必要なためです。通常のコンビニや飲食店のQR決済は問題なく使えます。",
        "스마트 자판기나 대여 기기는 중국 내 신용점수(즈마신용·위챗페이 스코어) 기반 무보증 승인이 필요하기 때문입니다. 일반 편의점·식당의 QR 결제는 문제없이 작동합니다."
      ),
    },
    {
      q: t4(
        "If I bought a temporary +86 SIM at the airport, what must I do before leaving China?",
        "如果我在机场买了短期 +86 手机卡，离开中国前必须做什么？",
        "空港で短期+86 SIMを買った場合、中国出国前に何をすべきですか？",
        "공항에서 단기 +86 유심을 샀다면 출국 전 무엇을 해야 하나요?"
      ),
      a: t4(
        "Before flying out, check Alipay, WeChat, Didi, 12306, and any shopping apps—if you linked your tourist +86 number to any of them, switch the phone number back to your permanent home number immediately. Otherwise, when the carrier recycles your old +86 number, a stranger could receive login codes for your account.",
        "登机前逐一检查支付宝、微信、滴滴、12306 等 App，如果绑定了这张短期 +86 号码，务必立刻换绑回你的永久海外手机号，避免号码停机回收后被下一任号主触发验证码风险。",
        "出国前にAlipay・WeChat・DiDi・12306などを確認し、短期+86番号を紐付けていた場合は必ず元の海外番号へ戻してください。番号再利用による不正ログインを防げます。",
        "출국 전 알리페이·위챗·디디·12306 등을 확인해 단기 +86 번호가 연동되어 있다면 반드시 원래 해외 번호로 변경하세요. 번호 재활용 시 계정 탈취 위험을 막을 수 있습니다."
      ),
    },
  ],
  related: ["internet-esim", "essential-apps", "alipay-wechat-pay", "hotels-in-china", "food-delivery-luggage"],
};

export default guide;
