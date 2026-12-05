import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, FileText, ShieldCheck } from "lucide-react";
import { href, isLang, LANGS, t4, tx } from "@/lib/i18n";
import { buildMetadata, breadcrumbLd, faqLd } from "@/lib/seo";
import { COUNTRY_VISAS, getCountryVisa } from "@/data/programmatic";
import { UI } from "@/data/ui";
import { PageHeader } from "@/components/PageHeader";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PreTripJourneyBar } from "@/components/PreTripJourneyBar";

type P = { params: Promise<{ lang: string; country: string }> };

export function generateStaticParams() {
  return LANGS.flatMap((lang) => COUNTRY_VISAS.map((c) => ({ lang, country: c.slug })));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, country } = await params;
  const spec = getCountryVisa(country);
  if (!spec || !isLang(lang)) return {};
  return buildMetadata({
    lang,
    path: `/visa/${country}`,
    title: spec.seoTitle,
    description: spec.summary,
    type: "article",
  });
}

export default async function CountryVisaPage({ params }: P) {
  const { lang, country } = await params;
  if (!isLang(lang)) notFound();
  const spec = getCountryVisa(country);
  if (!spec) notFound();
  const t = UI[lang];
  const title = tx(spec.headline, lang);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(lang, [
            { name: t.home, path: "/" },
            { name: t.nav.visa, path: "/visa" },
            { name: tx(spec.country, lang), path: `/visa/${country}` },
          ]),
          faqLd(lang, spec.faq),
        ]}
      />
      <PageHeader
        lang={lang}
        title={title}
        subtitle={tx(spec.summary, lang)}
        crumbs={[{ path: "/visa", label: t.nav.visa }, { label: tx(spec.country, lang) }]}
      />

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <PreTripJourneyBar currentStep="visa" lang={lang} />

        <div
          className={`mb-8 flex items-start gap-3 rounded-xl border p-5 ${
            spec.policyType === "30-day-free"
              ? "border-emerald-200 bg-emerald-50 text-emerald-950"
              : "border-blue-200 bg-blue-50 text-blue-950"
          }`}
        >
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0" />
          <div>
            <div className="text-xs font-bold uppercase tracking-wider opacity-75">
              {tx(t4("2026 Policy Verdict", "2026 政策结论", "2026年ポリシー判定", "2026년 비자 정책 요약"), lang)}
            </div>
            <div className="mt-1 text-lg font-bold">{tx(spec.verdict, lang)}</div>
          </div>
        </div>

        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold text-slate-900">
            {tx(t4("Key Entry Rules", "核心入境规则", "主な入国ルール", "핵심 입국 규정"), lang)}
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed text-slate-700">
            {spec.rules.map((r, i) => (
              <li key={i} className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{tx(r, lang)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-slate-900">
            <FileText className="h-5 w-5 text-red-600" />
            {tx(t4("Required Documents at Boarding & Immigration", "登机与边检必备材料", "搭乗・入国審査の必要書類", "탑승 및 입국 심사 필수 서류"), lang)}
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {spec.docs.map((d, i) => (
              <li key={i} className="flex gap-2">
                <span className="font-bold text-red-600">{i + 1}.</span>
                <span>{tx(d, lang)}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mb-10 grid gap-3 sm:grid-cols-2">
          <Link
            href={href(lang, "/tools/visa-checker")}
            className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50/50 p-4 font-semibold text-slate-900 hover:bg-white hover:shadow-sm"
          >
            <span>{tx(t4("Run Visa-Free & 240h Route Checker", "打开免签与 240h 路线检查器", "ビザ免除＆240hルート判定ツールを使う", "무비자·240시간 경유 확인기 실행"), lang)}</span>
            <ArrowRight className="h-4 w-4 text-red-600" />
          </Link>
          <Link
            href={href(lang, "/guides/online-arrival-card")}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-red-200 hover:shadow-sm"
          >
            <span>{tx(t4("Fill Out NIA 12367 Online Arrival Card", "填写 NIA 12367 外国人网上入境卡", "NIA 12367 オンライン入国カード手順", "NIA 12367 온라인 입국카드 작성법"), lang)}</span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </Link>
        </div>

        <section className="mb-10">
          <h2 className="mb-4 text-xl font-bold text-slate-900">{t.faq}</h2>
          <Faq items={spec.faq} lang={lang} />
        </section>

        <section>
          <h2 className="mb-3 text-base font-bold text-slate-900">
            {tx(t4("Other Passport Guides", "其他国家护照指南", "その他の国籍別ガイド", "다른 국가 여권 가이드"), lang)}
          </h2>
          <div className="flex flex-wrap gap-2">
            {COUNTRY_VISAS.filter((c) => c.slug !== country).map((c) => (
              <Link
                key={c.slug}
                href={href(lang, `/visa/${c.slug}`)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-red-300 hover:text-red-600"
              >
                {tx(c.country, lang)}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
