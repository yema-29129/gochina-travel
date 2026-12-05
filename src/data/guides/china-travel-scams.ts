import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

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
      heading: t4(
        "The Classic Tea House & Bar Scam (including dating-app setups)",
        "经典头号陷阱：茶托与酒托（含交友软件约见套路）",
        "定番の最大手口：茶館・バー詐欺（マッチングアプリ経由も含む）",
        "가장 흔한 고액 사기: 찻집·바 사기 (데이팅 앱 유도 포함)"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "This is the #1 high-value scam reported by foreign travelers in China. It thrives around Shanghai's Bund, East Nanjing Road, People's Square, and Yu Garden, as well as Beijing's Wangfujing, Tiananmen Square, and Houhai—and increasingly starts on Tinder, Bumble, or WeChat 'People Nearby.'",
            "这是外国游客在中国被坑金额最高的头号骗局，高发于上海外滩、南京东路、人民广场、豫园，以及北京王府井、天安门周边和后海；如今也越来越多地通过 Tinder、Bumble 或微信“附近的人”引流。",
            "訪中外国人から最も被害額が大きい詐欺として報告されるのがこの手口です。上海の外灘・南京東路・人民広場・豫園、北京の王府井・天安門周辺・後海などで多発しており、近年はTinder・Bumble・WeChatの「付近の人」から誘導されるケースも増えています。",
            "중국을 찾는 외국인 여행자 중 피해 금액이 가장 큰 대표적인 사기 수법입니다. 상하이 와이탄·난징동루·인민광장·예원, 베이징 왕푸징·천안문·허우하이 일대에서 자주 발생하며, 최근에는 틴더·범블·위챗 '주변 사람' 기능으로 유인하는 경우도 많습니다."
          ),
        },
        {
          type: "steps",
          items: [
            t4(
              "The warm approach: One or two friendly, well-dressed English-speaking locals (often claiming to be university students, teachers, or tourists from another Chinese city) ask you to take a photo or chat to 'practice their English.'",
              "热情搭讪：一两位穿着得体、英语流利的年轻人（常自称大学生、老师或外地来旅游的同路人）请你帮忙拍张照，或顺势聊起来说想“练练英语”。",
              "フレンドリーな声かけ：身なりの整った英語が堪能な若い男女1〜2人（大学生・教師・地方からの観光客を名乗ることが多い）が「写真を撮ってほしい」「英語を練習したい」と気さくに話しかけてきます。",
              "친근한 접근: 단정한 차림에 영어가 유창한 현지인 1~2명(대학생·교사·타 지역 여행객을 사칭하는 경우가 많음)이 사진을 찍어 달라며 말을 걸거나 '영어를 연습하고 싶다'며 대화를 이어갑니다."
            ),
            t4(
              "The casual pivot: After 10–15 minutes of genuinely pleasant conversation, they casually say they're heading to a nearby 'traditional tea ceremony' or 'cool local bar' and invite you along so you can keep talking.",
              "顺势转场：聊得非常愉快 10–15 分钟后，对方轻描淡写地说附近有家不错的“传统茶艺馆”或“本地特色清吧”，顺路邀请你一起坐坐。",
              "自然な誘い：10〜15分ほど楽しく会話した後、「この近くに素敵な伝統茶芸館（またはおしゃれなローカルバー）があるから、もう少し話そうよ」とさりげなく誘ってきます。",
              "자연스러운 이동 유도: 10~15분간 즐겁게 이야기를 나눈 뒤, 근처에 괜찮은 '전통 찻집'이나 '분위기 좋은 로컬 바'가 있으니 같이 가서 더 이야기하자고 가볍게 제안합니다."
            ),
            t4(
              "The hidden-price venue: They lead you down a side street or upstairs into a quiet private room. Tea or drinks are poured rapidly without showing clear prices (or using a deceptive menu where prices are listed per cup or per gram).",
              "暗藏玄机的包间：他们把你带进小巷或二楼私密包间，不等你看清价格就快速倒茶/上酒（或菜单把价格模糊标注为“按杯/按克”）。",
              "料金不明瞭な個室へ：路地裏や2階の目立たない個室に案内され、料金をはっきり見せないまま次々とお茶やお酒が運ばれます（メニューがあっても「1杯あたり」「1gあたり」と紛らわしい表記）。",
              "가격이 불투명한 공간: 골목 안쪽이나 2층 프라이빗 룸으로 안내한 뒤, 정확한 가격을 보기도 전에 차나 술을 빠르게 내옵니다(메뉴판이 있어도 잔당·그램당 가격으로 교묘하게 표기)."
            ),
            t4(
              "The ¥2,000–¥10,000 bill: A huge bill drops on the table. Your new 'friend' acts shocked, offers to 'split it' (often faking their payment), and aggressive staff block the door demanding you pay via Alipay, WeChat Pay, or credit card.",
              "天价账单施压：结账时弹出 2,000 至 10,000+ 人民币账单。新认识的“朋友”假装震惊并提出 AA（实为假付款），随后壮汉店员堵门施压，逼你用支付宝、微信或刷卡结账。",
              "2,000〜10,000元の高額請求：会計時に法外な伝票が登場。「友達」は驚いたふりをして割り勘を提案（実際は支払いフリ）し、威圧的な店員が出口を塞いでAlipay・WeChat Pay・クレカ決済を迫ります。",
              "2,000~10,000위안 폭탄 청구서: 결제 시 거액의 청구서를 내밉니다. 방금 사귄 '친구'는 놀란 척하며 더치페이를 제안(실제로는 가짜 결제)하고, 위압적인 직원이 출구를 막아선 채 알리페이·위챗페이·카드 결제를 강요합니다."
            ),
          ],
        },
        {
          type: "callout",
          tone: "warn",
          title: t4(
            "If you realize you're in a tea/bar scam mid-way",
            "如果坐下后才察觉进了茶托/酒托局",
            "途中で茶館・バー詐欺だと気づいたら",
            "앉은 뒤에야 찻집·바 사기임을 눈치챘다면"
          ),
          text: t4(
            "Do NOT pay an extortionate bill out of embarrassment. Stay calm, refuse to scan any QR code, take out your phone, and loudly say 'I am calling 110 police' (我要打110). These venues operate illegally and are terrified of police reports—they almost always drop the price to a token amount or let you walk out immediately.",
            "千万不要因为抹不开面子或害怕而付天价账单。保持冷静，拒绝扫码，直接掏出手机大声说“我要打 110 报警”。这类黑店极度害怕警方介入，多数情况下会立刻怂掉、大幅降价或直接放你离开。",
            "恥ずかしさや怖さから高額請求を払ってはいけません。落ち着いてQRスキャンを拒否し、スマホを出してはっきり「我要打110（警察110番を呼びます）」と伝えましょう。違法営業の悪質店は警察沙汰を極度に恐れるため、ほとんどの場合すぐ大幅値引きするかそのまま解放されます。",
            "당황하거나 민망해서 바가지 요금을 그대로 결제하지 마세요. 침착하게 QR 스캔을 거부하고 휴대폰을 꺼내 큰 소리로 '我要打110(110 경찰에 신고하겠습니다)'라고 말하세요. 불법 영업 업소들은 경찰 출동을 극도로 두려워해 대부분 바로 금액을 대폭 낮추거나 그대로 내보냅니다."
          ),
        },
      ],
    },
    {
      id: "art-student-calligraphy-scam",
      heading: t4(
        "The 'Friendly Art Student' & Calligraphy Exhibition Scam",
        "“热心美院学生”与免费书画展套路",
        "「親切な美大生」＆無料書画展の押し売り詐欺",
        "'친절한 미대생' & 무료 서예·미술 전시회 사기"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "A close cousin of the tea house scam, commonly spotted near the Forbidden City, Tiananmen Square, Wangfujing, Shanghai's People's Park, and Hangzhou's West Lake. The script feels harmless and cultural, which is why thoughtful travelers fall for it.",
            "这是茶托的“文艺变体”，常见于故宫/天安门外、王府井、上海人民公园和杭州西湖周边。剧本包装得非常无害且有文化氛围，因此特别容易让友善的游客中招。",
            "茶館詐欺の兄弟分といえる手口で、故宮・天安門広場・王府井・上海人民公園・杭州西湖周辺でよく見かけます。文化的で無害そうに見えるため、親切な旅行者ほど引っかかりやすいのが特徴です。",
            "찻집 사기의 변형 수법으로 자금성·천안문 광장·왕푸징·상하이 인민공원·항저우 서호 주변에 자주 나타납니다. 무해하고 문화적인 분위기라 친절한 여행자일수록 쉽게 말려듭니다."
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "The hook: A friendly pair of young locals claiming to be 'art university students' tell you today is the final day of their 'free student calligraphy and painting exhibition' just two minutes away, and ask for a foreigner's feedback.",
              "话术诱饵：两位自称“美术学院学生”的年轻人热情邀请你去拐角处看“今天最后一天的免费学生毕业书画展”，说想听听外国朋友的评价。",
              "誘い文句：美大生を名乗る若い2人組が「すぐそこで今日が最終日の無料学生書画展をやっている。ぜひ外国人の感想を聞かせて」と親しげに誘ってきます。",
              "유인 수법: '미술대학생'이라 소개하는 젊은 현지인 두 명이 바로 2분 거리에서 오늘이 마지막 날인 '무료 학생 서예·회화 전시회'를 열고 있다며 외국인 의견을 듣고 싶다고 권합니다."
            ),
            t4(
              "The pressure room: Once inside a small rented storefront or basement gallery, you are shown mass-produced scrolls and ink paintings (claimed to be their personal artwork) and guilt-tripped into buying ¥500–¥3,000+ pieces that cost ¥30 wholesale.",
              "情感绑架推销：一旦进了小门面或地下展厅，对方会拿出批发价几十元的量产字画冒充“亲手创作”，通过夸赞、递茶、套近乎不断施压，诱使你花 500–3,000+ 元买单。",
              "密室での押し売り：雑居ビルの一室や地下の小さな画廊に入ると、卸値30元ほどの量産掛け軸や水墨画を「自分の作品」と称して見せ、断りにくい空気を作って500〜3,000元以上で買わせようとします。",
              "압박 판매: 작은 상가나 지하 갤러리에 들어가면 도매가 30위안짜리 대량 생산 족자·수묵화를 본인 작품이라며 보여주고, 차를 내오며 심리적 부담을 주어 500~3,000위안 이상에 구매하도록 유도합니다."
            ),
            t4(
              "The instant exit: Legitimate university art exhibitions happen on university campuses or inside real museums—never in an unmarked side-street room with a stranger recruiting outside a tourist monument. Smile, say 'Bù yòng le, xiè xie' (不用了，谢谢), and keep walking.",
              "一键避坑：正规高校画展都在校园或正规美术馆里，绝不会派人在景点门口拉外国游客进小巷。微笑说一句“不用了，谢谢”继续走即可。",
              "見分け方と対処法：本物の大学の展覧会はキャンパスや正規の美術館で開かれ、観光地前で外国人に声をかけて路地裏へ連れて行くことはありません。笑顔で「不用了，谢谢（結構です、ありがとう）」と言って歩き続けましょう。",
              "대처법: 정식 대학 전시회는 대학 캠퍼스나 정식 미술관에서 열리지, 관광지 앞에서 낯선 사람이 외국인을 골목 방으로 데려가지 않습니다. 미소 지으며 '不用了，谢谢(괜찮습니다, 감사합니다)'라고 말하고 지나가세요."
            ),
          ],
        },
      ],
    },
    {
      id: "street-stall-weight-scam",
      heading: t4(
        "Street Stall Pricing-by-Weight Scam (Cut Fruit, Tea & Snacks)",
        "街头称重刺客：切块水果、散装茶叶与网红果干",
        "屋台の量り売りトラップ（カットフルーツ・茶葉・ドライフルーツ）",
        "길거리 노점 무게 계량 바가지 (컷과일·차·건과일)"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Even domestic Chinese tourists complain about this trap on pedestrian streets (East Nanjing Road, Wangfujing, Chongqing's Ciqikou, Chengdu's Kuanzhai Alley, Xi'an's Muslim Quarter). Vendors exploit confusion over Chinese weight units and fast hands.",
            "就连中国本地游客在各大网红步行街（南京东路、王府井、磁器口、宽窄巷子、回民街等）也频频吐槽这种称重陷阱。摊主利用游客对计量单位的不熟悉和极快的手速制造天价结账。",
            "南京東路・王府井・重慶の磁器口・成都の寛窄巷子・西安の回民街など人気歩行者天国では、中国人の国内旅行者ですら引っかかる定番トラップ。中国の重さ単位の紛らわしさと素早い手さばきを悪用されます。",
            "난징동루·왕푸징·충칭 츠치커우·청두 콴자이샹즈·시안 회민가 같은 유명 보행자 거리에서는 중국인 내국인 관광객도 자주 당하는 수법입니다. 중국 무게 단위의 혼동과 빠른 손놀림을 악용합니다."
          ),
        },
        {
          type: "table",
          head: [
            t4("Weight Unit on Sign", "招牌计量单位", "表記の重さ単位", "표기된 무게 단위"),
            t4("Actual Weight", "实际重量", "実際の重さ", "실제 무게"),
            t4("How the Trap Works", "套路拆解", "トラップの仕組み", "바가지 수법"),
          ],
          rows: [
            [
              t4("1 g / 10 g (克)", "按克 / 10 克计价", "1g / 10g（克）", "1g / 10g (克)"),
              "1–10 g",
              t4(
                "Common with loose tourist tea, saffron, or dried herbs. '¥8' in huge font with tiny '/g' turns a 100g tin into ¥800.",
                "常见于景区散装茶叶、花茶或药材。大字标“8元”，小字写“/克”，随便抓 100 克就是 800 元。",
                "観光地の量り売り茶葉や漢方・ハーブに多い手口。大きく「8元」と書き小さく「/g」と添えてあるため、100g詰めるだけで800元に跳ね上がります。",
                "관광지 잎차·약재 노점에서 흔합니다. 큰 글씨로 '8위안', 아주 작게 '/g'을 적어 두어 100g만 담아도 800위안이 됩니다."
              ),
            ],
            [
              t4("1 liǎng (两 / 50g)", "1 两（50 克）", "1両（两 / 50g）", "1량 (两 / 50g)"),
              "50 g",
              t4(
                "Classic cut-fruit and candied-snack trap. '¥18 / 50g' looks cheap, until they scoop a heavy 1 kg box = ¥360!",
                "切块芒果/榴莲和果脯经典陷阱。“18元/两（50克）”看着便宜，摊主哗哗铲满一盒 1 公斤直接变 360 元。",
                "カットフルーツやドライフルーツの定番手口。「18元/50g」は安く見えますが、ずっしり1kg詰められると一気に360元に！",
                "컷과일·건과일 노점의 대표 함정입니다. '18위안/50g'이 저렴해 보이지만 1kg을 듬뿍 담으면 순식간에 360위안이 됩니다!"
              ),
            ],
            [
              t4("1 jīn (斤 / 500g)", "1 斤（500 克）", "1斤（斤 / 500g）", "1근 (斤 / 500g)"),
              "500 g",
              t4(
                "Standard Chinese market unit—completely normal at supermarkets and neighborhood stalls, just remember 1 jin = 0.5 kg (about 1.1 lb).",
                "中国菜场与超市的标准单位（1 斤 = 500 克），正规店按斤买完全正常，注意换算即可。",
                "中国のスーパーや市場の標準単位。良心的な店ではごく普通ですが、1斤＝500g（0.5kg）と覚えておくと計算しやすいです。",
                "중국 마트와 시장의 표준 단위입니다. 정상적인 매장에서는 매우 일반적이며, 1근 = 500g(0.5kg)만 기억하면 됩니다."
              ),
            ],
          ],
        },
        {
          type: "list",
          items: [
            t4(
              "The free-sample ambush: A vendor hands you a tasty sample of cut mango, nougat, or tea. If you smile or nod, they immediately start chopping or scooping into a bag—then hand you a ¥300–¥1,000+ bill claiming 'it's already cut/mixed, you have to buy it.'",
              "免费试吃突袭：摊主热情递上切好的芒果、牛轧糖或茶水，你只要一笑或点头，对方立刻飞速切块/装袋，随后报价 300–1,000+ 元并声称“切好了不能退”。",
              "無料試食からの強制袋詰め：美味しいマンゴーやヌガー、お茶の試食を渡され、笑顔で頷いた瞬間に店主が猛スピードでカット・袋詰めし、「もう切ったから買って」と300〜1,000元以上を請求してきます。",
              "무료 시식 후 강매: 맛있는 망고·누가·차를 시식해 보라며 건넨 뒤, 미소 짓거나 고개를 끄덕이는 순간 재빨리 자르고 봉지에 담아 '이미 잘랐으니 사야 한다'며 300~1,000위안 이상을 요구합니다."
            ),
            t4(
              "How to protect yourself: ALWAYS confirm the exact total price per bag or per box (一袋多少钱？) BEFORE they touch a scoop or knife. If a vendor cuts or bags food without your explicit agreement on the total price, you have ZERO obligation to pay—politely say no and walk away.",
              "防坑铁律：在对方动铲子或动刀前，务必指着袋子/盒子问清“这一整份一共多少钱”。如果对方未经你同意擅自切开或装袋，你完全没有义务买单，直接礼貌摇头走开即可。",
              "身を守る鉄則：トングや包丁を動かす前に、必ず「1袋（1箱）の総額はいくら？（一袋多少钱？）」を確認すること。総額に同意していないのに勝手に切られた場合、支払い義務はゼロです。きっぱり断って立ち去りましょう。",
              "대처 철칙: 상인이 국자나 칼을 대기 전에 반드시 '한 봉지/한 팩 총액이 얼마인지(一袋多少钱？)' 확인하세요. 총액에 동의하지 않았는데 임의로 자르거나 담았다면 결제할 의무가 전혀 없으니 정중히 거절하고 자리를 뜨세요."
            ),
            t4(
              "Smart alternative: Buy cut fruit, snacks, and tea at transparent-price chains like Hema (盒马), Pagoda Fruit (百果园), supermarkets, or department-store tea brands where barcodes and exact RMB totals are printed clearly.",
              "省心平替：买水果、特产和茶叶优先去盒马、百果园、大型连锁超市或明码标价的品牌门店，扫码结账透明无套路。",
              "安心な代替先：カットフルーツやお土産用のお菓子・茶葉は、盒馬（Hema）・百果園（Pagoda）・大手スーパー・百貨店内のブランド店など明朗会計のチェーンで買うのが一番確実です。",
              "현명한 대안: 컷과일·간식·차는 허마(盒马), 바이궈위안(百果园), 대형 마트, 백화점 브랜드 매장처럼 바코드와 정확한 금액이 표시된 곳에서 구매하는 것이 가장 안전합니다."
            ),
          ],
        },
      ],
    },
    {
      id: "fake-taxis-and-zero-check",
      heading: t4(
        "Fake Airport/Station Taxis & The Alipay/WeChat 'Zero-Check'",
        "机场/火车站黑车拉客 & 扫码付款“数清零”",
        "空港・駅の白タク客引き＆QR決済の「0の数チェック」",
        "공항·기차역 불법 택시 호객 & QR 결제 '0 자릿수 확인'"
      ),
      blocks: [
        {
          type: "list",
          items: [
            t4(
              "Ignore ALL terminal touts: As you exit baggage claim at airports (PVG, PEK, XIY, etc.) or major high-speed train stations, unlicensed drivers ('black cars' 黑车) will walk beside you whispering 'Taxi? DiDi? Official car?' They routinely quote 3×–5× the real fare, claim the metro is closed, or demand extra 'highway fees.' Never engage—walk straight past them.",
              "无视站内一切主动拉客者：走出机场到达厅或高铁站出站口时，常有黑车司机凑上来低声问“打车吗？滴滴？正规车”。他们往往报价高出 3–5 倍、谎称地铁停运或半路加价。不要搭话，径直走过即可。",
              "到着ロビーの客引きは全員無視：空港（浦東・北京首都・西安など）や主要高速鉄道駅の出口では、白タク運転手（黑车）が「Taxi? DiDi? Official car?」と付きまといます。相場の3〜5倍を吹っかけたり「地下鉄は終電」と嘘をつくのが常套手段。目を合わせず素通りしましょう。",
              "터미널 호객꾼은 무조건 무시: 공항(푸둥·서우두·시안 등)이나 대형 고속철역 출구에서는 불법 택시(黑车) 기사들이 옆에 붙어 'Taxi? DiDi?'라며 말을 겁니다. 정상 요금의 3~5배를 부르거나 지하철이 끊겼다고 거짓말을 하니 아예 응대하지 말고 지나가세요."
            ),
            t4(
              "Only use 2 safe ride options: (1) Follow overhead signs to the Official Taxi Queue (出租车上客点) where staff dispatch metered cabs, or (2) open the DiDi mini-program inside Alipay—upfront route tracking, transparent fare, in-app English translation, and automatic digital receipt.",
              "只认两种正规打车方式：① 跟着头顶指示牌去“出租车上客点”排队坐打表出租车；② 在支付宝内打开滴滴小程序打车，路线透明、自带英文翻译和电子账单。",
              "安全な移動手段はこの2つだけ：①天井の案内表示に従い「正規タクシー乗り場（出租车上客点）」からメーター車に乗る、②Alipay内のDiDiミニプログラムで配車する（事前ルート確認・明朗会計・英語翻訳・電子領収書付き）。",
              "안전한 이용 방법은 딱 2가지: ① 천장 표지판을 따라 '공식 택시 승강장(出租车上客点)'에서 미터기 택시 이용, ② 알리페이 내 디디(DiDi) 미니프로그램 호출(경로 추적·투명한 요금·영어 번역·전자 영수증 제공)."
            ),
            t4(
              "The Jet-Lag 'Zero-Check' (¥100 vs ¥1,000): This isn't always a scam—it's one of the most common costly mistakes tired travelers make. When scanning a merchant's static QR code where YOU type the amount on Alipay or WeChat Pay, it is shockingly easy to accidentally add an extra zero (paying ¥1,000 instead of ¥100, or ¥250 instead of ¥25).",
              "防手滑“数清零”（100 元误输 1,000 元）：这未必是骗局，却是倒时差的外国游客最高发的破财乌龙。扫描小店静态收款码自己输金额时，极易多按一个 0（把 100 输成 1000，或把 25 输成 250）。",
              "時差ボケの「0入力ミス」（100元→1,000元）：詐欺ではなく旅行者自身のうっかりミスとして非常に多い落とし穴。個人店の据え置きQRを読み取り自分で金額を入力する際、疲れていると0を1つ多く打ちがちです（100元を1,000元、25元を250元など）。",
              "시차·피로로 인한 '0 자릿수 실수' (100위안→1,000위안): 사기가 아니라 피곤한 여행자가 가장 자주 저지르는 실수입니다. 작은 가게의 고정 QR코드를 스캔해 직접 금액을 입력할 때 0을 하나 더 눌러 100위안 대신 1,000위안(또는 25위안 대신 250위안)을 결제하는 일이 의외로 흔합니다."
            ),
            t4(
              "2-second habit before confirming: Pause before Face ID / PIN, read the exact digits aloud in your head, and check the USD/EUR conversion shown on screen. If you ever overpay a legitimate shop by mistake, show your payment record immediately—honest merchants will refund the difference on the spot.",
              "确认前停顿两秒：刷脸或输密码前务必核对数字位数，并瞄一眼屏幕上换算的本币参考额。若真不小心在正规小店多付了，立刻出示账单记录，绝大多数诚信店主都会当场退还差额。",
              "決済前の2秒ルール：Face IDや暗証番号を押す前に一呼吸置き、桁数と画面上の日本円・外貨換算額を必ず確認。万一まっとうな店で多く払いすぎても、その場で決済履歴を見せればほとんどの店主がすぐ差額を返金してくれます。",
              "결제 전 2초 확인 습관: Face ID나 비밀번호 입력 전 잠시 멈춰 숫자 자릿수와 화면에 표시되는 환산 금액을 확인하세요. 만약 일반 매장에서 실수로 더 결제했다면 즉시 결제 내역을 보여주세요. 정직한 상점 대부분은 현장에서 차액을 환불해 줍니다."
            ),
          ],
        },
        { type: "tool", tool: "taxi-card" },
        { type: "tool", tool: "currency-converter" },
      ],
    },
    {
      id: "three-golden-rules-and-emergency",
      heading: t4(
        "3 Golden Rules, Polite Refusal Card & Emergency 110",
        "三条防骗黄金法则、万能拒绝卡与 110 报警指南",
        "詐欺を防ぐ3つの鉄則・断り方カード＆緊急110番",
        "사기 예방 3대 황금 원칙, 정중한 거절 카드 & 긴급 110 신고"
      ),
      blocks: [
        {
          type: "steps",
          items: [
            t4(
              "Golden Rule #1 — Never go to a stranger's secondary venue: Friendly locals chatting with you on the street are often genuinely kind, but the moment someone you just met suggests moving to a specific tea house, bar, or 'student gallery,' decline politely. If you want to get coffee, YOU pick a Starbucks or major mall.",
              "黄金法则一：绝不跟刚认识的陌生人转场去对方指定的茶馆、酒吧或画廊。想喝杯咖啡聊天，必须由你自己选星巴克或大商场里的连锁店。",
              "鉄則① 知らない人が指定する店には移動しない：道端で楽しく会話するのは問題ありませんが、出会ったばかりの相手が特定の茶館・バー・画廊へ誘ってきたら丁重に断りましょう。お茶をするなら必ず自分でスタバや大型モール内の店を選ぶこと。",
              "원칙 ① 낯선 사람이 지정한 2차 장소는 절대 가지 않기: 길에서 나누는 대화는 순수한 호의일 수 있지만, 방금 만난 상대가 특정 찻집·바·갤러리로 이동하자고 하면 정중히 거절하세요. 커피를 마시고 싶다면 본인이 스타벅스나 대형 쇼핑몰 매장을 직접 고르세요."
            ),
            t4(
              "Golden Rule #2 — Confirm the total price BEFORE the scoop or knife moves: At tourist stalls, ask for the final RMB price of the whole bag/portion before anything is cut, weighed, or mixed.",
              "黄金法则二：景区摊位未确认整份总价前，绝不让对方下刀或装袋；未经同意强行切好的东西无需买单。",
              "鉄則② 切る・すくう前に必ず総額を確認：観光地の屋台では、カットや袋詰めをされる前に1袋・1パックの最終価格（人民元）を確認しましょう。",
              "원칙 ② 자르거나 담기 전에 반드시 총액 확인: 관광지 노점에서는 자르거나 무게를 달기 전에 한 봉지·한 팩의 최종 위안화 가격부터 확인하세요."
            ),
            t4(
              "Golden Rule #3 — Never take a ride from someone who approaches you: At airports, stations, and major sights, real taxis wait in official queues and real DiDi drivers wait at designated pickup zones—they never chase you down the hallway.",
              "黄金法则三：在机场、火车站和景区，绝不坐任何主动凑上来拉客的车——正规出租车在官方排队区，正规滴滴在指定网约车上车点。",
              "鉄則③ 声をかけてくる車には絶対に乗らない：空港・駅・観光地で正規タクシーは専用乗り場、正規DiDiは指定乗車ポイントで待機しています。通路まで追いかけて客引きすることは絶対にありません。",
              "원칙 ③ 먼저 다가오는 호객 차량은 절대 타지 않기: 공항·기차역·관광지에서 정식 택시는 공식 승강장에, 정식 디디 기사는 지정 탑승 구역에 대기하며 절대 통로까지 따라와 호객하지 않습니다."
            ),
          ],
        },
        {
          type: "show",
          zh: "不用了，谢谢！",
          pinyin: "Bù yòng le, xiè xie!",
          meaning: t4(
            "No need, thank you! — Polite, firm, and universally understood to end tout pitches, tea-house invites, and aggressive street sales.",
            "万能礼貌拒绝卡：一句温和但坚定的“不用了，谢谢”，轻松打断拉客、推销与茶托搭讪（点击全屏展示）",
            "結構です、ありがとう！— 客引きや茶館への誘い、しつこい販売を角を立てずきっぱり断る万能フレーズ（タップで全画面表示）",
            "괜찮습니다, 감사합니다! — 호객꾼·찻집 유도·과도한 판매 권유를 정중하면서도 단호하게 끊는 만능 표현 (탭하여 전체 화면)"
          ),
        },
        {
          type: "callout",
          tone: "danger",
          title: t4(
            "Emergency Police: Dial 110 (English service available in major cities)",
            "遇到强买强卖或纠纷：直接拨打 110",
            "緊急時の警察通報：110番（主要都市は英語対応あり）",
            "긴급 경찰 신고: 110 (주요 도시 영어 통역 지원)"
          ),
          text: t4(
            "China's police (110) take scams targeting foreign visitors very seriously, and major cities (Beijing, Shanghai, Guangzhou, Shenzhen, Chengdu, Xi'an) have English-speaking dispatchers or rapid translation support. Keep your passport photo on your phone, save receipts/screenshots, and never hesitate to dial 110 if anyone tries to block you from leaving or force an unfair payment.",
            "中国警方对针对外籍游客的欺诈和强买强卖高度重视，北上广深成西等大城市 110 均配有英语接线员或翻译协助。手机里存好护照照片、保留付款截图，遇到任何人堵门或强迫消费，毫不犹豫拨打 110。",
            "中国の警察（110番）は外国人観光客を狙った詐欺や押し売りに非常に厳格に対応します。北京・上海・広州・深圳・成都・西安など主要都市では英語オペレーターや即時通訳も利用可能。スマホにパスポート写真とレシート・画面スクショを残し、退店を阻まれたり不当な支払いを迫られたらためらわず110番しましょう。",
            "중국 경찰(110)은 외국인 관광객 대상 사기와 강매에 매우 엄정하게 대응하며, 베이징·상하이·광저우·선전·청두·시안 등 주요 도시에서는 영어 상담원이나 신속 통역을 지원합니다. 휴대폰에 여권 사진과 영수증·결제 캡처를 보관하고, 출구를 막거나 부당한 결제를 강요하면 주저하지 말고 110에 신고하세요."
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
