import { L, t4 } from "@/lib/i18n";
import type { FaqItem, ToolId } from "./types";

export interface ToolGeoMeta {
  /** 40–60 word (80–120 CJK char) Answer-First factual summary with exact 2026 numbers & rules for AI citation. */
  answerSummary: L;
  /** Official or primary verification source shown beside Last Verified date. */
  sourceLabel?: L;
  sourceUrl?: string;
  /** 2 high-intent People-Also-Ask FAQs emitted as FAQPage JSON-LD and rendered collapsed below the tool. */
  faq: FaqItem[];
}

export const TOOL_GEO: Record<ToolId, ToolGeoMeta> = {
  "visa-checker": {
    answerSummary: t4(
      "In 2026, passport holders from 50 countries (including Japan, South Korea, UK, Canada, EU/Schengen, Australia & New Zealand; 49 trial countries extended through Dec 31, 2028) enter China visa-free for up to 30 days. Citizens of 57 countries (including the US, Mexico, Indonesia & Vietnam) qualify for 240-hour (10-day) visa-free transit across 24 provinces and 65 ports on a confirmed A → China → C third-country/region ticket.",
      "2026 年中国对 50 国普通护照实施 30 天单方面免签（法国、日韩、英加、澳新等 49 国已官宣延至 2028 年 12 月 31 日）；对美国、墨西哥、印尼等 57 国开放 240 小时（10 天）过境免签，覆盖 24 省 65 个口岸，需持 A → 中国 → 第三国/港澳台联程机票。海南省另对 81 国开放 30 天免签。",
      "2026年現在、日本・韓国・英国・カナダ・欧州・豪州など50カ国は30日間ビザ免除（49カ国は2028年12月31日まで延長確定）。米国など57カ国は第三国・地域（香港・マカオ含む）へ抜ける航空券があれば、24省65口岸で240時間（10日間）のトランジットビザ免除が利用できます。",
      "2026년 기준 한국·일본·영국·캐나다·유럽·호주 등 50개국 여권 소지자는 30일 무비자 입국이 가능합니다(49개국 2028년 12월 31일까지 연장). 미국 등 57개국은 제3국·지역(홍콩·마카오 포함)행 항공권 소지 시 24개 성 65개 입국항에서 240시간(10일) 경유 무비자를 이용할 수 있습니다."
    ),
    sourceLabel: t4("National Immigration Administration (NIA)", "中国国家移民管理局 (NIA)", "中国国家移民管理局 (NIA)", "중국 국가이민관리국 (NIA)"),
    sourceUrl: "https://en.nia.gov.cn/",
    faq: [
      {
        q: t4(
          "Does Hong Kong or Macau count as a third country for China's 240-hour visa-free transit?",
          "香港和澳门在 240 小时过境免签中算第三国/地区吗？",
          "240時間トランジット免除で香港・マカオは第三国・地域として認められますか？",
          "240시간 경유 무비자에서 홍콩·마카오도 제3국/지역으로 인정되나요?"
        ),
        a: t4(
          "Yes. Under NIA rules, Hong Kong SAR, Macau SAR, and Taiwan each qualify as a separate third region. For example, US → Shanghai → Hong Kong is valid, whereas US → Shanghai → US is NOT.",
          "算。按国家移民管理局规定，香港、澳门、台湾均视为独立第三地区。例如「美国 → 上海 → 香港」合规，但「美国 → 上海 → 美国」直飞往返不合规。",
          "はい。香港・マカオ・台湾はいずれも独立した第三地域として認められます。例：「米国 → 上海 → 香港」は有効ですが、単純往復は不可です。",
          "네. 홍콩·마카오·대만 모두 별도의 제3지역으로 인정됩니다. 예: '미국 → 상하이 → 홍콩'은 가능하지만 단순 왕복은 불가합니다."
        ),
      },
      {
        q: t4(
          "When does the 30-day visa-free or 240-hour clock start counting?",
          "30 天免签和 240 小时过境免签的停留时间从何时开始计算？",
          "30日ビザ免除や240時間滞在のカウントはいつから始まりますか？",
          "30일 무비자와 240시간 경유 체류 기간은 언제부터 계산되나요?"
        ),
        a: t4(
          "The clock starts at 00:00 on the calendar day AFTER you pass immigration—arrival day is not counted. You must clear exit immigration before 23:59 on day 30 (or day 10 for 240h transit).",
          "均从入境次日 00:00 起算，入境当天不计入天数。您必须在第 30 天（240 小时过境为第 10 天）的 23:59 前通过边检出境。",
          "入国審査を通過した翌日の00:00から起算され、到着当日は含まれません。30日目（240時間は10日目）の23:59までに出国審査を通過すれば合法です。",
          "입국 심사 다음 날 00:00부터 계산되며 입국 당일은 포함되지 않습니다. 30일째(240시간 경유는 10일째) 23:59 전까지 출국 심사를 통과해야 합니다."
        ),
      },
    ],
  },
  "payment-fee-calculator": {
    answerSummary: t4(
      "Foreign tourists can link Visa, Mastercard, JCB, Amex, or Discover cards to Alipay, WeChat Pay, Tencent TenPayGo, or UnionPay Nihao China without a Chinese bank account. Single merchant payments up to ¥200 incur 0% platform fee; transactions above ¥200 incur a 3% fee plus your card issuer's FX fee (0%–3%). Always decline DCC currency conversion and pay in CNY.",
      "外国游客无需中国银行卡，即可在支付宝、微信支付、腾讯 TenPayGo 或银联「你好中国」绑定境外 Visa/Mastercard/JCB/Amex。单笔消费 ≤ ¥200 免收平台手续费，超过 ¥200 收 3% 国际卡手续费（另加发卡行 0%–3% 货转费）。POS 机与 ATM 务必选 CNY 结算拒绝 DCC 溢价。",
      "中国の銀行口座がなくても、日本のVisa・Mastercard・JCB等をAlipay・WeChatPay・TenPayGo・銀聯Nihao Chinaに登録して決済できます。1回200元以下はアプリ手数料無料、200元超は3%（＋カード会社の海外事務手数料）が発生。端末では必ず人民元（CNY）建てを選んでください。",
      "중국 계좌 없이도 한국 Visa·Mastercard 등을 알리페이·위챗페이·TenPayGo·은련 Nihao China에 등록해 결제할 수 있습니다. 건당 200위안 이하는 플랫폼 수수료 0%, 200위안 초과 시 3%가 부과됩니다. 트래블월렛·트래블로그 등 해외수수료 0% 카드를 연결하고 단말기에서는 반드시 CNY(위안화)로 결제하세요."
    ),
    sourceLabel: t4("People's Bank of China — Guide to Payment Services", "中国人民银行《在华支付指南》", "中国人民銀行 訪中決済ガイド", "중국인민은행 외국인 결제 가이드"),
    sourceUrl: "https://www.pbc.gov.cn/",
    faq: [
      {
        q: t4(
          "How can I avoid the 3% Alipay and WeChat Pay foreign card fee?",
          "怎么合法规避支付宝/微信支付超过 200 元的 3% 外卡手续费？",
          "200元超の3%手数料を節約する方法はありますか？",
          "알리페이·위챗페이 200위안 초과 3% 수수료를 아끼는 방법은?"
        ),
        a: t4(
          "Keep single QR payments at or under ¥200 (0% platform fee). For bills between ¥201 and ¥600, politely ask the merchant to split the payment into two or three separate QR scans under ¥200 using uneven amounts (e.g. ¥195 + ¥65).",
          "单笔扫码金额控制在 ¥200 及以内即可 0% 免手续费。遇到 ¥201–¥600 账单时，可礼貌请商户拆成 2–3 笔不同尾数的小额扫码（如 ¥195 + ¥65）。",
          "1回の決済を200元以下に抑えれば手数料0%です。201〜600元の会計時は、端数を変えて2〜3回（例：195元＋65元）に分割決済をお願いするのが有効です。",
          "건당 200위안 이하로 결제하면 수수료가 0%입니다. 201~600위안 결제 시 195위안+65위안처럼 금액을 다르게 나누어 2~3회 분할 결제를 요청하면 3% 수수료를 절약할 수 있습니다."
        ),
      },
      {
        q: t4(
          "How do I prevent an Alipay identity verification freeze or foreign card decline in China?",
          "如何避免支付宝 30 分钟身份核验冻结或外卡拒付？",
          "中国滞在中にアリペイの本人確認（パスポート認証）凍結やカードエラーを防ぐには？",
          "중국에서 알리페이 해외카드 결제 오류나 30분 본인인증 정지를 막으려면?"
        ),
        a: t4(
          "Before flying, link 2 different cards (1 Visa + 1 Mastercard) to both Alipay and WeChat Pay, complete full passport + facial verification in-app, and test your first ¥3–¥5 scan at an airport vending machine right after landing.",
          "出发前在支付宝和微信各绑定 1 张 Visa + 1 张 Mastercard 双卡备份，提前完成护照 + 人脸实名认证，并在落地机场后先去自动售货机买瓶水完成首次实测。",
          "出発前にアリペイ・WeChatPay双方にVisaとMastercardの2枚を登録し、パスポート＋顔認証の本人確認を完了させ、到着空港の自販機で水を買って初回決済テストをしておきましょう。",
          "출국 전 알리페이·위챗페이에 Visa 1장 + Mastercard 1장을 모두 등록하고 여권 + 얼굴 실명 인증을 완료하세요. 도착 직후 공항 자판기에서 생수를 결제해 첫 정상 작동을 확인하면 현지 결제 오류를 막을 수 있습니다."
        ),
      },
      {
        q: t4(
          "Why did my foreign card fail at a Chinese street stall QR code?",
          "为什么在街边小摊扫微信/支付宝二维码时提示不支持外卡？",
          "屋台のQRコードで海外カード決済がエラーになるのはなぜですか？",
          "길거리 노점 QR에서 해외카드 결제가 안 되는 이유는 무엇인가요?"
        ),
        a: t4(
          "Foreign cards linked to Alipay/WeChat Pay work only on registered merchant (B2C) QR codes, not personal P2P transfer QR codes. Always carry ¥300–¥500 in small RMB cash for street stalls and rural taxis.",
          "外卡绑定的支付宝/微信仅支持扫「商家收款码」，无法向个人收款码转账。请随身备 ¥300–¥500 人民币零钱现金应对小摊。",
          "海外カード連携は「店舗QR（加盟店）」専用で、個人間送金QRには支払えません。屋台やローカル市場向けに現金300〜500元を必ず持参してください。",
          "해외카드는 정식 가맹점 QR만 결제 가능하며 개인 송금 QR은 지원되지 않습니다. 노점상 대비 현금 300~500위안을 꼭 챙기세요."
        ),
      },
    ],
  },
  "ticket-alarm": {
    answerSummary: t4(
      "Top Chinese attractions require real-name passport reservations days ahead in Beijing Time (UTC+8): Forbidden City opens 7 days ahead at 20:00 BJT (closed Mondays), National Museum of China 7 days ahead at 17:00 BJT, Shaanxi History Museum 5 days ahead at 17:00 BJT, and high-speed rail tickets open 15 days ahead on Railway 12306 and Trip.com.",
      "中国顶流景区实行护照实名制分时预约（均按北京时间 UTC+8 放票）：北京故宫提前 7 天 20:00（周一闭馆）、中国国家博物馆提前 7 天 17:00、陕西历史博物馆提前 5 天 17:00、高铁票提前 15 天在 12306 与 Trip.com 开售。本工具自动换算您当地时区并导出提前 5 分钟日历闹钟。",
      "中国の主要観光地は北京時間（UTC+8）基準で事前パスポート予約が必要です：故宮博物院は7日前20:00（日本時間21:00・月曜休館）、中国国家博物館は7日前17:00、陝西歴史博物館は5日前17:00、中国新幹線は15日前発売。現地時刻へ自動変換し5分前アラームを作成できます。",
      "중국 인기 관광지는 베이징 시간(UTC+8) 기준으로 여권 실명 사전 예약이 필수입니다. 자금성은 7일 전 20:00(한국 21:00·월요일 휴관), 국가박물관 7일 전 17:00, 산시역사박물관 5일 전 17:00, 고속철도는 15일 전 오픈합니다. 한국 시간 자동 변환과 5분 전 캘린더 알람을 지원합니다."
    ),
    sourceLabel: t4("Palace Museum & Railway 12306", "故宫博物院与铁路 12306 官网", "故宮博物院・中国鉄道12306公式", "고궁박물원 · 중국철도 12306 공식"),
    sourceUrl: "https://bookingticket.dpm.org.cn/",
    faq: [
      {
        q: t4(
          "Which major Beijing and Xi'an museums are closed on Mondays?",
          "北京和西安哪些热门博物馆周一闭馆？",
          "北京・西安で月曜休館の主要博物館はどこですか？",
          "베이징·시안에서 월요일에 휴관하는 주요 박물관은?"
        ),
        a: t4(
          "The Forbidden City, National Museum of China, Chairman Mao Memorial Hall, Shaanxi History Museum (Main Hall), and Suzhou Museum (Main Hall) are all closed on Mondays (except Chinese statutory public holidays).",
          "北京故宫、中国国家博物馆、毛主席纪念堂、陕西历史博物馆（本馆）、苏州博物馆（本馆）常规均为每周一闭馆（法定节假日除外）。上海博物馆东馆为周二闭馆。",
          "故宮博物院、中国国家博物館、毛主席紀念堂、陝西歴史博物館（本館）、蘇州博物館（本館）は毎週月曜休館です（中国の法定祝日を除く）。上海博物館東館は火曜休館です。",
          "자금성, 중국국가박물관, 마오주석기념당, 산시역사박물관 본관, 쑤저우 박물관 본관은 매주 월요일 휴관입니다(법정 공휴일 제외). 상하이 박물관 동관은 화요일 휴관입니다."
        ),
      },
      {
        q: t4(
          "Do foreign visitors need to print paper tickets for Chinese attractions?",
          "外国游客预约中国景点后需要打印纸质门票吗？",
          "中国の観光地は紙のチケット印刷が必要ですか？",
          "중국 관광지 입장 시 종이 티켓을 출력해야 하나요?"
        ),
        a: t4(
          "No. Almost all major attractions and high-speed trains link electronic tickets directly to your passport number—simply bring your physical original passport to scan at the entrance gate.",
          "不需要。中国绝大多数景区和高铁均将电子票直接绑定护照号，入园/进站时只需携带护照原件刷证或走人工核验通道即可。",
          "不要です。ほとんどの観光地・新幹線はパスポート番号に電子チケットが紐付いているため、当日はパスポート原本を持参してゲートで提示してください。",
          "아니요. 대부분 여권 번호에 전자 티켓이 연동되므로 실물 여권 원본만 지참해 입구에서 스캔하면 바로 입장할 수 있습니다."
        ),
      },
    ],
  },
  "esim-calculator": {
    answerSummary: t4(
      "Trip.com China eSIM (2026) and Singapore-routed international roaming eSIMs let you use Google, Instagram, YouTube, WhatsApp, LINE, and KakaoTalk in China with zero VPN—far more reliable than hotel Wi-Fi (which blocks overseas apps) or consumer VPNs like NordVPN. Buy enough data upfront (many eSIMs cannot top up mid-trip) and keep your home SIM ON with Data Roaming OFF for free bank 2FA SMS.",
      "推荐 Trip.com 中国 eSIM 等新加坡路由国际漫游 eSIM，落地免翻墙直连 Google、Instagram、YouTube、LINE、KakaoTalk，远比酒店 Wi-Fi（默认屏蔽海外 App）或不稳定欧美 VPN 可靠；部分 eSIM 不支持中途续费请一次买足余量，并保持主号开启国际短信（关闭数据漫游）收银行 2FA 验证码。",
      "Trip.com 中国 eSIM などのシンガポール経由ローミングeSIM（またはahamo 30GB無料）なら、VPN不要でLINE・Google・Instagram・YouTubeがそのまま繋がります。ホテルWi-Fiは海外アプリが遮断され、NordVPN等も不安定なためeSIMを主軸にし、主回線はデータローミングOFFで銀行SMS認証だけ受信しましょう。",
      "트립닷컴 중국 eSIM 등 싱가포르 라우팅 로밍 eSIM을 쓰면 VPN 없이 카카오톡·구글·인스타·유튜브가 바로 연결됩니다. 호텔 Wi-Fi는 해외 앱을 차단하고 NordVPN 등 일반 VPN은 자주 끊기므로, 넉넉한 용량의 로밍 eSIM을 메인으로 쓰고 한국 유심은 데이터 로밍 OFF로 은행 SMS 인증만 받으세요."
    ),
    faq: [
      {
        q: t4(
          "Is Trip.com China eSIM reliable in 2026, and why does hotel Wi-Fi break Google & Instagram?",
          "2026 年 Trip.com 中国 eSIM 好用吗？为什么连上酒店 Wi-Fi 海外 App 就打不开？",
          "2026年のTrip.com 中国 eSIMは安定していますか？ホテルWi-Fiに繋ぐとLINEが止まる理由は？",
          "2026년 트립닷컴 중국 eSIM은 잘 터지나요? 호텔 Wi-Fi 연결 시 카톡·인스타가 끊기는 이유는?"
        ),
        a: t4(
          "Yes—Trip.com China eSIM routes traffic through Singapore/overseas gateways so Google, Instagram, YouTube, WhatsApp, LINE, and KakaoTalk work natively without a VPN. Chinese hotel Wi-Fi sits behind the local firewall, so connecting immediately drops those apps; switch Wi-Fi OFF when using overseas apps, and buy a generous data tier since many travel eSIMs cannot be topped up mid-trip.",
          "非常好用！Trip.com 中国 eSIM 走新加坡等境外漫游路由，免翻墙直连 Google、Instagram、YouTube、LINE 和 KakaoTalk。中国酒店 Wi-Fi 无翻墙能力，连上就会断掉海外 App；用海外 App 时直接关闭 Wi-Fi 走 eSIM，并建议一次买足流量余量（部分 eSIM 不支持中途续充）。",
          "はい。Trip.com 中国 eSIMはシンガポール等の海外ゲートウェイ経由で通信するため、VPNなしでLINE・Google・Instagram・YouTubeが使えます。一方ホテルWi-Fiは中国国内回線のため接続すると即座に遮断されます。海外アプリ利用時はWi-Fiを切り、途中チャージ不可に備えて余裕ある容量を選びましょう。",
          "네, 트립닷컴 중국 eSIM은 싱가포르 등 해외 라우팅을 통해 VPN 없이 카카오톡·구글·인스타·유튜브가 바로 작동합니다. 반면 중국 호텔 Wi-Fi는 현지 방화벽이 적용되어 연결 즉시 해외 앱이 차단되므로, Wi-Fi를 끄고 eSIM을 유지하며 중도 충전 불가에 대비해 넉넉한 용량을 구매하세요."
        ),
      },
      {
        q: t4(
          "Should I buy a China roaming eSIM or a VPN for a short trip?",
          "去中国短期旅游应该买漫游 eSIM 还是 VPN？",
          "短期の中国旅行はローミングeSIMとVPNのどちらが良いですか？",
          "단기 중국 여행에는 로밍 eSIM과 VPN 중 무엇이 더 좋은가요?"
        ),
        a: t4(
          "A Singapore-routed international roaming eSIM is far more reliable for trips under 30 days because roaming traffic exits outside Mainland China natively without getting throttled or blocked like consumer VPN apps.",
          "30 天以内短期旅游强烈首选新加坡路由国际漫游 eSIM：漫游流量原生回传境外网关，落地开机即连，不会被限速或断连，稳定性远胜普通 VPN。",
          "30日以内の短期旅行なら国際ローミングeSIM（またはahamo等のキャリアローミング）が圧倒的に安定します。一般的なVPNは現地で接続不安定になりやすいため、eSIMを主軸にするのが確実です。",
          "30일 이내 여행이라면 해외 로밍 eSIM 또는 한국 통신사 로밍이 훨씬 안정적입니다. 일반 VPN은 현지에서 자주 끊기므로 로밍 eSIM을 메인으로 준비하세요."
        ),
      },
      {
        q: t4(
          "How much mobile data do I need per day in China?",
          "在中国旅游每天大概需要多少手机流量？",
          "中国旅行では1日あたり何GBくらいのデータ容量が必要ですか？",
          "중국 여행 시 하루에 모바일 데이터를 얼마나 쓰나요?"
        ),
        a: t4(
          "Light users (maps, Alipay, messaging) use ~0.8–1 GB/day; typical tourists uploading photos and Reels use ~1.5–2 GB/day; heavy video/hotspot users need 3 GB+/day. Always install your eSIM on Wi-Fi before departure.",
          "轻度使用（地图、支付宝、聊天）约 0.8–1 GB/天；常规游客（含刷社交媒体和传图）约 1.5–2 GB/天；重度视频或开热点建议 3 GB+/天。务必在出发前联网安装好 eSIM。",
          "地図・決済・連絡中心なら1日0.8〜1GB、SNS投稿や写真共有込みなら1.5〜2GB、動画視聴やテザリング併用なら3GB以上が目安です。必ず出発前にeSIMをインストールしておきましょう。",
          "지도·결제·메신저 위주면 하루 0.8~1GB, 사진·SNS 업로드 포함 시 1.5~2GB, 영상·핫스팟 사용 시 3GB 이상이 적당합니다. 반드시 출국 전 Wi-Fi에서 eSIM을 설치하세요."
        ),
      },
    ],
  },
  "china-metro-maps": {
    answerSummary: t4(
      "China operates 49+ urban metro networks with fares typically ¥2–¥12 ($0.30–$1.65). Beijing (27 lines), Shanghai (20 lines), Guangzhou (16 lines), Shenzhen (17 lines), and Hong Kong MTR accept contactless foreign Visa/Mastercard tap-to-ride directly at turnstiles. In all other cities (including Chengdu, Chongqing, Xi'an & Hangzhou), activate the free Alipay Transport Metro QR code in 10 seconds.",
      "中国已有 49+ 座城市开通地铁，常规票价 ¥2–¥12。北京（27 线）、上海（20 线）、广州（16 线）、深圳（17 线）与香港港铁均支持闸机直接拍境外 Visa/Mastercard 实体卡进出站；成都、重庆、西安、杭州等其余城市只需在支付宝「出行」中 10 秒免费领乘车码即可扫码乘车。",
      "中国全土49都市以上の地下鉄運賃は2〜12元（約45〜250円）。北京（27路線）・上海（20路線）・広州（16路線）・深セン（17路線）・香港MTRは海外Visa/Mastercardのタッチ決済でそのまま乗車可能。成都・重慶・西安・杭州など他都市はAlipay交通QRを10秒で開通できます。",
      "중국 49개 이상 도시의 지하철 요금은 보통 2~12위안(약 400~2,400원)입니다. 베이징(27개)·상하이(20개)·광저우(16개)·선전(17개)·홍콩 MTR은 해외 Visa/Mastercard 컨택리스 태그 승차를 지원하며, 청두·충칭·시안·항저우 등 나머지 도시는 알리페이 교통 QR을 10초 만에 무료 개통해 탑승합니다."
    ),
    faq: [
      {
        q: t4(
          "Which Chinese cities allow foreign Visa and Mastercard tap-to-ride on the metro?",
          "中国哪些城市的地铁支持直接拍境外 Visa/Mastercard 卡进站？",
          "中国のどの都市の地下鉄で海外Visa/Mastercardタッチ決済が使えますか？",
          "중국 어느 도시 지하철에서 해외 Visa/Mastercard 태그 승차가 되나요?"
        ),
        a: t4(
          "Beijing (all 27 lines + Capital & Daxing Airport Express), Shanghai (all 20 lines), Guangzhou, Shenzhen, and Hong Kong MTR accept contactless foreign Visa/Mastercard directly at gates—tap the same card on entry and exit.",
          "北京（全网 27 线含首都/大兴双机场线）、上海（全网 20 线）、广州、深圳及香港港铁均支持进出闸机直接拍同一张境外非接 Visa/Mastercard 实体卡。",
          "北京（全27路線＋空港線）、上海（全20路線）、広州、深セン、香港MTRで海外非接触Visa/Mastercardが使えます。入出場とも同じカードをタッチしてください。",
          "베이징(전 노선+공항철도), 상하이(전 노선), 광저우, 선전, 홍콩 MTR에서 해외 비접촉 Visa/Mastercard 태그 승차가 가능합니다. 승하차 시 동일한 카드를 태그하세요."
        ),
      },
      {
        q: t4(
          "Which map app works best on iPhone in China, and what if my phone dies at a subway exit gate?",
          "iPhone 在中国用什么地图最准？地铁出站没网/没电出不去怎么办？",
          "中国のiPhoneナビはAppleマップが正確ですか？改札で圏外・充電切れの対処法は？",
          "중국 아이폰 지도는 애플 지도가 정확한가요? 지하철 개찰구에서 배터리 방전 시 대처법은?"
        ),
        a: t4(
          "Inside Mainland China, iPhone's built-in Apple Maps automatically switches to Amap (AutoNavi) high-precision data with zero GPS offset (unlike Google Maps). If your phone loses signal or battery at a subway exit gate, walk to the staffed Service Booth (客服中心), show your passport and boarding station, and pay the fare manually to exit.",
          "iPhone 在中国境内打开自带 Apple Maps 会自动切换为高德地图精准数据（零坐标偏移，远胜 Google Maps）。若出地铁闸机时断网或没电，直接去旁边的「人工客服中心」出示护照说明进站站名补票即可出站。",
          "中国本土ではiPhone標準のAppleマップが自動で高徳地図（Amap）の高精度データ（日本語・中国語対応）に切り替わるため、ずれるGoogleマップより圧倒的に正確です。改札で圏外・充電切れ時は有人窓口（客服中心）でパスポートと乗車駅を伝えればすぐ精算・出場できます。",
          "중국 본토에서는 아이폰 기본 Apple 지도가 자동으로 고덕지도(Amap) 고정밀 데이터로 전환되어 구글 지도처럼 GPS가 어긋나지 않습니다. 개찰구에서 인터넷이 끊기거나 배터리가 방전되면 옆 유인 안내소(客服中心)에서 여권과 탑승역을 보여주고 정산 후 나가면 됩니다."
        ),
      },
      {
        q: t4(
          "Do all Chinese subways have security X-ray checks?",
          "坐中国地铁都要过安检吗？",
          "中国の地下鉄は毎回荷物検査がありますか？",
          "중국 지하철은 탈 때마다 보안 검색을 하나요?"
        ),
        a: t4(
          "Yes. Every backpack, handbag, and suitcase must pass through the X-ray belt before entering turnstiles, and water bottles may require a quick sip or scanner check. Allow an extra 2–3 minutes at busy stations.",
          "是的。所有背包、手提包和行李箱进闸前均须过 X 光安检机，水杯可能需要试喝或过液检仪，大站高峰期建议预留 2–3 分钟。",
          "はい。すべてのバッグ・スーツケースは改札前にX線検査に通す必要があり、飲み物の確認を求められることもあります。混雑駅では2〜3分余裕を見ておきましょう。",
          "네. 모든 가방과 캐리어는 개찰구 진입 전 X선 검색대를 통과해야 하며, 음료 확인을 요청받을 수 있습니다. 혼잡 시간대에는 2~3분 여유를 두세요."
        ),
      },
    ],
  },
  "packing-checklist": {
    answerSummary: t4(
      "Complete 5 essential steps 72 hours before flying to China: (1) verify 30-day visa-free or 240h transit rules, (2) link 2 foreign cards to Alipay & WeChat Pay with passport verification, (3) install a Singapore-routed roaming eSIM before takeoff, (4) fill out the online China Arrival Card within 24–72h, and (5) verify your power bank has a China CCC mark if flying domestic.",
      "飞往中国前 72 小时必做 5 件事：（1）核验 30 天免签或 240 小时过境条件；（2）用护照完成支付宝与微信实名并绑定 2 张外卡；（3）行前在 Wi-Fi 下安装好新加坡路由漫游 eSIM；（4）填报电子入境卡；（5）如乘国内航班，核查充电宝是否具备中国 CCC 认证标志。",
      "中国出発72時間前までに必須の5ステップ：（1）30日ビザ免除等の入国条件確認、（2）Alipay・WeChatPayのパスポート認証＆カード2枚登録、（3）シンガポール経由eSIMの事前設定、（4）オンライン入国カード事前入力、（5）国内線搭乗時はCCC認証モバイルバッテリー確認。",
      "중국 출국 72시간 전 필수 5단계: (1) 30일 무비자 입국 조건 확인, (2) 알리페이·위챗페이 여권 인증 및 카드 2장 등록, (3) 로밍 eSIM 사전 설치, (4) 온라인 입국카드 작성, (5) 중국 국내선 탑승 시 CCC 인증 보조배터리 확인."
    ),
    faq: [
      {
        q: t4(
          "What should I set up BEFORE boarding my flight to China?",
          "登机去中国前哪些软件必须提前装好？",
          "中国行きの飛行機に乗る前に必ず入れておくべきアプリは？",
          "중국행 비행기 탑승 전에 꼭 미리 설치해야 할 앱은?"
        ),
        a: t4(
          "Install and verify Alipay, WeChat, AMap Global (or Apple Maps), Trip.com, a translation app with offline Chinese packs, and your roaming eSIM before departure—Google Play and foreign SMS verification are harder once inside China.",
          "出发前务必装好并实名认证支付宝、微信、高德地图国际版、Trip.com、离线翻译包及漫游 eSIM——落地后访问 Google Play 或收海外短信验证码会麻烦得多。",
          "Alipay、WeChat、高徳地図（AMap）、Trip.com、オフライン翻訳パック、ローミングeSIMは必ず日本にいる間に設定してください。現地ではGoogle PlayやSMS認証で詰まりやすくなります。",
          "알리페이, 위챗, 고덕지도(AMap), 트립닷컴, 오프라인 번역팩, 로밍 eSIM은 반드시 출국 전 한국에서 설치·인증까지 완료하세요."
        ),
      },
      {
        q: t4(
          "Do I still need to carry RMB cash in China in 2026?",
          "2026 年去中国还需要带人民币现金吗？",
          "2026年の中国旅行でも現金（人民元）は必要ですか？",
          "2026년 중국 여행에서도 위안화 현금이 필요한가요?"
        ),
        a: t4(
          "Yes—carry ¥300–¥500 (~$45–$70) in small bills as emergency backup for street stalls using personal QR codes, rural temples, or temporary card-network outages.",
          "需要——建议随身备 ¥300–¥500 小额人民币现金，以备只支持个人收款码的街边摊、偏远景区或临时刷卡风控时兜底。",
          "はい。個人QRしか使えない屋台や通信トラブル時の予備として、300〜500元（約6,300〜10,500円）ほどの現金を持っておくと安心です。",
          "네. 개인 QR만 받는 노점이나 카드 결제 오류 대비용으로 300~500위안(약 6만~10만 원) 정도 소액 현금을 챙기세요."
        ),
      },
    ],
  },
  "allergy-card": {
    answerSummary: t4(
      "Create an offline full-screen Chinese food allergy & dietary card (including no chicken feet/offal/organs, less oil & mild spice, peanut, nut, shellfish, gluten, dairy, and cilantro) plus a bubble tea order builder—saved as high-res PNG for zero-signal restaurants. Tip: most Chinese cafes & restaurants use table QR ordering via Alipay/WeChat rather than counter ordering.",
      "一键生成离线全屏中文食物过敏与饮食忌口大字卡（含不要鸡爪/内脏/动物器官、少油微辣、花生/坚果/海鲜/麸质/乳糖/素食/不要香菜）及奶茶点单卡，支持 PNG 存图。提醒：中国咖啡店与餐厅大多扫码桌角二维码点单，别在柜台干等。",
      "ピーナッツ・そば・甲殻類アレルギーに加え、「鶏の足・内臓（モツ）抜き」「油少なめ・辛さ控えめ」「パクチー抜き」やドリンク注文用の中国語大文字カードを作成しPNG保存できます。中国のカフェ・食堂はレジではなくテーブルQR注文が基本です。",
      "땅콩·갑각류·메밀 알레르기부터 '닭발·내장 제외', '기름 적게·안 맵게', 고수 빼기 및 밀크티 주문용 중국어 전체화면 카드를 생성해 PNG로 저장하세요. 중국 식당·카페 대부분은 카운터가 아닌 테이블 모서리 QR 코드로 주문합니다."
    ),
    faq: [
      {
        q: t4(
          "How do I ask for no chicken feet, offal, or organs on a China allergy card, and how does QR ordering work?",
          "怎么用中文卡片告诉餐厅不要鸡爪/内脏？中国餐厅怎么扫码点单？",
          "中国で鶏の足・内臓抜きを伝える方法と、テーブルQR注文のコツは？",
          "중국 식당에서 닭발·내장 제외를 알리는 방법과 중국 식당 QR 주문 방법은?"
        ),
        a: t4(
          "Tick 'No chicken feet, offal or organs' above to generate bold Chinese text ('请不要放鸡爪、内脏或动物器官，谢谢！') with Pinyin. Also remember most Chinese cafes and restaurants do NOT take counter orders—sit down and scan the table corner QR code with Alipay or WeChat (built-in translate) to order.",
          "在上方勾选「不要鸡爪、内脏或动物器官」即可生成超大号中文警示卡与拼音。另外中国咖啡店和餐厅大多无柜台点单，别在柜台干等，落座后用支付宝/微信扫桌角二维码即可点餐付款。",
          "上で「鶏の足・内臓（モツ）抜き」を選ぶと中国語大文字カードが生成されます。また多くのカフェ・食堂はレジ対面注文がないため、着席してテーブル角のQRコードをAlipay/WeChatでスキャンして注文しましょう。",
          "위에서 '닭발·내장 제외'를 선택하면 큰 글씨 중국어 카드가 즉시 생성됩니다. 또한 중국 식당·카페는 카운터 대면 주문을 받지 않는 곳이 많으므로 자리에 앉아 테이블 모서리 QR 코드를 알리페이·위챗으로 스캔해 주문하세요."
        ),
      },
      {
        q: t4(
          "Why is a written Chinese allergy card critical in China?",
          "为什么外国游客在中国吃饭最好带一张中文过敏大字卡？",
          "中国旅行で中国語のアレルギー提示カードが重要な理由は？",
          "중국 식당에서 중국어 알레르기·향신료 제외 카드가 필수인 이유는?"
        ),
        a: t4(
          "Peanut oil, sesame oil, soy sauce (containing wheat/gluten), oyster sauce, and pork/chicken broth are widely used in Chinese cooking even in vegetable dishes. A bold Chinese card shown directly to the chef prevents dangerous misunderstandings.",
          "中餐常隐含花生油、香油、含麸质酱油、蚝油以及高汤/猪油，哪怕看似素菜也可能含有过敏原。直接给后厨看大字中文警示卡最安全。",
          "中華料理では野菜料理でもピーナッツ油・ごま油・オイスターソース・鶏ガラスープ・ラード等が使われることが多く、口頭より中国語の大文字カードを調理スタッフへ見せる方が確実です。",
          "중국 요리는 채소 볶음에도 땅콩기름·굴소스·육수·고수·향신료가 흔히 들어가므로, 번역기보다 큰 글씨 중국어 카드를 직원·주방에 바로 보여주는 것이 가장 확실합니다."
        ),
      },
      {
        q: t4(
          "Can I use these allergy and drink cards without internet?",
          "没有网络的时候能用这些过敏卡和点单卡吗？",
          "ネットが繋がらない場所でもアレルギーカードは使えますか？",
          "인터넷이 안 되는 식당에서도 알레르기·음료 카드를 쓸 수 있나요?"
        ),
        a: t4(
          "Yes—tap the Save as PNG button before your trip to save the generated card directly to your Apple Photos / Android Gallery for 100% offline access.",
          "可以——出发前点击「保存图片 (PNG)」即可存入手机相册，落地无网时直接从相册打开展示。",
          "はい。出発前に「画像として保存」ボタンを押してスマホの写真フォルダに保存しておけば、電波がない店内でも即表示できます。",
          "네. '이미지로 저장' 버튼으로 스마트폰 갤러리에 PNG 이미지로 저장해 두면 오프라인 상태에서도 즉시 띄워 보여줄 수 있습니다."
        ),
      },
    ],
  },
  "rescue-cards": {
    answerSummary: t4(
      "China's official emergency hotlines are 110 (Police), 120 (Ambulance), 119 (Fire), 12345 (City 24/7 Multilingual Hotline), and 12367 (NIA 24/7 Immigration Hotline in English & more). This page combines one-tap tel: emergency dialing, an OTC Chinese pharmacy medicine matcher (Ibuprofen, Acetaminophen, Smecta, Antacids), and 10 offline full-screen Chinese rescue cards.",
      "中国官方紧急热线：110（报警）、120（急救）、119（火警）、12345（24 小时市民多语种热线）、12367（国家移民管理局 24 小时多语种热线）。本页集成一键拨号、中国药店常见非处方药（布洛芬/泰诺林/蒙脱石散/抗过敏药）中英日韩对照及 10 张全屏离线中文求助卡。",
      "中国の公式緊急番号は110（警察）・120（救急）・119（消防）・12345（市民多言語相談）・12367（出入国管理局24時間英語窓口）。ワンタップ発信に加え、現地薬局の市販薬対照表と10種類の全画面中国語SOSカードをオフラインPNG保存できます。",
      "중국 공식 긴급번호는 110(경찰), 120(구급), 119(화재), 12345(시민 다국어 상담), 12367(출입국관리국 24시간 다국어 핫라인)입니다. 원탭 전화 연결, 현지 약국 상비약(타이레놀·부루펜·스멕타·지르텍) 매칭 및 10가지 전체화면 중국어 긴급 카드를 제공합니다."
    ),
    sourceLabel: t4("NIA 12367 & China Emergency Services", "中国移民管理局 12367 与官方急救热线", "中国国家移民管理局12367・公式緊急窓口", "중국 출입국관리국 12367 공식 핫라인"),
    sourceUrl: "https://en.nia.gov.cn/",
    faq: [
      {
        q: t4(
          "Do China's 110 police or 12367 immigration hotlines have English/multilingual operators?",
          "拨打中国 110 或 12367 有英语/外语接听员吗？",
          "中国の110番や12367番は英語や日本語が通じますか？",
          "중국 110번이나 12367번에 전화하면 한국어나 영어가 통하나요?"
        ),
        a: t4(
          "12367 (NIA Immigration) operates 24/7 with dedicated English (and multilingual) queues. For 110/120 in major cities like Beijing and Shanghai, say 'English' or show our full-screen Chinese card to a nearby local or hotel front desk to call on your behalf.",
          "12367（移民管理局热线）提供 24 小时中英文及多语种服务；大城市 110/120 可尝试说明语种，最快的办法仍是把本页全屏中文求助卡给身旁路人或酒店前台帮忙拨打并报定位。",
          "12367（出入国管理局）は24時間英語等に対応しています。110/120は主要都市で英語対応がありますが、本ページの全画面中国語カードをホテルフロントや周囲の人に提示して電話してもらうのが最も確実です。",
          "12367(출입국관리국)은 24시간 영어 등 다국어 상담을 지원합니다. 110/120 연결 시에는 본 페이지의 전체화면 중국어 카드를 호텔 프런트나 주변인에게 보여주고 대신 신고·위치 전달을 부탁하는 것이 가장 빠릅니다."
        ),
      },
      {
        q: t4(
          "Can foreigners buy OTC fever or stomach medicine at a Chinese pharmacy?",
          "外国人在中国药店买退烧药或肠胃药需要处方吗？",
          "中国の薬局で解熱鎮痛薬や胃腸薬は処方箋なしで買えますか？",
          "중국 약국에서 해열제나 배탈약을 처방전 없이 살 수 있나요?"
        ),
        a: t4(
          "Yes. Plain Ibuprofen (布洛芬), Acetaminophen (对乙酰氨基酚), Montmorillonite diarrhea powder (蒙脱石散), antacids, and Loratadine allergy tablets are OTC. Bring your passport only if buying compound cold medicines containing pseudoephedrine.",
          "不需要处方。单方布洛芬、对乙酰氨基酚、蒙脱石散、抗酸胃药和氯雷他定均为非处方药（OTC）；仅购买含伪麻黄碱的复方感冒药时需登记护照。",
          "はい。単剤のイブプロフェン（布洛芬）、アセトアミノフェン（对乙酰氨基酚）、下痢止め（蒙脱石散）、胃薬、抗アレルギー薬は処方箋不要です（一部総合感冒薬のみパスポート提示が必要）。",
          "네. 단일 성분 이부프로펜(布洛芬), 아세트아미노펜(对乙酰氨基酚), 지사제(蒙脱石散), 제산제, 항히스타민제는 처방전 없이 구매 가능합니다(일부 복합 감기약만 여권 제시 필요)."
        ),
      },
    ],
  },
  "powerbank-airport": {
    answerSummary: t4(
      "China domestic flights strictly enforce the CAAC China CCC certification rule: power banks MUST have a clear oval CCC logo and be ≤ 100 Wh (≈ 27,000 mAh at 3.7V) in carry-on luggage only. Overseas power banks with only CE/FCC/UL/PSE/KC marks are allowed on international arrivals and high-speed trains, but are confiscated at China domestic flight security.",
      "中国民航局（CAAC）对国内航班严格执行充电宝 3C（CCC）认证规定：必须清晰标注椭圆形中国 CCC 标志且额定能量 ≤ 100 Wh（3.7V 约 27,000 mAh），仅限随身携带禁止托运。仅印有 CE/FCC/UL/PSE/KC 标志的海外充电宝可坐国际入境航班与高铁，但国内航班安检将被扣留。",
      "中国国内線の保安検査では中国CCC認証マーク（楕円ロゴ）と100Wh以下（3.7V換算約27,000mAh）の表記が必須（手荷物のみ、預け入れ不可）。日本のPSEマークのみのバッテリーは国際線到着や新幹線はOKですが、中国国内線では没収されます。",
      "중국 국내선 항공 보안검색에서는 타원형 중국 CCC 인증 마크와 100Wh 이하(3.7V 기준 약 27,000mAh) 표기가 필수이며 기내 수하물로만 반입 가능합니다. 한국 KC 인증만 있는 보조배터리는 국제선 입국 및 고속철도는 가능하지만 중국 국내선에서는 압수됩니다."
    ),
    sourceLabel: t4("Civil Aviation Administration of China (CAAC)", "中国民用航空局 (CAAC)", "中国民用航空局 (CAAC)", "중국 민용항공국 (CAAC)"),
    faq: [
      {
        q: t4(
          "How do I convert mAh to Wh for China airport security?",
          "充电宝的 mAh 怎么换算成机场安检看的 Wh（瓦时）？",
          "モバイルバッテリーのmAhをWhに換算する計算式は？",
          "보조배터리 mAh를 중국 공항 기준 Wh로 어떻게 계산하나요?"
        ),
        a: t4(
          "Use the formula Wh = (mAh × Voltage) ÷ 1000. Standard lithium-ion batteries use 3.7V, so 10,000 mAh = 37 Wh and 20,000 mAh = 74 Wh (both safely under the 100 Wh limit).",
          "公式为 Wh =（mAh × 标称电压 V）÷ 1000。常规锂电池按 3.7V 计算：10,000 mAh = 37 Wh，20,000 mAh = 74 Wh，均安全低于 100 Wh 上限。",
          "計算式は「Wh ＝ mAh × 電圧（通常3.7V） ÷ 1000」です。10,000mAh＝37Wh、20,000mAh＝74Whとなり100Wh上限以内です（ただし国内線はCCCロゴ必須）。",
          "공식은 Wh = (mAh × 전압 3.7V) ÷ 1000입니다. 10,000mAh는 37Wh, 20,000mAh는 74Wh로 100Wh 이하입니다(단, 중국 국내선은 CCC 마크 필수)."
        ),
      },
      {
        q: t4(
          "Does China high-speed rail check for the CCC power bank logo, and what if airport security stops mine?",
          "中国高铁查充电宝 3C（CCC）标志吗？机场安检被拦怎么寄走？",
          "中国新幹線はモバイルバッテリーのCCCマークを審査しますか？空港で止められた時の対処は？",
          "중국 고속철도도 보조배터리 CCC 마크를 검사하나요? 공항에서 걸렸을 때 해결법은?"
        ),
        a: t4(
          "No—China high-speed trains (HSR) do NOT check for the CCC logo (any clearly labeled power bank ≤ 100 Wh passes). If stopped at a China domestic airport security checkpoint, use the paid courier desk beside security (~¥20 RMB) to mail it to your Chinese hotel, or rent shared power banks via Alipay everywhere in China.",
          "不查！中国高铁只看容量 ≤ 100 Wh 且标识清晰，不查 CCC 标志。若在国内航班机场安检被拦，可在安检旁付费快递柜台（约 ¥20）寄往中国酒店或朋友地址，落地后随时用支付宝租共享充电宝或买带 CCC 标的国产电源。",
          "いいえ、中国高速鉄道（新幹線）ではCCCマークは審査されません（100Wh以下・表記鮮明ならOK）。中国国内線の空港保安検査で止められた場合は、横の宅配カウンター（約20元）で中国のホテルへ郵送するか、現地でAlipayシェアバッテリーを利用しましょう。",
          "아니요! 중국 고속철도(HSR)는 CCC 마크를 검사하지 않으며 100Wh 이하·선명한 표기면 통과합니다. 중국 국내선 공항 보안검색에서 걸렸다면 옆 유료 택배 카운터(약 20위안)로 중국 호텔에 보내거나 현지에서 알리페이 공유 보조배터리를 대여하세요."
        ),
      },
      {
        q: t4(
          "Where can I buy a CCC-certified power bank in China if I have a domestic flight?",
          "如果要在国内飞其他城市，去哪里买带 CCC 标的充电宝最方便？",
          "中国国内線に乗る場合、CCC認証モバイルバッテリーはどこで買えますか？",
          "중국 국내선을 타야 한다면 CCC 인증 보조배터리는 어디서 사나요?"
        ),
        a: t4(
          "Any Xiaomi Store (小米之家), Apple Store, or major shopping mall electronics store sells CCC-certified 10,000–20,000 mAh power banks for ¥79–¥149 (~$11–$21), or rent shared power banks inside Alipay/WeChat.",
          "落地后在任意「小米之家」、大型商场数码店花 ¥79–¥149 即可买到带正规 CCC 标的充电宝；如果只在市内玩，也可直接用支付宝/微信扫码租街边共享充电宝。",
          "現地のXiaomiショップ（小米之家）や大型ショッピングモールで79〜149元（約1,650〜3,100円）で手軽に購入できます。市内観光のみなら街中のレンタルバッテリーも便利です。",
          "현지 샤오미 매장(小米之家)이나 대형 쇼핑몰에서 79~149위안(약 15,000~28,000원)에 정품 CCC 인증 보조배터리를 쉽게 구매할 수 있습니다."
        ),
      },
    ],
  },
  "tax-refund-calculator": {
    answerSummary: t4(
      "Under China's upgraded 2025–2026 Departure Tax Refund policy, foreign visitors who spend at least ¥200 (~$28) at the same Tax-Free store on the same day receive a net ~9% refund (11% VAT minus ~2% agency fee; 8% VAT goods net ~6%). Cash refunds up to ¥20,000 are available, and 'Refund-upon-Purchase' (即买即退) lets you claim cash immediately inside major malls.",
      "按中国最新离境退税升级政策，境外旅客同一天在同一家退税商店消费满 ¥200 即可申请离境退税：13% 税率商品退税率 11%（扣约 2% 手续费实得约 9%），现金退税上限提升至 ¥20,000，北京、上海、广州、成都等核心商圈支持「即买即退」现场领现。",
      "中国の最新免税制度では、同日・同一免税店で200元（約4,200円）以上購入すると免税対象となり、標準税率品は実質約9%（還付率11%−手数料約2%）が戻ります。現金還付上限は20,000元まで拡大され、主要都市モールでは「即時免税（即買即退）」も利用できます。",
      "중국 최신 택스리펀 정책에 따라 같은 날 동일 면세 매장에서 200위안(약 38,000원) 이상 구매 시 환급 대상이 되며, 일반 품목은 실질 약 9%(환급률 11% - 대행 수수료 약 2%)를 돌려받습니다. 현금 환급 한도는 20,000위안이며 주요 쇼핑몰에서 '즉시 환급(即买即退)'도 가능합니다."
    ),
    sourceLabel: t4("State Taxation Administration of China", "国家税务总局离境退税政策", "中国国家税務総局 離境免税制度", "중국 국가세무총국 출국 세금환급 정책"),
    sourceUrl: "https://www.chinatax.gov.cn/",
    faq: [
      {
        q: t4(
          "What is the minimum purchase amount for China tax refund in 2026?",
          "2026 年中国离境退税的最低消费门槛是多少？",
          "2026年の中国免税（タックスリファンド）の最低購入金額はいくらですか？",
          "2026년 중국 택스리펀 최소 구매 금액은 얼마인가요?"
        ),
        a: t4(
          "¥200 RMB at the same participating Tax-Free store on the same calendar day (lowered from ¥500 in April 2025). Bring your physical passport when paying so the store can issue the Tax Refund Application Form.",
          "同一天在同一家退税商店满 ¥200 元即可（已由原先 ¥500 下调至 ¥200）。结账时务必出示护照原件请店员开具《离境退税申请单》。",
          "同日・同一免税店で200元以上です（従来の500元から引き下げられました）。会計時に必ずパスポート原本を提示して免税申請書を発行してもらってください。",
          "같은 날 동일 면세 매장에서 200위안 이상 구매 시 가능합니다(기존 500위안에서 인하). 결제 시 반드시 여권 원본을 제시해 세금환급 신청서를 발급받으세요."
        ),
      },
      {
        q: t4(
          "How does China's 'Refund-upon-Purchase' (即买即退) work?",
          "中国「即买即退」现场领退税怎么操作？",
          "中国の「即買即退（その場で即時免税）」の仕組みは？",
          "중국 '즉시 택스리펀(即买即退)'은 어떻게 이용하나요?"
        ),
        a: t4(
          "At participating malls, you place a temporary credit card pre-authorization and receive your RMB cash refund on the spot. When leaving China within the eligible period, have airport customs stamp your form to release the card hold automatically.",
          "在支持即买即退的大商场办理信用卡预授权担保后，即可当场领取人民币现金退税；离境时在机场海关核验盖章即可自动解除信用卡预授权。",
          "対応モールでクレジットカードの仮押さえ（事前承認）を行うと、その場で人民元現金を受け取れます。出国時に空港税関で商品と申請書を確認してもらえば仮押さえは自動解除されます。",
          "지원 쇼핑몰에서 신용카드 사전 승인 후 현장에서 바로 위안화 현금을 수령하고, 출국 시 공항 세관에서 물품과 서류를 확인받으면 카드 가승인이 자동 해제됩니다."
        ),
      },
    ],
  },
  "currency-converter": {
    answerSummary: t4(
      "Convert Chinese Yuan (CNY / RMB) to USD, EUR, GBP, JPY, KRW, AUD, CAD, HKD, and SGD with editable live rates and a real-world China price reference table (metro ¥3–10, coffee ¥15–35, casual meal ¥30–60, bullet train ¥150–553). Always compare card FX spreads and decline DCC conversion at ATMs and hotel terminals.",
      "一键双向换算人民币（CNY/RMB）与美元、韩元、日元、欧元、英镑、澳元、加元、港币及新元，内置中国高频旅行物价速查表（地铁 ¥3–10、咖啡 ¥15–35、正餐 ¥30–60、高铁 ¥150–553），支持手动微调当日汇率。",
      "人民元（CNY）と日本円（1元≒21円）・米ドル・韓国ウォン・ユーロ等をリアルタイム換算。地下鉄3〜10元、カフェ15〜35元、食事30〜60元、新幹線150〜553元など現地のリアル物価表も一目で確認できます。",
      "중국 위안화(CNY)와 한국 원화(1위안≒192원)·달러·엔화·유로 등을 실시간 양방향 환산합니다. 지하철 3~10위안, 카페 15~35위안, 식사 30~60위안, 고속철도 150~553위안 등 현지 물가 기준표도 함께 제공합니다."
    ),
    faq: [
      {
        q: t4(
          "Should I exchange RMB cash before flying or withdraw from an ATM in China?",
          "去中国旅游应该提前在国内换人民币，还是落地用 ATM 取现？",
          "人民元は日本で両替すべき？それとも中国現地のATMキャッシングがお得？",
          "위안화는 한국에서 환전해 갈까요, 중국 현지 ATM에서 뽑을까요?"
        ),
        a: t4(
          "Withdrawing ¥300–¥500 from a major bank ATM (Bank of China / ICBC) at the arrival airport using a zero-FX debit card (e.g. Wise, Charles Schwab, Travel Wallet) almost always beats airport currency exchange counters by 5%–10%.",
          "使用免海外取现费的借记卡（如 Wise、嘉信、Travel Wallet 等）在抵达机场的中国银行/工商银行 ATM 取 ¥300–¥500 零钱，汇率通常比机场人工换汇柜台划算 5%–10%。",
          "手数料の安いデビット/キャッシングカードで到着空港の中国銀行・工商銀行ATMから300〜500元引き出す方が、空港の両替窓口より5〜10%有利なことがほとんどです。",
          "트래블월렛·트래블로그 등 해외 수수료 무료 카드로 도착 공항 중국은행·공상은행 ATM에서 300~500위안을 인출하는 것이 공항 환전소보다 5~10% 유리합니다."
        ),
      },
      {
        q: t4(
          "Why does CNY use the ¥ symbol just like Japanese Yen?",
          "为什么人民币和日元都用 ¥ 符号？",
          "人民元と日本円はどちらも「¥」記号なのでどう見分ければいいですか？",
          "중국 위안화와 일본 엔화가 모두 ¥ 기호를 쓰는데 어떻게 구분하나요?"
        ),
        a: t4(
          "Both currencies share the ¥ glyph. In China, prices are written as ¥, RMB, or 元 (kuài in speech). On GoChinaDesk Japanese pages, we explicitly write 〇〇元 for RMB and 〇〇円 for JPY to eliminate confusion.",
          "人民币和日元通用 ¥ 符号；在中国本地常标为 ¥、RMB 或「元」。本站日语版已明确将人民币写作「元」、日元写作「円」避免混淆。",
          "どちらも「¥」を使うため混同しやすいですが、中国現地では「元」「RMB」「CNY」と表記されます。当サイトの日本語版では人民元を「元」、日本円を「円」と明確に区別しています。",
          "두 통화 모두 ¥ 기호를 쓰지만 중국 현지에서는 CNY, RMB, 元(위안)으로 표기합니다. 환산 시 1위안 ≈ 약 192원으로 계산하면 직관적입니다."
        ),
      },
    ],
  },
  "taxi-card": {
    answerSummary: t4(
      "Generate an offline high-contrast Chinese taxi address card ('请打表') PLUS a giant DiDi last 4 phone digits card (with Mandarin phone pronunciation where 1 = yāo) to show drivers when boarding. Remember: DiDi requires manual in-app payment after drop-off, choose Premier for smoke-free rides, and book a 6-seater MPV for 4 travelers with 4 large suitcases.",
      "一键生成高对比度全屏中文打车地址卡（含「请打表」）与滴滴上车「手机尾号 4 位」超大号报号卡（准确标注 1 读作 yāo），支持 PNG 离线保存。附 2026 滴滴实测避坑：下车须手动点支付、怕烟味选专车、4 人 4 大箱直接叫 6 座商务车。",
      "「请打表（メーター使用）」明記の中国語タクシー住所カードと、DiDi乗車時に必ず聞かれる「電話番号の下4桁」大文字・発音カード（1はyāo）を同時作成＆PNG保存。DiDi降車後の手動決済、禁煙の専車（Premier）、スーツケース4個時の6人乗り指定も解説。",
      "'请打表(미터기 사용)' 중국어 택시 주소 카드와 디디(DiDi) 탑승 시 기사님이 묻는 '휴대폰 뒷자리 4자리' 큰 글씨·발음 카드(1=야오 yāo)를 한 번에 생성하고 PNG로 저장하세요. 하차 후 수동 결제, 금연 프리미어 차량, 대형 캐리어 4개 시 6인승 호출 팁도 함께 제공합니다."
    ),
    faq: [
      {
        q: t4(
          "Why do DiDi drivers ask for the last 4 digits of my phone number in China, and how do I say them?",
          "中国滴滴司机上车为什么问手机尾号 4 位？数字 1 怎么读？",
          "中国のDiDi乗車時に電話番号の下4桁を聞かれる理由と中国語での読み方は？",
          "중국 디디 택시 탑승 시 휴대폰 전화번호 뒷자리 4자리를 묻는 이유와 발음은?"
        ),
        a: t4(
          "Drivers confirm the last 4 digits of your registered phone number to ensure they picked up the right passenger. In Chinese phone numbers, '1' is pronounced 'yāo' (not yī): 0=líng, 1=yāo, 2=èr, 3=sān, 4=sì, 5=wǔ, 6=liù, 7=qī, 8=bā, 9=jiǔ. Enter your 4 digits in the box above to flash them full-screen to your driver.",
          "滴滴司机核对手机尾号 4 位是为了确认没接错乘客。中国报手机号时数字 1 读作 yāo（幺）：0=líng, 1=yāo, 2=èr, 3=sān, 4=sì, 5=wǔ, 6=liù, 7=qī, 8=bā, 9=jiǔ。在上方输入尾号 4 位即可一键全屏给司机看。",
          "乗客間違いを防ぐための本人確認です。中国の電話番号では「1」を「yāo（ヤオ）」と読みます（0=líng, 1=yāo, 2=èr, 3=sān, 4=sì, 5=wǔ, 6=liù, 7=qī, 8=bā, 9=jiǔ）。上の入力欄に下4桁を入れれば全画面で運転手に見せられます。",
          "탑승객 본인 확인을 위해 디디 기사님이 반드시 뒷자리 4자리를 물어봅니다. 중국 전화번호에서 숫자 1은 '야오(yāo)'로 읽습니다(0=링, 1=야오, 2=얼, 3=산, 4=쓰, 5=우, 6=류, 7=치, 8=바, 9=지우). 위 입력창에 4자리를 넣으면 전체화면 카드로 바로 보여줄 수 있습니다."
        ),
      },
      {
        q: t4(
          "Can Chinese taxi drivers read English hotel names or Google Maps pins?",
          "中国出租车司机能看懂英文酒店名或 Google Maps 定位吗？",
          "中国のタクシー運転手は英語や日本語のホテル名・Googleマップを読めますか？",
          "중국 택시 기사님이 영문·한글 호텔 주소나 구글 지도를 볼 수 있나요?"
        ),
        a: t4(
          "Rarely. Always copy your hotel's Simplified Chinese name and street address from Trip.com, Booking.com, or Agoda before arrival and display it full-screen in Chinese characters (or order DiDi directly inside Alipay).",
          "极少能看懂。务必提前从 Trip.com/Booking/Agoda 复制酒店的简体中文全称和街道地址，生成大字中文卡给司机看，或在支付宝内直接用英文版滴滴打车。",
          "ほとんど読めません。事前にTrip.com・Booking・Agodaの予約画面からホテルの簡体字中国語住所をコピーして全画面提示するか、Alipay内のDiDi配車を使うのが確実です。",
          "대부분 읽지 못합니다. 출국 전 트립닷컴·아고다 예약 확인서에서 호텔 중국어 주소를 복사해 전체화면 카드로 보여주거나 알리페이 내 디디(DiDi)로 호출하세요."
        ),
      },
      {
        q: t4(
          "How do I avoid unlicensed airport taxi touts in China?",
          "在中国机场和高铁站如何避开黑车拉客？",
          "中国の空港や駅で白タク（違法タクシー）の客引きを避けるには？",
          "중국 공항·기차역에서 불법 호객 택시(헤이처)를 피하는 법은?"
        ),
        a: t4(
          "Ignore anyone inside the terminal offering a ride. Follow overhead signs to the official 'Taxi (出租车)' queue or the designated 'Ride-Hailing (网约车)' pickup zone for DiDi.",
          "无视航站楼/出站口内任何主动搭讪问“去哪”的人员，沿头顶指示牌前往官方「出租车 (Taxi)」排队区或「网约车 (Ride-Hailing)」上车点用滴滴叫车。",
          "到着ロビーで声をかけてくる客引きは完全に無視し、天井の案内板に従って公式「Taxi（出租车）」乗り場またはDiDi用の「网约车（配車アプリ）」乗り場へ向かってください。",
          "터미널 안에서 먼저 말을 거는 호객꾼은 무시하고, 표지판을 따라 공식 'Taxi(出租车)' 승강장이나 디디 전용 '网约车(호출차량)' 탑승 구역으로 이동하세요."
        ),
      },
    ],
  },
  "phrasebook": {
    answerSummary: t4(
      "Browse 30+ essential Chinese travel survival phrases across dining, payments, transport, hotels, shopping, and emergencies—each paired with large Chinese characters, Pinyin pronunciation, full-screen local show-cards, and 1-click PNG offline export for zero-signal moments.",
      "精选 30+ 句外国游客在中国最高频的生存短语（点餐、支付拆单、打车问路、酒店入住、砍价与求助），每句均配中文大字、拼音读法、一键全屏展示卡与 PNG 离线保存。",
      "食事・支払い・移動・ホテル・買い物・緊急時にすぐ使える中国語フレーズ30選以上を収録。中国語大文字・ピンイン読み方・ワンタップ全画面提示・PNGオフライン保存に対応しています。",
      "식당 주문·200위안 분할결제·교통·호텔·쇼핑·긴급 상황별 필수 중국어 회화 30선 이상을 제공합니다. 큰 글씨 중국어, 병음 발음, 원탭 전체화면 카드 및 PNG 오프라인 저장을 지원합니다."
    ),
    faq: [
      {
        q: t4(
          "Is English widely spoken in China outside international hotels?",
          "在中国除了国际五星酒店外，平时用英语沟通方便吗？",
          "中国ではホテル以外でも英語は通じますか？",
          "중국에서 호텔 외 일반 식당·택시에서도 영어가 통하나요?"
        ),
        a: t4(
          "Outside international 5-star hotels and airports, English proficiency is limited. Showing large Chinese text cards or using a real-time translation app (Alipay Translate, DeepL, Papago, or Apple Translate) is much faster than speaking English.",
          "除涉外五星酒店和机场外，日常街头与餐厅英语普及率较低。直接展示大字中文卡或使用实时翻译 App（支付宝翻译、Papago、苹果翻译）沟通效率高十倍。",
          "外資系ホテルや空港以外では英語が通じない場面がほとんどです。大文字の中国語カード提示や翻訳アプリ（Alipay翻訳・Apple翻訳・Papago）を使うとスムーズです。",
          "특급 호텔과 공항을 제외하면 영어가 잘 통하지 않습니다. 큰 글씨 중국어 카드를 보여주거나 파파고·알리페이 번역기를 활용하는 것이 훨씬 빠릅니다."
        ),
      },
      {
        q: t4(
          "How do I ask for 'no cilantro', 'no spice', or 'iced water' in China?",
          "在中国点餐怎么说不要香菜、完全不辣或要冰水？",
          "中国語で「パクチー抜き」「辛さなし」「冷たい水」はどう伝えますか？",
          "중국어로 고수 빼기, 안 맵게, 얼음물은 어떻게 말하나요?"
        ),
        a: t4(
          "Say 'bú yào xiāngcài' (不要香菜 — no cilantro), 'yìdiǎn là dōu bú yào' (一点辣都不要 — zero chili), and 'qǐng gěi wǒ bīngshuǐ' (请给我冰水 — iced water please), or tap any phrase above to show it full-screen.",
          "不要香菜（bú yào xiāngcài）、一点辣都不要（yìdiǎn là dōu bú yào）、请给我冰水（qǐng gěi wǒ bīngshuǐ），也可直接点上方卡片全屏展示给服务员。",
          "パクチー抜き＝不要香菜（ブーヤオ シャンツァイ）、完全辛味なし＝一点辣都不要、冷たい水＝冰水（ビンシュイ）。上のカードをタップして全画面表示できます。",
          "고수 빼주세요 = 不要香菜(부야오 샹차이), 전혀 안 맵게 = 一点辣都不要, 얼음물 = 冰水(빙수이). 위 카드를 탭해 전체화면으로 보여주세요."
        ),
      },
    ],
  },
  "app-checker": {
    answerSummary: t4(
      "Check 20+ global and regional apps (LINE, WhatsApp, KakaoTalk, Google Maps, Gmail, Instagram, TikTok, ChatGPT, PayPay, foreign banking apps) side-by-side on Singapore-routed roaming eSIM vs. Chinese local Wi-Fi, plus the 5 essential China backup apps (Alipay, WeChat, AMap Global, Apple Maps, DiDi) that work on any local connection.",
      "一键对比 20+ 款国际常用 App（WhatsApp、LINE、KakaoTalk、Google、Instagram、TikTok、ChatGPT、海外网银等）在「新加坡路由漫游 eSIM」与「中国本地 Wi-Fi」下的真实可用状态，避开香港 IP 屏蔽坑并附 5 款本地必备备用 App。",
      "LINE・PayPay・Yahoo! JAPAN・Googleマップ・Instagram・X・ChatGPTなど20以上の主要アプリを「シンガポール経由ローミングeSIM」と「現地Wi-Fi」で徹底比較。香港IPブロック対象や現地必須アプリ5選も網羅。",
      "카카오톡·네이버·구글 지도·인스타그램·틱톡·챗GPT·해외 은행 앱 등 20개 이상 앱의 '싱가포르 로밍 eSIM' vs '현지 Wi-Fi' 작동 여부를 한눈에 비교하고 홍콩 IP 차단 주의 앱과 중국 필수 대체 앱 5가지를 안내합니다."
    ),
    faq: [
      {
        q: t4(
          "Does Google Maps work accurately inside Mainland China?",
          "在中国大陆用 Google Maps 导航准吗？",
          "中国本土でGoogleマップのナビは正確に使えますか？",
          "중국 본토에서 구글 지도가 정확하게 작동하나요?"
        ),
        a: t4(
          "No. Even on a roaming eSIM, Google Maps lacks up-to-date Chinese metro/bus schedules and suffers from 100–500m GPS coordinate offset (GCJ-02). Use AMap Global (English/Japanese/Korean search) or Apple Maps (zero offset on iPhone) instead.",
          "不准。即便在漫游 eSIM 下能打开，Google Maps 的中国公交地铁数据也已陈旧且存在 100–500 米坐标偏移。请改用高德地图国际版（AMap Global）或 iPhone 苹果地图。",
          "正確ではありません。ローミングeSIMで開けても乗換情報が古くGPSが100〜500mずれます。高徳地図（AMap国際版）またはiPhoneのAppleマップをご利用ください。",
          "정확하지 않습니다. 로밍 eSIM으로 열려도 대중교통 정보가 오래되었고 GPS가 100~500m 어긋납니다. 고덕지도(AMap)나 아이폰 Apple 지도를 사용하세요."
        ),
      },
      {
        q: t4(
          "Why do ChatGPT and TikTok fail on some China eSIMs?",
          "为什么有些中国漫游 eSIM 打不开 ChatGPT 或 TikTok？",
          "一部の中国eSIMでChatGPTやTikTokが開けないのはなぜですか？",
          "일부 중국 eSIM에서 챗GPT나 틱톡이 안 열리는 이유는?"
        ),
        a: t4(
          "OpenAI (ChatGPT), Anthropic (Claude), and TikTok geo-block Hong Kong IP addresses. Choose an eSIM explicitly routed through Singapore, Japan, South Korea, or the US instead of a Hong Kong exit node.",
          "OpenAI（ChatGPT）、Anthropic（Claude）与 TikTok 均对香港 IP 实施地理屏蔽。购买漫游 eSIM 时请确认其网关路由为新加坡、日本、韩国或欧美 IP，避开香港 IP。",
          "ChatGPT・Claude・TikTokは香港IPを地域ブロックしています。eSIMを選ぶ際は香港経由ではなく、シンガポール・日本・米国経由のプランを選んでください。",
          "챗GPT·클로드·틱톡은 홍콩 IP를 지역 차단합니다. eSIM 구매 시 홍콩 라우팅이 아닌 싱가포르·한국·일본·미국 IP 라우팅 상품을 선택하세요."
        ),
      },
    ],
  },
  "chinese-dish-decoder": {
    answerSummary: t4(
      "Decode 64 iconic Chinese dishes with hilarious or misleading English menu names (such as 'Rolling Donkey' = sweet red-bean rice cake, 'Ants Climbing a Tree' = glass noodles with pork, 'Lion's Head' = braised pork meatball). Filter by strict vegetarian (no hidden meat broth/lard), no offal, non-spicy, or first-timer favorites, and open 1-click full-screen Chinese order cards.",
      "一键解码 64 道最容易让外国游客懵圈的中餐菜名（驴打滚、夫妻肺片、蚂蚁上树、鱼香肉丝、佛跳墙、狮子头等），支持按纯素无隐形肉汤、不含内脏、完全不辣、新手零踩雷筛选，并生成全屏中文点菜卡与 PNG 存图。",
      "「ロバの寝返り（驢打滾）」「ライオンの頭（獅子頭）」「木に登るアリ（螞蟻上樹）」など直訳が謎な中華料理64品を徹底解説。厳格菜食（隠し出汁なし）・内臓なし・辛くない料理で絞り込み、そのまま指差し注文できる全画面カードを作成できます。",
      "'구르는 당나귀(뤼다군)', '사자 머리(스쯔터우)', '나무에 오르는 개미' 등 직역이 헷갈리는 대표 중국 요리 64가지를 해독해 드립니다. 순수 채식·내장 제외·안 매운 요리 필터와 전체화면 주문 카드 PNG 저장을 지원합니다."
    ),
    faq: [
      {
        q: t4(
          "Are vegetable dishes in China always strictly vegetarian?",
          "中国餐厅的素菜就一定是纯素吗？",
          "中国のレストランの野菜料理は完全にベジタリアン対応ですか？",
          "중국 식당의 채소 요리는 모두 완전한 채식인가요?"
        ),
        a: t4(
          "Not always. Many vegetable dishes (like mapo tofu, green beans, or braised eggplant) are stir-fried with minced pork, lard, oyster sauce, or chicken bouillon. Use our 'Strict Veg (No Hidden Broth)' filter and Chinese allergy/dietary card to confirm.",
          "不一定。很多看似素菜的菜品（如麻婆豆腐、干煸四季豆、地三鲜、红烧茄子）常含肉末、猪油、蚝油或鸡精高汤。请勾选「纯素友好」筛选并配合全屏中文饮食卡向厨师确认。",
          "必ずしもそうではありません。麻婆豆腐やインゲン炒め等の野菜料理でもひき肉・ラード・オイスターソース・鶏ガラスープがよく使われます。「厳格菜食」フィルターと中国語カードを併用してください。",
          "꼭 그렇지는 않습니다. 마파두부나 채소 볶음에도 다진 돼지고기·라드·굴소스·치킨스톡이 흔히 들어갑니다. '순수 채식' 필터와 중국어 카드를 함께 사용하세요."
        ),
      },
      {
        q: t4(
          "What does 'Wei La' (mild spicy) mean in Sichuan or Hunan?",
          "在四川、重庆或湖南点「微辣」真的很辣吗？",
          "四川・重慶・湖南で「微辣（ピリ辛）」を頼むとどれくらい辛いですか？",
          "사천·충칭·후난에서 '웨이라(약간 매운맛)'는 얼마나 맵나요?"
        ),
        a: t4(
          "In Sichuan, Chongqing, and Hunan, local 'mild spicy' (微辣) often feels medium-to-hot to foreign visitors. If you cannot handle chili, ask explicitly for 'yìdiǎn là dōu bú yào' (一点辣都不要 — zero chili) or 'qīngtāng' (清汤 — clear broth).",
          "在川渝和湖南，当地人眼中的「微辣」对外国游客往往已相当于中辣甚至重辣。如果不吃辣请直接说「一点辣都不要」或火锅点「清汤/番茄锅」。",
          "四川・重慶・湖南の「微辣」は日本人にとって中辛〜激辛レベルです。辛いのが苦手な方は必ず「一点辣都不要（完全に唐辛子抜き）」または「清湯（辛くないスープ）」と伝えてください。",
          "사천·충칭·후난 지역의 '웨이라(약간 매운맛)'는 외국인에게 상당히 맵고 얼얼할 수 있습니다. 매운 음식을 못 드시면 '一点辣都不要(고추 완전 제외)' 또는 훠궈 '청탕/토마토탕'을 주문하세요."
        ),
      },
    ],
  },
  "crowd-calendar": {
    answerSummary: t4(
      "The best months to visit China are April–May and September–November for mild weather and manageable crowds. Strictly avoid China's 3 major blackout holidays: Spring Festival (Chinese New Year, Jan/Feb), Labor Day Golden Week (May 1–5), and National Day Golden Week (Oct 1–7), when high-speed trains sell out instantly and hotels surge 2×–3×.",
      "赴华旅游最佳月份为 4–5 月（避开五一）与 9–11 月（避开国庆），气候舒适且客流适中。务必避开三大出行高峰：春节（1–2 月）、五一黄金周（5 月 1–5 日）和国庆黄金周（10 月 1–7 日），期间高铁秒空且酒店涨价 2–3 倍。",
      "中国旅行のベストシーズンは気候が穏やかな4〜5月（労働節除く）と9〜11月（国慶節除く）です。春節（1〜2月）、労働節（5/1〜5）、国慶節（10/1〜7）の3大大型連休は新幹線完売・ホテル2〜3倍高騰となるため必ず避けましょう。",
      "중국 여행 최적기는 날씨가 쾌적한 4~5월(노동절 제외)과 9~11월(국경절 제외)입니다. 춘절(1~2월), 노동절 연휴(5/1~5), 국경절 황금연휴(10/1~7)는 기차표 매진과 호텔 가격 2~3배 급등이 발생하므로 반드시 피하세요."
    ),
    faq: [
      {
        q: t4(
          "Which Chinese holidays should foreign tourists avoid at all costs?",
          "外国游客去中国最应该避开哪几个节假日？",
          "中国旅行で絶対に避けるべき大型連休はいつですか？",
          "중국 여행 시 반드시 피해야 할 3대 연휴는 언제인가요?"
        ),
        a: t4(
          "Avoid National Day Golden Week (Oct 1–7), Labor Day Golden Week (May 1–5), and Spring Festival (Chinese New Year, late Jan to mid-Feb). Summer school break (July–August) is also hot and busy at top museums.",
          "最需避开国庆黄金周（10 月 1–7 日）、五一假期（5 月 1–5 日）及春节春运期间（1 月下旬至 2 月中旬）；7–8 月暑假同样炎热且热门博物馆一票难求。",
          "国慶節（10/1〜7）、労働節（5/1〜5）、春節（1月下旬〜2月中旬）の3大連休は絶対に避けるべきです。7〜8月の夏休みも暑さと混雑がピークになります。",
          "국경절(10/1~7), 노동절(5/1~5), 춘절(1월 말~2월 중순) 3대 연휴는 반드시 피해야 하며, 7~8월 여름방학 기간도 무덥고 주요 박물관 예약이 치열합니다."
        ),
      },
      {
        q: t4(
          "Is winter a good time to visit China?",
          "冬天适合去中国旅游吗？",
          "冬の中国旅行はおすすめですか？",
          "겨울에 중국 여행을 가도 괜찮을까요?"
        ),
        a: t4(
          "Yes—November to February (excluding Chinese New Year week) offers the lowest hotel prices, minimal crowds at the Great Wall and Forbidden City, Harbin's Ice & Snow World, and warm escapes in Hainan and Yunnan.",
          "很适合！11 月至次年 2 月（避开春节周）酒店最便宜、故宫长城游客最少，北方可看哈尔滨冰雪大世界，南方海南与云南温暖如春。",
          "はい。春節の週を除けば11〜2月はホテルが最安で故宮や万里の長城も空いています。ハルビン氷祭りや暖かい海南島・雲南省も人気です。",
          "네. 춘절 주간만 피하면 11~2월은 호텔 요금이 가장 저렴하고 자금성·만리장성도 한산합니다. 하얼빈 빙등제나 따뜻한 하이난·윈난 여행도 좋습니다."
        ),
      },
    ],
  },
  "budget-estimator": {
    answerSummary: t4(
      "A realistic daily travel budget in China (excluding international flights) is ¥300–¥500 (~$42–$70) for budget backpackers, ¥600–¥1,100 (~$85–$155) for comfortable mid-range travelers (4-star hotels, bullet trains, great dining), and ¥1,800+ (~$250+) for luxury trips. Use this calculator to estimate multi-city costs in USD, KRW, JPY, EUR, or CNY.",
      "不含国际机票，中国旅游合理人均日预算：穷游背包客约 ¥300–¥500/天，舒适中档游（四星酒店+高铁+美食门票）约 ¥600–¥1,100/天，高端奢华游 ¥1,800+/天。支持按出行天数与同行人数一键折算美元、韩元、日元、欧元与人民币。",
      "国際線航空券を除く中国旅行の1日あたり予算目安は、節約旅で300〜500元（約6,300〜10,500円）、快適スタンダード（4つ星ホテル・新幹線・グルメ込）で600〜1,100元（約12,600〜23,100円）、ラグジュアリーで1,800元〜です。",
      "국제선 항공권을 제외한 중국 1일 여행 경비 기준은 가성비 여행 300~500위안(약 58,000~96,000원), 4성급 호텔·고속철·맛집 포함 스탠다드 여행 600~1,100위안(약 115,000~211,000원), 럭셔리 1,800위안 이상입니다."
    ),
    faq: [
      {
        q: t4(
          "Is China expensive to travel in 2026?",
          "2026 年去中国旅游消费高吗？",
          "2026年の中国旅行の物価は高いですか？",
          "2026년 중국 여행 물가는 비싼 편인가요?"
        ),
        a: t4(
          "China offers exceptional value compared to Europe, North America, or Japan: city metro rides cost ~$0.40–$1.40, DiDi rides ~$2–$6, quality local meals ~$4–$12, and modern 4-star hotels $55–$100/night.",
          "相比欧美和日本，中国旅游性价比极高：市内地铁 ¥3–10、滴滴起步价约 ¥14、地道本地正餐 ¥30–80、高品质四星酒店约 ¥400–700/晚。",
          "欧米や日本と比べてもコスパは非常に良好です。地下鉄は65〜210円、DiDi配車は300〜900円、ローカルグルメは600〜1,800円、快適な4つ星ホテルは1泊8,000〜15,000円程度が相場です。",
          "유럽·미국·일본 대비 가성비가 매우 뛰어납니다. 지하철 약 600~2,000원, 디디 택시 약 3,000~8,000원, 로컬 맛집 식사 약 6,000~15,000원, 4성급 호텔 1박 약 8~14만 원 선입니다."
        ),
      },
      {
        q: t4(
          "Is tipping expected in China?",
          "在中国旅游需要给小费吗？",
          "中国ではレストランやタクシーでチップが必要ですか？",
          "중국 식당이나 택시에서 팁을 줘야 하나요?"
        ),
        a: t4(
          "No. Tipping is NOT customary in Mainland China—restaurants, taxis, hotels, and hair salons never expect tips (and staff may politely refuse). Only private multi-day tour guides/drivers occasionally receive optional gratuities.",
          "不需要。中国大陆没有小费文化，餐厅、出租车、酒店均无需给小费；仅私人定制多日包车导游/司机可视服务满意程度自愿给付。",
          "いいえ。中国本土にはチップの習慣がなく、レストラン・タクシー・ホテルでチップは不要です（渡しても断られることが一般的です）。",
          "아니요. 중국 본토에는 팁 문화가 전혀 없으므로 식당·택시·호텔 어디서도 팁을 줄 필요가 없습니다."
        ),
      },
    ],
  },
};
