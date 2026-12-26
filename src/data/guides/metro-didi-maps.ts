import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "metro-didi-maps",
  category: "transport",
  icon: "map",
  title: t4(
    "Getting Around Chinese Cities: Maps, Subways & DiDi Without Speaking Mandarin",
    "中国城市出行：地图、地铁、滴滴与出租车",
    "中国都市の移動完全ガイド：地図・地下鉄（荷物検査）・DiDi・タクシー（2026）",
    "중국 도시 이동 완벽 가이드: 지도·중국 지하철 노선도·알리페이 지하철·디디 (2026)"
  ),
  seoTitle: t4(
    "Google Maps in China vs. Apple Maps, AMap, DiDi & Subway Guide (2026)",
    "2026 中国城市出行攻略：谷歌地图替代（苹果/高德英文版）、地铁拍外卡与滴滴绑外卡教程",
    "中国Googleマップ代替（Appleマップ・高徳地図）＆地下鉄・DiDi完全ガイド（2026）",
    "중국 구글 지도 대체(애플·고덕지도) & 중국 지하철 노선도·알리페이 디디 가이드 (2026)"
  ),
  summary: t4(
    "Why Google Maps fails in China and what works instead: Apple Maps & AMap Global in English, DiDi China inside Alipay, and contactless subway tap.",
    "告别谷歌地图偏移与路边拦车烦恼：用苹果地图或高德英文版精准导航、拍外卡或支付宝坐地铁、轻松通过地铁安检，并在支付宝内绑外卡叫滴滴（无需 +86 号码）。",
    "中国の地下鉄の乗り方と毎回必須の荷物検査（X線・液体チェック）、高徳地図(AMap)・Appleマップの使い方、アリペイ内DiDiの配車方法まで2026年最新ルールを解説。",
    "중국 지하철 노선도와 알리페이 지하철 QR·해외카드 태그 방법, 매번 필수인 지하철 보안검색, 고덕지도(AMap)·애플지도 및 알리페이 디디 호출법까지 한 번에 정리."
  ),
  updated: "2026-12-26",
  readMin: 6,
  keyPoints: [
    t4(
      "Forget Google Maps: Due to China's coordinate offset (GCJ-02), Google pins shift by 100–500 m (0.1–0.3 miles) and miss new subway lines. Use Apple Maps on iPhone or AMap Global on Android.",
      "别用谷歌地图：受坐标系偏移影响，谷歌地图定位偏差可达 100–500 米且缺少新地铁线。iPhone 直接用苹果地图，安卓提前装高德地图国际版（AMap Global）。",
      "Googleマップは非推奨：中国独自の測地系（GCJ-02）により位置が100〜500mズレ、新設の地下鉄路線も未反映です。iPhoneはAppleマップ、Androidは高徳地図（AMap Global）を使いましょう。",
      "구글 지도는 비추천: 중국 좌표 오차(GCJ-02)로 위치가 100~500m 어긋나고 신규 지하철 노선도 누락되어 있습니다. 아이폰은 애플 지도, 안드로이드는 고덕지도(AMap Global)를 사용하세요."
    ),
    t4(
      "Skip Uber — Use DiDi inside Alipay: Open DiDi Travel right inside Alipay for 100% English search, upfront pricing (~$2.50–$8.00 / ¥18–58), and auto-translated driver chat — no +86 number required.",
      "在支付宝里用英文叫滴滴：无需独立 App 或 +86 手机号，全英文搜目的地、明码标价（市区约 ¥18–58 / $2.50–$8），司机消息自动翻译。",
      "配車はアリペイ内のDiDiが最強：中国の電話番号（+86）も別アプリも不要。英語検索・事前確定料金（市内約18〜58元）・チャット自動翻訳付きで安心です。",
      "우버 대신 알리페이 내 디디(DiDi) 택시: 중국 번호(+86)나 별도 앱 없이 알리페이 안에서 바로 호출 가능! 영문 검색·사전 확정 요금(시내 약 18~58위안)·기사 채팅 자동 번역까지 지원됩니다."
    ),
    t4(
      "Subways Cost Under $1 (¥2–10): Tap contactless Visa/Mastercard directly on Beijing & Shanghai airport/metro turnstiles, or activate an Alipay Transport QR pass in 10 seconds anywhere else.",
      "地铁单程不到 1 美元（¥2–10）：北京全线及上海磁悬浮等可直接拍境外 Visa/Mastercard 进站，其余城市 10 秒开通支付宝乘车码。",
      "地下鉄は1回2〜10元と激安：北京全線や上海リニア等はVisa/Mastercardのタッチ決済でそのまま乗車可。その他の都市もアリペイの「交通（乗降QR）」を10秒で開通できます。",
      "지하철 요금은 약 2~10위안: 베이징 전 노선과 상하이 자기부상열차 등은 해외 Visa/Mastercard 컨택리스 카드를 바로 태그해 탑승 가능하며, 그 외 도시는 알리페이 교통 QR을 10초 만에 발급해 쓰면 됩니다."
    ),
    t4(
      "Street Taxis Use the Meter & Take Cash: Keep small bills as backup, insist on the meter, and show your destination in Chinese using the live address card below.",
      "正规出租车打表且仍收现金：坚持打表、拒坐机场拉客一口价，并用下方实时中文地址卡全屏展示给司机。",
      "流しタクシーはメーター制＆現金もOK：空港の客引きによる言い値交渉は断り、必ずメーター走行を確認。下の「中国語住所カード」を運転手に見せれば確実です。",
      "일반 택시는 미터기 요금·현금 결제 가능: 공항 호객 행위의 흥정 요금은 거절하고 미터기 사용을 확인하세요. 아래 '실시간 중국어 주소 카드'를 기사에게 보여주면 정확합니다."
    ),
  ],
  sections: [
    {
      id: "at-a-glance",
      heading: t4("City transport at a glance", "城市出行方式 5 秒速览", "中国都市の移動手段・5秒まとめ", "중국 도시 이동 수단 한눈에 보기"),
      blocks: [
        { type: "widget", widget: "cityTransportHub" },
      ],
    },
    {
      id: "maps",
      heading: t4("Maps: why Google Maps fails & what to use", "地图：为什么谷歌地图不好用、该用什么", "地図アプリ：Googleマップが使えない理由と代替アプリ", "지도 앱: 구글 지도가 안 맞는 이유와 추천 지도"),
      blocks: [
        {
          type: "p",
          text: t4(
            "Even on international roaming data, Google Maps in Mainland China uses outdated data shifted by 100–500 m (0.1–0.3 miles) and misses half of China's modern metro exits. Pick your phone type below:",
            "即使使用国际漫游网络，谷歌地图在中国大陆的数据依然陈旧且存在 100–500 米偏移，缺少大量新建地铁出口。请选择您的手机系统查看方案：",
            "国際ローミング通信を使っていても、中国本土のGoogleマップは地図データが古く100〜500mのズレがあり、新しい地下鉄出口も載っていません。お使いのスマホに合わせて以下を選んでください：",
            "해외 로밍 데이터를 쓰더라도 중국 본토의 구글 지도는 데이터가 오래되고 100~500m 위치 오차가 있으며 신설 지하철 출구도 빠져 있습니다. 사용 중인 스마트폰에 맞춰 아래 방법을 선택하세요:"
          ),
        },
        { type: "widget", widget: "mapDeviceSwitcher" },
        {
          type: "callout",
          tone: "tip",
          title: t4(
            "AMap (Gaode) not searching or saving outside China?",
            "高德地图在海外搜不到地名或存不了收藏夹？",
            "日本にいる間、高徳地図（AMap）で検索・保存ができないときは？",
            "한국에서 고덕지도(AMap) 검색이나 즐겨찾기 저장이 안 될 때?"
          ),
          text: t4(
            "AMap defaults to your current overseas location, so typing a Chinese landmark from home often returns zero results. Fix: manually pinch-zoom and pan the map over Beijing/Shanghai first, then search — or bookmark your hotels & sights in Trip.com or Alipay's DiDi mini-program instead. When arriving on foot, always double-check the Chinese characters on the shopfront sign against AMap, since translated English names can differ.",
            "高德地图在境外打开时会默认定位在你当前所在国家，直接搜中国地名常显示无结果。解决办法：先手动把地图缩放并拖到北京/上海等中国城市上空再搜索；或直接把酒店和景点收藏在 Trip.com 或支付宝滴滴小程序里。步行到达门口时，务必核对招牌上的中文字符，因为英文译名常有出入。",
            "海外から高徳地図を開くと現在地周辺を検索してしまい、中国の施設がヒットしないことがあります。先に地図を手動で北京や上海へ動かしてから検索するか、ホテル・観光地はTrip.comやアリペイ内DiDiに保存しておきましょう。徒歩で到着した際は、英語表記と異なる場合があるため店舗看板の漢字を地図と照合すると確実です。",
            "해외에서 고덕지도를 열면 현재 위치 기준으로 검색되어 중국 장소가 나오지 않는 경우가 많습니다. 지도를 먼저 손으로 베이징·상하이 등 목적지 도시로 옮긴 뒤 검색하거나, 호텔·명소는 트립닷컴이나 알리페이 디디에 저장해 두세요. 도보 도착 시에는 영문 번역명이 다를 수 있으므로 매장 간판의 한자를 지도와 대조하는 것이 정확합니다."
          ),
        },
      ],
    },
    {
      id: "metro",
      heading: t4(
        "Metro & buses: security checks, tap-to-ride & Apple Wallet",
        "地铁与公交：每次必过安检、刷码乘车与 Apple Wallet 提醒",
        "地下鉄・バス：毎回の荷物検査・タッチ決済・Apple Walletの注意点",
        "지하철·버스: 매번 필수 짐 검사, 카드 태그 및 애플 월렛 주의사항"
      ),
      blocks: [
        { type: "widget", widget: "metroSplitCard" },
        {
          type: "callout",
          tone: "warn",
          title: t4(
            "Mandatory X-ray security at EVERY metro entry — pack a light EDC bag!",
            "每次进地铁站必过 X 光安检——建议背轻便随身小包！",
            "中国の地下鉄は毎回「荷物検査（X線・液体チェック）」が必須！",
            "중국 지하철은 매번 X-ray 보안검색 필수 — 가벼운 크로스백 추천!"
          ),
          text: t4(
            "Every single subway entrance in China has airport-style X-ray bag scanners and liquid detectors (staff may ask you to take a sip of your water bottle or test it on a scanner). Leave pocket knives, large aerosol sprays (>120 ml) and flammables at your hotel, and carry a light everyday crossbody bag instead of a bulky backpack so you breeze through 4–6 daily transfers.",
            "中国所有城市每次进地铁站都必须将所有包袋过 X 光安检机，水杯/饮料可能被要求喝一口或放液体检测仪。切勿携带瑞士军刀、大容量喷雾（超过 120ml）或易燃品；日常逛城强烈建议背轻便斜挎小包，每天上下四五次地铁会轻松很多。",
            "中国ではすべての地下鉄駅で入場するたびにX線による荷物検査と液体チェックがあります（飲み物は一口飲むか検査機に載せるよう求められることも）。果物ナイフや大容量スプレー缶は持ち込み不可。1日に何度も乗降するため、大きなリュックより軽量のショルダーバッグ・サコッシュで動くと圧倒的に快適です。",
            "중국 모든 지하철역은 입장할 때마다 X-ray 가방 검색과 액체 검사를 거칩니다(물병은 한 모금 마시거나 검사기에 올려야 할 수 있음). 휴대용 칼·대용량 스프레이는 반입 금지이며, 하루 여러 번 환승하므로 큰 배낭보다 가벼운 크로스백을 추천합니다."
          ),
        },
        {
          type: "callout",
          tone: "tip",
          title: t4(
            "4 Metro & Transfer Traps Foreigners Always Hit (City Switch, Gates, Exits & Service Center)",
            "外国游客坐中国地铁最常踩的 4 个坑（换城切码、换乘误出站、找出口与找客服）",
            "中国地下鉄で外国人がつまずく4大ポイント（都市切替・乗換ミス・出口・有人窓口）",
            "중국 지하철에서 외국인이 자주 겪는 4가지 실수 (도시 전환·환승·출구·고객센터)"
          ),
          text: t4(
            "1) Switch City QR in Alipay: Each Chinese city has its own metro pass under Alipay → Transport. When moving from Beijing to Shanghai, tap the city name at top-left to activate the new city's QR (5 seconds). 2) Don't scan out while transferring: Follow overhead bilingual 'Transfer / 换乘' signs — accidentally exiting the gates means paying again AND repeating X-ray bag security. 3) Check Exit Letters/Numbers first: Major hubs have 10+ exits; check your exact exit (e.g., Exit 4 / B) on AMap or Apple Maps before leaving the gate. 4) Gate error or dead phone → Service Center (客服中心): First turn off VPN and raise screen brightness; if still stuck, walk to the glass Service Center booth with your passport — staff fix missed scans or issue cash tickets in 30 seconds.",
            "1）换城市必切 Alipay 乘车码：每座城市的地铁码在支付宝「出行」里独立开通，从北京飞到上海后务必点左上角切换城市重新点一下开通；2）站内换乘别误刷出闸机：顺头顶中英双语「换乘 / Transfer」牌走，误刷出站不仅多扣起步价，还得重新排一次 X 光安检；3）提前看清出口编号：大站常有 10+ 个出口，出闸前先用高德或 Apple Maps 看准出口号（如 B 口/4 号口）；4）闸机报错/漏刷/没电 → 找「客服中心（Service Center）」：先关 VPN、调高屏幕亮度，仍刷不开直接找闸机旁玻璃亭客服中心出示护照，30 秒就能人工补票解锁。",
            "1）都市移動時はAlipay「出行（Transport）」左上で都市を切り替えて新しい地下鉄QRを有効化しましょう。2）乗換時は頭上の「换乘 / Transfer」表示に従い、誤って改札を出ないこと（再入場には運賃再払い＋X線検査やり直しが必要）。3）大型駅は出口が10個以上あるため、高徳地図やAppleマップで出口番号（A/Bや1/2等）を事前確認。4）QRエラー・充電切れ時はVPNオフ＆輝度最大を確認し、解決しなければ改札横のガラス張り「客服中心（Service Center）」でパスポートを見せれば30秒で現金精算・解除してもらえます。",
            "1) 도시 이동 시 알리페이 '出行(Transport)' 좌측 상단에서 도시를 전환해 새 지하철 QR을 활성화하세요. 2) 환승 시 천장의 '换乘 / Transfer' 표지를 따라가야 하며, 실수로 개찰구 밖으로 나가면 요금 재결제와 X-ray 재검사를 거쳐야 합니다. 3) 대형역은 출구가 10개 이상이므로 고덕지도·애플지도에서 정확한 출구 번호를 먼저 확인하세요. 4) QR 오류·배터리 방전 시 VPN 끄기 및 화면 밝기 최대 확인 후, 개찰구 옆 '고객센터(客服中心)' 부스에서 여권을 보여주면 30초 만에 해결됩니다."
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "Apple Wallet China transit cards need a local Chinese card: Adding a Beijing/Shanghai China T-Union transit card inside Apple Wallet requires a mainland China UnionPay debit/credit card. Don't waste time troubleshooting it — Alipay Transport QR (or tapping a physical Visa/Mastercard where supported) works in 10 seconds with foreign cards.",
              "Apple Wallet 交通卡需要中国内地银行卡：在 iPhone 钱包里开通北京/上海交通联合卡必须用中国内地银联卡充值。别折腾 Apple Wallet，直接用支付宝“出行”乘车码（或在支持城市拍外卡实体卡）10 秒搞定。",
              "Apple Walletの中国交通系ICは中国本土の銀聯カードが必要：iPhoneで北京・上海の交通カードを発行・チャージするには中国本土の銀聯カードが必須です。無理に設定せず、海外カード連携済みのアリペイ「交通（乗降QR）」またはVisa/Mastercardタッチ決済を使えば10秒で乗車できます。",
              "애플 월렛 중국 교통카드는 중국 본토 은행카드 필수: 아이폰 지갑에서 베이징·상하이 교통카드를 충전하려면 중국 본토 은련(UnionPay) 카드가 필요합니다. 시간 낭비하지 말고 해외카드가 연결된 알리페이 교통 QR(또는 지원 도시에서 해외카드 직접 태그)을 쓰세요."
            ),
            t4(
              "Tiered-fare buses require tap-in AND tap-out (tap twice): On suburban or distance-based buses (like Great Wall or airport-suburb routes), you MUST scan your Alipay Bus QR or tap your card BOTH when boarding at the front door AND when exiting at the rear door — otherwise you are automatically charged the maximum end-of-line fare.",
              "分段计价公交车必须“上车刷一次、下车再刷一次”：乘坐郊区或按里程计费的公交车时，前门上车扫完支付宝公交码后，后门下车前务必再扫一次，否则系统会自动按全程最高票价扣费。",
              "距離制バスは「乗車時＋降車時の2回スキャン」が必須：郊外バスや万里の長城方面など距離制の路線バスでは、前扉の乗車時だけでなく後ろ扉の降車時にも必ずアリペイQRやカードをかざしてください。忘れると終点までの最高運賃が自動引き落としされます。",
              "구간 요금제 버스는 '승차·하차 모두 태그(2회)' 필수: 교외 노선이나 만리장성 방면 등 거리 비례제 버스는 앞문 승차 시뿐만 아니라 뒷문 하차 시에도 반드시 알리페이 버스 QR이나 카드를 다시 찍어야 합니다. 안 찍으면 종점까지의 최고 요금이 자동 청구됩니다."
            ),
          ],
        },
        { type: "tool", tool: "china-metro-maps" },
      ],
    },
    {
      id: "didi",
      heading: t4(
        "Hailing DiDi in English inside Alipay (no +86 number)",
        "在支付宝里用英文叫滴滴（无需 +86 号码）",
        "アリペイ内でDiDi配車を呼ぶ方法（中国番号＋86不要）",
        "알리페이 안에서 디디(DiDi) 택시 부르기 (중국 번호 +86 불필요)"
      ),
      blocks: [
        { type: "widget", widget: "didiTimelineMockup" },
        {
          type: "callout",
          tone: "info",
          title: t4(
            "What if the DiDi driver calls you speaking Mandarin or local dialect?",
            "滴滴司机打电话讲中文或方言听不懂怎么办？",
            "DiDi運転手から中国語・方言で電話がかかってきたら？",
            "디디 기사가 중국어나 사투리로 전화를 걸어오면?"
          ),
          text: t4(
            "Drivers frequently call to ask “Where are you?” — often in a strong local accent. First, always drop your pickup pin at a clear landmark, hotel lobby, or side street off busy main arteries (drivers cannot legally stop on red-curb avenues). Second, if they call, just hang up politely and paste this exact message into the in-app DiDi chat:",
            "司机接单后常会打电话用中文或地方口音问“你在哪儿”。首先，上车点尽量选酒店大堂、明确地标或支路门口（主干道禁停，司机停不了车）；其次，听不懂电话可直接礼貌挂断，把下面这段话直接复制发到滴滴内置聊天框里：",
            "配車後、運転手から「今どこ？」と確認電話が来ることがよくあります。まず乗車地点はホテル正面や分かりやすい脇道に設定しましょう（大通りは駐停車禁止）。電話の内容が分からなければ一度丁寧に切り、DiDiアプリ内のチャットに下の定型文をそのまま送れば伝わります：",
            "배차 후 기사가 \"어디 계세요?\"라고 전화를 거는 경우가 잦습니다. 우선 탑승 위치는 호텔 로비 앞이나 큰길에서 살짝 벗어난 골목으로 지정하세요(대로변 주정차 금지). 전화가 안 통하면 정중히 끊고 디디 앱 내 채팅창에 아래 문구를 그대로 복사해 보내면 됩니다:"
          ),
        },
        {
          type: "show",
          zh: "对不起我是外国人，中文不好，请直接按定位来接，我站在大门口",
          meaning: t4(
            "Sorry, I'm a foreigner and don't speak Chinese well. Please pick me up at the map pin — I am standing right at the main entrance.",
            "对不起我是外国人，中文不好，请直接按定位来接，我站在大门口。",
            "すみません、外国人で中国語がよく分かりません。地図のピン通りにお願いします。正面入口に立っています。",
            "죄송합니다, 외국인이라 중국어를 잘 못합니다. 지도 핀 위치로 와주세요. 정문 앞에 서 있습니다."
          ),
        },
        {
          type: "callout",
          tone: "tip",
          title: t4(
            "Upgrade to DiDi Premier (专车) or Select (优享) for just ¥10–¥20 (~$1.50–$3) more",
            "多花 ¥10–¥20 升级滴滴「专车」或「优享」，体验天差地别",
            "プラス10〜20元で「優享（Select）」や「専車（Premier）」にすると段違いに快適",
            "10~20위안만 더해 디디 '유샹(Select)' 또는 '좐처(Premier)'를 타면 쾌적함이 다릅니다"
          ),
          text: t4(
            "Budget DiDi Express (快车) drivers sometimes drive aggressively (heavy EV regenerative braking that causes motion sickness) or turn off the air conditioning in summer to save EV battery. Selecting DiDi Select (优享) or Premier (专车) usually adds only ¥10–¥20 (~$1.50–$3) per ride and guarantees working AC, a cleaner quiet cabin, and much smoother driving.",
            "最便宜的滴滴「快车」偶尔会遇到猛踩油门/电车强动能回收导致晕车，或者夏天司机为了省电不开空调的情况。勾选「优享」或「专车」单程通常只贵 ¥10–¥20（约 $1.50–$3），却能稳定享受足量空调、安静整洁的车厢和更平稳的驾驶体验。",
            "最安の「快車（Express）」はEV特有の強い回生ブレーキで車酔いしやすかったり、夏場に節電でエアコンを切られたりすることがあります。「優享（Select）」や「専車（Premier）」なら1回プラス10〜20元（約200〜400円）ほどで、しっかり冷えた車内・清潔な座席・丁寧な運転が保証されます。",
            "가장 저렴한 '콰이처(Express)'는 전기차 특유의 급제동(회생제동)으로 멀미가 나거나 여름에 배터리 절약을 위해 에어컨을 끄는 기사도 있습니다. '유샹(Select)'이나 '좐처(Premier)'는 1회당 10~20위안(약 2,000~4,000원)만 추가하면 쾌적한 에어컨과 깔끔한 차량, 안정적인 주행을 누릴 수 있습니다."
          ),
        },
      ],
    },
    {
      id: "sidewalk-safety",
      heading: t4(
        "Street safety: watch out for silent e-bikes & mopeds on sidewalks",
        "街头安全提醒：警惕人行道上“无声电动自行车”",
        "街歩きの安全注意：歩道を走る「無音の電動バイク」に要注意",
        "거리 안전 주의: 인도로 소리 없이 달려오는 전동 스쿠터·오토바이 조심"
      ),
      blocks: [
        {
          type: "callout",
          tone: "warn",
          title: t4(
            "Look over your shoulder before stepping sideways — especially with kids & seniors",
            "横向挪步前先回头看——带孩子和老人尤其要注意",
            "横に避ける前に必ず後ろを確認！子連れ・シニア旅行は特に注意",
            "옆으로 비키기 전 반드시 뒤를 확인하세요 — 아이·어르신 동반 시 필수"
          ),
          text: t4(
            "China's cities are packed with electric scooters and food-delivery mopeds that glide at 25 km/h completely silently — not just in bike lanes, but frequently cutting onto sidewalks and pedestrian crossings. Always glance over your shoulder before stepping sideways, exiting a taxi, or walking out of a shop doorway, and keep children and older family members on the inside edge of the sidewalk.",
            "中国城市街头有大量电动自行车和外卖电瓶车，行驶几乎完全无声，而且不仅在非机动车道穿行，也经常借道人行道或斑马线。在街上横向迈步、下出租车或走出商铺门口前，务必养成先回头看一眼的习惯；带小朋友和老人出行时，尽量让他们走人行道内侧。",
            "中国の都市部では時速25kmほどで走る電動バイクや配達スクーターが無音で迫ってきます。自転車道だけでなく歩道や横断歩道にも頻繁に入ってくるため、横に動く前・タクシーから降りる前・店から出る前は必ず後方を確認し、お子様やご年配の方は歩道の建物側を歩くようにしましょう。",
            "중국 도심에는 시속 25km로 소리 없이 달리는 전동 스쿠터와 배달 오토바이가 매우 많습니다. 자전거 도로뿐 아니라 인도와 횡단보도까지 자주 지나다니므로 옆으로 움직이거나 택시에서 내릴 때, 가게 문을 나설 때 반드시 뒤를 살피고, 아이와 어르신은 인도 안쪽으로 걷게 하세요."
          ),
        },
      ],
    },
    {
      id: "taxis",
      heading: t4(
        "Taxis: meter, cash & live driver address card",
        "出租车：打表、现金与实时地址卡",
        "タクシー：メーター・現金払い・運転手向け中国語住所カード",
        "택시: 미터기·현금 결제 및 기사에게 보여주는 중국어 주소 카드"
      ),
      blocks: [
        {
          type: "list",
          items: [
            t4(
              "Official taxis always use the meter (starts around ¥11–16 / ~$1.50–$2.20). Never accept fixed quotes from drivers soliciting rides inside airport arrival halls.",
              "正规出租车一律打表计价（起步价约 ¥11–16 / $1.50–$2.20），绝不坐到达厅内主动拉客的一口价黑车。",
              "正規タクシーは必ずメーター制（初乗り約11〜16元）。空港の到着ロビーで声をかけてくる客引きの言い値（白タク）には絶対に乗らないでください。",
              "정식 택시는 무조건 미터기 요금(기본요금 약 11~16위안)을 적용합니다. 공항 입국장 안에서 호객하는 불법 택시의 정액 흥정은 절대 응하지 마세요."
            ),
            t4(
              "Taxis accept Alipay, WeChat Pay, and cash (keep a few ¥10 and ¥20 notes as backup).",
              "出租车同时支持支付宝、微信支付和现金（备几张 10 元、20 元零钱作备用）。",
              "支払いはアリペイ・WeChat Payのほか現金も利用可能（10元・20元札を数枚持っておくと安心）。",
              "택시는 알리페이·위챗페이는 물론 현금 결제도 가능합니다(비상용으로 10위안·20위안 지폐 몇 장을 챙겨두세요)."
            ),
          ],
        },
        { type: "widget", widget: "liveTaxiCard" },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "How do I use Gaode (Amap) in English, and does Alipay have built-in maps?",
        "高德地图（Gaode / Amap）怎么调成英文？支付宝里自带地图吗？",
        "高徳地図（AMap）を英語で使うには？アリペイに地図機能はありますか？",
        "고덕지도(AMap)를 영어로 쓰는 법과 알리페이 내 지도 기능 여부는?"
      ),
      a: t4(
        "Download AMap Global (Gaode Maps) from the App Store or Google Play — it supports English search, walking navigation, and subway exits out of the box. Alipay does not have a standalone full navigation map, though its built-in DiDi mini-program shows live pickup pins and routes in English.",
        "在 App Store 或 Google Play 下载高德地图国际版（AMap Global），开箱即支持英文地名搜索、步行导航和地铁出口指引。支付宝本身没有独立的全功能地图，但内置的滴滴出行小程序提供全英文上车定位与路线地图。",
        "App StoreまたはGoogle Playで「AMap Global（高徳地図国際版）」を入れれば、そのまま英語検索・徒歩ナビ・地下鉄出口案内が使えます。アリペイ自体に単独のナビ地図はありませんが、内蔵のDiDiミニプログラム上で乗車位置とルートを英語確認できます。",
        "앱스토어나 구글 플레이에서 'AMap Global(고덕지도 국제판)'을 받으면 별도 설정 없이 영문 검색·도보 길찾기·지하철 출구 안내가 지원됩니다. 알리페이 자체에는 단독 길찾기 지도가 없지만, 내장된 디디 미니프로그램에서 영어로 탑승 위치와 경로를 볼 수 있습니다."
      ),
    },
    {
      q: t4(
        "What is the Shanghai Pass tourist card — should I buy one?",
        "上海交通卡 Shanghai Pass 是什么？值得买吗？",
        "上海の観光客向け交通カード「Shanghai Pass」とは？買うべき？",
        "상하이 관광객용 교통카드 'Shanghai Pass'란? 꼭 사야 하나요?"
      ),
      a: t4(
        "Shanghai Pass is a reloadable multi-purpose tourist transit card sold at Pudong (PVG) & Hongqiao (SHA) airports for metro, buses, taxis, ferries, and convenience stores (usable across 330+ Chinese cities via China T-Union). It is great if you want a physical card without scanning QR codes, though tapping a contactless Visa/Mastercard or using Alipay Transport QR is free and faster.",
        "Shanghai Pass 是浦东（PVG）/虹桥（SHA）机场发售的游客专用实体交通卡，可刷地铁、公交、出租车、轮渡和便利店（带交通联合标志，全国 330+ 城市通用）。不想每次扫二维码的游客很适合买一张；如果已有外卡或支付宝乘车码，直接刷更省事且无购卡费。",
        "浦東（PVG）・虹橋（SHA）空港で購入できるチャージ式の外国人向けICカードで、地下鉄・バス・タクシー・コンビニで使え、全国330都市以上の「交通連合」にも対応しています。毎回QRを出すのが面倒な方には便利ですが、発行費不要のアリペイ乗降QRやクレカのタッチ決済のほうが手軽です。",
        "푸동(PVG)·홍차오(SHA) 공항에서 판매하는 충전식 외국인 전용 교통카드로, 지하철·버스·택시·편의점 및 전국 330여 개 도시 교통연합 노선에서 쓸 수 있습니다. 실물 카드를 선호한다면 유용하지만, 카드 구매비가 없는 알리페이 교통 QR이나 해외카드 직접 태그가 더 간편합니다."
      ),
    },
    {
      q: t4(
        "Does Apple Maps work in China?",
        "苹果地图（Apple Maps）在中国好用吗？会偏移吗？",
        "中国でAppleマップ（Apple Maps）は使えますか？位置ズレはありますか？",
        "중국에서 애플 지도(Apple Maps)가 잘 작동하나요? 위치 오차가 있나요?"
      ),
      a: t4(
        "Yes! Once you land inside Mainland China, Apple Maps automatically switches to licensed AMap (Gaode) map data — meaning zero GCJ-02 GPS offset, accurate walking routes, and full English subway lines and station exits (A/B/C/D). On Android, install AMap Global (English UI) for the same accuracy.",
        "非常好用！一旦入境中国大陆，iPhone 上的苹果地图（Apple Maps）会自动切换为高德地图（AMap）底层数据——完全没有 GCJ-02 坐标偏移，支持精准步行导航和全英文地铁线路及出口字母（A/B/C/D）指引。安卓用户下载高德地图国际版（AMap Global）即可获得同样精度。",
        "はい、とても正確に使えます！中国本土に入ると、Appleマップは自動的に現地の高徳地図（AMap）データへ切り替わるため、GCJ-02のGPSズレがなく、徒歩ナビや地下鉄路線・出口番号（A/B/C/D）も英語/日本語で正確に表示されます。Androidの方はAMap Global（英語版）がおすすめです。",
        "네, 매우 정확하게 작동합니다! 중국 본토에 들어가면 아이폰 애플 지도가 자동으로 현지 고덕지도(AMap) 데이터로 전환되어 GCJ-02 GPS 오차가 전혀 없으며, 도보 길찾기와 지하철 노선·출구(A/B/C/D)까지 영어로 정확히 안내합니다. 안드로이드는 AMap Global을 설치하세요."
      ),
    },
    {
      q: t4(
        "Does Google Maps work in China?",
        "谷歌地图在中国能用吗？",
        "中国でGoogleマップは使えますか？",
        "중국에서 구글 지도가 작동하나요?"
      ),
      a: t4(
        "Not reliably. Even on international roaming data, Google's China map is outdated and shifted by up to 500 m (0.3 miles). Use Apple Maps on iPhone or AMap Global (English UI) on Android.",
        "不好用。即使使用国际漫游网络，谷歌的中国地图也存在数据陈旧和最高 500 米的偏移。iPhone 请直接用苹果地图，安卓请提前安装高德地图国际版（英文界面）。",
        "正確には使えません。国際ローミング通信でも地図が古く最大500mズレるため、iPhoneはAppleマップ、Androidは高徳地図（AMap Global・英語UI）を使ってください。",
        "정확하지 않습니다. 해외 로밍을 써도 데이터가 오래되고 최대 500m 오차가 생깁니다. 아이폰은 애플 지도, 안드로이드는 고덕지도 국제판(AMap Global)을 이용하세요."
      ),
    },
    {
      q: t4(
        "Can I use DiDi without a Chinese (+86) phone number?",
        "没有中国手机号能用滴滴吗？",
        "中国の電話番号（+86）なしでDiDiは使えますか？",
        "중국 휴대폰 번호(+86) 없이 디디(DiDi)를 쓸 수 있나요?"
      ),
      a: t4(
        "Yes. Open the DiDi mini-program inside Alipay — it works 100% in English with your foreign phone number and charges your linked card automatically.",
        "能。直接在支付宝里打开滴滴出行小程序即可，支持境外手机号与全英文界面，下车自动从绑定的外卡扣款。",
        "はい、使えます。アリペイ内のDiDiミニプログラムなら日本・海外の電話番号のまま英語UIで配車でき、登録カードから自動決済されます。",
        "네. 알리페이 안의 디디 미니프로그램을 열면 한국 휴대폰 번호와 영문 UI로 바로 호출할 수 있고, 하차 시 등록된 해외카드로 자동 결제됩니다."
      ),
    },
    {
      q: t4(
        "Can I tap my foreign Visa or Mastercard on Chinese subways?",
        "在中国坐地铁能直接拍境外 Visa/Mastercard 吗？",
        "中国の地下鉄で日本・海外発行のVisa/Mastercardをタッチ決済できますか？",
        "중국 지하철에서 해외 Visa/Mastercard를 바로 태그해 탈 수 있나요?"
      ),
      a: t4(
        "Yes in major gateways: Beijing (all metro lines + Capital/Daxing Airport Express), Shanghai Maglev, and Chengdu Airport Express accept contactless Visa/Mastercard directly at the gate. Everywhere else, use the Alipay Transport QR code.",
        "在主要枢纽城市可以：北京全线及两大机场线、上海磁悬浮、成都机场快线支持直接拍境外 Visa/Mastercard 实体卡进站；其他城市使用支付宝乘车码即可。",
        "主要都市で対応しています。北京（全地下鉄＋首都/大興空港線）、上海リニア、成都空港線は改札でそのままVisa/Mastercardタッチ決済が可能です。その他の都市はアリペイの乗降QRコードを使いましょう。",
        "주요 관문 도시에서 가능합니다. 베이징(지하철 전 노선+수도/다싱 공항선), 상하이 자기부상열차, 청두 공항선은 개찰구에서 바로 해외 Visa/Mastercard를 태그할 수 있으며, 그 외 도시는 알리페이 교통 QR을 이용하면 됩니다."
      ),
    },
    {
      q: t4(
        "Do I have to go through X-ray security every time I enter a Chinese subway?",
        "在中国每次坐地铁都要过行李安检吗？",
        "中国の地下鉄は毎回「荷物検査」がありますか？飲み物や持ち込み禁止物は？",
        "중국 지하철을 탈 때마다 매번 보안검색(짐 검사)을 받아야 하나요?"
      ),
      a: t4(
        "Yes — every single metro station entrance in China requires placing all bags (even small purses) through an X-ray machine, and staff may inspect water bottles with a liquid scanner or ask you to take a sip. Avoid carrying pocket knives or large aerosols (>120 ml), and pack a light crossbody bag for fast daily transfers.",
        "是的，中国所有城市的地铁站每次进站都必须过 X 光行李安检，饮料/水杯可能需要测液体或喝一口。请勿携带折叠小刀或超过 120ml 的压缩喷雾，日常出行背轻便斜挎包最省心。",
        "はい。中国の地下鉄では駅に入るたび毎回X線による荷物検査が必須で、ペットボトルや水筒は検査機に載せるか一口飲んで確認されます。ポケットナイフや120ml超のスプレー缶・引火物は持ち込み不可なので、軽量のショルダーバッグで移動するのがおすすめです。",
        "네. 중국의 모든 지하철역은 입장할 때마다 X-ray 가방 검색을 거쳐야 하며, 물병이나 음료는 액체 검사기에 올리거나 한 모금 마셔 확인합니다. 휴대용 칼·120ml 초과 스프레이는 반입 금지이므로 가벼운 크로스백을 챙기면 편합니다."
      ),
    },
    {
      q: t4(
        "Do taxis in China still take cash?",
        "中国的出租车还收现金吗？",
        "中国のタクシーは今でも現金が使えますか？",
        "중국 택시는 아직도 현금을 받나요?"
      ),
      a: t4(
        "Yes, official metered taxis accept cash as well as Alipay and WeChat Pay.",
        "收。正规打表出租车均收现金，同时也支持支付宝和微信支付。",
        "はい、正規のメータータクシーはアリペイ・WeChat Payに加えて現金払いにも対応しています。",
        "네, 정식 미터기 택시는 알리페이·위챗페이뿐만 아니라 현금 결제도 모두 받습니다."
      ),
    },
  ],
  related: ["essential-apps", "alipay-wechat-pay", "internet-esim", "shared-bikes", "airports", "high-speed-trains"],
};

export default guide;
