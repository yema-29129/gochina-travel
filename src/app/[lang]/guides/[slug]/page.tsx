import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Clock, ArrowRight } from "lucide-react";
import { href, isLang, LANGS, t4, tx } from "@/lib/i18n";
import { absUrl, buildMetadata, articleLd, breadcrumbLd, faqLd } from "@/lib/seo";
import { LAST_UPDATED } from "@/lib/site";
import { GUIDES, getGuide } from "@/data/guides";
import { CHINA_SHOPPING_DEALS } from "@/data/chinaShoppingDeals";
import { CITY_METROS, COUNTRY_VISAS, TRAIN_ROUTES } from "@/data/programmatic";
import { getTool } from "@/data/tools";
import type { ToolId } from "@/data/types";
import { UI } from "@/data/ui";
import { PageHeader } from "@/components/PageHeader";
import { Blocks } from "@/components/Blocks";
import { Faq } from "@/components/Faq";
import { IconBox } from "@/components/IconBox";
import { JsonLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";
import { HelpContactCard } from "@/components/HelpContactCard";
import { PreTripJourneyBar, stepForGuide } from "@/components/PreTripJourneyBar";
import { OnlineArrivalChecklist } from "@/components/OnlineArrivalChecklist";
import { ShoppingDealsTable, ShoppingProductCards } from "@/components/ShoppingDealsSection";
import { PreFlightGearCard } from "@/components/PreFlightGearCard";
import { EmailChecklistCard } from "@/components/EmailChecklistCard";
import { LeadInquiryForm } from "@/components/LeadInquiryForm";

type P = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return LANGS.flatMap((lang) => GUIDES.map((g) => ({ lang, slug: g.slug })));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, slug } = await params;
  const g = getGuide(slug);
  if (!g || !isLang(lang)) return {};
  return buildMetadata({ lang, path: `/guides/${slug}`, title: g.seoTitle ?? g.title, description: g.summary, type: "article" });
}

const HUB: Record<string, string> = { visa: "/visa", money: "/money", food: "/money", transport: "/transport", practical: "/guides" };

const GUIDE_TOOLS: Record<string, [ToolId, ToolId]> = {
  "visa-free-countries": ["visa-checker", "packing-checklist"],
  "240-hour-transit": ["visa-checker", "powerbank-airport"],
  "china-tourist-visa-l": ["visa-checker", "packing-checklist"],
  "special-visa-free": ["visa-checker", "crowd-calendar"],
  "online-arrival-card": ["visa-checker", "packing-checklist"],
  "arrival-immigration": ["visa-checker", "rescue-cards"],
  "alipay-wechat-pay": ["payment-fee-calculator", "currency-converter"],
  "atm-cash-dcc": ["currency-converter", "payment-fee-calculator"],
  "sending-money-to-china": ["currency-converter", "payment-fee-calculator"],
  "internet-esim": ["app-checker", "esim-calculator"],
  "essential-apps": ["app-checker", "esim-calculator"],
  "high-speed-trains": ["china-metro-maps", "ticket-alarm"],
  "metro-didi-maps": ["china-metro-maps", "taxi-card"],
  "domestic-flights": ["powerbank-airport", "packing-checklist"],
  "airports": ["powerbank-airport", "taxi-card"],
  "shared-bikes": ["china-metro-maps", "payment-fee-calculator"],
  "driving-in-china": ["taxi-card", "rescue-cards"],
  "food-ordering-allergies": ["chinese-dish-decoder", "allergy-card"],
  "bubble-tea-coffee": ["chinese-dish-decoder", "phrasebook"],
  "food-delivery-luggage": ["chinese-dish-decoder", "taxi-card"],
  "shopping-tax-refund": ["tax-refund-calculator", "currency-converter"],
  "hotels-in-china": ["taxi-card", "budget-estimator"],
  "medications-customs-lost-phone": ["rescue-cards", "packing-checklist"],
  "attraction-tickets": ["ticket-alarm", "crowd-calendar"],
  "when-to-go": ["crowd-calendar", "budget-estimator"],
  "safety-health": ["rescue-cards", "phrasebook"],
  "no-chinese-phone-number": ["app-checker", "esim-calculator"],
  "daily-realities-culture-shock": ["phrasebook", "rescue-cards"],
  "solo-travel-china": ["budget-estimator", "crowd-calendar"],
  "hong-kong-to-mainland": ["visa-checker", "china-metro-maps"],
  "china-travel-scams": ["rescue-cards", "phrasebook"],
  "what-to-pack-for-china": ["packing-checklist", "powerbank-airport"],
};

const RECOMMENDED_TOOLS_TITLE = t4(
  "Interactive Tools for This Step",
  "本步配套交互工具（强烈推荐）",
  "このステップで役立つ無料ツール",
  "이 단계에 꼭 필요한 무료 도구"
);

export default async function GuidePage({ params }: P) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const guide = getGuide(slug);
  if (!guide) notFound();
  const t = UI[lang];
  const title = tx(guide.title, lang);
  const related = (guide.related ?? []).map(getGuide).filter((g): g is NonNullable<typeof g> => !!g);

  // One contextual mini action card for the right rail (replaces the cluttered category list)
  const railAction =
    slug === "airports"
      ? {
          badge: t4("Late Arrival?", "深夜落地？", "深夜到着ですか？", "심야 도착인가요?"),
          title: t4("Pre-Book English Airport Pickup", "预订英文举牌接机", "空港送迎を事前予約（ネームボード）", "공항 픽업 사전 예약 (영문 피켓)"),
          desc: t4("Fixed price from ~$28 USD · Free flight-delay wait.", "一口价约 $28 美元起 · 航班延误免费等。", "定額約4,200円〜・フライト遅延時も無料待機。", "정액 약 3만 8천원~ · 항공편 연착 무료 대기."),
          cta: t4("Check Pickup Prices", "查看接机一口价", "送迎料金を見る", "픽업 요금 확인"),
          href: "#arrival-pickup",
          external: false,
        }
      : slug === "domestic-flights"
        ? {
            badge: t4("3-Second Check", "3 秒自检", "3秒チェック", "3초 자가 진단"),
            title: t4("Will Security Confiscate Your Power Bank?", "你的充电宝会被没收吗？", "モバイルバッテリーは没収される？", "내 보조배터리 압수될까요?"),
            desc: t4("Calculate Wh & check the CCC domestic flight rule instantly.", "立刻换算 Wh 并核对国内航班 CCC 规定。", "Wh換算と中国国内線CCC認証ルールを即チェック。", "Wh 계산과 중국 국내선 CCC 규정을 바로 확인하세요."),
            cta: t4("Run Instant Check", "立即自检", "今すぐ判定する", "바로 확인하기"),
            href: "#power-bank-ccc",
            external: false,
          }
        : slug === "metro-didi-maps"
          ? {
              badge: t4("In the Taxi?", "正在打车？", "タクシー乗車中？", "택시 탑승 중인가요?"),
              title: t4("Live Taxi Address Show-Card", "实时出租车全屏地址卡", "運転手に見せる中国語住所カード", "기사님께 보여주는 전체화면 주소 카드"),
              desc: t4("Type your hotel address & show it full-screen to the driver.", "输入酒店中文地址，一键全屏给司机看。", "ホテルの中国語住所を特大表示してそのまま提示。", "호텔 중국어 주소를 입력해 큰 글씨로 바로 보여주세요."),
              cta: t4("Jump to Taxi Card", "打开地址卡", "住所カードを開く", "주소 카드 열기"),
              href: "#taxis",
              external: false,
            }
          : slug === "alipay-wechat-pay"
            ? {
                badge: t4("Alipay & WeChat Tool", "支付神器", "アリペイ計算ツール", "알리페이 계산기"),
                title: t4("¥200 Fee Calculator & Card Setup Guide", "支付宝 200 元手续费计算器与绑卡图解", "200元3%手数料計算＆クレカ登録ガイド", "알리페이 200위안 3% 수수료 계산기"),
                desc: t4(
                  "Calculate exact 3% fees + bank FX costs, and see the 3 QR scan scenarios.",
                  "精准计算 3% 平台费与银行货转费，对照 3 种扫码场景防踩坑。",
                  "3%手数料と為替コストを即計算。個人QR・店舗QRの違いも図解。",
                  "3% 수수료와 환전 비용을 즉시 계산하고 3가지 QR 결제 상황을 확인하세요."
                ),
                cta: t4("Open Payment Calculator", "打开支付计算器", "決済計算ツールを開く", "결제 계산기 열기"),
                href: href(lang, "/tools/payment-fee-calculator"),
                external: false,
              }
            : slug === "240-hour-transit" || slug === "visa-free-countries"
            ? {
                badge: t4("10-Second Check", "10 秒自查", "10秒ビザ判定", "10초 무비자 확인"),
                title: t4("Verify Your Passport & 240h Route", "立刻测算你的护照与 240h 路线", "パスポート＆240時間ルートを即判定", "여권 및 240시간 경유 노선 즉시 확인"),
                desc: t4(
                  "Check 30-day visa-free, A→China→C legality, exact exit deadline & restricted spots.",
                  "一键核对 30 天免签、A→中国→C 路线合规性、精确离境截止时间与禁去景点。",
                  "30日免除・A→中国→Cルート・正確な出国期限・立入制限エリアを一発チェック。",
                  "30일 무비자, A→중국→C 규정, 정확한 출국 마감 시각과 금지 구역을 바로 확인."
                ),
                cta: t4("Open Visa & Transit Checker", "打开签证与过境检测器", "ビザチェッカーを開く", "무비자 확인기 열기"),
                href: href(lang, "/tools/visa-checker"),
                external: false,
              }
            : slug === "shopping-tax-refund"
            ? {
                badge: t4("Instant Calculator", "实时算账", "免税計算ツール", "환급 계산기"),
                title: t4("Calculate Your 9% Net Tax Refund", "秒算你能拿回多少退税款", "手取り約9%の免税額を今すぐ計算", "내 9% 실수령 택스리펀 바로 계산"),
                desc: t4(
                  "Enter your RMB purchase amount to see exact 11% gross, 2% agency fee & net payout.",
                  "输入购物人民币金额，立刻算出毛退税、代理费与实际到手退税额。",
                  "購入額（元）を入力するだけで、11%還付額・手数料・手取り金額を一瞬で計算。",
                  "구매 금액(위안)만 입력하면 11% 환급액, 수수료, 실수령액을 바로 확인합니다."
                ),
                cta: t4("Open Tax Refund Calculator", "打开退税计算器", "免税計算ツールを開く", "택스리펀 계산기 열기"),
                href: href(lang, "/tools/tax-refund-calculator"),
                external: false,
              }
            : slug === "when-to-go"
              ? {
                  badge: t4("Trip Builder", "行程规划", "旅程プランナー", "일정 플래너"),
                  title: t4("Build Your 7–14 Day China Route", "一键生成 7–14 天中国高铁路线", "7〜14日間の中国モデルコース作成", "7~14일 중국 고속철도 일정 만들기"),
                  desc: t4(
                    "Pick your trip length & interests to get a realistic bullet-train itinerary.",
                    "按出行天数与偏好，自动生成不走回头路的中国高铁经典行程。",
                    "日数とテーマを選ぶだけで、新幹線で巡る無理のない中国モデルコースを作成。",
                    "여행 일수와 취향만 고르면 최적의 중국 고속철도 추천 일정을 만들어 드립니다."
                  ),
                  cta: t4("Open Trip Planner", "打开行程规划器", "旅程プランナーを開く", "일정 플래너 열기"),
                  href: href(lang, "/planner"),
                  external: false,
                }
              : slug === "shared-bikes"
                ? {
                    badge: t4("City Transit", "城市交通", "都市交通マップ", "도시 교통"),
                    title: t4("All 49 China City Metro Maps (HD)", "全国 49 城中英双语高清地铁图", "中国全49都市 英語・中国語 地下鉄路線図", "중국 49개 도시 고화질 지하철 노선도"),
                    desc: t4(
                      "Zoomable English & Chinese subway maps + Visa/Mastercard tap-to-ride cities.",
                      "支持放大与全屏查看的中英文地铁图，附支持拍境外外卡进站城市清单。",
                      "拡大表示できる英語・中国語路線図と、Visaタッチ決済対応都市一覧。",
                      "확대 가능한 영문·중문 지하철 노선도와 해외카드 태그 가능 도시 목록."
                    ),
                    cta: t4("Open 49-City Metro Maps", "查看全国地铁图", "地下鉄路線図を見る", "지하철 노선도 보기"),
                    href: href(lang, "/tools/china-metro-maps"),
                    external: false,
                  }
                : {
                    badge: t4("Interactive Tool", "实用工具", "便利ツール", "필수 도구"),
                    title: t4("China eSIM & Data Calculator", "中国上网与 eSIM 流量计算器", "中国eSIM容量計算＆オフラインカード", "중국 eSIM 용량 계산기"),
                    desc: t4(
                      "Match the exact GB tier for your phone & trip length.",
                      "按机型与天数精准匹配流量档位。",
                      "機種と滞在日数から最適なGBプランと設定手順を一発判定。",
                      "기종과 여행 일수에 맞는 정확한 eSIM 데이터 용량을 추천합니다."
                    ),
                    cta: t4("Open Calculator", "打开计算器", "計算ツールを開く", "계산기 열기"),
                    href: href(lang, "/tools/esim-calculator"),
                    external: false,
                  };

  const topToolBanner =
    slug === "alipay-wechat-pay"
      ? {
          badge: t4("Free Interactive Tool", "免费实操工具", "無料ツール", "무료 도구"),
          text: t4(
            "Calculate exact 3% foreign-card fees above ¥200 & compare Alipay, WeChat Pay, TenPayGo & UnionPay:",
            "一键测算外卡单笔超 ¥200 的 3% 手续费，对比支付宝、微信支付与境外卡绑卡步骤：",
            "200元超の3%手数料を即計算＆アリペイ・WeChatPay海外カード設定手順を確認：",
            "200위안 초과 3% 수수료 즉시 계산 및 알리페이·위챗페이 해외카드 등록 가이드:"
          ),
          cta: t4("Open Payment Fee Calculator", "打开支付手续费计算器", "決済手数料計算ツール", "결제 수수료 계산기"),
          to: "/tools/payment-fee-calculator",
        }
      : slug === "shared-bikes"
        ? {
            badge: t4("No +86 SIM? Check Fees & Metro", "无大陆手机号实操工具", "中国番号なしで使う", "중국 번호 없이 이용"),
            text: t4(
              "Link your foreign card to Alipay/WeChat for HelloRide & Meituan bikes (0% fee under ¥200), or open 49-city HD metro maps:",
              "用海外护照与外卡在支付宝/微信里免押金扫码骑车（¥200 以下 0 手续费），测算外卡费率：",
              "海外カード登録のアリペイでハロー・美団シェアサイクルを利用（200元以下手数料0%）：",
              "해외카드 연동 알리페이·위챗페이로 공유자전거 이용(200위안 이하 수수료 0%) 및 요금 확인:"
            ),
            cta: t4("Open Alipay & Fee Calculator", "打开外卡支付计算器", "アリペイ手数料計算ツール", "알리페이 수수료 계산기"),
            to: "/tools/payment-fee-calculator",
          }
        : slug === "shopping-tax-refund"
          ? {
              badge: t4("2026 Instant Calculator", "2026 实时退税计算器", "2026年 免税額計算機", "2026 택스리펀 계산기"),
              text: t4(
                "Enter your RMB purchase amount (¥200+ minimum) to calculate exact 11% VAT, 2% agency fee & ~9% net payout in USD/KRW/JPY:",
                "输入购物人民币金额（满 ¥200 起退），一键算出 11% 增值税、2% 代理费与约 9% 实际到手金额：",
                "購入金額（200元〜）を入力して、11%還付・2%手数料・手取り約9%の日本円額を即計算：",
                "구매 금액(200위안 이상)을 입력해 11% 부가세·2% 수수료·실수령 9% 원화 환급액을 바로 계산:"
              ),
              cta: t4("Open ¥200 Tax Refund Calculator", "打开 200 元退税计算器", "200元免税計算ツール", "200위안 택스리펀 계산기"),
              to: "/tools/tax-refund-calculator",
            }
          : slug === "bubble-tea-coffee"
            ? {
                badge: t4("Free Show-to-Staff Card", "免费全屏点单中文卡", "無料・店員提示カード", "무료 중국어 주문 카드"),
                text: t4(
                  "Skip the language barrier at CHAGEE, HEYTEA, Luckin & MIXUE — build a free full-screen Bubble Tea Chinese Ordering Card (sugar, ice & toppings) and save PNG:",
                  "在霸王茶姬、喜茶、瑞幸、蜜雪冰城零障碍点单——免费生成全屏中文奶茶点单卡（甜度/冰度/小料），支持一键存图离线使用：",
                  "覇王茶姫・喜茶・瑞幸でそのまま見せられる中国語ドリンク注文カード（甘さ・氷・タピオカ）を無料作成＆画像保存：",
                  "패왕차희·헤이티·루이싱커피에서 바로 보여주는 전체화면 중국어 밀크티 주문 카드(당도·얼음)를 무료 생성·저장:"
                ),
                cta: t4("Build Bubble Tea Ordering Card", "生成中文奶茶点单卡", "中国語ドリンク注文カード作成", "중국어 음료 주문 카드 만들기"),
                to: "/tools/allergy-card",
              }
            : null;

  return (
    <>
      <JsonLd
        data={[
          articleLd(lang, {
            title,
            description: tx(guide.summary, lang),
            path: `/guides/${slug}`,
            updated: LAST_UPDATED,
            published: guide.updated,
          }),
          breadcrumbLd(lang, [
            { name: t.home, path: "/" },
            { name: t.categories[guide.category], path: HUB[guide.category] },
            { name: title, path: `/guides/${slug}` },
          ]),
          ...(guide.faq?.length ? [faqLd(lang, guide.faq)] : []),
          ...(slug === "shopping-tax-refund"
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "ItemList",
                  name: tx(
                    t4(
                      "7 Best Things to Buy in China with ¥200 Instant Tax Refund",
                      "来华必买 7 大高差价退税品类清单",
                      "中国旅行で買うべき高コスパ免税7大カテゴリー",
                      "중국 여행 200위안 즉시 환급 필수 쇼핑 7대 품목"
                    ),
                    lang
                  ),
                  url: `${absUrl(lang, "/guides/shopping-tax-refund")}#china-shopping-deals`,
                  numberOfItems: CHINA_SHOPPING_DEALS.length,
                  itemListElement: CHINA_SHOPPING_DEALS.map((deal, idx) => ({
                    "@type": "ListItem",
                    position: idx + 1,
                    name: tx(deal.category, lang),
                    description: `${tx(deal.representativeItem, lang)} — ${tx(deal.savingsPct, lang)}. ${tx(deal.painPoint, lang)}`,
                  })),
                },
              ]
            : []),
        ]}
      />
      <PageHeader
        lang={lang}
        title={title}
        subtitle={tx(guide.summary, lang)}
        crumbs={[{ path: HUB[guide.category], label: t.categories[guide.category] }, { label: title }]}
      >
        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{guide.readMin} {t.minRead}</span>
          <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
            <CheckCircle2 className="h-4 w-4" />
            {tx(t4("Last verified:", "政策核验：", "最終確認日：", "최종 검증일:"), lang)} {LAST_UPDATED}
          </span>
        </div>
      </PageHeader>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_300px]">
        <article className="min-w-0">
          <PreTripJourneyBar currentStep={stepForGuide(slug, guide.category)} lang={lang} />

          {/* Answer-First direct fact summary for travelers & AI citation engines */}
          <section
            aria-label={tx(t4("Quick Answer", "核心结论速览", "結論まとめ", "핵심 요약"), lang)}
            className="mb-6 rounded-xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-wide text-slate-600">
              <span>{tx(t4("Quick Answer (2026 Verified)", "2026 核心结论速览", "2026年 結論まとめ", "2026 핵심 결론 요약"), lang)}</span>
              <span className="font-semibold text-emerald-700">
                {tx(t4("Last verified:", "核验日期：", "確認日：", "검증일:"), lang)} {LAST_UPDATED}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-800">{tx(guide.summary, lang)}</p>
          </section>

          {slug === "online-arrival-card" && <OnlineArrivalChecklist lang={lang} />}

          {topToolBanner && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50/60 p-4">
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold uppercase tracking-wide text-red-700">{tx(topToolBanner.badge, lang)}</div>
                <p className="mt-1 text-sm font-medium leading-snug text-slate-900">{tx(topToolBanner.text, lang)}</p>
              </div>
              <Link
                href={href(lang, topToolBanner.to)}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-700"
              >
                {tx(topToolBanner.cta, lang)}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
          <div className="rounded-xl border border-slate-200 border-l-4 border-l-emerald-600 bg-white p-5 shadow-xs">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-emerald-800">{t.keyPoints}</h2>
            <ul className="space-y-2.5 text-sm">
              {guide.keyPoints.map((k, i) => (
                <li key={i} className="flex gap-2.5 leading-relaxed text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{tx(k, lang)}</span>
                </li>
              ))}
            </ul>
          </div>

          {guide.sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-32">
              <h2 className="mb-2 mt-10 text-2xl font-bold text-slate-900">{tx(s.heading, lang)}</h2>
              <Blocks blocks={s.blocks} lang={lang} />
            </section>
          ))}

          {slug === "shopping-tax-refund" && (
            <div className="mt-10">
              <ShoppingDealsTable lang={lang} />
              <ShoppingProductCards lang={lang} />
            </div>
          )}

          {slug === "what-to-pack-for-china" && <PreFlightGearCard lang={lang} variant="full" />}

          {slug === "working-living-china-business-expats" && (
            <LeadInquiryForm lang={lang} variant="canton-fair" />
          )}

          {(slug === "shopping-tax-refund" ||
            slug === "what-to-pack-for-china" ||
            slug === "visa-free-countries" ||
            slug === "alipay-wechat-pay" ||
            slug === "high-speed-trains") && (
            <EmailChecklistCard lang={lang} source={`guide-${slug}`} />
          )}

          {guide.faq && guide.faq.length > 0 && (
            <section id="faq" className="scroll-mt-32">
              <h2 className="mb-4 mt-12 text-2xl font-bold text-slate-900">{t.faq}</h2>
              <Faq items={guide.faq} lang={lang} />
            </section>
          )}

          {(() => {
            const pair = GUIDE_TOOLS[slug] ?? ["visa-checker", "payment-fee-calculator"];
            const toolCards = pair.map(getTool).filter((x): x is NonNullable<typeof x> => !!x);
            if (!toolCards.length) return null;
            return (
              <section className="no-print mt-12">
                <h2 className="mb-4 text-xl font-bold text-slate-900">{tx(RECOMMENDED_TOOLS_TITLE, lang)}</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {toolCards.map((tool) => (
                    <Link
                      key={tool.id}
                      href={href(lang, `/tools/${tool.id}`)}
                      className="group flex items-start gap-3 rounded-xl border border-red-100 bg-red-50/40 p-4 transition hover:border-red-300 hover:bg-white hover:shadow-sm"
                    >
                      <IconBox name={tool.icon} size="sm" />
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-slate-900 group-hover:text-red-600">{tx(tool.title, lang)}</div>
                        <p className="mt-1 line-clamp-2 text-xs text-slate-600">{tx(tool.desc, lang)}</p>
                      </div>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-red-500" />
                    </Link>
                  ))}
                </div>
              </section>
            );
          })()}

          {(slug === "high-speed-trains" || slug === "hong-kong-to-mainland") && (
            <section className="no-print mt-10 rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="mb-3 text-lg font-bold text-slate-900">
                {tx(
                  t4(
                    "Popular China Bullet Train Route Guides (2026 Fares & Stations)",
                    "热门中国高铁路线专页（2026 票价·车程·车站选择）",
                    "人気の中国新幹線・高速鉄道ルート別ガイド（2026年料金・駅）",
                    "인기 중국 고속철도 노선별 가이드 (2026 요금·역 선택)"
                  ),
                  lang
                )}
              </h2>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {TRAIN_ROUTES.map((r) => (
                  <Link
                    key={r.slug}
                    href={href(lang, `/trains/${r.slug}`)}
                    className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 hover:border-red-300 hover:bg-white hover:text-red-600"
                  >
                    <span>{tx(r.routeName, lang)}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {slug === "metro-didi-maps" && (
            <section className="no-print mt-10 rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="mb-3 text-lg font-bold text-slate-900">
                {tx(
                  t4(
                    "City-by-City China Metro Map Guides (2026)",
                    "热门城市 2026 地铁线路图专页",
                    "主要都市別 地下鉄路線図ガイド 2026",
                    "주요 도시별 중국 지하철 노선도 가이드 2026"
                  ),
                  lang
                )}
              </h2>
              <div className="flex flex-wrap gap-2">
                {CITY_METROS.map((m) => (
                  <Link
                    key={m.slug}
                    href={href(lang, `/metro/${m.slug}`)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-800 hover:border-red-300 hover:bg-white hover:text-red-600"
                  >
                    {tx(m.cityName, lang)} ({m.zhName})
                  </Link>
                ))}
              </div>
            </section>
          )}

          {(slug === "visa-free-countries" || slug === "240-hour-transit") && (
            <section className="no-print mt-10 rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="mb-3 text-lg font-bold text-slate-900">
                {tx(
                  t4(
                    "Country-by-Country China Visa & Transit Guides (2026)",
                    "按护照国家查看来华免签与过境指南（2026）",
                    "国籍別・中国ビザ免除＆トランジットガイド（2026）",
                    "여권 국적별 중국 무비자·경유 입국 가이드 (2026)"
                  ),
                  lang
                )}
              </h2>
              <div className="flex flex-wrap gap-2">
                {COUNTRY_VISAS.map((c) => (
                  <Link
                    key={c.slug}
                    href={href(lang, `/visa/${c.slug}`)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-800 hover:border-red-300 hover:bg-white hover:text-red-600"
                  >
                    {tx(c.country, lang)}
                  </Link>
                ))}
              </div>
            </section>
          )}

          {related.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-4 text-xl font-bold text-slate-900">{t.related}</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {related.map((g) => (
                  <Link key={g.slug} href={href(lang, `/guides/${g.slug}`)} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-red-200 hover:shadow-sm">
                    <IconBox name={g.icon} size="sm" />
                    <span className="font-medium text-slate-900">{tx(g.title, lang)}</span>
                    <ArrowRight className="ml-auto h-4 w-4 text-slate-400" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          <div className="mt-10">
            <HelpContactCard lang={lang} context="general" />
          </div>
        </article>

        <aside className="space-y-4 lg:sticky lg:top-32 lg:self-start">
          <EmailChecklistCard lang={lang} source={`sidebar-guide-${slug}`} variant="compact" />
          <nav className="rounded-xl border border-slate-200 bg-white p-4">
            <h3 className="mb-2 px-2 text-xs font-bold uppercase tracking-wider text-slate-500">{t.onThisPage}</h3>
            <ul className="space-y-0.5 text-sm">
              {guide.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="block rounded-md px-2 py-1.5 text-slate-700 transition hover:bg-slate-50 hover:text-slate-950">
                    {tx(s.heading, lang)}
                  </a>
                </li>
              ))}
              {guide.faq?.length ? (
                <li>
                  <a href="#faq" className="block rounded-md px-2 py-1.5 text-slate-700 transition hover:bg-slate-50 hover:text-slate-950">
                    {t.faq}
                  </a>
                </li>
              ) : null}
            </ul>
          </nav>

          {/* Single contextual mini action card */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
            <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
              {tx(railAction.badge, lang)}
            </span>
            <h3 className="mt-2 text-sm font-bold text-slate-900">{tx(railAction.title, lang)}</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">{tx(railAction.desc, lang)}</p>
            <a
              href={railAction.href}
              className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-600"
            >
              {tx(railAction.cta, lang)}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <AdSlot lang={lang} slot="sidebar" />
        </aside>
      </div>
    </>
  );
}
