import type { Guide } from "@/data/types";
import { t2, t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "no-chinese-phone-number",
  category: "practical",
  icon: "apps",
  title: t4(
    "Surviving China Without a Chinese (+86) Phone Number (2026 Guide)",
    "没有中国 +86 手机号怎么玩转中国？（2026 实测生存指南）",
    "中国の電話番号（+86）なしで中国旅行を乗り切る完全ガイド（2026）",
    "중국 전화번호(+86) 없이 중국 여행 생존 완벽 가이드 (2026)"
  ),
  seoTitle: t4(
    "Do You Need a Chinese Phone Number (+86) in China? Workarounds & SIM Warning (2026)",
    "2026 去中国旅游需要办 +86 手机号吗？无号避坑攻略与临时卡回收警告",
    "中国旅行に中国の電話番号（+86）は必要？不要で乗り切る代替手段と短期SIMの注意点",
    "중국 여행 시 중국 번호(+86) 꼭 필요할까? 대체 방법과 단기 유심 주의사항 (2026)"
  ),
  summary: t4(
    "Can you travel China without a +86 phone number? Yes—for 95% of your trip. Learn exact workarounds for vending machines, food delivery, free attractions, rural minibuses, plus the recycled-SIM trap.",
    "不办中国 +86 手机号能玩转中国吗？95% 的场景完全可以。一文解决自动售货机、美团/免费景点预约、非高铁地区小巴、酒店前台代劳，以及短期旅游卡被回收的风险警告。",
    "中国の電話番号（+86）なしでも旅行の95%は問題なし。自販機・デリバリー・無料観光地予約・地方ミニバスの対処法と、短期SIMのSMS失敗・番号再利用リスクを解説。",
    "중국 +86 번호 없이도 여행의 95%는 가능합니다. 자판기·배달·무료 관광지 예약·지방 미니버스 대처법, 호텔 프런트 도움 요청법, 그리고 단기 유심 재활용 경고까지 정리했습니다."
  ),
  updated: "2026-12-01",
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
      heading: t2("What works seamlessly with your home phone number", "用你的境外手机号就能直接搞定的 95% 场景"),
      blocks: [
        {
          type: "p",
          text: t2(
            "Before spending 30 minutes at an airport telecom counter, know that China's major travel platforms have been thoroughly upgraded for international visitors. You can set up almost everything from home before you even board your flight:",
            "在决定要不要花半小时去机场营业厅排队办卡前，先明确一件事：中国最核心的出行与支付 App 已经全面支持境外手机号 + 护照注册，出发前在家就能全部配好："
          ),
        },
        {
          type: "list",
          items: [
            t2(
              "Payments: Alipay and WeChat Pay both register with foreign mobile numbers, verify with your passport, and link Visa/Mastercard.",
              "支付：支付宝和微信支付均支持境外手机号注册 + 护照实名 + 绑定 Visa/Mastercard。"
            ),
            t2(
              "Transport: Didi (built into Alipay & WeChat), metro QR codes, 12306 Railway app, and Trip.com trains/flights all accept foreign numbers.",
              "交通：支付宝/微信内的滴滴出行、各城地铁乘车码、12306 铁路官方 App 和 Trip.com 订票都不需要 +86 号码。"
            ),
            t2(
              "Maps & Hotels: Amap (Gaode Maps) English mode, Apple Maps, Trip.com, and Booking.com work without a Chinese SIM.",
              "地图与住宿：高德地图英文版、苹果地图、Trip.com、Booking.com 均无需中国手机号。"
            ),
            t2(
              "Food delivery: Ele.me (饿了么) mini-program inside Alipay accepts foreign phone numbers in most Tier-1 and Tier-2 cities (your hotel front desk number can be entered if a rider needs to call).",
              "外卖：支付宝里的“饿了么”小程序在绝大多数一二线城市支持境外号下单（备注留酒店前台座机号即可配合机器人送餐）。"
            ),
          ],
        },
      ],
    },
    {
      id: "exact-pain-points",
      heading: t2("The 4 real pain points without a +86 number (and exact workarounds)", "没有 +86 手机号真正会踩的 4 个坑（及实操解法）"),
      blocks: [
        {
          type: "p",
          text: t2(
            "Travelers on Reddit consistently report hitting the same four friction points when traveling without a Chinese SIM. None of them will ruin your trip if you know the workaround in advance:",
            "结合大量外籍游客的真实吐槽，没有 +86 号码最常卡壳的就是以下 4 个具体场景。提前知道替代方案，完全不会影响行程："
          ),
        },
        {
          type: "steps",
          items: [
            t2(
              "1. Smart vending machines, self-service lockers & shared power banks: Many modern grab-and-go fridges and rental power-bank stations (Meituan/Monster) require Sesame Credit (芝麻信用) or WeChat Pay Score (微信支付分), which are generally restricted to Mainland ID holders or +86 verified accounts. Workaround: Buy drinks and snacks at 7-Eleven, FamilyMart, Lawson, or local corner stores (Alipay/WeChat Pay works 100%), and carry your own CCC-certified power bank.",
              "1. 智能自提售货柜、寄存柜与共享充电宝：很多扫码开门的冰柜和充电宝机柜依赖“芝麻信用”或“微信支付分”，外籍账号往往无法免押开启。解法：直接去 7-11、全家、罗森或街边便利店扫码付款，并随身自带符合 CCC 认证的充电宝。"
            ),
            t2(
              "2. Meituan, Dianping & free/local attraction mini-programs: Meituan food delivery, Dianping restaurant queue tickets, and certain municipal attraction portals (such as Harbin Ice & Snow World's official mini-program, smaller city museums, or local park reservations) often demand a +86 SMS code. Workaround: Use Ele.me inside Alipay for delivery; book major attractions on Trip.com (which handles passport booking in English); or ask your hotel front desk to register your passport under their local phone number.",
              "2. 美团、大众点评与部分景区/免费场馆小程序：美团外卖、大众点评热门餐厅线上排号，以及部分地方景区小程序（如哈尔滨冰雪大世界官方入口、部分免费市级博物馆）常强制校验 +86 短信。解法：外卖改用支付宝内“饿了么”；景区优先通过 Trip.com 订票；免费预约场馆直接请酒店前台用他们的工作号代填你的护照预约。"
            ),
            t2(
              "3. Intercity minibuses & local transport in non-HSR regions: Once you leave the high-speed rail network (rural Yunnan, western Sichuan, Xinjiang, Inner Mongolia, small mountain towns), local coach stations and shared minibuses often book through WeChat mini-programs that require a +86 number so the driver can call you 15 minutes before pickup. Workaround: Ask your guesthouse or hotel host to book the seat and act as the phone contact, use Trip.com bus/transfer bookings where available, or hire a Didi/chartered car.",
              "3. 非高铁地区的城际小巴与乡镇班车：离开高铁网后（如云南偏远县城、川西、新疆、内蒙古等），当地客运小程序或拼车司机通常必须留 +86 手机号以便发车前致电确认上车点。解法：请客栈老板或酒店前台帮忙代订并留他们的电话沟通，或在 Trip.com 预订点对点接驳/包车。"
            ),
            t2(
              "4. Public Wi-Fi SMS walls: Airport, mall, and cafe Wi-Fi portals in China almost universally require a +86 SMS code to log in (though major airports have passport-scanning Wi-Fi kiosks). Workaround: Stay on your international roaming eSIM data—it's faster, more private, and never asks for an SMS login.",
              "4. 公共 Wi-Fi 短信登录墙：中国商场、餐厅和部分车站的公共 Wi-Fi 基本都需要 +86 短信验证码（大机场可用自助机扫护照取号）。解法：全程开国际漫游 eSIM 流量，省心又顺畅。"
            ),
          ],
        },
      ],
    },
    {
      id: "skip-sim-vs-airport-sim",
      heading: t2("Skip local SIM vs. Buy an airport +86 SIM: honest comparison", "不办本地卡 vs 机场买短期 +86 卡：客观对比"),
      blocks: [
        {
          type: "table",
          head: [
            t2("Factor", "对比维度"),
            t2("Skip Local SIM (Roaming eSIM + Ele.me + Hotel Desk)", "不办本地卡（国际漫游 eSIM + 饿了么 + 酒店前台）"),
            t2("Buy Short-Term Airport +86 SIM", "落地机场买短期 +86 旅游卡"),
          ],
          rows: [
            [
              t2("Setup time & cost", "耗时与费用"),
              t2("2 min before flight; ~$10–25 depending on data", "出发前 2 分钟装好；约 $10–25 按流量计费"),
              t2("20–45 min queue + passport/face scan; ~$15–30 (¥100–200)", "机场排队+护照人脸认证约 20–45 分钟；约 ¥100–200（$15–30）"),
            ],
            [
              t2("International apps (Google, WhatsApp, Instagram)", "海外常用 App 连通性"),
              t2("Works directly out of the box via roaming", "走国际漫游，Google/WhatsApp/IG 等直接可用"),
              t2("Local Chinese network only (same restrictions as direct hotel Wi-Fi)", "仅限本地网络（与直连酒店 Wi-Fi 相同限制）"),
            ],
            [
              t2("SMS verification reliability", "收短信验证码成功率"),
              t2("Uses your home number (works on Alipay/WeChat/Didi/12306)", "用境外号（支付宝/微信/滴滴/12306 均可收）"),
              t2("Surprisingly patchy—short-term tourist SIMs still fail ~40–50% of strict domestic SMS checks", "实测坑多：短期旅游卡在很多国内 App 仍会收不到约一半验证码"),
            ],
            [
              t2("Post-trip account risk", "离境后账号风险"),
              t2("Zero—your home number stays yours forever", "零风险——你的海外手机号永久归你所有"),
              t2("HIGH—carriers recycle inactive numbers; must unbind every app before leaving", "高风险——停机后号码会被运营商回收重卖，离境前必须逐一解绑"),
            ],
            [
              t2("Best for", "最适合人群"),
              t2("95% of tourists staying 3 days to 3 weeks", "95% 停留 3 天至 3 周的自由行游客"),
              t2("Long stays (1–3+ months), rural off-grid travel, or business travelers needing local voice calls", "停留 1–3 个月以上、深度偏远地区自驾/背包客，或有大量本地通话需求的商务客"),
            ],
          ],
        },
        {
          type: "callout",
          tone: "danger",
          title: t2("CRITICAL WARNING: Tourist +86 SIMs fail SMS checks AND get recycled!", "重磅警告：短期旅游卡不仅常收不到验证码，而且离境后会被回收！"),
          text: t2(
            "Two hard lessons learned by travelers who bought a 15-day or 30-day airport SIM: (1) Short-term tourist plans are frequently flagged as low-trust or virtual-tier numbers by domestic platforms, so roughly half of automated SMS verification codes simply never arrive. (2) Once your plan expires after you fly home, China's telecom carriers recycle that +86 number to a brand-new customer within months. If your Alipay, WeChat, Didi, or 12306 account is still bound to that tourist number, the next owner can trigger password resets or lock your account. ALWAYS switch your accounts back to your home number (or unbind the +86 SIM) before you board your departure flight!",
            "无数买过 15 天/30 天机场旅游卡的游客踩过两个大坑：（1）短期旅游卡经常被国内风控识别为临时/低权重号段，大约一半的平台短信验证码根本收不到；（2）离境后一旦套餐到期停机，运营商几个月内就会把这个 +86 号码回收并卖给下一个人。如果你把支付宝、微信、滴滴或 12306 绑定在了这张临时卡上，下一任号主就可能误登或锁死你的账号。登机离境前务必全部换绑回你的海外手机号！"
          ),
        },
        { type: "affiliate", id: "esim" },
      ],
    },
    {
      id: "hotel-reception-help",
      heading: t2("How to ask hotel reception for help (with tappable Chinese cards)", "如何请酒店前台帮忙代劳？（直接展示中文卡片）"),
      blocks: [
        {
          type: "p",
          text: t2(
            "Chinese hotel front desks—especially at chains like Atour (亚朵), Ji Hotel (全季), and international brands—are remarkably helpful with foreign guests. Need a +86 number to book a free museum slot, receive a food delivery call, or confirm a local minibus pickup? Just walk up to reception with a smile and show one of the cards below:",
            "中国正规酒店前台（尤其是亚朵、全季及国际连锁）对帮外宾处理小麻烦非常热心。只要遇到必须填 +86 手机号的免费景点预约、外卖接听或小巴确认，微笑走到前台出示下面任意一张中文卡即可："
          ),
        },
        {
          type: "show",
          zh: "你好！我是住店客人，我没有中国手机号。请问能麻烦您用前台电话帮我预约一下这个景点/餐厅吗？这是我的护照，非常感谢！",
          pinyin: "Nǐ hǎo! Wǒ shì zhù diàn kè rén, wǒ méi yǒu Zhōng guó shǒu jī hào. Qǐng wèn néng má fan nín yòng qián tái diàn huà bāng wǒ yù yuē yī xià zhè ge jǐng diǎn / cān tīng ma? Zhè shì wǒ de hù zhào, fēi cháng gǎn xiè!",
          meaning: t2(
            "Hello! I'm a hotel guest and don't have a Chinese phone number. Could you help me book this attraction/restaurant using the front desk phone? Here is my passport—thank you so much!",
            "请酒店前台帮忙用本地号码预约景点或餐厅（点击全屏展示）"
          ),
        },
        {
          type: "show",
          zh: "你好！我想点一份外卖（或预约当地班车），但需要填中国手机号。请问我可以填酒店前台的电话吗？到了请通知我房间号，谢谢！",
          pinyin: "Nǐ hǎo! Wǒ xiǎng diǎn yī fèn wài mài (huò yù yuē dāng dì bān chē), dàn xū yào tián Zhōng guó shǒu jī hào. Qǐng wèn wǒ kě yǐ tián jiǔ diàn qián tái de diàn huà ma? Dào le qǐng tōng zhī wǒ fáng jiān hào, xiè xie!",
          meaning: t2(
            "Hello! I'd like to order food delivery (or book a local bus) that requires a Chinese phone number. May I enter the hotel front desk number and have you call my room when it arrives? Thank you!",
            "请酒店前台帮忙留电话收外卖或确认当地接驳车（点击全屏展示）"
          ),
        },
        {
          type: "callout",
          tone: "tip",
          title: t2("Pro tip: Dual-SIM hybrid for 3+ week trips", "进阶技巧：3 周以上长途旅行的双卡方案"),
          text: t2(
            "If you are traveling for a month or heading deep into rural Yunnan, Xinjiang, or Heilongjiang and truly want a +86 number, keep your international roaming eSIM active as your primary data line and insert a cheap physical +86 SIM strictly for local calls and one-off booking SMS—never tie your main Alipay/WeChat login to the temporary SIM.",
            "如果你打算玩满一个月或深入云南、新疆、东北偏远地区且确实需要本地通话，建议把国际漫游 eSIM 设为主流量卡，再插一张廉价实体 +86 卡仅用于打本地电话和临时订车——绝对不要把主支付宝/微信账号绑在临时卡上。"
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
