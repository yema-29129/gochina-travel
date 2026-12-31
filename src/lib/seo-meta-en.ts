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
  "/food": { title: "China Regional Food: 25 Provinces & 119 Dishes", description: "Explore 119 authentic regional Chinese dishes across 25 provinces. Filter by diet, save favorites, and show Mandarin order cards. Check prices on local menus." },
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
    title: "Contact GoChinaDesk — Corrections & Inquiries",
    description:
      "Report an outdated China visa, metro, or ticket rule, suggest a new city guide, or contact the GoChinaDesk editorial team for corrections and partnerships.",
  },
  "/terms": {
    title: "Terms of Use — GoChinaDesk Travel Guides & Tools",
    description:
      "Terms of use for GoChina (GoChinaDesk) travel guides, interactive calculators, 49-city metro maps, and downloadable offline Chinese show-cards.",
  },
  "/privacy": {
    title: "Privacy Policy — GoChinaDesk Data & AdSense Info",
    description:
      "How GoChinaDesk handles local browser storage, cookies, Google Analytics, Google AdSense advertising, and your GDPR/CCPA privacy rights.",
  },
  "/disclaimer": {
    title: "Editorial Disclaimer & Affiliate Policy (2026)",
    description:
      "Read GoChinaDesk's editorial independence policy, official Chinese source verification standards (MFA, NIA, CAAC, 12306), and affiliate disclosure.",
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
    title: "Order Bubble Tea in China + Free Chinese Card",
    description:
      "Order Luckin, CHAGEE, HEYTEA & MIXUE with zero Chinese: free printable Bubble Tea Chinese Ordering Card (sugar/ice levels) + Alipay mini-program guide.",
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
    title: "China Arrival Card 2026: Step-by-Step + NIA QR",
    description:
      "Fill out China's official NIA 12367 Online Arrival Card in 3 mins: exact 24–72h timing rules, free pre-flight checklist, QR screenshot tips & visa checker.",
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
    title: "China ¥200 Tax Refund Rules (2026): Step-by-Step",
    description:
      "2026 China departure tax refund rules: ¥200 minimum spend, ~9% net back, instant Alipay in-store refund, paperless customs under ¥10,000 + free calculator.",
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
    title: "CNY to USD Converter (2026): Live Rate + 3% Fee",
    description:
      "Convert Chinese Yuan (CNY) to USD, EUR, GBP, JPY & KRW live—plus compare Alipay/WeChat 3% foreign-card fees over ¥200 and avoid 5–8% ATM DCC markups.",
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
    title: "¥200 China Tax Refund Calculator (2026): Net Back",
    description:
      "Free 2026 China tax refund calculator: enter your RMB spend (¥200+ min) to see 11% VAT, 2% agency fee, exact ~9% net payout in USD/KRW/JPY & Alipay rules.",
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

/**
 * Handcrafted high-CTR native CJK overrides for priority GSC / Bing blue-ocean pages
 * (strictly <= 32 CJK chars raw title, zero literal machine translation).
 */
export const SEO_META_CJK: Partial<Record<"zh" | "ja" | "ko", Record<string, EnSeoMeta>>> = {
  zh: {
    "/food": {title:"中国 25 省必吃美食图鉴：119 道地方菜",description:"按省份探索 119 道地道中国地方菜，按菜类与忌口筛选，收藏打卡并向服务员展示中文点菜卡。请以店内明码标价为准。"},
    "/contact": {
      title: "联系 GoChinaDesk｜纠错反馈与商务合作",
      description:
        "反馈中国签证、地铁票价或景区放票规则变化，建议新增中国城市攻略，或联系 GoChinaDesk 编辑部进行内容核验与商务合作。",
    },
    "/privacy": {
      title: "隐私政策｜GoChinaDesk 数据与广告隐私说明",
      description:
        "了解 GoChinaDesk 如何处理浏览器本地存储、Cookie、Google Analytics 与 Google AdSense 广告隐私，以及您的 GDPR/CCPA 权利。",
    },
    "/terms": {
      title: "使用条款｜GoChinaDesk 旅行指南与免费工具",
      description:
        "查阅使用 GoChinaDesk 中国自由行指南、17 个免费交互计算器、49 城高清地铁图及离线中文展示卡的服务条款与免责范围。",
    },
    "/disclaimer": {
      title: "免责声明与联盟披露｜GoChinaDesk 编辑独立性",
      description:
        "查看 GoChinaDesk 官方信息核验说明（外交部/移民局/民航局/12306）、编辑独立性原则及联盟推广链接透明披露声明。",
    },
    "/guides": {
      title: "2026 外国人来华实用指南大全（35 篇实测攻略）",
      description:
        "35 篇外国人赴华自由行实测攻略集中索引：覆盖 30 天免签、240 小时过境、支付宝微信绑外卡、eSIM、12306 高铁、点餐防坑与退税。",
    },
    "/tools": {
      title: "17 个免费中国旅行工具与离线中文卡大全（2026）",
      description:
        "汇总 17 款专为来华国际旅客打造的免费在线工具：免签 240h 检查器、支付宝手续费计算器、49 城地铁图、过敏卡、打车卡与退税计算器。",
    },
    "/for-agents": {
      title: "AI 与大模型 Agent 接入指南（llms.txt / OpenAPI）",
    },
    "/tools/taxi-card": {
      title: "中国出租车全屏中文地址卡生成器（2026 离线存图）",
      description:
        "输入酒店或景点中文地址，一键生成高对比度全屏出租车展示卡，内置北上广深等机场地标预设，支持离线保存 PNG 图片直接给司机看。",
    },
    "/tools/currency-converter": {
      title: "人民币汇率换算器 2026｜附支付宝 3% 手续费对比",
      description:
        "实时换算人民币（CNY）与美元、欧元、英镑、日元、韩元汇率，可自定义银行汇率，并同步测算支付宝/微信单笔超 ¥200 的 3% 外卡手续费。",
    },
    "/tools/phrasebook": {
      title: "中国旅行必备中文短语全屏卡（2026 附拼音发声）",
      description:
        "精选点餐、打车、支付拆单、购物与紧急求助必备中英文短语，点击任意卡片即刻全屏放大展示给中国店员或司机，支持离线随身使用。",
    },
    "/tools/rescue-cards": {
      title: "中国药店常见病购药指南 + 10 张全屏应急求助卡",
      description:
        "按发烧、肠胃不适、过敏等症状快速匹配中国药店常见非处方药中文名，并内置 10 张医院、报警、丢手机全屏中文求助展示卡。",
    },
    "/tools/packing-checklist": {
      title: "来华出发前 72 小时个性化行前清单生成器（2026）",
      description:
        "根据您的手机系统（iOS/Android）、出行月份与同行人员，自动生成专属赴华 72 小时准备清单（支付宝、eSIM、入境卡、CCC 充电宝）。",
    },
    "/tools/ticket-alarm": {
      title: "故宫与中国景点放票时间换算闹钟（2026 时区同步）",
      description:
        "将北京时间 20:00 故宫、国博、兵马俑等热门景区放票时刻自动换算为您所在时区，核查周一闭馆日与黄金周高峰，一键添加日历提醒。",
    },
    "/tools/allergy-card": {
      title: "免费中文食物过敏卡与奶茶点单卡生成器（离线 PNG）",
      description:
        "一键生成厨师与店员一眼看懂的大字全屏中文过敏忌口卡（花生/麸质/海鲜/素食/不要香菜）与奶茶甜度冰度点单卡，支持保存离线 PNG 图片。",
    },
    "/tools/china-metro-maps": {
      title: "全国 49 城高清中英文地铁线路图大全（2026 最新）",
      description:
        "一站式缩放查看北京、上海、广州、深圳、成都、西安等中国 49 城高清中英文地铁图，附机场线换乘、票价区间及境外银行卡直接拍闸清单。",
    },
    "/cities/beijing": {
      title: "北京首次自由行生存指南（2026）：门票、机场与地铁",
      description:
        "2026 北京首访实战攻略：故宫提前 7 天抢票与周一闭馆提醒、首都/大兴双机场进城交通、地铁外卡拍闸、长城一日游及 240h 过境范围。",
    },
    "/trains/beijing-xian": {
      title: "2026 北京到西安高铁指南：4 小时复兴号票价与动卧",
      description:
        "从北京西站乘复兴号最快 4 小时 11 分直达西安北站看兵马俑（另含夕发朝至动卧对比），附 2026 二等/一等/商务座票价及外籍护照刷证进站流程。",
    },
    "/guides/shared-bikes": {
      title: "外国人骑共享单车2026：无大陆手机号绑卡实测避坑",
      description:
        "没有中国+86手机号也能骑哈啰、美团、青桔共享单车！2026实测支付宝/微信绑海外护照与外卡开锁、白线P区停放防扣费与申诉攻略，附手续费计算器。",
    },
    "/guides/alipay-wechat-pay": {
      title: "支付宝微信绑外卡2026：海外护照免3%手续费实测",
      description:
        "无大陆银行卡/手机号也能用！2026实测支付宝与微信绑定海外Visa/Mastercard图解、单笔200元免3%手续费拆单技巧，内置实时手续费计算器。",
    },
    "/guides/online-arrival-card": {
      title: "中国电子入境卡2026：提前几天填+官方NIA扫码教程",
      description:
        "2026中国NIA 12367网上入境卡3分钟填报教程：最早提前3个月（建议起飞前24–72小时）、离线二维码截图过边检实测与行前自查清单。",
    },
    "/guides/shopping-tax-refund": {
      title: "中国离境退税2026：满200元即买即退9%实操+计算器",
      description:
        "2026中国离境退税新政：起退点降至200元、实际到手约9%、支付宝即买即退与1万元以下无纸化海关核验流程，内置免费退税计算器。",
    },
    "/tools/tax-refund-calculator": {
      title: "中国离境退税计算器2026：满200元秒算9%到手金额",
      description:
        "免费2026中国退税计算器：输入消费人民币（200元起退），一键算出11%增值税、2%代理费与约9%实际到手退税额，支持美元/日元/韩元换算。",
    },
    "/guides/bubble-tea-coffee": {
      title: "中国点奶茶咖啡攻略2026：瑞幸霸王茶姬+点单中文卡",
      description:
        "不懂中文也能点瑞幸、霸王茶姬、喜茶与蜜雪冰城：附免费全屏中文奶茶点单卡（甜度/冰度一键生成）与支付宝小程序点单截图指南。",
    },
  },
  ko: {
    "/food": {title:"중국 25개 지역 대표 미식 119가지",description:"중국 25개 지역의 대표 음식 119가지를 식단별로 찾아 기록하고 중국어 주문 카드를 보여주세요. 가격은 매장 메뉴에서 확인하세요."},
    "/contact": {
      title: "문의하기｜GoChinaDesk 오류 제보 및 제휴 안내",
      description:
        "변경된 중국 비자·지하철·티켓 규정 제보, 신규 중국 도시 가이드 요청, 광고 및 비즈니스 제휴 문의를 GoChinaDesk 편집팀에 보내실 수 있습니다.",
    },
    "/privacy": {
      title: "개인정보 처리방침｜GoChinaDesk 데이터·광고 정책",
      description:
        "GoChinaDesk의 브라우저 로컬 저장소, 쿠키, Google Analytics, Google AdSense 광고 정책 및 GDPR/CCPA 개인정보 보호 권리를 안내합니다.",
    },
    "/terms": {
      title: "이용약관｜GoChinaDesk 중국 여행 가이드·무료 도구",
      description:
        "GoChinaDesk의 중국 여행 가이드, 17가지 무료 계산기, 49개 도시 고화질 지하철 노선도 및 오프라인 중국어 카드 이용약관을 확인하세요.",
    },
    "/disclaimer": {
      title: "면책조항 및 제휴 고지｜GoChinaDesk 검증 기준",
      description:
        "중국 외교부·NIA·CAAC·12306 공식 공지 기반 정보 검증 원칙, 편집 독립성 및 제휴 링크 투명 공개 정책을 안내합니다.",
    },
    "/tools/taxi-card": {
      title: "중국 택시 중국어 주소 카드 생성기 (PNG 오프라인 저장)",
      description:
        "호텔·공항·기차역의 중국어 주소를 입력하거나 인기 프리셋을 선택해 택시 기사님께 바로 보여주는 전체화면 카드를 만들고 PNG로 저장하세요.",
    },
    "/tools/allergy-card": {
      title: "중국어 알레르기·고수 빼기·음료 주문 카드 (PNG 저장)",
      description:
        "땅콩·갑각류·글루텐 알레르기와 고수·향신료 제외, 밀크티·아이스 아메리카노 주문까지 현지 직원에게 바로 보여주는 전체화면 중국어 카드를 무료 생성.",
    },
    "/tools/china-metro-maps": {
      title: "중국 지하철 노선도 2026 HD (49개 도시)",
      description:
        "상하이·베이징·광저우·선전·청두·시안 등 중국 49개 도시 고화질(HD) 확대 지하철 노선도. 공항철도, 원화 환산 요금, 해외카드 태그 승차 여부를 한눈에 확인.",
    },
    "/guides/shopping-tax-refund": {
      title: "중국 200위안 택스리펀 2026: 9% 즉시환급",
      description:
        "2026 중국 출국 택스리펀 완벽 정리: 최소 200위안부터 실수령 약 9% 환급, 알리페이 매장 즉시환급, 1만 위안 이하 무서류 세관 통과 + 무료 환급 계산기.",
    },
    "/tools/tax-refund-calculator": {
      title: "중국 택스리펀 계산기 2026 (200위안·9% 환급)",
      description:
        "중국 쇼핑 금액(200위안 이상)을 입력하면 11% 부가세·2% 수수료·실수령 9% 환급액을 원화(KRW)로 즉시 계산합니다. 알리페이 즉시환급 조건 포함.",
    },
    "/guides/online-arrival-card": {
      title: "중국 온라인 입국카드 2026｜며칠 전·작성법",
      description:
        "중국 공식 NIA 12367 온라인 입국카드 3분 작성법: 출발 24~72시간 전 추천(최대 3개월 전 가능), QR 스크린샷 오프라인 사용법과 출국 전 체크리스트.",
    },
    "/guides/bubble-tea-coffee": {
      title: "중국 밀크티·커피 주문법 2026 + 중국어 카드",
      description:
        "루이싱커피·패왕차희·헤이티·미쉐빙청 주문 완벽 가이드: 당도·얼음 선택용 무료 전체화면 중국어 음료 주문 카드와 알리페이 미니프로그램 사용법.",
    },
  },
  ja: {
    "/food": {title:"中国25地域・郷土料理119品ガイド",description:"中国25地域の郷土料理119品を食事制限で探して記録し、中国語の注文カードを表示。価格は店頭メニューで確認してください。"},
    "/contact": {
      title: "お問い合わせ｜GoChinaDesk 情報修正・提携窓口",
      description:
        "中国のビザ・地下鉄・チケット規定の変更報告、新しい都市ガイドのリクエスト、広告・提携のご相談はこちらから編集部へご連絡いただけます。",
    },
    "/privacy": {
      title: "プライバシーポリシー｜GoChinaDesk 広告・データ管理",
      description:
        "GoChinaDeskにおけるブラウザ保存（localStorage）、Cookie、Google Analytics、Google AdSense広告およびGDPR・CCPA権利の方針をご案内します。",
    },
    "/terms": {
      title: "利用規約｜GoChinaDesk 中国旅行ガイド＆無料ツール",
      description:
        "GoChinaDeskが提供する中国旅行ガイド、17種類の無料計算ツール、全国49都市地下鉄路線図、オフライン中国語提示カードの利用規約です。",
    },
    "/disclaimer": {
      title: "免責事項・アフィリエイト開示｜GoChinaDesk 編集方針",
      description:
        "中国外交部・NIA・CAAC・12306公式発表に基づく情報検証基準、編集の独立性、およびアフィリエイトリンクの透明な開示方針を説明します。",
    },
    "/guides": {
      title: "2026年中国旅行ガイド一覧（35本の実践マニュアル）",
      description:
        "日本人の30日ビザ免除・アリペイ設定・中国eSIM・新幹線12306・地下鉄・グルメ・免税まで、初めての中国旅行に必要な35本の実践ガイドを一覧で網羅。",
    },
    "/tools/currency-converter": {
      title: "人民元→日本円レート計算機 2026｜3%手数料比較",
      description:
        "人民元（CNY）と日本円（JPY）・米ドルをリアルタイム換算（1元≒約21円表示）。アリペイ200元超の3%手数料やクレジットカード為替レート比較にも対応。",
    },
    "/tools/taxi-card": {
      title: "中国タクシー中国語住所カード作成（画像PNG保存）",
      description:
        "ホテルや主要空港・観光地の中国語住所をワンタップ選択または入力し、タクシー運転手に見せやすい特大中国語カードを作成。オフラインPNG保存対応。",
    },
    "/tools/packing-checklist": {
      title: "中国旅行 出発72時間前チェックリスト自動作成（2026）",
      description:
        "iPhone/Android・渡航月・同行者を選ぶだけで、アリペイ設定・中国eSIM・オンライン入国カード・CCCモバイルバッテリー等の準備リストを自動生成。",
    },
    "/tools/phrasebook": {
      title: "中国旅行の必須中国語フレーズ集（全画面提示カード）",
      description:
        "食事注文・タクシー・200元分割決済・買い物・緊急時にそのまま使える中国語フレーズ集。タップ1つで特大中国語と読み方を全画面表示できます。",
    },
    "/tools/tax-refund-calculator": {
      title: "中国200元免税計算機 2026｜手取り9%を日本円で即試算",
      description:
        "中国での1店舗購入額（200元〜）を入力するだけで、11%還付・2%手数料・手取り約9%の実質還付額を日本円整数で即計算。アリペイ即時還付にも対応。",
    },
    "/tools/allergy-card": {
      title: "中国語アレルギーカード＆タピオカ注文カード（PNG保存）",
      description:
        "そば・ピーナッツ・甲殻類・パクチー抜き等のアレルギー提示カードや、タピオカミルクティーの甘さ・氷指定カードを無料作成＆オフラインPNG保存。",
    },
    "/tools/rescue-cards": {
      title: "中国薬局の市販薬早見表＆10種類の緊急中国語カード",
      description:
        "発熱・腹痛・酔い止め等の症状から中国薬局で見せる一般薬名を検索。さらに病院・警察・スマホ紛失時に使える10種類の全画面レスキューカード付き。",
    },
    "/tools/visa-checker": {
      title: "中国ビザ免除・240時間トランジット診断ツール（2026）",
      description:
        "日本パスポートの30日ビザ免除条件やA→中国→Cの240時間トランジット対象65口岸・滞在可能24省・正確な最終出国期限を15秒で自動判定します。",
    },
    "/trains/shanghai-suzhou": {
      title: "上海〜蘇州 新幹線ガイド 2026｜最短25分・料金・駅",
      description:
        "上海駅から蘇州駅まで高速鉄道で最短25分・約800円。拙政園や平江路の日帰りモデルコース、上海駅と虹橋駅の選び方、パスポート自動改札乗車を解説。",
    },
    "/metro/beijing": {
      title: "北京地下鉄 路線図 2026 HD｜乗り方・クレカ決済",
      description:
        "2026年最新版・北京地下鉄全27路線の高画質(HD)路線図＆乗り方。海外Visa/Mastercardタッチ決済、首都・大興空港線の円換算運賃、故宮アクセスを解説。",
    },
    "/metro/shanghai": {
      title: "上海地下鉄 路線図 2026 HD｜リニア・クレカ決済",
      description:
        "2026年最新版・上海地下鉄全20路線の高画質(HD)路線図＆乗り方。浦東空港リニア・2号線、海外クレカタッチ乗車、外灘・ディズニーへの最短ルートを解説。",
    },
    "/metro/shenzhen": {
      title: "深セン地下鉄 路線図 2026 HD｜香港越境・乗り方",
      description:
        "2026年最新版・深セン地下鉄全17路線の高画質(HD)路線図＆乗り方。香港西九龍・羅湖・福田口岸の接続、華強北、宝安空港線、海外クレカタッチ対応を解説。",
    },
    "/guides/online-arrival-card": {
      title: "中国オンライン入国カード 2026｜何日前から・手順",
      description:
        "中国公式NIA 12367オンライン入国カードの登録手順：出発24〜72時間前推奨（最大3か月前から可）、QRスクショのオフライン提示と出発前チェックリスト。",
    },
    "/tools/china-metro-maps": {
      title: "中国地下鉄 路線図 2026 HD（全49都市・拡大可）",
      description:
        "上海・北京・深セン・広州・成都・西安など中国49都市の高画質(HD)地下鉄路線図。空港アクセス、日本円換算の運賃目安、海外クレカタッチ対応一覧付き。",
    },
    "/guides/shopping-tax-refund": {
      title: "中国200元免税手続き 2026｜9%即時還付＆計算機",
      description:
        "2026年中国出国免税（タックスリファンド）完全ガイド：最低200元から手取り約9%還付、アリペイ店舗即時還付、1万元未満ペーパーレス手続き＋無料計算機。",
    },
  },
};
