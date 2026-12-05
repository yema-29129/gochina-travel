import type { Guide } from "@/data/types";
import { t2, t4 } from "@/lib/i18n";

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
    "Getting Around China (2026): Apple Maps, AMap Global, Metro Cards & DiDi Foreign Card Setup",
    "2026 中国城市出行攻略：苹果地图、高德英文版、地铁拍外卡与滴滴绑外卡教程",
    "中国 地下鉄 荷物検査・乗り方＆地図・DiDiガイド（2026）：アリペイ・クレカ決済対応",
    "중국 지하철 노선도·알리페이 지하철 타는법 & 고덕지도·디디 가이드 (2026)"
  ),
  summary: t4(
    "Skip Google Maps and street-hailing headaches. Navigate accurately in English, tap Visa/Mastercard on subways, pass metro X-ray checks smoothly, and pay DiDi with a foreign card inside Alipay.",
    "告别谷歌地图偏移与路边拦车烦恼：用苹果地图或高德英文版精准导航、拍外卡或支付宝坐地铁、轻松通过地铁安检，并在支付宝内绑外卡叫滴滴（无需 +86 号码）。",
    "中国の地下鉄の乗り方と毎回必須の荷物検査（X線・液体チェック）、高徳地図(AMap)・Appleマップの使い方、アリペイ内DiDiの配車方法まで2026年最新ルールを解説。",
    "중국 지하철 노선도와 알리페이 지하철 QR·해외카드 태그 방법, 매번 필수인 지하철 보안검색, 고덕지도(AMap)·애플지도 및 알리페이 디디 호출법까지 한 번에 정리."
  ),
  updated: "2026-12-01",
  readMin: 6,
  keyPoints: [
    t2(
      "Forget Google Maps: Due to China's coordinate offset (GCJ-02), Google pins shift by 100–500 m (0.1–0.3 miles) and miss new subway lines. Use Apple Maps on iPhone or AMap Global on Android.",
      "别用谷歌地图：受坐标系偏移影响，谷歌地图定位偏差可达 100–500 米且缺少新地铁线。iPhone 直接用苹果地图，安卓提前装高德地图国际版（AMap Global）。"
    ),
    t2(
      "Skip Uber — Use DiDi inside Alipay: Open DiDi Travel right inside Alipay for 100% English search, upfront pricing (~$2.50–$8.00 / ¥18–58), and auto-translated driver chat — no +86 number required.",
      "在支付宝里用英文叫滴滴：无需独立 App 或 +86 手机号，全英文搜目的地、明码标价（市区约 ¥18–58 / $2.50–$8），司机消息自动翻译。"
    ),
    t2(
      "Subways Cost Under $1 (¥2–10): Tap contactless Visa/Mastercard directly on Beijing & Shanghai airport/metro turnstiles, or activate an Alipay Transport QR pass in 10 seconds anywhere else.",
      "地铁单程不到 1 美元（¥2–10）：北京全线及上海磁悬浮等可直接拍境外 Visa/Mastercard 进站，其余城市 10 秒开通支付宝乘车码。"
    ),
    t2(
      "Street Taxis Use the Meter & Take Cash: Keep small bills as backup, insist on the meter, and show your destination in Chinese using the live address card below.",
      "正规出租车打表且仍收现金：坚持打表、拒坐机场拉客一口价，并用下方实时中文地址卡全屏展示给司机。"
    ),
  ],
  sections: [
    {
      id: "at-a-glance",
      heading: t2("City transport at a glance", "城市出行方式 5 秒速览"),
      blocks: [
        { type: "widget", widget: "cityTransportHub" },
      ],
    },
    {
      id: "maps",
      heading: t2("Maps: why Google Maps fails & what to use", "地图：为什么谷歌地图不好用、该用什么"),
      blocks: [
        {
          type: "p",
          text: t2(
            "Even on international roaming data, Google Maps in Mainland China uses outdated data shifted by 100–500 m (0.1–0.3 miles) and misses half of China's modern metro exits. Pick your phone type below:",
            "即使使用国际漫游网络，谷歌地图在中国大陆的数据依然陈旧且存在 100–500 米偏移，缺少大量新建地铁出口。请选择您的手机系统查看方案："
          ),
        },
        { type: "widget", widget: "mapDeviceSwitcher" },
        {
          type: "callout",
          tone: "tip",
          title: t2("AMap (Gaode) not searching or saving outside China?", "高德地图在海外搜不到地名或存不了收藏夹？"),
          text: t2(
            "AMap defaults to your current overseas location, so typing a Chinese landmark from home often returns zero results. Fix: manually pinch-zoom and pan the map over Beijing/Shanghai first, then search — or bookmark your hotels & sights in Trip.com or Alipay's DiDi mini-program instead. When arriving on foot, always double-check the Chinese characters on the shopfront sign against AMap, since translated English names can differ.",
            "高德地图在境外打开时会默认定位在你当前所在国家，直接搜中国地名常显示无结果。解决办法：先手动把地图缩放并拖到北京/上海等中国城市上空再搜索；或直接把酒店和景点收藏在 Trip.com 或支付宝滴滴小程序里。步行到达门口时，务必核对招牌上的中文字符，因为英文译名常有出入。"
          ),
        },
      ],
    },
    {
      id: "metro",
      heading: t2("Metro & buses: security checks, tap-to-ride & Apple Wallet", "地铁与公交：每次必过安检、刷码乘车与 Apple Wallet 提醒"),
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
          type: "list",
          items: [
            t2(
              "Apple Wallet China transit cards need a local Chinese card: Adding a Beijing/Shanghai China T-Union transit card inside Apple Wallet requires a mainland China UnionPay debit/credit card. Don't waste time troubleshooting it — Alipay Transport QR (or tapping a physical Visa/Mastercard where supported) works in 10 seconds with foreign cards.",
              "Apple Wallet 交通卡需要中国内地银行卡：在 iPhone 钱包里开通北京/上海交通联合卡必须用中国内地银联卡充值。别折腾 Apple Wallet，直接用支付宝“出行”乘车码（或在支持城市拍外卡实体卡）10 秒搞定。"
            ),
            t2(
              "Tiered-fare buses require tap-in AND tap-out (tap twice): On suburban or distance-based buses (like Great Wall or airport-suburb routes), you MUST scan your Alipay Bus QR or tap your card BOTH when boarding at the front door AND when exiting at the rear door — otherwise you are automatically charged the maximum end-of-line fare.",
              "分段计价公交车必须“上车刷一次、下车再刷一次”：乘坐郊区或按里程计费的公交车时，前门上车扫完支付宝公交码后，后门下车前务必再扫一次，否则系统会自动按全程最高票价扣费。"
            ),
          ],
        },
        { type: "tool", tool: "china-metro-maps" },
      ],
    },
    {
      id: "didi",
      heading: t2("Hailing DiDi in English inside Alipay (no +86 number)", "在支付宝里用英文叫滴滴（无需 +86 号码）"),
      blocks: [
        { type: "widget", widget: "didiTimelineMockup" },
        {
          type: "callout",
          tone: "info",
          title: t2("What if the DiDi driver calls you speaking Mandarin or local dialect?", "滴滴司机打电话讲中文或方言听不懂怎么办？"),
          text: t2(
            "Drivers frequently call to ask “Where are you?” — often in a strong local accent. First, always drop your pickup pin at a clear landmark, hotel lobby, or side street off busy main arteries (drivers cannot legally stop on red-curb avenues). Second, if they call, just hang up politely and paste this exact message into the in-app DiDi chat:",
            "司机接单后常会打电话用中文或地方口音问“你在哪儿”。首先，上车点尽量选酒店大堂、明确地标或支路门口（主干道禁停，司机停不了车）；其次，听不懂电话可直接礼貌挂断，把下面这段话直接复制发到滴滴内置聊天框里："
          ),
        },
        {
          type: "show",
          zh: "对不起我是外国人，中文不好，请直接按定位来接，我站在大门口",
          meaning: t2(
            "Sorry, I'm a foreigner and don't speak Chinese well. Please pick me up at the map pin — I am standing right at the main entrance.",
            "对不起我是外国人，中文不好，请直接按定位来接，我站在大门口。"
          ),
        },
        {
          type: "callout",
          tone: "tip",
          title: t2(
            "Upgrade to DiDi Premier (专车) or Select (优享) for just ¥10–¥20 (~$1.50–$3) more",
            "多花 ¥10–¥20 升级滴滴「专车」或「优享」，体验天差地别"
          ),
          text: t2(
            "Budget DiDi Express (快车) drivers sometimes drive aggressively (heavy EV regenerative braking that causes motion sickness) or turn off the air conditioning in summer to save EV battery. Selecting DiDi Select (优享) or Premier (专车) usually adds only ¥10–¥20 (~$1.50–$3) per ride and guarantees working AC, a cleaner quiet cabin, and much smoother driving.",
            "最便宜的滴滴「快车」偶尔会遇到猛踩油门/电车强动能回收导致晕车，或者夏天司机为了省电不开空调的情况。勾选「优享」或「专车」单程通常只贵 ¥10–¥20（约 $1.50–$3），却能稳定享受足量空调、安静整洁的车厢和更平稳的驾驶体验。"
          ),
        },
      ],
    },
    {
      id: "sidewalk-safety",
      heading: t2("Street safety: watch out for silent e-bikes & mopeds on sidewalks", "街头安全提醒：警惕人行道上“无声电动自行车”"),
      blocks: [
        {
          type: "callout",
          tone: "warn",
          title: t2("Look over your shoulder before stepping sideways — especially with kids & seniors", "横向挪步前先回头看——带孩子和老人尤其要注意"),
          text: t2(
            "China's cities are packed with electric scooters and food-delivery mopeds that glide at 25 km/h completely silently — not just in bike lanes, but frequently cutting onto sidewalks and pedestrian crossings. Always glance over your shoulder before stepping sideways, exiting a taxi, or walking out of a shop doorway, and keep children and older family members on the inside edge of the sidewalk.",
            "中国城市街头有大量电动自行车和外卖电瓶车，行驶几乎完全无声，而且不仅在非机动车道穿行，也经常借道人行道或斑马线。在街上横向迈步、下出租车或走出商铺门口前，务必养成先回头看一眼的习惯；带小朋友和老人出行时，尽量让他们走人行道内侧。"
          ),
        },
      ],
    },
    {
      id: "taxis",
      heading: t2("Taxis: meter, cash & live driver address card", "出租车：打表、现金与实时地址卡"),
      blocks: [
        {
          type: "list",
          items: [
            t2("Official taxis always use the meter (starts around ¥11–16 / ~$1.50–$2.20). Never accept fixed quotes from drivers soliciting rides inside airport arrival halls.", "正规出租车一律打表计价（起步价约 ¥11–16 / $1.50–$2.20），绝不坐到达厅内主动拉客的一口价黑车。"),
            t2("Taxis accept Alipay, WeChat Pay, and cash (keep a few ¥10 and ¥20 notes as backup).", "出租车同时支持支付宝、微信支付和现金（备几张 10 元、20 元零钱作备用）。"),
          ],
        },
        { type: "widget", widget: "liveTaxiCard" },
      ],
    },
  ],
  faq: [
    {
      q: t2("How do I use Gaode (Amap) in English, and does Alipay have built-in maps?", "高德地图（Gaode / Amap）怎么调成英文？支付宝里自带地图吗？"),
      a: t2(
        "Download AMap Global (Gaode Maps) from the App Store or Google Play — it supports English search, walking navigation, and subway exits out of the box. Alipay does not have a standalone full navigation map, though its built-in DiDi mini-program shows live pickup pins and routes in English.",
        "在 App Store 或 Google Play 下载高德地图国际版（AMap Global），开箱即支持英文地名搜索、步行导航和地铁出口指引。支付宝本身没有独立的全功能地图，但内置的滴滴出行小程序提供全英文上车定位与路线地图。"
      ),
    },
    {
      q: t2("What is the Shanghai Pass tourist card — should I buy one?", "上海交通卡 Shanghai Pass 是什么？值得买吗？"),
      a: t2(
        "Shanghai Pass is a reloadable multi-purpose tourist transit card sold at Pudong (PVG) & Hongqiao (SHA) airports for metro, buses, taxis, ferries, and convenience stores (usable across 330+ Chinese cities via China T-Union). It is great if you want a physical card without scanning QR codes, though tapping a contactless Visa/Mastercard or using Alipay Transport QR is free and faster.",
        "Shanghai Pass 是浦东（PVG）/虹桥（SHA）机场发售的游客专用实体交通卡，可刷地铁、公交、出租车、轮渡和便利店（带交通联合标志，全国 330+ 城市通用）。不想每次扫二维码的游客很适合买一张；如果已有外卡或支付宝乘车码，直接刷更省事且无购卡费。"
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
      q: t2("Does Google Maps work in China?", "谷歌地图在中国能用吗？"),
      a: t2(
        "Not reliably. Even on international roaming data, Google's China map is outdated and shifted by up to 500 m (0.3 miles). Use Apple Maps on iPhone or AMap Global (English UI) on Android.",
        "不好用。即使使用国际漫游网络，谷歌的中国地图也存在数据陈旧和最高 500 米的偏移。iPhone 请直接用苹果地图，安卓请提前安装高德地图国际版（英文界面）。"
      ),
    },
    {
      q: t2("Can I use DiDi without a Chinese (+86) phone number?", "没有中国手机号能用滴滴吗？"),
      a: t2(
        "Yes. Open the DiDi mini-program inside Alipay — it works 100% in English with your foreign phone number and charges your linked card automatically.",
        "能。直接在支付宝里打开滴滴出行小程序即可，支持境外手机号与全英文界面，下车自动从绑定的外卡扣款。"
      ),
    },
    {
      q: t2("Can I tap my foreign Visa or Mastercard on Chinese subways?", "在中国坐地铁能直接拍境外 Visa/Mastercard 吗？"),
      a: t2(
        "Yes in major gateways: Beijing (all metro lines + Capital/Daxing Airport Express), Shanghai Maglev, and Chengdu Airport Express accept contactless Visa/Mastercard directly at the gate. Everywhere else, use the Alipay Transport QR code.",
        "在主要枢纽城市可以：北京全线及两大机场线、上海磁悬浮、成都机场快线支持直接拍境外 Visa/Mastercard 实体卡进站；其他城市使用支付宝乘车码即可。"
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
      q: t2("Do taxis in China still take cash?", "中国的出租车还收现金吗？"),
      a: t2(
        "Yes, official metered taxis accept cash as well as Alipay and WeChat Pay.",
        "收。正规打表出租车均收现金，同时也支持支付宝和微信支付。"
      ),
    },
  ],
  related: ["essential-apps", "alipay-wechat-pay", "internet-esim", "shared-bikes", "airports", "high-speed-trains"],
};

export default guide;
