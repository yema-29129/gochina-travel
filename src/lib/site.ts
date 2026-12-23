/**
 * Site-wide settings. Configure these with environment variables (see .env.example).
 */
export const SITE = {
  name: "GoChina",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://gochinadesk.com").replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@gochinadesk.com",
  whatsapp: "+852 6075 6760",
  whatsappUrl: "https://api.whatsapp.com/send/?phone=85260756760",
  wechat: "LMQQQM",
  /** Google Search Console HTML-tag verification code (content="..."). */
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  /** Bing Webmaster verification code (powers Bing + ChatGPT Search). */
  bingVerification: process.env.NEXT_PUBLIC_BING_VERIFICATION || "C09F13C155CD1821058CACBCDCA96FDE",
  /** Naver Search Advisor verification code (South Korea). */
  naverVerification: process.env.NEXT_PUBLIC_NAVER_VERIFICATION || "a75e1b1135153a4a8bd9e624c9378d0307bb95c8",
  /** Mainland China search engine verification codes (env-driven, optional). */
  baiduVerification: process.env.NEXT_PUBLIC_BAIDU_VERIFICATION || "",
  so360Verification: process.env.NEXT_PUBLIC_360_VERIFICATION || "",
  sogouVerification: process.env.NEXT_PUBLIC_SOGOU_VERIFICATION || "",
  shenmaVerification: process.env.NEXT_PUBLIC_SHENMA_VERIFICATION || "",
  /** IndexNow key hosted at /public/<indexNowKey>.txt (powers Bing, ChatGPT Search, Copilot, Naver, Yandex). */
  indexNowKey: process.env.INDEXNOW_KEY || "gochina-indexnow-2026-key-9f4e2a7c",
  /** Google Analytics 4 measurement ID, e.g. G-XXXXXXXXXX */
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  /** Baidu Tongji site ID (used on /zh for Mainland China visitor coverage). */
  baiduHmId: process.env.NEXT_PUBLIC_BAIDU_HM_ID || "4becdacfbf2b7f4e6076134124f11006",
  /** Optional Cloudflare Web Analytics beacon token (cookieless, works globally + Mainland China). */
  cfAnalyticsToken: process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN || "",
  /** Google AdSense publisher ID, e.g. ca-pub-1234567890123456 */
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-3412124316994451",
  /** AdSense ad unit slot IDs (optional; Auto ads work without them). */
  adSlots: {
    inArticle: process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE || "",
    sidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR || "",
    footer: process.env.NEXT_PUBLIC_ADSENSE_SLOT_FOOTER || "",
  },
  /** Official social channels (used in Footer & Organization JSON-LD sameAs). */
  socials: [
    { name: "X", url: "https://x.com/JohnnyM95177361" },
    { name: "Threads", url: "https://www.threads.com/@johnny.mashuya" },
    { name: "Facebook", url: "https://www.facebook.com/profile.php?id=61597264305091" },
    { name: "Reddit", url: "https://www.reddit.com/user/Curious_Ad5500/" },
    { name: "Naver Blog", url: "https://blog.naver.com/junhotrip26" },
  ] as const,
};

export const LAST_UPDATED = "2026-12-23";
