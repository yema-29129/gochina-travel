import { t4, type Lang } from "@/lib/i18n";

/**
 * Centralized affiliate & form endpoint configuration.
 * All external monetization links can be swapped via environment variables at build time
 * without touching component code. When an Amazon Associates tag or direct URL is not set,
 * overseas buy buttons stay hidden automatically (never rendering dead/empty links).
 */
export const AFFILIATE_DISCLOSURE = t4(
  "Affiliate disclosure: We may earn a small commission at no extra cost to you.",
  "联盟披露：通过部分合作链接预订或购买，我们可能获得少量佣金，但不会增加您的任何费用。",
  "アフィリエイト開示：一部リンク経由の購入・予約で当サイトに紹介料が入る場合がありますが、お客様の負担額は変わりません。",
  "제휴 고지: 일부 제휴 링크를 통해 예약·구매하실 경우 추가 비용 없이 소정의 수수료를 받을 수 있습니다."
);

export const AMAZON_TAG = (process.env.NEXT_PUBLIC_AMAZON_TAG || "").trim();

export function buildAmazonUrl(explicitEnvUrl: string | undefined, searchQuery: string, lang: Lang): string | null {
  const direct = (explicitEnvUrl || "").trim();
  if (direct) return direct;
  if (!AMAZON_TAG) return null;
  const host = lang === "ja" ? "www.amazon.co.jp" : "www.amazon.com";
  return `https://${host}/s?k=${encodeURIComponent(searchQuery)}&tag=${encodeURIComponent(AMAZON_TAG)}`;
}

export const SHOPPING_AFFILIATE_URLS = {
  amazonPowerbank: (lang: Lang) =>
    buildAmazonUrl(process.env.NEXT_PUBLIC_AMAZON_POWERBANK_URL, "Anker 10000mAh USB-C power bank airline approved", lang),
  amazonAdapter: (lang: Lang) =>
    buildAmazonUrl(process.env.NEXT_PUBLIC_AMAZON_ADAPTER_URL, "universal travel power adapter China Type I GaN", lang),
  amazonRfid: (lang: Lang) =>
    buildAmazonUrl(process.env.NEXT_PUBLIC_AMAZON_RFID_URL, "RFID blocking passport holder travel wallet", lang),
  amazonKit: (lang: Lang) =>
    buildAmazonUrl(process.env.NEXT_PUBLIC_AMAZON_KIT_URL, "travel pocket tissues electrolytes stomach relief kit", lang),
  amazonDji: (lang: Lang) =>
    buildAmazonUrl(process.env.NEXT_PUBLIC_AMAZON_DJI_URL, "DJI Osmo Pocket 3 Creator Combo", lang),
  amazonInsta360: (lang: Lang) =>
    buildAmazonUrl(process.env.NEXT_PUBLIC_AMAZON_INSTA360_URL, "Insta360 X4 Ace Pro action camera", lang),
  amazonAnkerGan: (lang: Lang) =>
    buildAmazonUrl(process.env.NEXT_PUBLIC_AMAZON_ANKER_GAN_URL, "Anker Prime GaN USB-C charger", lang),
  tripShoppingTours: "https://www.trip.com/things-to-do/",
  klookShoppingPass: "https://www.klook.com/destination/c4-china/",
};

export const FORM_ENDPOINTS = {
  newsletter: (
    process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT ||
    process.env.PUBLIC_NEWSLETTER_ENDPOINT ||
    "https://travel-site-order-notify.longfei-fang.workers.dev/subscribe"
  ).trim(),
  leadForm: (
    process.env.NEXT_PUBLIC_LEAD_FORM_ENDPOINT ||
    process.env.PUBLIC_LEAD_FORM_ENDPOINT ||
    "https://travel-site-order-notify.longfei-fang.workers.dev/lead"
  ).trim(),
};

export const FOOD_AFFILIATES_ENABLED = process.env.NEXT_PUBLIC_ENABLE_FOOD_AFFILIATES === "true";
