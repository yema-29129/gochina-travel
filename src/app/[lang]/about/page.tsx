import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { href, isLang, t4, tx } from "@/lib/i18n";
import { buildMetadata, breadcrumbLd } from "@/lib/seo";
import { LAST_UPDATED, SITE } from "@/lib/site";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";

type P = { params: Promise<{ lang: string }> };
const title = t4("About GoChina", "关于 GoChina", "GoChina について", "GoChina 소개");
const description = t4(
  "Who runs GoChina, how we research and update our China travel guides, and our editorial independence policy.",
  "GoChina 由谁运营、我们如何调研和更新中国旅行指南，以及我们的编辑独立性原则。",
  "GoChinaの運営体制、中国旅行ガイドの調査・更新プロセス、および編集の独立性に関する方針をご紹介します。",
  "GoChina의 운영 주체, 중국 여행 가이드의 조사 및 업데이트 방식, 그리고 편집 독립성 원칙을 안내합니다."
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
      h: t4("Our mission", "我们的使命", "私たちのミッション", "우리의 미션"),
      p: t4(
        `${SITE.name} is an independent, practical field guide built specifically for international travelers visiting mainland China. Traveling in China is remarkably safe and convenient once you understand the local digital ecosystem—from 240-hour visa-free transit rules and linking foreign cards to Alipay, to navigating high-speed rail stations and avoiding domestic flight power-bank confiscations. Our goal is to replace vague travel blogs with accurate, actionable tools and step-by-step guides.`,
        `${SITE.name} 是一份专为访问中国大陆的国际旅行者打造的独立、实用出行指南。只要了解当地的数字生态——从 240 小时过境免签规则和外卡绑定支付宝，到高铁站乘车和避开国内航班充电宝被没收——在中国旅行其实非常安全且便捷。我们的目标是用准确、可落地的工具和分步指南取代泛泛而谈的游记。`,
        `${SITE.name}は、中国本土を訪れる海外旅行者のために作られた独立系・実践型の旅行ガイドです。240時間トランジットビザ免除のルールや海外クレジットカードのAlipay連携、高速鉄道駅の乗り方、国内線でのモバイルバッテリー没収対策など、現地のデジタル環境さえ理解すれば、中国旅行は驚くほど安全で快適になります。曖昧な旅行ブログに代わり、正確ですぐに役立つツールと手順ガイドを届けることが私たちの目標です。`,
        `${SITE.name}는 중국 본토를 방문하는 해외 여행자를 위해 만든 독립적이고 실용적인 현지 가이드입니다. 240시간 경유 무비자 규정과 해외 카드 알리페이(Alipay) 연동부터 고속철도역 이용법, 중국 국내선 보조배터리 압수 예방까지 현지의 디지털 생태계만 제대로 이해하면 중국 여행은 놀라울 만큼 안전하고 편리합니다. 막연한 여행 블로그 대신 정확하고 실전에 바로 쓸 수 있는 도구와 단계별 가이드를 제공하는 것이 우리의 목표입니다.`
      ),
    },
    {
      h: t4("How we verify information", "我们如何核实信息", "情報の確認・検証方法", "정보 검증 방식"),
      p: t4(
        "Visa policies, transit port lists, tax refund rules, and aviation regulations are cross-checked against official notices from the National Immigration Administration (NIA), Civil Aviation Administration of China (CAAC), China Railway 12306, and municipal airport authorities. Every guide displays its last-updated date, and our bilingual English/Chinese pages stay 1:1 synchronized so both international travelers and Chinese-speaking reviewers can verify every detail.",
        "签证政策、过境口岸名单、离境退税规则和民航规定均对照国家移民管理局（NIA）、中国民航局（CAAC）、中国铁路 12306 及各地机场官方公告交叉核对。每篇指南均标注最后更新日期，且英文与中文页面保持 1:1 同步，方便国际游客与中文审校者核查每一处细节。",
        "ビザ規定、トランジット対象口岸一覧、出国免税（タックスリファンド）ルール、航空保安規定は、中国国家移民管理局（NIA）、中国民用航空局（CAAC）、中国鉄路12306および各空港の公式発表と照合して確認しています。各ガイドには最終更新日を明記しており、英語・中国語ページを1対1で同期させることで、海外旅行者も中国語話者のレビュー担当者も細部まで検証できるようにしています。",
        "비자 정책, 경유 입국항 목록, 출국 세금 환급 규정, 항공 보안 수칙은 중국 국가이민관리국(NIA), 중국민용항공국(CAAC), 중국철도 12306 및 각 지역 공항의 공식 공지를 교차 확인하여 검증합니다. 모든 가이드에는 최종 업데이트 날짜를 표시하며, 영어와 중국어 페이지를 1:1로 동기화해 해외 여행자와 중국어 검수자 모두가 세부 사항을 정확히 확인할 수 있도록 유지하고 있습니다."
      ),
    },
    {
      h: t4("Editorial independence & how this site is funded", "编辑独立性与网站运营方式", "編集の独立性とサイト運営について", "편집 독립성과 사이트 운영 방식"),
      p: t4(
        `All guides, calculators, and offline Chinese show-cards on ${SITE.name} are 100% free to use. To keep the site running without paywalls, we display clearly labeled advertisements (such as Google AdSense) and use affiliate links for travel services we genuinely recommend (such as Trip.com, travel eSIMs, and Wise). Commercial partnerships never influence our safety warnings, fee calculations, or visa rule checks.`,
        `${SITE.name} 上的所有指南、计算器和离线中文展示卡均 100% 免费使用。为了在无付费墙的前提下维持网站运营，我们会展示清晰标注的广告（如 Google AdSense），并在我们真心推荐的旅行服务（如 Trip.com、旅游 eSIM 和 Wise）中使用联盟推广链接。商业合作绝不影响我们的安全提示、费用计算或免签规则校验。`,
        `${SITE.name}のガイド、各種計算ツール、オフライン対応の中国語提示カードはすべて完全無料でご利用いただけます。有料課金なしでサイトを運営し続けるため、明示された広告（Google AdSenseなど）を掲載しているほか、実際に推奨できる旅行サービス（Trip.com、海外旅行用eSIM、Wiseなど）にはアフィリエイトリンクを使用しています。商業的な提携が安全上の注意喚起や手数料計算、ビザ要件の確認結果に影響を与えることは一切ありません。`,
        `${SITE.name}의 모든 가이드, 계산기, 오프라인 중국어 제시 카드는 100% 무료로 이용할 수 있습니다. 유료 결제 장벽 없이 사이트를 운영하기 위해 명확히 표시된 광고(Google AdSense 등)를 게재하며, 실제로 추천하는 여행 서비스(Trip.com, 여행용 eSIM, Wise 등)에 제휴 링크를 사용합니다. 상업적 제휴가 안전 주의사항, 수수료 계산, 무비자 규정 확인 결과에 영향을 미치는 일은 절대 없습니다.`
      ),
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbLd(lang, [{ name: tx(t4("Home", "首页", "ホーム", "홈"), lang), path: "/" }, { name: tx(title, lang), path: "/about" }])} />
      <PageHeader lang={lang} title={tx(title, lang)} subtitle={tx(description, lang)} crumbs={[{ label: tx(title, lang) }]} />
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-10 sm:px-6">
        {sections.map((s, i) => (
          <section key={i} className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-900">{tx(s.h, lang)}</h2>
            <p className="mt-3 leading-relaxed text-slate-700">{tx(s.p, lang)}</p>
          </section>
        ))}
        <div className="rounded-xl border border-slate-200 bg-slate-100 p-5 text-sm text-slate-600">
          {tx(t4(`Last updated: ${LAST_UPDATED}. Have a correction or question? `, `最后更新：${LAST_UPDATED}。有纠错或建议？`, `最終更新日：${LAST_UPDATED}。修正のご連絡やご質問がありますか？ `, `최종 업데이트: ${LAST_UPDATED}. 수정 제보나 문의 사항이 있으신가요? `), lang)}
          <Link href={href(lang, "/contact")} className="font-semibold text-red-600 hover:underline">
            {tx(t4("Contact us →", "联系我们 →", "お問い合わせ →", "문의하기 →"), lang)}
          </Link>
        </div>
      </div>
    </>
  );
}
