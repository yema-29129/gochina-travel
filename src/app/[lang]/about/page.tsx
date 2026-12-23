import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Globe2, ShieldCheck } from "lucide-react";
import { href, isLang, t4, tx } from "@/lib/i18n";
import { absUrl, buildMetadata, breadcrumbLd, organizationLd } from "@/lib/seo";
import { LAST_UPDATED, SITE } from "@/lib/site";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { SafeEmail } from "@/components/SafeEmail";

type P = { params: Promise<{ lang: string }> };

const title = t4(
  "About GoChina (GoChinaDesk)",
  "关于 GoChina（GoChinaDesk）",
  "GoChina（GoChinaDesk）について",
  "GoChina (GoChinaDesk) 소개"
);
const description = t4(
  "How GoChinaDesk verifies 2026 China visa rules, Alipay fees, CAAC battery limits & 12306 rail guides from official agencies—100% free and independent.",
  "了解 GoChinaDesk 的团队使命、如何对照国家移民管理局与民航局等官方信源核验中国旅行规则，以及我们的编辑独立性与纠错机制。",
  "GoChinaDeskの運営方針、中国国家移民管理局・民用航空局・12306など公式発表に基づく検証プロセス、編集の独立性と更新体制をご紹介します。",
  "GoChinaDesk의 운영 원칙, 중국 국가이민관리국·민항국·12306 공식 공지 기반 검증 절차, 편집 독립성 및 정보 업데이트 기준을 안내합니다."
);

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata({ lang, path: "/about", title, description });
}

export default async function AboutPage({ params }: P) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const sections = [
    {
      h: t4("Who we are & our mission", "我们是谁与网站使命", "運営ミッションとブランドについて", "우리의 미션과 브랜드 소개"),
      paragraphs: [
        t4(
          `${SITE.name} (published at gochinadesk.com, also known as GoChinaDesk) is an independent, practical field desk built specifically for international travelers visiting mainland China. Modern China is remarkably safe, fast, and rewarding to explore—yet first-time visitors regularly hit a wall of local digital friction: confusing 240-hour visa-free transit routing rules, linking foreign Visa or Mastercard cards to Alipay and WeChat Pay without triggering 3% fees, staying connected to Google/WhatsApp/LINE/KakaoTalk via compliant international roaming eSIMs, booking 12306 bullet trains with a passport, and avoiding domestic-flight power bank confiscations under China's CCC rule.`,
          `${SITE.name}（官网域名 gochinadesk.com，简称 GoChinaDesk）是一份专为访问中国大陆的国际旅行者打造的独立、实用数字出行工作台。今天的中国安全、高效、交通极度发达，但首次来华的外国游客往往会在本地数字门槛上碰壁：复杂的 240 小时过境免签路线规则、境外 Visa/Mastercard 绑定支付宝与微信并规避超 ¥200 的 3% 手续费、使用合规国际漫游 eSIM 保持海外 App 畅通、用护照在 12306 订高铁票，以及避开国内航班充电宝无 CCC 标志被没收等坑。`,
          `${SITE.name}（ドメイン：gochinadesk.com／通称 GoChinaDesk）は、中国本土を訪れる海外旅行者のために作られた独立系・実践型の旅行情報デスクです。現在の中国は治安が良く移動も快適ですが、初めての旅行者は「ビザ免除・240時間トランジット要件」「海外クレカのAlipay・WeChatPay連携と200元超3%手数料」「LINE・Googleが使える国際ローミングeSIM」「パスポートでの12306新幹線予約」「国内線CCC認証モバイルバッテリー規制」など現地特有のデジタル壁に直面しがちです。`,
          `${SITE.name}(도메인: gochinadesk.com, 브랜드명 GoChinaDesk)는 중국 본토를 찾는 해외 자유여행자를 위해 만들어진 독립 실전 여행 가이드 데스크입니다. 오늘날의 중국은 치안이 우수하고 교통이 매우 편리하지만, 처음 방문하는 여행자는 30일 무비자·240시간 경유 규정, 해외 카드 알리페이·위챗페이 연동 및 200위안 초과 3% 수수료 절감, 카카오톡·구글이 그대로 되는 로밍 eSIM, 여권 기반 12306 고속철도 예매, 국내선 CCC 보조배터리 규정 등 현지 디지털 장벽에서 어려움을 겪곤 합니다.`
        ),
        t4(
          `Our mission is simple: replace outdated forum threads and vague listicles with verified, step-by-step guides, real-time calculators, and offline Chinese show-cards (for taxis, food allergies, pharmacies, and bubble tea orders) that actually work on your phone the moment you step off the plane in Beijing, Shanghai, Chengdu, Xi'an, Guangzhou, or Zhangjiajie.`,
          `我们的使命非常直接：用经过实测核验的分步指南、实时计算器和离线中文大字展示卡（打车、过敏忌口、药店求助、奶茶点单），取代过时的论坛贴和泛泛而谈的游记，让你落地北京、上海、成都、西安、广州或张家界的那一刻，掏出手机就能直接解决问题。`,
          `私たちの目標は明確です。古い掲示板情報や曖昧な旅行ブログに代わり、北京・上海・成都・西安・広州・張家界に降り立った瞬間からスマホ1台で使える「検証済みの手順ガイド」「リアルタイム計算ツール」「オフライン中国語提示カード（タクシー・アレルギー・薬局・ドリンク注文）」を提供することです。`,
          `우리의 목표는 분명합니다. 오래된 블로그나 부정확한 후기 대신 베이징·상하이·청두·시안·광저우·장가계 공항에 내리는 순간부터 스마트폰 하나로 바로 해결할 수 있는 검증된 단계별 가이드, 실시간 계산기, 오프라인 중국어 제시 카드(택시·알레르기·약국·음료 주문)를 제공하는 것입니다.`
        ),
      ],
    },
    {
      h: t4("Editorial & primary-source verification methodology", "官方信源核验与编辑审校流程", "公式一次情報に基づく検証プロセス", "공식 1차 출처 검증 및 편집 기준"),
      paragraphs: [
        t4(
          "China's inbound entry, payment, aviation, and tax-refund rules evolve rapidly. Rather than copying third-party summaries, our editorial workflow verifies every policy date, port name, fee threshold, and penalty directly against primary Chinese government and operator announcements before publishing or updating any page:",
          "中国的入境免签、外卡支付、民航安检与离境退税政策更新极快。我们绝不转抄二手营销号，所有政策生效日期、口岸名单、费率门槛与法律红线在发布或修订前，均直接对照中国官方与运营机构一级公告逐项核验：",
          "中国の入国・決済・航空保安・免税ルールは頻繁に改定されます。GoChinaDeskでは二次情報の転載を避け、施行日・対象口岸・手数料基準・罰則のすべてを以下の一次公式発表と照合したうえで公開・更新しています。",
          "중국의 입국 무비자, 결제, 항공 보안, 택스리펀 규정은 빠르게 바뀝니다. GoChinaDesk는 2차 요약글을 베끼지 않고 모든 시행일, 입국항 목록, 수수료 기준, 법규 내용을 아래 1차 공식 기관 발표와 직접 대조한 뒤 게시 및 업데이트합니다."
        ),
      ],
      bullets: [
        t4(
          "Ministry of Foreign Affairs of China (cs.mfa.gov.cn) — unilateral 30-day visa-free country lists, extension deadlines (such as the 49-country extension through Dec 31, 2028), and consular legalization/Apostille notices.",
          "中国外交部领事服务网（cs.mfa.gov.cn）— 单方面 30 天免签国家名单、延期截止日期（含 49 国延至 2028 年 12 月 31 日公告）及领事认证/附加证明书通知。",
          "中国外交部領事服務網（cs.mfa.gov.cn）— 一方的30日ビザ免除対象国リスト、延長期限（49カ国2028年末延長など）、領事認証・アポスティーユ通知。",
          "중국 외교부 영사서비스망(cs.mfa.gov.cn) — 일방적 30일 무비자 대상국 목록, 연장 기한(49개국 2028년 말 연장 등), 영사확인·아포스티유 공지."
        ),
        t4(
          "National Immigration Administration (NIA / nia.gov.cn & 12367 hotline) — 240-hour visa-free transit port expansions (65 ports across 24 provinces), Hainan 30-day visa-free lists, Online Arrival Card rollout, and 24-hour accommodation registration rules.",
          "国家移民管理局（NIA / nia.gov.cn 与 12367 热线）— 240 小时过境免签 24 省 65 口岸扩展、海南免签扩容、外国人网上入境卡上线及 24 小时住宿登记规定。",
          "中国国家移民管理局（NIA / nia.gov.cn・12367窓口）— 240時間トランジット免除（24省65口岸）、海南島免除拡大、オンライン入国カード、24時間宿泊登録規定。",
          "중국 국가이민관리국(NIA / nia.gov.cn 및 12367 핫라인) — 240시간 경유 무비자(24개 성 65개 항구), 하이난 무비자 확대, 온라인 입국카드, 24시간 주숙등기 규정."
        ),
        t4(
          "Civil Aviation Administration of China (CAAC) & China Railway 12306 — domestic flight CCC power bank certification enforcement, carry-on Wh limits, 15-day rail ticket release windows, and passport e-gate boarding procedures.",
          "中国民用航空局（CAAC）与铁路 12306 — 国内航班充电宝 CCC 认证查验、随身 Wh 限额、高铁提前 15 天放票规则与外籍护照闸机刷证进站流程。",
          "中国民用航空局（CAAC）＆中国鉄路12306 — 国内線モバイルバッテリーCCC認証規制・Wh上限、新幹線15日前発売ルール、パスポート自動改札乗車手順。",
          "중국민용항공국(CAAC) 및 중국철도 12306 — 국내선 보조배터리 CCC 인증 단속, 기내 반입 Wh 제한, 고속철 15일 전 예매 오픈 및 여권 자동 개찰 절차."
        ),
        t4(
          "People's Bank of China (PBOC), State Taxation Administration (STA), and municipal metro operators — ¥200 Alipay/WeChat Pay foreign-card fee waivers, ¥200 instant 'refund-upon-purchase' departure tax refund thresholds, and contactless foreign-card tap-to-ride metro rollouts.",
          "中国人民银行（PBOC）、国家税务总局（STA）与各地地铁运营方 — 支付宝/微信外卡单笔 ≤ ¥200 免 3% 手续费政策、离境退税 200 元起退与即买即退规则，以及主要城市地铁外卡直接拍卡过闸支持情况。",
          "中国人民銀行（PBOC）・国家税務総局（STA）・各都市地下鉄公式 — アリペイ/WeChatPayの200元以下手数料免除、200元からの即時免税制度、主要都市の海外クレカタッチ乗車対応状況。",
          "중국인민은행(PBOC), 국가세무총국(STA) 및 각 도시 지하철 공사 — 알리페이·위챗페이 200위안 이하 수수료 면제, 200위안 즉시 택스리펀 기준, 주요 도시 해외카드 태그 승차 지원 현황."
        ),
      ],
    },
    {
      h: t4("Four-language synchronization & field testing", "四语种本地化同步与真机实测", "4言語ローカライズと実機テスト", "4개 언어 현지화 동기화 및 실전 검증"),
      paragraphs: [
        t4(
          "Every guide and tool on GoChinaDesk is maintained across English, Simplified Chinese, Japanese, and Korean. Keeping our Chinese version synchronized with English, Japanese, and Korean allows both local Chinese reviewers and international travelers to spot policy nuances immediately. Crucially, we do not rely on blind literal translation: Japanese pages reflect 30-day visa-free travel, JPY rounding, LINE, and ahamo/Rakuten roaming; Korean pages reflect 30-day visa-free weekends, KRW rates, KakaoTalk, Travel Wallet/Travel Log, and Zhangjiajie/Qingdao routes; English pages cover both 30-day visa-free passports (UK/EU/AU/CA) and 240-hour transit travelers (US and others).",
          "GoChinaDesk 全站内容在英语、简体中文、日语、韩语四种语言下保持同步维护。保持中英文与日韩语一致，不仅让国际游客和中文审校者可以交叉复核每一条规则，我们更拒绝生硬机翻：日语版贴合日本旅客 30 天免签、日元整数换算、LINE 与 ahamo/乐天漫游；韩语版贴合 2 晚 3 天/3 晚 4 天周末游、韩元汇率、KakaoTalk、Travel Wallet/Travel Log 与张家界/青岛航线；英文版则同时兼顾 30 天免签国与美国等 240 小时过境免签旅客的真实场景。",
          "GoChinaDeskは英語・簡体字中国語・日本語・韓国語の4言語で全ツールとガイドを同期運用しています。単なる直訳ではなく、日本語版は日本パスポートの30日ビザ免除・日本円整数換算・LINE・ahamo/楽天モバイルのローミング判定に対応し、韓国語版は2泊3日/3泊4日プランやウォン換算、英語版は欧米・豪州のビザ要件に合わせて最適化しています。",
          "GoChinaDesk의 모든 가이드와 도구는 영어·중국어 간체·일본어·한국어 4개 언어로 동기화되어 운영됩니다. 단순 기계 번역 대신 한국어 버전은 한국 여권 30일 무비자, 2박 3일·3박 4일 주말 일정, 원화(KRW) 환산, 카카오톡, 트래블월렛·트래블로그, 장가계·칭다오 노선에 맞춰 현지화했으며, 일본어와 영어 버전도 각국 여행자의 실제 환경에 맞게 최적화했습니다."
        ),
      ],
    },
    {
      h: t4("Editorial independence, funding & correction cadence", "编辑独立性、运营透明与纠错机制", "編集の独立性・運営資金・訂正ポリシー", "편집 독립성, 운영 재원 및 오류 제보 정책"),
      paragraphs: [
        t4(
          `All 17 interactive tools, 49-city HD metro maps, and 60+ guides on ${SITE.name} are 100% free with no login wall or paywall. To cover hosting, mapping, and ongoing policy research costs, we display clearly labeled advertisements (Google AdSense) and include clearly disclosed affiliate links for travel services we genuinely use and recommend (such as Trip.com for passport-friendly train/attraction booking and Singapore-routed roaming eSIM providers). Commercial partnerships never dictate our visa verdicts, fee math, airport warnings, or safety advice—for example, when your home carrier (such as ahamo or T-Mobile) already includes free roaming in China, our eSIM calculator explicitly tells you not to buy an extra eSIM.`,
          `${SITE.name} 上的全部 17 个互动工具、全国 49 城高清地铁图和 60+ 篇攻略全部 100% 免费，无登录墙、无付费墙。为覆盖服务器、带宽与持续政策调研成本，本站展示清晰标注的 Google AdSense 广告，并在我们真实认可的旅行服务（如适合外籍护照订高铁/门票的 Trip.com 及新加坡路由漫游 eSIM）中使用透明披露的联盟链接。商业合作绝不干预签证判定、手续费计算、机场提醒或安全建议——例如当用户本国运营商已含免费漫游时，我们的 eSIM 工具会明确建议无需额外购买。`,
          `${SITE.name}の17個のツール、49都市高画質地下鉄マップ、60本以上のガイドはログイン不要・完全無料で利用できます。運営・調査費を賄うため、明示された広告（Google AdSense）と実際に推奨できるサービス（Trip.comやローミングeSIM等）のアフィリエイトリンクを掲載していますが、商業提携がビザ判定・手数料計算・安全注意喚起に影響することは一切ありません。たとえばahamoなど無料ローミング付きキャリア利用者には、追加eSIMを買わないよう明示しています。`,
          `${SITE.name}의 17개 무료 도구, 49개 도시 고화질 지하철 노선도, 60편 이상의 가이드는 로그인이나 유료 결제 없이 100% 무료로 제공됩니다. 서버 및 지속적인 정책 검증 비용을 충당하기 위해 명확히 구분된 광고(Google AdSense)와 실제 추천하는 여행 서비스(트립닷컴, 로밍 eSIM 등)의 제휴 링크를 포함합니다. 다만 상업적 제휴는 비자 판정, 수수료 계산, 안전 경고에 절대 영향을 미치지 않습니다.`
        ),
        t4(
          `Every guide displays its last-verified date (currently ${LAST_UPDATED}) in both visible text and structured metadata. If you notice a newly changed metro fare, airline check-in rule, or port policy during your trip in China, email our editorial desk via the Contact page below—verified corrections are typically published within 48 hours and pushed to search engines immediately.`,
          `每篇指南都在页面正文与结构化元数据中标明最后核验日期（当前版本：${LAST_UPDATED}）。如果你在来华旅途中发现地铁票价调整、航司值机口径变化或新口岸政策，欢迎通过下方联系页面发邮件反馈——经核实的更新通常在 48 小时内上线并同步推送搜索引擎。`,
          `各ガイドには最終確認日（現在：${LAST_UPDATED}）を本文と構造化データの両方に明記しています。現地で地下鉄運賃の変更や空港ルールの更新に気づかれた場合は、下記のお問い合わせページまたは編集部メールまでご連絡ください。事実確認が取れた修正は原則48時間以内に反映します。`,
          `모든 가이드에는 본문과 구조화 데이터 모두에 최종 검증일(현재 기준: ${LAST_UPDATED})이 표시됩니다. 중국 현지 여행 중 바뀐 지하철 요금, 항공사 체크인 기준, 출입국 규정을 발견하시면 아래 문의 페이지 또는 편집부 이메일로 제보해 주세요. 확인된 수정 사항은 통상 48시간 이내에 반영됩니다.`
        ),
      ],
    },
  ];

  const aboutPageLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${absUrl(lang, "/about")}#webpage`,
    url: absUrl(lang, "/about"),
    name: tx(title, lang),
    description: tx(description, lang),
    inLanguage: lang === "zh" ? "zh-Hans" : lang,
    dateModified: LAST_UPDATED,
    isPartOf: { "@id": `${SITE.url}/#website` },
    mainEntity: { "@id": `${SITE.url}/#organization` },
  };

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(lang, [
            { name: tx(t4("Home", "首页", "ホーム", "홈"), lang), path: "/" },
            { name: tx(title, lang), path: "/about" },
          ]),
          aboutPageLd,
          organizationLd(lang),
        ]}
      />
      <PageHeader lang={lang} title={tx(title, lang)} subtitle={tx(description, lang)} crumbs={[{ label: tx(title, lang) }]} />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-red-600">
              <ShieldCheck className="h-4 w-4" />
              {tx(t4("Primary Sources", "官方一级信源", "一次公式情報", "공식 1차 출처"), lang)}
            </div>
            <div className="mt-1.5 text-sm font-semibold text-slate-900">
              {tx(t4("MFA · NIA · CAAC · PBOC · 12306", "外交部 · 移民局 · 民航局 · 央行 · 12306", "外交部・NIA・CAAC・PBOC・12306", "외교부·NIA·CAAC·PBOC·12306"), lang)}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-blue-600">
              <Globe2 className="h-4 w-4" />
              {tx(t4("Coverage", "全站覆盖", "対応範囲", "제공 범위"), lang)}
            </div>
            <div className="mt-1.5 text-sm font-semibold text-slate-900">
              {tx(t4("17 Free Tools · 60+ Guides · 4 Languages", "17 个免费工具 · 60+ 攻略 · 4 种语言", "17ツール・60+ガイド・4言語同期", "17개 무료 도구·60+ 가이드·4개 언어"), lang)}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-emerald-600">
              <CheckCircle2 className="h-4 w-4" />
              {tx(t4("Last Verified", "最近核验", "最終検証日", "최종 검증일"), lang)}
            </div>
            <div className="mt-1.5 text-sm font-semibold text-slate-900">{LAST_UPDATED}</div>
          </div>
        </div>

        {sections.map((s, i) => (
          <section key={i} className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-900">{tx(s.h, lang)}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-slate-700">
              {s.paragraphs.map((p, pi) => (
                <p key={pi}>{tx(p, lang)}</p>
              ))}
            </div>
            {s.bullets && (
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
                {s.bullets.map((b, bi) => (
                  <li key={bi} className="flex gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{tx(b, lang)}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-100 p-5 text-sm text-slate-600">
          <div>
            {tx(
              t4(
                `Last verified: ${LAST_UPDATED}. Spotted a policy change or have a question?`,
                `最后核验：${LAST_UPDATED}。发现政策更新或有建议？`,
                `最終確認日：${LAST_UPDATED}。最新情報の提供や修正依頼はお気軽にどうぞ。`,
                `최종 검증일: ${LAST_UPDATED}. 정책 변경 제보나 문의 사항이 있으신가요?`
              ),
              lang
            )}
          </div>
          <div className="flex flex-wrap items-center gap-4 font-semibold">
            <SafeEmail className="select-all text-slate-700" />
            <Link href={href(lang, "/contact")} className="text-red-600 hover:underline">
              {tx(t4("Contact us →", "联系我们 →", "お問い合わせ →", "문의하기 →"), lang)}
            </Link>
            <Link href={href(lang, "/for-agents")} className="text-slate-700 hover:text-slate-900 hover:underline">
              {tx(t4("AI & Agent Guide →", "AI / Agent 接入指南 →", "AI・Agentガイド →", "AI / Agent 가이드 →"), lang)}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
