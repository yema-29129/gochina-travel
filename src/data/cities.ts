import { t2, t4 } from "@/lib/i18n";
import type { City } from "@/data/types";

/**
 * First-timer city guides. Sources: chapter 2 (12 entry airports), chapter 6 (ticket release table),
 * chapter 1 (240-hour transit province boundaries) and city wireframe 3.
 * zh must stay a 1:1 translation of en.
 */
export const CITIES: City[] = [
  /* ------------------------------------------------------------------ BEIJING */
  {
    id: "beijing",
    name: t2("Beijing", "北京"),
    zh: "北京",
    province: t2("Capital · Beijing Municipality", "首都 · 北京市"),
    image: "https://images.unsplash.com/photo-1599571234909-29ed5d1321d6?auto=format&fit=crop&w=1400&q=80",
    summary: t2(
      "China's capital: the Forbidden City, the Great Wall, hutong alleys and Peking duck. Tickets open 7 days ahead and you need your passport everywhere.",
      "中国的首都：故宫、长城、胡同和北京烤鸭。门票提前 7 天开放预约，而且到哪儿都需要护照。"
    ),
    seoTitle: t2(
      "Beijing First-Timer Survival Guide (2026): Tickets, Airports & Metro",
      "北京首访生存指南（2026）：门票、机场与地铁"
    ),
    bestTime: t2("Apr–May, Sep–Oct", "4–5 月、9–10 月"),
    days: t2("3–4 days", "3–4 天"),
    budget: t2("¥500–900 / day", "每天 ¥500–900"),
    difficulty: 2,
    tapCardOnMetro: true,
    airports: [
      {
        code: "PEK",
        name: t2("Beijing Capital International Airport", "北京首都国际机场"),
        distance: t2("About 28 km (35–50 min)", "约 28 公里（35–50 分钟）"),
        transfer: t2(
          "Capital Airport Express: ¥25, and the gates accept a foreign Visa/Mastercard tapped directly. 20 minutes to Sanyuanqiao / Dongzhimen, then change to the metro for Sanlitun or Wangfujing. Taxi to inside the 2nd Ring Road about ¥100–130.",
          "首都机场线：票价 ¥25，闸机支持直接拍境外 Visa/Mastercard 实体卡。20 分钟直达三元桥/东直门，再换乘地铁去三里屯或王府井。打车进二环约 ¥100–130。"
        ),
        trap: t2(
          "Help desk: the T3 and T2 international arrivals exits both have a “Beijing Service” counter for international travelers — SIM cards, cash withdrawal with foreign cards and the Beijing transport card (BEIJING PASS) in one place.",
          "求助柜台：T3 和 T2 国际到达出口均设有“北京服务（Beijing Service）”国际旅客柜台，一站式办理电话卡、外卡取现和北京一卡通（BEIJING PASS）。"
        ),
      },
      {
        code: "PKX",
        name: t2("Beijing Daxing International Airport", "北京大兴国际机场"),
        distance: t2("About 50 km (45–65 min)", "约 50 公里（45–65 分钟）"),
        transfer: t2(
          "① Daxing Airport Express metro: 19 minutes to Caoqiao (¥35, foreign cards can be tapped), then change to Line 19 / Line 10. ② Beijing–Xiong'an intercity high-speed train: from under the airport to Beijing West Station in only 28 minutes. ③ Taxi to Wangfujing / the Forbidden City area is far, about ¥160–220.",
          "① 大兴机场线地铁：19 分钟到草桥站（票价 ¥35，支持拍外卡），再换乘 19 号线/10 号线进城。② 京雄城际高铁：从机场地下直接坐高铁到北京西站仅 28 分钟。③ 打车去王府井/故宫周边较远，约 ¥160–220。"
        ),
        trap: t2(
          "The new “starfish” airport with brand-new facilities. If you land after 23:00 the metro has stopped — book a Trip.com meet-and-greet pickup in advance (about USD 30) instead of queuing for a taxi at night.",
          "海星造型的新机场，设施极新。如果 23:00 后落地，地铁已停运——请提前预订 Trip.com 举牌接机（约 30 美元），免去夜间排长队等出租车。"
        ),
      },
    ],
    neighborhoods: [
      {
        name: t2("Wangfujing / Dongcheng", "王府井 / 东城"),
        zh: "王府井",
        goodFor: t2(
          "First-timers: walk to the Forbidden City and Tiananmen, big international hotels, Metro Line 1.",
          "首次来访者：步行可达故宫和天安门，大型国际酒店多，地铁 1 号线。"
        ),
      },
      {
        name: t2("Qianmen / Dashilan", "前门 / 大栅栏"),
        zh: "前门",
        goodFor: t2(
          "Hutong atmosphere and courtyard hotels, south of Tiananmen Square, good value.",
          "胡同氛围和四合院酒店，位于天安门广场以南，性价比高。"
        ),
      },
      {
        name: t2("Sanlitun / Chaoyang", "三里屯 / 朝阳"),
        zh: "三里屯",
        goodFor: t2(
          "Nightlife, Western food and embassies; easy from Capital Airport via Dongzhimen / Sanyuanqiao.",
          "夜生活、西餐和使馆区；从首都机场经东直门/三元桥过来很方便。"
        ),
      },
    ],
    attractions: [
      {
        name: t2("Forbidden City (Palace Museum)", "故宫博物院"),
        zh: "故宫博物院",
        ticket: t2("¥60 (peak season) / ¥40 (off season)", "¥60（旺季）/ ¥40（淡季）"),
        booking: t2(
          "Opens 7 days ahead at 20:00 Beijing time. Closed every Monday (except public holidays). No tickets at the gate.",
          "提前 7 天北京时间晚上 20:00 准时开抢。每周一闭馆（法定节假日除外）。现场绝对无票。"
        ),
        time: t2("3–4 h", "3–4 小时"),
        tip: t2(
          "Book with your passport number on the official multilingual website. Sold out? Buy a licensed English half-day tour that includes the ticket. You must enter from the south through the Meridian Gate (午门); cars cannot drive to it — book the Tiananmen area first or walk round via Donghuamen.",
          "可在故宫官方多语种网站凭护照号实名抢票。抢不到？买包含故宫门票的正规英语半日团。必须从南门午门进入；不能开车直接到午门——须先预约天安门地区或从东华门绕行步行前往。"
        ),
      },
      {
        name: t2("Tiananmen Square & flag-raising", "天安门广场与升旗"),
        zh: "天安门广场",
        ticket: t2("Free (time-slot booking)", "免费（预约时段票）"),
        booking: t2(
          "Book 1–7 days ahead — you must book at least 1 day before. Open all year.",
          "可提前 1–7 天预约——必须至少提前 1 天预约。全年开放。"
        ),
        time: t2("1 h", "1 小时"),
        tip: t2(
          "Even if you only want to walk onto the square to see the Monument to the People's Heroes or photograph the Tiananmen Gate, you need a free time-slot booking — without it you cannot pass the security check.",
          "哪怕你只想走到广场上看一眼人民英雄纪念碑或拍天安门城楼正面，也必须提前预约免费时段票——否则连安检口都进不去。"
        ),
      },
      {
        name: t2("National Museum of China", "中国国家博物馆"),
        zh: "中国国家博物馆",
        ticket: t2("Free", "免费"),
        booking: t2("Opens 7 days ahead at 17:00. Closed every Monday.", "提前 7 天下午 17:00 放票。每周一闭馆。"),
        time: t2("2–3 h", "2–3 小时"),
        tip: t2(
          "Free but harder to get than the Forbidden City. There is an English booking page / email channel for international visitors — book the second tickets open.",
          "免费但比故宫还难抢。设有面向国际游客的英文预约网页/邮箱通道——务必准点抢票。"
        ),
      },
      {
        name: t2("Mutianyu Great Wall (or Badaling)", "慕田峪长城（或八达岭）"),
        zh: "慕田峪长城",
        ticket: t2("¥40 + cable car ¥100–140", "¥40 + 缆车 ¥100–140"),
        booking: t2("Tickets available 1–10 days ahead, usually not sold out. Open all year.", "提前 1–10 天随时有余票。全年开放。"),
        time: t2("Half day", "半天"),
        tip: t2(
          "Choose Mutianyu over Badaling: more foreign visitors, less commercial, take the cable car up and the toboggan slide down. Go early.",
          "推荐去慕田峪而非八达岭：外国游客比例高、商业化适度，可坐缆车上山再坐旱地雪橇滑道下来。尽早出发。"
        ),
      },
      {
        name: t2("Temple of Heaven", "天坛公园"),
        zh: "天坛公园",
        ticket: t2("¥34 combo", "联票 ¥34"),
        booking: t2("Real-name ticket with passport; buy online or at the gate on the day.", "凭护照实名购票；可当天网上或现场购买。"),
        time: t2("2 h", "2 小时"),
        tip: t2("Arrive before 8 AM to see locals doing tai chi.", "早上 8 点前到，可以看到当地人打太极。"),
      },
      {
        name: t2("Summer Palace", "颐和园"),
        zh: "颐和园",
        ticket: t2("¥60 combo", "联票 ¥60"),
        booking: t2("Real-name ticket with passport; buy online or at the gate on the day.", "凭护照实名购票；可当天网上或现场购买。"),
        time: t2("3 h", "3 小时"),
        tip: t2("Take a boat across Kunming Lake.", "坐船横渡昆明湖。"),
      },
      {
        name: t2("Hutongs (Gulou / Nanluoguxiang)", "胡同（鼓楼 / 南锣鼓巷）"),
        zh: "南锣鼓巷 · 鼓楼",
        ticket: t2("Free", "免费"),
        booking: t2("No booking needed.", "无需预约。"),
        time: t2("2 h", "2 小时"),
        tip: t2(
          "Ride a shared bike (scan with Alipay) through the side alleys. Street snacks like candied haws are often paid by personal QR code, which foreign cards cannot pay — carry small cash.",
          "用支付宝扫共享单车穿行小巷。糖葫芦等街头小吃常用个人收款码收款，外卡无法支付——请带零钱。"
        ),
      },
    ],
    food: [
      { name: t2("Peking Roast Duck", "北京烤鸭"), zh: "北京烤鸭", pinyin: "Běijīng kǎoyā", price: "¥150–300", note: t2("Wrapped in pancakes with scallion and sweet bean sauce. A big bill: bills over ¥200 paid with a foreign card in Alipay carry a 3% fee — use a zero-fee card or split the bill.", "用薄饼卷葱丝和甜面酱。账单金额大：用绑定外卡的支付宝付款超过 ¥200 会收 3% 手续费——请用零手续费卡或分开付款。") },
      { name: t2("Zhajiang Noodles", "老北京炸酱面"), zh: "老北京炸酱面", pinyin: "Lǎo Běijīng zhájiàngmiàn", price: "¥25–40", note: t2("Noodles with savory fermented soybean paste and fresh vegetables.", "拌有咸香黄豆酱和新鲜菜码的面条。") },
      { name: t2("Copper-Pot Lamb Hotpot", "铜锅涮肉"), zh: "铜锅涮肉", pinyin: "Tóngguō shuànròu", price: "¥100–150", note: t2("Clear broth, paper-thin lamb, sesame dipping sauce.", "清汤锅底、薄切羊肉、芝麻酱蘸料。") },
    ],
    gettingAround: [
      t2("Metro covers almost every sight. You can tap a foreign Visa/Mastercard at airport-line gates, or use the Beijing metro QR code in Alipay → Transport.", "地铁几乎覆盖所有景点。机场线闸机可以直接拍境外 Visa/Mastercard，也可以在支付宝 → 出行里使用北京地铁乘车码。"),
      t2("Didi (inside Alipay) works in English. Avoid taxis 7:30–9:30 AM and 5–7:30 PM.", "滴滴（支付宝内）有英文界面。早 7:30–9:30 和晚 5:00–7:30 尽量避免打车。"),
      t2("Carry your passport every day: it is checked at Tiananmen, the Forbidden City, all museums, hotels and train stations.", "每天随身带护照：天安门、故宫、所有博物馆、酒店和火车站都会查验。"),
      t2("Shared bikes cost about ¥1.5 per ride and are the best way to explore the hutongs.", "共享单车每次约 ¥1.5，是逛胡同的最佳方式。"),
      t2("Teenagers whose phones cannot link a card can use a physical Beijing transport card (T-Union), topped up at convenience stores.", "手机无法绑卡的青少年可以使用实体北京一卡通（交通联合卡），在便利店充值。"),
      t2("Foreign visitors can get a temporary Chinese driving license at the service points at Daxing and Capital airports.", "外国游客可在大兴和首都机场的服务点办理中国临时驾驶证。"),
    ],
    transit240: t2(
      "Beijing: the whole of Beijing Municipality. Entry/exit ports: Beijing Capital (PEK) and Beijing Daxing (PKX). You may combine it with any other allowed area during the 240 hours, e.g. take the train to Datong (Shanxi) or Xi'an.",
      "北京：北京市全域。适用出入境口岸：北京首都国际机场（PEK）和北京大兴国际机场（PKX）。240 小时内可以与其他任何允许区域自由组合，例如坐火车去大同（山西）或西安。"
    ),
    nearby: t2("Tianjin (30 min by train), Chengde (1 h), Datong (2 h), Xi'an (4.5 h)", "天津（火车 30 分钟）、承德（1 小时）、大同（2 小时）、西安（4.5 小时）"),
    faq: [
      { q: t2("When do Forbidden City tickets go on sale?", "故宫门票什么时候开售？"), a: t2("7 days before your visit at 20:00 Beijing time, on the official website with your passport number. It is closed on Mondays (except public holidays) and no tickets are sold at the gate.", "参观日前 7 天北京时间 20:00，在官方网站凭护照号购买。每周一闭馆（法定节假日除外），现场不售票。") },
      { q: t2("Do I need to book to walk onto Tiananmen Square?", "走上天安门广场需要预约吗？"), a: t2("Yes. Even just to see the square you need a free time-slot booking made at least 1 day (up to 7 days) ahead, otherwise you cannot pass security.", "需要。哪怕只是看一眼广场，也必须至少提前 1 天（最多 7 天）预约免费时段票，否则过不了安检。") },
      { q: t2("Which airport is better, PEK or PKX?", "首都机场（PEK）和大兴机场（PKX）哪个更好？"), a: t2("PEK is closer (about 28 km, ¥25 Airport Express to Dongzhimen in 20 min). PKX is about 50 km away but has a 19-minute express metro (¥35) and a 28-minute train to Beijing West. After 23:00 the metro stops at PKX, so book a pickup.", "PEK 更近（约 28 公里，机场线 ¥25，20 分钟到东直门）。PKX 约 50 公里，但有 19 分钟的机场快线（¥35）和 28 分钟到北京西站的高铁。23:00 后大兴地铁停运，请预订接机。") },
      { q: t2("Mutianyu or Badaling?", "去慕田峪还是八达岭？"), a: t2("Mutianyu: fewer crowds, less commercial, a cable car up and a toboggan down. Tickets are available 1–10 days ahead.", "慕田峪：人更少、商业化适度，可以坐缆车上山、坐滑道下山。提前 1–10 天都有票。") },
      { q: t2("Can I tap my foreign credit card on the Beijing metro?", "北京地铁能拍外国信用卡吗？"), a: t2("Yes on the Capital Airport Express and Daxing Airport Express gates. Elsewhere, the Alipay metro QR code is the easiest option.", "首都机场线和大兴机场线的闸机可以。其他线路使用支付宝地铁乘车码最方便。") },
    ],
  },

  /* ------------------------------------------------------------------ SHANGHAI */
  {
    id: "shanghai",
    name: t2("Shanghai", "上海"),
    zh: "上海",
    province: t2("Shanghai Municipality", "上海市"),
    image: "https://images.unsplash.com/photo-1548919973-5cef591cdbc9?auto=format&fit=crop&w=1400&q=80",
    summary: t2(
      "China's most international city: the Bund skyline, French Concession streets and great food. Two airports, tap-card metro and easy day trips to Suzhou and Hangzhou.",
      "中国最国际化的城市：外滩天际线、法租界街道和美食。两座机场、可拍卡的地铁，以及去苏州和杭州的轻松一日游。"
    ),
    seoTitle: t2(
      "Shanghai First-Timer Survival Guide (2026): PVG vs SHA, Metro & Museums",
      "上海首访生存指南（2026）：浦东与虹桥机场、地铁与博物馆"
    ),
    bestTime: t2("Mar–May, Oct–Nov", "3–5 月、10–11 月"),
    days: t2("3 days", "3 天"),
    budget: t2("¥600–1,000 / day", "每天 ¥600–1,000"),
    difficulty: 1,
    tapCardOnMetro: true,
    airports: [
      {
        code: "PVG",
        name: t2("Shanghai Pudong International Airport", "上海浦东国际机场"),
        distance: t2("About 45 km (45–60 min)", "约 45 公里（45–60 分钟）"),
        transfer: t2(
          "① Airport Link Line: only 40 minutes direct to the Hongqiao hub. ② Maglev + Metro Line 2: 300 km/h, 8 minutes to Longyang Road, then the metro to the Bund / People's Square (¥40 with a same-day air ticket, 20% off; the gates accept a foreign Visa/Mastercard tapped directly). ③ Didi/taxi to the Bund: about ¥160–200 by day, about ¥220 at night (+30%).",
          "① 市域机场联络线：仅 40 分钟直达上海虹桥枢纽。② 磁悬浮 + 地铁 2 号线：时速 300 公里，8 分钟到龙阳路，再换地铁去外滩/人民广场（凭当天机票八折仅 ¥40；闸机直接支持拍境外 Visa/Mastercard 卡）。③ 滴滴/出租车到外滩：白天约 ¥160–200，夜间加收 30% 约 ¥220。"
        ),
        trap: t2(
          "Help desk: the Foreigners' One-Stop Service Center faces the T1 and T2 international arrivals exits — staffed 24 hours, free help linking Alipay, China Unicom/China Mobile SIM cards, small change and transport cards. Connection trap: check whether your next domestic flight leaves from PVG (Pudong) or SHA (Hongqiao) — they are 60 km apart. The metro used to take 90 minutes; take the new Airport Link Line.",
          "求助柜台：外籍人员一站式综合服务中心就在 T1 和 T2 国际到达出口正对面——24 小时有人免费帮忙绑支付宝、办中国联通/移动电话卡、换零钱、领交通卡。转机大坑：看清下一程国内航班是从 PVG（浦东）还是 SHA（虹桥）出发——两机场相距 60 公里。以前坐地铁要 90 分钟，现在务必坐新建的市域机场线。"
        ),
      },
      {
        code: "SHA",
        name: t2("Shanghai Hongqiao International Airport", "上海虹桥国际机场"),
        distance: t2("Only 13 km (25 min)", "仅 13 公里（25 分钟）"),
        transfer: t2(
          "Metro Line 2 / Line 10 direct to Jing'an Temple, Xintiandi and East Nanjing Road; taxi to the center only ¥45–70. Mainly flights to Japan/Korea (Haneda/Gimpo) and Hong Kong, Macau and Taiwan.",
          "地铁 2 号线/10 号线直达静安寺、新天地、南京东路；打车进市中心仅 ¥45–70。主要飞日韩（羽田/金浦）及港澳台航线。"
        ),
        trap: t2(
          "The terminals are far apart: T1 (international and Spring Airlines) and T2 (major domestic airlines and Hongqiao railway station) are on opposite sides of the runway. Going to the wrong one by taxi costs a 20-minute detour — one stop on Metro Line 10 is fastest.",
          "航站楼相隔甚远：T1（国际及春秋航空）与 T2（国内主流航司及虹桥高铁站）之间隔着整条跑道。打车走错航站楼绕一圈要 20 分钟——坐地铁 10 号线一站最快。"
        ),
      },
    ],
    neighborhoods: [
      { name: t2("The Bund / People's Square", "外滩 / 人民广场"), zh: "外滩", goodFor: t2("First-timers: skyline views, East Nanjing Road, Metro Lines 1/2/10.", "首次来访者：天际线景观、南京东路，地铁 1/2/10 号线。") },
      { name: t2("Former French Concession / Jing'an", "原法租界 / 静安"), zh: "静安", goodFor: t2("Tree-lined streets, cafés, boutique hotels, Wukang Road and Anfu Road.", "梧桐街道、咖啡馆、精品酒店、武康路和安福路。") },
      { name: t2("Lujiazui (Pudong)", "陆家嘴（浦东）"), zh: "陆家嘴", goodFor: t2("High-rise hotels with Bund views, closer to PVG and Disneyland.", "可看外滩景观的高层酒店，离浦东机场和迪士尼更近。") },
    ],
    attractions: [
      {
        name: t2("Shanghai Museum East", "上海博物馆东馆"),
        zh: "上海博物馆东馆",
        ticket: t2("Free", "免费"),
        booking: t2(
          "Opens 7 days ahead at 12:00 (walk-in entry with a passport is now widely allowed, except special exhibitions). The Pudong East branch closes on Tuesdays; the People's Square branch closes on Mondays.",
          "提前 7 天中午 12:00 放票（近期已大幅放开免预约、现场凭护照入馆，特展除外）。浦东东馆周二闭馆；人民广场馆周一闭馆。"
        ),
        time: t2("2–3 h", "2–3 小时"),
        tip: t2("World-class bronze and ceramics collections. Very friendly to foreign passports — use the overseas visitors' lane to verify your passport.", "青铜器与陶瓷馆藏世界顶级。对外国护照非常友好——可走境外观众通道核验护照。"),
      },
      { name: t2("The Bund", "外滩"), zh: "外滩", ticket: t2("Free", "免费"), booking: t2("No booking needed.", "无需预约。"), time: t2("1–2 h", "1–2 小时"), tip: t2("Best after 6:30 PM when the skyline lights up (lights off around 10 PM).", "晚上 6:30 后天际线亮灯时最佳（约 10 点熄灯）。") },
      { name: t2("Yu Garden", "豫园"), zh: "豫园", ticket: t2("¥40", "¥40"), booking: t2("Buy at the gate or online on the day.", "当天现场或网上购票。"), time: t2("1.5 h", "1.5 小时"), tip: t2("Go at opening (9 AM) to avoid crowds.", "开门时（上午 9 点）去，避开人群。") },
      { name: t2("Former French Concession", "原法租界"), zh: "武康路 · 安福路", ticket: t2("Free", "免费"), booking: t2("No booking needed.", "无需预约。"), time: t2("Half day", "半天"), tip: t2("Walk or ride a shared bike along Wukang Road → Anfu Road for cafés and shops.", "步行或骑共享单车沿武康路 → 安福路逛咖啡馆和小店。") },
      { name: t2("Shanghai Tower Observatory", "上海中心大厦观光厅"), zh: "上海中心大厦", ticket: t2("¥180", "¥180"), booking: t2("Buy online or at the gate on the day.", "当天网上或现场购票。"), time: t2("1 h", "1 小时"), tip: t2("Go at sunset for day and night views.", "日落时去，日景夜景都能看到。") },
      { name: t2("Zhujiajiao Water Town", "朱家角古镇"), zh: "朱家角古镇", ticket: t2("Free (boat ¥80)", "免费（游船 ¥80）"), booking: t2("No booking needed.", "无需预约。"), time: t2("Half day", "半天"), tip: t2("Metro Line 17, about 1 h from downtown.", "地铁 17 号线，距市中心约 1 小时。") },
    ],
    food: [
      { name: t2("Soup Dumplings", "小笼包"), zh: "小笼包", pinyin: "Xiǎolóngbāo", price: "¥20–50", note: t2("Bite a small hole and sip the soup first. Served with ginger and black vinegar.", "先咬一个小口喝汤。配姜丝和香醋。") },
      { name: t2("Pan-fried Buns", "生煎包"), zh: "生煎包", pinyin: "Shēngjiānbāo", price: "¥15–25", note: t2("Crispy bottom, juicy pork filling — the soup is very hot.", "底部酥脆，猪肉馅多汁——汤汁很烫。") },
      { name: t2("Scallion Oil Noodles", "葱油拌面"), zh: "葱油拌面", pinyin: "Cōngyóu bànmiàn", price: "¥15–25", note: t2("A simple local classic.", "简单的本地经典。") },
    ],
    gettingAround: [
      t2("The metro is the fastest way around. You can tap a foreign Visa/Mastercard at the gates, or use the Shanghai Metro code in Alipay → Transport.", "地铁是最快的出行方式。闸机可以直接拍境外 Visa/Mastercard，也可以使用支付宝 → 出行里的上海地铁乘车码。"),
      t2("Suzhou (25 min) and Hangzhou (45 min) are easy day trips by high-speed train from Hongqiao.", "从虹桥坐高铁去苏州（25 分钟）和杭州（45 分钟）一日游很方便。"),
      t2("Taxis are plentiful and cheap; the starting fare is ¥16.", "出租车多且便宜，起步价 ¥16。"),
      t2("Sherpa's is an English-language food delivery app that accepts foreign cards in Shanghai.", "Sherpa's（食派士）是一款全英文外卖 App，在上海可用外卡付款。"),
      t2("Changing hotels? SF Intra-city or Shansong deliver your luggage between hotels in 2–4 hours (e.g. to a Disneyland hotel).", "要换酒店？顺丰同城或闪送可在 2–4 小时内把行李送到新酒店（例如送到迪士尼旁的酒店）。"),
      t2("You can get a temporary Chinese driving license at the vehicle office window next to the foreigner service station in Pudong T1/T2.", "可在浦东机场 T1/T2 境外人员服务站旁的车管窗口办理中国临时驾驶证。"),
    ],
    transit240: t2(
      "Shanghai: the whole of Shanghai Municipality. Entry/exit ports: Pudong (PVG), Hongqiao (SHA) and the Shanghai seaport (Wusongkou International Cruise Terminal / International Passenger Terminal). Neighboring Jiangsu (Suzhou, Nanjing) and Zhejiang (Hangzhou, Wuzhen) also allow the whole province.",
      "上海：上海市全域。适用出入境口岸：浦东（PVG）、虹桥（SHA）和上海海港口岸（吴淞口国际邮轮港/国客中心）。相邻的江苏（苏州、南京）和浙江（杭州、乌镇）也是全省可活动。"
    ),
    nearby: t2("Suzhou (25 min), Hangzhou (45 min), Nanjing (1 h)", "苏州（25 分钟）、杭州（45 分钟）、南京（1 小时）"),
    faq: [
      { q: t2("How do I get from Pudong airport to the city?", "怎么从浦东机场进城？"), a: t2("Maglev to Longyang Road (8 min, ¥40 with a same-day air ticket, tap your foreign card) then Metro Line 2; or a taxi for about ¥160–200 (about ¥220 at night).", "坐磁悬浮到龙阳路（8 分钟，凭当天机票 ¥40，可拍外卡），再换乘地铁 2 号线；或打车约 ¥160–200（夜间约 ¥220）。") },
      { q: t2("How do I get between PVG and SHA?", "浦东和虹桥机场之间怎么走？"), a: t2("Take the Airport Link Line: about 40 minutes. The airports are 60 km apart, so always check the three-letter code on your connecting ticket.", "坐市域机场联络线：约 40 分钟。两机场相距 60 公里，务必核对联程机票上的三字代码。") },
      { q: t2("Can I pay the Shanghai metro with my Visa card?", "上海地铁能用 Visa 卡付款吗？"), a: t2("Yes, you can tap a foreign Visa/Mastercard at the gates, including the Maglev. The Alipay metro code also works.", "可以，闸机（包括磁悬浮）支持直接拍境外 Visa/Mastercard。支付宝地铁乘车码也可以用。") },
      { q: t2("Which day is the Shanghai Museum closed?", "上海博物馆哪天闭馆？"), a: t2("The Pudong East branch is closed on Tuesdays and the People's Square branch on Mondays. Entry is free; most visitors can now walk in with a passport (special exhibitions excepted).", "浦东东馆周二闭馆，人民广场馆周一闭馆。免费入场；现在大多数观众可凭护照直接入馆（特展除外）。") },
    ],
  },

  /* ------------------------------------------------------------------ XI'AN */
  {
    id: "xian",
    name: t2("Xi'an", "西安"),
    zh: "西安",
    province: t2("Shaanxi", "陕西"),
    image: "https://images.unsplash.com/photo-1523946963389-207478f6cb2e?auto=format&fit=crop&w=1400&q=80",
    summary: t2(
      "Ancient capital and start of the Silk Road: the Terracotta Army, a complete city wall you can cycle, and amazing noodles. Book the history museum 5 days ahead.",
      "古都和丝绸之路起点：兵马俑、可以骑行的完整城墙和美味的面食。历史博物馆需提前 5 天预约。"
    ),
    seoTitle: t2(
      "Xi'an First-Timer Survival Guide (2026): Terracotta Army Tickets, Airport & Metro",
      "西安首访生存指南（2026）：兵马俑门票、机场与地铁"
    ),
    bestTime: t2("Mar–May, Sep–Nov", "3–5 月、9–11 月"),
    days: t2("2–3 days", "2–3 天"),
    budget: t2("¥400–700 / day", "每天 ¥400–700"),
    difficulty: 2,
    tapCardOnMetro: false,
    airports: [
      {
        code: "XIY",
        name: t2("Xi'an Xianyang International Airport", "西安咸阳国际机场"),
        distance: t2("About 38 km (50 min)", "约 38 公里（50 分钟）"),
        transfer: t2(
          "Metro Line 14, then change to Line 2 / Line 4 for the Bell Tower, Big Wild Goose Pagoda and Datang Everbright City. Taxi to inside the city wall about ¥100–130.",
          "地铁 14 号线换乘 2 号线/4 号线，直达钟楼、大雁塔、大唐不夜城。打车进城墙内约 ¥100–130。"
        ),
        trap: t2(
          "The new T5 terminal greatly improves international arrivals (it even has a real museum of artifacts inside). If you stay inside the city wall or near the South Gate, expect traffic jams at rush hour.",
          "T5 航站楼启用后国际航班体验大幅升级（航站楼里甚至有一座真正的文物博物馆）。住西安城墙内或南门附近需留意早晚高峰堵车。"
        ),
      },
    ],
    neighborhoods: [
      { name: t2("Bell Tower / inside the City Wall", "钟楼 / 城墙内"), zh: "钟楼", goodFor: t2("First-timers: walk to the Muslim Quarter and City Wall, Metro Line 2.", "首次来访者：步行可达回民街和城墙，地铁 2 号线。") },
      { name: t2("South Gate (Yongningmen)", "南门（永宁门）"), zh: "南门", goodFor: t2("Bike rental on the wall, Shuyuanmen calligraphy street, quieter evenings.", "城墙上租自行车、书院门书法街，夜晚更安静。") },
      { name: t2("Big Wild Goose Pagoda / Qujiang", "大雁塔 / 曲江"), zh: "大雁塔", goodFor: t2("Newer hotels, Datang Everbright City night walk, Shaanxi History Museum nearby.", "较新的酒店、大唐不夜城夜游，靠近陕西历史博物馆。") },
    ],
    attractions: [
      {
        name: t2("Terracotta Army (Emperor Qinshihuang's Mausoleum Site Museum)", "秦始皇兵马俑博物馆"),
        zh: "秦始皇兵马俑博物馆",
        ticket: t2("¥120 (includes the Lishan Garden shuttle)", "¥120（已含丽山园摆渡车）"),
        booking: t2("Book 1–7 days ahead (in peak season at least 3 days ahead). Open all year.", "提前 1–7 天预订（旺季务必提前 3 天以上）。全年开放。"),
        time: t2("3–4 h", "3–4 小时"),
        tip: t2(
          "Bus 306 from Xi'an Railway Station. Ignore unofficial guides on the Lintong roadside who take you to fake “replica Terracotta Warrior” wax museums — go only to the official museum main gate. Hire an official guide at the entrance (~¥150).",
          "从西安火车站坐 306 路公交。别听临潼路边野导游忽悠去假的“人造兵马俑蜡像馆”——认准官方博物院正门。可在入口请官方讲解员（约 ¥150）。"
        ),
      },
      {
        name: t2("Shaanxi History Museum", "陕西历史博物馆"),
        zh: "陕西历史博物馆",
        ticket: t2("Free", "免费"),
        booking: t2("Opens 5 days ahead at 17:00. Main museum closed Mondays; the Qin & Han branch closed Tuesdays.", "提前 5 天 17:00 放票。本馆每周一闭馆；秦汉馆每周二闭馆。"),
        time: t2("2–3 h", "2–3 小时"),
        tip: t2(
          "The main museum is the hardest museum ticket in China. If you miss it, take a taxi to the new Shaanxi History Museum Qin & Han branch — huge and much friendlier to foreign passports.",
          "本馆是中国最难抢的博物馆。抢不到本馆免费票的话，直接打车去新建的陕历博秦汉馆——空间巨大，对外国护照友好得多。"
        ),
      },
      { name: t2("City Wall bike ride", "城墙骑行"), zh: "西安城墙", ticket: t2("¥54 + bike ¥45", "¥54 + 自行车 ¥45"), booking: t2("Buy at the gate or online on the day.", "当天现场或网上购票。"), time: t2("2 h", "2 小时"), tip: t2("Start around 4:30 PM to ride into the sunset. 13.7 km loop.", "下午 4:30 左右出发，骑进日落。一圈 13.7 公里。") },
      { name: t2("Muslim Quarter", "回民街"), zh: "回民街", ticket: t2("Free", "免费"), booking: t2("No booking needed.", "无需预约。"), time: t2("2 h", "2 小时"), tip: t2("Sajinqiao (洒金桥) nearby is more local and cheaper.", "附近的洒金桥更地道、更便宜。") },
      { name: t2("Big Wild Goose Pagoda", "大雁塔"), zh: "大雁塔", ticket: t2("¥40 (climb)", "¥40（登塔）"), booking: t2("Buy at the gate on the day.", "当天现场购票。"), time: t2("1.5 h", "1.5 小时"), tip: t2("Fountain show in the north square in the evening, then walk Datang Everbright City.", "晚上北广场有音乐喷泉，之后可逛大唐不夜城。") },
    ],
    food: [
      { name: t2("Biangbiang / Chili-oil Noodles", "油泼面"), zh: "油泼面", pinyin: "Yóupō miàn", price: "¥15–25", note: t2("Wide hand-pulled noodles with sizzling chili oil and garlic.", "宽手擀面浇上滚烫的辣椒油和蒜。") },
      { name: t2("Roujiamo (Chinese burger)", "肉夹馍"), zh: "肉夹馍", pinyin: "Ròujiāmó", price: "¥10–20", note: t2("Flatbread filled with braised pork or beef.", "夹着卤猪肉或牛肉的饼。") },
      { name: t2("Liangpi cold noodles", "凉皮"), zh: "凉皮", pinyin: "Liángpí", price: "¥10–15", note: t2("Refreshing, a bit spicy.", "清爽，微辣。") },
    ],
    gettingAround: [
      t2("Metro Line 2 crosses the old city north–south. Pay with the Alipay metro QR code.", "地铁 2 号线南北穿过老城。用支付宝地铁乘车码付款。"),
      t2("High-speed trains leave from Xi'an North Station (not Xi'an Station) — check your ticket.", "高铁从西安北站（不是西安站）出发——请核对车票。"),
      t2("Didi is cheap; most rides inside the wall cost ¥10–20.", "滴滴很便宜；城墙内大多数行程 ¥10–20。"),
      t2("In July–August Xi'an often reaches 37–41°C — plan outdoor sights for early morning.", "7–8 月西安气温常达 37–41°C——户外景点请安排在清晨。"),
    ],
    transit240: t2(
      "Shaanxi: the whole province (including the Terracotta Army, Mount Hua and Yan'an). Entry/exit port: Xi'an Xianyang (XIY).",
      "陕西：全省（含兵马俑、华山、延安）。适用出入境口岸：西安咸阳国际机场（XIY）。"
    ),
    nearby: t2("Mount Hua (30 min by train), Chengdu (3.5 h), Beijing (4.5 h)", "华山（火车 30 分钟）、成都（3.5 小时）、北京（4.5 小时）"),
    faq: [
      { q: t2("How far ahead should I book the Terracotta Army?", "兵马俑需要提前多久订票？"), a: t2("Tickets can be booked 1–7 days ahead; in peak season book at least 3 days ahead. The ¥120 ticket includes the Lishan Garden shuttle.", "可提前 1–7 天预订；旺季至少提前 3 天。¥120 门票已包含丽山园摆渡车。") },
      { q: t2("I couldn't get Shaanxi History Museum tickets. What now?", "抢不到陕西历史博物馆的票怎么办？"), a: t2("Tickets open 5 days ahead at 17:00 and go fast. Go to the new Qin & Han branch instead (closed Tuesdays) — it is large and easier for foreign passports.", "门票提前 5 天 17:00 放票，很快抢光。改去新建的秦汉馆（周二闭馆）——空间大，外国护照更容易入馆。") },
      { q: t2("How do I avoid the fake Terracotta museums?", "怎么避开假兵马俑馆？"), a: t2("Ignore roadside guides in Lintong and go only to the official museum main gate.", "别理会临潼路边的野导游，只认准官方博物院正门。") },
      { q: t2("Can I visit Mount Hua on 240-hour transit?", "240 小时过境免签可以去华山吗？"), a: t2("Yes. The whole of Shaanxi province is allowed, including Mount Hua and Yan'an.", "可以。陕西全省均可活动，包括华山和延安。") },
    ],
  },

  /* ------------------------------------------------------------------ CHENGDU */
  {
    id: "chengdu",
    name: t2("Chengdu", "成都"),
    zh: "成都",
    province: t2("Sichuan", "四川"),
    image: "https://images.unsplash.com/photo-1729862564072-a7b749321b90?auto=format&fit=crop&w=1400&q=80",
    summary: t2(
      "Giant pandas, teahouses and spicy Sichuan food. Watch the two-airport trap (TFU vs CTU) and the 240-hour rule: only 11 Sichuan cities — no Jiuzhaigou.",
      "大熊猫、茶馆和麻辣川菜。注意双机场陷阱（天府 TFU 与双流 CTU）和 240 小时规则：四川仅限 11 个市——不能去九寨沟。"
    ),
    seoTitle: t2(
      "Chengdu First-Timer Survival Guide (2026): TFU vs CTU Airport, Pandas & 240h Rules",
      "成都首访生存指南（2026）：天府与双流机场、大熊猫与 240 小时规则"
    ),
    bestTime: t2("Mar–Jun, Sep–Nov", "3–6 月、9–11 月"),
    days: t2("3 days", "3 天"),
    budget: t2("¥400–700 / day", "每天 ¥400–700"),
    difficulty: 2,
    tapCardOnMetro: false,
    airports: [
      {
        code: "TFU",
        name: t2("Chengdu Tianfu International Airport", "成都天府国际机场"),
        distance: t2("Far: about 60 km (50–70 min)", "很远：约 60 公里（50–70 分钟）"),
        transfer: t2(
          "① Metro Line 18 Express: check the platform screen and take the “Express” (直快) train, which skips stops — 35–40 minutes to the South Railway Station, then Line 1 to Chunxi Road. ② High-speed train from under the terminal: 26 minutes to Chengdu East Station. ③ Taxi to Chunxi Road about ¥150–200 (including highway tolls).",
          "① 地铁 18 号线直快列车：看准站台屏幕选“直快车”，中间不站站停——35–40 分钟直达火车南站，换 1 号线去春熙路。② 天府机场站高铁：航站楼地下直接坐高铁 26 分钟到成都东站。③ 打车去春熙路约 ¥150–200（含高速过路费）。"
        ),
        trap: t2(
          "The biggest Chengdu trap: all international and Hong Kong/Macau/Taiwan flights land at the distant Tianfu Airport (TFU), while the old Shuangliu Airport (CTU) next to the city only serves domestic routes. The two airports are almost 70 km apart — check the three-letter code when connecting.",
          "成都双机场头号大坑：所有国际/港澳台航班全部降落在很远的天府机场（TFU），而市区边上的老双流机场（CTU）只飞国内航线。两机场相距近 70 公里——转机千万看清三字代码。"
        ),
      },
      {
        code: "CTU",
        name: t2("Chengdu Shuangliu International Airport", "成都双流国际机场"),
        distance: t2("About 25 min from downtown", "距市中心约 25 分钟"),
        transfer: t2("Metro Line 10 (about 30 min) into the city.", "地铁 10 号线（约 30 分钟）进城。"),
        trap: t2("Domestic flights only. If you arrive from abroad you land at TFU, not here — allow about 70 km and plenty of time to change airports.", "只飞国内航线。从国外入境会降落在天府机场而不是这里——换机场请预留约 70 公里的路程和充足时间。"),
      },
    ],
    neighborhoods: [
      { name: t2("Chunxi Road / Taikoo Li", "春熙路 / 太古里"), zh: "春熙路", goodFor: t2("First-timers: shopping, food streets, Metro Lines 2/3, instant tax refund in Taikoo Li.", "首次来访者：购物、美食街，地铁 2/3 号线，太古里可即买即退。") },
      { name: t2("Kuanzhai Alley / People's Park", "宽窄巷子 / 人民公园"), zh: "宽窄巷子", goodFor: t2("Teahouses and old-style lanes, walkable, quieter at night.", "茶馆和老式街巷，适合步行，夜晚更安静。") },
      { name: t2("Wenshu Monastery", "文殊院"), zh: "文殊院", goodFor: t2("Local atmosphere, vegetarian food, closer to the Panda Base.", "本地氛围、素食，离熊猫基地更近。") },
    ],
    attractions: [
      {
        name: t2("Chengdu Research Base of Giant Panda Breeding", "成都大熊猫繁育研究基地"),
        zh: "成都大熊猫繁育研究基地",
        ticket: t2("¥55", "¥55"),
        booking: t2("Book up to 7 days ahead (plenty of tickets, but morning sessions get tight in peak season). Open all year.", "可提前 7 天预订（余票充足，但旺季早场紧俏）。全年开放。"),
        time: t2("3 h", "3 小时"),
        tip: t2(
          "Buy the morning session (07:30–12:00) and enter before 08:00 — head straight to the Moon / Star nursery houses. After 10:30, once it is above 26°C, the pandas go indoors to the air conditioning and sleep with their backs to visitors.",
          "必须买上午场（07:30–12:00），并在 08:00 前进园——直奔月亮产房/星星产房。上午 10:30 以后气温超过 26°C，大熊猫会全部回室内吹空调，背对游客睡觉。"
        ),
      },
      { name: t2("People's Park Heming Teahouse", "人民公园鹤鸣茶社"), zh: "人民公园鹤鸣茶社", ticket: t2("Tea ¥20–40", "茶 ¥20–40"), booking: t2("No booking needed.", "无需预约。"), time: t2("1–2 h", "1–2 小时"), tip: t2("Try ear cleaning — a local tradition.", "试试掏耳朵——当地传统。") },
      { name: t2("Kuanzhai Alley", "宽窄巷子"), zh: "宽窄巷子", ticket: t2("Free", "免费"), booking: t2("No booking needed.", "无需预约。"), time: t2("1.5 h", "1.5 小时"), tip: t2("Touristy but pretty; visit in the evening.", "游客多但很漂亮；傍晚去。") },
      { name: t2("Leshan Giant Buddha", "乐山大佛"), zh: "乐山大佛", ticket: t2("¥80", "¥80"), booking: t2("Book online a day or more ahead in peak season.", "旺季提前一天或以上网上预订。"), time: t2("Full day", "一整天"), tip: t2("About 1 h by train. Go early to avoid long queues on the stairs. Leshan is inside the 240-hour area.", "坐火车约 1 小时。早去以避开台阶上的长队。乐山在 240 小时允许区域内。") },
    ],
    food: [
      { name: t2("Split hotpot (mild)", "鸳鸯火锅（微辣）"), zh: "鸳鸯火锅（微辣）", pinyin: "Yuānyāng huǒguō (wēi là)", price: "¥100–150", note: t2("Order the split pot: half spicy, half mild.", "点鸳鸯锅：一半辣，一半不辣。") },
      { name: t2("Mapo Tofu", "麻婆豆腐"), zh: "麻婆豆腐", pinyin: "Mápó dòufu", price: "¥20–40", note: t2("Spicy and numbing.", "麻辣。") },
      { name: t2("Dan Dan Noodles", "担担面"), zh: "担担面", pinyin: "Dàndàn miàn", price: "¥12–20", note: t2("Small bowl, sesame and chili.", "小碗，芝麻和辣椒。") },
    ],
    gettingAround: [
      t2("Metro reaches the Panda Base area (Line 3, Panda Avenue station + short taxi). Pay with the Alipay metro QR code.", "地铁可到熊猫基地附近（3 号线熊猫大道站 + 短途打车）。用支付宝地铁乘车码付款。"),
      t2("Chongqing is only about 1 h by bullet train — a great add-on.", "坐高铁去重庆只要约 1 小时——非常适合顺路加游。"),
      t2("Say “bú là” (not spicy) or “wēi là” (mild) when ordering.", "点菜时说“不辣”或“微辣”。"),
      t2("Instant tax refund is available in Taikoo Li malls.", "太古里商场可办理即买即退。"),
    ],
    transit240: t2(
      "Sichuan: only 11 cities — Chengdu, Leshan (Giant Buddha / Mount Emei), Ya'an, Meishan, Deyang (Sanxingdui), Zigong, Luzhou, Suining, Neijiang, Yibin and Ziyang. Forbidden: Jiuzhaigou / Huanglong (Aba Prefecture), Daocheng Yading / Kangding (Garzê Prefecture), Xichang (Liangshan Prefecture) and Mianyang. Entry/exit ports: Tianfu (TFU) and Shuangliu (CTU).",
      "四川：仅限 11 个市——成都、乐山（乐山大佛/峨眉山）、雅安、眉山、德阳（三星堆）、自贡、泸州、遂宁、内江、宜宾、资阳。严禁前往：九寨沟/黄龙（属阿坝州）、稻城亚丁/康定（属甘孜州）、西昌（属凉山州）和绵阳。适用出入境口岸：天府（TFU）和双流（CTU）。"
    ),
    nearby: t2("Chongqing (1 h), Leshan (1 h), Jiuzhaigou (flight — not allowed on 240-hour transit)", "重庆（1 小时）、乐山（1 小时）、九寨沟（需坐飞机——240 小时过境免签不可前往）"),
    faq: [
      { q: t2("Will my international flight land at TFU or CTU?", "我的国际航班降落在天府还是双流？"), a: t2("All international and Hong Kong/Macau/Taiwan flights use Tianfu (TFU), about 60 km from downtown. Shuangliu (CTU) is domestic only, and the two are almost 70 km apart.", "所有国际和港澳台航班都使用天府机场（TFU），距市中心约 60 公里。双流机场（CTU）只飞国内，两地相距近 70 公里。") },
      { q: t2("What is the best time to see pandas?", "什么时候看大熊猫最好？"), a: t2("Buy the morning session (07:30–12:00) and enter before 08:00. After 10:30, when it gets above 26°C, the pandas go indoors and sleep.", "买上午场（07:30–12:00），08:00 前入园。10:30 以后气温超过 26°C，大熊猫会回室内睡觉。") },
      { q: t2("Can I visit Jiuzhaigou on 240-hour visa-free transit?", "240 小时过境免签可以去九寨沟吗？"), a: t2("No. Jiuzhaigou is in Aba Prefecture, outside the 11 allowed Sichuan cities. You need a regular tourist (L) visa — or swap it for Zhangjiajie, since all of Hunan is allowed.", "不可以。九寨沟属阿坝州，不在四川允许的 11 个市之内。你需要普通旅游（L）签证——或者换成张家界，因为湖南全省都可以去。") },
      { q: t2("What is the fastest way from TFU to the city?", "从天府机场进城最快的方式是什么？"), a: t2("Metro Line 18 Express train (35–40 min to the South Railway Station) or the high-speed train from the airport to Chengdu East (26 min).", "地铁 18 号线直快列车（35–40 分钟到火车南站），或从机场坐高铁到成都东站（26 分钟）。") },
    ],
  },

  /* ------------------------------------------------------------------ CHONGQING */
  {
    id: "chongqing",
    name: t2("Chongqing", "重庆"),
    zh: "重庆",
    province: t2("Chongqing Municipality", "重庆市"),
    image: "https://images.unsplash.com/photo-1646715658442-4026aabeaeac?auto=format&fit=crop&w=1400&q=80",
    summary: t2(
      "The “8D” mountain city: a monorail through a building, neon cliffside Hongyadong, river cableway and fiery hotpot. Cheap airport taxi; the whole city is allowed on 240h transit.",
      "“8D”山城：穿楼而过的轻轨、霓虹悬崖上的洪崖洞、长江索道和火辣的火锅。机场打车便宜；240 小时过境免签全市可去。"
    ),
    seoTitle: t2(
      "Chongqing First-Timer Survival Guide (2026): Airport, Hotpot & Getting Around the Mountain City",
      "重庆首访生存指南（2026）：机场、火锅与山城出行"
    ),
    bestTime: t2("Mar–May, Oct–Nov", "3–5 月、10–11 月"),
    days: t2("2–3 days", "2–3 天"),
    budget: t2("¥400–700 / day", "每天 ¥400–700"),
    difficulty: 2,
    tapCardOnMetro: false,
    airports: [
      {
        code: "CKG",
        name: t2("Chongqing Jiangbei International Airport", "重庆江北国际机场"),
        distance: t2("About 23 km (35–45 min)", "约 23 公里（35–45 分钟）"),
        transfer: t2(
          "Rail Line 10 (express train), then change to Line 6 / Line 1 for Jiefangbei and Hongyadong. A taxi to the Yuzhong peninsula is only ¥55–80 — very friendly.",
          "轨道交通 10 号线（快速车）转 6 号线/1 号线进解放碑、洪崖洞。打车进渝中半岛仅 ¥55–80，非常友好。"
        ),
        trap: t2(
          "T2 and T3A/T3B are not connected. When you set your Didi pickup point, choose the correct terminal (T3 or T2).",
          "T2 与 T3A/T3B 航站楼之间不相连。打滴滴定位上车点时必须选准自己在 T3 还是 T2。"
        ),
      },
    ],
    neighborhoods: [
      { name: t2("Jiefangbei", "解放碑"), zh: "解放碑", goodFor: t2("First-timers: walk to Hongyadong and the Yangtze cableway, lots of hotpot.", "首次来访者：步行可达洪崖洞和长江索道，火锅店众多。") },
      { name: t2("Chaotianmen / Raffles City", "朝天门 / 来福士"), zh: "朝天门", goodFor: t2("River-view hotels at the meeting of the Yangtze and Jialing rivers.", "位于长江和嘉陵江交汇处的江景酒店。") },
      { name: t2("Guanyinqiao (Jiangbei)", "观音桥（江北）"), zh: "观音桥", goodFor: t2("Shopping district, newer hotels, closer to the airport.", "商圈、较新的酒店，离机场更近。") },
    ],
    attractions: [
      { name: t2("Hongyadong", "洪崖洞"), zh: "洪崖洞", ticket: t2("Free", "免费"), booking: t2("No booking needed.", "无需预约。"), time: t2("1–2 h", "1–2 小时"), tip: t2("Stilt-house complex on the cliff, lit up after dark. View it from the Qiansimen Bridge.", "建在悬崖上的吊脚楼群，天黑后亮灯。从千厮门大桥上看最好。") },
      { name: t2("Liziba monorail station", "李子坝轻轨站"), zh: "李子坝轻轨站", ticket: t2("Free viewing deck (metro fare if you ride)", "观景台免费（乘车付地铁票）"), booking: t2("No booking needed.", "无需预约。"), time: t2("30 min", "30 分钟"), tip: t2("Line 2 trains pass straight through a residential building. Watch from the viewing platform below.", "2 号线列车直接穿过一栋居民楼。在下方观景台观看。") },
      { name: t2("Yangtze River Cableway", "长江索道"), zh: "长江索道", ticket: t2("About ¥20 one way / ¥30 return", "单程约 ¥20 / 往返约 ¥30"), booking: t2("Buy at the station; queues can exceed 1 h on holidays.", "在站点购票；节假日排队可能超过 1 小时。"), time: t2("1 h", "1 小时"), tip: t2("Go early morning or late evening to cut the queue.", "清晨或晚上去可以少排队。") },
      { name: t2("Raffles City skybridge & Chaotianmen", "来福士空中连廊与朝天门"), zh: "来福士", ticket: t2("Observation deck charged separately", "观景台另行收费"), booking: t2("Buy on the day.", "当天购票。"), time: t2("1–2 h", "1–2 小时"), tip: t2("Where the Yangtze and Jialing rivers meet.", "长江与嘉陵江在此交汇。") },
      { name: t2("Eling Park & Testbed 2 art district", "鹅岭公园与鹅岭二厂"), zh: "鹅岭二厂", ticket: t2("Free", "免费"), booking: t2("No booking needed.", "无需预约。"), time: t2("2 h", "2 小时"), tip: t2("Old factory turned creative park with hillside coffee shops.", "旧厂房改造的文创园区，有山坡咖啡馆。") },
    ],
    food: [
      { name: t2("Chongqing hotpot (mild)", "重庆火锅（微辣）"), zh: "重庆火锅（微辣）", pinyin: "Chóngqìng huǒguō (wēi là)", price: "¥80–150", note: t2("Beef-tallow broth, very spicy. Ask for a split pot or “wēi là”.", "牛油锅底，非常辣。可以要鸳鸯锅或“微辣”。") },
      { name: t2("Chongqing small noodles", "重庆小面"), zh: "重庆小面", pinyin: "Chóngqìng xiǎomiàn", price: "¥8–15", note: t2("The local breakfast: chili oil and Sichuan pepper.", "当地早餐：红油和花椒。") },
      { name: t2("Grilled fish", "烤鱼"), zh: "烤鱼", pinyin: "Kǎoyú", price: "¥100–160", note: t2("Whole fish grilled then stewed in spicy sauce.", "整条鱼先烤后在麻辣汤汁中炖煮。") },
    ],
    gettingAround: [
      t2("Maps are tricky: buildings have entrances on several “ground” floors. Use the metro (Alipay QR code) and Didi rather than walking long distances.", "地图很难看懂：一栋楼会有好几层“地面”入口。尽量坐地铁（支付宝乘车码）和滴滴，不要长距离步行。"),
      t2("Chengdu is about 1 h 15 min away by high-speed train.", "坐高铁去成都约 1 小时 15 分钟。"),
      t2("Summer (Jul–Aug) is often 37–41°C — go in spring or autumn.", "夏季（7–8 月）常达 37–41°C——建议春秋季去。"),
      t2("Instant tax refund is available in major malls.", "主要商场可办理即买即退。"),
    ],
    transit240: t2(
      "Chongqing: the whole of Chongqing Municipality. Entry/exit port: Chongqing Jiangbei (CKG). You can combine it with Chengdu (only 11 Sichuan cities allowed).",
      "重庆：重庆市全域。适用出入境口岸：重庆江北国际机场（CKG）。可以与成都组合游（四川只允许 11 个市）。"
    ),
    nearby: t2("Chengdu (1 h 15 min), Wulong Karst (2.5 h by road), Dazu Rock Carvings (1.5 h)", "成都（1 小时 15 分钟）、武隆喀斯特（驾车 2.5 小时）、大足石刻（1.5 小时）"),
    faq: [
      { q: t2("How much is a taxi from CKG to downtown?", "从江北机场打车到市区多少钱？"), a: t2("About ¥55–80 to the Yuzhong peninsula (Jiefangbei / Hongyadong), 35–45 minutes.", "到渝中半岛（解放碑/洪崖洞）约 ¥55–80，35–45 分钟。") },
      { q: t2("Is Chongqing hotpot too spicy?", "重庆火锅会不会太辣？"), a: t2("It can be. Order a split pot (鸳鸯锅) or ask for “wēi là” (mild).", "有可能。点鸳鸯锅或要求“微辣”。") },
      { q: t2("Can I go to Chongqing on 240-hour transit?", "240 小时过境免签可以去重庆吗？"), a: t2("Yes, the whole municipality is allowed, and you can enter or leave via CKG.", "可以，重庆市全域均可活动，可经江北机场出入境。") },
      { q: t2("What is the airport trap at CKG?", "江北机场有什么坑？"), a: t2("T2 and T3 are not connected — choose the right terminal when booking Didi.", "T2 与 T3 不相连——叫滴滴时要选对航站楼。") },
    ],
  },

  /* ------------------------------------------------------------------ GUILIN */
  {
    id: "guilin",
    name: t2("Guilin & Yangshuo", "桂林 · 阳朔"),
    zh: "桂林 · 阳朔",
    province: t2("Guangxi", "广西"),
    image: "https://images.unsplash.com/photo-1537531383496-f4749b8032cf?auto=format&fit=crop&w=1400&q=80",
    summary: t2(
      "China's most famous landscapes: karst peaks, the Li River cruise, bamboo rafts and rice terraces. Carry cash — raft operators often only take personal QR codes.",
      "中国最著名的山水：喀斯特峰林、漓江游船、竹筏和梯田。请带现金——竹筏经营者往往只收个人收款码。"
    ),
    seoTitle: t2(
      "Guilin & Yangshuo First-Timer Guide (2026): Li River, Bamboo Rafts & Airport Transfer",
      "桂林阳朔首访指南（2026）：漓江、竹筏与机场交通"
    ),
    bestTime: t2("Apr–Oct", "4–10 月"),
    days: t2("3–4 days", "3–4 天"),
    budget: t2("¥350–600 / day", "每天 ¥350–600"),
    difficulty: 2,
    tapCardOnMetro: false,
    airports: [
      {
        code: "KWL",
        name: t2("Guilin Liangjiang International Airport", "桂林两江国际机场"),
        distance: t2("About 28 km", "约 28 公里"),
        transfer: t2("Shuttle bus to Guilin city (40 min, ¥20). Bus to Yangshuo about 90 minutes.", "机场大巴到桂林市区（40 分钟，¥20）。去阳朔的大巴约 90 分钟。"),
        trap: t2(
          "Many direct flights from Korea and Southeast Asia. For travelers from Europe or America, connecting via Seoul or Hong Kong straight to Guilin often saves time compared with a domestic connection.",
          "韩国、东南亚有大量直飞桂林的航班。欧美游客从首尔或香港转机直飞桂林，往往比国内中转更省时间。"
        ),
      },
    ],
    neighborhoods: [
      { name: t2("Yangshuo West Street area", "阳朔西街一带"), zh: "阳朔西街", goodFor: t2("Bars, cafés, easy transport; noisy at night.", "酒吧、咖啡馆，交通方便；夜间较吵。") },
      { name: t2("Yulong River countryside", "遇龙河乡村"), zh: "遇龙河", goodFor: t2("Quiet riverside guesthouses among karst peaks, best for cycling and rafts.", "峰林间安静的河边民宿，最适合骑行和竹筏。") },
      { name: t2("Guilin city center (Two Rivers & Four Lakes)", "桂林市中心（两江四湖）"), zh: "两江四湖", goodFor: t2("Close to the Li River cruise pier transfer and the train stations.", "靠近漓江游船码头接驳和火车站。") },
    ],
    attractions: [
      { name: t2("Li River cruise", "漓江游船"), zh: "漓江游船", ticket: t2("¥215–450", "¥215–450"), booking: t2("Book at least a day ahead on Trip.com.", "至少提前一天在 Trip.com 预订。"), time: t2("4–5 h", "4–5 小时"), tip: t2("Guilin → Yangshuo, downstream.", "桂林 → 阳朔，顺流而下。") },
      { name: t2("Yulong River bamboo raft", "遇龙河竹筏"), zh: "遇龙河竹筏", ticket: t2("¥200 / raft", "¥200 / 筏"), booking: t2("Book the day before or at the pier.", "前一天预订或在码头购买。"), time: t2("1.5 h", "1.5 小时"), tip: t2("Quieter than the Li River; go in the morning. Raft operators often show a personal WeChat QR code, which foreign-card Alipay/WeChat cannot pay — carry ¥300–500 cash.", "比漓江安静；上午去。竹筏经营者常出示个人微信收款码，绑定外卡的支付宝/微信无法支付——请带 ¥300–500 现金。") },
      { name: t2("Longji Rice Terraces", "龙脊梯田"), zh: "龙脊梯田", ticket: t2("¥80", "¥80"), booking: t2("Buy at the gate.", "现场购票。"), time: t2("Full day", "一整天"), tip: t2("Best in May–June (water-filled) and Sep–Oct (golden).", "5–6 月（灌水期）和 9–10 月（金黄期）最佳。") },
      { name: t2("Xianggong Hill sunrise", "相公山日出"), zh: "相公山", ticket: t2("¥40", "¥40"), booking: t2("Buy at the gate.", "现场购票。"), time: t2("2 h", "2 小时"), tip: t2("The classic Li River viewpoint at sunrise.", "经典的漓江日出观景点。") },
      { name: t2("Ten-Mile Gallery cycling", "十里画廊骑行"), zh: "十里画廊", ticket: t2("Free (bike rental extra)", "免费（另付租车费）"), booking: t2("No booking needed.", "无需预约。"), time: t2("Half day", "半天"), tip: t2("Flat road through karst scenery — rent a shared bike or e-bike.", "穿行峰林景观的平坦道路——可租共享单车或电动车。") },
    ],
    food: [
      { name: t2("Guilin rice noodles", "桂林米粉"), zh: "桂林米粉", pinyin: "Guìlín mǐfěn", price: "¥8–15", note: t2("The local breakfast.", "当地早餐。") },
      { name: t2("Beer fish", "啤酒鱼"), zh: "啤酒鱼", pinyin: "Píjiǔ yú", price: "¥80–150", note: t2("Yangshuo specialty.", "阳朔特色菜。") },
    ],
    gettingAround: [
      t2("Rent an e-bike in Yangshuo (~¥50/day) to explore villages.", "在阳朔租电动车（约 ¥50/天）探访乡村。"),
      t2("Guilin North / West stations have bullet trains to Guangzhou (2.5 h) and Hong Kong (3 h).", "桂林北站/西站有高铁去广州（2.5 小时）和香港（3 小时）。"),
      t2("Carry small cash for rafts, snacks and drivers who use personal QR codes.", "为竹筏、小吃和使用个人收款码的司机准备零钱。"),
    ],
    transit240: t2(
      "Guangxi: only 12 cities — Guilin (including Yangshuo), Nanning, Beihai, Liuzhou, Wuzhou, Fangchenggang, Qinzhou, Guigang, Yulin, Hezhou, Hechi and Laibin. Forbidden: Chongzuo (the Detian cross-border waterfall is in Daxin County, Chongzuo) and Baise. Entry/exit ports: Nanning (NNG), Guilin (KWL), Beihai (BHY) and Beihai seaport.",
      "广西：仅限 12 个市——桂林（含阳朔）、南宁、北海、柳州、梧州、防城港、钦州、贵港、玉林、贺州、河池、来宾。严禁前往：崇左市（德天跨国瀑布在崇左大新县）和百色市。适用出入境口岸：南宁（NNG）、桂林（KWL）、北海（BHY）和北海海港口岸。"
    ),
    nearby: t2("Guangzhou (2.5 h), Hong Kong (3 h), Longsheng (2 h)", "广州（2.5 小时）、香港（3 小时）、龙胜（2 小时）"),
    faq: [
      { q: t2("Can I pay the bamboo raft with Alipay?", "竹筏可以用支付宝付款吗？"), a: t2("Often not: operators usually show a personal QR code, and Alipay/WeChat linked to a foreign card can only pay registered merchant codes. Carry ¥300–500 in cash.", "往往不行：经营者通常出示个人收款码，而绑定外卡的支付宝/微信只能向注册商户收款码付款。请带 ¥300–500 现金。") },
      { q: t2("Is Yangshuo allowed on 240-hour transit?", "240 小时过境免签可以去阳朔吗？"), a: t2("Yes. Guilin (including Yangshuo) is one of the 12 allowed Guangxi cities. Detian Waterfall (Chongzuo) and Baise are not allowed.", "可以。桂林（含阳朔）是广西允许的 12 个市之一。德天瀑布（崇左）和百色不可前往。") },
      { q: t2("How do I get from Guilin airport to Yangshuo?", "怎么从桂林机场去阳朔？"), a: t2("A direct bus takes about 90 minutes. The shuttle bus to Guilin city takes 40 minutes (¥20).", "直达大巴约 90 分钟。到桂林市区的机场大巴 40 分钟（¥20）。") },
      { q: t2("Is there visa-free entry to Guilin from Hong Kong?", "从香港可以免签入境桂林吗？"), a: t2("Yes, for groups: citizens of countries with diplomatic ties to China joining a registered Hong Kong or Macau travel agency tour (2 people or more) can enter Guilin visa-free for 144 hours (6 days).", "可以，限团队：与中国建交国家的公民参加香港或澳门合法注册旅行社组团（2 人起），可免签进入桂林停留 144 小时（6 天）。") },
    ],
  },

  /* ------------------------------------------------------------------ ZHANGJIAJIE */
  {
    id: "zhangjiajie",
    name: t2("Zhangjiajie", "张家界"),
    zh: "张家界",
    province: t2("Hunan", "湖南"),
    image: "https://images.unsplash.com/photo-1561031454-4f1331bd2a34?auto=format&fit=crop&w=1400&q=80",
    summary: t2(
      "The “Avatar” sandstone pillars of Wulingyuan and Tianmen Mountain's cliff cableway. Cable-car time slots sell out 3 days ahead; the whole of Hunan is allowed on 240h transit.",
      "武陵源的“阿凡达”砂岩峰林和天门山的悬崖索道。索道时段票提前 3 天售罄；240 小时过境免签湖南全省可去。"
    ),
    seoTitle: t2(
      "Zhangjiajie First-Timer Guide (2026): Tianmen Mountain Cable Car Lines, Tickets & Airport",
      "张家界首访指南（2026）：天门山索道线路、门票与机场"
    ),
    bestTime: t2("Apr–Jun, Sep–Nov", "4–6 月、9–11 月"),
    days: t2("3 days", "3 天"),
    budget: t2("¥450–800 / day", "每天 ¥450–800"),
    difficulty: 3,
    tapCardOnMetro: false,
    airports: [
      {
        code: "DYG",
        name: t2("Zhangjiajie Hehua International Airport", "张家界荷花国际机场"),
        distance: t2("About 6 km from the city", "距市区约 6 公里"),
        transfer: t2(
          "Taxi to the Tianmen Mountain cableway lower station only 15 minutes (about ¥20). Taxi to Wulingyuan (Zhangjiajie National Forest Park) about 45 minutes (about ¥90–110).",
          "打车到天门山索道下站只要 15 分钟（约 ¥20）。打车去武陵源（张家界国家森林公园）约 45 分钟（约 ¥90–110）。"
        ),
        trap: t2(
          "Many direct flights from Korea and Southeast Asia. Travelers from Europe or America often save time by connecting via Seoul or Hong Kong directly to Zhangjiajie instead of connecting domestically.",
          "韩国、东南亚有大量直飞张家界的航班。欧美游客从首尔或香港转机直飞张家界，往往比国内中转更省时间。"
        ),
      },
    ],
    neighborhoods: [
      { name: t2("Wulingyuan", "武陵源"), zh: "武陵源", goodFor: t2("Next to the National Forest Park gates — best for 2+ days of hiking.", "紧邻国家森林公园入口——最适合 2 天以上的徒步。") },
      { name: t2("Zhangjiajie city center", "张家界市区"), zh: "张家界市区", goodFor: t2("Walk to the Tianmen Mountain cableway station; close to the airport and train station.", "步行可达天门山索道站；靠近机场和火车站。") },
    ],
    attractions: [
      {
        name: t2("Tianmen Mountain", "天门山"),
        zh: "天门山",
        ticket: t2("About ¥258–278 including cableway (varies by line)", "约 ¥258–278，含索道（因线路而异）"),
        booking: t2(
          "Book 3–7 days ahead and choose a cableway line and time slot (A/B/C lines). In peak season time slots sell out 3 days ahead. Open all year.",
          "提前 3–7 天预订，选择索道线路和时段（A/B/C 线）。旺季索道时段票提前 3 天就会售罄。全年开放。"
        ),
        time: t2("Full day", "一整天"),
        tip: t2(
          "Line A: cableway up, express cableway down. Line B: express cableway up, big cableway down. Lock in your ticket early.",
          "A 线：索道上、快线索道下。B 线：快线索道上、大索道下。一定要提前锁票。"
        ),
      },
      {
        name: t2("Zhangjiajie National Forest Park (Wulingyuan)", "张家界国家森林公园（武陵源）"),
        zh: "张家界国家森林公园",
        ticket: t2("About ¥225 (multi-day pass) + Bailong Elevator / cableways extra", "约 ¥225（多日通票）+ 百龙天梯/索道另付"),
        booking: t2("Book 3–7 days ahead and choose cableway time slots. Open all year.", "提前 3–7 天预订并选择索道时段。全年开放。"),
        time: t2("1–2 days", "1–2 天"),
        tip: t2("Yuanjiajie and Tianzi Mountain are the “Avatar” pillars. Start at opening to beat tour groups.", "袁家界和天子山就是“阿凡达”峰林。开门即进园以避开旅行团。"),
      },
      { name: t2("Fenghuang Ancient Town", "凤凰古城"), zh: "凤凰古城", ticket: t2("Free to enter town", "进古城免费"), booking: t2("No booking needed.", "无需预约。"), time: t2("1 day", "1 天"), tip: t2("About 1 h by bullet train. Stilt houses on the Tuojiang River at twilight. Inside the 240-hour area (all of Hunan).", "坐高铁约 1 小时。黄昏时沱江边的吊脚楼。在 240 小时允许区域内（湖南全省）。") },
    ],
    food: [
      { name: t2("Tujia smoked pork", "土家腊肉"), zh: "土家腊肉", pinyin: "Tǔjiā làròu", price: "¥40–80", note: t2("Smoked cured pork, often stir-fried with chili.", "烟熏腊肉，常与辣椒同炒。") },
      { name: t2("Three-pot stew", "三下锅"), zh: "三下锅", pinyin: "Sān xià guō", price: "¥60–120", note: t2("Local dry pot of mixed meats — spicy.", "当地干锅，多种肉类混炖——辣。") },
      { name: t2("Hunan rice noodles", "湖南米粉"), zh: "米粉", pinyin: "Mǐfěn", price: "¥10–15", note: t2("Cheap breakfast; ask for “bú là” if you don't want chili.", "便宜的早餐；不吃辣请说“不辣”。") },
    ],
    gettingAround: [
      t2("There is no metro. Use Didi or taxis between the city, Tianmen Mountain and Wulingyuan.", "这里没有地铁。市区、天门山和武陵源之间请用滴滴或出租车。"),
      t2("Don't haul a big suitcase up the mountain: have your hotel call SF Express to ship it to your next city's hotel (a 20 kg case costs ¥50–90 by land).", "别拖着大箱子上山：让酒店叫顺丰速运把箱子寄到下一座城市的酒店（20 公斤大箱子陆运 ¥50–90）。"),
      t2("Expect many stairs and long walks — good shoes and rain gear.", "台阶多、步行距离长——请穿好鞋并带雨具。"),
    ],
    transit240: t2(
      "Hunan: the whole province (including Changsha, Zhangjiajie and Fenghuang Ancient Town). Entry/exit ports: Changsha Huanghua (CSX) and Zhangjiajie Hehua (DYG).",
      "湖南：全省（含长沙、张家界、凤凰古城）。适用出入境口岸：长沙黄花国际机场（CSX）和张家界荷花国际机场（DYG）。"
    ),
    nearby: t2("Fenghuang (1 h by train), Changsha (3.5 h), Chongqing (flight)", "凤凰（火车 1 小时）、长沙（3.5 小时）、重庆（坐飞机）"),
    faq: [
      { q: t2("Which Tianmen Mountain line should I choose?", "天门山应该选哪条线？"), a: t2("Line A goes up by cableway and down by express cableway; Line B goes up by express cableway and down by the big cableway. Book 3–7 days ahead — peak slots sell out 3 days before.", "A 线索道上、快线索道下；B 线快线索道上、大索道下。提前 3–7 天预订——旺季时段提前 3 天售罄。") },
      { q: t2("How far is the airport from Tianmen Mountain?", "机场离天门山多远？"), a: t2("About 15 minutes by taxi (about ¥20). Wulingyuan is about 45 minutes (¥90–110).", "打车约 15 分钟（约 ¥20）。到武陵源约 45 分钟（¥90–110）。") },
      { q: t2("Can I visit Zhangjiajie on 240-hour transit?", "240 小时过境免签可以去张家界吗？"), a: t2("Yes. All of Hunan is allowed, and you can even enter or exit at Zhangjiajie airport (DYG).", "可以。湖南全省均可活动，甚至可以从张家界机场（DYG）出入境。") },
      { q: t2("How many days do I need?", "需要几天？"), a: t2("Three days: one for Tianmen Mountain and two for Wulingyuan; add a day for Fenghuang.", "三天：天门山一天，武陵源两天；凤凰再加一天。") },
    ],
  },

  /* ------------------------------------------------------------------ YUNNAN */
  {
    id: "yunnan",
    name: t2("Lijiang & Dali", "丽江 · 大理"),
    zh: "丽江 · 大理",
    province: t2("Yunnan", "云南"),
    image: "https://images.unsplash.com/photo-1677922069736-288fd584c916?auto=format&fit=crop&w=1400&q=80",
    summary: t2(
      "Old towns, snow mountains, Erhai Lake and minority cultures, with mild weather all year. On 240-hour transit Shangri-La is off-limits — only 9 Yunnan areas are allowed.",
      "古城、雪山、洱海和少数民族文化，全年气候温和。240 小时过境免签不能去香格里拉——云南只允许 9 个市州。"
    ),
    seoTitle: t2(
      "Lijiang & Dali First-Timer Guide (2026): Kunming Airport, Trains & 240h Transit Limits",
      "丽江大理首访指南（2026）：昆明机场、火车与 240 小时过境限制"
    ),
    bestTime: t2("Mar–May, Sep–Nov", "3–5 月、9–11 月"),
    days: t2("4–5 days", "4–5 天"),
    budget: t2("¥350–650 / day", "每天 ¥350–650"),
    difficulty: 2,
    tapCardOnMetro: false,
    airports: [
      {
        code: "KMG",
        name: t2("Kunming Changshui International Airport", "昆明长水国际机场"),
        distance: t2("About 26 km (35 min)", "约 26 公里（35 分钟）"),
        transfer: t2(
          "Metro Line 6, then Line 3 into the city; or taxi to Kunming Station / Kunming South and take the high-speed train: 2 h to Dali, 3.5 h to Lijiang.",
          "地铁 6 号线转 3 号线进市区；或者打车去昆明站/昆明南站直接坐高铁：2 小时到大理，3.5 小时到丽江。"
        ),
        trap: t2(
          "The cheapest gateway into southwest China from Southeast Asia (Bangkok, Kuala Lumpur, Singapore, Vientiane). Kunming is about 1,890 m above sea level — take it easy and don't run around on the first day.",
          "东南亚（曼谷、吉隆坡、新加坡、万象）飞进中国西南最便宜的大门。昆明海拔约 1,890 米——第一天别剧烈奔跑。"
        ),
      },
      {
        code: "LJG",
        name: t2("Lijiang Sanyi International Airport", "丽江三义国际机场"),
        distance: t2("About 30 km (40 min)", "约 30 公里（40 分钟）"),
        transfer: t2("Airport bus or taxi to Lijiang Old Town.", "机场大巴或出租车到丽江古城。"),
        trap: t2("A 240-hour transit entry/exit port. Lijiang is at about 2,400 m — nights are cold.", "240 小时过境免签适用出入境口岸。丽江海拔约 2,400 米——夜间寒冷。"),
      },
      {
        code: "Mohan",
        name: t2("Mohan railway port (China–Laos Railway)", "磨憨铁路口岸（中老铁路）"),
        distance: t2("Border with Laos", "中老边境"),
        transfer: t2("Cross-border China–Laos Railway trains enter and leave China here.", "中老铁路跨境列车在此入出境。"),
        trap: t2("A 240-hour transit entry/exit port — you can arrive by train from Laos.", "240 小时过境免签适用出入境口岸——可以从老挝坐火车入境。"),
      },
    ],
    neighborhoods: [
      { name: t2("Dali Old Town", "大理古城"), zh: "大理古城", goodFor: t2("Cafés, guesthouses, bike rental for Erhai Lake.", "咖啡馆、民宿，可租车环洱海。") },
      { name: t2("Xizhou (Dali)", "喜洲（大理）"), zh: "喜洲", goodFor: t2("Bai courtyards among rice fields, quieter than the old town.", "稻田间的白族院落，比古城安静。") },
      { name: t2("Lijiang Old Town / Baisha Village", "丽江古城 / 白沙古镇"), zh: "白沙古镇", goodFor: t2("Baisha is calm and faces Jade Dragon Snow Mountain; the old town is lively.", "白沙宁静，正对玉龙雪山；古城热闹。") },
    ],
    attractions: [
      { name: t2("Lijiang Old Town", "丽江古城"), zh: "丽江古城", ticket: t2("¥50 maintenance fee", "¥50 古城维护费"), booking: t2("No booking needed.", "无需预约。"), time: t2("Half day", "半天"), tip: t2("Early morning is quiet and beautiful.", "清晨安静又美丽。") },
      { name: t2("Jade Dragon Snow Mountain", "玉龙雪山"), zh: "玉龙雪山", ticket: t2("¥100 + cable car ¥120+", "¥100 + 索道 ¥120 起"), booking: t2("Book the cable car several days ahead.", "索道需提前几天预订。"), time: t2("Full day", "一整天"), tip: t2("Altitude 4,500 m at the top — go slowly.", "山顶海拔 4,500 米——慢慢走。") },
      { name: t2("Erhai Lake cycling", "洱海生态廊道骑行"), zh: "洱海生态廊道", ticket: t2("Free", "免费"), booking: t2("No booking needed.", "无需预约。"), time: t2("Half day", "半天"), tip: t2("Rent e-bikes in Dali Old Town or Xizhou.", "在大理古城或喜洲租电动车。") },
      { name: t2("Tiger Leaping Gorge", "虎跳峡"), zh: "虎跳峡", ticket: t2("¥45", "¥45"), booking: t2("Buy at the gate.", "现场购票。"), time: t2("1–2 days", "1–2 天"), tip: t2("The 2-day High Trail is one of China's best hikes. It lies in Lijiang (allowed), but the far side and Shangri-La are in Diqing (not allowed on 240-hour transit).", "两天的高路徒步是中国最好的徒步路线之一。虎跳峡在丽江境内（允许），但对岸及香格里拉属迪庆州（240 小时过境免签不可前往）。") },
    ],
    food: [
      { name: t2("Crossing-the-Bridge Noodles", "过桥米线"), zh: "过桥米线", pinyin: "Guòqiáo mǐxiàn", price: "¥25–50", note: t2("Hot broth — add the ingredients yourself.", "热汤——自己把配料放进去。") },
      { name: t2("Wild mushroom hotpot", "菌子火锅"), zh: "菌子火锅", pinyin: "Jùnzi huǒguō", price: "¥100–200", note: t2("Season: Jun–Sep. Cook fully!", "季节：6–9 月。一定要煮熟！") },
      { name: t2("Xizhou Baba", "喜洲粑粑"), zh: "喜洲粑粑", pinyin: "Xǐzhōu bāba", price: "¥5–10", note: t2("Crispy flatbread, sweet or savory.", "酥脆的饼，有甜有咸。") },
    ],
    gettingAround: [
      t2("Bullet trains connect Kunming, Dali and Lijiang (Kunming → Dali 2 h, Kunming → Lijiang 3.5 h).", "高铁连接昆明、大理和丽江（昆明 → 大理 2 小时，昆明 → 丽江 3.5 小时）。"),
      t2("Bring a warm jacket — nights are cold above 2,000 m.", "带件保暖外套——海拔 2,000 米以上夜间寒冷。"),
      t2("Didi works in Dali and Lijiang; hire a driver for Tiger Leaping Gorge.", "大理和丽江可以用滴滴；去虎跳峡请包车。"),
    ],
    transit240: t2(
      "Yunnan: only 9 cities/prefectures — Kunming, Dali, Lijiang, Xishuangbanna, Yuxi, Chuxiong, Honghe, Wenshan and Pu'er. Forbidden: Shangri-La / Meili Snow Mountain (Diqing Tibetan Autonomous Prefecture), Tengchong (Baoshan) and Ruili (Dehong). Entry/exit ports: Kunming Changshui (KMG), Lijiang Sanyi (LJG) and the Mohan railway port (China–Laos Railway).",
      "云南：仅限 9 个市州——昆明、大理、丽江、西双版纳、玉溪、楚雄、红河、文山、普洱。严禁前往：香格里拉/梅里雪山（属迪庆藏族自治州）、腾冲（属保山市）、瑞丽（属德宏州）。适用出入境口岸：昆明长水国际机场（KMG）、丽江三义国际机场（LJG）和磨憨铁路口岸（中老铁路）。"
    ),
    nearby: t2("Shangri-La (1.5 h by train — not allowed on 240-hour transit), Kunming (2–3.5 h), Xishuangbanna (train)", "香格里拉（火车 1.5 小时——240 小时过境免签不可前往）、昆明（2–3.5 小时）、西双版纳（火车）"),
    faq: [
      { q: t2("Can I go to Shangri-La on 240-hour transit?", "240 小时过境免签可以去香格里拉吗？"), a: t2("No. Shangri-La is in Diqing Prefecture, outside the 9 allowed Yunnan areas. Tengchong and Ruili are also not allowed. You need a 30-day visa-free entry or a tourist visa.", "不可以。香格里拉属迪庆州，不在云南允许的 9 个市州之内。腾冲和瑞丽也不允许。你需要 30 天免签入境或旅游签证。") },
      { q: t2("How do I get from Kunming to Dali and Lijiang?", "怎么从昆明去大理和丽江？"), a: t2("Take a taxi from the airport to Kunming Station or Kunming South, then the high-speed train: about 2 h to Dali and 3.5 h to Lijiang.", "从机场打车去昆明站或昆明南站，再坐高铁：到大理约 2 小时，到丽江约 3.5 小时。") },
      { q: t2("Will I get altitude sickness?", "会有高原反应吗？"), a: t2("Kunming is about 1,890 m, Lijiang higher and Jade Dragon Snow Mountain 4,500 m. Take the first day easy and don't run.", "昆明海拔约 1,890 米，丽江更高，玉龙雪山 4,500 米。第一天放轻松，别奔跑。") },
      { q: t2("Can I enter Yunnan by train from Laos?", "可以从老挝坐火车进入云南吗？"), a: t2("Yes. The Mohan railway port on the China–Laos Railway is a 240-hour transit entry/exit port.", "可以。中老铁路的磨憨铁路口岸是 240 小时过境免签适用出入境口岸。") },
    ],
  },

  /* ------------------------------------------------------------------ GUANGZHOU */
  {
    id: "guangzhou",
    name: t4("Guangzhou", "广州", "広州", "광저우"),
    zh: "广州",
    province: t2("Guangdong", "广东"),
    image: "https://images.unsplash.com/photo-1568904536453-763a39512530?auto=format&fit=crop&w=1400&q=80",
    summary: t4(
      "Birthplace of Cantonese dim sum and home to the Canton Fair: Canton Tower, Shamian Island, Baiyun Airport (CAN), and tap-to-ride foreign credit cards on the metro.",
      "粤式早茶发源地与广交会主场：广州塔、沙面岛、白云机场（CAN），地铁闸机支持直接拍境外信用卡过闸。",
      "広東飲茶の本場かつ広州交易会の開催地。広州タワー、沙面島、白雲空港（CAN）、地下鉄は海外クレカのタッチ乗車に対応。",
      "광둥식 딤섬의 본고장이자 캔톤페어 개최지: 광저우 타워, 사몐섬, 바이윈 공항(CAN), 해외 신용카드 지하철 태그 탑승 지원."
    ),
    seoTitle: t4(
      "Guangzhou First-Timer Survival Guide (2026): Canton Fair, Baiyun Airport (CAN) & Metro",
      "广州首访生存指南（2026）：广交会、白云机场（CAN）、早茶与地铁",
      "広州観光・出張サバイバルガイド（2026）：広州交易会・白雲空港（CAN）・地下鉄",
      "광저우 여행·출장 가이드 (2026): 캔톤페어·바이윈 공항(CAN)·딤섬·지하철"
    ),
    bestTime: t2("Oct–Mar", "10 月–次年 3 月"),
    days: t2("2–3 days", "2–3 天"),
    budget: t2("¥450–800 / day", "每天 ¥450–800"),
    difficulty: 1,
    tapCardOnMetro: true,
    airports: [
      {
        code: "CAN",
        name: t2("Guangzhou Baiyun International Airport", "广州白云国际机场"),
        distance: t2("About 35 km (40–55 min)", "约 35 公里（40–55 分钟）"),
        transfer: t2(
          "Metro Line 3 direct from Airport South (T1) or Airport North (T2) to Tiyu Xilu / Zhujiang New Town (about 45 min, ¥7–8; tap a foreign Visa/Mastercard at the gate). Taxi or Didi to Zhujiang New Town costs about ¥110–150.",
          "地铁 3 号线从机场南（T1）或机场北（T2）直达体育西路/珠江新城（约 45 分钟，¥7–8；闸机可直接拍境外 Visa/Mastercard）。打车或滴滴到珠江新城约 ¥110–150。"
        ),
        trap: t2(
          "Metro Line 3 is famously packed during weekday rush hours (08:00–09:30 & 17:30–19:30)—if you have big suitcases, take Didi or book an airport pickup. During the Canton Fair (mid-April to early May & mid-October to early November), hotel prices triple—book 2+ months ahead.",
          "地铁 3 号线工作日早晚高峰（08:00–09:30、17:30–19:30）极其拥挤——带大箱子建议打滴滴或订接机。广交会期间（4 月中–5 月初、10 月中–11 月初）酒店价格暴涨两三倍，务必提前 2 个月以上预订。"
        ),
      },
    ],
    neighborhoods: [
      { name: t2("Zhujiang New Town / Tianhe", "珠江新城 / 天河"), zh: "珠江新城", goodFor: t2("Modern skyline, international 5-star hotels, Canton Tower views and instant tax-refund malls (IGC / K11).", "现代天际线、国际五星酒店、广州塔景观及即买即退商场（天汇 IGC / K11）。") },
      { name: t2("Shamian Island / Liwan", "沙面岛 / 荔湾"), zh: "沙面岛", goodFor: t2("Historic European-style riverside concession, traditional dim sum teahouses and Yongqing Fang.", "历史欧式江边建筑群、老字号早茶楼与永庆坊。") },
      { name: t2("Pazhou (Haizhu)", "琶洲（海珠）"), zh: "琶洲", goodFor: t2("Walking distance to the Canton Fair Complex; best for trade-fair buyers.", "步行可达广交会展馆，商务采购客首选。") },
    ],
    attractions: [
      {
        name: t2("Canton Tower & Pearl River Night Cruise", "广州塔与珠江夜游"),
        zh: "广州塔",
        ticket: t2("Tower ¥150–298; cruise ¥98–168", "登塔 ¥150–298；游船 ¥98–168"),
        booking: t2("Book a sunset time slot 1–3 days ahead on Trip.com.", "建议提前 1–3 天在 Trip.com 预订日落时段。"),
        time: t2("2–3 h", "2–3 小时"),
        tip: t2("The Bubble Tram at 455 m is the signature experience. For free skyline photos, walk along Haixinsha Asian Games Park or Huacheng Square across the river.", "455 米摩天轮（横球舱）是招牌体验。想免费拍全景，去江对岸的海心沙亚运公园或花城广场。") ,
      },
      {
        name: t2("Shamian Island & Yongqing Fang", "沙面岛与永庆坊"),
        zh: "沙面岛 · 永庆坊",
        ticket: t2("Free", "免费"),
        booking: t2("No booking needed.", "无需预约。"),
        time: t2("Half day", "半天"),
        tip: t2("Tree-lined 19th-century mansions on Shamian Island pair well with a 15-minute walk to Yongqing Fang (Cantonese opera museum & Bruce Lee's ancestral home).", "沙面岛林荫欧式老建筑逛完后，步行 15 分钟即可到永庆坊（粤剧艺术博物馆与李小龙祖居）。"),
      },
      {
        name: t2("Chen Clan Ancestral Hall", "陈家祠"),
        zh: "陈家祠",
        ticket: t2("¥10", "¥10"),
        booking: t2("Book 1–3 days ahead online with passport; closed Tuesdays.", "凭护照提前 1–3 天网上预约；每周二闭馆。"),
        time: t2("1.5 h", "1.5 小时"),
        tip: t2("Guangzhou's finest Lingnan wood, brick and ceramic carvings—right outside Metro Line 1 Chen Clan Academy station.", "岭南木雕、砖雕与陶塑艺术巅峰，地铁 1 号线陈家祠站出站即达。"),
      },
      {
        name: t2("Canton Fair Complex (Pazhou)", "广交会展馆（琶洲）"),
        zh: "广交会展馆",
        ticket: t2("Free pre-registered overseas buyer badge", "境外采购商提前注册免费领证"),
        booking: t2("Pre-register online on the official Canton Fair portal to skip the on-site badge queue.", "提前在广交会官网预注册，现场凭护照快速领证免排长队。"),
        time: t2("1–3 days", "1–3 天"),
        tip: t2("Take Metro Line 8 to Xingangdong or Pazhou station—taxis crawl during fair closing hours (17:00–18:30).", "坐地铁 8 号线到新港东或琶洲站——闭馆高峰（17:00–18:30）打车极其拥堵。"),
      },
    ],
    food: [
      { name: t2("Cantonese Dim Sum (Yum Cha)", "广式早茶"), zh: "广式早茶（虾饺/肠粉/红米肠）", pinyin: "Guǎngshì zǎochá", price: "¥80–150", note: t2("Try har gow (shrimp dumplings), siu mai, and red-rice crispy shrimp rolls at Tao Tao Ju (陶陶居) or Dian Dou De (点都德).", "必点虾饺、烧卖和金莎红米肠，推荐陶陶居或点都德。") },
      { name: t2("Cantonese Roast Goose", "广式烧鹅"), zh: "烧鹅", pinyin: "Shāo'é", price: "¥60–120", note: t2("Crispy skin, served with sweet plum sauce.", "外皮酥脆，蘸酸梅酱解腻。") },
      { name: t2("Wonton Noodles & Double-Skin Milk", "竹升云吞面与双皮奶"), zh: "云吞面 · 双皮奶", pinyin: "Yúntūn miàn · Shuāngpínǎi", price: "¥20–35", note: t2("Springy bamboo-kneaded egg noodles and warm/chilled ginger-milk custard.", "弹牙竹升面配顺德双皮奶，老西关必吃。") },
    ],
    gettingAround: [
      t2("Guangzhou Metro accepts direct contactless tap with foreign Visa, Mastercard, JCB and Amex cards at every station gate—or use the Alipay Transport QR code.", "广州地铁全线网闸机支持直接拍境外 Visa、Mastercard、JCB、Amex 实体卡过闸，也可用支付宝乘车码。"),
      t2("High-speed trains from Guangzhou South (广州南站) or Guangzhou East (广州东站) reach Hong Kong West Kowloon in 45–60 min and Shenzhen in 30 min.", "从广州南站或广州东站坐高铁，45–60 分钟直达香港西九龙，30 分钟到深圳。"),
      t2("Summers (May–Sep) are hot, humid and rainy—carry a compact umbrella.", "夏季（5–9 月）湿热多阵雨，随身带把折叠伞。"),
    ],
    transit240: t2(
      "Guangdong: the whole province is allowed on 240-hour visa-free transit (combine Guangzhou, Shenzhen, Zhuhai and Foshan freely). Entry/exit ports include Guangzhou Baiyun (CAN), Shenzhen Bao'an (SZX), and major seaports/ferry terminals.",
      "广东：240 小时过境免签全省可活动（可自由串联广州、深圳、珠海、佛山）。适用口岸包含广州白云机场（CAN）、深圳宝安机场（SZX）及主要海港/客运码头。"
    ),
    nearby: t2("Shenzhen (30 min by train), Hong Kong (45–60 min), Foshan (30 min by metro), Guilin (2.5 h)", "深圳（高铁 30 分钟）、香港（45–60 分钟）、佛山（地铁 30 分钟）、桂林（2.5 小时）"),
    faq: [
      { q: t2("Can I tap my foreign credit card on the Guangzhou Metro?", "广州地铁可以直接拍外国信用卡吗？"), a: t2("Yes. Tap a contactless Visa, Mastercard, JCB or Amex card directly at the metro gates, or scan with Alipay Transport.", "可以。直接用支持感应的境外 Visa、Mastercard、JCB 或 Amex 卡拍闸机，或用支付宝乘车码。") },
      { q: t2("When is the Canton Fair held?", "广交会每年什么时候举办？"), a: t2("Twice a year: Spring Session (mid-April to early May) and Autumn Session (mid-October to early November), split into 3 phases. Book hotels months early.", "每年春秋两届：春季（4 月中旬至 5 月初）和秋季（10 月中旬至 11 月初），各分三期。务必提前数月订酒店。") },
      { q: t2("How do I get from Guangzhou to Hong Kong?", "从广州怎么去香港最方便？"), a: t2("Take the high-speed train from Guangzhou East (central city) or Guangzhou South directly to Hong Kong West Kowloon Station in 45–60 minutes, with both mainland and HK immigration completed inside West Kowloon.", "从市区广州东站或广州南站坐高铁 45–60 分钟直达香港西九龙站，在西九龙站“一地两检”完成出入境。") },
    ],
  },

  /* ------------------------------------------------------------------ SHENZHEN */
  {
    id: "shenzhen",
    name: t4("Shenzhen", "深圳", "深圳", "선전"),
    zh: "深圳",
    province: t2("Guangdong", "广东"),
    image: "https://images.unsplash.com/photo-1634647626782-f5fffa9fd9b1?auto=format&fit=crop&w=1400&q=80",
    summary: t4(
      "China's Silicon Valley right across the Hong Kong border: Huaqiangbei electronics market, Futian/Luohu/Shekou border crossings, SZX airport, drone delivery and tap-card metro.",
      "紧邻香港的中国硅谷：华强北硬核电子市场、福田/罗湖/蛇口三大口岸、宝安机场（SZX）、无人机外卖，全线地铁支持拍外卡。",
      "香港国境すぐ隣の中国のシリコンバレー。華強北（電脳街）、福田・羅湖・蛇口ボーダー、宝安空港（SZX）、海外クレカ対応地下鉄。",
      "홍콩 국경 바로 옆 중국의 실리콘밸리: 화창베이 전자상가, 푸톈·뤄후·서커우 국경, 바오안 공항(SZX), 해외카드 지하철 태그 탑승."
    ),
    seoTitle: t4(
      "Shenzhen First-Timer Survival Guide (2026): Huaqiangbei, HK Border Crossings & SZX Airport",
      "深圳首访生存指南（2026）：华强北、深港口岸过关、宝安机场（SZX）与地铁",
      "深圳サバイバルガイド（2026）：華強北・香港国境越え（福田/羅湖/蛇口）・宝安空港",
      "선전 여행·비즈니스 가이드 (2026): 화창베이·홍콩 국경(푸톈/뤄후/서커우)·공항"
    ),
    bestTime: t2("Oct–Mar", "10 月–次年 3 月"),
    days: t2("2–3 days", "2–3 天"),
    budget: t2("¥450–850 / day", "每天 ¥450–850"),
    difficulty: 1,
    tapCardOnMetro: true,
    airports: [
      {
        code: "SZX",
        name: t2("Shenzhen Bao'an International Airport", "深圳宝安国际机场"),
        distance: t2("About 35 km (35–50 min)", "约 35 公里（35–50 分钟）"),
        transfer: t2(
          "Metro Line 11 Express reaches Futian CBD in ~30 min (¥7–10; tap a foreign Visa/Mastercard at the gate). Didi/taxi to Nanshan or Futian costs ¥90–140.",
          "地铁 11 号线快线约 30 分钟直达福田中心区（¥7–10；闸机支持拍境外 Visa/Mastercard）。打车或滴滴到南山/福田约 ¥90–140。"
        ),
        trap: t2(
          "Arriving from Hong Kong International Airport (HKG)? You can take a direct 30-minute ferry from HKG SkyPier straight to Shenzhen Shekou Cruise Home Port without even entering Hong Kong immigration.",
          "如果你飞抵香港国际机场（HKG），可直接在海天中转大楼坐 30 分钟快船直达深圳蛇口邮轮母港，连香港入境手续都不用办。"
        ),
      },
    ],
    neighborhoods: [
      { name: t2("Futian CBD", "福田中心区"), zh: "福田", goodFor: t2("14-minute bullet train to Hong Kong West Kowloon, Ping An Finance Centre, Coco Park and easy metro to Huaqiangbei.", "14 分钟高铁直达香港西九龙、平安金融中心、购物公园，坐地铁去华强北极近。") },
      { name: t2("Nanshan / Shekou", "南山 / 蛇口"), zh: "南山 · 蛇口", goodFor: t2("Tech HQs (Tencent/DJI), Sea World dining, MixC World mall and ferries to Hong Kong & Macau.", "科技大厂总部（腾讯/大疆）、海上世界餐饮、万象天地及直达港澳的蛇口码头。") },
      { name: t2("Luohu", "罗湖"), zh: "罗湖", goodFor: t2("Direct foot-crossing to Hong Kong MTR East Rail Line, tailor markets and budget hotels.", "步行直连香港港铁东铁线、老牌商业城与高性价比酒店。") },
    ],
    attractions: [
      {
        name: t2("Huaqiangbei Electronics Market", "华强北电子市场"),
        zh: "华强北",
        ticket: t2("Free", "免费"),
        booking: t2("No booking needed. Best visited 11:00–18:00.", "无需预约，建议 11:00–18:00 逛。"),
        time: t2("2–4 h", "2–4 小时"),
        tip: t2("The world's largest hardware & gadget maze: start at SEG Plaza (赛格广场) for components and HQ-Mart for accessories/drones. Check power banks for the 3C logo before buying if you plan to fly domestically.", "全球最大电子硬件迷宫：逛赛格广场看芯片元件，逛华强电子世界看数码配件。如果还要坐中国国内航班，买充电宝务必认准 3C 认证标识。"),
      },
      {
        name: t2("Hong Kong Border Crossings (Futian / Luohu / Shekou)", "深港三大过关口岸（福田 / 罗湖 / 蛇口）"),
        zh: "福田口岸 · 罗湖口岸 · 蛇口邮轮母港",
        ticket: t2("MTR / Ferry fare only", "仅需地铁或船票费用"),
        booking: t2("Check your visa/entry eligibility BEFORE crossing—240h visa-free transit does NOT apply to walk-in land borders like Futian/Luohu (only air/sea/West Kowloon rail rules apply).", "过关前务必核对签证规则——福田/罗湖等步行陆路口岸不适用 240 小时过境免签（仅支持免签护照、有效签证或口岸 5 天深圳特区旅游签证）。"),
        time: t2("20–45 min", "20–45 分钟"),
        tip: t2("Fastest way from HK: 14-min bullet train from HK West Kowloon to Futian. Budget way: HK MTR East Rail to Lok Ma Chau (Futian Port) or Lo Wu (Luohu Port). Most scenic: ferry to Shekou.", "从香港进深圳最快：西九龙高铁 14 分钟到福田。最省钱：港铁东铁线到落马洲（福田口岸）或罗湖口岸。最舒适：蛇口快船。"),
      },
      {
        name: t2("Talent Park & Drone Food Delivery", "深圳人才公园与无人机外卖体验"),
        zh: "深圳人才公园",
        ticket: t2("Free (order food on Meituan drone kiosk)", "免费（美团无人机点餐按餐费计）"),
        booking: t2("No booking needed; drone flights operate roughly 10:00–18:00 in good weather.", "无需预约；无人机通常在晴天 10:00–18:00 运行。"),
        time: t2("1.5 h", "1.5 小时"),
        tip: t2("Watch autonomous drones drop coffee and bubble tea into pickup lockers against the Houhai skyline—pure cyberpunk Shenzhen.", "以后海摩天大楼天际线为背景，看全自动无人机把咖啡和奶茶空投进取餐柜——最具赛博朋克感的深圳名场面。"),
      },
      {
        name: t2("Ping An Finance Centre & Civic Center Light Show", "平安金融中心与市民中心灯光秀"),
        zh: "平安金融中心 · 市民中心",
        ticket: t2("Observation deck ¥200; light show free", "观光层 ¥200；灯光秀免费"),
        booking: t2("Light show runs Fri/Sat nights (typically 19:30 / 20:30 / 21:30)—view from Lianhuashan Park.", "灯光秀通常周五、周六晚（19:30/20:30/21:30）上演，莲花山顶视野最佳。"),
        time: t2("2 h", "2 小时"),
        tip: t2("547 m Free Sky observation deck offers panoramic views all the way to Hong Kong's New Territories.", "547 米云际观光层可一眼望穿深港两地天际线。"),
      },
    ],
    food: [
      { name: t2("Coconut Chicken Hotpot", "椰子鸡火锅"), zh: "椰子鸡", pinyin: "Yēzi jī", price: "¥100–150", note: t2("Shenzhen's signature mild hotpot: sweet fresh coconut water broth with tender Wenchang chicken and lime-soy dip.", "深圳标志性清甜火锅：纯鲜椰青水煮文昌鸡，蘸沙姜青桔酱油，完全不辣。") },
      { name: t2("Chaoshan Beef Hotpot", "潮汕牛肉火锅"), zh: "潮汕牛肉火锅", pinyin: "Cháoshàn niúròu huǒguō", price: "¥90–140", note: t2("Hand-sliced fresh beef cooked for 8 seconds in clear bone broth with shacha sauce.", "现切鲜牛肉在清汤里涮 8 秒蘸沙茶酱，鲜嫩无比。") },
      { name: t2("Cantonese Roast Meats & Dim Sum", "烧腊与早茶"), zh: "烧腊 · 早茶", pinyin: "Shāolà · Zǎochá", price: "¥40–100", note: t2("Available everywhere from malls to late-night street diners.", "从商场到宵夜大排档随处可见。") },
    ],
    gettingAround: [
      t2("Shenzhen Metro accepts direct contactless tap with foreign Visa, Mastercard, JCB and Amex cards at every gate—plus Alipay/WeChat Transport QR codes.", "深圳地铁全线网支持直接拍境外 Visa、Mastercard、JCB、Amex 实体卡进站，也支持支付宝/微信乘车码。"),
      t2("All Shenzhen taxis and city buses are 100% electric—quiet, clean and cheap via Didi.", "深圳出租车和公交已 100% 电动化，安静整洁，用滴滴叫车很方便。"),
      t2("Instant tax refund (即买即退) is available at MixC (万象城), MixC World (万象天地) and major DJI/Huawei flagships.", "深圳万象城、万象天地及大疆/华为旗舰店支持离境退税即买即退。"),
    ],
    transit240: t2(
      "Guangdong: the whole province is allowed on 240-hour visa-free transit when entering via an eligible port such as Shenzhen Bao'an Airport (SZX) or Shekou Cruise Home Port. Important: walk-in land crossings (Futian / Luohu) are NOT 240-hour transit entry ports (though eligible passports can apply for a 5-day Shenzhen Port Visa on arrival at Luohu/Huanggang/Shekou).",
      "广东：经深圳宝安机场（SZX）或蛇口邮轮母港等适用口岸入境，240 小时过境免签可在广东全省活动。注意：福田/罗湖步行陆路口岸不可办 240 小时过境免签（符合条件护照可在罗湖/皇岗/蛇口口岸办理 5 天深圳特区旅游签证）。"
    ),
    nearby: t2("Hong Kong (14 min by bullet train), Guangzhou (30 min), Macau (1 h ferry from Shekou)", "香港（高铁 14 分钟）、广州（30 分钟）、澳门（蛇口快船 1 小时）"),
    faq: [
      { q: t2("Can I cross from Hong Kong to Shenzhen for a day trip?", "可以从香港去深圳一日游吗？"), a: t2("Yes! If your passport has 30-day visa-free entry or a Chinese visa, take the 14-minute bullet train from West Kowloon to Futian or MTR to Lok Ma Chau/Lo Wu. Without a visa, eligible nationalities can get a 5-day Shenzhen Port Visa at Luohu, Huanggang or Shekou.", "可以！持 30 天免签护照或中国签证可直接坐 14 分钟高铁从西九龙到福田，或坐港铁到福田/罗湖口岸。无签证的符合条件国籍可在罗湖、皇岗或蛇口办 5 天深圳特区口岸签证。") },
      { q: t2("Can I tap my Visa/Mastercard on the Shenzhen Metro?", "深圳地铁可以直接刷境外 Visa/Mastercard 吗？"), a: t2("Yes, every Shenzhen Metro gate supports contactless foreign credit/debit cards as well as Alipay/WeChat QR codes.", "可以，深圳地铁全线闸机支持直接拍境外信用卡/借记卡，也支持支付宝/微信乘车码。") },
      { q: t2("Is Huaqiangbei still worth visiting in 2026?", "2026 年华强北还值得逛吗？"), a: t2("Yes—it is the epicenter of consumer gadgets, drone parts, custom keyboards, phone accessories and tech prototyping. Go between 11:00 and 18:00 when stalls are open.", "非常值得——这里依然是全球数码配件、无人机零件、客制化键盘与硬件原型中心，建议 11:00–18:00 前往。") },
    ],
  },

  /* ------------------------------------------------------------------ HANGZHOU */
  {
    id: "hangzhou",
    name: t4("Hangzhou", "杭州", "杭州", "항저우"),
    zh: "杭州",
    province: t2("Zhejiang", "浙江"),
    image: "https://images.unsplash.com/photo-1731152603302-60bf370dd1f9?auto=format&fit=crop&w=1400&q=80",
    summary: t4(
      "Misty West Lake, emerald Longjing tea hills and ancient Lingyin Temple—just a 45-minute bullet train from Shanghai. Served by Xiaoshan Airport (HGH); use Alipay QR on the metro.",
      "烟雨西湖、龙井茶山与千年灵隐寺——距上海仅 45 分钟高铁。配套萧山机场（HGH），地铁使用支付宝乘车码最顺滑。",
      "霧に包まれた西湖・龍井茶村・霊隠寺へ、上海から新幹線わずか45分。蕭山空港（HGH）利用、地下鉄はアリペイQRが必須。",
      "안개 낀 서호(시후), 룽징 녹차 마을, 영은사—상하이에서 고속열차로 단 45분! 샤오산 공항(HGH) 이용, 지하철은 알리페이 QR 추천."
    ),
    seoTitle: t4(
      "Hangzhou First-Timer Survival Guide (2026): West Lake, Shanghai Bullet Train & HGH Airport",
      "杭州首访生存指南（2026）：西湖、龙井茶村、上海 45 分钟高铁与萧山机场（HGH）",
      "杭州観光サバイバルガイド（2026）：西湖・龍井茶村・上海から新幹線45分・蕭山空港",
      "항저우 여행 완벽 가이드 (2026): 서호·룽징 차밭·상하이 고속열차 45분·샤오산 공항"
    ),
    bestTime: t2("Mar–May, Sep–Nov", "3–5 月、9–11 月"),
    days: t2("2–3 days", "2–3 天"),
    budget: t2("¥450–800 / day", "每天 ¥450–800"),
    difficulty: 1,
    tapCardOnMetro: false,
    airports: [
      {
        code: "HGH",
        name: t2("Hangzhou Xiaoshan International Airport", "杭州萧山国际机场"),
        distance: t2("About 30 km (40–50 min)", "约 30 公里（40–50 分钟）"),
        transfer: t2(
          "Metro Line 19 (Airport Express) takes ~30 min to Hangzhou East Railway Station and ~40 min to downtown (¥7–9; use Alipay Transport QR code). Didi/taxi to West Lake costs about ¥90–130.",
          "地铁 19 号线（机场快线）约 30 分钟到杭州东站、40 分钟进市区（¥7–9；用支付宝出行乘车码）。打车或滴滴到西湖边约 ¥90–130。"
        ),
        trap: t2(
          "Hangzhou has two major bullet-train hubs: Hangzhou East (杭州东站, fastest connections to Shanghai Hongqiao in 45 min) and Hangzhou Station (杭州站, right next to West Lake). Double-check which station is on your ticket.",
          "杭州有两个常用高铁站：杭州东站（车次最多，45 分钟直达上海虹桥）和杭州站/城站（紧邻西湖）。看清车票站名别跑错。"
        ),
      },
    ],
    neighborhoods: [
      { name: t2("Hubin / East Bank of West Lake", "湖滨 / 西湖东岸"), zh: "湖滨", goodFor: t2("First-timers: step straight onto West Lake promenade, Metro Line 1 (Longxiangqiao), musical fountain and restaurants.", "首次来访者：出门即西湖步道，地铁 1 号线龙翔桥站，近音乐喷泉和餐饮。") },
      { name: t2("Hefang Street / Southern Song Imperial Street", "河坊街 / 南宋御街"), zh: "河坊街", goodFor: t2("Traditional timber architecture, evening snacks and boutique hotels.", "传统古建街区、夜间小吃与特色精品酒店。") },
      { name: t2("Manjuelong / Tea Hills", "满觉陇 / 茶山民宿区"), zh: "满觉陇", goodFor: t2("Quiet hillside boutique stays surrounded by osmanthus trees and Longjing tea terraces.", "桂花树与龙井茶园环绕的静谧山景民宿。") },
    ],
    attractions: [
      {
        name: t2("West Lake (Xi Hu)", "西湖"),
        zh: "西湖",
        ticket: t2("Free (boat to Three Pools Mirroring the Moon ¥55–70)", "免费（乘船登三潭印月岛 ¥55–70）"),
        booking: t2("No booking needed.", "无需预约。"),
        time: t2("Half to full day", "半天至一天"),
        tip: t2("Walk or cycle Su Causeway (苏堤) before 08:30 to beat tour groups. Take a hand-rowed wooden boat for the iconic view printed on China's ¥1 banknote.", "早上 8:30 前漫步或骑行苏堤避开人潮。乘摇橹船打卡 1 元人民币背面实景“三潭印月”。"),
      },
      {
        name: t2("Longjing Tea Village & Nine Creeks (Jiuxi)", "龙井村与九溪十八涧"),
        zh: "龙井村 · 九溪烟树",
        ticket: t2("Free", "免费"),
        booking: t2("No booking needed.", "无需预约。"),
        time: t2("3–4 h", "3–4 小时"),
        tip: t2("Take Didi to Longjing Village, sip fresh Dragon Well green tea overlooking terraced hills, then hike 4 km downhill along the shaded streams of Nine Creeks.", "打滴滴到龙井村品一杯明前龙井茶看梯田茶山，再沿林荫溪流徒步 4 公里下山穿过九溪十八涧。"),
      },
      {
        name: t2("Lingyin Temple & Feilai Feng", "灵隐寺与飞来峰"),
        zh: "灵隐寺",
        ticket: t2("Feilai Feng ¥45 + Lingyin Temple ¥30", "飞来峰 ¥45 + 灵隐寺 ¥30"),
        booking: t2("Buy on the day or 1 day ahead online; arrive before 08:30 on weekends.", "当天或提前 1 天网上购票；周末务必 8:30 前抵达。"),
        time: t2("2–3 h", "2–3 小时"),
        tip: t2("Centuries-old Buddhist cliff carvings and incense-filled halls—plus a famous vegetarian noodle hall inside the temple.", "千年摩崖石刻与古刹禅意，寺内十方苑素面非常值得一试。"),
      },
      {
        name: t2("Wuzhen Water Town (Day Trip)", "乌镇西栅（顺游一日游）"),
        zh: "乌镇西栅",
        ticket: t2("¥150", "¥150"),
        booking: t2("Buy online or at the gate.", "网上或现场购票。"),
        time: t2("Full day", "一整天"),
        tip: t2("About 1.5 h by direct bus or train+taxi from Hangzhou—stay until sunset when lantern-lit canals glow.", "距杭州约 1.5 小时车程，务必留到日落看灯笼倒映运河的夜景。"),
      },
    ],
    food: [
      { name: t2("Dongpo Pork", "东坡肉"), zh: "东坡肉", pinyin: "Dōngpō ròu", price: "¥30–60", note: t2("Slow-braised glazed pork belly in Shaoxing wine—melts in the mouth.", "绍兴黄酒慢炖的酱香五花肉，入口即化。") },
      { name: t2("Longjing Tea Shrimp", "龙井虾仁"), zh: "龙井虾仁", pinyin: "Lóngjǐng xiārén", price: "¥68–120", note: t2("Delicate river shrimp stir-fried with fragrant Dragon Well green tea leaves—completely non-spicy.", "嫩滑河虾仁配清香龙井茶叶，完全不辣。") },
      { name: t2("Pian'erchuan Noodles", "片儿川"), zh: "片儿川", pinyin: "Piàn'érchuān", price: "¥18–30", note: t2("Hangzhou's beloved noodle soup with bamboo shoots, pickled greens and sliced pork.", "杭州招牌面：冬笋、雪菜配瘦肉片，汤鲜爽口。") },
    ],
    gettingAround: [
      t2("Hangzhou is Alipay's hometown—open Alipay → Transport → Hangzhou Metro QR code to ride every metro line and bus (foreign credit cards cannot be tapped directly at gates).", "杭州是支付宝大本营——打开支付宝 → 出行 → 杭州地铁乘车码即可刷遍地铁公交（闸机暂不支持直接拍境外实体信用卡）。"),
      t2("45-minute bullet trains run every 15–20 minutes between Shanghai Hongqiao and Hangzhou East—an effortless day trip or 2-night stop.", "上海虹桥 ↔ 杭州东每 15–20 分钟一班高铁，最快 45 分钟直达，一日游或住两晚都极顺滑。"),
      t2("Weekend traffic around West Lake is heavily restricted—use the metro + shared bikes instead of taxis.", "周末西湖景区单双号限行且极堵，坐地铁配共享单车比打车快得多。"),
    ],
    transit240: t2(
      "Zhejiang: the whole province is allowed on 240-hour visa-free transit (Hangzhou, Wuzhen, Ningbo, Yiwu), and it connects seamlessly with Shanghai and Jiangsu. Entry/exit ports include Hangzhou Xiaoshan (HGH), Ningbo (NGB) and Wenzhou (WNZ).",
      "浙江：240 小时过境免签全省可活动（含杭州、乌镇、宁波、义乌），并可与上海、江苏无缝串联。适用口岸含杭州萧山（HGH）、宁波（NGB）、温州（WNZ）。"
    ),
    nearby: t2("Shanghai (45 min by bullet train), Suzhou (1.5 h), Wuzhen (1.5 h), Huangshan (1.5 h by train)", "上海（高铁 45 分钟）、苏州（1.5 小时）、乌镇（1.5 小时）、黄山（高铁 1.5 小时）"),
    faq: [
      { q: t2("Can I visit Hangzhou as a day trip from Shanghai?", "可以从上海去杭州一日游吗？"), a: t2("Yes! High-speed trains from Shanghai Hongqiao reach Hangzhou East in 45 minutes. Leave by 08:00 to fit West Lake, Longjing Tea Village and dinner before the evening train back.", "完全可以！上海虹桥到杭州东高铁仅 45 分钟。早上 8 点出发，一天足够逛西湖、龙井村并吃晚饭再坐高铁回上海。") },
      { q: t2("Can I tap my foreign Visa/Mastercard on the Hangzhou Metro?", "杭州地铁能直接拍外国信用卡吗？"), a: t2("No—use the Hangzhou Metro QR code inside Alipay → Transport (takes 30 seconds to activate) or buy a single-ride token at the station machine.", "暂不支持——请在支付宝 → 出行里开通杭州地铁乘车码（30 秒搞定），或在车站售票机买单程票。") },
      { q: t2("What is the best season to visit West Lake?", "什么季节去西湖最美？"), a: t2("Spring (Mar–May, willow blossoms and fresh Longjing tea harvest) and autumn (Sep–Nov, golden osmanthus scent and cool breezes). Summers (Jul–Aug) can be very hot.", "春季（3–5 月，桃红柳绿与明前龙井采摘）和秋季（9–11 月，满城桂花香且凉爽）。7–8 月较闷热。") },
    ],
  },

  /* ------------------------------------------------------------------ HARBIN */
  {
    id: "harbin",
    name: t4("Harbin", "哈尔滨", "ハルビン", "하얼빈"),
    zh: "哈尔滨",
    province: t2("Heilongjiang", "黑龙江"),
    image: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=1400&q=80",
    summary: t4(
      "China's Ice City: giant glowing castles at Harbin Ice & Snow World, Russian-era Central Street and Saint Sophia Cathedral. Read our -25°C survival tips for phone batteries & layering.",
      "中国冰城：哈尔滨冰雪大世界巨型发光冰城堡、俄式风情中央大街与圣索菲亚教堂。必看 -25°C 极寒生存指南：防冻手机贴暖宝宝与三层穿衣法。",
      "中国の氷都ハルビン：氷雪大世界の巨大氷城、中央大街、聖ソフィア大聖堂。-25℃対策（スマホ背面のカイロ・防寒レイヤリング）も完全収録。",
      "중국의 얼음 도시 하얼빈: 빙설대세계 초대형 얼음성, 중앙대가, 성 소피아 성당. 영하 25도 스마트폰 배터리 방전 방지(핫팩) 및 방한 생존 팁 포함."
    ),
    seoTitle: t4(
      "Harbin Ice Festival Survival Guide (2026): -25°C Gear, Ice & Snow World & HRB Airport",
      "哈尔滨冰雪大世界首访生存指南（2026）：-25°C 极寒防冻装备、中央大街与机场（HRB）",
      "ハルビン氷祭りサバイバルガイド（2026）：-25℃防寒対策・氷雪大世界・ハルビン空港",
      "하얼빈 빙등제·빙설대세계 가이드 (2026): 영하 25도 방한 준비물·중앙대가·공항"
    ),
    bestTime: t2("Late Dec – mid Feb (Ice Festival peak)", "12 月下旬–2 月中旬（冰雪季盛期）"),
    days: t2("2–3 days", "2–3 天"),
    budget: t2("¥450–850 / day", "每天 ¥450–850"),
    difficulty: 2,
    tapCardOnMetro: false,
    airports: [
      {
        code: "HRB",
        name: t2("Harbin Taiping International Airport", "哈尔滨太平国际机场"),
        distance: t2("About 38 km (45–60 min)", "约 38 公里（45–60 分钟）"),
        transfer: t2(
          "Airport Bus Line 3 goes directly to Central Street (¥20, ~55 min). Didi/taxi to Daoli / Central Street costs ¥100–140.",
          "机场大巴 3 号线直达中央大街（¥20，约 55 分钟）。打车或滴滴到道里区/中央大街约 ¥100–140。"
        ),
        trap: t2(
          "There is NO metro to HRB airport yet. In winter, put your parka, beanie and gloves in your carry-on bag so you can gear up BEFORE stepping outside the terminal into -20°C air.",
          "哈尔滨机场目前尚未通地铁。冬季务必把羽绒服、帽子和手套放在随身登机包里，走出航站楼面对 -20°C 寒风前先穿戴好。"
        ),
      },
    ],
    neighborhoods: [
      { name: t2("Central Street (Zhongyang Dajie) / Daoli", "中央大街 / 道里区"), zh: "中央大街", goodFor: t2("First-timers: walk to Saint Sophia Cathedral, Songhua River and Metro Line 2 straight to Ice & Snow World.", "首次来访者：步行可达圣索菲亚教堂、松花江，坐地铁 2 号线直达冰雪大世界。") },
      { name: t2("Sun Island / Songbei", "太阳岛 / 松北区"), zh: "松北区", goodFor: t2("Closest to Ice & Snow World and Snow Expo; newer resort hotels.", "紧邻冰雪大世界和雪博会，较新的度假酒店多。") },
    ],
    attractions: [
      {
        name: t2("Harbin Ice & Snow World", "哈尔滨冰雪大世界"),
        zh: "哈尔滨冰雪大世界",
        ticket: t2("About ¥328", "约 ¥328"),
        booking: t2("Book 3–7 days ahead on Trip.com (passport required). Runs roughly late Dec to mid-Feb depending on weather.", "凭护照提前 3–7 天在 Trip.com 购票。通常 12 月下旬至次年 2 月中旬开放（视气温而定）。"),
        time: t2("3–4 h", "3–4 小时"),
        tip: t2("Enter around 14:30 to see the crystal ice castles in daylight AND stay past 16:00 when every tower lights up at dusk. Take Metro Line 2 directly to Ice & Snow World station to skip freezing taxi queues.", "下午 14:30 左右入园，既能拍蓝天冰雕，又能看 16:00 亮灯的魔幻夜景。坐地铁 2 号线直达冰雪大世界站，避免寒风中苦等出租车。"),
      },
      {
        name: t2("Central Street (Zhongyang Dajie)", "中央大街"),
        zh: "中央大街",
        ticket: t2("Free", "免费"),
        booking: t2("No booking needed.", "无需预约。"),
        time: t2("2 h", "2 小时"),
        tip: t2("1.4 km cobblestone pedestrian street lined with 1900s Russian Baroque buildings. Eat a ¥5 Modern Popsicle (马迭尔冰棍) outdoors in -20°C—a Harbin rite of passage.", "1.4 公里百年面包石步行街，满街俄式巴洛克建筑。在 -20°C 室外啃一根 ¥5 的马迭尔冰棍是哈尔滨必做仪式。"),
      },
      {
        name: t2("Saint Sophia Cathedral", "圣索菲亚教堂"),
        zh: "圣索菲亚教堂",
        ticket: t2("Square free; interior ¥20", "广场免费；入内参观 ¥20"),
        booking: t2("Buy on the day.", "当天购票。"),
        time: t2("1 h", "1 小时"),
        tip: t2("Neo-Byzantine green onion-dome cathedral—magical when lit up during snowfall at night.", "新拜占庭风格绿色洋葱头穹顶教堂，雪夜亮灯时宛如童话。"),
      },
      {
        name: t2("Siberian Tiger Park & Sun Island Snow Expo", "东北虎林园与太阳岛雪博会"),
        zh: "东北虎林园 · 太阳岛",
        ticket: t2("Tiger Park ~¥130; Snow Expo ~¥198", "虎林园约 ¥130；雪博会约 ¥198"),
        booking: t2("Buy online or at the gate.", "网上或现场购票。"),
        time: t2("Half day", "半天"),
        tip: t2("Pair daytime giant snow sculptures at Sun Island with Ice & Snow World in the late afternoon.", "上午看太阳岛巨型雪雕，下午顺路直奔冰雪大世界。"),
      },
    ],
    food: [
      { name: t2("Guo Bao Rou (Crispy Sweet-and-Sour Pork)", "锅包肉"), zh: "锅包肉", pinyin: "Guōbāoròu", price: "¥45–68", note: t2("Harbin's iconic dish: paper-thin pork fried twice until shatteringly crisp, tossed in golden tangy-sweet sauce.", "哈尔滨头号名菜：外酥里嫩的炸猪里脊裹酸甜金黄芡汁，不辣且老少皆宜。") },
      { name: t2("Iron-Pot Stew (Tieguo Dun)", "东北铁锅炖"), zh: "铁锅炖（排骨/大鹅）", pinyin: "Tiěguō dùn", price: "¥100–180", note: t2("Hearty wood-fired stew of pork ribs or goose with cornmeal flatbreads baked right on the pot rim—ultimate -25°C warmer.", "柴火大铁锅炖排骨或大鹅，锅边贴玉米饼子，-25°C 极寒最爽暖身硬菜。") },
      { name: t2("Harbin Russian Cuisine & Modern Popsicle", "俄式西餐与马迭尔冰棍"), zh: "俄式红菜汤 · 马迭尔冰棍", pinyin: "Éshì xīcān · Mǎdié'ěr bīnggùn", price: "¥5–120", note: t2("Try borscht and braised beef in bread bowls at Huamei (华梅西餐厅) or Portman.", "在华梅或波特曼尝地道俄式红菜汤和罐焖牛肉。") },
    ],
    gettingAround: [
      t2("-25°C Winter Survival #1 — Phone Battery Rescue: iPhones and Android phones shut down in 10 minutes at -20°C. Stick a disposable adhesive heat pack (暖宝宝, ¥2 at any convenience store) directly onto the BACK of your phone case, and keep a 3C-certified power bank in your inner coat pocket.", "-25°C 极寒生存铁律 1 — 救活手机电量：零下 20 度时 iPhone/安卓手机 10 分钟就可能直接冻关机！去便利店买 2 元一片的“暖宝宝”直接贴在手机壳背面，并把带 3C 标识的充电宝揣在羽绒服内袋保温。"),
      t2("-25°C Winter Survival #2 — Touchscreen Gloves & Thermal Layering: wear 3 layers (merino/Heattech thermal base + fleece mid-layer + long windproof down parka), fleece-lined windproof pants, wool socks + anti-slip snow boots, ear-covering hat, and touchscreen gloves (plus a thick mitten shell over them—never pull bare fingers out for more than 20 seconds).", "-25°C 极寒生存铁律 2 — 触屏手套与三层穿衣法：遵循三层叠穿（保暖速干内衣 + 抓绒中层 + 长款防风羽绒服）、加绒防风裤、羊毛袜配防滑雪地靴、护耳雷锋帽，以及触屏手套（外加防风滑雪并指手套——光手掏出超过 20 秒就可能冻僵）。"),
      t2("Use Metro Line 2 (Alipay Transport QR code; foreign cards cannot be tapped directly) to reach Ice & Snow World and Sun Island—it is warm, fast, and avoids winter taxi shortages.", "坐地铁 2 号线（用支付宝出行乘车码；暂不支持直接拍境外实体卡）直达冰雪大世界和太阳岛——暖和准时，避开严寒打不到车的窘境。"),
    ],
    transit240: t2(
      "Heilongjiang: Harbin city administrative area only on 240-hour visa-free transit. Entry/exit port: Harbin Taiping International Airport (HRB). You can combine Harbin with Beijing (4.5 h bullet train) or Shanghai during your 240 hours.",
      "黑龙江：240 小时过境免签仅限哈尔滨市行政区域内活动。适用出入境口岸：哈尔滨太平国际机场（HRB）。240 小时内可乘高铁（4.5 小时）与北京或其他允许省市串联。"
    ),
    nearby: t2("Beijing (4.5 h by high-speed train), Yabuli Ski Resort (1.5 h by train — check 240h boundary), Snow Town / Xuexiang (5 h by road — outside 240h zone)", "北京（高铁 4.5 小时）、亚布力滑雪场（高铁 1.5 小时）、雪乡（车程 5 小时——不在 240 小时范围内）"),
    faq: [
      { q: t2("Why did my iPhone die at 70% battery in Harbin?", "为什么我的 iPhone 在哈尔滨 70% 电量突然关机？"), a: t2("Lithium-ion batteries lose voltage rapidly below -15°C. Stick an adhesive heat pack (暖宝宝) onto the back of your phone case and keep your phone in an inner jacket pocket between photos.", "锂电池在 -15°C 以下电压会骤降。把一片暖宝宝直接贴在手机壳背面，不拍照时放进羽绒服内兜保温即可解决。") },
      { q: t2("What should I wear for Harbin Ice & Snow World?", "去哈尔滨冰雪大世界该怎么穿？"), a: t2("Three-layer thermal system: merino/thermal base + fleece + long down parka, fleece-lined pants, wool socks with toe warmers inside anti-slip boots, ear-covering hat, scarf, and touchscreen gloves under thick mittens. Indoor restaurants and hotels are heated to 22–25°C, so wear layers you can peel off easily.", "三层穿衣法：保暖内衣 + 抓绒 + 长款羽绒服、加绒防风裤、羊毛袜配足贴与防滑靴、护耳帽、围巾和触屏手套套滑雪手套。室内暖气高达 22–25°C，穿方便穿脱的叠层最舒服。") },
      { q: t2("When is Harbin Ice & Snow World open?", "哈尔滨冰雪大世界每年什么时候开放？"), a: t2("Usually from around December 20 to mid-February each winter, depending on temperatures. Check exact opening dates before booking flights.", "通常每年 12 月 20 日前后至次年 2 月中旬开放（视当年气温而定），订机票前请确认当季开园日期。") },
    ],
  },
];

export function getCity(id: string) {
  return CITIES.find((c) => c.id === id);
}
