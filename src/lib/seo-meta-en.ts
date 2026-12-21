/**
 * SERP-optimized English <title> and <meta description> overrides keyed by canonical path
 * (without the /en prefix).
 *
 * Rules enforced:
 * - Raw title <= 52 chars so rendered `<title>` (`${title} | GoChina`, +10 chars) is <= 62 chars.
 * - Meta description 120–155 chars, complete natural sentences, front-loaded with verified keywords.
 * - Zero URL / slug / H1 / visible copy changes.
 */
export interface EnSeoMeta {
  title?: string;
  description?: string;
}

export const SEO_META_EN: Record<string, EnSeoMeta> = {
  // Hubs & core static pages
  "/": {
    title: "China Travel Guide 2026: Visa-Free, Alipay & eSIM",
    description:
      "Free 2026 China travel toolkit: 240h transit & 30-day visa checker, Alipay/WeChat Pay setup, roaming eSIM calculator, 12306 trains & 49-city metro maps.",
  },
  "/visa": {
    title: "China Visa & Entry Guide (2026): 30-Day & 240h",
    description:
      "50-country 30-day visa-free list, 240-hour transit rules across 65 ports, TIMATIC check-in card, Online Arrival Card & 24-hour police registration guide.",
  },
  "/money": {
    title: "Money, Alipay, eSIM & Tax Refund in China (2026)",
    description:
      "Link foreign Visa/Mastercard to Alipay & WeChat Pay, avoid ¥200 3% fees and ATM DCC traps, choose a roaming eSIM, and claim ~9% instant tax refunds.",
  },
  "/transport": {
    title: "China Transport (2026): Trains, Metros & Airports",
    description:
      "Book 12306 bullet trains with a passport, navigate 12 airports & 49-city HD metro maps, check CCC power bank rules, and use DiDi & AMap in China.",
  },
  "/cities": {
    title: "China Destinations & 27-Province Travel Guide",
    description:
      "Compare classic 7–14 day China rail routes, explore 12 first-timer city survival guides, browse 27 provinces, and check realistic daily budgets in USD.",
  },
  "/planner": {
    title: "China Itinerary Planner (2026): 3 to 14-Day Routes",
    description:
      "Build a day-by-day China trip in minutes: compare 3, 4, 5, 8, 12 & 14-day routes with realistic USD budgets, bullet-train links, and visa tips.",
  },
  "/updates": {
    title: "China Travel & Visa Policy Updates (2026–2028)",
    description:
      "Verified 2026–2028 China travel updates: 49-country visa-free extension to Dec 2028, 240h transit across 65 ports, Hainan 81-country list & CAAC CCC rules.",
  },
  "/for-agents": {
    title: "AI & Agent Access Guide (llms.txt & OpenAPI)",
    description:
      "Machine-readable access guide for AI agents and developers: llms.txt, llms-full.txt, JSON Feed, OpenAPI 3.1 spec, and canonical citation rules for GoChina.",
  },
  "/contact": {
    description:
      "Report an outdated China visa, metro, or ticket rule, suggest a new city guide, or contact the GoChinaDesk editorial team for corrections and partnerships.",
  },
  "/terms": {
    description:
      "Terms of use for GoChina (GoChinaDesk) travel guides, interactive calculators, 49-city metro maps, and downloadable offline Chinese show-cards.",
  },

  // 12 City Guides
  "/cities/beijing": {
    title: "Beijing Travel Guide (2026): Tickets, PEK & Metro",
    description:
      "Beijing first-timer guide: Forbidden City 7-day ticket booking, PEK vs PKX airport transfers, tap-card metro, Great Wall day trips & 240h transit rules.",
  },
  "/cities/shanghai": {
    title: "Shanghai Travel Guide (2026): PVG, Metro & Bund",
    description:
      "Shanghai first-timer guide: Bund skyline, French Concession, PVG vs SHA airports, Maglev & tap-card metro, plus easy bullet-train day trips to Suzhou.",
  },
  "/cities/chengdu": {
    title: "Chengdu Travel Guide (2026): Pandas, TFU & Metro",
    description:
      "Chengdu first-timer guide: Giant Panda Base tickets, TFU vs CTU airport transfers, spicy hotpot tips, Alipay metro QR & 240-hour Sichuan transit limits.",
  },
  "/cities/chongqing": {
    title: "Chongqing Guide (2026): Monorail, Hotpot & CKG",
    description:
      "Navigate China's 8D mountain city: Liziba Line 2 monorail, Hongyadong night views, CKG airport transfers, spicy hotpot tips & full 240h transit access.",
  },
  "/cities/guangzhou": {
    title: "Guangzhou Guide (2026): Canton Fair, CAN & Metro",
    description:
      "Guangzhou first-timer guide: dim sum & Canton Fair tips, Baiyun Airport (CAN) transfers, tap-to-ride foreign credit cards on the metro & Hong Kong HSR.",
  },
  "/cities/guilin": {
    title: "Guilin & Yangshuo Guide (2026): Li River & Rafts",
    description:
      "Plan Guilin & Yangshuo: karst peaks, Li River cruises, bamboo rafts, Longji rice terraces, airport transfers, and why small cash still matters locally.",
  },
  "/cities/hangzhou": {
    title: "Hangzhou Guide (2026): West Lake, HSR & Airport",
    description:
      "Visit misty West Lake, Longjing tea hills & Lingyin Temple—just 45 minutes by bullet train from Shanghai. Includes HGH airport and Alipay metro QR tips.",
  },
  "/cities/harbin": {
    title: "Harbin Ice Festival Guide (2026): Gear & Airport",
    description:
      "Survive Harbin at -25°C: Ice & Snow World tickets, Central Street, Saint Sophia Cathedral, HRB airport transfers, and phone battery cold-weather tips.",
  },
  "/cities/shenzhen": {
    title: "Shenzhen Guide (2026): HK Border, SZX & Metro",
    description:
      "Explore China's tech hub across from Hong Kong: Huaqiangbei markets, Futian/Luohu/West Kowloon borders, SZX airport transfers & tap-card metro.",
  },
  "/cities/xian": {
    title: "Xi'an Travel Guide (2026): Terracotta Army & Metro",
    description:
      "Xi'an first-timer guide: Terracotta Army Line 9 route, City Wall bike ride, Muslim Quarter noodles, Shaanxi History Museum 5-day booking & XIY airport.",
  },
  "/cities/yunnan": {
    title: "Lijiang & Dali Guide (2026): Trains & 240h Rules",
    description:
      "Explore Lijiang, Dali & Erhai Lake in Yunnan: Kunming airport & bullet trains, altitude tips, and 240h transit rules (only 9 Yunnan cities allowed).",
  },
  "/cities/zhangjiajie": {
    title: "Zhangjiajie Guide (2026): Tickets, Cable Car & DYG",
    description:
      "Plan Wulingyuan's Avatar pillars and Tianmen Mountain: cable car A/B/C lines, 3-day ticket booking, DYG airport transfers & full Hunan 240h access.",
  },

  // 35 In-Depth Guides
  "/guides/240-hour-transit": {
    title: "China 240-Hour Visa-Free Transit (2026): 65 Ports",
    description:
      "Complete 2026 China 240-hour (10-day) visa-free transit guide for US & 57-country passports: A-to-B-to-C routing, 24 provinces, 65 ports & TIMATIC card.",
  },
  "/guides/airports": {
    title: "Best Airport in China to Fly Into (2026 Guide)",
    description:
      "Compare China's 12 main arrival airports (PVG, PEK, PKX, CAN, TFU, HKG): exact downtown transfer times, CNY/USD fares, visa desks & layover traps.",
  },
  "/guides/alipay-wechat-pay": {
    title: "How to Pay in China (2026): Alipay & WeChat Pay",
    description:
      "Step-by-step 2026 setup for Alipay & WeChat Pay with foreign Visa/Mastercard: ¥200 zero-fee limit, 3% fee workaround, TenPayGo & Apple Pay tips.",
  },
  "/guides/arrival-immigration": {
    title: "China Airport Arrival Guide: Immigration & 12367",
    description:
      "What happens when you land in China: fingerprint kiosks, Online Arrival Card QR, customs rules, 24-hour police registration & 24/7 12367 hotline.",
  },
  "/guides/atm-cash-dcc": {
    title: "Best ATMs in China & Avoiding the DCC Cash Trap",
    description:
      "Which Chinese bank ATMs accept foreign Visa/Mastercard debit cards, 4-digit vs 6-digit PIN tips, how to avoid 5–8% DCC fees & how much cash to carry.",
  },
  "/guides/attraction-tickets": {
    title: "Book Forbidden City & China Tickets (2026 Guide)",
    description:
      "How foreigners book Forbidden City, Tiananmen Square, Terracotta Army & National Museum tickets: exact release times, passport entry & Trip.com tips.",
  },
  "/guides/bubble-tea-coffee": {
    title: "Order Bubble Tea & Coffee in China (2026 Guide)",
    description:
      "How foreigners order at Luckin Coffee, CHAGEE, HEYTEA & MIXUE via Alipay mini-programs—plus sweetness, ice-level Chinese terms & top drinks to try.",
  },
  "/guides/china-apostille-legalisation": {
    title: "Apostille for China (2026): Hague & Legalisation",
    description:
      "Plain-English 2026 guide to China's Hague Apostille vs 2-step Consular Legalisation for degrees, criminal checks, marriage certificates & e-Apostille.",
  },
  "/guides/china-entry-exit-laws-foreigners": {
    title: "China Laws for Tourists & Expats (2026 Rules)",
    description:
      "Essential Chinese Exit & Entry laws for foreigners: ¥500/day overstay fines, mandatory 24-hour police registration, carrying your passport & illegal work.",
  },
  "/guides/china-tourist-visa-l": {
    title: "China Tourist Visa (L) Guide (2026): COVA & Steps",
    description:
      "How to apply for a 2026 China Tourist (L) Visa (including 10-year US visas): COVA online form, document checklist, fingerprints, fees & processing time.",
  },
  "/guides/china-travel-scams": {
    title: "China Travel Scams (2026): Tea House & Fake Taxis",
    description:
      "China has very low violent crime, but tourist-area scams still target foreigners. Spot tea house scams, art students, cut-fruit weight traps & fake taxis.",
  },
  "/guides/daily-realities-culture-shock": {
    title: "China Culture Shock & Honest Downsides (2026)",
    description:
      "Honest guide to everyday friction in China: squat toilets without paper or soap, smoking, queue norms, giant malls, spicy food & how to handle them.",
  },
  "/guides/domestic-flights": {
    title: "China Power Bank CCC Rule & Domestic Flights 2026",
    description:
      "CAAC domestic flight rules for foreigners: why non-CCC overseas power banks get confiscated, 100Wh limits, baggage checks & where to buy a ¥79 CCC bank.",
  },
  "/guides/driving-in-china": {
    title: "Driving in China (2026): Temporary Permit Guide",
    description:
      "China does not accept International Driving Permits (IDP). Learn how foreigners get a legal ¥10 Temporary Driving Permit at airports with no road test.",
  },
  "/guides/essential-apps": {
    title: "Best Apps for Traveling in China (2026 List)",
    description:
      "Essential 2026 apps to install before flying to China: Alipay, WeChat, AMap Global, Apple Maps, Trip.com, Railway 12306 & Android Google Play warnings.",
  },
  "/guides/food-delivery-luggage": {
    title: "China Food Delivery & Luggage Shipping (2026)",
    description:
      "Order Meituan/Ele.me food delivery to hotels without a +86 Chinese phone number, plus ship suitcases hotel-to-hotel via SF Express for ¥40–80.",
  },
  "/guides/food-ordering-allergies": {
    title: "China Food Allergy & Ordering Guide (2026)",
    description:
      "Navigate peanut, shellfish, gluten, vegan & halal dining in China safely: hidden broths, QR table ordering, spicy levels & printable allergy show-cards.",
  },
  "/guides/high-speed-trains": {
    title: "China High-Speed Trains (2026): 12306 & Tickets",
    description:
      "Book Chinese bullet trains with a foreign passport: Railway 12306 vs Trip.com, 15-day release rule, 2nd/1st/Business seats, e-gates & suitcase limits.",
  },
  "/guides/hong-kong-to-mainland": {
    title: "Hong Kong to China Border Crossing Guide (2026)",
    description:
      "Cross from Hong Kong to Mainland China: West Kowloon HSR (eligible for 240h transit), Luohu/Futian/Shenzhen Bay crossings & HKG SkyPier ferry rules.",
  },
  "/guides/hotels-in-china": {
    title: "China Hotels for Foreigners (2026): Booking Tips",
    description:
      "Avoid hotel check-in refusal in China: why Trip.com beats Booking/Agoda for foreign-guest hotels, passport police registration & power-voltage tips.",
  },
  "/guides/internet-esim": {
    title: "Best eSIM for China vs China VPN (2026 Guide)",
    description:
      "Keep Google, WhatsApp, Instagram & ChatGPT working in China: why Singapore-routed roaming eSIMs beat VPNs, US eSIM-only iPhone tips & data estimates.",
  },
  "/guides/medications-customs-lost-phone": {
    title: "Medications, Customs & Lost Phone in China (2026)",
    description:
      "Critical China legal & emergency rules: ADHD/codeine prescription meds, zero-tolerance CBD/cannabis laws, CAAC drone registration & lost-phone recovery.",
  },
  "/guides/metro-didi-maps": {
    title: "Google Maps in China vs AMap, Apple Maps & DiDi",
    description:
      "Why Google Maps fails in China and what works instead: Apple Maps (iOS), AMap Global (Android), DiDi inside Alipay & foreign-card tap-to-ride metros.",
  },
  "/guides/no-chinese-phone-number": {
    title: "Do You Need a Chinese Phone Number (+86) in 2026?",
    description:
      "Can you travel China without a +86 SIM? Yes—for 95% of trips. Learn exact workarounds for Alipay, hotel Wi-Fi, food delivery, attractions & power banks.",
  },
  "/guides/online-arrival-card": {
    title: "China Online Arrival Card (NIA 12367) 2026 Guide",
    description:
      "Skip paper airport forms: how to file China's free NIA 12367 Online Arrival Card 24–72 hours before flight, QR screenshot tips & who is exempt.",
  },
  "/guides/safety-health": {
    title: "China Travel Safety, Pharmacies & 220V Plugs 2026",
    description:
      "Stay safe & healthy in China: 110/120/12367 emergency numbers, buying OTC pharmacy meds, 220V plug adapters, tap water safety & air-quality tips.",
  },
  "/guides/sending-money-to-china": {
    title: "How to Send Money to China (2026): Wise & Alipay",
    description:
      "Fastest, cheapest ways to send money to China via Wise direct to Alipay, WeChat Pay or UnionPay—plus how foreigners legally transfer RMB out of China.",
  },
  "/guides/shared-bikes": {
    title: "How Foreigners Use Shared Bikes in China (2026)",
    description:
      "Unlock HelloRide, Meituan & DiDi shared bikes in China for ¥1.5–2 per 30 min using Alipay or WeChat—plus white 'P' parking zone rules & fine appeals.",
  },
  "/guides/shopping-tax-refund": {
    title: "China ¥200 Tax Refund (2026): 9% Net & Alipay",
    description:
      "Claim ~9% net VAT back in China with the ¥200 minimum spend: instant in-store Refund-upon-Purchase via Alipay, July 2026 paperless rules & airport customs.",
  },
  "/guides/solo-travel-china": {
    title: "Solo Travel in China (2026): Safety, Food & Tips",
    description:
      "Honest solo travel guide for China: night safety, booking timed tickets solo, ordering meals without giant portions & exploring beyond Tier-1 cities.",
  },
  "/guides/special-visa-free": {
    title: "Hainan 30-Day, Cruise 15-Day & Tibet Permit 2026",
    description:
      "Special China entry rules beyond standard visa-free: Hainan 81-country 30-day visa-free, 15-day cruise entry, HK 144h tours & Tibet Travel Permits.",
  },
  "/guides/visa-free-countries": {
    title: "China Visa-Free Countries (2026–2028): Full List",
    description:
      "All 50 unilateral 30-day visa-free countries (49 extended to Dec 31, 2028), 29 mutual visa-free agreements, and 57 countries eligible for 240h transit.",
  },
  "/guides/what-to-pack-for-china": {
    title: "What to Pack for China (2026): Must-Bring List",
    description:
      "What you can't easily buy in China: deodorant, tampons, non-whitening sunscreen, US XL+/EU 45+ shoes, tissue packets, meds & open-jaw luggage strategy.",
  },
  "/guides/when-to-go": {
    title: "Best Time to Visit China (2026–2027) & Holidays",
    description:
      "Month-by-month China weather, ideal spring/autumn windows, and blackout holiday dates (Spring Festival, May 1–5, Oct 1–7) when trains & hotels sell out.",
  },
  "/guides/working-living-china-business-expats": {
    title: "China Work Visa (Z) & Expat Living Guide (2026)",
    description:
      "Practical 2026 guide for business travelers and expats in China: Z work visa, residence permit, opening a bank account, +86 SIM, tax & digital payments.",
  },

  // 17 Interactive Tools
  "/tools/allergy-card": {
    title: "Chinese Food Allergy & Drink Card Generator",
    description:
      "Build free full-screen Chinese food allergy, dietary & bubble-tea order cards (peanut, shellfish, gluten, vegan, halal, no cilantro) and save as PNG.",
  },
  "/tools/app-checker": {
    title: "WhatsApp, Google & Instagram in China? Checker",
    description:
      "Check which apps work in China in 2026 (WhatsApp, Google Maps, iMessage, Instagram, LINE, KakaoTalk, ChatGPT) and see the fastest roaming eSIM fix.",
  },
  "/tools/budget-estimator": {
    title: "China Trip Cost & Daily Budget Calculator (2026)",
    description:
      "Estimate your realistic 2026 China daily travel budget in USD, EUR, JPY, KRW or CNY across backpacker, mid-range & comfort tiers, cities and trains.",
  },
  "/tools/china-metro-maps": {
    title: "China Metro Maps (2026 HD): 49 Cities in English",
    description:
      "Zoomable bilingual HD subway maps for 49 Chinese cities (Shanghai, Beijing, Guangzhou, Shenzhen, Chengdu, Xi'an) with fares, airport lines & card tips.",
  },
  "/tools/chinese-dish-decoder": {
    title: "Chinese Dish Decoder: 64 Dishes & Order Cards",
    description:
      "Decode 64 tricky Chinese menu names (Rolling Donkey, Lion's Head, Ants Climbing a Tree), check hidden pork broth & offal, and save show-to-waiter PNGs.",
  },
  "/tools/crowd-calendar": {
    title: "China Crowd & Holiday Calendar (2026–2027)",
    description:
      "Check China's 2026–2027 public holidays, Golden Week blackout dates, and school breaks before booking flights, bullet trains, and Forbidden City tickets.",
  },
  "/tools/currency-converter": {
    title: "CNY to USD Converter (2026) & Alipay Fee Guide",
    description:
      "Convert Chinese Yuan (CNY) to USD, EUR, GBP, JPY & KRW instantly—plus see how the ¥200 Alipay/WeChat Pay 3% foreign-card fee affects your spend.",
  },
  "/tools/esim-calculator": {
    title: "China eSIM Data Calculator & Carrier 2FA Check",
    description:
      "Calculate your China roaming eSIM data pack, check US/Japan/Korea carrier roaming & bank SMS 2FA setup, and verify if your phone is SIM-unlocked.",
  },
  "/tools/packing-checklist": {
    title: "72-Hour China Pre-Flight Checklist Generator",
    description:
      "Generate a personalized China travel checklist based on your phone (iOS/Android), travel month & companions—Alipay, eSIM, arrival card & CCC battery.",
  },
  "/tools/payment-fee-calculator": {
    title: "Alipay & WeChat Pay Setup + ¥200 Fee Calculator",
    description:
      "Calculate exact Alipay & WeChat Pay foreign-card fees above ¥200, compare TenPayGo & UnionPay Nihao China, and follow step-by-step binding screenshots.",
  },
  "/tools/phrasebook": {
    title: "Essential Chinese Travel Phrases (Show-Cards)",
    description:
      "Tap any Chinese travel phrase for food, taxis, payment, shopping or emergencies to display giant Chinese text with pinyin full-screen to locals.",
  },
  "/tools/powerbank-airport": {
    title: "China Power Bank CCC Checker & 100Wh Calculator",
    description:
      "Check whether your power bank passes China's strict domestic flight CCC logo & 100Wh security rules before it gets confiscated—plus airport transfers.",
  },
  "/tools/rescue-cards": {
    title: "China Pharmacy Drug Lookup & 10 Emergency Cards",
    description:
      "Match symptoms to exact Chinese generic OTC pharmacy drug names and open 10 full-screen Chinese emergency show-cards for police, hospitals & lost phones.",
  },
  "/tools/tax-refund-calculator": {
    title: "China Tax Refund Calculator (2026): ¥200 Min",
    description:
      "Calculate your exact China departure tax refund (~9% net after 2% agency fee) from the ¥200 minimum spend—supports instant Alipay refund & paperless rules.",
  },
  "/tools/taxi-card": {
    title: "Chinese Taxi Address Card Generator (Save PNG)",
    description:
      "Create a high-contrast Chinese taxi card for your hotel, airport or station—pick one-tap city presets, show full-screen to drivers, or save offline PNG.",
  },
  "/tools/ticket-alarm": {
    title: "Forbidden City & China Ticket Release Alarm",
    description:
      "Convert Beijing 20:00 release times for Forbidden City, Tiananmen & top attractions into your local time zone, check closed days, and set a calendar alert.",
  },
  "/tools/visa-checker": {
    title: "China Visa-Free & 240-Hour Transit Checker 2026",
    description:
      "Check 30-day visa-free eligibility (50 countries) and verify A-to-China-to-C 240-hour transit routes across 65 ports & 24 provinces in 15 seconds.",
  },

  // 8 Policy Updates
  "/updates/240-hour-transit-65-ports-west-kowloon-update": {
    title: "China 240h Transit Update: 65 Ports & West Kowloon",
    description:
      "China expanded 240-hour (10-day) visa-free transit to 57 countries, 24 provinces & 65 ports—including Hong Kong West Kowloon HSR. Check new routing rules.",
  },
  "/updates/canton-fair-2027-spring-autumn-dates-visa": {
    title: "2027 Canton Fair Dates, Visa-Free Entry & Metro",
    description:
      "2027 Spring (141st) & Autumn (142nd) Canton Fair Phase 1–3 dates in Guangzhou, 30-day visa-free business entry for 50 countries & Pazhou Metro Line 8.",
  },
  "/updates/china-200-rmb-paperless-tax-refund-2026": {
    title: "China ¥200 Tax Refund & Paperless Rules (2026)",
    description:
      "China cut its tax-refund minimum from ¥500 to ¥200, expanded instant in-store Refund-upon-Purchase nationwide & added paperless customs under ¥10,000.",
  },
  "/updates/china-30-day-visa-free-extended-2026-2027": {
    title: "China 30-Day Visa-Free Extended to Dec 31, 2028",
    description:
      "China's MFA officially extended 30-day unilateral visa-free entry for 49 countries (incl. UK, Canada, France, Germany, Japan & Korea) through Dec 31, 2028.",
  },
  "/updates/china-apostille-consular-legalisation-rules": {
    title: "China Apostille & Legalisation MFA Rules (2026)",
    description:
      "Official China MFA framework for foreign public documents: 1-step Hague Apostille vs 2-step Consular Legalisation, e-Apostille & online verification.",
  },
  "/updates/china-domestic-flight-ccc-powerbank-rule": {
    title: "China Power Bank CCC Rule (Dec 2026 CAAC Draft)",
    description:
      "CAAC's Dec 2026 draft proposes expanding strict CCC power bank checks to international flights & banning in-flight charging. See current 2026–2027 rules.",
  },
  "/updates/china-online-arrival-card-nia-12367-launch": {
    title: "China NIA 12367 Online Arrival Card (2026 Update)",
    description:
      "Skip the paper blue arrival slip at Chinese airports: file China's official NIA 12367 Online Arrival Card 24–72h before arrival and save your QR code.",
  },
  "/updates/hainan-visa-free-expanded-81-countries-2026": {
    title: "Hainan Visa-Free Expanded to 81 Countries (2026)",
    description:
      "From Dec 18, 2026, China's NIA added 20 new countries to Hainan's 30-day visa-free list (81 dedicated / 108 total) plus 6 Free Trade Port entry measures.",
  },

  // 8 Programmatic Country Visa Pages
  "/visa/us": {
    title: "China Visa for US Citizens (2026): 240h Transit",
    description:
      "US passport holders aren't on China's 30-day list, but CAN stay up to 240 hours (10 days) visa-free on an A → China → C transit route across 65 ports.",
  },
  "/visa/uk": {
    title: "China Visa for UK Citizens (2026–2028): 30 Days",
    description:
      "UK ordinary passport holders enjoy 30-day unilateral visa-free entry to China (officially extended through Dec 31, 2028) for tourism, business & transit.",
  },
  "/visa/canada": {
    title: "China Visa for Canadians (2026–2028): 30 Days",
    description:
      "Canadian ordinary passport holders enjoy 30-day unilateral visa-free entry to China (extended through Dec 31, 2028) for tourism, family & business trips.",
  },
  "/visa/australia": {
    title: "China Visa Australia (2026–2028): 30-Day Free",
    description:
      "Australian passport holders get 30-day unilateral visa-free entry to China through Dec 31, 2028 for tourism, business, family visits & transit.",
  },
  "/visa/germany": {
    title: "China Visa Germany (2026–2028): 30-Day Free",
    description:
      "German ordinary passport holders enjoy 30-day visa-free entry to China through Dec 31, 2028 for tourism, Canton Fair business trips & family visits.",
  },
  "/visa/japan": {
    title: "China Visa-Free for Japanese Citizens (2026–2028)",
    description:
      "Japanese ordinary passport holders can visit China visa-free for up to 30 days (extended through Dec 31, 2028)—check arrival card & boarding docs.",
  },
  "/visa/korea": {
    title: "China Visa-Free for Koreans (2026–2028): 30 Days",
    description:
      "South Korean ordinary passport holders enjoy 30-day visa-free entry to China through Dec 31, 2028—check direct round-trip rules, arrival card & tips.",
  },
  "/visa/singapore": {
    title: "China Visa-Free for Singaporeans (2026): 30 Days",
    description:
      "Singapore citizens enjoy permanent 30-day mutual visa-free entry to China (up to 90 days in any 180-day period) for tourism, business & family visits.",
  },

  // 8 Programmatic Bullet Train Routes
  "/trains/beijing-shanghai": {
    title: "Beijing to Shanghai Bullet Train (2026): 4.5h HSR",
    description:
      "Ride China's 350 km/h Fuxing bullet train from Beijing South to Shanghai Hongqiao in 4h 18m. Compare 2nd/1st/Business Class fares & 12306 booking.",
  },
  "/trains/beijing-xian": {
    title: "Beijing to Xi'an Bullet Train (2026): 4h 11m HSR",
    description:
      "Reach Xi'an from Beijing West in 4h 11m by high-speed train (plus overnight D-sleeper options). Check 2026 fares, stations & foreign passport boarding.",
  },
  "/trains/chengdu-chongqing": {
    title: "Chengdu to Chongqing Bullet Train (2026): 1h HSR",
    description:
      "Travel from Chengdu East to Chongqing North/Shapingba in just 62 minutes with trains every 10–15 min. Compare 2026 fares, stations & passport e-gates.",
  },
  "/trains/guangzhou-guilin": {
    title: "Guangzhou to Guilin Bullet Train (2026): 2.5h HSR",
    description:
      "Ride the bullet train from Guangzhou South to Guilin or Yangshuo in 2h 15m–2h 40m. Check 2026 seat fares, station choices & foreigner booking steps.",
  },
  "/trains/hong-kong-guangzhou": {
    title: "Hong Kong to Guangzhou Train (2026): 47-Min HSR",
    description:
      "Travel Hong Kong West Kowloon to Guangzhou South in 47 minutes with co-located border control inside West Kowloon Station. Check 2026 fares & rules.",
  },
  "/trains/hong-kong-shenzhen": {
    title: "Hong Kong to Shenzhen Train (2026): 14-Min HSR",
    description:
      "Zip from Hong Kong West Kowloon to Shenzhen Futian in 14 minutes (or Shenzhen North in 18 min) with one-stop immigration—plus MTR Lo Wu comparison.",
  },
  "/trains/shanghai-hangzhou": {
    title: "Shanghai to Hangzhou Bullet Train (2026): 45 Min",
    description:
      "Shanghai Hongqiao to Hangzhou East takes 45 minutes with trains every 10–15 min—China's easiest bullet-train day trip to West Lake & tea hills.",
  },
  "/trains/shanghai-suzhou": {
    title: "Shanghai to Suzhou Bullet Train (2026): 25 Min",
    description:
      "Reach Suzhou's classical gardens from Shanghai in just 25 minutes by bullet train. Compare Shanghai Station vs Hongqiao, 2026 fares & metro transfers.",
  },

  // 8 Programmatic City Metro Pages
  "/metro/beijing": {
    title: "Beijing Subway Map & Guide (2026 HD): 27 Lines",
    description:
      "Ride Beijing's 27-line subway in 2026: tap foreign Visa/Mastercard directly at gates, take PEK/PKX Airport Express, and check fares & tourist lines.",
  },
  "/metro/shanghai": {
    title: "Shanghai Metro Map & Guide (2026 HD): 20 Lines",
    description:
      "Navigate Shanghai's 20-line metro in 2026: tap foreign Visa/Mastercard directly, ride the Maglev or Line 2 from PVG/SHA, and check fares & transfers.",
  },
  "/metro/chengdu": {
    title: "Chengdu Metro Map & Guide (2026 HD): 16 Lines",
    description:
      "Navigate Chengdu's 16-line metro in 2026: Line 3 to the Giant Panda Base, Line 18 express from Tianfu Airport (TFU), and 10-second Alipay Metro QR.",
  },
  "/metro/chongqing": {
    title: "Chongqing Metro & Monorail Map (2026 HD English)",
    description:
      "Ride Chongqing's sky-high monorails & subways: Line 2 through Liziba building, Lines 1/6 to Jiefangbei & Hongyadong, and Line 10 from CKG Airport.",
  },
  "/metro/guangzhou": {
    title: "Guangzhou Metro Map & Guide (2026 HD): 16 Lines",
    description:
      "Navigate Guangzhou's 16-line metro in 2026: tap foreign Visa/Mastercard at gates, take Line 3 from Baiyun Airport (CAN) & Line 8 to Canton Fair.",
  },
  "/metro/hangzhou": {
    title: "Hangzhou Metro Map & Guide (2026 HD): 12 Lines",
    description:
      "Navigate Hangzhou's 12-line metro: Line 1 direct to West Lake (Longxiangqiao), Line 19 Airport Express from Xiaoshan (HGH) & Hangzhou East HSR.",
  },
  "/metro/shenzhen": {
    title: "Shenzhen Metro Map & Guide (2026 HD): 17 Lines",
    description:
      "Ride Shenzhen's 17-line metro in 2026: tap foreign cards at gates, connect directly to HK borders (Futian/Luohu/West Kowloon), Huaqiangbei & SZX.",
  },
  "/metro/xian": {
    title: "Xi'an Metro Map & Guide (2026 HD): Line 9 & Bell",
    description:
      "Explore Xi'an by metro in 2026: Line 2 to Bell Tower & Xi'an North HSR, Line 4 to Giant Wild Goose Pagoda & Line 9 to Terracotta Warriors shuttle.",
  },
};
