"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { BookOpen, Check, ChevronDown, Copy, Mail, MessageCircle } from "lucide-react";
import { SafeEmail, SafeEmailButton } from "@/components/SafeEmail";
import { FORM_ENDPOINTS } from "@/config/affiliates";
import { href, t4, tx, type Lang } from "@/lib/i18n";
import { SITE } from "@/lib/site";

const EMAIL_SUBJECT = t4(
  "GoChinaDesk China travel question",
  "GoChinaDesk 中国旅行咨询",
  "GoChinaDesk 中国旅行についての質問",
  "GoChinaDesk 중국 여행 문의"
);

const WHATSAPP_MESSAGE = t4(
  "Hi! I found your China travel guide on GoChina (gochinadesk.com) and have a quick question about traveling/paying in China:",
  "你好，我在 GoChina 网站看到了中国旅行指南，想咨询一下关于中国支付/出行的问题：",
  "こんにちは！GoChina（gochinadesk.com）の中国旅行ガイドを見て連絡しました。中国での決済・移動について少し相談があります：",
  "안녕하세요! GoChina(gochinadesk.com) 중국 여행 가이드를 보고 연락드립니다. 중국 결제/이동과 관련해 문의드릴 내용이 있습니다:"
);

const secondaryActionClass =
  "inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg px-3 py-2 text-center text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700";

export function HelpContactCard({
  lang,
  context = "payment",
}: {
  lang: Lang;
  context?: "payment" | "general";
}) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "empty" | "error">("idle");

  async function submitQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("_gotcha") ?? "").trim()) {
      form.reset();
      setStatus("success");
      return;
    }

    const email = String(data.get("email") ?? "").trim();
    const question = String(data.get("question") ?? "").trim();
    if (!question) {
      setStatus("empty");
      return;
    }
    if (!FORM_ENDPOINTS.leadForm) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(FORM_ENDPOINTS.leadForm, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          form_type: "ask_a_local_question",
          lang,
          name: email,
          contact: email,
          notes: question,
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  async function copyWechat() {
    try {
      await navigator.clipboard.writeText(SITE.wechat);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  }

  const title =
    context === "payment"
      ? t4(
          "Stuck on Alipay or WeChat Pay? Ask Johnny",
          "支付宝或微信支付遇到问题？问问 Johnny",
          "AlipayやWeChat Payでお困りですか？Johnnyにご相談ください",
          "알리페이나 위챗페이 사용이 막히셨나요? Johnny에게 물어보세요"
        )
      : t4(
          "Planning a trip to China? Ask Johnny",
          "计划来中国旅行？问问 Johnny",
          "中国旅行の疑問はJohnnyに聞いてみませんか？",
          "중국 여행을 준비 중이신가요? Johnny에게 물어보세요"
        );

  return (
    <section className="no-print rounded-2xl border border-emerald-300 border-l-4 border-l-emerald-600 bg-emerald-50/60 p-4 shadow-sm sm:p-6">
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div>
          <span className="inline-flex items-start gap-2 rounded-xl bg-emerald-100 px-3 py-1.5 text-xs font-bold leading-relaxed text-emerald-900">
            <MessageCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            {tx(t4(
              "Built by a Local Living in China · 24–48h Personal Reply",
              "中国本地人运营 · 24–48 小时内亲自回复",
              "中国在住の地元の人が運営 · 24〜48時間以内に本人が返信",
              "중국에 사는 현지인이 운영 · 24~48시간 안에 직접 답장"
            ), lang)}
          </span>
          <h2 className="mt-2 text-lg font-bold text-slate-950 sm:text-xl">{tx(title, lang)}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700">
            {tx(t4(
              "I’m Johnny, a Chinese local living in China. I built GoChinaDesk and maintain it independently. This is not a government site or a travel agency. It’s free forever.",
              "我是 Johnny，一名生活在中国的中国人。GoChinaDesk 由我独立搭建和维护，既不是政府网站，也不是旅行社，永久免费。",
              "中国在住の中国人、Johnnyです。GoChinaDeskは私が個人で立ち上げ、運営しています。政府のサイトや旅行会社ではなく、今後もずっと無料です。",
              "중국에 사는 중국인 Johnny입니다. GoChinaDesk는 제가 직접 만들고 독립적으로 운영하는 사이트입니다. 정부 기관이나 여행사와는 무관하며, 앞으로도 무료입니다."
            ), lang)}
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700">
            {tx(t4(
              "Email me directly with any China travel question, from visas and 240-hour visa-free transit to Alipay, WeChat Pay, trains, hotels, or routes. I’ll reply personally within 24–48 hours. If you can, include your passport country, travel month, and the cities you plan to visit.",
              "签证、240 小时过境免签、支付宝或微信支付、火车、酒店、行程路线……任何中国旅行问题都可以直接发邮件给我。我会在 24–48 小时内亲自回复。方便的话，请附上护照签发国、出行月份和计划去的城市。",
              "ビザ、240時間のトランジットビザ免除、Alipay・WeChat Pay、鉄道、ホテル、旅のルートなど、中国旅行のことなら何でも直接メールでご相談ください。24〜48時間以内に私がお返事します。差し支えなければ、パスポートの発行国、旅行予定の月、訪問予定の都市もお知らせください。",
              "비자, 240시간 무비자 환승, 알리페이·위챗페이, 기차, 호텔, 여행 동선 등 중국 여행에 관한 질문이라면 무엇이든 이메일로 보내 주세요. 24~48시간 안에 제가 직접 답장드립니다. 가능하면 여권 발급 국가, 여행 예정 월, 방문할 도시도 함께 알려 주세요."
            ), lang)}
          </p>
        </div>

        <div className="flex min-w-0 flex-col items-stretch gap-2 text-center sm:items-start lg:max-w-72 lg:items-stretch">
          <SafeEmailButton
            subject={tx(EMAIL_SUBJECT, lang)}
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>{tx(t4(
              "Email Me Directly (24–48h Reply)",
              "直接给我发邮件（24–48 小时内回复）",
              "直接メールする（24〜48時間以内に返信）",
              "이메일로 문의하기 (24~48시간 내 답장)"
            ), lang)}</span>
          </SafeEmailButton>
          <SafeEmail className="select-all break-all text-sm font-semibold text-slate-800" />
        </div>
      </div>

      <details className="group mt-4 rounded-xl border border-emerald-200 bg-white">
        <summary className="flex min-h-[40px] cursor-pointer list-none items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-emerald-900 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-emerald-700 [&::-webkit-details-marker]:hidden">
          {tx(t4(
            "Or send a quick question right here",
            "也可以在这里直接提问",
            "このフォームから気軽に質問する",
            "여기에서 바로 질문 남기기"
          ), lang)}
          <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
        </summary>
        <form method="post" onSubmit={submitQuestion} className="space-y-3 border-t border-emerald-100 p-3 sm:p-4">
          <fieldset disabled={status === "submitting"} className="min-w-0 space-y-3">
            <input type="text" name="_gotcha" hidden tabIndex={-1} autoComplete="off" />
            <label className="block text-sm font-semibold text-slate-800">
              {tx(t4("Your email", "您的邮箱", "メールアドレス", "이메일 주소"), lang)}
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                className="mt-1 block min-h-[40px] w-full rounded-lg border border-slate-400 px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-emerald-700 sm:max-w-md"
              />
            </label>
            <label className="block text-sm font-semibold text-slate-800">
              {tx(t4("Your question", "您的问题", "ご質問", "질문"), lang)}
              <textarea
                name="question"
                rows={3}
                required
                className="mt-1 block min-h-[40px] w-full rounded-lg border border-slate-400 px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-emerald-700"
              />
            </label>
            <button type="submit" className="min-h-[40px] rounded-lg bg-emerald-800 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:opacity-60">
              {status === "submitting"
                ? tx(t4("Sending…", "发送中…", "送信中…", "보내는 중…"), lang)
                : tx(t4("Send question", "发送问题", "質問を送信", "질문 보내기"), lang)}
            </button>
          </fieldset>
          <div role="status" className="text-sm empty:hidden">
            {status === "success" && (
              <p className="font-medium text-emerald-800">{tx(t4(
                "Question sent. I’ll reply to your email within 24–48 hours.",
                "问题已发送。我会在 24–48 小时内回复到您的邮箱。",
                "質問を送信しました。24〜48時間以内にメールでお返事します。",
                "질문을 보냈습니다. 24~48시간 안에 이메일로 답장드리겠습니다."
              ), lang)}</p>
            )}
            {status === "empty" && (
              <p className="font-medium text-red-800">{tx(t4(
                "Please enter your question.",
                "请输入您的问题。",
                "質問を入力してください。",
                "질문을 입력해 주세요."
              ), lang)}</p>
            )}
            {status === "error" && (
              <p className="font-medium text-red-800">{tx(t4(
                "Your question couldn’t be sent. Try again or email me directly using the button above.",
                "发送失败。请重试，或点击上方按钮直接给我发邮件。",
                "送信できませんでした。もう一度お試しいただくか、上のボタンから直接メールをお送りください。",
                "질문을 보내지 못했습니다. 다시 시도하거나 위 버튼으로 직접 이메일을 보내 주세요."
              ), lang)}</p>
            )}
          </div>
        </form>
      </details>

      <div className="mt-2 flex flex-wrap items-center gap-x-2">
        <button type="button" onClick={copyWechat} className={secondaryActionClass}>
          {copyStatus === "copied" ? <Check aria-hidden="true" className="h-4 w-4 shrink-0" /> : <Copy aria-hidden="true" className="h-4 w-4 shrink-0" />}
          <span>WeChat: {SITE.wechat}</span>
        </button>
        {(lang === "en" || lang === "zh") && (
          <a
            href={`${SITE.whatsappUrl}&text=${encodeURIComponent(tx(WHATSAPP_MESSAGE, lang))}`}
            target="_blank"
            rel="noopener noreferrer"
            className={secondaryActionClass}
          >
            WhatsApp: {SITE.whatsapp}
          </a>
        )}
        {lang === "ja" && (
          <Link href={href(lang, "/guides/alipay-wechat-pay")} className={secondaryActionClass}>
            <BookOpen aria-hidden="true" className="h-4 w-4 shrink-0" />
            決済エラーFAQ・解決ガイドを見る
          </Link>
        )}
        <span role="status" className="text-xs font-medium text-emerald-900">
          {copyStatus === "copied" && tx(t4("Copied", "已复制", "コピーしました", "복사됨"), lang)}
          {copyStatus === "error" && tx(t4("Copy the ID manually.", "请手动复制微信号。", "IDを手動でコピーしてください。", "아이디를 직접 복사해 주세요."), lang)}
        </span>
      </div>
    </section>
  );
}
