import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "internet-esim",
  category: "money",
  icon: "wifi",
  title: t4(
    "China Internet Guide: Roaming eSIMs, Local SIMs & App Access",
    "中国上网指南：国际漫游 eSIM、本地电话卡与海外 App 访问",
    "中国インターネット・通信ガイド：ローミングeSIM・現地SIMと海外アプリ利用",
    "중국 인터넷 및 통신 완벽 가이드: 로밍 eSIM, 현지 유심 및 해외 앱 사용법"
  ),
  seoTitle: t4(
    "China VPN vs. Best eSIM for China (2026): WhatsApp, iMessage & Google Access",
    "2026 中国国际漫游 eSIM 与上网指南——无缝使用 Google、WhatsApp、iMessage 与 +86 手机号解析",
    "中国旅行おすすめローミングeSIM＆VPN比較（2026）：Google・LINE・WhatsApp・iMessage利用ガイド",
    "중국 로밍 eSIM vs VPN 추천 (2026): 구글·카카오톡·WhatsApp·iMessage 접속 가이드"
  ),
  summary: t4(
    "China VPN vs. best eSIM for China (2026): compare roaming eSIMs, VPNs & local SIMs for WhatsApp, iMessage, Gmail & Google, plus data size tips.",
    "对比中国国际漫游 eSIM、传统 VPN、本地电话卡和本国漫游，详解 WhatsApp、iMessage 与 Google 访问方案及流量计算。",
    "中国向けの国際ローミングeSIM・VPN・現地SIM・海外ローミングを徹底比較。WhatsApp・iMessage・Google対応やデータ容量目安を解説します。",
    "중국 국제 로밍 eSIM, VPN, 현지 유심을 비교하고 카카오톡, WhatsApp, 구글 접속법과 여행 일수별 데이터 용량 계산법을 정리했습니다."
  ),
  updated: "2026-12-20",
  readMin: 11,
  keyPoints: [
    t4(
      "Many international apps (Google, Gmail, WhatsApp, Instagram, YouTube) require international data roaming to work seamlessly in China.",
      "许多国际常用 App（Google、Gmail、WhatsApp、Instagram、YouTube）在中国需通过国际数据漫游才能无缝访问。",
      "Google・Gmail・WhatsApp・Instagram・YouTube・LINEなどの海外アプリは、中国では国際データローミング経由で接続するとそのまま快適に使えます。",
      "구글, Gmail, WhatsApp, 인스타그램, 유튜브 등 주요 해외 앱은 중국에서 국제 데이터 로밍 회선을 사용해야 별도 설정 없이 원활하게 작동합니다."
    ),
    t4(
      "An international roaming eSIM (especially Singapore-routed for TikTok & ChatGPT) gives seamless app access with zero configuration — the best choice for most tourists.",
      "国际漫游 eSIM（如需使用 TikTok 与 ChatGPT 建议选新加坡路由）零配置即可无缝访问海外 App——是大多数游客的最佳选择。",
      "国際ローミングeSIM（TikTokやChatGPTも使うならシンガポール経由がおすすめ）なら面倒な設定不要で海外アプリに直結でき、ほとんどの旅行者にとって最適解です。",
      "국제 로밍 eSIM(TikTok·ChatGPT까지 쓴다면 싱가포르 라우팅 추천)은 복잡한 설정 없이 해외 앱을 바로 쓸 수 있어 대다수 여행자에게 가장 좋은 선택입니다."
    ),
    t4(
      "US iPhone 14 and later have no SIM tray: you cannot use a Chinese physical SIM, so buy a roaming eSIM before you fly.",
      "美版 iPhone 14 及以后没有实体卡槽：无法使用中国实体电话卡，请在出发前购买漫游 eSIM。",
      "米国版iPhone 14以降は物理SIMスロットがないため、中国の現地物理SIMは使えません。出発前にローミングeSIMを購入しておきましょう。",
      "미국판 아이폰 14 이후 모델은 물리 유심 슬롯이 없어 중국 현지 유심을 쓸 수 없으므로 출국 전 반드시 로밍 eSIM을 준비해야 합니다."
    ),
    t4(
      "Check eSIM support: dial *#06# and look for an EID, and check that Carrier Lock says “No SIM restrictions”.",
      "检查是否支持 eSIM：拨 *#06# 查看是否有 EID，并检查运营商锁是否显示“无 SIM 卡限制”。",
      "eSIM対応確認は「*#06#」に発信してEID表示があるかを確認し、SIMロックが「SIMロックなし」になっているかもチェックしましょう。",
      "eSIM 지원 확인법: 전화 키패드에서 *#06#을 눌러 EID 번호가 뜨는지 확인하고, 통신사 잠금이 'SIM 제한 없음'인지 체크하세요."
    ),
    t4(
      "Data needed = days × daily use × 1.2. Light use is about 0.6 GB per day.",
      "所需流量 = 天数 × 每日用量 × 1.2。轻度使用约每天 0.6 GB。",
      "データ容量の目安は「日数 × 1日の使用量 × 1.2」。ライトな観光利用なら1日約0.6GBが基準です。",
      "필요 데이터 계산식 = 여행 일수 × 하루 사용량 × 1.2. 가벼운 관광 위주라면 하루 약 0.6GB가 기준입니다."
    ),
  ],
  sections: [
    {
      id: "blocked",
      heading: t4("What is blocked in China", "在中国哪些服务被屏蔽", "中国現地回線では使えない主なサービス", "중국 현지 망에서 접속이 제한되는 서비스"),
      blocks: [
        {
          type: "p",
          text: t4(
            "On a Chinese SIM card or Chinese Wi-Fi, these services do not work without a workaround:",
            "使用中国电话卡或中国 Wi-Fi 时，以下服务在没有解决方案的情况下无法使用：",
            "中国現地のSIMカードやホテルのWi-Fiに接続している場合、以下のサービスはそのままでは利用できません。",
            "중국 현지 유심이나 호텔 와이파이(Wi-Fi)를 사용할 경우, 아래 서비스들은 별도 대비 없이는 접속되지 않습니다."
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "Google Search, Gmail, Google Maps, Google Drive and Google Play",
              "Google 搜索、Gmail、Google 地图、Google 云端硬盘和 Google Play",
              "Google検索、Gmail、Googleマップ、Googleドライブ、Google Play",
              "구글 검색, Gmail, 구글 지도, 구글 드라이브, 구글 플레이"
            ),
            t4(
              "WhatsApp, Facebook, Instagram, Messenger and Threads",
              "WhatsApp、Facebook、Instagram、Messenger 和 Threads",
              "WhatsApp、Facebook、Instagram、Messenger、Threads（およびLINEなど）",
              "WhatsApp, 페이스북, 인스타그램, 메신저, 스레드"
            ),
            t4(
              "YouTube, X (Twitter) and many Western news sites",
              "YouTube、X（Twitter）和许多西方新闻网站",
              "YouTube、X（旧Twitter）および多くの海外ニュースサイト",
              "유튜브, X(구 트위터) 및 주요 해외 뉴스 사이트"
            ),
            t4(
              "ChatGPT and many other AI tools",
              "ChatGPT 和许多其他 AI 工具",
              "ChatGPTをはじめとする多くの海外AIツール",
              "ChatGPT 및 주요 해외 AI 도구"
            ),
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: t4(
            "When to use eSIM vs Hotel Wi-Fi — AND keep your home SIM for bank SMS!",
            "什么时候用 eSIM、什么时候切 Wi-Fi？务必保留原卡收银行验证码！",
            "ローミングeSIMとホテルWi-Fiの使い分け＆銀行SMS認証の注意点",
            "로밍 eSIM vs 호텔 와이파이 사용법 + 한국 유심으로 은행 인증 문자 받기!"
          ),
          text: t4(
            "1) Using Google, WhatsApp, Instagram or Gmail? Turn OFF hotel Wi-Fi and use your international roaming eSIM data—hotel Wi-Fi uses local routing so overseas apps won't load. 2) Keep your home physical SIM card turned ON (with Data Roaming OFF on the home SIM) so you still receive free 2FA bank SMS codes when linking Visa/Mastercard to Alipay or booking flights.",
            "1）要刷 Google、WhatsApp、Instagram 或 Gmail 时：请关掉酒店 Wi-Fi，使用国际漫游 eSIM 移动数据（酒店 Wi-Fi 走本地网络，海外 App 打不开）。2）千万别把本国实体 SIM 卡拔掉或关机——只需关掉本国卡的“数据漫游”，保留开机即可免费接收银行 3D Secure 短信验证码（绑支付宝外卡或买机票验证时救命用）。",
            "1）Google・WhatsApp・Instagram・Gmailなどを使う時はホテルのWi-Fiをオフにし、国際ローミングeSIMのモバイル通信を使いましょう（ホテルWi-Fiは中国国内回線のため海外アプリが読み込めません）。2）日本の主回線SIMは抜かずにオンのまま「データローミングのみオフ」にしておくと、アリペイのカード認証や航空券予約時の銀行SMS（3Dセキュア）を無料で受信できます。",
            "1) 구글·WhatsApp·인스타그램·Gmail 등을 쓸 때는 호텔 와이파이를 끄고 국제 로밍 eSIM 데이터를 쓰세요(호텔 와이파이는 중국 현지 망이라 해외 앱이 열리지 않습니다). 2) 한국 원래 유심은 빼지 말고 켠 상태로 '데이터 로밍만 OFF' 해두면, 알리페이 해외카드 등록이나 항공권 결제 시 은행 3D Secure 인증 문자를 무료로 받을 수 있습니다."
          ),
        },
      ],
    },
    {
      id: "whatsapp-esim",
      heading: t4(
        "Does WhatsApp Work in China with an eSIM?",
        "用国际漫游 eSIM 在中国能用 WhatsApp 吗？",
        "ローミングeSIMなら中国でもWhatsAppやLINEは使える？",
        "중국에서 로밍 eSIM으로 WhatsApp을 쓸 수 있나요?"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Yes — WhatsApp messages, photos, voice calls, and video calls all work smoothly in Mainland China when you use an international roaming eSIM routed through Hong Kong or Singapore. Because roaming eSIM traffic exits through an overseas gateway, WhatsApp, Google, Gmail, and Instagram load normally with zero extra apps or setup.",
            "可以——使用经香港或新加坡路由的国际漫游 eSIM 时，WhatsApp 的文字、图片、语音通话和视频通话在中国大陆都能顺畅使用。因为漫游 eSIM 的流量通过境外网关出口，WhatsApp、Google、Gmail 和 Instagram 无需任何额外配置即可正常加载。",
            "はい、香港またはシンガポール経由の国際ローミングeSIMを使えば、中国本土でもWhatsAppのテキスト・写真送信・音声通話・ビデオ通話すべてスムーズに使えます。通信が海外ゲートウェイを経由するため、Google・Gmail・Instagramなども追加アプリや設定なしで普段通り開けます。",
            "네, 홍콩이나 싱가포르 라우팅을 사용하는 국제 로밍 eSIM을 쓰면 중국 본토에서도 WhatsApp 메시지, 사진 전송, 음성·영상 통화 모두 매끄럽게 작동합니다. 로밍 eSIM 트래픽이 해외 게이트웨이를 경유하므로 추가 앱이나 복잡한 설정 없이 구글·Gmail·인스타그램도 정상 접속됩니다."
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "Turn OFF Hotel Wi-Fi when using WhatsApp: Local hotel Wi-Fi uses domestic Chinese routing, which blocks WhatsApp and frequently interrupts third-party privacy tunnels. Keep Wi-Fi toggled OFF and rely on a generous fixed-data roaming eSIM (20–50 GB) for the most reliable, drop-free experience.",
              "用 WhatsApp 时务必关掉酒店 Wi-Fi：本地酒店 Wi-Fi 走中国国内路由，不仅打不开 WhatsApp，还经常屏蔽或中断各类境外隐私通道。直接关掉酒店 Wi-Fi，用大容量定量漫游 eSIM（20–50 GB）是最稳、最省心的方案。",
              "WhatsApp利用時はホテルWi-Fiをオフに：ホテルのWi-Fiは中国国内回線のため海外アプリが遮断されやすく不安定です。Wi-Fiを切って、余裕ある大容量ローミングeSIM（20〜50GB）で通信するのが最も安定して確実です。",
              "WhatsApp 사용 시 호텔 와이파이 OFF: 호텔 와이파이는 중국 국내 회선을 써서 WhatsApp이 차단되고 연결이 자주 끊깁니다. 와이파이를 끄고 넉넉한 정액제 로밍 eSIM(20~50GB)을 쓰는 편이 가장 안정적입니다."
            ),
            t4(
              "Singapore vs. Hong Kong routing: Both run WhatsApp, Google, and Instagram cleanly; pick a Singapore-routed eSIM if you also want TikTok and ChatGPT to work seamlessly.",
              "新加坡 vs 香港路由：两者都能顺畅跑 WhatsApp、Google 和 Instagram；如果同时需要 TikTok 和 ChatGPT，请选择新加坡路由 eSIM。",
              "シンガポール経由 vs 香港経由：どちらもWhatsApp・Google・Instagramは快適ですが、TikTokやChatGPTもそのまま使いたい場合はシンガポール経由のeSIMを選びましょう。",
              "싱가포르 vs 홍콩 라우팅: 둘 다 WhatsApp·구글·인스타그램이 원활하게 열리지만, TikTok과 ChatGPT까지 끊김 없이 쓰고 싶다면 싱가포르 라우팅 eSIM을 선택하세요."
            ),
          ],
        },
      ],
    },
    {
      id: "compare",
      heading: t4(
        "Roaming eSIM vs local SIM vs home roaming",
        "漫游 eSIM vs 本地电话卡 vs 本国漫游",
        "ローミングeSIM・現地SIM・携帯キャリア海外ローミング徹底比較",
        "로밍 eSIM vs 중국 현지 유심 vs 한국 통신사 로밍 비교"
      ),
      blocks: [
        {
          type: "table",
          head: [
            t4("Option", "方案", "通信手段", "옵션"),
            t4("Google / WhatsApp", "Google / WhatsApp", "Google・海外アプリ", "구글 / WhatsApp"),
            t4("+86 number", "+86 号码", "+86 中国番号", "+86 중국 번호"),
            t4("Cost", "费用", "料金目安", "비용"),
            t4("Best for", "适合谁", "おすすめな人", "추천 대상"),
          ],
          rows: [
            [
              t4("Roaming eSIM (HK/Singapore route)", "漫游 eSIM（香港/新加坡路由）", "ローミングeSIM（香港/シンガポール経由）", "로밍 eSIM (홍콩/싱가포르 라우팅)"),
              t4("Works seamlessly (roaming data)", "漫游数据无缝直连", "そのまま快適に接続", "로밍 데이터로 끊김 없이 접속"),
              t4("No", "没有", "なし", "없음"),
              t4("Low; buy online before you fly", "低；出发前线上购买", "割安（出発前にオンライン購入）", "저렴함 (출국 전 온라인 구매)"),
              t4("About 85% of tourists", "约 85% 的游客", "旅行者の約85%に最適", "일반 여행자의 약 85%"),
            ],
            [
              t4("Chinese SIM (China Unicom / China Mobile, bought at the airport)", "中国电话卡（在机场购买的中国联通/中国移动）", "中国現地SIM（空港で購入する中国聯通・中国移動）", "중국 현지 유심 (공항 구매 차이나유니콤·차이나모바일)"),
              t4("Blocked", "被屏蔽", "利用不可", "접속 제한"),
              t4("Yes", "有", "あり", "있음"),
              t4("About ¥100 at the airport; lots of domestic data", "机场约 ¥100；国内流量充足", "空港で約100元（国内データ大容量）", "공항 기준 약 100위안 (현지 데이터 넉넉)"),
              t4("Long stays that need a +86 number (phones with a SIM tray only)", "需要 +86 号码的长住游客（仅限有实体卡槽的手机）", "+86番号が必要な長期滞在者（物理SIMスロット必須）", "+86 번호가 필요한 장기 체류자 (물리 유심 슬롯 필수)"),
            ],
            [
              t4("Home carrier roaming day pass", "本国运营商国际漫游日包", "日本キャリアの海外ローミング定額", "한국 통신사 해외 로밍 요금제"),
              t4("Works", "能用", "利用可能", "사용 가능"),
              t4("No", "没有", "なし", "없음"),
              t4("Usually the most expensive", "通常最贵", "割高になりやすい", "보통 가장 비싼 편"),
              t4("Carrier-locked phones, short trips", "锁卡手机、短途旅行", "SIMロック端末・短期出張", "컨트리락 단말기, 단기 출장"),
            ],
            [
              t4("Pocket Wi-Fi rental", "随身漫游 Wi-Fi 蛋租赁", "海外対応ポケットWi-Fiレンタル", "로밍 포켓 와이파이 대여"),
              t4("Works if roaming-based", "漫游型可用", "ローミング型なら利用可能", "로밍형 기기면 사용 가능"),
              t4("No", "没有", "なし", "없음"),
              t4("Daily rental fee", "按天租金", "日額レンタル料", "일별 대여료"),
              t4("Carrier-locked phones, groups", "锁卡手机、团体", "SIMロック端末・グループ旅行", "유심 잠금 폰, 단체 여행"),
            ],
          ],
        },
        { type: "affiliate", id: "esim" },
      ],
    },
    {
      id: "check-esim",
      heading: t4("Does my phone support eSIM? Check in 5 seconds", "我的手机支持 eSIM 吗？5 秒自查", "自分のスマホはeSIM対応？5秒チェック方法", "내 휴대폰도 eSIM이 될까? 5초 만에 확인하기"),
      blocks: [
        {
          type: "steps",
          items: [
            t4(
              "Open the phone dialer and type *#06#. If an EID barcode appears, your phone supports eSIM.",
              "打开拨号盘输入 *#06#。如果屏幕出现 EID 条码，你的手机支持 eSIM。",
              "電話アプリで「*#06#」と入力します。画面に「EID」の番号やバーコードが表示されればeSIM対応端末です。",
              "전화 다이얼 화면에서 *#06#을 입력하세요. 화면에 EID 바코드/번호가 표시되면 eSIM을 지원하는 기종입니다."
            ),
            t4(
              "On iPhone go to Settings → General → About → Carrier Lock. It must say “No SIM restrictions”. If not, your phone is carrier-locked.",
              "在 iPhone 上进入 设置 → 通用 → 关于本机 → 运营商锁。必须显示“无 SIM 卡限制”。否则你的手机有运营商锁。",
              "iPhoneは「設定 → 一般 → 情報 → SIMロック」を開き、「SIMロックなし」になっていることを確認してください。それ以外の表示はキャリアロック中です。",
              "아이폰은 설정 → 일반 → 정보 → 이동통신사 잠금으로 이동해 'SIM 제한 없음'으로 되어 있는지 확인하세요. 그렇지 않으면 컨트리락이 걸린 상태입니다."
            ),
          ],
        },
        {
          type: "callout",
          tone: "danger",
          title: t4("US iPhone 14 and later: no SIM tray", "美版 iPhone 14 及以后：没有实体卡槽", "米国版iPhone 14以降は物理SIMスロットなし", "미국판 아이폰 14 이후 모델: 물리 유심 슬롯 없음"),
          text: t4(
            "US iPhone 14, 15, 16 and 17 have no physical SIM slot. You absolutely cannot buy and use a China Unicom or China Mobile physical SIM at the airport, and Chinese carriers do not currently sell local tourist eSIMs to short-term foreign visitors. Your only option is an international roaming eSIM bought in advance.",
            "美版 iPhone 14、15、16、17 没有物理卡槽。你绝对无法在机场购买并使用中国联通/中国移动实体电话卡，而且中国运营商目前不对短期外国游客开放本地旅游 eSIM。你唯一的选择是提前购买国际漫游 eSIM。",
            "米国版のiPhone 14・15・16・17は物理SIMトレイ自体がありません。中国の空港で中国聯通や中国移動の物理SIMを買っても挿せないうえ、中国の携帯会社は短期旅行者向け現地eSIMを販売していないため、出発前に国際ローミングeSIMを購入するのが必須です。",
            "미국판 아이폰 14·15·16·17은 물리 유심 트레이가 없습니다. 공항에서 차이나유니콤·차이나모바일 실물 유심을 사도 끼울 수 없고, 중국 통신사들은 단기 외국인 관광객용 현지 eSIM을 판매하지 않으므로 출국 전 국제 로밍 eSIM을 미리 구매해야 합니다."
          ),
        },
        {
          type: "callout",
          tone: "warn",
          title: t4(
            "Older phones without eSIM support — check *#06# BEFORE buying",
            "老款手机不支持 eSIM——买之前先拨 *#06# 检查",
            "旧機種はeSIM非対応の場合あり——購入前に必ず「*#06#」を確認",
            "구형 스마트폰은 eSIM 미지원 — 구매 전 반드시 *#06# 확인"
          ),
          text: t4(
            "Older devices (such as iPhone X/8 and earlier, or budget/older Android models) do not have eSIM hardware. Always dial *#06# before paying for an eSIM: if no EID number appears on screen, your phone cannot install an eSIM — use a pocket Wi-Fi rental, home carrier roaming, or a physical SIM instead.",
            "部分老款机型（如 iPhone X/8 及更早机型、或部分平价/旧款安卓机）不具备 eSIM 硬件。付款购买 eSIM 前务必先拨 *#06#：如果屏幕没有显示 EID 编号，说明手机不支持 eSIM，请改用随身漫游 Wi-Fi 蛋、本国运营商漫游或实体卡。",
            "iPhone X/8以前のモデルや一部の旧型・エントリーAndroid端末にはeSIM機能がありません。購入前に必ず「*#06#」を試し、EIDが表示されない場合はポケットWi-Fi、キャリアの海外ローミング、または物理SIMを利用してください。",
            "아이폰 X/8 이전 모델이나 일부 구형·보급형 안드로이드 폰에는 eSIM 하드웨어가 없습니다. 결제 전 반드시 *#06#을 눌러 EID 번호가 뜨는지 확인하고, 없다면 포켓 와이파이·통신사 로밍·실물 로밍 유심을 이용하세요."
          ),
        },
        {
          type: "callout",
          tone: "warn",
          title: t4("Carrier-locked phones", "有运营商锁的手机", "SIMロック（キャリアロック）端末の注意点", "통신사 잠금(컨트리락) 단말기 주의"),
          text: t4(
            "Some contract iPhones bought in the US are carrier-locked. A locked phone can't install a third-party eSIM or use a Chinese SIM. Ask your carrier to unlock it before you leave, or rent a pocket Wi-Fi at the airport, or turn on your home carrier's international roaming day pass. Note: iPhones sold in mainland China have no eSIM.",
            "部分在美国购买的合约版 iPhone 有运营商锁。锁卡手机既装不了第三方 eSIM，也用不了中国电话卡。请出发前联系运营商解锁，或在机场租一台随身 Wi-Fi 蛋，或开通本国运营商的国际漫游日包。注意：中国大陆国行版 iPhone 没有 eSIM。",
            "キャリアロックがかかった端末は他社eSIMも中国現地SIMも使えません。出発前にキャリアでSIMロック解除を済ませるか、ポケットWi-Fiレンタル・キャリアの海外ローミング定額を利用しましょう。なお、中国本土で販売されたiPhoneはeSIM非対応です。",
            "통신사 잠금이 걸린 폰은 타사 eSIM이나 중국 현지 유심을 설치할 수 없습니다. 출국 전 통신사에 잠금 해제를 요청하거나, 공항에서 포켓 와이파이를 대여하거나, 기존 통신사 해외 로밍 요금제를 이용하세요. 참고로 중국 본토 내수용 아이폰은 eSIM을 지원하지 않습니다."
          ),
        },
      ],
    },
    {
      id: "dual-sim",
      heading: t4(
        "Long stay and need a +86 number? Use the dual-SIM combo",
        "长住且需要 +86 号码？用双卡组合",
        "長期滞在で+86番号が必要なら「デュアルSIM構成」が最強",
        "장기 체류로 +86 중국 번호가 필요하다면? 듀얼심 조합 추천"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "If you stay longer, your phone has a physical SIM slot, and you want a +86 number (for example to order food delivery on Meituan yourself), use two lines:",
            "如果你停留较久、手机有实体卡槽，并且想要 +86 号码（例如自己在美团点外卖），可以用两条线路：",
            "長期滞在でスマホに物理SIMスロットがあり、美団（Meituan）の出前などを自分で頼むために+86番号が欲しい場合は、以下の2回線併用がおすすめです。",
            "장기 체류 예정이고 폰에 물리 유심 슬롯이 있으며 메이퇀(Meituan) 배달 주문 등을 위해 +86 번호가 필요하다면 두 회선을 함께 쓰세요:"
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "A ¥100 China Unicom physical SIM from the airport: +86 number and plenty of domestic data.",
              "在机场办一张 ¥100 的中国联通实体卡：拿到 +86 号码和大量国内流量。",
              "空港で買う中国聯通の物理SIM（約100元）：+86電話番号と大容量の国内データを確保。",
              "공항에서 구매하는 100위안대 차이나유니콤 실물 유심: +86 중국 번호와 넉넉한 현지 데이터 확보."
            ),
            t4(
              "Plus a small 5 GB roaming eSIM just for Google, WhatsApp and other overseas apps — steady foreign routing with zero dropouts.",
              "再加一张小容量 5 GB 漫游 eSIM，专门用于 Google、WhatsApp 等海外 App——稳定境外路由不掉线。",
              "さらにGoogle・WhatsApp・LINE専用として5GB程度の小容量ローミングeSIMを追加すれば、海外回線も途切れず快適です。",
              "여기에 구글·WhatsApp 등 해외 앱 전용으로 5GB 소용량 로밍 eSIM을 추가하면 안정적인 해외 라우팅으로 끊김 없이 이용할 수 있습니다."
            ),
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: t4(
            "Pro reliability setup: Buy a backup eSIM + turn OFF Cellular Data Switching",
            "高可靠联网秘诀：备一张第二 eSIM + 关掉“允许切换蜂窝数据”",
            "通信トラブルを防ぐプロのコツ：予備eSIM＋「モバイルデータ通信の切り替え」をオフ",
            "끊김 없는 통신 꿀팁: 비상용 보조 eSIM + '셀룰러 데이터 전환 허용' 끄기"
          ),
          text: t4(
            "1) Buy a cheap 3–5 GB backup eSIM from a second provider before you fly — if your primary eSIM stalls in a crowded station, switching lines takes 5 seconds. 2) On iPhone, go to Settings → Cellular → Cellular Data and turn OFF “Allow Cellular Data Switching” (and keep Data Roaming OFF on your home SIM) so your phone never silently drops back to your expensive home carrier or stalls between lines.",
            "1）出发前花几美元从另一家服务商备一张 3–5 GB 的备用 eSIM，主卡在人多的车站偶发卡顿时 5 秒切换不抓瞎。2）iPhone 进入设置 → 蜂窝网络 → 蜂窝数据，务必关闭“允许切换蜂窝数据”（并关闭本国主卡的“数据漫游”），既防止意外掉线卡顿，也杜绝高额漫游账单。",
            "1）出発前に別会社の安価な3〜5GB予備eSIMを1つ用意しておくと、混雑した駅などでメインeSIMが詰まっても5秒で切り替えられます。2）iPhoneは「設定 → モバイル通信 → モバイルデータ通信」で「モバイルデータ通信の切り替えを許可」をオフに（日本の主回線のデータローミングもオフ）。意図せず高額ローミングに切り替わる事故を防げます。",
            "1) 출국 전 다른 업체의 저렴한 3~5GB 보조 eSIM을 하나 더 준비해 두면 사람이 몰리는 역 등에서 메인 eSIM이 느려질 때 5초 만에 전환할 수 있습니다. 2) 아이폰은 설정 → 셀룰러 → 셀룰러 데이터에서 '셀룰러 데이터 전환 허용'을 OFF(한국 유심 데이터 로밍도 OFF)로 두어야 뜻밖의 로밍 요금 폭탄이나 회선 끊김을 방지할 수 있습니다."
          ),
        },
        {
          type: "p",
          text: t4(
            "Most tourists don't need a +86 number: restaurants and hotel front desks can help with delivery orders, and DiDi works inside Alipay.",
            "大多数游客不需要 +86 号码：餐厅和酒店前台可以帮你点外卖，滴滴也可以在支付宝里使用。",
            "なお、一般的な短期旅行では+86番号は不要です。配車アプリのDiDiはアリペイ内から日本の番号で使えますし、出前もホテルフロントに頼めば手配してもらえます。",
            "대부분의 단기 여행자는 +86 번호가 필요 없습니다. 디디(DiDi) 택시는 알리페이 앱 안에서 한국 번호로 바로 부를 수 있고, 배달 주문도 호텔 프런트의 도움을 받으면 됩니다."
          ),
        },
      ],
    },
    {
      id: "ad-data",
      heading: t4("How much data do I need?", "我需要多少流量？", "データ容量はどれくらい必要？", "데이터는 얼마나 필요할까?"),
      blocks: [
        { type: "ad" },
        {
          type: "table",
          head: [
            t4("Usage level", "使用档位", "利用スタイル", "사용 유형"),
            t4("What it includes", "包含内容", "主な用途", "포함 활동"),
            t4("Data per day", "每日流量", "1日の目安", "일일 예상량"),
          ],
          rows: [
            [
              t4("Light (base)", "轻度（基准）", "ライト（基本）", "라이트 (기본)"),
              t4("Maps, Alipay, WhatsApp text, reading guides", "地图、支付宝、WhatsApp 文字、查攻略", "地図・アリペイ決済・メッセージ・観光検索", "지도, 알리페이 결제, 메신저 텍스트, 여행 정보 검색"),
              "0.6 GB",
            ],
            [
              t4("Social", "社交", "SNS多め", "SNS 활발"),
              t4("Daily Instagram Stories, TikTok, 20 minutes of video calls", "每天发 Instagram Story、刷 TikTok、视频通话 20 分钟", "Instagramストーリー投稿・TikTok視聴・ビデオ通話20分", "인스타그램 스토리, TikTok 시청, 영상통화 20분"),
              t4("+1.2 GB", "+1.2 GB", "+1.2 GB", "+1.2 GB"),
            ],
            [
              t4("Remote work (heavy)", "远程办公（重度）", "リモートワーク（ヘビー）", "원격 근무 (헤비)"),
              t4("Hotspot for a laptop, Zoom meetings, large files", "给笔记本开热点、Zoom 会议、传大文件", "PCテザリング・Zoom会議・大容量ファイル送受信", "노트북 핫스팟, Zoom 화상회의, 대용량 파일 전송"),
              t4("+2.5 GB", "+2.5 GB", "+2.5 GB", "+2.5 GB"),
            ],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: t4("Formula (with 20% buffer)", "公式（含 20% 冗余）", "必要ギガ数の計算式（20%の余裕込み）", "필요 데이터 계산식 (20% 여유분 포함)"),
          text: t4(
            "Total GB = days × (0.6 + extras) × 1.2, rounded up. The 20% buffer keeps you online if you get lost. Example: 10 days of social use = 10 × 1.8 × 1.2 = 21.6 → 22 GB. Up to 20 GB, a fixed data plan is cheaper; above 20 GB, choose an unlimited daily eSIM.",
            "总流量 GB = 天数 × (0.6 + 额外用量) × 1.2，向上取整。20% 的冗余能保证你迷路时不断网。例子：10 天社交档 = 10 × 1.8 × 1.2 = 21.6 → 22 GB。20 GB 以内选定量套餐更便宜；超过 20 GB 选不限流量日包 eSIM。",
            "合計GB ＝ 日数 × (0.6 ＋ 追加分) × 1.2（切り上げ）。道に迷った時などのために20%多めに見積もるのが安心です。例：10日間のSNS多め利用＝10×1.8×1.2＝21.6→22GB。20GB以下は定額パックが割安、20GB超は無制限プランのeSIMがおすすめです。",
            "총 데이터(GB) = 일수 × (0.6 + 추가량) × 1.2 (올림). 길을 잃거나 돌발 상황이 생겨도 끊기지 않게 20% 여유를 둡니다. 예: 10일간 SNS 활발 사용 = 10 × 1.8 × 1.2 = 21.6 → 22GB. 20GB 이하는 정액 패키지가 저렴하고, 20GB 이상이면 일 무제한 로밍 eSIM이 유리합니다."
          ),
        },
        { type: "tool", tool: "esim-calculator" },
      ],
    },
    {
      id: "maps",
      heading: t4(
        "Real-world app quirks: Banking, Photo Backups & DeepSeek",
        "真实踩坑与神器：银行 App、相册备份与 DeepSeek",
        "現地でハマりやすいアプリ事情：銀行・写真バックアップ・DeepSeek",
        "중국 현지 앱 주의사항 & 꿀팁: 은행 앱·사진 백업·DeepSeek"
      ),
      blocks: [
        {
          type: "list",
          items: [
            t4(
              "Home banking & government apps blocking foreign IP logins: Some home banks, tax portals, and government ID apps automatically block logins from China, Hong Kong, or Singapore IPs. Before you fly, set travel notices with your bank, enable app-based 2FA/passkeys, and keep your home SIM powered on (Data Roaming OFF) to receive SMS codes.",
              "本国银行与政务 App 拦截境外 IP 登录：部分欧美/海外银行和政府 App 会拦截来自中国大陆、香港或新加坡 IP 的登录。出发前务必向银行报备行程、开启 App 动态令牌，并保留本国卡开机（关数据漫游）接收短信验证码。",
              "日本の銀行・行政アプリの海外IP制限：一部の銀行アプリや行政サービスは中国・香港・シンガポールIPからのログインを遮断することがあります。出発前にカード会社へ渡航連絡を入れ、アプリ認証やパスキーを有効にし、SMS受信のため主回線SIMもオン（データローミングはオフ）にしておきましょう。",
              "본국 은행·공공 앱의 해외 IP 차단: 일부 은행이나 관공서 앱은 중국·홍콩·싱가포르 IP 접속을 자동 차단할 수 있습니다. 출국 전 해외 사용 등록을 하고 앱 OTP/생체 인증을 설정해 두며, SMS 수신을 위해 한국 유심을 켜두세요(데이터 로밍 OFF)."
            ),
            t4(
              "Pause iCloud Photos & Google Photos auto-backup: Cloud photo sync stalls on hotel Wi-Fi (local routing) and will silently burn through gigabytes of your roaming eSIM data if cellular backup is left on. Pause auto-backup before boarding and sync once you're home.",
              "登机前关闭 iCloud / Google Photos 自动备份：相册云同步在酒店 Wi-Fi 下会失败卡死，如果开了蜂窝流量同步又会在后台瞬间烧光你的 eSIM 流量。建议出行前暂停自动备份。",
              "iCloud写真・Googleフォトの自動バックアップを一時停止：ホテルWi-Fiでは同期が止まりやすく、モバイル通信バックアップがオンのままだとローミングeSIMのギガを裏で一気に消費します。搭乗前に自動同期をオフにし、帰国後にまとめて同期するのが鉄則です。",
              "iCloud 사진·구글 포토 자동 백업 일시 중지: 호텔 와이파이에서는 동기화가 멈추고, 모바일 데이터 백업이 켜져 있으면 로밍 eSIM 데이터를 순식간에 소진합니다. 탑승 전 자동 백업을 꺼두고 귀국 후 동기화하세요."
            ),
            t4(
              "Use DeepSeek natively inside China: Unlike ChatGPT (which requires Singapore-routed eSIM data), DeepSeek works directly on both local Wi-Fi and roaming eSIMs inside China — fantastic for instant Chinese menu/sign translation, cultural etiquette checks, and real-time local travel Q&A.",
              "在中国直接用 DeepSeek：与需要新加坡路由的 ChatGPT 不同，DeepSeek 在中国本地 Wi-Fi 和漫游 eSIM 下都能原生秒开，用来实时翻译中文菜单/路牌、查当地习俗和旅行问答极其顺手。",
              "中国ではDeepSeekがネイティブ動作：シンガポール経由が必要なChatGPTと違い、DeepSeekは中国のホテルWi-FiでもローミングeSIMでもそのまま高速に使えます。中国語メニューや看板の翻訳、現地マナーの確認に大活躍します。",
              "중국 내에서 바로 열리는 DeepSeek 활용: 싱가포르 라우팅이 필요한 ChatGPT와 달리 DeepSeek은 중국 호텔 와이파이와 로밍 eSIM 모두에서 바로 실행됩니다. 중국어 메뉴판·표지판 번역과 현지 여행 질문에 매우 유용합니다."
            ),
            t4(
              "Maps without Google: Google Maps is shifted and outdated in China. Use Apple Maps on iPhone (powered by Amap data) or install AMap Global (English UI) on Android before arrival.",
              "没有 Google 怎么用地图：Google 地图在中国存在偏移且数据陈旧。iPhone 直接用苹果地图（底层为高德数据），安卓提前安装 AMap Global（高德英文版）。",
              "Googleマップの代わりになる地図アプリ：中国ではGoogleマップは位置ズレがあり情報も古いため、iPhoneは標準のAppleマップ（高徳地図データ採用）、Androidは英語対応の「AMap Global（高徳地図）」を出発前にインストールしておきましょう。",
              "구글 지도 대신 쓸 지도 앱: 중국에서는 구글 지도의 위치가 어긋나고 정보가 오래됐습니다. 아이폰은 기본 애플 지도(고덕지도 데이터 연동)를 쓰고, 안드로이드는 출국 전 영어 지원 'AMap Global(고덕지도)'을 설치하세요."
            ),
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "Does WhatsApp work in China with an international roaming eSIM?",
        "用国际漫游 eSIM 在中国能用 WhatsApp 吗？",
        "国際ローミングeSIMを使えば中国でWhatsAppは使えますか？",
        "국제 로밍 eSIM으로 중국에서 WhatsApp을 쓸 수 있나요?"
      ),
      a: t4(
        "Yes. On an international roaming eSIM routed through Hong Kong or Singapore, WhatsApp (messages, voice, and video calls), Google, Gmail, and Instagram work directly on mobile data with zero extra configuration. Just keep Hotel Wi-Fi turned OFF when using overseas apps.",
        "可以。使用经香港或新加坡路由的国际漫游 eSIM 时，WhatsApp（消息、语音和视频通话）、Google、Gmail 和 Instagram 在移动数据下均可零配置直接使用。使用海外 App 时记得关掉酒店 Wi-Fi 即可。",
        "はい、使えます。香港またはシンガポール経由の国際ローミングeSIMなら、モバイル通信のままWhatsApp（チャット・音声/ビデオ通話）・Google・Gmail・Instagramが設定不要で動作します。海外アプリを使う時はホテルWi-Fiをオフにしてください。",
        "네, 가능합니다. 홍콩·싱가포르 라우팅 국제 로밍 eSIM을 쓰면 모바일 데이터 상태에서 별도 설정 없이 WhatsApp(메시지·음성/영상 통화), 구글, Gmail, 인스타그램이 모두 작동합니다. 해외 앱을 쓸 때는 호텔 와이파이만 꺼두세요."
      ),
    },
    {
      q: t4(
        "Does iMessage work in China (and FaceTime)?",
        "iMessage 和 FaceTime 在中国能用吗？",
        "iMessageやFaceTimeは中国でも使えますか？",
        "중국에서 아이메시지(iMessage)와 페이스타임이 작동하나요?"
      ),
      a: t4(
        "Yes! Apple iMessage and FaceTime video work natively in China on both roaming eSIMs and local Chinese hotel Wi-Fi (no VPN needed). Just make sure iMessage is linked to your Apple ID email in Settings → Messages → Send & Receive before you fly so it stays active if your home SIM is off.",
        "可以！苹果 iMessage 与 FaceTime 视频在中国原生可用，无论使用漫游 eSIM 还是国内酒店 Wi-Fi 都能直接收发消息和通话。建议出发前在「设置 → 信息 → 发送与接收」中勾选 Apple ID 邮箱，即使关闭原 SIM 卡也能稳定接收。",
        "はい、使えます！AppleのiMessageとFaceTimeビデオ通話は、中国現地のホテルWi-FiでもローミングeSIMでもそのまま利用できます。出発前に「設定 → メッセージ → 送受信」でApple IDメールアドレスを有効にしておくと安心です。",
        "네, 작동합니다! 애플 iMessage와 FaceTime 영상 통화는 로밍 eSIM은 물론 중국 현지 호텔 와이파이에서도 별도 설정 없이 사용할 수 있습니다. 출국 전 '설정 → 메시지 → 발신 및 수신'에 Apple ID 이메일을 체크해 두세요."
      ),
    },
    {
      q: t4(
        "Do I need a +86 Chinese phone number as a tourist?",
        "游客需要 +86 中国手机号吗？",
        "観光旅行で中国の電話番号（+86）は必要ですか？",
        "중국 여행할 때 +86 중국 전화번호가 필요한가요?"
      ),
      a: t4(
        "Usually no. Alipay, WeChat and DiDi in Alipay work with your home number. Only long stays or ordering delivery yourself really need +86.",
        "通常不需要。支付宝、微信和支付宝里的滴滴都能用你的本国号码。只有长住或想自己点外卖才真正需要 +86。",
        "通常の観光なら不要です。アリペイ、ウィーチャットペイ、アリペイ内のDiDi配車はすべて日本の電話番号で使えます。+86番号が本当に必要なのは長期滞在や自分で出前アプリを使いたい場合だけです。",
        "일반 여행에서는 필요 없습니다. 알리페이, 위챗페이, 알리페이 내 디디(DiDi) 호출 모두 한국 번호로 이용 가능합니다. +86 번호는 장기 체류나 배달 앱을 직접 주문할 때만 필요합니다."
      ),
    },
    {
      q: t4(
        "Can I buy a Chinese eSIM at the airport?",
        "能在机场买中国本地 eSIM 吗？",
        "中国の空港で現地eSIMを購入できますか？",
        "중국 공항에서 현지 eSIM을 살 수 있나요?"
      ),
      a: t4(
        "No. Chinese carriers currently don't sell local tourist eSIMs to short-term foreign visitors. Buy an international roaming eSIM before you fly.",
        "不能。中国运营商目前不向短期外国游客出售本地旅游 eSIM。请在出发前购买国际漫游 eSIM。",
        "いいえ、買えません。中国の携帯会社は現在、短期外国人旅行者向けの現地eSIMを販売していないため、出発前に国際ローミングeSIMを購入しておきましょう。",
        "아니요, 살 수 없습니다. 중국 통신사는 현재 단기 외국인 관광객에게 현지 여행용 eSIM을 판매하지 않습니다. 출국 전 국제 로밍 eSIM을 미리 구매하세요."
      ),
    },
    {
      q: t4(
        "How much eSIM data do I need for 10 days?",
        "10 天需要多少 eSIM 流量？",
        "10日間の中国旅行でeSIMのギガ数はどれくらい必要？",
        "10일 중국 여행이면 eSIM 데이터는 얼마나 필요할까요?"
      ),
      a: t4(
        "Light use: 10 × 0.6 × 1.2 ≈ 8 GB. With daily social media: about 22 GB. With remote work, choose unlimited.",
        "轻度使用：10 × 0.6 × 1.2 ≈ 8 GB。每天刷社交媒体：约 22 GB。远程办公请选不限流量。",
        "ライト利用なら約8GB（10×0.6×1.2）、SNSも毎日使うなら約22GBが目安です。リモートワークやテザリングをする場合は無制限プランを選びましょう。",
        "가벼운 사용은 약 8GB(10×0.6×1.2), 매일 SNS를 활발히 쓴다면 약 22GB가 적당합니다. 원격 근무나 핫스팟을 쓴다면 무제한 요금제를 선택하세요."
      ),
    },
    {
      q: t4(
        "Does Apple Maps work in China?",
        "Apple Maps 在中国能用吗？",
        "Appleマップは中国でも正確に使えますか？",
        "중국에서 애플 지도(Apple Maps)가 잘 작동하나요?"
      ),
      a: t4(
        "Yes. In China, Apple Maps uses Amap data, so it is accurate. Android users should install AMap Global.",
        "能。在中国，Apple Maps 使用高德地图的数据，所以很准确。安卓用户请安装 AMap Global。",
        "はい、使えます。中国本土ではAppleマップが現地大手の高徳地図（Amap）のデータを採用しているため精度が高く快適です。Androidの方はAMap Globalをインストールしてください。",
        "네, 아주 정확합니다. 중국 본토에서 애플 지도는 현지 대표 지도인 고덕지도(Amap) 데이터를 사용합니다. 안드로이드 사용자는 AMap Global 앱을 설치하시면 됩니다."
      ),
    },
  ],
  related: ["essential-apps", "alipay-wechat-pay", "metro-didi-maps", "food-delivery-luggage", "arrival-immigration"],
};

export default guide;
