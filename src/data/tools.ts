import type { L } from "@/lib/i18n";
import type { ToolId } from "@/data/types";

export interface ToolMeta {
  id: ToolId;
  icon: "visa" | "pay" | "ticket" | "wifi" | "train" | "apps" | "check" | "food" | "sos" | "battery" | "receipt" | "coins" | "car" | "lang";
  title: L;
  seoTitle: L;
  desc: L;
  /** Guide slugs related to this tool */
  related: string[];
}

/** Registry of all interactive tools. URL: /[lang]/tools/[id] */
export const TOOLS: ToolMeta[] = [
  {
    id: "visa-checker",
    icon: "visa",
    title: {
      en: "Visa-Free & 240-Hour Transit Route Checker",
      zh: "免签资格与 240 小时过境路线检查器",
      ja: "30日ビザ免除＆240時間トランジット判定ツール",
      ko: "30일 무비자 & 240시간 경유 노선 확인기",
    },
    seoTitle: {
      en: "China Visa Free & China Transit Visa Checker (2026): 30-Day & 240h Route Tool",
      zh: "中国免签与 240 小时过境免签检查器（路线、口岸与截止时间）",
      ja: "中国ビザ免除・240時間トランジット免除チェッカー（2026年最新）",
      ko: "중국 30일 무비자 및 240시간 경유 무비자 확인기 (2026)",
    },
    desc: {
      en: "Check China visa free 30-day eligibility and China transit visa (240h) A→China→C routes, 65 ports, restricted cities & your exact exit deadline.",
      zh: "检查你的护照、A → 中国 → C 路线、出入境口岸、禁止前往的城市，以及精确的最晚合法出境时间。",
      ja: "パスポート国籍、A→中国→Cルート、対象空港・港、滞在可能エリアと最終出国期限を即判定。",
      ko: "여권 국적, A→중국→C 노선, 입출국 항구, 제한 도시 및 정확한 최종 출국 기한을 확인하세요.",
    },
    related: ["visa-free-countries", "240-hour-transit", "online-arrival-card"],
  },
  {
    id: "payment-fee-calculator",
    icon: "pay",
    title: {
      en: "China Payments Setup & ¥200 Fee Calculator",
      zh: "支付绑卡图解与 200 元手续费计算器",
      ja: "アリペイ・WeChatPay登録図解＆200元手数料計算",
      ko: "알리페이·위챗페이 카드 등록 & 200위안 수수료 계산기",
    },
    seoTitle: {
      en: "How to Pay in China (2026): Alipay, WeChat Pay, TenPayGo, UnionPay Nihao China Setup + ¥200 Fee Calculator",
      zh: "2026 外国人在中国支付教程：支付宝、微信支付、腾讯 TenPayGo、银联你好中国绑卡图解与 200 元手续费计算器",
      ja: "2026年中国決済完全ガイド：アリペイ・WeChatPay・銀聯カード登録と200元3%手数料計算機",
      ko: "2026 중국 결제 완벽 가이드: 알리페이·위챗페이·은련 카드 등록 및 200위안 3% 수수료 계산기",
    },
    desc: {
      en: "Step-by-step setup for Alipay, WeChat Pay, TenPayGo & Nihao China, plus a ¥200 3% foreign-card fee calculator and QR payment troubleshooting guide.",
      zh: "4 大官方支付 App 下载与逐屏绑卡图解、现场 3 种扫码场景一眼区分法（含个人码备现金提醒），外加 200 元 3% 手续费与 DCC 计算器。",
      ja: "公式4大決済アプリの画面付き登録手順、QR決済3パターンの見分け方、200元超3%手数料計算機。",
      ko: "4대 공식 결제 앱 화면별 등록 튜토리얼, QR 스캔 3가지 상황 구분법 및 200위안 3% 수수료 계산기.",
    },
    related: ["alipay-wechat-pay", "atm-cash-dcc"],
  },
  {
    id: "ticket-alarm",
    icon: "ticket",
    title: {
      en: "Attraction Ticket Release Alarm & Time Zone Converter",
      zh: "景点放票闹钟与时区换算器",
      ja: "故宮・人気観光地チケット発売時刻変換アラーム",
      ko: "자금성·인기 관광지 티켓 오픈 시간 변환 알람",
    },
    seoTitle: {
      en: "Forbidden City Ticket Release Time in Your Time Zone (+ Calendar Alarm)",
      zh: "故宫放票时间换算成你的当地时间（附日历闹钟）",
      ja: "故宮博物院チケット発売時刻（日本時間変換＆カレンダー登録）",
      ko: "자금성 티켓 오픈 시간 한국 시간 변환 및 캘린더 알람",
    },
    desc: {
      en: "Find when tickets go on sale in your local time, check closed days and Golden Week, and add a calendar alarm.",
      zh: "查出门票在你当地时间何时开售，检查闭馆日和黄金周，并添加日历闹钟。",
      ja: "北京時間20時の発売時刻を現地時間に自動変換。休館日・大型連休の確認とアラーム登録に対応。",
      ko: "베이징 시간 20시 오픈 일정을 한국 시간으로 자동 변환하고 휴관일·연휴 확인 및 알람을 추가하세요.",
    },
    related: ["attraction-tickets", "when-to-go"],
  },
  {
    id: "esim-calculator",
    icon: "wifi",
    title: {
      en: "Internet Plan & eSIM Data Calculator",
      zh: "上网方案与 eSIM 流量计算器",
      ja: "中国eSIMデータ容量計算＆最適通信プラン診断",
      ko: "중국 로밍 eSIM 데이터 용량 계산기 & 맞춤 추천",
    },
    seoTitle: {
      en: "Best eSIM for China vs. China VPN (2026): Data Pack Calculator & Phone Check",
      zh: "在中国需要多少 eSIM 流量？国际漫游 eSIM vs VPN 上网方案推荐",
      ja: "中国旅行eSIM＆VPN比較：何GB必要？機種別おすすめ通信プラン＆オフライン起動カード",
      ko: "중국 여행 eSIM vs VPN: 몇 GB 필요할까? 기종별 맞춤 추천 및 오프라인 개통 카드",
    },
    desc: {
      en: "Compare the best eSIM for China vs. China VPN options, estimate your GB pack (3GB–100GB) for WhatsApp & Google, and save an offline activation card.",
      zh: "按机型与天数精准匹配 3GB–100GB 真实套餐档位，附新加坡路由提示与一键保存机舱离线急救图。",
      ja: "機種と滞在日数から最適な容量（3GB〜100GB）を診断。機内用オフライン設定PNGカード保存機能付き。",
      ko: "휴대폰 기종과 일정에 맞는 정확한 용량(3GB~100GB) 추천 및 기내용 오프라인 개통 PNG 카드 저장.",
    },
    related: ["internet-esim", "essential-apps"],
  },
  {
    id: "china-metro-maps",
    icon: "train",
    title: {
      en: "All China Metro Maps (49 Cities HD)",
      zh: "中国全部城市地铁线路图大全（中英高清）",
      ja: "中国全49都市 地下鉄路線図まとめ（英語・中国語HD）",
      ko: "중국 전국 49개 도시 지하철 노선도 모음 (영문·중문 HD)",
    },
    seoTitle: {
      en: "China Metro & Subway Maps (2026 HD English): Shanghai, Beijing, Guangzhou, Shenzhen & 49 Cities",
      zh: "2026 中国全部城市地铁线路图大全（中英高清）：北京、上海、广州、深圳、成都、杭州等 49 城",
      ja: "中国地下鉄路線図 2026 最新版（全49都市・日本語/英語）：上海・北京・広州・深圳・成都",
      ko: "중국 지하철 노선도 2026 최신판 (49개 도시 고화질): 상하이·베이징·광저우·선전·청두·항저우",
    },
    desc: {
      en: "Browse zoomable English & Chinese subway maps for 49 Chinese cities, foreign Visa/MC tap status, fares and key tourist lines in one place.",
      zh: "一站式查看中国全部地铁城市的高清中英文线路图、外卡拍闸支持状态、票价与游客必坐核心线路。",
      ja: "北京・上海・成都・西安など49都市の拡大可能な路線図、クレカタッチ対応状況、観光主要路線を一覧表示。",
      ko: "베이징·상하이·청두·시안 등 49개 도시 확대 가능한 지하철 노선도, 해외카드 태그 지원 여부 및 핵심 노선.",
    },
    related: ["metro-didi-maps", "airports", "high-speed-trains"],
  },
  {
    id: "packing-checklist",
    icon: "check",
    title: {
      en: "72-Hour Pre-Flight Personalized Checklist",
      zh: "出发前 72 小时个性化清单",
      ja: "出発72時間前 パーソナル中国旅行チェックリスト",
      ko: "출국 72시간 전 맞춤형 중국 여행 체크리스트",
    },
    seoTitle: {
      en: "China Travel Checklist Generator — What to Prepare Before You Fly",
      zh: "中国旅行清单生成器——出发前要准备什么",
      ja: "中国旅行 持ち物・アプリ準備チェックリスト自動生成",
      ko: "중국 여행 준비물 및 필수 앱 체크리스트 생성기",
    },
    desc: {
      en: "A checklist built for your phone, travel month and who you travel with. Progress is saved on your device.",
      zh: "根据你的手机、出行月份和同行人生成的清单。进度保存在你的设备上。",
      ja: "スマホ機種・渡航月・同行者に合わせた準備リストを作成。進捗は端末に自動保存。",
      ko: "휴대폰, 여행 시기, 동행자에 맞춘 맞춤 준비 리스트를 생성하며 진행 상황이 기기에 저장됩니다.",
    },
    related: ["alipay-wechat-pay", "internet-esim", "when-to-go"],
  },
  {
    id: "allergy-card",
    icon: "food",
    title: {
      en: "Chinese Food Allergy & Diet Card + Bubble Tea Card",
      zh: "中文食物过敏与饮食卡 + 奶茶点单卡",
      ja: "中国語 食物アレルギー・食事制限カード＆タピオカ注文カード",
      ko: "중국어 음식 알레르기·채식 카드 & 밀크티 주문 카드",
    },
    seoTitle: {
      en: "Free Chinese Food Allergy Card Generator (Peanut, Gluten, Shellfish, Vegan, Halal)",
      zh: "免费中文食物过敏卡生成器（花生、麸质、甲壳类、纯素、清真）",
      ja: "無料・中国語アレルギーカード作成（ピーナッツ・グルテン・甲殻類・ヴィーガン）",
      ko: "무료 중국어 음식 알레르기 카드 생성기 (땅콩·글루텐·갑각류·비건·할랄)",
    },
    desc: {
      en: "Build a clear Chinese-English allergy communication card naming exact ingredients and oils to avoid. Show it full screen.",
      zh: "生成厨师能看懂的中文卡片，写明需要避免的具体食材和油品。可全屏展示。",
      ja: "料理人にそのまま見せられる全画面中国語アレルギーカードを作成。使用NG食材や油を明記。",
      ko: "주방장에게 바로 보여줄 수 있는 전체화면 중국어 알레르기 카드를 만들어 보세요.",
    },
    related: ["food-ordering-allergies", "bubble-tea-coffee"],
  },
  {
    id: "rescue-cards",
    icon: "sos",
    title: {
      en: "Pharmacy Lookup & Emergency Show-Cards",
      zh: "药店查询与紧急求助卡",
      ja: "中国薬局の市販薬検索＆緊急時レスキューカード",
      ko: "중국 약국 상비약 검색 & 긴급 구조 중국어 카드",
    },
    seoTitle: {
      en: "Buying Medicine in China: Symptom to Chinese Drug Name + Emergency Cards",
      zh: "在中国买药：症状对应中文药名 + 紧急求助卡",
      ja: "中国の薬局で薬を買う：症状別中国語薬名＆緊急時提示カード",
      ko: "중국 약국에서 약 사기: 증상별 중국어 약품명 & 긴급 카드",
    },
    desc: {
      en: "Pick a symptom to show the pharmacist the Chinese generic drug name, plus 5 full-screen rescue cards.",
      zh: "选择症状，向药师展示中文通用药名；另有 5 张全屏求助卡。",
      ja: "症状を選ぶだけで薬剤師に見せる中国語薬名を表示。さらに5種類の緊急全画面カード付き。",
      ko: "증상을 선택해 약사에게 보여줄 중국어 약품명과 5가지 전체화면 긴급 카드를 제공합니다.",
    },
    related: ["safety-health"],
  },
  {
    id: "powerbank-airport",
    icon: "battery",
    title: {
      en: "Power Bank CCC Checker & Airport Transfer Time",
      zh: "充电宝 CCC 自检与机场换乘时间",
      ja: "モバイルバッテリーCCC判定＆同都市2空港乗継計算",
      ko: "보조배터리 CCC 검사기 & 공항 간 환승 시간 계산",
    },
    seoTitle: {
      en: "China Power Bank CCC Checker (2026): 100Wh Domestic Flight Limit & Airport Transfers",
      zh: "中国国内航班充电宝限制（2026）：100Wh 与 3C（CCC）标志自检 + 机场换乘时间",
      ja: "中国国内線モバイルバッテリー制限（2026）：100Wh・CCC認証チェッカー＆空港乗継時間",
      ko: "중국 국내선 보조배터리 규정 (2026): 100Wh·CCC 인증 확인기 및 공항 환승 시간",
    },
    desc: {
      en: "Verify if your power bank meets China's 2026 domestic flight limit (≤100Wh + oval CCC mark) in 3 seconds, plus airport-to-airport transfer times.",
      zh: "3 秒自检你的充电宝是否符合中国国内航班 100Wh 与椭圆 CCC（3C）标志要求，并测算同城两机场最短换乘时间。",
      ja: "中国国内線のモバイルバッテリー制限（100Wh上限＋楕円CCCマーク必須）を3秒判定。浦東⇔虹橋など異空港乗継も計算。",
      ko: "중국 국내선 보조배터리 제한(100Wh 이하 + 타원형 CCC 로고 필수)을 3초 만에 확인하고 공항 간 환승 시간을 계산하세요.",
    },
    related: ["domestic-flights", "airports"],
  },
  {
    id: "tax-refund-calculator",
    icon: "receipt",
    title: {
      en: "Tax Refund Calculator (Instant Refund)",
      zh: "离境退税计算器（即买即退）",
      ja: "中国 免税（即時還付）シミュレーター",
      ko: "중국 택스리펀 즉시 환급 계산기",
    },
    seoTitle: {
      en: "China Tax Refund Calculator (9% Net Back) — ¥200 Minimum Spend (2026)",
      zh: "2026 中国离境退税计算器（实拿 9% · 满 200 元即退）",
      ja: "中国旅行の免税（タックスリファンド）還付額計算ツール（200元から実質9%）",
      ko: "중국 여행 택스리펀 환급액 계산기 (200위안 즉시 환급 · 실수령 9%)",
    },
    desc: {
      en: "Calculate how much China tax refund (9% net back on 11% VAT) you get from ¥200 minimum spend, including instant refund and airport customs rules.",
      zh: "输入同一天在同一家店的消费金额，查看扣除代理费后的实际退税额。",
      ja: "1店舗での購入金額を入力するだけで、手数料控除後の実質還付額（約9%）を計算。",
      ko: "매장 구매 금액을 입력하면 대행 수수료를 제외한 실제 환급액(약 9%)을 바로 계산합니다.",
    },
    related: ["shopping-tax-refund"],
  },
  {
    id: "currency-converter",
    icon: "coins",
    title: {
      en: "Currency Converter (CNY)",
      zh: "汇率换算（人民币）",
      ja: "人民元（CNY）為替レート換算ツール",
      ko: "중국 위안화(CNY) 환율 계산기",
    },
    seoTitle: {
      en: "CNY to USD Converter (2026): Chinese Yuan Exchange Rate & Alipay Fee Guide",
      zh: "人民币汇率换算器（CNY 换 USD/EUR/JPY/KRW）与刷卡避坑",
      ja: "人民元（CNY）⇔日本円・米ドル為替換算ツール（2026 中国旅行用）",
      ko: "중국 위안화(CNY) 환율 계산기 (2026): 원화·달러 실시간 환산",
    },
    desc: {
      en: "Convert CNY to USD, EUR, GBP, AUD, JPY & KRW in seconds for your China trip, adjust rates to match your bank, and avoid ATM DCC exchange markups.",
      zh: "在人民币和你的本国货币之间换算。可修改汇率以匹配你的银行。",
      ja: "人民元と日本円・米ドル等を瞬時に換算。ご利用カード会社のレートに調整可能。",
      ko: "위안화와 원화·달러를 간편하게 환산하며 카드사 환율에 맞게 직접 수정할 수 있습니다.",
    },
    related: ["alipay-wechat-pay", "atm-cash-dcc"],
  },
  {
    id: "taxi-card",
    icon: "car",
    title: {
      en: "Taxi Address Card",
      zh: "打车地址卡",
      ja: "タクシー運転手提示用 中国語住所カード",
      ko: "택시 기사님께 보여주는 중국어 주소 카드",
    },
    seoTitle: {
      en: "Chinese Taxi Address Card — Show Your Hotel Address to the Driver",
      zh: "中文打车地址卡——把酒店地址给司机看",
      ja: "中国タクシー用 拡大中国語ホテル住所カード",
      ko: "중국 택시용 전체화면 호텔 중국어 주소 카드",
    },
    desc: {
      en: "Paste your hotel's Chinese name and address and show it full screen to the driver.",
      zh: "粘贴酒店的中文名称和地址，全屏展示给司机。",
      ja: "ホテルの中国語住所を貼るだけで、運転手に見せやすい特大サイズで全画面表示。",
      ko: "호텔의 중국어 이름과 주소를 입력해 기사님께 큰 글씨로 바로 보여주세요.",
    },
    related: ["metro-didi-maps"],
  },
  {
    id: "phrasebook",
    icon: "lang",
    title: {
      en: "Phrasebook — Tap to Show",
      zh: "常用语卡——点击展示",
      ja: "指さし中国語フレーズ帳（タップで拡大）",
      ko: "탭해서 보여주는 여행 중국어 회화 카드",
    },
    seoTitle: {
      en: "Essential Chinese Phrases for Travelers (Show-to-Local Cards)",
      zh: "旅行者必备中文短语（展示给当地人的卡片）",
      ja: "中国旅行で使える指さし中国語フレーズカード",
      ko: "중국 여행 필수 중국어 회화 (현지인 제시용 카드)",
    },
    desc: {
      en: "Useful phrases for food, transport, shopping and emergencies. Tap a card to show it full screen.",
      zh: "餐饮、交通、购物和紧急情况的常用短语。点击卡片即可全屏展示。",
      ja: "食事・移動・買い物・緊急時の必須フレーズ。タップで大きく全画面表示できます。",
      ko: "식당, 교통, 쇼핑, 긴급 상황 필수 표현을 탭 한 번으로 전체화면으로 보여주세요.",
    },
    related: ["food-ordering-allergies", "safety-health"],
  },
  {
    id: "app-checker",
    icon: "apps",
    title: {
      en: "Does X Work in China? App Checker",
      zh: "中国 App 可用性速查器（漫游 eSIM vs 酒店 Wi-Fi）",
      ja: "中国で使えるアプリ判定（eSIM vs ホテルWi-Fi）",
      ko: "중국 앱 사용 가능 여부 확인기 (로밍 eSIM vs 호텔 Wi-Fi)",
    },
    seoTitle: {
      en: "WhatsApp in China? Does iMessage, Google Maps & Instagram Work? (2026 Checker)",
      zh: "2026 在中国能用 WhatsApp / iMessage / Instagram / Google / ChatGPT 吗？一键速查",
      ja: "中国でWhatsApp・iMessage・LINE・Google・Instagramは使える？2026年最新チェッカー",
      ko: "중국에서 WhatsApp·iMessage·카카오톡·인스타·구글맵 될까? 2026 확인기",
    },
    desc: {
      en: "Check if WhatsApp, iMessage, Google Maps, Instagram & ChatGPT work in China on roaming eSIM vs. hotel Wi-Fi, plus the best local China alternatives.",
      zh: "一键查询 18+ 常用 App（WhatsApp、iMessage、Gmail、TikTok、ChatGPT、海外网银）在漫游 eSIM 与酒店 Wi-Fi 下的状态及中国替代方案。",
      ja: "WhatsApp・iMessage・LINE・Gmail・TikTok・ChatGPTなど18以上の中国利用可否と代替アプリを即確認。",
      ko: "WhatsApp·iMessage·카카오톡·지메일·틱톡·해외 은행 앱 등 18개 이상 앱의 로밍 eSIM vs 호텔 Wi-Fi 작동 여부 안내.",
    },
    related: ["internet-esim", "essential-apps", "no-chinese-phone-number"],
  },
  {
    id: "chinese-dish-decoder",
    icon: "food",
    title: {
      en: "Chinese Dish Decoder & Safe Ordering Card",
      zh: "中餐防踩雷菜名解码器与全屏点单卡",
      ja: "中華料理メニュー解読＆安全注文カード（60品以上）",
      ko: "중국 음식 메뉴 해독기 & 안전 주문 카드 (60개+ 대표 요리)",
    },
    seoTitle: {
      en: "Chinese Dish Decoder (60+ Dishes): Real Ingredients, Hidden Broth & Point-to-Order Cards",
      zh: "中餐菜名防踩雷解码器（60+ 常见菜）：真实食材、隐形荤汤预警与全屏指菜卡",
      ja: "中華料理名デコーダー（60品以上）：実食材・辛さ・隠し肉スープ警告＆指さし注文カード",
      ko: "중국 요리 메뉴 해독기 (60가지+): 실제 재료·맵기·숨은 고기육수 경고 및 전체화면 주문 카드",
    },
    desc: {
      en: "Decode 60+ tricky Chinese menu names (Rolling Donkey, Lion's Head, Ants Climbing a Tree), check hidden meat broth & offal, and show full-screen Chinese to waiters.",
      zh: "拆解 60+ 易翻车中餐菜名（驴打滚、狮子头、蚂蚁上树等），标注辣度、内脏与隐形荤汤风险，一键全屏指菜点单。",
      ja: "誤訳されやすい中華料理名60品以上の本当の食材・辛さ・内臓有無を確認し、店員に指さし提示。",
      ko: "직역 시 헷갈리는 60가지 이상 중국 요리의 실제 재료·맵기·내장·육수 여부를 확인하고 직원에게 바로 보여주세요.",
    },
    related: ["food-ordering-allergies", "bubble-tea-coffee", "daily-realities-culture-shock"],
  },
  {
    id: "crowd-calendar",
    icon: "ticket",
    title: {
      en: "2026–2027 China Holiday & Crowd Calendar",
      zh: "2026–2027 中国节假日与客流红绿灯日历",
      ja: "2026–2027 中国祝日・混雑カレンダー（大型連休回避）",
      ko: "2026–2027 중국 공휴일·혼잡도 신호등 달력",
    },
    seoTitle: {
      en: "Best Time to Visit China Calendar (2026–2027): Public Holidays & Crowd Warnings",
      zh: "2026–2027 中国节假日与旅游淡旺季红绿灯日历（避开春节/五一/国庆）",
      ja: "中国旅行ベストシーズン＆混雑・祝日カレンダー（2026–2027）：春節・国慶節回避",
      ko: "중국 여행 추천 시기 & 공휴일·혼잡도 달력 (2026–2027): 춘절·국경절 피하기",
    },
    desc: {
      en: "See the best time to visit China month by month in 2026–2027 with traffic-light crowd alerts for Golden Week, Chinese New Year & school holidays.",
      zh: "逐月查看 2026–2027 客流红黄绿灯，标注春节/五一/暑期/国庆及前后 3 天缓冲期与景点购票提醒。",
      ja: "2026〜2027年の月別混雑信号と大型連休前後3日間のバッファ、観光地チケット予約注意点を一覧表示。",
      ko: "2026~2027년 월별 혼잡도 신호등과 대형 연휴 전후 3일 버퍼, 주요 관광지 입장권 사전 예약 안내.",
    },
    related: ["when-to-go", "attraction-tickets", "solo-travel-china"],
  },
  {
    id: "budget-estimator",
    icon: "coins",
    title: {
      en: "China Daily Budget Estimator",
      zh: "中国旅游每日预算换算器",
      ja: "中国旅行 1日の予算シミュレーター（円・ドル換算）",
      ko: "중국 여행 일일 예산 계산기 (원화·달러 실시간 환산)",
    },
    seoTitle: {
      en: "China Trip Cost Calculator (2026): Daily China Travel Budget in USD, EUR & CNY",
      zh: "2026 中国旅游每天花多少钱？多币种每日预算计算器",
      ja: "中国旅行の費用・予算計算機（2026）：ホテル・食事・新幹線・観光費を日本円で試算",
      ko: "중국 여행 경비 계산기 (2026): 숙소·식비·고속철·입장권 원화 기준 일일 예산 산출",
    },
    desc: {
      en: "Estimate daily China travel costs for hotels, food, metro/DiDi, high-speed trains & tickets in USD, EUR, GBP, AUD, JPY, KRW or CNY across city tiers.",
      zh: "按消费档次与城市级别估算住宿、餐饮、市内交通、高铁与景点门票开销，支持 7 种货币实时换算。",
      ja: "旅行スタイルと都市ランク別に宿泊・食事・交通・新幹線・入場料を日本円ほか7通貨で自動試算。",
      ko: "여행 스타일과 도시 등급별 숙박·식비·교통·고속철·입장권 비용을 원화 등 7개 통화로 즉시 계산합니다.",
    },
    related: ["hotels-in-china", "solo-travel-china", "alipay-wechat-pay"],
  },
];

export const getTool = (id: string) => TOOLS.find((t) => t.id === id);
