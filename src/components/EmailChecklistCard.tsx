"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, FileDown, Mail, ArrowRight } from "lucide-react";
import { href, t4, tx, type Lang } from "@/lib/i18n";
import { FORM_ENDPOINTS } from "@/config/affiliates";

const MONTHS = [
  { value: "", label: t4("Travel month (optional)", "预计出发月份（选填）", "渡航予定月（任意）", "출국 예정 월 (선택)") },
  { value: "Jan-Mar", label: t4("Jan – Mar", "1–3 月", "1月〜3月", "1월~3월") },
  { value: "Apr-Jun", label: t4("Apr – Jun", "4–6 月", "4月〜6月", "4월~6월") },
  { value: "Jul-Sep", label: t4("Jul – Sep", "7–9 月", "7月〜9月", "7월~9월") },
  { value: "Oct-Dec", label: t4("Oct – Dec", "10–12 月", "10月〜12月", "10월~12월") },
];

export function EmailChecklistCard({
  lang,
  source = "site",
  variant = "default",
}: {
  lang: Lang;
  source?: string;
  variant?: "default" | "compact";
}) {
  const [email, setEmail] = useState("");
  const [travelMonth, setTravelMonth] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "unconfigured" | "error">("idle");

  const pdfHref =
    lang === "ja"
      ? "/downloads/china-preflight-checklist-ja.pdf"
      : lang === "ko"
        ? "/downloads/china-preflight-checklist-ko.pdf"
        : "/downloads/china-preflight-checklist.pdf";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes("@")) return;

    const endpoint = FORM_ENDPOINTS.newsletter;
    if (!endpoint) {
      setStatus("unconfigured");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          email: cleaned,
          travel_month: travelMonth || undefined,
          lang,
          source,
          lead_magnet: "china-pre-flight-30-day-checklist",
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  if (variant === "compact") {
    return (
      <div className="no-print embed-hide rounded-xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-red-950 p-4 text-white shadow-sm">
        <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
          <FileDown className="h-3 w-3" />
          {tx(t4("Free 4-Page PDF", "免费 4 页 PDF 清单", "無料4ページPDF", "무료 PDF 체크리스트"), lang)}
        </span>
        <h3 className="mt-2 text-sm font-bold leading-snug text-white">
          {tx(
            t4(
              "China Pre-Flight 30-Day Survival Checklist",
              "《中国自由行出发前 30 天自检清单》",
              "中国旅行 出発前30日準備チェックリスト",
              "중국 자유여행 출국 30일 전 체크리스트"
            ),
            lang
          )}
        </h3>
        <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
          {tx(
            t4(
              "Visas, Alipay both QR modes, metro, 3C power banks & ¥200 tax refund — emailed instantly.",
              "签证、支付宝两种扫码、地铁、3C 充电宝与 200 元退税，填邮箱秒发 PDF。",
              "ビザ、Alipay2種のQR、地下鉄、3Cバッテリー、200元免税を1冊に。メールで即配信。",
              "무비자, 알리페이 2종 QR, 지하철, 3C 배터리, 200위안 환급까지 이메일로 즉시 발송."
            ),
            lang
          )}
        </p>

        {status === "success" ? (
          <div className="mt-3 rounded-lg bg-emerald-950/80 p-2.5 text-xs text-emerald-200 ring-1 ring-emerald-500/40">
            <div className="flex items-center gap-1.5 font-bold text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              {tx(t4("Sent! Check your inbox.", "已发往您的邮箱！", "送信完了！", "전송 완료!"), lang)}
            </div>
            <a
              href={pdfHref}
              download
              className="mt-1.5 inline-flex items-center gap-1 font-bold text-white underline underline-offset-2"
            >
              <FileDown className="h-3.5 w-3.5" />
              {tx(t4("Download PDF now", "立即下载 PDF", "今すぐPDF保存", "PDF 바로 다운로드"), lang)}
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-3 space-y-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={tx(t4("Your email address", "输入您的邮箱", "メールアドレス", "이메일 주소 입력"), lang)}
              className="min-h-[40px] w-full rounded-lg border border-slate-700 bg-white px-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-red-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg bg-red-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-red-500 disabled:opacity-60"
            >
              {status === "submitting"
                ? tx(t4("Sending...", "发送中...", "送信中...", "전송 중..."), lang)
                : tx(t4("Send Me the Free PDF", "免费发 PDF 到邮箱", "無料PDFを受け取る", "무료 PDF 이메일로 받기"), lang)}
            </button>
            {status === "error" && (
              <p className="text-[11px] text-red-300">
                {tx(t4("Failed — please try again.", "提交失败，请重试。", "送信に失敗しました。", "오류가 발생했습니다."), lang)}
              </p>
            )}
          </form>
        )}
      </div>
    );
  }

  return (
    <section
      id="free-pdf-checklist"
      className="no-print embed-hide scroll-mt-24 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-red-950 p-5 text-white shadow-md sm:p-6"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3 py-0.5 text-[11px] font-bold text-white">
            <FileDown className="h-3.5 w-3.5" />
            {tx(
              t4(
                "Free Printable 4-Page PDF",
                "免费 4 页离线打印版 PDF 清单",
                "無料・中国出発前PDFチェックリスト（全4ページ）",
                "무료 출국 전 PDF 체크리스트 (저장·인쇄용)"
              ),
              lang
            )}
          </span>
          <h3 className="mt-2 text-lg font-extrabold text-white sm:text-xl">
            {tx(
              t4(
                "Free China Pre-Flight 30-Day Survival Checklist (PDF)",
                "免费领取《中国自由行出发前 30 天自检清单》（PDF）",
                "中国旅行 出発前30日パーフェクト準備チェックリスト（PDF無料）",
                "중국 자유여행 출국 30일 전 완벽 준비 체크리스트 (무료 PDF)"
              ),
              lang
            )}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {tx(
              t4(
                "Covers 240h transit & 30-day visa-free, Alipay/WeChat anti-lock + both QR modes, metro & HSR rules, 3C power banks, North/South weather, and ¥200 instant tax refund. Instant delivery, zero spam.",
                "一站汇总 30 天免签与 240h 过境、支付宝/微信防锁卡与两种扫码、地铁换乘与客服、南北天气穿衣、3C 充电宝及满 ¥200 即买即退，填邮箱秒发，拒绝垃圾邮件。",
                "日本人30日ビザ免除、Alipay・WeChat凍結対策と2つのQR決済、地下鉄・新幹線・DiDi、3Cバッテリー規定、南北気候、200元即時免税まで1冊に集約。",
                "한국인 30일 무비자, 알리페이·위챗페이 잠금 방지 및 2가지 QR 스캔, 지하철·고속철도, 3C 보조배터리, 남북 날씨, 200위안 즉시 환급까지 이메일로 바로 받아보세요."
              ),
              lang
            )}
          </p>
        </div>

        <div className="w-full max-w-md shrink-0">
          {status === "success" ? (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/70 p-4 text-xs text-emerald-100">
              <div className="flex items-center gap-2 font-bold text-emerald-300">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                {tx(
                  t4(
                    "Sent! Check your inbox for the checklist.",
                    "已发送！请前往邮箱查收行前自检清单。",
                    "送信完了！受信トレイをご確認ください。",
                    "전송 완료! 이메일 받은편지함을 확인해 주세요."
                  ),
                  lang
                )}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-3">
                <a
                  href={pdfHref}
                  download
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-red-500"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  {tx(t4("Download PDF now", "立即下载 PDF", "今すぐPDFをダウンロード", "지금 바로 PDF 다운로드"), lang)}
                </a>
                <Link
                  href={href(lang, "/tools/packing-checklist")}
                  className="inline-flex min-h-[38px] items-center gap-1 font-semibold text-emerald-200 underline underline-offset-2"
                >
                  {tx(t4("Interactive checklist", "在线自检清单", "オンライン版を開く", "온라인 체크리스트"), lang)}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ) : status === "unconfigured" ? (
            <div className="rounded-xl border border-amber-400/40 bg-amber-950/60 p-4 text-xs text-amber-100">
              <p className="font-semibold">
                {tx(
                  t4(
                    "Instant email delivery is being connected — download the full 4-page 2026 PDF checklist directly right now for free!",
                    "邮件自动投递通道正在接入中——您现在即可直接免费下载完整 4 页 PDF 行前自检清单！",
                    "メール自動配信を準備中です。4ページ完全版PDFチェックリストは今すぐ無料で直接ダウンロードできます！",
                    "이메일 자동 발송 연동 준비 중입니다. 4페이지 완전판 PDF 체크리스트를 지금 바로 무료로 다운로드하세요!"
                  ),
                  lang
                )}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-3">
                <a
                  href={pdfHref}
                  download
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-red-500"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  {tx(t4("Download Free PDF Checklist", "免费下载完整 PDF 清单", "無料PDFをダウンロード（日本語版）", "무료 PDF 다운로드 (한국어판)"), lang)}
                </a>
                <Link
                  href={href(lang, "/tools/packing-checklist")}
                  className="inline-flex min-h-[38px] items-center gap-1 font-bold text-amber-200 underline underline-offset-2"
                >
                  {tx(t4("Online checklist", "在线清单", "オンライン版", "온라인 버전"), lang)}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-2.5">
              <div className="grid gap-2 sm:grid-cols-[1fr_150px]">
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={tx(t4("Your email address", "输入您的邮箱", "メールアドレスを入力", "이메일 주소 입력"), lang)}
                    className="min-h-[44px] w-full rounded-lg border border-slate-700 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-500 focus:outline-none"
                  />
                </div>
                <select
                  value={travelMonth}
                  onChange={(e) => setTravelMonth(e.target.value)}
                  aria-label="Travel month"
                  className="min-h-[44px] w-full rounded-lg border border-slate-700 bg-white px-2.5 text-xs font-medium text-slate-800 focus:border-red-500 focus:outline-none"
                >
                  {MONTHS.map((m) => (
                    <option key={m.value} value={m.value}>
                      {tx(m.label, lang)}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-red-500 disabled:opacity-60"
              >
                {status === "submitting"
                  ? tx(t4("Sending...", "发送中...", "送信中...", "전송 중..."), lang)
                  : tx(
                      t4(
                        "Email Me the Free PDF Checklist",
                        "免费发送 PDF 清单到我邮箱",
                        "無料PDFチェックリストを受け取る",
                        "무료 PDF 체크리스트 이메일로 받기"
                      ),
                      lang
                    )}
              </button>
              {status === "error" && (
                <p className="text-xs font-medium text-red-300">
                  {tx(
                    t4(
                      "Could not submit right now. Please try again or use our online packing checklist.",
                      "暂时无法提交，请稍后重试或直接使用在线打包清单。",
                      "送信に失敗しました。時間をおいて再度お試しください。",
                      "일시적인 오류가 발생했습니다. 잠시 후 다시 시도해 주세요."
                    ),
                    lang
                  )}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
