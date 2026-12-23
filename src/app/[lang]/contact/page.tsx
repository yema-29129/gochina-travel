import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mail, MessageSquareWarning, Handshake } from "lucide-react";
import { isLang, t4, tx } from "@/lib/i18n";
import { buildMetadata, breadcrumbLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { HelpContactCard } from "@/components/HelpContactCard";
import { SafeEmailButton } from "@/components/SafeEmail";

type P = { params: Promise<{ lang: string }> };
const title = t4("Contact Us", "联系我们", "お問い合わせ", "문의하기");
const description = t4(
  "Report an outdated visa or ticket rule, suggest a new city guide, or reach out for partnerships.",
  "反馈过时的签证或门票规则、建议新增城市指南，或联系商务合作。",
  "ビザやチケット規定の変更報告、新しい都市ガイドのリクエスト、提携・広告のご相談はこちらからご連絡ください。",
  "변경된 비자·티켓 규정 제보, 신규 도시 가이드 제안, 제휴 및 광고 문의를 보내실 수 있습니다."
);

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata({ lang, path: "/contact", title, description });
}

export default async function ContactPage({ params }: P) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const cards = [
    {
      Icon: MessageSquareWarning,
      h: t4("Report a policy update or error", "反馈政策变更或内容错误", "規定変更や記載誤りのご報告", "정책 변경 및 오류 제보"),
      p: t4(
        "China's entry rules, airport links, and attraction ticket schedules change frequently. If you noticed a recent change on the ground, please email us with the page URL and details so we can verify and update it quickly.",
        "中国的入境政策、机场交通和景点放票规则经常调整。如果你在实地旅行中发现了最新变化，请发邮件附上页面链接和详情，我们会尽快核实更新。",
        "中国の入国規定、空港アクセス、観光スポットのチケット発売ルールは頻繁に変更されます。現地で最新の変更にお気づきの際は、該当ページのURLと詳細をメールでお知らせください。確認のうえ速やかに更新いたします。",
        "중국의 입국 규정, 공항 교통편, 관광지 티켓 예매 규칙은 수시로 바뀝니다. 현지 여행 중 최근 변경 사항을 발견하셨다면 해당 페이지 URL과 자세한 내용을 이메일로 보내주세요. 확인 후 신속히 업데이트하겠습니다."
      ),
    },
    {
      Icon: Mail,
      h: t4("General questions & feedback", "一般咨询与建议", "一般的なご質問・ご意見", "일반 문의 및 의견"),
      p: t4(
        "Note: We are an independent travel information site—not a Chinese embassy, visa agency, or airline. For official immigration rulings, please call China's National Immigration Administration 24/7 hotline at +86-12367.",
        "注意：我们是独立的旅行信息网站，并非中国使领馆、签证代办机构或航空公司。如需官方出入境裁定，请拨打国家移民管理局 24 小时热线 +86-12367。",
        "ご注意：当サイトは独立した旅行情報サイトであり、中国大使館・領事館、ビザ代行業者、航空会社ではありません。出入国に関する公式な判断が必要な場合は、中国国家移民管理局の24時間ホットライン（+86-12367）へ直接お問い合わせください。",
        "안내: 본 사이트는 독립적인 여행 정보 사이트이며, 중국 대사관·영사관, 비자 대행사 또는 항공사가 아닙니다. 공식적인 출입국 판단이 필요한 경우 중국 국가이민관리국 24시간 핫라인(+86-12367)으로 직접 문의해 주세요."
      ),
    },
    {
      Icon: Handshake,
      h: t4("Advertising & partnerships", "广告与商务合作", "広告掲載・業務提携", "광고 및 비즈니스 제휴"),
      p: t4(
        "For travel brand partnerships, eSIM testing, or media inquiries, send an email to our editorial desk. We typically respond within 2 business days.",
        "如需旅行品牌合作、eSIM 实测或媒体垂询，请发送邮件至我们的编辑部邮箱，我们通常会在 2 个工作日内回复。",
        "旅行ブランドとの提携、eSIMの実地検証、メディア取材などについては編集部宛てにメールでご連絡ください。通常2営業日以内にご返信いたします。",
        "여행 브랜드 제휴, eSIM 실사용 테스트, 미디어 취재 문의는 편집부 이메일로 연락해 주세요. 보통 영업일 기준 2일 이내에 회신드립니다."
      ),
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbLd(lang, [{ name: tx(t4("Home", "首页", "ホーム", "홈"), lang), path: "/" }, { name: tx(title, lang), path: "/contact" }])} />
      <PageHeader lang={lang} title={tx(title, lang)} subtitle={tx(description, lang)} crumbs={[{ label: tx(title, lang) }]} />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
        <HelpContactCard lang={lang} context="general" />

        <div className="rounded-2xl border-2 border-red-100 bg-white p-6">
          <div className="text-sm font-semibold uppercase text-red-600">{tx(t4("Email", "电子邮箱", "メールアドレス", "이메일"), lang)}</div>
          <SafeEmailButton className="mt-1 inline-block text-left text-2xl font-bold text-slate-900 hover:text-red-600" />
          <p className="mt-2 text-sm text-slate-600">
            {tx(t4("We read every message and reply in English or Chinese.", "我们阅读每一封来信，支持英文或中文回复。", "いただいたメッセージはすべて拝見し、英語または中国語にてご返信いたします。", "보내주신 모든 메시지를 확인하며, 영어 또는 중국어로 회신해 드립니다."), lang)}
          </p>
        </div>

        <div className="grid gap-4">
          {cards.map((c, i) => (
            <div key={i} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5">
              <c.Icon className="mt-0.5 h-6 w-6 shrink-0 text-red-600" />
              <div>
                <h2 className="font-bold text-slate-900">{tx(c.h, lang)}</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{tx(c.p, lang)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
