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

export function EmailChecklistCard({ lang, source = "site" }: { lang: Lang; source?: string }) {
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

  return (
    <section className="no-print embed-hide mt-8 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-red-50/40 p-5 shadow-xs sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100/80 px-2.5 py-0.5 text-[11px] font-bold text-red-800">
            <FileDown className="h-3.5 w-3.5" />
            {tx(
              t4(
                "Free Pre-Flight PDF Checklist",
                "免费行前 PDF 清单",
                "無料・中国出発前PDFチェックリスト",
                "무료 출국 전 PDF 체크리스트"
              ),
              lang
            )}
          </span>
          <h3 className="mt-2 text-lg font-bold text-slate-900">
            {tx(
              t4(
                "Free China Pre-Flight 30-Day Checklist (PDF)",
                "免费领取《中国自由行出发前 30 天自检清单》（PDF）",
                "中国旅行 出発前30日パーフェクト準備チェックリスト（PDF無料）",
                "중국 자유여행 출국 30일 전 필수 체크리스트 (무료 PDF)"
              ),
              lang
            )}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
            {tx(
              t4(
                "Covers 240-hour transit & visa checks, Alipay/WeChat anti-lock card setup, 3C power bank rules, and ¥200 instant tax refund steps. Zero spam.",
                "一站汇总 240h 过境/免签核对、支付宝/微信防锁卡设置、3C 充电宝自查与满 ¥200 即买即退流程，拒绝垃圾邮件。",
                "30日免除・240時間トランジット確認、Alipay/WeChatカード凍結対策、3Cバッテリー規定、200元即時免税手順を1枚に集約。",
                "30일·240시간 무비자 확인, 알리페이·위챗페이 카드 잠금 방지, 3C 보조배터리 규정, 200위안 즉시 환급 절차를 한 장에 정리했습니다."
              ),
              lang
            )}
          </p>
        </div>

        <div className="w-full max-w-md shrink-0">
          {status === "success" ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
              <div className="flex items-center gap-2 font-bold">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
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
              <div className="mt-2 flex flex-wrap gap-3">
                <a
                  href={pdfHref}
                  download
                  className="inline-flex min-h-[36px] items-center gap-1 font-bold text-emerald-800 underline underline-offset-2"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  {tx(t4("Download PDF now", "立即下载 PDF", "今すぐPDFをダウンロード", "지금 바로 PDF 다운로드"), lang)}
                </a>
                <Link
                  href={href(lang, "/tools/packing-checklist")}
                  className="inline-flex min-h-[36px] items-center gap-1 font-semibold text-emerald-800 underline underline-offset-2"
                >
                  {tx(t4("Interactive checklist", "在线自检清单", "オンライン版を開く", "온라인 체크리스트"), lang)}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ) : status === "unconfigured" ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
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
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-red-600"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  {tx(t4("Download Free PDF Checklist", "免费下载完整 PDF 清单", "無料PDFをダウンロード（日本語版）", "무료 PDF 다운로드 (한국어판)"), lang)}
                </a>
                <Link
                  href={href(lang, "/tools/packing-checklist")}
                  className="inline-flex min-h-[38px] items-center gap-1 font-bold text-amber-900 underline underline-offset-2"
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
                    className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-500 focus:outline-none"
                  />
                </div>
                <select
                  value={travelMonth}
                  onChange={(e) => setTravelMonth(e.target.value)}
                  aria-label="Travel month"
                  className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-700 focus:border-red-500 focus:outline-none"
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
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600 disabled:opacity-60"
              >
                {status === "submitting"
                  ? tx(t4("Sending...", "发送中...", "送信中...", "전송 중..."), lang)
                  : tx(
                      t4(
                        "Email Me the Free Checklist",
                        "免费发送清单到我邮箱",
                        "無料チェックリストを受け取る",
                        "무료 체크리스트 이메일로 받기"
                      ),
                      lang
                    )}
              </button>
              {status === "error" && (
                <p className="text-xs font-medium text-red-600">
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
