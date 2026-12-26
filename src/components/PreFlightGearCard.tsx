import Link from "next/link";
import { ArrowRight, BatteryCharging, ExternalLink, Luggage, ShieldCheck } from "lucide-react";
import { href, t4, tx, type L, type Lang } from "@/lib/i18n";
import { AFFILIATE_DISCLOSURE, SHOPPING_AFFILIATE_URLS } from "@/config/affiliates";

interface GearItem {
  id: string;
  title: L;
  why: L;
  specBadge: L;
  getUrl: (lang: Lang) => string | null;
  cta: L;
  fallbackPath?: string;
  fallbackCta?: L;
}

const PRE_FLIGHT_GEAR: GearItem[] = [
  {
    id: "powerbank",
    title: t4(
      "CCC / Airline-Compliant Power Bank (Anker 10,000mAh)",
      "CCC 合规快充充电宝（Anker 10,000mAh）",
      "機内持込対応モバイルバッテリー（Anker 10,000mAh）",
      "기내 반입 규격 보조배터리 (Anker 10,000mAh)"
    ),
    why: t4(
      "Under 100Wh with crisp capacity markings for international flights; if taking China domestic flights, confirm the CCC logo or buy a CCC Anker locally upon arrival.",
      "100Wh 以内且参数清晰，满足国际航段随身登机；若含中国国内航段，务必认准外壳 CCC 标志或落地购买国产 3C 标 Anker。",
      "100Wh以下・鮮明印字で国際線に安心。中国国内線に乗る場合はCCCマーク有無を確認するか、現地でCCC付きを購入しましょう。",
      "100Wh 이하 선명한 용량 표기로 국제선 반입에 안전합니다. 중국 국내선 탑승 시에는 CCC 마크 여부를 확인하거나 현지에서 CCC 인증 제품을 구매하세요."
    ),
    specBadge: t4("≤100Wh · Carry-On Only", "≤100Wh · 仅限随身", "100Wh以下・機内持込", "100Wh 이하 · 기내 수하물"),
    getUrl: SHOPPING_AFFILIATE_URLS.amazonPowerbank,
    cta: t4("Check on Amazon", "在 Amazon 查看", "Amazonで見る", "아마존에서 보기"),
    fallbackPath: "/guides/shopping-tax-refund#china-shopping-deals",
    fallbackCta: t4("See China CCC Buying Guide", "查看国内 3C 充电宝购买攻略", "中国現地CCC購入ガイド", "중국 현지 CCC 구매 가이드"),
  },
  {
    id: "adapter",
    title: t4(
      "Universal Travel Power Adapter (China Type A & Type I)",
      "全球通用转换插头（含中国国标三扁插 Type I）",
      "全世界対応マルチ変換プラグ（中国A/Iタイプ対応）",
      "전 세계 멀티 어댑터 (중국 11자·삼발이 Type I 지원)"
    ),
    why: t4(
      "Chinese hotels use 220V sockets combining flat 2-pin (Type A) and angled 3-pin (Type I). A compact GaN universal adapter charges phone + laptop simultaneously.",
      "中国酒店插座为 220V，常见两扁（Type A）与八字三扁（Type I），带一个多口 GaN 全球转换插头可同时充手机与电脑。",
      "中国のホテルは220V（A/Iタイプ複合）。USB-C複数口付きのGaNマルチ変換プラグならスマホとPCを同時に急速充電できます。",
      "중국 호텔은 220V(A/I 타입 복합 콘센트)를 사용합니다. 멀티 GaN 어댑터 하나면 스마트폰과 노트북을 동시에 충전할 수 있습니다."
    ),
    specBadge: t4("220V · Type A / I · USB-C", "220V · 国标适配", "220V・A/Iタイプ対応", "220V · 중국 콘센트 호환"),
    getUrl: SHOPPING_AFFILIATE_URLS.amazonAdapter,
    cta: t4("Check on Amazon", "在 Amazon 查看", "Amazonで見る", "아마존에서 보기"),
  },
  {
    id: "rfid",
    title: t4(
      "RFID-Blocking Passport Holder & SIM Pin Wallet",
      "RFID 防盗刷护照夹（含卡槽与取卡针位）",
      "スキミング防止パスポートケース（カード・SIMピン収納）",
      "RFID 차단 여권 지갑 (카드·유심핀 수납)"
    ),
    why: t4(
      "In China you must carry your physical passport daily for high-speed rail e-gates, museum entry, and ¥200+ tax refunds — a slim waterproof sleeve prevents wear and bends.",
      "在中国坐高铁刷闸机、进热门景区与办理退税每天都要出示护照原件，轻薄防水 RFID 护照夹能保护芯片与折页。",
      "中国では新幹線改札・観光地入場・免税手続きで毎日パスポート原本を提示します。防滴スリムケースがあると傷みや汚れを防げます。",
      "중국에서는 고속철도 개찰구, 관광지 입장, 택스리펀까지 매일 실물 여권을 휴대해야 하므로 슬림 방수 여권 케이스가 필수입니다."
    ),
    specBadge: t4("Daily Passport Essential", "每日随身护证", "毎日の提示に必携", "매일 여권 휴대 필수"),
    getUrl: SHOPPING_AFFILIATE_URLS.amazonRfid,
    cta: t4("Check on Amazon", "在 Amazon 查看", "Amazonで見る", "아마존에서 보기"),
  },
  {
    id: "comfort-kit",
    title: t4(
      "Pocket Tissues, Wet Wipes & Travel Stomach Relief Kit",
      "便携纸巾/湿巾 + 电解质与肠胃应急包",
      "ポケットティッシュ・除菌シート＆常備胃腸薬セット",
      "휴대용 휴지·물티슈 & 상비 지사제·전해질 키트"
    ),
    why: t4(
      "Many public restrooms outside upscale malls do not stock toilet paper, and rich Sichuan/street food can surprise sensitive stomachs during the first 48 hours.",
      "除高端商场外，不少景区公厕不免费提供纸巾；随身备好小包抽纸、湿巾与常用肠胃药/电解质粉，关键时刻极省心。",
      "観光地の公衆トイレはトイレットペーパーがない場合が多く、現地の油・香辛料対策にポケットティッシュと胃腸薬の携行が安心です。",
      "관광지 공중화장실은 휴지가 없는 경우가 많고, 향신료·기름진 음식에 대비해 휴대용 휴지와 상비 소화제·지사제를 챙기면 든든합니다."
    ),
    specBadge: t4("Real Traveler Lifesaver", "高频救命小物", "現地で本当に助かる", "현지 실전 필수템"),
    getUrl: SHOPPING_AFFILIATE_URLS.amazonKit,
    cta: t4("Check on Amazon", "在 Amazon 查看", "Amazonで見る", "아마존에서 보기"),
  },
];

export function PreFlightGearCard({
  lang,
  variant = "full",
}: {
  lang: Lang;
  variant?: "full" | "powerbank-alert";
}) {
  if (variant === "powerbank-alert") {
    const pb = PRE_FLIGHT_GEAR[0];
    const amazonUrl = pb.getUrl(lang);
    return (
      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
              <BatteryCharging className="h-5 w-5" />
            </div>
            <div>
              <span className="inline-block rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-bold text-red-700">
                {tx(
                  t4(
                    "Compliant Replacement Option",
                    "合规充电宝替代方案",
                    "ルール適合バッテリー代替案",
                    "규정 준수 보조배터리 대안"
                  ),
                  lang
                )}
              </span>
              <h4 className="mt-1 text-sm font-bold text-slate-900">{tx(pb.title, lang)}</h4>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{tx(pb.why, lang)}</p>
            </div>
          </div>

          <div className="flex w-full flex-wrap gap-2 sm:w-auto">
            {amazonUrl && (
              <a
                href={amazonUrl}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-red-600"
              >
                {tx(pb.cta, lang)}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <Link
              href={href(lang, "/guides/shopping-tax-refund#china-shopping-deals")}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-red-300 hover:text-red-700"
            >
              {tx(
                t4(
                  "Buy CCC Power Bank in China (Save ~30%)",
                  "国内买 3C 充电宝（省 30% + 可退税）",
                  "中国現地でCCC対応品を買う（約30%安）",
                  "중국 현지 CCC 제품 구매 팁 (약 30% 절약)"
                ),
                lang
              )}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
        <p className="mt-2.5 text-[11px] text-slate-500">{tx(AFFILIATE_DISCLOSURE, lang)}</p>
      </div>
    );
  }

  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex items-center gap-2">
        <Luggage className="h-5 w-5 text-red-600" />
        <h2 className="text-lg font-bold text-slate-900">
          {tx(
            t4(
              "4 Pre-Flight China Essentials Worth Packing Before You Fly",
              "出发去中国前最值得备齐的 4 件刚需装备",
              "中国出発前に用意しておきたい必須トラベルギア4選",
              "중국 출국 전 미리 챙기면 좋은 필수 준비물 4가지"
            ),
            lang
          )}
        </h2>
      </div>
      <p className="mt-1 text-xs text-slate-600">
        {tx(
          t4(
            "Tested by frequent inbound travelers to avoid airport confiscation, dead batteries, and hotel socket surprises.",
            "基于高频来华旅客实测整理，避开机场充电宝被扣、插座不匹配与日常救急痛点。",
            "空港での没収トラブルやコンセント不一致を防ぐため、中国渡航者の実体験から厳選した4アイテムです。",
            "공항 보조배터리 압수, 콘센트 불일치 등 중국 여행 실전 트러블을 막아주는 핵심 준비물 4가지입니다."
          ),
          lang
        )}
      </p>

      <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
        {PRE_FLIGHT_GEAR.map((item) => {
          const amazonUrl = item.getUrl(lang);
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4"
            >
              <div>
                <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200">
                  {tx(item.specBadge, lang)}
                </span>
                <h3 className="mt-2 text-sm font-bold text-slate-900">{tx(item.title, lang)}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{tx(item.why, lang)}</p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {amazonUrl && (
                  <a
                    href={amazonUrl}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-red-600"
                  >
                    {tx(item.cta, lang)}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {item.fallbackPath && item.fallbackCta && (
                  <Link
                    href={href(lang, item.fallbackPath)}
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition hover:border-red-300 hover:text-red-700"
                  >
                    {tx(item.fallbackCta, lang)}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-3 text-[11px] text-slate-500">
        <ShieldCheck className="mr-1 inline h-3.5 w-3.5 text-slate-400" />
        {tx(AFFILIATE_DISCLOSURE, lang)}
      </p>
    </section>
  );
}
