import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLang, t4, tx } from "@/lib/i18n";
import { buildMetadata, breadcrumbLd } from "@/lib/seo";
import { LAST_UPDATED, SITE } from "@/lib/site";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";

type P = { params: Promise<{ lang: string }> };
const title = t4("Terms of Use", "使用条款", "利用規約", "이용약관");
const description = t4(
  "Terms governing your use of GoChina travel guides, interactive tools, and downloadable show-cards.",
  "使用 GoChina 旅行指南、交互式工具和可下载展示卡的相关条款。",
  "GoChinaの旅行ガイド、インタラクティブツール、ダウンロード可能な提示カードのご利用条件について定めています。",
  "GoChina 여행 가이드, 인터랙티브 도구 및 다운로드 가능한 제시 카드의 이용 조건을 안내합니다."
);

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata({ lang, path: "/terms", title, description });
}

export default async function TermsPage({ params }: P) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const sections = [
    {
      h: t4("1. Informational use only", "1. 仅供参考", "1. 情報提供のみを目的としています", "1. 정보 제공 목적 한정"),
      p: t4(
        `By accessing ${SITE.name}, you agree that all guides, visa checkers, fee calculators, allergy cards, and pharmacy reference tables are provided for general informational purposes only. They do not constitute legal, immigration, financial, or medical advice.`,
        `访问 ${SITE.name} 即表示你同意：本网站的所有指南、免签检查器、费用计算器、过敏卡和药店对照表仅作一般信息参考，不构成法律、出入境、金融或医疗建议。`,
        `${SITE.name}をご利用いただくことで、当サイトのすべてのガイド、ビザチェッカー、手数料計算機、アレルギーカード、薬局対照表が一般的な情報提供のみを目的としていることに同意したものとみなされます。これらは法律、出入国管理、金融、または医療上の助言を構成するものではありません。`,
        `${SITE.name}에 접속함으로써 귀하는 본 사이트의 모든 가이드, 무비자 확인기, 수수료 계산기, 알레르기 카드 및 약국 대조표가 일반적인 정보 제공 목적으로만 제공된다는 점에 동의하게 됩니다. 이러한 내용은 법률, 출입국, 금융 또는 의료 자문에 해당하지 않습니다.`
      ),
    },
    {
      h: t4("2. Your responsibility to verify", "2. 用户的核实责任", "2. 利用者ご自身による確認義務", "2. 이용자의 직접 확인 의무"),
      p: t4(
        "Entry regulations, airline boarding rules, train schedules, attraction opening hours, exchange rates, and medical dosages can change without notice. You are solely responsible for verifying visa eligibility with official Chinese diplomatic missions, the National Immigration Administration (nia.gov.cn), and your airline before departure, and for confirming ingredients and medications with restaurant staff or licensed pharmacists.",
        "入境规定、航司登机规则、列车时刻、景点开放时间、汇率和用药剂量均可能随时变动。你有责任在出发前向中国驻外使领馆、国家移民管理局（nia.gov.cn）及航空公司核实签证资格，并在就餐或购药时向餐厅人员或执业药师当面确认配料与用药安全。",
        "入国規定、航空会社の搭乗条件、列車時刻、観光施設の営業時間、為替レート、医薬品の用法・用量は予告なく変更される場合があります。出発前に中国在外公館、中国国家移民管理局（nia.gov.cn）およびご利用の航空会社へビザ要件をご自身で確認する責任があり、食事や医薬品購入の際も必ず店舗スタッフまたは資格を有する薬剤師へ原材料・服用方法をご確認ください。",
        "입국 규정, 항공사 탑승 수칙, 열차 시간표, 관광지 운영 시간, 환율, 의약품 복용량 등은 사전 예고 없이 변경될 수 있습니다. 출발 전 중국 대사관·영사관, 중국 국가이민관리국(nia.gov.cn) 및 이용 항공사를 통해 비자 자격을 직접 확인하고, 식사나 의약품 구매 시 식당 직원 또는 면허를 소지한 약사에게 원재료와 복용 안전성을 확인하는 것은 전적으로 이용자의 책임입니다."
      ),
    },
    {
      h: t4("3. Intellectual property", "3. 知识产权", "3. 知的財産権", "3. 지식재산권"),
      p: t4(
        `Original text, translations, tables, and interactive tools on ${SITE.name} are protected by copyright. You may print or save personal copies (such as allergy cards, taxi cards, and itineraries) for your own trip, but you may not bulk-scrape or republish our content without written permission.`,
        `${SITE.name} 上的原创文字、翻译、表格和交互工具受版权保护。你可以为个人旅行打印或保存副本（如过敏卡、打车卡和行程单），但未经书面许可不得批量抓取或转载本站内容。`,
        `${SITE.name}に掲載されているオリジナルテキスト、翻訳、一覧表、インタラクティブツールは著作権により保護されています。ご自身の旅行のために個人利用の範囲で印刷・保存（アレルギーカード、タクシーカード、旅程表など）することは可能ですが、書面による事前の許可なく当サイトの内容を一括スクレイピングまたは無断転載することは禁止します。`,
        `${SITE.name}의 독창적인 텍스트, 번역, 표 및 인터랙티브 도구는 저작권법의 보호를 받습니다. 개인 여행을 위해 알레르기 카드, 택시 카드, 여행 일정표 등의 사본을 인쇄하거나 저장하는 것은 허용되지만, 서면 허가 없이 본 사이트의 콘텐츠를 대량 수집(스크래핑)하거나 무단 재배포할 수 없습니다.`
      ),
    },
    {
      h: t4("4. Limitation of liability", "4. 责任限制", "4. 責任の制限", "4. 책임의 제한"),
      p: t4(
        `To the fullest extent permitted by law, ${SITE.name} and its contributors shall not be liable for any denied boarding, missed flights, financial fees, allergic reactions, or other losses arising from the use of this website. Last updated: ${LAST_UPDATED}.`,
        `在法律允许的最大范围内，${SITE.name} 及其贡献者不对因使用本网站而产生的拒载、误机、资金费用、过敏反应或其他损失承担责任。最后更新日期：${LAST_UPDATED}。`,
        `法令で認められる最大限の範囲において、${SITE.name}およびその寄稿者は、当サイトの利用に起因して生じた搭乗拒否、乗り遅れ、各種手数料の発生、アレルギー反応、その他の損害について一切の責任を負いません。最終更新日：${LAST_UPDATED}。`,
        `법률이 허용하는 최대 범위 내에서 ${SITE.name} 및 기여자는 본 웹사이트 이용으로 인해 발생한 탑승 거부, 항공편 놓침, 금융 수수료, 알레르기 반응 또는 기타 어떠한 손해에 대해서도 책임을 지지 않습니다. 최종 업데이트: ${LAST_UPDATED}.`
      ),
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbLd(lang, [{ name: tx(t4("Home", "首页", "ホーム", "홈"), lang), path: "/" }, { name: tx(title, lang), path: "/terms" }])} />
      <PageHeader lang={lang} title={tx(title, lang)} subtitle={tx(description, lang)} crumbs={[{ label: tx(title, lang) }]} />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
        {sections.map((s, i) => (
          <section key={i} className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">{tx(s.h, lang)}</h2>
            <p className="mt-2 leading-relaxed text-slate-700">{tx(s.p, lang)}</p>
          </section>
        ))}
      </div>
    </>
  );
}
