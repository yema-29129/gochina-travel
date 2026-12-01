import type { Guide } from "@/data/types";
import { t2, t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "china-travel-scams",
  category: "practical",
  icon: "shield",
  title: t4(
    "China Travel Scams & Tourist Traps (2026): Tea House, Art Student, Fruit Weight & Fake Taxis",
    "2026 中国旅游防骗避坑指南：茶托酒托、假美院学生、称重果干与机场黑车",
    "中国旅行の詐欺・ぼったくり対策（2026）：茶館・美大生・量り売り・白タク手口",
    "중국 여행 사기·바가지 완벽 대비 (2026): 찻집·미대생·무게 계량·가짜 택시"
  ),
  seoTitle: t4(
    "China Travel Scams (2026): Tea House Scam, Art Students, Cut Fruit Weight Trap & Fake Taxis",
    "2026 外国游客中国旅游防骗指南：外滩/王府井茶托、美院学生画展、水果称重刺客与黑车",
    "中国旅行のぼったくり・詐欺手口（2026）：茶芸館・美大生詐欺・果物量り売り・白タク対策",
    "중국 여행 사기 수법 총정리 (2026): 찻집 사기·미대생·과일 무게 바가지·불법 택시 주의"
  ),
  summary: t4(
    "China is remarkably safe from violent crime, but tourist-area scams still target foreigners. Spot the tea house scam, art students, fruit weight traps, and fake taxis.",
    "中国治安极佳、极少暴力犯罪，但热门景区仍存在专盯外国游客的消费陷阱。一文拆解茶托酒托、美院学生画展、称重水果/茶叶刺客、黑车拉客与扫码多输零的防坑法则。",
    "中国は凶悪犯罪が少なく安全ですが、観光地では外国人狙いの詐欺も残っています。茶館・美大生・量り売り・白タク・支払い桁ミスの手口と対処法を徹底解説。",
    "중국은 강력 범죄가 매우 적어 안전하지만 관광지 바가지 수법은 여전합니다. 찻집·미대생·과일 무게 계량·불법 택시·결제 자릿수 실수 예방법을 정리했습니다."
  ),
  updated: "2026-12-01",
  readMin: 8,
  keyPoints: [
    t4(
      "China has virtually zero violent street crime, so scams rely on friendliness and social pressure—most famously the Tea House / Bar Scam and 'Art Student' exhibition invites.",
      "中国街头几乎没有暴力犯罪，旅游骗局主要靠“热情搭讪 + 社交施压”，最经典的是外滩/王府井的茶托酒托与“美院学生画展”。",
      "中国は凶悪犯罪が極めて少ない分、詐欺は「フレンドリーな声かけ＋心理的圧力」型が中心。代表例は茶館・バー詐欺と美大生展示会です。",
      "중국은 강력 범죄가 거의 없는 대신 친절함과 심리적 압박을 이용한 사기가 주를 이룹니다. 대표적으로 찻집·바 사기와 '미대생 전시회'가 있습니다."
    ),
    t4(
      "Never follow a newly met stranger (from the street or a dating app) to a tea house, bar, or gallery they choose—if you want to hang out, YOU pick a known chain like Starbucks.",
      "绝不要跟街头或交友软件刚认识的陌生人去对方指定的茶馆、酒吧或画廊；真想坐坐，务必由你自己选星巴克或商场连锁店。",
      "路上やマッチングアプリで出会ったばかりの相手が指定する茶館・バー・画廊には絶対に行かないこと。会うなら自分でスタバなど大手チェーンを指定しましょう。",
      "길거리나 데이팅 앱에서 방금 만난 낯선 사람이 고른 찻집·바·갤러리에는 절대 따라가지 마세요. 만나더라도 스타벅스 등 대형 체인을 직접 선택하세요."
    ),
    t4(
      "At tourist street stalls (cut fruit, dried tea, candied snacks), confirm the total price per bag BEFORE they scoop or cut—many price per 50g (两) or per gram instead of per jin (斤 = 500g).",
      "在景区买切块水果、散装茶叶或果干时，务必在摊主下铲/切开前问清“一整袋多少钱”——很多按“两（50克）”甚至按“克”标价而非按“斤（500克）”。",
      "観光地のカットフルーツや茶葉屋台は、500g（斤）ではなく50g（両）や1g単価の罠に注意。すくう・切る前に「1袋の総額」を必ず確認しましょう。",
      "관광지 컷과일·차·건과일 노점은 500g(근)이 아닌 50g(량)이나 1g 단가로 속이는 경우가 많습니다. 담거나 자르기 전에 반드시 '한 봉지 총액'을 확인하세요."
    ),
    t4(
      "Ignore everyone who approaches you offering a taxi inside airports or train stations; use the official taxi rank or book DiDi inside Alipay, and always double-check the zeros before paying.",
      "在机场和高铁站内无视一切主动凑上来拉客的“出租车/滴滴”，只走官方出租车排队点或在支付宝内叫滴滴；扫码付款前多停两秒核对小数点和零。",
      "空港や駅構内で声をかけてくる客引きは無視し、正規タクシー乗り場かAlipay内のDiDiを利用。QR決済前は金額の桁（0の数）を必ず確認しましょう。",
      "공항·기차역 안에서 다가오는 호객꾼은 무조건 무시하고 공식 택시 승강장이나 알리페이 내 디디(DiDi)를 이용하세요. 결제 전 숫자 0 개수도 꼭 확인하세요."
    ),
  ],
  sections: [
    {
      id: "tea-house-bar-scam",
      heading: t2(
        "The Classic Tea House & Bar Scam (including dating-app setups)",
        "经典头号陷阱：茶托与酒托（含交友软件约见套路）"
      ),
      blocks: [
        {
          type: "p",
          text: t2(
            "This is the #1 high-value scam reported by foreign travelers in China. It thrives around Shanghai's Bund, East Nanjing Road, People's Square, and Yu Garden, as well as Beijing's Wangfujing, Tiananmen Square, and Houhai—and increasingly starts on Tinder, Bumble, or WeChat 'People Nearby.'",
            "这是外国游客在中国被坑金额最高的头号骗局，高发于上海外滩、南京东路、人民广场、豫园，以及北京王府井、天安门周边和后海；如今也越来越多地通过 Tinder、Bumble 或微信“附近的人”引流。"
          ),
        },
        {
          type: "steps",
          items: [
            t2(
              "The warm approach: One or two friendly, well-dressed English-speaking locals (often claiming to be university students, teachers, or tourists from another Chinese city) ask you to take a photo or chat to 'practice their English.'",
              "热情搭讪：一两位穿着得体、英语流利的年轻人（常自称大学生、老师或外地来旅游的同路人）请你帮忙拍张照，或顺势聊起来说想“练练英语”。"
            ),
            t2(
              "The casual pivot: After 10–15 minutes of genuinely pleasant conversation, they casually say they're heading to a nearby 'traditional tea ceremony' or 'cool local bar' and invite you along so you can keep talking.",
              "顺势转场：聊得非常愉快 10–15 分钟后，对方轻描淡写地说附近有家不错的“传统茶艺馆”或“本地特色清吧”，顺路邀请你一起坐坐。"
            ),
            t2(
              "The hidden-price venue: They lead you down a side street or upstairs into a quiet private room. Tea or drinks are poured rapidly without showing clear prices (or using a deceptive menu where prices are listed per cup or per gram).",
              "暗藏玄机的包间：他们把你带进小巷或二楼私密包间，不等你看清价格就快速倒茶/上酒（或菜单把价格模糊标注为“按杯/按克”）。"
            ),
            t2(
              "The ¥2,000–¥10,000 bill: A huge bill drops on the table. Your new 'friend' acts shocked, offers to 'split it' (often faking their payment), and aggressive staff block the door demanding you pay via Alipay, WeChat Pay, or credit card.",
              "天价账单施压：结账时弹出 2,000 至 10,000+ 人民币账单。新认识的“朋友”假装震惊并提出 AA（实为假付款），随后壮汉店员堵门施压，逼你用支付宝、微信或刷卡结账。"
            ),
          ],
        },
        {
          type: "callout",
          tone: "warn",
          title: t2("If you realize you're in a tea/bar scam mid-way", "如果坐下后才察觉进了茶托/酒托局"),
          text: t2(
            "Do NOT pay an extortionate bill out of embarrassment. Stay calm, refuse to scan any QR code, take out your phone, and loudly say 'I am calling 110 police' (我要打110). These venues operate illegally and are terrified of police reports—they almost always drop the price to a token amount or let you walk out immediately.",
            "千万不要因为抹不开面子或害怕而付天价账单。保持冷静，拒绝扫码，直接掏出手机大声说“我要打 110 报警”。这类黑店极度害怕警方介入，多数情况下会立刻怂掉、大幅降价或直接放你离开。"
          ),
        },
      ],
    },
    {
      id: "art-student-calligraphy-scam",
      heading: t2(
        "The 'Friendly Art Student' & Calligraphy Exhibition Scam",
        "“热心美院学生”与免费书画展套路"
      ),
      blocks: [
        {
          type: "p",
          text: t2(
            "A close cousin of the tea house scam, commonly spotted near the Forbidden City, Tiananmen Square, Wangfujing, Shanghai's People's Park, and Hangzhou's West Lake. The script feels harmless and cultural, which is why thoughtful travelers fall for it.",
            "这是茶托的“文艺变体”，常见于故宫/天安门外、王府井、上海人民公园和杭州西湖周边。剧本包装得非常无害且有文化氛围，因此特别容易让友善的游客中招。"
          ),
        },
        {
          type: "list",
          items: [
            t2(
              "The hook: A friendly pair of young locals claiming to be 'art university students' tell you today is the final day of their 'free student calligraphy and painting exhibition' just two minutes away, and ask for a foreigner's feedback.",
              "话术诱饵：两位自称“美术学院学生”的年轻人热情邀请你去拐角处看“今天最后一天的免费学生毕业书画展”，说想听听外国朋友的评价。"
            ),
            t2(
              "The pressure room: Once inside a small rented storefront or basement gallery, you are shown mass-produced scrolls and ink paintings (claimed to be their personal artwork) and guilt-tripped into buying ¥500–¥3,000+ pieces that cost ¥30 wholesale.",
              "情感绑架推销：一旦进了小门面或地下展厅，对方会拿出批发价几十元的量产字画冒充“亲手创作”，通过夸赞、递茶、套近乎不断施压，诱使你花 500–3,000+ 元买单。"
            ),
            t2(
              "The instant exit: Legitimate university art exhibitions happen on university campuses or inside real museums—never in an unmarked side-street room with a stranger recruiting outside a tourist monument. Smile, say 'Bù yòng le, xiè xie' (不用了，谢谢), and keep walking.",
              "一键避坑：正规高校画展都在校园或正规美术馆里，绝不会派人在景点门口拉外国游客进小巷。微笑说一句“不用了，谢谢”继续走即可。"
            ),
          ],
        },
      ],
    },
    {
      id: "street-stall-weight-scam",
      heading: t2(
        "Street Stall Pricing-by-Weight Scam (Cut Fruit, Tea & Snacks)",
        "街头称重刺客：切块水果、散装茶叶与网红果干"
      ),
      blocks: [
        {
          type: "p",
          text: t2(
            "Even domestic Chinese tourists complain about this trap on pedestrian streets (East Nanjing Road, Wangfujing, Chongqing's Ciqikou, Chengdu's Kuanzhai Alley, Xi'an's Muslim Quarter). Vendors exploit confusion over Chinese weight units and fast hands.",
            "就连中国本地游客在各大网红步行街（南京东路、王府井、磁器口、宽窄巷子、回民街等）也频频吐槽这种称重陷阱。摊主利用游客对计量单位的不熟悉和极快的手速制造天价结账。"
          ),
        },
        {
          type: "table",
          head: [
            t2("Weight Unit on Sign", "招牌计量单位"),
            t2("Actual Weight", "实际重量"),
            t2("How the Trap Works", "套路拆解"),
          ],
          rows: [
            [
              t2("1 g / 10 g (克)", "按克 / 10 克计价"),
              "1–10 g",
              t2(
                "Common with loose tourist tea, saffron, or dried herbs. '¥8' in huge font with tiny '/g' turns a 100g tin into ¥800.",
                "常见于景区散装茶叶、花茶或药材。大字标“8元”，小字写“/克”，随便抓 100 克就是 800 元。"
              ),
            ],
            [
              t2("1 liǎng (两 / 50g)", "1 两（50 克）"),
              "50 g",
              t2(
                "Classic cut-fruit and candied-snack trap. '¥18 / 50g' looks cheap, until they scoop a heavy 1 kg box = ¥360!",
                "切块芒果/榴莲和果脯经典陷阱。“18元/两（50克）”看着便宜，摊主哗哗铲满一盒 1 公斤直接变 360 元。"
              ),
            ],
            [
              t2("1 jīn (斤 / 500g)", "1 斤（500 克）"),
              "500 g",
              t2(
                "Standard Chinese market unit—completely normal at supermarkets and neighborhood stalls, just remember 1 jin = 0.5 kg (about 1.1 lb).",
                "中国菜场与超市的标准单位（1 斤 = 500 克），正规店按斤买完全正常，注意换算即可。"
              ),
            ],
          ],
        },
        {
          type: "list",
          items: [
            t2(
              "The free-sample ambush: A vendor hands you a tasty sample of cut mango, nougat, or tea. If you smile or nod, they immediately start chopping or scooping into a bag—then hand you a ¥300–¥1,000+ bill claiming 'it's already cut/mixed, you have to buy it.'",
              "免费试吃突袭：摊主热情递上切好的芒果、牛轧糖或茶水，你只要一笑或点头，对方立刻飞速切块/装袋，随后报价 300–1,000+ 元并声称“切好了不能退”。"
            ),
            t2(
              "How to protect yourself: ALWAYS confirm the exact total price per bag or per box (一袋多少钱？) BEFORE they touch a scoop or knife. If a vendor cuts or bags food without your explicit agreement on the total price, you have ZERO obligation to pay—politely say no and walk away.",
              "防坑铁律：在对方动铲子或动刀前，务必指着袋子/盒子问清“这一整份一共多少钱”。如果对方未经你同意擅自切开或装袋，你完全没有义务买单，直接礼貌摇头走开即可。"
            ),
            t2(
              "Smart alternative: Buy cut fruit, snacks, and tea at transparent-price chains like Hema (盒马), Pagoda Fruit (百果园), supermarkets, or department-store tea brands where barcodes and exact RMB totals are printed clearly.",
              "省心平替：买水果、特产和茶叶优先去盒马、百果园、大型连锁超市或明码标价的品牌门店，扫码结账透明无套路。"
            ),
          ],
        },
      ],
    },
    {
      id: "fake-taxis-and-zero-check",
      heading: t2(
        "Fake Airport/Station Taxis & The Alipay/WeChat 'Zero-Check'",
        "机场/火车站黑车拉客 & 扫码付款“数清零”"
      ),
      blocks: [
        {
          type: "list",
          items: [
            t2(
              "Ignore ALL terminal touts: As you exit baggage claim at airports (PVG, PEK, XIY, etc.) or major high-speed train stations, unlicensed drivers ('black cars' 黑车) will walk beside you whispering 'Taxi? DiDi? Official car?' They routinely quote 3×–5× the real fare, claim the metro is closed, or demand extra 'highway fees.' Never engage—walk straight past them.",
              "无视站内一切主动拉客者：走出机场到达厅或高铁站出站口时，常有黑车司机凑上来低声问“打车吗？滴滴？正规车”。他们往往报价高出 3–5 倍、谎称地铁停运或半路加价。不要搭话，径直走过即可。"
            ),
            t2(
              "Only use 2 safe ride options: (1) Follow overhead signs to the Official Taxi Queue (出租车上客点) where staff dispatch metered cabs, or (2) open the DiDi mini-program inside Alipay—upfront route tracking, transparent fare, in-app English translation, and automatic digital receipt.",
              "只认两种正规打车方式：① 跟着头顶指示牌去“出租车上客点”排队坐打表出租车；② 在支付宝内打开滴滴小程序打车，路线透明、自带英文翻译和电子账单。"
            ),
            t2(
              "The Jet-Lag 'Zero-Check' (¥100 vs ¥1,000): This isn't always a scam—it's one of the most common costly mistakes tired travelers make. When scanning a merchant's static QR code where YOU type the amount on Alipay or WeChat Pay, it is shockingly easy to accidentally add an extra zero (paying ¥1,000 instead of ¥100, or ¥250 instead of ¥25).",
              "防手滑“数清零”（100 元误输 1,000 元）：这未必是骗局，却是倒时差的外国游客最高发的破财乌龙。扫描小店静态收款码自己输金额时，极易多按一个 0（把 100 输成 1000，或把 25 输成 250）。"
            ),
            t2(
              "2-second habit before confirming: Pause before Face ID / PIN, read the exact digits aloud in your head, and check the USD/EUR conversion shown on screen. If you ever overpay a legitimate shop by mistake, show your payment record immediately—honest merchants will refund the difference on the spot.",
              "确认前停顿两秒：刷脸或输密码前务必核对数字位数，并瞄一眼屏幕上换算的本币参考额。若真不小心在正规小店多付了，立刻出示账单记录，绝大多数诚信店主都会当场退还差额。"
            ),
          ],
        },
        { type: "tool", tool: "taxi-card" },
        { type: "tool", tool: "currency-converter" },
      ],
    },
    {
      id: "three-golden-rules-and-emergency",
      heading: t2(
        "3 Golden Rules, Polite Refusal Card & Emergency 110",
        "三条防骗黄金法则、万能拒绝卡与 110 报警指南"
      ),
      blocks: [
        {
          type: "steps",
          items: [
            t2(
              "Golden Rule #1 — Never go to a stranger's secondary venue: Friendly locals chatting with you on the street are often genuinely kind, but the moment someone you just met suggests moving to a specific tea house, bar, or 'student gallery,' decline politely. If you want to get coffee, YOU pick a Starbucks or major mall.",
              "黄金法则一：绝不跟刚认识的陌生人转场去对方指定的茶馆、酒吧或画廊。想喝杯咖啡聊天，必须由你自己选星巴克或大商场里的连锁店。"
            ),
            t2(
              "Golden Rule #2 — Confirm the total price BEFORE the scoop or knife moves: At tourist stalls, ask for the final RMB price of the whole bag/portion before anything is cut, weighed, or mixed.",
              "黄金法则二：景区摊位未确认整份总价前，绝不让对方下刀或装袋；未经同意强行切好的东西无需买单。"
            ),
            t2(
              "Golden Rule #3 — Never take a ride from someone who approaches you: At airports, stations, and major sights, real taxis wait in official queues and real DiDi drivers wait at designated pickup zones—they never chase you down the hallway.",
              "黄金法则三：在机场、火车站和景区，绝不坐任何主动凑上来拉客的车——正规出租车在官方排队区，正规滴滴在指定网约车上车点。"
            ),
          ],
        },
        {
          type: "show",
          zh: "不用了，谢谢！",
          pinyin: "Bù yòng le, xiè xie!",
          meaning: t2(
            "No need, thank you! — Polite, firm, and universally understood to end tout pitches, tea-house invites, and aggressive street sales.",
            "万能礼貌拒绝卡：一句温和但坚定的“不用了，谢谢”，轻松打断拉客、推销与茶托搭讪（点击全屏展示）"
          ),
        },
        {
          type: "callout",
          tone: "danger",
          title: t2("Emergency Police: Dial 110 (English service available in major cities)", "遇到强买强卖或纠纷：直接拨打 110"),
          text: t2(
            "China's police (110) take scams targeting foreign visitors very seriously, and major cities (Beijing, Shanghai, Guangzhou, Shenzhen, Chengdu, Xi'an) have English-speaking dispatchers or rapid translation support. Keep your passport photo on your phone, save receipts/screenshots, and never hesitate to dial 110 if anyone tries to block you from leaving or force an unfair payment.",
            "中国警方对针对外籍游客的欺诈和强买强卖高度重视，北上广深成西等大城市 110 均配有英语接线员或翻译协助。手机里存好护照照片、保留付款截图，遇到任何人堵门或强迫消费，毫不犹豫拨打 110。"
          ),
        },
        { type: "tool", tool: "rescue-cards" },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "Is China safe for tourists, or are scams everywhere?",
        "去中国旅游整体安全吗？骗局是不是到处都是？",
        "中国旅行は安全ですか？詐欺はどこにでもありますか？",
        "중국 여행은 전반적으로 안전한가요, 아니면 사기가 도처에 있나요?"
      ),
      a: t4(
        "China is one of the safest countries in the world for violent crime and pickpocketing—you can walk safely at night in major cities. Scams are heavily concentrated in a few famous tourist zones (like The Bund, Wangfujing, and Tiananmen) and are very easy to avoid once you know the 3 golden rules.",
        "中国是全球暴力犯罪和扒窃率最低的国家之一，大城市深夜独行也非常安全。旅游骗局高度集中在少数著名景区（如外滩、王府井、天安门周边），只要记住三条黄金法则几乎 100% 可以避开。",
        "中国は凶悪犯罪やスリが非常に少なく、大都市の夜間歩きも安全です。詐欺は外灘・王府井・天安門など一部の有名観光地に集中しているため、3つのルールを知っていれば簡単に防げます。",
        "중국은 강력 범죄와 소매치기가 매우 적어 대도시 야간 이동도 안전합니다. 사기는 와이탄·왕푸징·천안문 등 일부 유명 관광지에 집중되어 있어 3가지 원칙만 알면 쉽게 피할 수 있습니다."
      ),
    },
    {
      q: t4(
        "What if I already fell for a tea house scam and paid by Alipay or credit card?",
        "如果不小心已经中了茶托骗局，用支付宝或信用卡付了钱怎么办？",
        "すでに茶館詐欺に遭ってAlipayやクレジットカードで支払ってしまった場合は？",
        "이미 찻집 사기에 당해 알리페이나 신용카드로 결제했다면 어떻게 하나요?"
      ),
      a: t4(
        "Immediately call 110 or go to the nearest police station (派出所) with the venue's address, your Alipay/WeChat payment receipt (which shows the merchant ID), and any chat history. Police in Shanghai and Beijing regularly help recover funds from illegal tea houses, and a police report also supports a credit card chargeback.",
        "立刻拨打 110 或前往最近的派出所，提供门店地址、支付宝/微信账单（内含商户号）及聊天记录。上海和北京警方常能协助追回非法茶托款项，同时报警回执也是信用卡拒付（chargeback）的关键凭证。",
        "すぐに110番するか最寄りの派出所へ行き、店舗の住所・決済履歴（加盟店ID表示）・チャット履歴を提示してください。上海や北京の警察は返金対応に動くことが多く、警察の証明書はカード会社のチャージバック申請にも役立ちます。",
        "즉시 110에 신고하거나 가까운 파출소(派出所)를 방문해 가게 주소, 알리페이/위챗 결제 영수증(가맹점 ID 포함), 대화 기록을 제출하세요. 현지 경찰이 환불을 도와주는 경우가 많으며 경찰 리포트는 카드 차지백 신청에도 필수입니다."
      ),
    },
    {
      q: t4(
        "Are ALL friendly locals who want to practice English scammers?",
        "所有想找我练英语的热情本地人都是骗子吗？",
        "英語を練習したいと話しかけてくる現地の人は全員詐欺師ですか？",
        "영어를 연습하고 싶다며 말을 거는 현지인은 모두 사기꾼인가요?"
      ),
      a: t4(
        "Definitely not! Many Chinese students and families are genuinely curious and warm. The red flag is NOT the friendly conversation—it's being invited to a specific, unmarked tea house, bar, or art gallery chosen by them right after meeting.",
        "绝对不是！很多中国学生和家庭只是出于真诚的好奇与善意。真正需要警惕的不是礼貌聊天，而是刚认识几分钟就极力邀请你去对方指定的茶馆、酒吧或画室。",
        "決してそうではありません。純粋な好奇心や親切心で話しかけてくれる学生や家族も多くいます。警戒すべきなのは「会話」ではなく、「出会ってすぐ相手指定の茶館・バー・画廊へ誘われること」です。",
        "절대 아닙니다! 순수한 호기심과 친절로 말을 거는 학생과 가족도 많습니다. 경계해야 할 신호는 '대화' 자체가 아니라, 만나자마자 상대가 지정한 찻집·바·갤러리로 이동하자고 권하는 순간입니다."
      ),
    },
    {
      q: t4(
        "Can I call 110 from a foreign phone or data-only eSIM?",
        "外国手机号或纯流量 eSIM 可以拨打 110 吗？",
        "海外のスマホやデータ専用eSIMから110番に電話できますか？",
        "해외 유심이나 데이터 전용 eSIM으로도 110에 전화할 수 있나요?"
      ),
      a: t4(
        "Emergency numbers like 110 can be dialed on most phones over any local cellular signal even without a local voice plan. If your device is data-only and won't place a voice call, ask any hotel front desk, metro staff member, or passerby to dial 110 for you—locals are almost always happy to help.",
        "多数手机即便没有本地通话套餐，只要有蜂窝信号通常就能直拨 110 紧急电话；如果你的纯流量卡无法拨出，随时请酒店前台、地铁工作人员或路人帮忙拨打，本地人几乎都会热心相助。",
        "多くの端末はローカル通話プランがなくても現地の電波があれば110番に発信可能です。発信できない場合はホテルのフロント、駅員、通行人に頼めばほぼ確実に助けてくれます。",
        "대부분의 휴대폰은 현지 음성 요금제가 없어도 이동통신 신호만 잡히면 110 긴급전화를 걸 수 있습니다. 발신이 안 될 경우 호텔 프런트, 지하철 직원, 행인에게 도움을 요청하면 대부분 친절히 도와줍니다."
      ),
    },
  ],
  related: [
    "safety-health",
    "daily-realities-culture-shock",
    "metro-didi-maps",
    "alipay-wechat-pay",
    "solo-travel-china",
  ],
};

export default guide;
