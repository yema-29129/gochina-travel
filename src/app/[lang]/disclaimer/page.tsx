import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLang, t4, tx } from "@/lib/i18n";
import { buildMetadata, breadcrumbLd } from "@/lib/seo";
import { LAST_UPDATED, SITE } from "@/lib/site";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";

type P = { params: Promise<{ lang: string }> };
const title = t4("Disclaimer & Affiliate Disclosure", "免责声明与联盟披露", "免責事項・アフィリエイト開示", "면책조항 및 제휴 고지");
const description = t4(
  "Important travel, medical, and visa disclaimers, plus full disclosure of our affiliate links and Google AdSense advertising.",
  "重要的旅行、医疗和签证免责声明，以及我们的联盟推广链接和 Google AdSense 广告完整披露。",
  "旅行・医療・ビザに関する重要な免責事項、および当サイトのアフィリエイトリンクとGoogle AdSense広告に関する開示情報です。",
  "여행·의료·비자에 관한 주요 면책조항과 제휴 링크 및 Google AdSense 광고에 대한 투명한 고지 내용입니다."
);

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata({ lang, path: "/disclaimer", title, description });
}

export default async function DisclaimerPage({ params }: P) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const sections = [
    {
      h: t4("1. No government affiliation", "1. 非官方声明", "1. 政府機関との無関係について", "1. 정부 기관과의 무관성"),
      p: t4(
        `${SITE.name} is an independent travel resource and is not affiliated with, endorsed by, or connected to the Chinese government, the National Immigration Administration (NIA), China Railway, or any embassy or consulate.`,
        `${SITE.name} 是独立的旅行资讯网站，与中国政府、国家移民管理局（NIA）、中国铁路或任何使领馆无任何隶属、背书或关联关系。`,
        `${SITE.name}は独立した旅行情報サイトであり、中国政府、中国国家移民管理局（NIA）、中国鉄路、またはいかなる大使館・領事館とも提携・承認・関連関係はありません。`,
        `${SITE.name}는 독립적인 여행 정보 리소스이며, 중국 정부, 중국 국가이민관리국(NIA), 중국철도 또는 어떠한 대사관·영사관과도 제휴, 승인 또는 관련이 없습니다.`
      ),
    },
    {
      h: t4("2. Affiliate link disclosure", "2. 联盟推广链接披露", "2. アフィリエイトリンクに関する開示", "2. 제휴 링크 고지"),
      p: t4(
        "Some outbound links on this website—such as links to Trip.com, eSIM providers (Airalo, Holafly, Nomad), Wise, and travel insurance providers—are affiliate links marked with rel=\"sponsored nofollow\". If you click these links and make a booking or purchase, we may earn a small commission at zero extra cost to you. This income funds our research, hosting, and free tools.",
        "本网站上的部分外部链接（如 Trip.com、eSIM 服务商 Airalo/Holafly/Nomad、Wise 及旅行保险服务商链接）为联盟推广链接，并按规范标注 rel=\"sponsored nofollow\"。如果你通过这些链接预订或购买，我们可能会在不增加你任何费用的前提下获得少量佣金，用于支持内容调研、服务器托管和免费工具维护。",
        "当サイト内の一部の外部リンク（Trip.com、eSIM事業者 Airalo・Holafly・Nomad、Wise、海外旅行保険事業者などへのリンク）は、rel=\"sponsored nofollow\"を付与したアフィリエイトリンクです。これらのリンクを経由して予約や購入が行われた場合、お客様に追加費用が発生することなく当サイトが少額の紹介手数料を受け取ることがあります。この収益は調査・サーバー維持および無料ツールの運営に充てられます。",
        "본 웹사이트의 일부 외부 링크(Trip.com, eSIM 제공업체 Airalo·Holafly·Nomad, Wise 및 여행자 보험사 링크 등)는 rel=\"sponsored nofollow\" 속성이 표시된 제휴 링크입니다. 해당 링크를 클릭해 예약하거나 구매하시면 이용자에게 추가 비용이 발생하지 않으면서 당사가 소정의 수수료를 받을 수 있습니다. 이 수익은 콘텐츠 조사, 서버 호스팅 및 무료 도구 운영에 사용됩니다."
      ),
    },
    {
      h: t4("3. Advertising disclosure (Google AdSense)", "3. 广告披露（Google AdSense）", "3. 広告に関する開示（Google AdSense）", "3. 광고 고지(Google AdSense)"),
      p: t4(
        "We display third-party advertisements served by Google AdSense. Ads are automatically selected and clearly separated from our editorial content. The presence of an ad does not constitute an endorsement by GoChina.",
        "本站展示由 Google AdSense 提供的第三方广告。广告由系统自动匹配并与正文内容清晰区分，广告的出现不代表 GoChina 对其产品或服务的背书。",
        "当サイトではGoogle AdSenseにより配信される第三者広告を表示しています。広告は自動的に選定され、編集コンテンツとは明確に区別されています。広告の掲載は、GoChinaによる当該商品・サービスの推奨を意味するものではありません。",
        "본 사이트는 Google AdSense를 통해 제공되는 제3자 광고를 표시합니다. 광고는 자동으로 선정되며 편집 콘텐츠와 명확히 구분됩니다. 광고가 게재되었다고 해서 GoChina가 해당 제품이나 서비스를 보증하거나 추천하는 것은 아닙니다."
      ),
    },
    {
      h: t4("4. Health, allergy & financial accuracy", "4. 健康、过敏与费用准确性提示", "4. 健康・アレルギーおよび費用情報の正確性について", "4. 건강·알레르기 및 금융 정보의 정확성"),
      p: t4(
        `Our Chinese allergy cards and pharmacy symptom tables are designed to assist communication, not to replace medical judgment. Severe allergy sufferers should always carry prescribed emergency medication (such as an epinephrine auto-injector) and verify kitchen cross-contamination directly. Exchange rates and bank fees in our calculators are estimates—always check your card issuer's exact terms. Last updated: ${LAST_UPDATED}.`,
        `本站的中文过敏卡和药店症状对照表旨在辅助沟通，不能替代专业医疗判断。严重过敏人士应随身携带处方急救药物（如肾上腺素自动注射笔）并当面确认厨房交叉污染风险。计算器中的汇率和银行费率为估算值，请以发卡行实际条款为准。最后更新日期：${LAST_UPDATED}。`,
        `当サイトの中国語アレルギーカードおよび薬局症状対照表はコミュニケーションを補助するためのものであり、医師の診断や医療判断に代わるものではありません。重度のアレルギーをお持ちの方は、処方された救急薬（エピペンなど）を必ず携行し、調理場でのコンタミネーション（交差接触）リスクを直接ご確認ください。計算機に表示される為替レートや銀行手数料は概算値ですので、正確な条件はご利用のカード発行会社にご確認ください。最終更新日：${LAST_UPDATED}。`,
        `본 사이트의 중국어 알레르기 카드와 약국 증상 대조표는 의사소통을 돕기 위한 자료이며 전문적인 의학적 판단을 대체할 수 없습니다. 중증 알레르기가 있는 분은 처방받은 응급 약물(에피네프린 자가주사기 등)을 항상 휴대하시고 주방 내 교차 오염 위험을 직접 확인하시기 바랍니다. 계산기의 환율과 은행 수수료는 추정치이므로 정확한 조건은 반드시 카드 발급사에 확인하세요. 최종 업데이트: ${LAST_UPDATED}.`
      ),
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbLd(lang, [{ name: tx(t4("Home", "首页", "ホーム", "홈"), lang), path: "/" }, { name: tx(title, lang), path: "/disclaimer" }])} />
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
