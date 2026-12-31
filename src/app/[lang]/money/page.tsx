import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { href, isLang, t4, tx } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { HubPage } from "@/components/HubPage";

type P = { params: Promise<{ lang: string }> };
const title = t4(
  "Money, Payments & Internet in China (2026)",
  "中国支付、eSIM 上网与离境退税指南（2026）",
  "中国決済（アリペイ・WeChatPay）・eSIM・免税ガイド（2026）",
  "중국 결제(알리페이·위챗페이)·eSIM·택스리펀 가이드 (2026)"
);
const description = t4(
  "Set up Alipay, WeChat Pay, TenPayGo & UnionPay with foreign cards, avoid ¥200 3% fees and ATM DCC traps, pick a roaming eSIM, and claim 9% instant tax refunds.",
  "外国人绑定支付宝/微信/银联外卡、规避 200 元 3% 手续费和 ATM 汇率陷阱、选购漫游 eSIM 及 200 元即买即退离境退税全攻略。",
  "アリペイ・WeChatPayへの海外クレカ登録、200元3%手数料とATM両替罠の回避、中国eSIM選び、200元即時免税還付まで完全網羅。",
  "알리페이·위챗페이 해외카드 등록, 200위안 3% 수수료 절약, 중국 로밍 eSIM 및 200위안 즉시 택스리펀 완벽 정리."
);

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata({ lang, path: "/money", title, description });
}

export default async function Page({ params }: P) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <>
      <HubPage
        lang={lang}
        path="/money"
        title={title}
        subtitle={description}
        categories={["money"]}
        tools={["payment-fee-calculator", "esim-calculator", "tax-refund-calculator", "currency-converter"]}
      />
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5">
          <div>
            <div className="text-sm font-bold text-slate-900">
              {tx(t4("Looking for Food Ordering, Allergies & Shopping Guides?", "想查扫码点餐、食物过敏卡或购物攻略？", "食事注文・アレルギーカード・ショッピングをお探しですか？", "식당 주문 · 알레르기 카드 · 쇼핑 가이드를 찾으시나요?"), lang)}
            </div>
            <p className="mt-0.5 text-xs text-slate-600">
              {tx(t4("Explore our Chinese Allergy Card, Dish Decoder, and full Food & Practical guides.", "前往查看中文过敏卡、中餐菜名解码器与完整餐饮实用攻略。", "中国語アレルギーカード・メニュー解読器・グルメ＆免税ガイドはこちら。", "중국어 알레르기 카드, 메뉴 해독기 및 전체 미식·실용 가이드를 확인하세요."), lang)}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href={href(lang, "/tools/allergy-card")} className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-red-300 hover:text-red-700">
              {tx(t4("Allergy & Drink Card", "过敏与饮品卡", "アレルギー・飲料カード", "알레르기·음료 카드"), lang)} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link href={href(lang, "/food")} className="inline-flex min-h-[40px] items-center gap-1 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-red-600">
              {tx(t4("China Must-Eat List & Food Hub", "中国必吃榜与餐饮攻略", "中国必食グルメ＆注文ガイド", "중국 필수 먹킷리스트 & 미식 가이드"), lang)} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
