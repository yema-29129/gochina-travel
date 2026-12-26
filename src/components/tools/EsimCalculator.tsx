"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { Lang, L, t4, tx } from "@/lib/i18n";
import { AFFILIATES } from "@/lib/affiliates";

type PhoneStatus = "unlocked_esim" | "us_iphone_esim_only" | "physical_only" | "carrier_locked";

const QUICK_DAYS: { d: number; label: L }[] = [
  { d: 4, label: t4("4 days (Weekend)", "4 天短途", "4日間（3泊4日）", "4일 (3박 4일 주말)") },
  { d: 5, label: t4("5 days (Short)", "5 天短途", "5日間（短期）", "5일 (단기)") },
  { d: 10, label: t4("10 days (240h transit)", "10 天 (240h 过境)", "10日間（240時間）", "10일 (240시간 경유)") },
  { d: 14, label: t4("14 days (Classic)", "14 天经典", "14日間（定番）", "14일 (표준 일정)") },
  { d: 30, label: t4("30 days (Visa-free)", "30 天免签", "30日間（ビザ免除）", "30일 (무비자 체류)") },
];

type CarrierChoice = "none" | "att" | "verizon" | "tmobile" | "uk_eu" | "ca_au" | "other_intl" | "ahamo" | "rakuten" | "jp_big3" | "skt" | "kt" | "lgu" | "mvno";

const CARRIER_PRESETS: Record<Lang, { id: CarrierChoice; label: string; advice: string; needExtraEsim: boolean }[]> = {
  en: [
    {
      id: "att",
      label: "AT&T ($12/day Pass)",
      needExtraEsim: true,
      advice:
        "AT&T International Day Pass costs $12/day ($120 for 10 days!). Save ~$100: turn OFF Data Roaming on AT&T (keep line ON to receive FREE bank 2FA SMS from Chase/Amex!) and buy a $9–$15 China roaming eSIM.",
    },
    {
      id: "verizon",
      label: "Verizon ($12/day TravelPass)",
      needExtraEsim: true,
      advice:
        "Verizon TravelPass is $12/day (unless your Unlimited Ultimate plan includes 10GB/mo free!). Keep Verizon line ON with Data Roaming OFF for free 2FA bank SMS, and use a prepaid China roaming eSIM for WhatsApp/Google.",
    },
    {
      id: "tmobile",
      label: "T-Mobile (Go5G / Magenta)",
      needExtraEsim: false,
      advice:
        "T-Mobile Go5G Plus/Next includes 5GB of high-speed China roaming data (works with Google/WhatsApp/Instagram, no VPN needed!) plus free SMS. Add a backup eSIM only if you need >5GB or faster 5G.",
    },
    {
      id: "mvno",
      label: "Mint / Visible / US MVNO",
      needExtraEsim: true,
      advice:
        "Enable Wi-Fi Calling before leaving the US so you can receive bank 2FA texts over hotel Wi-Fi/eSIM data, and pre-install a Singapore-routed China roaming eSIM below. On US eSIM-only iPhones (iPhone 14–17, no physical SIM tray), dual active eSIM lets you keep your US line ON with Data Roaming OFF while running the China eSIM for 5G data!",
    },
    {
      id: "uk_eu",
      label: "UK / Europe (EE, O2, Vodafone, Orange)",
      needExtraEsim: true,
      advice:
        "Most UK/EU carriers charge £2.50–£7/day or steep per-MB rates in China (except select Vodafone/O2/Three global passes). Keep your UK/EU SIM ON with Data Roaming OFF to receive FREE bank 3DS/2FA SMS, and use a Singapore-routed China roaming eSIM below for ~$9–$15 total.",
    },
    {
      id: "ca_au",
      label: "Canada / Australia (Rogers, Bell, Telstra, Optus)",
      needExtraEsim: true,
      advice:
        "Rogers/Bell Roam Like Home ($15–$16 CAD/day) and Telstra/Optus ($5–$10 AUD/day) add up fast. Turn OFF Data Roaming on your home line (keep line ON for free incoming bank 2FA SMS) and pre-install a $9–$15 China roaming eSIM below.",
    },
    {
      id: "other_intl",
      label: "Other International Carrier",
      needExtraEsim: true,
      advice:
        "Keep your home SIM turned ON with Data Roaming OFF (incoming SMS is free on nearly all carriers worldwide so bank 2FA texts still arrive) and set a Singapore-routed China roaming eSIM as your active Cellular Data line.",
    },
  ],
  zh: [
    {
      id: "att",
      label: "AT&T / Verizon（$12/天）",
      needExtraEsim: true,
      advice:
        "美国三大运营商漫游日包约 $12/天（10 天要 $120）。省钱最优解：保留原卡开机但关闭「数据漫游」（免费收 Chase/Amex 银行短信验证码），另装一张 $9–$15 的中国漫游 eSIM 上网！",
    },
    {
      id: "tmobile",
      label: "T-Mobile（Go5G / Magenta）",
      needExtraEsim: false,
      advice:
        "T-Mobile Go5G Plus/Next 自带 5GB 高速中国漫游流量（直连 Google/WhatsApp），超过 5GB 降速。短途够用，重度使用建议叠加下方漫游 eSIM。",
    },
  ],
  ja: [
    {
      id: "ahamo",
      label: "ahamo（30GB無料！）",
      needExtraEsim: false,
      advice:
        "追加eSIMは不要！ahamoは追加料金0円で30GB（15日間）そのまま中国ローミングOK。LINE・Google・InstagramもVPNなしで直結します。スマホの「データローミング」をONにするだけ！",
    },
    {
      id: "rakuten",
      label: "楽天モバイル（月2GB無料）",
      needExtraEsim: false,
      advice:
        "毎月2GBまで追加料金0円で中国ローミング＆LINE/Google直結！2〜3泊の短期ならそのままOK。4日以上や地図・SNS多用なら下の低価格eSIMを追加すると安心です。",
    },
    {
      id: "jp_big3",
      label: "docomo / au / SoftBank",
      needExtraEsim: true,
      advice:
        "世界そのままギガ／海外あんしん定額（約980円/日〜）は設定不要で楽ですが、4日以上なら下の中国ローミングeSIMの方が半額以下。日本の主回線は「データローミングOFF」のままONにしておけば銀行・クレカ3DセキュアSMSを無料受信できます。",
    },
    {
      id: "mvno",
      label: "LINEMO / povo / IIJmio等",
      needExtraEsim: true,
      advice:
        "下のシンガポール経由ローミングeSIMを日本で事前インストールするのが最安＆確実。主回線はデータローミングOFFで維持し、SMS認証だけ受信しましょう。",
    },
  ],
  ko: [
    {
      id: "skt",
      label: "SKT baro 요금제",
      needExtraEsim: false,
      advice:
        "SKT baro 로밍(3GB 29,000원~)은 별도 VPN 없이 카카오톡·구글·인스타 바로 연결 + 한국 전화/문자(은행 인증) 무료 수신! 가성비 중시(3박 4일 1만 원 미만)라면 아래 로밍 eSIM + SKT 데이터 로밍 OFF 조합이 더 저렴합니다.",
    },
    {
      id: "kt",
      label: "KT 로밍 함께ON",
      needExtraEsim: false,
      advice:
        "KT 로밍도 자동 우회로 카톡·네이버·인스타 바로 사용 가능. 2인 이상 함께 가면 함께ON이 편리하며, 혼자 3박 4일이면 아래 로밍 eSIM(약 7천~1.2만 원) + KT 데이터 로밍 OFF(문자 수신 유지)가 가장 저렴합니다.",
    },
    {
      id: "lgu",
      label: "LG U+ 로밍패스",
      needExtraEsim: false,
      advice:
        "LG U+ 로밍패스 역시 VPN 없이 카톡·인스타 직결. 비용을 아끼려면 국내 유심은 켠 채 '데이터 로밍만 OFF'(은행/카드 인증 문자 무료 수신)하고 아래 로밍 eSIM을 보조 회선으로 쓰세요.",
    },
    {
      id: "mvno",
      label: "알뜰폰 (MVNO)",
      needExtraEsim: true,
      advice:
        "알뜰폰은 중국 로밍 요금이 비싸거나 지원이 제한적입니다. 출국 전 아래 홍콩/싱가포르 라우팅 eSIM을 설치하고, 알뜰폰 유심은 데이터 로밍 OFF로 두어 인증 문자만 받으세요.",
    },
  ],
};

const PHONE_MODELS: { id: string; status: PhoneStatus; openLockTip?: boolean; hideInJa?: boolean; label: L }[] = [
  {
    id: "intl-iphone",
    status: "unlocked_esim",
    label: t4(
      "iPhone XS – 17 (EU / UK / AU / CA / SG / JP)",
      "iPhone XS ~ 17（欧/英/澳/加/新/日购买）",
      "iPhone XS〜17（日本国内版・2021年10月以降は原則SIMフリー）",
      "iPhone XS~17 (한국·일본·유럽·호주 등 구매·언락)",
    ),
  },
  {
    id: "android-flagship",
    status: "unlocked_esim",
    label: t4(
      "Samsung S20–S25 / Google Pixel 5–9 (Unlocked)",
      "三星 S20–S25 / Google Pixel 5–9（无锁）",
      "Google Pixel・Galaxy・Xperia 等（SIMフリー＆eSIM対応）",
      "갤럭시 S20–S25 / 구글 픽셀 5–9 (자급제·언락)",
    ),
  },
  {
    id: "us-iphone",
    status: "us_iphone_esim_only",
    hideInJa: true,
    label: t4(
      "iPhone 14 / 15 / 16 / 17 (Bought in USA)",
      "iPhone 14 / 15 / 16 / 17（美国购买，无卡槽）",
      "eSIM専用モデル（物理SIMトレイなし端末）",
      "iPhone 14 / 15 / 16 / 17 (미국 구매·유심 슬롯 없음)",
    ),
  },
  {
    id: "cn-old-iphone",
    status: "physical_only",
    label: t4(
      "Mainland China / HK Dual-SIM iPhone or iPhone X / 8 & older",
      "中国大陆/港澳双实体卡 iPhone 或老款 iPhone X/8 及更早",
      "iPhone X / 8以前・eSIM非対応Android・中国本土版デュアルSIM機",
      "중국 본토·홍콩판 듀얼 물리유심 iPhone 또는 iPhone X/8 이전 모델",
    ),
  },
  {
    id: "us-carrier-locked",
    status: "carrier_locked",
    openLockTip: true,
    label: t4(
      "US Carrier Contract Phone (AT&T / Verizon / T-Mobile still paying off)",
      "美国分期合约机（AT&T / Verizon / T-Mobile 未还清）",
      "SIMロック未解除（2021年9月以前のdocomo / au / SoftBank旧端末）",
      "통신사 락 걸린 단말기 (미국 AT&T / Verizon / T-Mobile 약정폰 등)",
    ),
  },
];

export default function EsimCalculator({ lang }: { lang: Lang }) {
  const [days, setDays] = useState<number>(lang === "ko" || lang === "ja" ? 4 : 10);
  const [carrier, setCarrier] = useState<CarrierChoice>("none");
  const [includeHkMacau, setIncludeHkMacau] = useState<boolean>(false);
  const [phoneStatus, setPhoneStatus] = useState<PhoneStatus>("unlocked_esim");
  const [selectedModel, setSelectedModel] = useState<string>("");
  const [showCheckGuide, setShowCheckGuide] = useState<boolean>(false);
  const [socialVideo, setSocialVideo] = useState<boolean>(false);
  const [remoteWork, setRemoteWork] = useState<boolean>(false);
  const [needsPlus86, setNeedsPlus86] = useState<boolean>(false);
  const [downloaded, setDownloaded] = useState<boolean>(false);
  const [showPaidForIncludedCarrier, setShowPaidForIncludedCarrier] = useState<boolean>(false);

  const calc = useMemo(() => {
    const base = 0.6;
    const extra = (socialVideo ? 1.2 : 0) + (remoteWork ? 2.5 : 0);
    const dailyRaw = base + extra;
    const rawEst = days * dailyRaw * 1.2;
    const isHeavy = remoteWork || dailyRaw > 2.0;

    // Strict, mutually exclusive real-world fixed total data tiers (NEVER recommend 30GB when 51GB needed!)
    let tierGb = 10;
    let priceRange = "$9–$15";
    let priceRangeJa = "約1,350〜2,250円";
    let tripPrice = "$8.50";
    let tripPriceJa = "約1,280円";
    let airaloPrice = "$18";
    let airaloPriceJa = "約2,700円";

    if (rawEst <= 3) {
      tierGb = 3;
      priceRange = "$5–$8";
      priceRangeJa = "約750〜1,200円";
      tripPrice = "$4.50";
      tripPriceJa = "約680円";
      airaloPrice = "$8.50";
      airaloPriceJa = "約1,280円";
    } else if (rawEst <= 5) {
      tierGb = 5;
      priceRange = "$7–$11";
      priceRangeJa = "約1,050〜1,650円";
      tripPrice = "$6.50";
      tripPriceJa = "約980円";
      airaloPrice = "$11.50";
      airaloPriceJa = "約1,730円";
    } else if (rawEst <= 10) {
      tierGb = 10;
      priceRange = "$9–$15";
      priceRangeJa = "約1,350〜2,250円";
      tripPrice = "$8.50";
      tripPriceJa = "約1,280円";
      airaloPrice = "$18.00";
      airaloPriceJa = "約2,700円";
    } else if (rawEst <= 20) {
      tierGb = 20;
      priceRange = "$12–$20";
      priceRangeJa = "約1,800〜3,000円";
      tripPrice = "$11.50";
      tripPriceJa = "約1,730円";
      airaloPrice = "$28.00";
      airaloPriceJa = "約4,200円";
    } else if (rawEst <= 50) {
      tierGb = 50;
      priceRange = "$13–$18";
      priceRangeJa = "約1,950〜2,700円";
      tripPrice = "$14.50";
      tripPriceJa = "約2,180円";
      airaloPrice = "$28–$36";
      airaloPriceJa = "約4,200〜5,400円";
    } else {
      tierGb = 100;
      priceRange = "$20–$30";
      priceRangeJa = "約3,000〜4,500円";
      tripPrice = "$22.00";
      tripPriceJa = "約3,300円";
      airaloPrice = "$28+ (top-up)";
      airaloPriceJa = "約4,200円〜（追加チャージ）";
    }

    const homeCarrierLow = days * 10;
    const homeCarrierHigh = days * 12;
    const jpCarrierCost = days * 980;
    const tripDaysPick = days <= 3 ? 3 : days <= 5 ? 5 : days <= 7 ? 7 : days <= 10 ? 10 : days <= 15 ? 15 : 30;

    return {
      base,
      extra,
      dailyRaw,
      rawEst,
      isHeavy,
      tierGb,
      priceRange,
      priceRangeJa,
      tripPrice,
      tripPriceJa,
      airaloPrice,
      airaloPriceJa,
      homeCarrierLow,
      homeCarrierHigh,
      jpCarrierCost,
      tripDaysPick,
    };
  }, [days, socialVideo, remoteWork]);

  const ahamoCoversTrip = lang === "ja" && carrier === "ahamo" && days <= 15 && calc.rawEst <= 30;
  const rakutenCoversTrip = lang === "ja" && carrier === "rakuten" && days <= 3 && calc.rawEst <= 2;
  const jpCarrierCoversTrip = ahamoCoversTrip || rakutenCoversTrip;

  const showEsimCards = phoneStatus === "unlocked_esim" || phoneStatus === "us_iphone_esim_only";
  const regionLabelEn = includeHkMacau ? "Greater China (Mainland + HK/Macau)" : "Mainland China";
  const regionLabelZh = includeHkMacau ? "大中华区（中国大陆 + 港澳台）" : "中国大陆";
  const regionLabelJa = includeHkMacau ? "中華圏周遊（中国本土＋香港・マカオ・台湾）" : "中国本土";
  const regionLabelKo = includeHkMacau ? "중화권 통합 (중국 본토 + 홍콩·마카오·대만)" : "중국 본토";

  // Concise 1-line diagnosis verdict (4 phone types × 2 +86 × heavy/light — zero contradictions!)
  const verdict = useMemo(() => {
    if (phoneStatus === "carrier_locked") {
      return needsPlus86
        ? t4(
            "Carrier-locked phone rejects all SIMs/eSIMs → Rent Airport Roaming Pocket Wi-Fi + use WeChat virtual +86 SMS (eSender) or an unlocked spare phone.",
            "合约锁卡机无法插任何卡/装 eSIM → 唯一方案：机场租随身漫游 Wi-Fi 蛋 + 微信虚拟 +86 短信（eSender）或带无锁备用机。",
            "SIMロック端末は他社SIM／eSIM不可 → 空港でローミング対応ポケットWi-Fiをレンタルし、+86 SMSはWeChat仮想番号（eSender）かSIMフリー予備機で受信しましょう。",
            "통신사 락 단말기는 타사 유심·eSIM 불가 → 공항에서 로밍 포켓 와이파이를 대여하고, +86 문자는 위챗 가상번호(eSender) 또는 언락 서브폰을 이용하세요.",
          )
        : t4(
            "Carrier-locked phone rejects all SIMs/eSIMs → Rent an Airport Roaming Pocket Wi-Fi (or activate your home carrier daily pass).",
            "合约锁卡机无法插任何卡/装 eSIM → 只能机场租随身漫游 Wi-Fi 蛋，或直接开通母国运营商国际漫游日包。",
            "SIMロック端末は他社SIM／eSIM不可 → 空港でローミング対応ポケットWi-Fiをレンタルするか、契約中キャリアの海外ローミングをご利用ください。",
            "통신사 락 단말기는 타사 유심·eSIM 불가 → 공항에서 로밍 포켓 와이파이를 대여하거나 국내 통신사 해외 로밍 패스를 이용하세요.",
          );
    }

    if (phoneStatus === "physical_only") {
      return needsPlus86
        ? t4(
            "Physical SIM only + need +86 → Buy airport +86 physical SIM + rent Roaming Pocket Wi-Fi (or put a HK roaming SIM in Slot 2 if dual-SIM).",
            "仅实体卡 + 需 +86 → 机场落地办 +86 实体卡 + 随身漫游 Wi-Fi（若手机支持双实体卡槽，副卡插港澳大中华漫游实体卡）。",
            "物理SIMのみ＋+86番号が必要 → 空港で現地+86物理SIMを購入＋ローミングポケットWi-Fi（デュアルSIM機なら2枚目に香港ローミングSIMを挿すのも有効）。",
            "물리 유심 전용 + +86 번호 필요 → 공항에서 현지 +86 유심 개통 + 로밍 포켓 와이파이 대여 (듀얼 유심폰이라면 보조 슬롯에 홍콩 로밍 유심 장착).",
          )
        : t4(
            `Physical SIM only → Pre-order a ${regionLabelEn} roaming physical SIM (plug & play) or rent an Airport Roaming Pocket Wi-Fi.`,
            `仅支持实体卡 → 出发前网购${regionLabelZh}漫游实体卡（插卡即用），或在机场租随身漫游 Wi-Fi 蛋。`,
            `物理SIMのみ対応 → 出発前に${regionLabelJa}ローミング物理SIMを購入（挿すだけでOK）、または空港でローミング対応ポケットWi-Fiをレンタル。`,
            `물리 유심 전용 → 출발 전 ${regionLabelKo} 로밍 유심 구매(꽂기만 하면 바로 사용) 또는 공항에서 로밍 포켓 와이파이 대여.`,
          );
    }

    if (phoneStatus === "us_iphone_esim_only" && needsPlus86) {
      return t4(
        `No SIM tray + need +86 → Pre-install a ${calc.tierGb} GB Fixed Total ${regionLabelEn} eSIM for data, AND get +86 SMS via WeChat virtual number (eSender) or an unlocked spare phone.`,
        `美版无卡槽 + 需 +86 → 登机前预装 ${calc.tierGb} GB 固定总量${regionLabelZh} eSIM 上网，另用微信虚拟号（eSender 易博通）或无锁备用机收 +86 短信。`,
        `SIMトレイなし＋+86が必要 → 搭乗前に${calc.tierGb}GB固定容量の${regionLabelJa} eSIMをインストールし、+86 SMSはWeChat仮想番号（eSender）かSIMフリー予備機で対応しましょう。`,
        `유심 슬롯 없음 + +86 필요 → 출국 전 ${calc.tierGb}GB 고정 용량 ${regionLabelKo} eSIM을 설치하고, +86 문자는 위챗 가상번호(eSender) 또는 언락 서브폰으로 받으세요.`,
      );
    }

    const dualNoteEn = needsPlus86
      ? " + pick up a ¥100 China Unicom +86 physical SIM at the airport"
      : "";
    const dualNoteZh = needsPlus86 ? " + 机场另办 100 元中国联通 +86 实体卡" : "";
    const dualNoteJa = needsPlus86 ? " ＋ 空港で100元の中国聯通+86物理SIMを追加契約" : "";
    const dualNoteKo = needsPlus86 ? " + 공항에서 100위안 차이나유니콤 +86 물리 유심 추가 개통" : "";

    if (calc.isHeavy) {
      return t4(
        `Must buy [${calc.tierGb} GB Fixed Total Data Pack]${dualNoteEn} — ❌ DO NOT buy 1–2 GB/day throttled "Unlimited" plans (Zoom & hotspot will drop!).`,
        `必须买【${calc.tierGb} GB 固定总量包】${dualNoteZh}（❌ 严禁买每日满 1–2 GB 就限速的伪无限包，会导致 Zoom 和热点掉线！）`,
        `【${calc.tierGb}GB 固定総容量パック】${dualNoteJa}が必須 — ❌「1日1〜2GB後に低速化」の無制限プランはZoomやテザリングが途切れるためNG！`,
        `반드시 [${calc.tierGb}GB 고정 총용량 상품]${dualNoteKo} 구매 — ❌ 하루 1~2GB 후 속도 제한되는 무제한 상품은 줌(Zoom)·핫스팟이 끊기므로 피하세요!`,
      );
    }

    return t4(
      `Buy a [${calc.tierGb} GB Fixed Total Data ${regionLabelEn} eSIM]${dualNoteEn} — full 5G speed, no daily throttle.`,
      `推荐买【${calc.tierGb} GB 固定总量${regionLabelZh} eSIM】${dualNoteZh}——全程高速 5G 不限速，性价比最高。`,
      `おすすめは【${calc.tierGb}GB 固定総容量 ${regionLabelJa} eSIM】${dualNoteJa} — 日次速度制限なしのフル5G高速通信で高コスパ。`,
      `추천 상품: [${calc.tierGb}GB 고정 총용량 ${regionLabelKo} eSIM]${dualNoteKo} — 일일 속도 제한 없는 풀 5G 고속 데이터로 가성비 최고.`,
    );
  }, [phoneStatus, needsPlus86, calc.tierGb, calc.isHeavy, regionLabelEn, regionLabelZh, regionLabelJa, regionLabelKo]);

  const handleModelPick = (id: string) => {
    setSelectedModel(id);
    const found = PHONE_MODELS.find((m) => m.id === id);
    if (found) {
      setPhoneStatus(found.status);
      if (found.openLockTip) setShowCheckGuide(true);
    }
  };

  // Generate crisp 1080×1920 Offline Cabin Rescue Wallpaper PNG via HTML5 Canvas
  const downloadOfflineCard = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, 1080, 1920);

    // Top red accent bar
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(0, 0, 1080, 18);

    // Header badge
    ctx.fillStyle = "#ef4444";
    ctx.font = "bold 34px -apple-system, BlinkMacSystemFont, Inter, sans-serif";
    ctx.fillText("GOCHINA  ·  OFFLINE CABIN RESCUE CARD", 72, 118);

    ctx.fillStyle = "#ffffff";
    ctx.font = "800 62px -apple-system, BlinkMacSystemFont, Inter, sans-serif";
    ctx.fillText("China eSIM Landing", 72, 206);
    ctx.fillText("Activation Checklist", 72, 280);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "500 30px -apple-system, BlinkMacSystemFont, Inter, sans-serif";
    ctx.fillText("Save to Photos — works 100% offline on the plane", 72, 342);

    const drawBox = (
      y: number,
      h: number,
      bg: string,
      border: string,
      badge: string,
      badgeBg: string,
      title: string,
      lines: string[],
    ) => {
      ctx.fillStyle = bg;
      ctx.strokeStyle = border;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(64, y, 952, h, 28);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = badgeBg;
      ctx.beginPath();
      ctx.roundRect(96, y + 34, 150, 48, 12);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 26px -apple-system, BlinkMacSystemFont, Inter, sans-serif";
      ctx.fillText(badge, 118, y + 67);

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 38px -apple-system, BlinkMacSystemFont, Inter, sans-serif";
      ctx.fillText(title, 96, y + 136);

      ctx.fillStyle = "#cbd5e1";
      ctx.font = "500 30px -apple-system, BlinkMacSystemFont, Inter, sans-serif";
      lines.forEach((line, idx) => {
        ctx.fillText(line, 96, y + 194 + idx * 46);
      });
    };

    drawBox(
      400,
      290,
      "#1e293b",
      "#334155",
      "STEP 1",
      "#475569",
      "Install at Home (Keep OFF on Flight)",
      [
        "• Scan QR / install on home Wi-Fi before takeoff.",
        "• Keep the China eSIM turned OFF until you land",
        "  so your validity days do not start early.",
      ],
    );

    drawBox(
      725,
      335,
      "#1e293b",
      "#f59e0b",
      "STEP 2",
      "#d97706",
      "HOME SIM: Line ON  |  Data Roaming OFF",
      [
        "• Keep your Home SIM turned ON so you still",
        "  receive FREE Visa/Mastercard 3DS bank texts.",
        "• Set Home SIM Data Roaming = OFF (0 fees!).",
        "• Turn OFF 'Allow Cellular Data Switching'.",
      ],
    );

    drawBox(
      1095,
      345,
      "#064e3b",
      "#10b981",
      "STEP 3",
      "#059669",
      "CHINA eSIM: Cellular Data + Roaming ON!",
      [
        "• Set Cellular Data primary line = China eSIM.",
        "• Open China eSIM settings and turn ON",
        "  Data Roaming = ON (CRITICAL! Without this,",
        "  a roaming eSIM will NEVER get signal!).",
      ],
    );

    drawBox(
      1475,
      270,
      "#312e81",
      "#6366f1",
      "NO SIGNAL?",
      "#4f46e5",
      "60-Second Airport Fix",
      [
        "1. Toggle Airplane Mode ON for 10s, then OFF.",
        "2. Wait 60s, or go to Network Selection →",
        "   turn OFF Automatic → pick China Mobile 5G.",
      ],
    );

    ctx.fillStyle = "#64748b";
    ctx.font = "500 26px -apple-system, BlinkMacSystemFont, Inter, sans-serif";
    ctx.fillText("gochinadesk.com  ·  Emergency in China: 110 Police · 120 Ambulance · 12367 English", 72, 1835);

    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "GoChina-eSIM-Offline-Cabin-Card.png";
    a.click();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Quick Home Carrier & Bank 2FA SMS Decision Bar */}
      <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 sm:p-5">
        <div className="text-sm font-bold text-sky-950">
          {tx(
            t4(
              "3-Second Home Carrier & Bank 2FA SMS Check",
              "3 秒判断：你的本国运营商要不要另外买 eSIM？（附收银行短信验证码设置）",
              "3秒判定：お使いの日本の携帯キャリアで追加eSIMは必要？（ahamo・楽天・3大キャリア）",
              "3초 판단: 내 한국 통신사 로밍 vs 중국 eSIM, 뭐가 더 이득일까? (은행 문자 수신 포함)",
            ),
            lang,
          )}
        </div>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {CARRIER_PRESETS[lang].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCarrier(carrier === c.id ? "none" : c.id)}
              className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                carrier === c.id
                  ? "border-sky-700 bg-sky-700 text-white"
                  : "border-sky-200 bg-white text-sky-900 hover:border-sky-400"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        {carrier !== "none" && (() => {
          const picked = CARRIER_PRESETS[lang].find((c) => c.id === carrier);
          if (!picked) return null;
          return (
            <div
              className={`mt-3 rounded-lg border p-3 text-xs leading-relaxed ${
                lang === "ja" && carrier === "rakuten" && !rakutenCoversTrip
                  ? "border-amber-200 bg-amber-50 text-amber-950"
                  : picked.needExtraEsim || (lang === "ja" && carrier === "ahamo" && !ahamoCoversTrip)
                    ? "border-amber-200 bg-amber-50 text-amber-950"
                    : "border-emerald-200 bg-emerald-50 text-emerald-950"
              }`}
            >
              {lang === "ja" && carrier === "ahamo" ? (
                <div className="space-y-1.5">
                  <div className="font-bold">
                    {ahamoCoversTrip
                      ? `✅ 結論：今回の${days}日間（目安約${Math.round(calc.rawEst)}GB）は追加eSIM不要！ahamoのまま無料で使えます`
                      : `⚠️ 注意：今回の${days}日間／約${Math.round(calc.rawEst)}GBはahamo無料枠（15日間・30GB上限）を超える見込みです`}
                  </div>
                  <p>
                    {ahamoCoversTrip
                      ? "ahamoは追加申込・追加料金0円で中国でも30GB（海外利用15日間まで）高速ローミングOK。VPN不要でLINE・Google・Instagram・YouTubeがそのまま繋がります。"
                      : "ahamoは海外で最初にデータ通信した日から15日経過すると最大128kbpsに速度制限されます（帰国まで解除不可）。16日以上の滞在または30GB超のヘビー利用は、下の中国eSIMを追加してください。"}
                  </p>
                  <div className="rounded bg-white/80 px-2.5 py-2 text-[11px] text-slate-800">
                    <strong>ahamo中国直結の簡単設定（到着後10秒）：</strong>
                    ①「設定」→「モバイル通信」→「ahamo」→「データローミング」を <strong>ON</strong> にするだけ（事前申込不要・0円）。
                  </div>
                </div>
              ) : lang === "ja" && carrier === "rakuten" ? (
                <div className="space-y-1.5">
                  <div className="font-bold">
                    {rakutenCoversTrip
                      ? `✅ 結論：今回の${days}日間（目安約${Math.round(calc.rawEst)}GB）は楽天モバイルの月2GB無料枠で収まる見込みです！`
                      : `💡 結論：今回の${days}日間（目安約${Math.round(calc.rawEst)}GB）は無料2GB枠を超える見込み — 下の低価格eSIM追加がお得です`}
                  </div>
                  <p>
                    {rakutenCoversTrip
                      ? "my 楽天モバイルで「海外ローミング（データ通信）」をONにしておけば、VPN不要でLINE・Googleがそのまま使えます。"
                      : `楽天モバイルで追加チャージすると1GB=500円かかります。${calc.tierGb}GB固定の中国eSIM（${calc.tripPriceJa}〜）をサブ回線に追加する方がずっと割安です。`}
                  </p>
                </div>
              ) : (
                <>
                  <span className="font-bold">
                    {picked.needExtraEsim
                      ? tx(t4("Verdict: Buy eSIM below + keep home SIM ON (Data Roaming OFF) — ", "建议：下方买 eSIM + 原卡关漫游收短信 — ", "結論：下のeSIM追加がお得 — ", "결론: 아래 eSIM 추천 — "), lang)
                      : tx(t4("Verdict: Built-in roaming works! — ", "结论：自带漫游可用 — ", "結論：追加eSIM不要でそのまま使える！ — ", "결론: 통신사 로밍 바로 이용 가능 — "), lang)}
                  </span>
                  {picked.advice}
                </>
              )}
            </div>
          );
        })()}
      </div>

      {/* Inputs */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="text-lg font-bold text-slate-900">
          {tx(
            t4(
              "Estimate Your China Data & Connectivity Setup",
              "估算您的在华流量需求与最佳上网方案",
              "中国旅行の必要データ量＆最適通信プラン診断",
              "중국 여행 필요 데이터 용량 및 최적 통신 플랜 계산",
            ),
            lang,
          )}
        </h2>

        {/* 1. Days slider + Quick pills + HK/Macau toggle */}
        <div className="mt-5">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-slate-800">
              1. {tx(t4("Trip Length in China", "在华停留天数", "中国滞在日数", "중국 체류 기간"), lang)}
            </label>
            <span className="rounded-lg bg-red-50 px-2.5 py-1 text-sm font-bold text-red-700">
              {days} {tx(t4("days", "天", "日間", "일"), lang)}
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={30}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="mt-2 w-full accent-red-600"
          />
          <div className="mt-1 flex justify-between text-xs text-slate-400">
            <span>1 {tx(t4("day", "天", "日", "일"), lang)}</span>
            <span>10 {tx(t4("days", "天", "日", "일"), lang)}</span>
            <span>20 {tx(t4("days", "天", "日", "일"), lang)}</span>
            <span>30 {tx(t4("days", "天", "日", "일"), lang)}</span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {QUICK_DAYS.map((q) => (
              <button
                key={q.d}
                type="button"
                onClick={() => setDays(q.d)}
                className={`min-h-[40px] rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                  days === q.d
                    ? "border-red-600 bg-red-600 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {tx(q.label, lang)}
              </button>
            ))}
          </div>

          <label className="mt-3 flex cursor-pointer items-start gap-2.5 rounded-lg border border-blue-200 bg-blue-50/60 px-3.5 py-2.5 text-xs sm:text-sm">
            <input
              type="checkbox"
              checked={includeHkMacau}
              onChange={(e) => setIncludeHkMacau(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-blue-600"
            />
            <div>
              <span className="font-semibold text-blue-950">
                {tx(
                  t4(
                    "Also visiting Hong Kong, Macau, or Taiwan on this trip?",
                    "行程顺道去香港 / 澳门 / 台湾？（自动为您切换区域通用漫游包）",
                    "香港・マカオ・台湾にも立ち寄りますか？（周遊プランへ自動切替）",
                    "이번 여행에 홍콩·마카오·대만도 함께 방문하나요? (중화권 통합 상품 자동 전환)",
                  ),
                  lang,
                )}
              </span>
              <p className="mt-0.5 text-xs text-blue-800">
                {tx(
                  t4(
                    "Mainland-only China eSIMs lose signal in HK & Macau. Check this to switch to a Greater China regional pack.",
                    "重要提醒：仅限中国大陆的套餐在香港和澳门会断网。勾选此项将自动推荐大中华区通用漫游包。",
                    "注意：中国本土専用eSIMは香港・マカオでは圏外になります。チェックすると中華圏周遊パックに切り替わります。",
                    "주의: 중국 본토 전용 eSIM은 홍콩·마카오에서 신호가 끊깁니다. 체크하면 중화권 통합 상품으로 추천됩니다.",
                  ),
                  lang,
                )}
              </p>
            </div>
          </label>
        </div>

        {/* 2. Phone eSIM status + 3-second model quick-picker */}
        <div className="mt-6 border-t border-slate-100 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-sm font-semibold text-slate-800">
              2.{" "}
              {tx(
                t4(
                  "Your Phone's eSIM & Lock Status",
                  "您的手机是否无锁且支持 eSIM？",
                  "お使いのスマホのeSIM対応＆SIMロック状況",
                  "사용 중인 스마트폰의 eSIM 지원 및 언락 여부",
                ),
                lang,
              )}
            </label>
            <button
              type="button"
              onClick={() => setShowCheckGuide((v) => !v)}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-red-200 bg-red-50/70 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100"
            >
              {tx(t4("Check Carrier Lock", "检查运营商锁方法", "SIMロックの確認方法", "통신사 락 확인 방법"), lang)}
              {showCheckGuide ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          </div>

          {/* 3-Second Popular Phone Model Quick-Picker (great for desktop planners) */}
          <div className="mt-2.5 flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <select
                value={selectedModel}
                onChange={(e) => handleModelPick(e.target.value)}
                aria-label={tx(t4("Quick pick phone model", "快速选择手机型号", "機種から自動判定", "휴대폰 기종 빠른 선택"), lang)}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus:border-red-500 focus:bg-white focus:outline-none sm:text-sm"
              >
                <option value="">
                  {tx(
                    t4(
                      "🔍 Don't want to check? Pick your phone model to auto-detect ▾",
                      "🔍 懒得查？选您的手机型号自动判断 ▾",
                      "🔍 調べるのが面倒？機種を選ぶだけで自動判定 ▾",
                      "🔍 확인이 번거로우신가요? 기종 선택으로 자동 판별 ▾",
                    ),
                    lang,
                  )}
                </option>
                {PHONE_MODELS.filter((m) => !(lang === "ja" && m.hideInJa)).map((m) => (
                  <option key={m.id} value={m.id}>
                    {tx(m.label, lang)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="mt-1.5 text-xs text-slate-500">
            {tx(
              t4(
                "Or dial *#06# on your phone — if an EID number appears, your phone supports eSIM.",
                "或直接拨打 *#06# — 屏幕出现 EID 编号即支持 eSIM。",
                "電話アプリで *#06# を入力し、「EID」番号が表示されればeSIM対応端末です。",
                "또는 전화 앱에서 *#06# 입력 후 EID 번호가 표시되면 eSIM 지원 기기입니다.",
              ),
              lang,
            )}
          </p>

          {showCheckGuide && (
            <div className="mt-2.5 rounded-lg border border-amber-200 bg-amber-50/80 p-3.5 text-xs leading-relaxed text-amber-950">
              <p className="font-bold">
                {tx(
                  t4(
                    "US Installment / Contract Phone Check (5 Seconds):",
                    "美国分期合约机（AT&T / Verizon / T-Mobile）5 秒自检：",
                    "SIMロック解除の5秒チェック（iPhone）：",
                    "통신사 락 5초 자가 확인 방법 (iPhone):",
                  ),
                  lang,
                )}
              </p>
              <p className="mt-1">
                {tx(
                  t4(
                    "Open Settings → General → About → Carrier Lock. Only “No SIM restrictions” means truly unlocked!",
                    "打开 设置 → 通用 → 关于本机 → 运营商锁（Carrier Lock），必须显示“无 SIM 卡限制（No SIM restrictions）”才算真无锁！",
                    "「設定」→「一般」→「情報」→「SIMロック」を開き、「SIMロックなし（No SIM restrictions）」と表示されていればSIMフリーです。",
                    "설정 → 일반 → 정보 → 이동통신사 잠금에서 'SIM 제한 없음(No SIM restrictions)'으로 표시되어야 언락 기기입니다.",
                  ),
                  lang,
                )}
              </p>
            </div>
          )}

          <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
            {(
              [
                {
                  id: "unlocked_esim",
                  title: t4(
                    "Unlocked & eSIM Ready",
                    "无锁且支持 eSIM（含卡槽）",
                    "SIMフリー＆eSIM対応（標準）",
                    "언락 & eSIM 지원 (유심 슬롯 포함)",
                  ),
                  sub: t4(
                    "Most EU / UK / AU / CA phones & Android flagships",
                    "绝大多数欧亚澳版 iPhone 及安卓旗舰",
                    "2021年10月以降に日本発売のiPhone・Androidは原則すべてSIMフリー",
                    "대부분의 한국·일본·유럽판 아이폰 및 갤럭시·픽셀",
                  ),
                },
                ...(lang !== "ja"
                  ? [
                      {
                        id: "us_iphone_esim_only" as const,
                        title: t4(
                          "US iPhone 14+ (No SIM Tray)",
                          "美版 iPhone 14 及以后（无实体卡槽）",
                          "eSIM専用モデル（SIMトレイなし）",
                          "미국판 iPhone 14 이상 (물리 유심 슬롯 없음)",
                        ),
                        sub: t4(
                          "eSIM-only hardware bought in the United States",
                          "美国购买的纯 eSIM 机型，机身无物理卡槽",
                          "物理SIMスロットがないeSIM専用端末",
                          "미국에서 구매한 eSIM 전용 모델",
                        ),
                      },
                    ]
                  : []),
                {
                  id: "physical_only",
                  title: t4(
                    "Physical SIM Slot Only (Unlocked)",
                    "仅支持实体 SIM 卡（无锁）",
                    "物理SIMのみ対応（eSIM非対応）",
                    "물리 유심 전용 (언락)",
                  ),
                  sub: t4(
                    "Older phones or Mainland China / HK iPhone models",
                    "较旧机型或中国大陆/港澳双卡版 iPhone",
                    "iPhone X / 8以前の旧機種・一部Android端末など",
                    "구형 스마트폰 또는 중국 본토·홍콩판 듀얼유심 모델",
                  ),
                },
                {
                  id: "carrier_locked",
                  title: t4("Carrier Locked", "有运营商锁（合约机）", "SIMロックあり（旧キャリア端末）", "통신사 락 걸림 (약정폰)"),
                  sub: t4(
                    "Still locked to AT&T, Verizon, T-Mobile, etc.",
                    "仍锁定在海外运营商合约期内",
                    "2021年9月以前にdocomo・au・SoftBankで購入し未解除の端末",
                    "AT&T, Verizon, T-Mobile 등 해외 통신사 락 미해제 기기",
                  ),
                },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setPhoneStatus(opt.id);
                  setSelectedModel("");
                }}
                className={`rounded-lg border p-3 text-left transition ${
                  phoneStatus === opt.id
                    ? "border-red-600 bg-red-50 text-red-950"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <div className="text-sm font-bold">{tx(opt.title, lang)}</div>
                <div className="mt-0.5 text-xs text-slate-500">{tx(opt.sub, lang)}</div>
              </button>
            ))}
          </div>
        </div>

        {/* 3. Daily usage levels */}
        <div className="mt-6 border-t border-slate-100 pt-5">
          <label className="block text-sm font-semibold text-slate-800">
            3. {tx(t4("Daily Internet Habits (Stackable)", "日常上网习惯（可叠加）", "普段のネット利用スタイル（複数選択可）", "일상 데이터 사용 패턴 (중복 선택 가능)"), lang)}
          </label>
          <div className="mt-2.5 space-y-2">
            <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-sm">
              <div className="font-semibold text-slate-900">
                {tx(
                  t4(
                    "Base: Maps + Alipay + WhatsApp Text + Guides (Always included)",
                    "基础必选：地图导航 + 支付宝 + 聊天文字 + 查攻略",
                    "基本利用（必須）：地図アプリ・Alipay決済・LINE/メッセージ・調べ物",
                    "기본 포함: 지도 길찾기 + 알리페이 결제 + 카카오톡/메신저 + 정보 검색",
                  ),
                  lang,
                )}
              </div>
              <span className="shrink-0 font-bold text-emerald-800">0.6 GB/{tx(t4("day", "天", "日", "일"), lang)}</span>
            </div>

            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm hover:bg-slate-50">
              <span className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={socialVideo}
                  onChange={(e) => setSocialVideo(e.target.checked)}
                  className="h-4 w-4 accent-red-600"
                />
                <span className="font-medium text-slate-800">
                  {tx(
                    t4(
                      "Social & Short Video (Instagram Stories / TikTok / 20 min video call daily)",
                      "社交晒图与短视频（每天发 Instagram Story / 刷 TikTok / 视频通话 20 分钟）",
                      "SNS・ショート動画（Instagram投稿・TikTok視聴・毎日20分のビデオ通話）",
                      "SNS & 숏폼 영상 (인스타그램 스토리 / 틱톡 / 매일 20분 영상통화)",
                    ),
                    lang,
                  )}
                </span>
              </span>
              <span className="shrink-0 font-bold text-slate-700">+1.2 GB/{tx(t4("day", "天", "日", "일"), lang)}</span>
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm hover:bg-slate-50">
              <span className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={remoteWork}
                  onChange={(e) => setRemoteWork(e.target.checked)}
                  className="h-4 w-4 accent-red-600"
                />
                <span className="font-medium text-slate-800">
                  {tx(
                    t4(
                      "Remote Work / Heavy (Laptop hotspot, Zoom, ChatGPT, large uploads)",
                      "远程办公重度档（电脑开热点、Zoom 会议、ChatGPT、传大文件）",
                      "リモートワーク・ヘビー利用（PCテザリング・Zoom会議・ChatGPT・大容量送信）",
                      "원격근무 / 헤비 유저 (노트북 핫스팟, Zoom 회의, ChatGPT, 대용량 업로드)",
                    ),
                    lang,
                  )}
                </span>
              </span>
              <span className="shrink-0 font-bold text-slate-700">+2.5 GB/{tx(t4("day", "天", "日", "일"), lang)}</span>
            </label>
          </div>
        </div>

        {/* 4. +86 toggle */}
        <div className="mt-6 border-t border-slate-100 pt-5">
          <label className="block text-sm font-semibold text-slate-800">
            4.{" "}
            {tx(
              t4(
                "Do you need to receive Chinese local SMS or make domestic calls (+86 number)?",
                "是否需要接发中国本地短信 / 拨打国内电话（+86 号码）？",
                "中国の携帯番号（+86）でのSMS受信や国内通話は必要ですか？",
                "중국 현지 문자(SMS) 수신이나 국내 통화(+86 번호)가 필요하신가요?",
              ),
              lang,
            )}
          </label>
          <div className="mt-2 space-y-1 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
            <div>
              <span className="font-semibold text-emerald-700">
                ✅ {tx(t4("Works WITHOUT +86:", "无需 +86 即可正常用：", "+86番号なしで利用OK：", "+86 번호 없이 사용 가능:"), lang)}
              </span>{" "}
              {tx(
                t4(
                  "Alipay, WeChat Pay, DiDi rides, Metro QR, Trip.com trains & tickets.",
                  "支付宝 / 微信支付、滴滴打车、地铁乘车码、Trip.com 订高铁与门票。",
                  "Alipay・WeChat Pay決済、DiDi配車、地下鉄QR、Trip.comでの高速鉄道・チケット予約。",
                  "알리페이, 위챗페이, 디디(DiDi) 택시, 지하철 QR, Trip.com 기차·입장권 예매.",
                ),
                lang,
              )}
            </div>
            <div>
              <span className="font-semibold text-amber-700">
                ⚠️ {tx(t4("Needs +86:", "需要 +86 才能用：", "+86番号が必要：", "+86 번호가 필요한 경우:"), lang)}
              </span>{" "}
              {tx(
                t4(
                  "Ordering Meituan delivery yourself, public Wi-Fi SMS login, Amap login & local calls.",
                  "自己注册美团点外卖、连公共 Wi-Fi 收验证码、高德登录及本地商家通话。",
                  "美団（Meituan）でのフードデリバリー注文、公共Wi-FiのSMS認証、高徳地図（Amap）ログイン、現地への電話。",
                  "메이퇀 배달 직접 주문, 공공 와이파이 문자 인증, 고덕지도 로그인, 현지 매장 통화.",
                ),
                lang,
              )}
            </div>
          </div>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setNeedsPlus86(false)}
              className={`rounded-lg border px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                !needsPlus86 ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {tx(
                t4(
                  "No — data-only is enough for me",
                  "不需要，纯流量上网就够用了",
                  "不要（データ通信のみで十分）",
                  "필요 없음 — 데이터 전용으로 충분함",
                ),
                lang,
              )}
            </button>
            <button
              type="button"
              onClick={() => setNeedsPlus86(true)}
              className={`rounded-lg border px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                needsPlus86 ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {tx(
                t4(
                  "Yes — I want a +86 Chinese number",
                  "需要，我想要一个 +86 中国手机号",
                  "必要（+86中国携帯番号がほしい）",
                  "필요함 — +86 중국 전화번호를 원함",
                ),
                lang,
              )}
            </button>
          </div>
        </div>
      </div>

      {/* STEP 1 OF RESULT FLOW: Single Crisp Diagnosis Prescription Card */}
      <div
        className={`rounded-2xl border-2 p-5 shadow-sm ${
          phoneStatus === "carrier_locked"
            ? "border-amber-400 bg-amber-50/70"
            : calc.isHeavy || (phoneStatus === "us_iphone_esim_only" && needsPlus86)
              ? "border-red-300 bg-red-50/60"
              : "border-slate-900 bg-slate-900 text-white"
        }`}
      >
        {(() => {
          const isDark =
            phoneStatus !== "carrier_locked" &&
            !calc.isHeavy &&
            !(phoneStatus === "us_iphone_esim_only" && needsPlus86);
          return (
            <div className="space-y-2.5 text-sm">
              <div className={`flex flex-wrap items-center justify-between gap-2 ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                <span className="font-semibold">
                  📊{" "}
                  {tx(
                    t4(
                      `Your ${days}-day total need: ~${Math.round(calc.rawEst)} GB (${calc.dailyRaw.toFixed(1)} GB/day · incl. hotel night usage & 20% buffer)`,
                      `您的 ${days} 天总需求：约 ${Math.round(calc.rawEst)} GB（日均 ${calc.dailyRaw.toFixed(1)} GB · 含酒店夜间用量与 20% 冗余）`,
                      `${days}日間の必要データ目安：約${Math.round(calc.rawEst)}GB（1日あたり${calc.dailyRaw.toFixed(1)}GB・夜間利用＆20%予備込み）`,
                      `${days}일 총 예상 데이터: 약 ${Math.round(calc.rawEst)}GB (일평균 ${calc.dailyRaw.toFixed(1)}GB · 호텔 야간 사용량 및 20% 여유 포함)`,
                    ),
                    lang,
                  )}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    isDark ? "bg-emerald-500/20 text-emerald-300" : "bg-red-100 text-red-800"
                  }`}
                >
                  {tx(
                    t4(
                      `Buy ${calc.tierGb} GB Fixed Pack`,
                      `建议买 ${calc.tierGb} GB 固定总量包`,
                      `${calc.tierGb}GB 固定容量パック推奨`,
                      `${calc.tierGb}GB 고정 용량 추천`,
                    ),
                    lang,
                  )}
                </span>
              </div>

              <div className={`text-base font-bold leading-snug ${isDark ? "text-white" : "text-slate-950"}`}>
                💡 {tx(verdict, lang)}
              </div>

              <div
                className={`flex flex-wrap items-center gap-x-3 gap-y-1 border-t pt-2.5 text-xs font-semibold ${
                  isDark ? "border-slate-700 text-emerald-300" : "border-slate-300/70 text-emerald-800"
                }`}
              >
                <span>
                  💰{" "}
                  {tx(
                    t4(
                      `Est. cost: ~${calc.priceRange} USD — Save ~85% vs US/UK/AU home carrier roaming ($${calc.homeCarrierLow}–$${calc.homeCarrierHigh} for ${days} days)`,
                      `预计花费：约 ${calc.priceRange} 美元 — 比开通美/英/澳本国运营商漫游（${days} 天约 $${calc.homeCarrierLow}–$${calc.homeCarrierHigh}）立省 ~85%！`,
                      `費用目安：${calc.priceRangeJa} — 日本3大キャリアの海外定額（${days}日間で約${calc.jpCarrierCost.toLocaleString("en-US")}円）より大幅に節約！`,
                      `예상 비용: 약 ${calc.priceRange} USD — 통신사 해외 로밍(${days}일 기준 $${calc.homeCarrierLow}~$${calc.homeCarrierHigh}) 대비 약 85% 절약!`,
                    ),
                    lang,
                  )}
                </span>
              </div>
            </div>
          );
        })()}
      </div>

      {/* STEP 2 OF RESULT FLOW: 2 High-Trust Matched Action Cards (collapsed when ahamo/Rakuten covers trip!) */}
      {jpCarrierCoversTrip && !showPaidForIncludedCarrier ? (
        <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50/70 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-emerald-950">
                🎉 {carrier === "ahamo" ? "ahamo（30GB無料・15日間）" : "楽天モバイル（月2GB無料）"}で追加eSIMの購入は不要です！
              </div>
              <p className="mt-1 text-xs leading-relaxed text-emerald-900">
                {carrier === "ahamo"
                  ? `今回の${days}日間（目安約${Math.round(calc.rawEst)}GB）はahamoの海外ローミング無料枠内で収まります。現地到着後、「設定」→「モバイル通信」→「データローミング」をONにするだけでVPN不要でLINE・Googleが使えます。`
                  : `今回の${days}日間（目安約${Math.round(calc.rawEst)}GB）は楽天モバイルの月2GB無料枠で十分カバーできます。出発前にmy 楽天モバイルで海外ローミングをONにしておきましょう。`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowPaidForIncludedCarrier(true)}
              className="shrink-0 rounded-lg border border-emerald-400 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
            >
              念のため予備eSIMプランも見る ▾
            </button>
          </div>
        </div>
      ) : (
      <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50/60 to-white p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-600" />
            <h3 className="text-base font-bold text-slate-900">
              {showEsimCards
                ? tx(
                    t4(
                      `Best Matched ${regionLabelEn} eSIMs (${days} Days · ${calc.tierGb} GB)`,
                      `为您精准匹配的${regionLabelZh} eSIM（${days} 天 · ${calc.tierGb} GB）`,
                      `あなたに最適な${regionLabelJa} eSIM（${days}日間・${calc.tierGb}GB）`,
                      `맞춤 추천 ${regionLabelKo} eSIM (${days}일 · ${calc.tierGb}GB)`,
                    ),
                    lang,
                  )
                : phoneStatus === "physical_only"
                  ? tx(
                      t4(
                        "Matched Options for Physical-SIM-Only Phones",
                        "为仅支持实体卡手机匹配的推荐方案",
                        "物理SIM専用スマホ向けおすすめプラン",
                        "물리 유심 전용 스마트폰 추천 플랜",
                      ),
                      lang,
                    )
                  : tx(
                      t4(
                        "Only Working Options for Carrier-Locked Phones",
                        "为合约锁卡手机匹配的唯一可行方案",
                        "SIMロック端末で使える確実な通信プラン",
                        "통신사 락 단말기에서 사용 가능한 유일한 방법",
                      ),
                      lang,
                    )}
            </h3>
          </div>
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
            {tx(
              t4(
                "International Roaming · Zero Setup",
                "合规国际漫游 · 零配置",
                "国際ローミング・面倒な設定不要",
                "국제 로밍 · 별도 설정 불필요",
              ),
              lang,
            )}
          </span>
        </div>

        {showEsimCards ? (
          <div className="grid gap-4 md:grid-cols-2">
            {/* Card A: Trip.com Best Match */}
            <div className="flex flex-col justify-between rounded-xl border-2 border-red-200 bg-white p-4 shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-red-600 px-2 py-0.5 text-[11px] font-bold text-white">
                    {calc.isHeavy
                      ? tx(
                          t4(
                            "🏆 Best Match · Heavy Work No-Throttle",
                            "🏆 最佳匹配 · 重度办公不断流",
                            "🏆 ベストマッチ・仕事も快適な無制限速度",
                            "🏆 최적 추천 · 업무용 속도제한 없음",
                          ),
                          lang,
                        )
                      : tx(
                          t4(
                            "🏆 Best Value · #1 Pick",
                            "🏆 最佳匹配 · 高性价比首选",
                            "🏆 コスパ最強・一番人気",
                            "🏆 가성비 최고 · 1순위 추천",
                          ),
                          lang,
                        )}
                  </span>
                  <span className="text-sm font-extrabold text-slate-900">
                    {lang === "ja" ? `${calc.tripPriceJa}（${calc.tierGb}GB）` : `~${calc.tripPrice} USD (${calc.tierGb}GB)`}
                  </span>
                </div>

                <div className="mt-2.5 text-base font-bold text-slate-900">
                  {tx(
                    t4(
                      `Trip.com ${includeHkMacau ? "Greater China" : "China"} 5G Roaming eSIM`,
                      `Trip.com 官方${includeHkMacau ? "大中华区" : "中国"} 5G 漫游 eSIM`,
                      `Trip.com ${includeHkMacau ? "中華圏周遊" : "中国"} 5GローミングeSIM`,
                      `Trip.com ${includeHkMacau ? "중화권 통합" : "중국"} 5G 로밍 eSIM`,
                    ),
                    lang,
                  )}
                </div>

                {/* App Availability Bar */}
                <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] font-medium">
                  <span className="rounded bg-emerald-50 px-2 py-0.5 text-emerald-800">
                    ✅ {tx(t4("Google / IG / YouTube / WhatsApp", "Google / IG / YouTube / WhatsApp", "Google / LINE / IG / YouTube", "구글 / 카카오톡 / 인스타 / 유튜브"), lang)}
                  </span>
                  <span className="rounded bg-emerald-50 px-2 py-0.5 text-emerald-800">
                    ✅ {tx(t4("No VPN Needed (Singapore IP)", "免翻墙直连 (新加坡路由)", "VPN不要（シンガポール経由）", "VPN 불필요 (싱가포르 라우팅)"), lang)}
                  </span>
                  <span className="rounded bg-emerald-50 px-2 py-0.5 text-emerald-800">
                    ✅ {tx(t4("Hotspot", "个人热点", "テザリング対応", "핫스팟 공유"), lang)}
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-600">
                    ❌ {tx(t4("No +86 number", "无 +86 号码", "+86番号なし", "+86 번호 없음"), lang)}
                  </span>
                </div>

                {/* Exact Option to Select Cheat Strip */}
                <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs leading-relaxed text-slate-700">
                  <span className="font-bold text-slate-900">
                    📌 {tx(t4("Exact option to select on Trip.com:", "点进 Trip.com 后怎么选不踩坑：", "Trip.comで失敗しない選び方：", "Trip.com에서 실수 없이 고르는 법:"), lang)}
                  </span>{" "}
                  {tx(
                    t4(
                      `Pick [${calc.tripDaysPick} Days] + select [Total ${calc.tierGb}GB] Fixed Data (do NOT pick the default 1GB/day or 2GB/day daily-reset tab!). QR code arrives by email.`,
                      `天数选 [${calc.tripDaysPick} 天]；流量请认准点选 [Total ${calc.tierGb}GB] 固定总量（不要选默认 1GB/day 或 2GB/day 每日重置款！）。下单后二维码发邮箱。`,
                      `日数は「${calc.tripDaysPick}日間」、容量は「Total ${calc.tierGb}GB」固定総容量を選択してください（初期選択の1GB/日・2GB/日リセット型は避けましょう）。購入後メールでQRが届きます。`,
                      `기간은 [${calc.tripDaysPick}일], 데이터는 [Total ${calc.tierGb}GB] 고정 총용량 탭을 선택하세요(기본 1GB/일·2GB/일 리셋형 선택 금지!). 결제 후 이메일로 QR 코드가 발송됩니다.`,
                    ),
                    lang,
                  )}
                </div>
              </div>

              <a
                href="https://www.trip.com/things-to-do/list?keyword=China+eSIM"
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
              >
                {tx(
                  t4(
                    `View Exact ${calc.tierGb}GB Plan on Trip.com`,
                    `去 Trip.com 查看精确 ${calc.tierGb}GB 套餐`,
                    `Trip.comで${calc.tierGb}GBプランを見る`,
                    `Trip.com에서 ${calc.tierGb}GB 상품 보기`,
                  ),
                  lang,
                )}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            {/* Card B: Airalo Easy 1-Tap App (honest about 20GB cap if >20GB) */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-slate-900 px-2 py-0.5 text-[11px] font-bold text-white">
                    {tx(
                      t4(
                        "✨ Alternative · 1-Tap App Install",
                        "✨ 备选方案 · App 免扫码一键装",
                        "✨ 代替案・アプリからワンタップ設定",
                        "✨ 대안 · 앱에서 원탭 간편 설치",
                      ),
                      lang,
                    )}
                  </span>
                  <span className="text-sm font-extrabold text-slate-900">
                    {lang === "ja" ? calc.airaloPriceJa : `~${calc.airaloPrice} USD`}
                  </span>
                </div>

                <div className="mt-2.5 text-base font-bold text-slate-900">
                  {tx(
                    t4(
                      `Airalo ${includeHkMacau ? "Asialink Regional" : "Chinacom"} eSIM`,
                      `Airalo ${includeHkMacau ? "亚洲多国区域" : "中国"} eSIM`,
                      `Airalo ${includeHkMacau ? "アジア周遊（Asialink）" : "中国（Chinacom）"} eSIM`,
                      `Airalo ${includeHkMacau ? "아시아 통합(Asialink)" : "중국(Chinacom)"} eSIM`,
                    ),
                    lang,
                  )}
                </div>

                {/* App Availability Bar */}
                <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] font-medium">
                  <span className="rounded bg-emerald-50 px-2 py-0.5 text-emerald-800">
                    ✅ {tx(t4("Google / WhatsApp / IG", "Google / WhatsApp / IG", "Google / LINE / Instagram", "구글 / 카카오톡 / 인스타"), lang)}
                  </span>
                  <span className="rounded bg-emerald-50 px-2 py-0.5 text-emerald-800">
                    ✅ {tx(t4("1-Tap Install & Live Meter", "App 一键装卡 + 实时查余量", "アプリ直接インストール＆残量確認", "앱 원탭 설치 & 실시간 잔량 확인"), lang)}
                  </span>
                  <span className="rounded bg-amber-50 px-2 py-0.5 text-amber-800">
                    ⚠️ {tx(t4("Check SG IP for TikTok/ChatGPT", "用 TikTok 需核对新加坡路由", "TikTok/ChatGPTはシンガポール経由か要確認", "틱톡/ChatGPT는 싱가포르 라우팅 확인 필요"), lang)}
                  </span>
                  {calc.tierGb > 20 && (
                    <span className="rounded bg-amber-50 px-2 py-0.5 text-amber-900">
                      ⚠️ {tx(t4("20 GB max/pack (1-tap in-app top-up)", "单包 20 GB 封顶（支持 App 内一键续充）", "1パック最大20GB（アプリで即チャージ可）", "단일 최대 20GB (앱 내 원탭 충전 가능)"), lang)}
                    </span>
                  )}
                </div>

                {/* Exact Option to Select Cheat Strip */}
                <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs leading-relaxed text-slate-700">
                  <span className="font-bold text-slate-900">
                    📌 {tx(t4("Exact option to select on Airalo:", "点进 Airalo 后怎么选：", "Airaloでの選び方：", "Airalo에서 고르는 법:"), lang)}
                  </span>{" "}
                  {calc.tierGb > 20
                    ? tx(
                        t4(
                          "Select the [20 GB / 30 Days] Fixed Total pack (largest single pack on Airalo). For heavy remote work, top up with 1 tap inside the Airalo app when usage hits 80%.",
                          "选择 [20 GB / 30 Days] 固定总量包（Airalo 单包最高 20 GB 封顶）。重度办公用到 80% 时在 App 内一键续充即可。",
                          "最大容量の「20GB / 30日間」パックを選び、使用量が80%に達したらアプリからワンタップで追加チャージするのがスムーズです。",
                          "가장 큰 [20GB / 30일] 고정 용량 패키지를 선택하고, 사용량이 80%에 도달하면 Airalo 앱에서 원탭으로 간편 충전하세요.",
                        ),
                        lang,
                      )
                    : tx(
                        t4(
                          `Select the [${calc.tierGb} GB / 30 Days] Fixed Total pack — installs directly inside the Airalo app with zero QR code scanning.`,
                          `直接选 [${calc.tierGb} GB / 30 Days] 固定总量包——App 内一键自动装卡，无需扫码，24 小时英文客服。`,
                          `「${calc.tierGb}GB / 30日間」固定パックを選択。QRコード読み取り不要で、アプリ内からワンタップで自動設定できます。`,
                          `[${calc.tierGb}GB / 30일] 고정 용량 패키지를 선택하세요. QR 스캔 없이 Airalo 앱에서 바로 설치됩니다.`,
                        ),
                        lang,
                      )}
                </div>
              </div>

              <a
                href={includeHkMacau ? "https://www.airalo.com/asia-esim" : AFFILIATES.esim.url}
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
              >
                {tx(t4("View Airalo Plans", "查看 Airalo 套餐详情", "Airaloのプランを見る", "Airalo 요금제 보기"), lang)}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        ) : phoneStatus === "physical_only" ? (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div>
                <span className="rounded bg-blue-100 px-2 py-0.5 text-[11px] font-bold text-blue-800">
                  {tx(t4("Option A · Airport Pickup", "方案 A · 机场柜台自取", "プランA・空港カウンター受取", "옵션 A · 공항 수령"), lang)}
                </span>
                <div className="mt-2 text-base font-bold text-slate-900">
                  {tx(
                    t4(
                      "China Physical SIM or Roaming Pocket Wi-Fi",
                      "中国机场自取实体旅游卡 / 随身漫游 Wi-Fi 蛋",
                      "中国旅行用 物理SIM または ローミングポケットWi-Fi",
                      "중국 물리 유심 또는 로밍 포켓 와이파이",
                    ),
                    lang,
                  )}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {tx(
                    t4(
                      "Pre-book online and pick up at Beijing, Shanghai or Guangzhou arrival halls. Roaming Pocket Wi-Fi connects up to 5 devices seamlessly.",
                      "行前网订，落地北京/上海/广州机场到达厅直接领取。随身漫游 Wi-Fi 蛋支持最多 5 台设备，国际漫游通道无缝用海外 App。",
                      "出発前に予約して北京・上海・広州の到着ロビーでそのまま受取。ローミングポケットWi-Fiなら最大5台まで同時接続でき、普段のアプリも快適に使えます。",
                      "출발 전 예약 후 베이징·상하이·광저우 공항 도착장에서 바로 수령하세요. 로밍 포켓 와이파이는 최대 5대까지 동시 연결되며 평소 쓰던 앱을 그대로 이용할 수 있습니다.",
                    ),
                    lang,
                  )}
                </p>
              </div>
              <a
                href="https://www.trip.com/things-to-do/list?keyword=China+WiFi+SIM+card"
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
              >
                {tx(
                  t4(
                    "Browse Physical SIM & Wi-Fi on Trip.com",
                    "去 Trip.com 查看实体卡与随身 Wi-Fi",
                    "Trip.comで物理SIM・Wi-Fiを探す",
                    "Trip.com에서 물리 유심·와이파이 보기",
                  ),
                  lang,
                )}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div>
                <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-800">
                  {tx(t4("Option B · Pre-Order / Klook", "方案 B · 行前预订 / 邮寄", "プランB・事前購入（Klook）", "옵션 B · 사전 구매 (Klook)"), lang)}
                </span>
                <div className="mt-2 text-base font-bold text-slate-900">
                  {tx(
                    t4(
                      "Greater China Roaming Physical SIM (or 5ber Adapter)",
                      "香港大中华漫游实体卡（或 5ber 写卡器）",
                      "中華圏ローミング物理SIM（または5berアダプター）",
                      "중화권 로밍 물리 유심 (또는 5ber 어댑터)",
                    ),
                    lang,
                  )}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {tx(
                    t4(
                      "Plug-and-play HK/Greater China roaming physical SIM with seamless international app access, or a 5ber physical adapter for Android.",
                      "插卡即用的香港大中华漫游实体卡（国际漫游直连海外 App），或用 5ber 写卡器让安卓实体卡手机支持 eSIM。",
                      "挿すだけで使える香港・中華圏ローミング物理SIMなら海外アプリもそのまま利用可能。Android機なら5berアダプターでeSIM対応化もできます。",
                      "꽂기만 하면 바로 개통되는 홍콩·중화권 로밍 유심으로 평소 앱을 그대로 쓰거나, 안드로이드 폰이라면 5ber 어댑터로 eSIM을 사용할 수 있습니다.",
                    ),
                    lang,
                  )}
                </p>
              </div>
              <a
                href="https://www.klook.com/search/result/?query=China%20SIM%20card%20WiFi"
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
              >
                {tx(
                  t4(
                    "Compare SIM & Pocket Wi-Fi on Klook",
                    "去 Klook 对比实体卡与 Wi-Fi 蛋",
                    "Klookで物理SIM・Wi-Fiを比較",
                    "Klook에서 유심·포켓 와이파이 비교",
                  ),
                  lang,
                )}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-xl border border-amber-300 bg-white p-4 shadow-sm">
              <div>
                <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                  {tx(t4("Works on Locked Phones · #1 Pick", "锁卡机唯一推荐 · 方案 A", "SIMロック端末OK・一番おすすめ", "통신사 락 기기 가능 · 1순위 추천"), lang)}
                </span>
                <div className="mt-2 text-base font-bold text-slate-900">
                  {tx(
                    t4(
                      "Airport Roaming Pocket Wi-Fi Rental",
                      "机场租赁随身漫游 Wi-Fi 蛋（Pocket Wi-Fi）",
                      "空港レンタル ローミング対応ポケットWi-Fi",
                      "공항 대여 로밍 포켓 와이파이",
                    ),
                    lang,
                  )}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {tx(
                    t4(
                      "Your locked phone connects via regular Wi-Fi — no SIM swap needed. Seamless international app access for up to 5 devices.",
                      "锁卡手机直接连 Wi-Fi 即可，完全不受运营商锁限制。机场到达厅取还，全家多台设备共享国际漫游高速网络。",
                      "SIMロック端末でも通常のWi-Fi接続だけでOK。SIM入れ替え不要で、最大5台まで普段どおりのアプリがスムーズに使えます。",
                      "통신사 락이 걸린 휴대폰도 일반 와이파이로 바로 연결됩니다. 유심 교체 없이 최대 5대까지 평소 앱을 원활하게 사용할 수 있습니다.",
                    ),
                    lang,
                  )}
                </p>
              </div>
              <a
                href="https://www.klook.com/search/result/?query=China%20Pocket%20WiFi"
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
              >
                {tx(
                  t4(
                    "Book Roaming Pocket Wi-Fi on Klook",
                    "去 Klook 预订随身漫游 Wi-Fi",
                    "KlookでローミングWi-Fiを予約",
                    "Klook에서 로밍 포켓 와이파이 예약",
                  ),
                  lang,
                )}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div>
                <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-800">
                  {tx(t4("Alternative · No Extra Device", "备选方案 · 不多带设备", "代替案・荷物が増えない", "대안 · 추가 기기 없음"), lang)}
                </span>
                <div className="mt-2 text-base font-bold text-slate-900">
                  {tx(
                    t4(
                      "Home Carrier International Roaming Pass",
                      "开通母国运营商国际漫游日包",
                      "契約中キャリアの海外ローミング定額プラン",
                      "국내 통신사 해외 로밍 패스 이용",
                    ),
                    lang,
                  )}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {tx(
                    t4(
                      "AT&T Day Pass ($12/day), Verizon TravelPass ($12/day), or T-Mobile Go5G/Magenta (often includes 5 GB free China roaming).",
                      "例如 AT&T / Verizon 国际漫游日包（约 $12/天）或 T-Mobile 部分套餐自带免费 5 GB 中国漫游流量，无需换卡。",
                      "ahamo（追加料金なし）や楽天モバイル（月2GB無料）、ドコモ・au・ソフトバンクの海外定額プランならSIM交換不要でそのまま使えます。",
                      "SKT 바로(baro) 요금제, KT 로밍 데이터 함께ON, LG U+ 로밍패스 등 국내 통신사 로밍을 신청하면 유심 교체 없이 바로 사용할 수 있습니다.",
                    ),
                    lang,
                  )}
                </p>
              </div>
              <div className="mt-4 rounded-lg bg-slate-100 px-3 py-2 text-center text-xs font-semibold text-slate-700">
                {tx(
                  t4(
                    "Activate in your home carrier app before takeoff",
                    "起飞前在您的母国运营商 App 中开通即可",
                    "出発前に契約中キャリアのアプリで申し込むだけ",
                    "출국 전 사용 중인 통신사 앱에서 미리 신청하세요",
                  ),
                  lang,
                )}
              </div>
            </div>
          </div>
        )}
      </div>
      )}

      {/* STEP 3 OF RESULT FLOW: Offline Cabin Activation 3-Step Card + 1-Click PNG Wallpaper Download */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
          <div>
            <h3 className="text-sm font-bold text-slate-900 sm:text-base">
              ✈️{" "}
              {tx(
                t4(
                  "Cabin Offline Activation: 3-Step Rule",
                  "机舱离线激活 3 步保命口诀",
                  "機内で確認！到着時のeSIM開通3ステップ",
                  "기내에서 바로 확인! 도착 시 eSIM 개통 3단계",
                ),
                lang,
              )}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              {tx(
                t4(
                  "80% of landing disconnects happen because travelers accidentally turn Data Roaming OFF on the China eSIM!",
                  "80% 落地连不上网，都是因为把新买的 China eSIM 自己的【数据漫游】关掉了！",
                  "到着後に繋がらない原因の80%は、中国eSIM側の「データローミング」をオフのままにしていることです！",
                  "도착 후 인터넷이 안 되는 원인의 80%는 중국 eSIM의 '데이터 로밍'을 꺼둔 경우입니다!",
                ),
                lang,
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={downloadOfflineCard}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-red-600"
          >
            <Download className="h-3.5 w-3.5" />
            {downloaded
              ? tx(t4("Saved to Downloads!", "已保存急救图到相册/下载！", "画像を保存しました！", "이미지가 저장되었습니다!"), lang)
              : tx(t4("Save Offline Cabin Card (PNG)", "一键保存《机舱离线急救图》", "オフライン確認カードを保存（PNG）", "오프라인 기내 체크카드 저장 (PNG)"), lang)}
          </button>
        </div>

        <ol className="mt-3.5 space-y-2.5 text-sm text-slate-700">
          <li className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-700">
              1
            </span>
            <span>
              <strong className="text-slate-900">
                {tx(
                  t4(
                    "Install at Home (Keep OFF on Flight):",
                    "在家连 Wi-Fi 提前装卡：",
                    "出発前にWi-Fi環境でインストール（機内ではOFF）：",
                    "출국 전 집 와이파이에서 미리 설치 (비행 중엔 OFF):",
                  ),
                  lang,
                )}
              </strong>{" "}
              {tx(
                t4(
                  "Install before leaving, keep the eSIM OFF until landing so validity days don't start early.",
                  "起飞前装好，落地前先别开，防止提前开始算天数。",
                  "利用日数が早く消費されないよう、出発前に登録だけ済ませ、中国到着まで回線はオフにしておきます。",
                  "사용 일수가 미리 차감되지 않도록 출국 전 설치만 해두고 중국 착륙 전까지는 eSIM 회선을 꺼두세요.",
                ),
                lang,
              )}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-800">
              2
            </span>
            <span>
              <strong className="text-slate-900">
                {tx(
                  t4(
                    "[Home SIM] Line ON · Data Roaming = ❌ OFF:",
                    "【母国原卡】保持开启收银行短信 · 数据漫游 = ❌ 关闭 (OFF)：",
                    "【日本の主回線】回線ON・データローミング = ❌ OFF：",
                    "[한국 원래 유심] 회선 ON · 데이터 로밍 = ❌ OFF:",
                  ),
                  lang,
                )}
              </strong>{" "}
              {tx(
                t4(
                  "Receive Visa/Mastercard 3DS verification texts for free with $0 roaming charges.",
                  "境外免费收银行 3DS 验证码，且绝不产生天价漫游费；同时关闭“允许切换蜂窝数据”。",
                  "クレジットカードの3Dセキュア認証SMSを無料で受信しつつ、ローミング課金ゼロに。「モバイルデータ通信の切り替えを許可」もオフにしましょう。",
                  "카드사 해외결제 인증 문자를 무료로 받으면서 로밍 요금은 0원으로 차단합니다. '셀룰러 데이터 전환 허용'도 꺼두세요.",
                ),
                lang,
              )}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-800">
              3
            </span>
            <span>
              <strong className="text-emerald-800">
                {tx(
                  t4(
                    "[China eSIM] Cellular Data Primary · Data Roaming = ✅ MUST BE ON!:",
                    "【China eSIM】设为蜂窝数据主卡 · 数据漫游 = ✅ 必须开启 (ON)！：",
                    "【中国eSIM】モバイルデータ通信に設定・データローミング = ✅ 必ずON！：",
                    "[중국 eSIM] 셀룰러 데이터 주회선 · 데이터 로밍 = ✅ 반드시 ON!:",
                  ),
                  lang,
                )}
              </strong>{" "}
              {tx(
                t4(
                  "Open your China eSIM line settings and switch Data Roaming ON — a roaming eSIM cannot connect to Chinese towers without it.",
                  "必须进入这张新卡的设置把【数据漫游】设为开启，否则国际漫游 eSIM 绝对连不上中国基站！",
                  "中国eSIMの詳細画面で「データローミング」を必ずオンにしてください。オンにしないと現地の電波を掴みません。",
                  "중국 eSIM 회선 설정에서 '데이터 로밍'을 반드시 켜야 합니다. 켜지 않으면 중국 기지국에 연결되지 않습니다.",
                ),
                lang,
              )}
            </span>
          </li>
        </ol>

        <div className="mt-3.5 flex items-start gap-2 rounded-lg bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <div>
            <strong className="text-slate-900">
              🔧 {tx(t4("No signal after landing?", "落地没信号？", "到着後に電波が入らない時は？", "착륙 후 신호가 안 잡히나요?"), lang)}
            </strong>{" "}
            {tx(
              t4(
                "Toggle Airplane Mode ON for 10 seconds then OFF and wait 60s — or go to Network Selection → turn OFF Automatic → manually pick China Mobile 5G.",
                "开关一次飞行模式等 10 秒再关闭，静等 60 秒；或在“网络选择”里关闭自动，手动选择 China Mobile 5G（中国移动）。",
                "機内モードを10秒オン→オフにして60秒待つか、「ネットワーク選択」で自動をオフにして「China Mobile（中国移動）」を手動選択してください。",
                "비행기 모드를 10초 켰다가 끈 뒤 60초 기다리세요. 그래도 안 되면 '네트워크 선택'에서 자동을 끄고 China Mobile 5G를 수동 선택하세요.",
              ),
              lang,
            )}
          </div>
        </div>

        <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-slate-400">
          <Smartphone className="h-3.5 w-3.5" />
          <span>
            {tx(
              t4(
                "Tip: Turn off iCloud / Google Photos cellular backup before flying so background photo sync doesn't burn your data.",
                "省流提醒：出发前请关闭 iCloud / Google Photos 的蜂窝移动网络自动备份。",
                "節約のコツ：出発前にiCloud写真やGoogleフォトのモバイル通信バックアップをオフにしておくとギガ消費を防げます。",
                "데이터 절약 팁: 출국 전 iCloud / 구글 포토의 모바일 데이터 자동 백업을 꺼두면 데이터 소모를 막을 수 있습니다.",
              ),
              lang,
            )}
          </span>
        </div>
      </div>

      {/* 2026 Real-World China Internet Pitfalls (4 Field-Tested Rules) */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
        <div className="flex items-center gap-2 text-sm font-bold text-amber-950 sm:text-base">
          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" />
          <h3>
            {tx(
              t4(
                "2026 Real-World China Internet Pitfalls (4 Field-Tested Warnings)",
                "2026 中国真实联网避坑清单（4 条实测提醒）",
                "2026年中国ネット接続の落とし穴（実測4つの注意点）",
                "2026 중국 인터넷·eSIM 실전 주의사항 4가지",
              ),
              lang,
            )}
          </h3>
        </div>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-relaxed text-amber-950 sm:text-sm">
          <li>
            <strong>{tx(t4("Hotel Wi-Fi blocks Google/IG/LINE/KakaoTalk:", "酒店 Wi-Fi 默认无法直连海外 App：", "ホテルのWi-Fiは海外アプリが遮断されます：", "호텔 Wi-Fi 연결 시 카톡·구글·인스타가 끊깁니다:"), lang)}</strong>{" "}
            {tx(
              t4(
                "Connecting to hotel or cafe Wi-Fi puts you back behind the firewall—Google, Instagram, YouTube, LINE, and KakaoTalk will immediately stop loading. Switch Wi-Fi OFF and stay on your roaming eSIM whenever using overseas apps.",
                "中国酒店和咖啡馆 Wi-Fi 默认无翻墙能力，一旦连上 Wi-Fi，Google、Instagram、YouTube、LINE、KakaoTalk 会立刻断连。用海外 App 时直接关掉 Wi-Fi 走漫游 eSIM 即可。",
                "中国のホテルWi-Fiに接続するとLINE・Google・Instagram・YouTubeが即座に繋がらなくなります。海外アプリを使う時はWi-FiをオフにしてローミングeSIM通信のまま使ってください。",
                "중국 호텔·카페 Wi-Fi에 연결되면 카카오톡·구글·인스타·유튜브가 즉시 차단됩니다. 해외 앱을 쓸 때는 Wi-Fi를 끄고 로밍 eSIM 데이터를 유지하세요.",
              ),
              lang,
            )}
          </li>
          <li>
            <strong>{tx(t4("Skip unreliable consumer VPNs (e.g. NordVPN):", "别指望常见欧美 VPN（如 NordVPN）：", "一般的なVPN（NordVPN等）は中国で不安定：", "NordVPN 등 일반 VPN은 중국에서 자주 끊깁니다:"), lang)}</strong>{" "}
            {tx(
              t4(
                "Popular Western VPNs frequently fail to connect in China and can even freeze or drop hotel Wi-Fi connections. A no-VPN international roaming eSIM (such as Trip.com China eSIM) is vastly more reliable.",
                "常见欧美 VPN 在中国频繁连不上甚至会导致酒店 Wi-Fi 断线。30 天以内行程强烈优先选免翻墙的国际漫游 eSIM（如 Trip.com 中国 eSIM）。",
                "欧米系VPNは中国現地で繋がらないケースが多く、ホテルWi-Fi自体が不安定になることもあります。短期旅行はVPN不要の国際ローミングeSIM（Trip.com中国eSIM等）が圧倒的に確実です。",
                "유명 해외 VPN은 중국 현지에서 접속이 막히거나 호텔 Wi-Fi까지 먹통이 되는 경우가 많습니다. 단기 여행은 VPN이 필요 없는 트립닷컴 중국 eSIM 같은 로밍 eSIM을 1순위로 쓰세요.",
              ),
              lang,
            )}
          </li>
          <li>
            <strong>{tx(t4("Many eSIMs cannot top up mid-trip:", "部分 eSIM 用完不支持中途续费：", "一部eSIMは使い切りで途中チャージ不可：", "일부 eSIM은 소진 후 중도 충전이 불가합니다:"), lang)}</strong>{" "}
            {tx(
              t4(
                "Several budget China eSIMs cannot be topped up once your data runs out—you'd have to buy and install a brand-new QR code. Always buy one tier above your estimate so you have a comfortable buffer.",
                "不少高性价比中国 eSIM 用完流量后不支持原卡续充，只能重新下单装新卡。建议出发前按测算结果向上买足一档余量。",
                "格安の中国eSIMはデータを使い切ると追加チャージできず新規購入・再設定が必要な場合があります。出発前に少し余裕のある容量（1ランク上）を選んでおくと安心です。",
                "가성비 중국 eSIM 중에는 데이터 소진 시 충전이 안 되어 새 eSIM을 다시 설치해야 하는 상품이 많습니다. 출국 전 예상량보다 넉넉하게 한 단계 높은 용량을 구매하세요.",
              ),
              lang,
            )}
          </li>
          <li>
            <strong>{tx(t4("Bank 2FA SMS rule (Home SIM ON + Data Roaming OFF):", "收本国银行 2FA 短信验证码设置：", "銀行SMS認証の必須設定（主回線ON・データローミングOFF）：", "한국 은행·카드 SMS 인증 문자 수신 설정:"), lang)}</strong>{" "}
            {tx(
              t4(
                "Keep your home SIM line switched ON with international SMS enabled so bank 2FA codes arrive for free, while keeping Data Roaming strictly OFF on your home SIM to avoid $12/day roaming charges.",
                "务必保持本国主号开启以接收免费国际短信（用于银行 2FA 与支付宝/微信刷卡校验），同时严格关闭主号的「数据漫游」防止触发天价漫游费。",
                "日本の主回線はONのまま（海外SMS受信は原則無料）にして、主回線の「データローミング」だけを必ずOFFにすれば、高額請求を防ぎつつ銀行・クレカの3DセキュアSMSを受信できます。",
                "한국 유심 회선은 켜두어 무료 해외 SMS(은행·카드 2FA 인증 문자)를 받되, 한국 유심의 '데이터 로밍'은 반드시 OFF로 꺼두어 요금 폭탄을 방지하세요.",
              ),
              lang,
            )}
          </li>
        </ul>
      </div>
    </div>
  );
}
