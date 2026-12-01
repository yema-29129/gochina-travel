import type { Guide } from "@/data/types";
import { t2 } from "@/lib/i18n";

const guide: Guide = {
  slug: "high-speed-trains",
  category: "transport",
  icon: "train",
  title: t2("China High-Speed Trains: Booking, Seat Classes, Refunds & Kids", "中国高铁全攻略：订票、席别、退改签与儿童票"),
  seoTitle: t2(
    "China High Speed Train Classes Explained & 12306 vs Trip.com Booking Guide (2026)",
    "中国高铁席别详解与 12306 vs Trip.com 订票指南（2026）"
  ),
  summary: t2(
    "Book China bullet trains with your passport: 12306 vs Trip.com, Second vs First vs Business Class, luggage limits, refund fees, child tickets and station tips.",
    "用护照订中国高铁：12306 与 Trip.com 对比、二等座/一等座/商务座区别、行李限制、退票手续费、儿童票与车站实用提示。"
  ),
  updated: "2026-12-01",
  readMin: 12,
  keyPoints: [
    t2(
      "Tickets go on sale 15 days ahead. Book on the 12306 English app or Trip.com, with your name exactly as in your passport.",
      "车票提前 15 天开售。用 12306 英文版 App 或 Trip.com 订票，姓名必须与护照完全一致。"
    ),
    t2(
      "Business Class is the HIGHEST class on Chinese trains (like airline First Class). Second Class is the best value.",
      "商务座是中国高铁的最高等级（相当于飞机头等舱）。二等座性价比最高。"
    ),
    t2(
      "Never buy a \"No Seat\" ticket for a long trip: it costs the same as Second Class but you stand.",
      "长途千万别买“无座”票：价格与二等座相同，但你要一路站着。"
    ),
    t2(
      "Arrive 40–45 minutes early. Gates open about 15 minutes and close 5 minutes before departure. Foreign passports use the manual lane or passport e-gates.",
      "提前 40–45 分钟到站。检票口约在发车前 15 分钟开放、前 5 分钟关闭。外国护照走人工通道或护照自助闸机。"
    ),
    t2(
      "Refunds are free 8+ days before departure; one free change per ticket.",
      "距发车 8 天以上退票免手续费；每张票可免费改签 1 次。"
    ),
    t2(
      "Children under 6 ride free, but you must add the free child declaration in 12306 after buying the adult ticket.",
      "未满 6 岁儿童免票，但买完大人票后必须在 12306 里添加“免费乘车儿童申报”。"
    ),
  ],
  sections: [
    {
      id: "booking",
      heading: t2("12306 vs. Trip.com: Which Is Better for Foreigners?", "12306 vs Trip.com 对比：外国人买高铁票选哪个？"),
      blocks: [
        t2b("p",
          "China's high-speed rail network is the fastest and most comfortable way to travel between cities. Every ticket is real-name and electronic: it is linked directly to your passport number, so your physical passport IS your ticket (no paper ticket needed).",
          "中国高铁网络是城市间出行最快、最舒适的方式。每张车票都是实名电子票，直接与你的护照号绑定，进站刷护照原件即可（完全无需取纸质车票）。"
        ),
        {
          type: "table",
          head: [t2("", ""), t2("Railway 12306 (English app)", "铁路 12306（英文版 App）"), t2("Trip.com", "Trip.com（携程国际版）")],
          rows: [
            [t2("Price", "价格"), t2("Official price, no booking fee", "官方原价，无订票服务费"), t2("Official price plus a small service fee (~$3–$5)", "官方价格加少量服务费（约 $3–$5）")],
            [t2("Payment", "支付"), t2("Alipay, WeChat Pay or foreign cards (can be unreliable)", "支付宝、微信支付或外卡（有时不稳定）"), t2("Foreign Visa/Mastercard work smoothly, no 3% QR-code fee", "境外 Visa/Mastercard 支付顺畅，无 3% 扫码手续费")],
            [t2("Account setup", "注册"), t2("Register with passport; identity check can take time", "用护照注册；身份核验可能需要等待"), t2("Easy sign-up with email + pre-order ticket-sniping", "邮箱即可注册，支持放票前预约抢票")],
            [t2("Changes & child declaration", "改签与儿童申报"), t2("Full control: changes, refunds, free child declaration", "完全自主：改签、退票、免费儿童申报"), t2("24/7 English support handles changes & refunds", "24/7 英文客服协助改签退票")],
            [t2("Best for", "适合"), t2("Budget-minded travelers & frequent riders", "精打细算、多程乘车的游客"), t2("First-time visitors who want stress-free English booking", "想要省心英文下单与客服兜底的首次来华游客")],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: t2("12306 vs. Trip.com verdict", "一句话选型结论"),
          text: t2(
            "Short trip (1–3 train rides)? Use Trip.com — the small ~$3–$5 fee buys effortless foreign credit card checkout, pre-release ticket sniping, and 24/7 English support. Doing 5+ rides or traveling with a free child under 6? Verify your passport on Railway 12306 to save fees and manage free child declarations directly.",
            "只坐 1–3 趟高铁？直接用 Trip.com，花几美元服务费换来外卡秒付、预约抢票和 24/7 英文客服。如果坐 5 趟以上或带 6 岁以下免票儿童，建议在 12306 英文版完成护照核验，省服务费且能直接办免费儿童申报。"
          ),
        },
        {
          type: "list",
          items: [
            t2("Tickets are released 15 days before departure. Popular trains sell out fast, so book as soon as you know your dates.", "车票在发车前 15 天放票。热门车次很快售罄，确定日期后尽早订票。"),
            t2("Enter your name EXACTLY as printed in your passport (same spelling and order). A mismatch means the gate will not let you in.", "姓名必须与护照上印的完全一致（拼写和顺序相同）。不一致会导致无法进站。"),
            t2("Group travel seating warning: Even when booking multiple tickets together on 12306, the system does NOT guarantee adjacent seats (especially once a train fills up). If sitting together with family or kids is essential, book right at the 15-day release, pick seat letters when offered, or purchase/adjust seats at a staffed station counter.", "多人同行座位提醒：即使在 12306 同一个订单里买多张票，系统也不保证自动分配连座（尤其余票紧张时）。如果带家人孩子必须坐在一起，请提前 15 天准点抢票并在有选座功能时选好字母，或直接到车站人工售票窗口买票/调座。"),
            t2("Small stations & unmanned kiosks: At smaller county or scenic-town stations, ticket windows may be unmanned and self-service kiosks frequently fail to scan foreign passports. Always pre-book online via 12306 or Trip.com (or use Trip.com's ticket-sniping / staffed counters at major hub stations) instead of planning to buy at a small station.", "小车站无人窗口与自助机陷阱：部分县级或景区小站可能没有人工售票窗口，且现场自助售票机常无法识别外国护照。切勿指望到小站现场买票，务必提前在 12306 或 Trip.com 订妥（热门线路可用 Trip.com 预约抢票，或在大枢纽站人工窗口处理）。"),
          ],
        },
        { type: "widget", widget: "railway12306" },
        { type: "affiliate", id: "tripTrains" },
      ],
    },
    {
      id: "train-types",
      heading: t2("All China train letter codes explained (G / C / D / S / Z / T / K / Y / L)", "中国火车车次字母全解（G / C / D / S / Z / T / K / Y / L）"),
      blocks: [
        t2b("p",
          "Every Chinese train number starts with a letter (or 4 digits) that tells you its top speed, comfort level, and how many stops it makes. Here is the complete list currently in service:",
          "中国每一趟火车的车次都以特定字母（或纯 4 位数字）开头，直接代表了它的最高时速、车型档次与停站密度。以下是目前所有在运行的车次字母完整对照："
        ),
        {
          type: "table",
          head: [
            t2("Code", "字母"),
            t2("Train Type", "车型名称"),
            t2("Top Speed", "最高时速"),
            t2("What to expect & best for", "特点与适用场景"),
          ],
          rows: [
            [
              "G",
              t2("High-Speed Bullet (高铁)", "高速动车组（高铁）"),
              "300–350 km/h",
              t2("Fastest & newest flagship trains on dedicated high-speed lines. First choice for almost all city-to-city travel.", "速度最快、设施最新，运行在高速铁路专线，跨城出行的绝对首选。"),
            ],
            [
              "C",
              t2("Intercity Bullet (城际)", "城际动车组（城际）"),
              "160–350 km/h",
              t2("Frequent short-haul shuttles linking neighboring cities (e.g. Beijing–Tianjin, Guangzhou–Shenzhen, Shanghai–Nanjing).", "往返相邻城市的高频短途动车（如京津、广深、沪宁），随到随走。"),
            ],
            [
              "D",
              t2("Bullet Train (动车)", "普通动车组（动车）"),
              "160–250 km/h",
              t2("Slightly slower and cheaper than G trains. Includes modern overnight high-speed sleeper trains (动卧) on long routes.", "比 G 字头略慢且票价更实惠；长途线路还包含舒适的夜间动车卧铺（动卧）。"),
            ],
            [
              "S",
              t2("Suburban / Commuter (市郊)", "市域 / 市郊列车"),
              "80–160 km/h",
              t2("Connects city centers to suburbs & scenic spots (e.g. Beijing S2 train to Badaling Great Wall). Often accepts transit cards.", "连接主城区与近郊或景区（如北京开往八达岭长城的 S2 线），部分支持直接刷交通卡。"),
            ],
            [
              "Z",
              t2("Direct Express (直达特快)", "直达特快列车（直特）"),
              "160 km/h",
              t2("Fastest conventional locomotive train with very few intermediate stops; mostly overnight sleepers — great budget choice.", "普速列车中最快的级别，中途几乎不停站，多为夕发朝至的卧铺车，高性价比长途选择。"),
            ],
            [
              "T",
              t2("Express Train (特快)", "特快列车（特快）"),
              "140 km/h",
              t2("Conventional train stopping mainly at provincial capitals and major hubs; offers hard/soft seats and sleepers.", "普速特快，主要停靠省会和大型枢纽城市，提供硬座、硬卧、软卧。"),
            ],
            [
              "K",
              t2("Fast Train (快速)", "快速列车（快速）"),
              "120 km/h",
              t2("Classic green-painted train stopping at many mid-sized cities. Very cheap, slower, reaches smaller towns without HSR.", "经典绿皮普速列车，停站较多、票价很低，可直达尚未通高铁的中小城市。"),
            ],
            [
              "Y",
              t2("Tourist Special (旅游列车)", "旅游专列（游字头）"),
              "100–160 km/h",
              t2("Dedicated sightseeing trains running on scenic routes or seasonal tourist itineraries.", "面向热门风景区的专线或季节性旅游观光专列。"),
            ],
            [
              "L",
              t2("Temporary / Extra (临时客车)", "临时旅客列车（临客）"),
              "100–120 km/h",
              t2("Extra trains added temporarily during peak holidays (Spring Festival, National Day) to handle crowds.", "春运、国庆等节假日高峰期临时加开的列车，用于缓解客流压力。"),
            ],
            [
              t2("4 digits (e.g. 6001)", "4 位纯数字（如 6001）"),
              t2("Local Slow Train (普快 / 普客)", "普通旅客快车 / 慢车"),
              "60–100 km/h",
              t2("Stops at almost every small county & rural station. Ultra-cheap nostalgic local experience, very slow.", "几乎站站停的公益/乡村慢车，票价极低但耗时很长，适合深度慢旅行体验。"),
            ],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: t2(
            "Simple rule for tourists: book G, C or D for fast daytime travel (clean, quiet, 220V sockets). Only pick Z/T/K if you intentionally want a budget overnight sleeper or a town without high-speed rail.",
            "游客选车口诀：白天跨城优先选 G / C / D（快、干净、带插座）；只有想省一晚住宿体验卧铺、或去没通高铁的小城时，再选 Z / T / K。"
          ),
        },
      ],
    },
    {
      id: "at-the-station",
      heading: t2("At the station: names, security and gates", "在车站：站名、安检与检票口"),
      blocks: [
        {
          type: "steps",
          items: [
            t2("Check the exact station name. Big cities have several: Beijing South, Beijing West, Beijing (main) and Beijing Chaoyang are different stations far apart. Shanghai and Shanghai Hongqiao are also different.", "确认准确的站名。大城市有多个车站：北京南站、北京西站、北京站和北京朝阳站是相距很远的不同车站。上海站和上海虹桥站也不是同一个。"),
            t2("Arrive 40–45 minutes before departure. Big stations are huge and queues for ID check and security can be long.", "发车前 40–45 分钟到站。大车站非常大，验证和安检排队可能很长。"),
            t2("At the entrance, show your passport for the ID check (foreigners use the manual lane), then pass airport-style security for you and your bags.", "在进站口出示护照验证（外国人走人工通道），然后像机场一样对人和行李进行安检。"),
            t2("Find your train number on the departure boards to see your gate number (检票口).", "在发车屏幕上找到你的车次，查看检票口编号。"),
            t2("Gates open about 15 minutes before departure and close 5 minutes before. After that you cannot board.", "检票口约在发车前 15 分钟开放，发车前 5 分钟关闭。之后无法上车。"),
            t2("At the gate, use the passport e-gate if it accepts your passport; otherwise go to the staffed manual lane (人工通道) and hand over your passport.", "在检票口，如果护照自助闸机能识别你的护照就直接刷；否则去有工作人员的人工通道递交护照。"),
            t2("On the platform, stand at the marker showing your carriage number (车厢). Your seat number is in your booking.", "在站台上，站在标有你车厢号的位置。座位号在你的订单里。"),
          ],
        },
        t2b("p",
          "Lost? Show this card to any station staff member (replace G123 with your train number):",
          "迷路了？把这张卡片给任何车站工作人员看（把 G123 换成你的车次）："
        ),
        {
          type: "show",
          zh: "工作人员您好！我持外国护照已买好电子客票，请问我的车次【G123】在几号检票口？人工通道在哪里？",
          meaning: t2(
            "Hello! I have a foreign passport and have already bought an e-ticket. Which gate is my train [G123] at? Where is the manual lane?",
            "工作人员您好！我持外国护照已买好电子客票，请问我的车次【G123】在几号检票口？人工通道在哪里？"
          ),
        },
      ],
    },
    {
      id: "seat-classes",
      heading: t2("Seat classes explained: Second vs First vs Business", "席别详解：二等座、一等座、商务座"),
      blocks: [
        t2b("p",
          "The biggest confusion: Chinese trains have Second Class, First Class, Premium First Class and Business Class. They do not mean the same as on airlines.",
          "最大的困惑：中国高铁有二等座、一等座、优选一等座和商务座。它们和飞机舱位的含义不一样。"
        ),
        {
          type: "table",
          head: [t2("Class", "席别"), t2("Seat layout", "座位排布"), t2("Price (Second Class = 1.0)", "价格系数（二等座 = 1.0）"), t2("Real experience & advice", "真实体验与选购建议")],
          rows: [
            [
              t2("Second Class (二等座)", "二等座（Second Class）"),
              t2("3 + 2 (A/B/C + aisle + D/F)", "3 + 2（A/B/C + 过道 + D/F）"),
              t2("1.0× (e.g. Beijing–Shanghai, 4.5 h: about ¥553–662)", "1.0×（如京沪 4.5 小时约 553–662 元）"),
              t2("Best value! Twice the legroom of a budget-airline economy seat. 220 V power sockets and USB ports under or between seats; free 100 °C hot-water machine and large luggage racks at the carriage ends. For trips under 3 hours, just buy Second Class.", "性价比之王！腿部空间是欧美廉航经济舱的两倍。座位下方或两座之间有 220 V 电源插座和 USB 口；车厢连接处有免费 100 °C 开水机和大件行李架。3 小时以内的短途直接买二等座。"),
            ],
            [
              t2("First Class (一等座)", "一等座（First Class）"),
              t2("2 + 2 (A/C + aisle + D/F)", "2 + 2（A/C + 过道 + D/F）"),
              t2("About 1.6×", "约 1.6×"),
              t2("Wider, softer seats with footrest and small pillow; the carriage is much quieter with fewer running kids. Good for 3–6 hour trips: about US$20+ more for double the comfort.", "座椅更宽更软，带脚踏板和小靠枕；车厢人少，安静得多，少有孩子跑动喧哗。适合 3–6 小时中长途：多花二十几美元，舒适度翻倍。"),
            ],
            [
              t2("Business Class (商务座)", "商务座（Business Class）"),
              t2("1 + 1 or 1 + 2 private herringbone pods", "1 + 1 或 1 + 2 独立鱼骨式座舱"),
              t2("About 3.2–3.5×", "约 3.2–3.5×"),
              t2("This is the HIGHEST class (two levels above First Class, like airline First Class). VIP lounge with no queuing, seats recline 180° into a bed, free freshly cooked hot meal, unlimited drinks and snack box, eye mask and slippers.", "这是最高等级（比一等座高两级，相当于飞机头等舱）。专属 VIP 休息室免排队，座椅 180° 放平成床，免费现做热餐、无限畅饮饮料和零食礼盒、眼罩和拖鞋。"),
            ],
            [
              t2("No Seat (无座 / Standing)", "无座（No Seat / 站票）"),
              t2("No fixed seat", "无固定座位"),
              t2("Same as Second Class", "与二等座原价相同"),
              t2("Warning: when seats sell out, popular trains release No Seat tickets at exactly the Second Class price, but you stand the whole way with your bags (or buy a coffee in the dining car to sit). Never buy No Seat by mistake for a long trip!", "警告：座位卖光后，热门车次会放出无座票，价格与二等座一分不差，但你要拎着行李站一路（或去餐车买杯咖啡蹭座）。长途千万别误买无座！"),
            ],
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: t2(
            "Premium First Class (优选一等座) on some trains is a First Class seat with extra service, priced between First and Business Class.",
            "部分车次的优选一等座是带额外服务的一等座，价格介于一等座和商务座之间。"
          ),
        },
      ],
    },
    {
      id: "luggage-sf-express",
      heading: t2(
        "Luggage Reality (28-Inch Suitcases) & the SF Express Forwarding Hack",
        "高铁行李真相（28 寸大箱子）与顺丰寄行李神技"
      ),
      blocks: [
        t2b(
          "p",
          "Official China Railway rules state 20 kg per adult and 130 cm total linear dimensions (length + width + height) on bullet trains—which on paper sounds smaller than a standard 28-inch checked suitcase. Here is what actually happens on the ground:",
          "中国铁路官方规定动车组每名成人免费携带 20 kg、长宽高之和不超过 130 cm——光看字面比标准 28 寸托运箱还小。但现场真实情况完全不同："
        ),
        {
          type: "list",
          items: [
            t2(
              "Official rule vs. reality: station security and gate staff almost NEVER weigh or measure standard rolling luggage like airlines do. Regular 26–28 inch suitcases board high-speed trains every single day without issue.",
              "纸面规定 vs 现实：火车站安检和检票员几乎从不象航空公司那样称重或卡尺寸，普通 26–28 寸大行李箱每天都顺利正常上高铁。"
            ),
            t2(
              "Where big bags go (board early!): large suitcases go in the dedicated Large Luggage Racks at the front and back ends of each carriage. Those racks fill up fast on popular routes, so line up when the gate opens (~15 min before departure). Carry-ons (20–22 in) fit in the overhead rack, and a slim case can also tuck behind the very last row of seats or between back-to-back seats. Never hoist a heavy 28-inch bag overhead.",
              "大箱子放哪儿（早点排队上车！）：大行李箱放在每节车厢首尾的大件行李架。热门车次很快摆满，建议检票口一开放（发车前约 15 分钟）就尽快登车占位置；20–22 寸登机箱放头顶行李架，较薄的箱子也可放在每节车厢最后一排座椅背后或背靠背座椅夹缝中。切勿把沉重的 28 寸箱举到头顶架上。"
            ),
            t2(
              "Bring smooth 4-wheel spinners: Chinese high-speed rail stations are airport-sized hubs with long walks between security, waiting halls, and platforms—sturdy spinner wheels save your arms.",
              "务必选顺滑万向轮箱：中国高铁站规模堪比机场，安检、候车厅到站台步行距离长，顺滑的四轮万向箱会省力太多。"
            ),
            t2(
              "SF Express (顺丰速运) Luggage Forwarding Hack: tired of hauling a 28-inch suitcase through stations and subways? Ship it ahead to your next hotel via SF Express (China's gold-standard courier) for roughly ¥40–¥80 ($6–$11) with 1–2 day door-to-door delivery. Drop off at SF Express counters inside major train stations/airports, or simply ask your hotel front desk to summon an SF courier to pick it up from the lobby—and notify your next hotel to hold it at reception.",
              "顺丰速运（SF Express）寄行李神技：不想拖着 28 寸大箱挤地铁赶高铁？直接用顺丰把大箱子提前寄到下一站酒店，跨城约 ¥40–¥80、1–2 天直达前台。各大高铁站和机场内都有顺丰寄件柜台，或者直接请当前酒店前台帮忙叫顺丰上门取件，再提前告知下一家酒店前台代收即可，轻装坐高铁爽到飞起！"
            ),
          ],
        },
        {
          type: "show",
          zh: "你好！请问可以帮我叫顺丰速运（SF Express）把这件行李箱寄到我下一个城市的酒店吗？这是收件酒店的中文地址和电话，谢谢！",
          pinyin: "Nǐ hǎo! Qǐng wèn kě yǐ bāng wǒ jiào Shùn fēng sù yùn bǎ zhè jiàn xíng lǐ xiāng jì dào wǒ xià yī gè chéng shì de jiǔ diàn ma? Zhè shì shōu jiàn jiǔ diàn de zhōng wén dì zhǐ hé diàn huà, xiè xie!",
          meaning: t2(
            "Hello! Could you help me arrange SF Express to ship this suitcase to my hotel in the next city? Here is the destination hotel's Chinese address and phone number. Thank you!",
            "请酒店前台帮忙叫顺丰寄行李到下一家酒店的沟通卡（点击可全屏展示）"
          ),
        },
        { type: "ad" },
      ],
    },
    {
      id: "refunds-changes",
      heading: t2("Changes and refund fees", "改签与退票手续费"),
      blocks: [
        t2b("p",
          "Free change: each ticket can be changed once for free, before departure or later on the same day (as long as a later train that day still has seats). You pay or get back the fare difference; changes after departure may carry a fee under current railway rules.",
          "免费改签：每张票可在开车前或开车后当日内免费改签 1 次（只要当天后面的车次还有余票）。差价多退少补；开车后改签可能按当期铁路规程收取手续费。"
        ),
        {
          type: "table",
          head: [t2("When you refund", "退票时间"), t2("Refund fee", "退票手续费")],
          rows: [
            [t2("8 days (192 hours) or more before departure", "距发车 ≥ 8 天（192 小时）"), t2("Free (0%)", "免费（0%）")],
            [t2("48 hours to 8 days before", "距发车 48 小时至 8 天"), "5%"],
            [t2("24 to 48 hours before", "距发车 24 至 48 小时"), "10%"],
            [t2("Less than 24 hours before", "距发车不足 24 小时"), "20%"],
            [t2("After the train has left", "列车发车后"), t2("No refund; you can only change to a later train the same day", "不可退票；只能改签当日后续列车")],
          ],
        },
      ],
    },
    {
      id: "children",
      heading: t2("Traveling with children", "带孩子坐高铁"),
      blocks: [
        t2b("p",
          "China Railway now prices children by their real age (real-name system), not only by height.",
          "中国铁路现在按孩子的实际年龄（实名制）定票价，而不再单纯按身高。"
        ),
        {
          type: "table",
          head: [t2("Age", "年龄"), t2("Ticket", "车票")],
          rows: [
            [t2("Under 6", "未满 6 周岁"), t2("Free when riding with an adult (1 free child per adult). After buying the adult ticket you MUST add the free child declaration (添加免费乘车儿童申报) in the 12306 order and link the child's passport number, or the gate will not let the child in.", "随成人乘车免票（每名成人限带 1 名免费儿童）。买完大人票后必须在 12306 订单里点击“添加免费乘车儿童申报”并绑定孩子护照号，否则孩子进不了闸机。")],
            [t2("6 to under 14", "6 周岁至未满 14 周岁"), t2("Child ticket (about half price, with own seat)", "儿童优惠票（约半价，有独立座位）")],
            [t2("14 and over", "满 14 周岁"), t2("Full-price adult ticket", "全价成人票")],
          ],
        },
      ],
    },
    {
      id: "popular-routes",
      heading: t2("Popular routes: times and prices", "热门线路：时间与票价"),
      blocks: [
        { type: "widget", widget: "trainSearch" },
        {
          type: "table",
          head: [t2("Route", "线路"), t2("Fastest time", "最快用时"), t2("Second Class (approx.)", "二等座（约）")],
          rows: [
            [t2("Beijing – Shanghai", "北京 – 上海"), t2("about 4.5 h", "约 4.5 小时"), "¥553–662"],
            [t2("Beijing – Xi'an", "北京 – 西安"), t2("about 4.5 h", "约 4.5 小时"), "¥515"],
            [t2("Shanghai – Hangzhou", "上海 – 杭州"), t2("about 45–60 min", "约 45–60 分钟"), "¥73"],
            [t2("Shanghai – Suzhou", "上海 – 苏州"), t2("about 25–30 min", "约 25–30 分钟"), "¥40"],
            [t2("Guangzhou – Shenzhen", "广州 – 深圳"), t2("about 30 min", "约 30 分钟"), "¥75"],
            [t2("Shenzhen Futian – Hong Kong West Kowloon", "深圳福田 – 香港西九龙"), t2("about 14 min", "约 14 分钟"), "¥70"],
            [t2("Chengdu – Chongqing", "成都 – 重庆"), t2("about 1 h", "约 1 小时"), "¥96–154"],
            [t2("Xi'an – Chengdu", "西安 – 成都"), t2("about 3–3.5 h", "约 3–3.5 小时"), "¥263"],
            [t2("Kunming – Dali", "昆明 – 大理"), t2("about 2 h", "约 2 小时"), "¥145"],
            [t2("Kunming – Lijiang", "昆明 – 丽江"), t2("about 3.5 h", "约 3.5 小时"), "¥200"],
            [t2("Guilin – Yangshuo", "桂林 – 阳朔"), t2("about 25 min", "约 25 分钟"), "¥25"],
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: t2("Prices are approximate and vary by train and season. Check the live price when booking.", "票价为近似值，因车次和季节而异。订票时请以实时价格为准。"),
        },
      ],
    },
    {
      id: "holidays",
      heading: t2("Holiday sell-outs", "节假日一票难求"),
      blocks: [
        {
          type: "callout",
          tone: "warn",
          title: t2("Avoid Chinese public holidays", "避开中国法定节假日"),
          text: t2(
            "During Spring Festival (Chinese New Year), the May Day holiday (May 1–5) and National Day Golden Week (October 1–7), hundreds of millions travel and trains sell out within minutes of release. Book exactly 15 days ahead, or travel on other dates.",
            "春节、五一假期（5 月 1–5 日）和国庆黄金周（10 月 1–7 日）期间，数亿人出行，车票放票几分钟内就会售罄。务必在提前 15 天放票时立刻抢票，或改在其他日期出行。"
          ),
        },
      ],
    },
  ],
  faq: [
    {
      q: t2("Is Business Class better than First Class on Chinese trains?", "中国高铁商务座比一等座好吗？"),
      a: t2("Yes. Business Class is the highest class, two levels above First Class, with lie-flat seats, a VIP lounge and free meals. It costs about 3.2–3.5 times the Second Class fare.", "是的。商务座是最高等级，比一等座高两级，有可放平的座椅、VIP 休息室和免费餐食。价格约为二等座的 3.2–3.5 倍。"),
    },
    {
      q: t2("Can foreigners book China trains online?", "外国人能在网上订中国火车票吗？"),
      a: t2("Yes. Use the Railway 12306 English app or Trip.com with your passport. Enter your name exactly as in your passport. Tickets open 15 days ahead.", "能。用护照在铁路 12306 英文版 App 或 Trip.com 订票。姓名需与护照完全一致。车票提前 15 天开售。"),
    },
    {
      q: t2("Do I need to print a ticket?", "需要打印车票吗？"),
      a: t2("No. Tickets are electronic and linked to your passport. Show your passport at the ID check and at the gate (manual lane or passport e-gate).", "不需要。车票是电子票，与护照绑定。在验证处和检票口出示护照即可（人工通道或护照自助闸机）。"),
    },
    {
      q: t2("How early should I arrive at the station?", "应该提前多久到车站？"),
      a: t2("40–45 minutes before departure. Gates open about 15 minutes before and close 5 minutes before departure.", "发车前 40–45 分钟。检票口约在发车前 15 分钟开放，发车前 5 分钟关闭。"),
    },
    {
      q: t2("What does a refund cost?", "退票要多少手续费？"),
      a: t2("Free 8+ days before departure, 5% from 48 hours to 8 days, 10% from 24 to 48 hours, 20% under 24 hours. No refund after departure, only a same-day change.", "距发车 8 天以上免费，48 小时至 8 天扣 5%，24 至 48 小时扣 10%，不足 24 小时扣 20%。发车后不可退票，只能改签当日车次。"),
    },
    {
      q: t2("Can I bring a 28-inch suitcase on a China high-speed train, or can I ship luggage ahead?", "28 寸大行李箱能带上中国高铁吗？能提前寄行李吗？"),
      a: t2(
        "Yes—although the official limit is 20 kg / 130 cm, station staff almost never measure or weigh standard 26–28 inch suitcases. Board early to grab space in the car-end large luggage rack. If you want to travel hands-free, ship big bags to your next hotel via SF Express (顺丰速运) for about ¥40–¥80 (1–2 days transit) from train station counters or via your hotel front desk.",
        "可以。虽然官方纸面标准是 20 kg / 130 cm，但车站几乎不会称重或量尺寸，普通 26–28 寸行李箱都能顺利上车，早点登车放车厢两端大件行李架即可。想彻底轻装出行，可用顺丰速运（SF Express）直接从车站柜台或请酒店前台帮忙寄到下一站酒店，约 ¥40–¥80，1–2 天送达。"
      ),
    },
    {
      q: t2("Do babies and toddlers need a train ticket?", "婴幼儿需要买火车票吗？"),
      a: t2("Children under 6 ride free with an adult, but you must add the free child declaration in your 12306 order with the child's passport number.", "未满 6 岁儿童随成人免票，但必须在 12306 订单中添加免费乘车儿童申报并填入孩子护照号。"),
    },
  ],
  related: ["airports", "metro-didi-maps", "domestic-flights", "240-hour-transit", "when-to-go", "essential-apps"],
};

function t2b(type: "p", en: string, zh: string) {
  return { type, text: t2(en, zh) } as const;
}

export default guide;
