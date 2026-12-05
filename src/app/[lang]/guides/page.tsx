import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLang, t4 } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { HubPage } from "@/components/HubPage";

type P = { params: Promise<{ lang: string }> };
const title = t4("All China Travel Guides", "全部中国旅行指南", "中国旅行ガイド一覧", "중국 여행 가이드 전체 보기");
const description = t4(
  "Every practical guide in one place: visa and entry, money and internet, transport, food and shopping, tickets, seasons and safety.",
  "所有实用指南集中在一处：签证与入境、支付与网络、交通、餐饮与购物、门票、季节与安全。",
  "ビザ・入国手続き、キャッシュレス決済と通信、高速鉄道や地下鉄、グルメ・ショッピング、チケット予約、ベストシーズン・安全対策まで、必要なガイドを網羅しています。",
  "비자·입국, 결제·통신, 교통, 맛집·쇼핑, 입장권 예매, 추천 시기, 안전 수칙까지 중국 여행에 필요한 실전 가이드를 한눈에 확인하세요."
);

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata({ lang, path: "/guides", title, description });
}

export default async function Page({ params }: P) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <HubPage
      lang={lang}
      path="/guides"
      title={title}
      subtitle={description}
      categories={["visa", "money", "transport", "food", "practical"]}
      tools={[]}
    />
  );
}
