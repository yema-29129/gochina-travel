"use client";

import { useState, type FormEvent } from "react";
import { Briefcase, Car, CheckCircle2, Send } from "lucide-react";
import { t4, tx, type Lang } from "@/lib/i18n";
import { FORM_ENDPOINTS } from "@/config/affiliates";

type Variant = "private-tour" | "canton-fair";

export function LeadInquiryForm({ lang, variant }: { lang: Lang; variant: Variant }) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [date, setDate] = useState("");
  const [groupSize, setGroupSize] = useState("2");
  const [cities, setCities] = useState("");
  const [serviceType, setServiceType] = useState("interpreter");
  const [notes, setNotes] = useState("");
  const [gotcha, setGotcha] = useState(""); // Honeypot anti-spam field
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "unconfigured" | "error">("idle");

  const isCanton = variant === "canton-fair";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (gotcha.trim()) {
      // Bot caught by honeypot — silently fake success
      setStatus("success");
      return;
    }
    if (!name.trim() || !contact.trim()) return;

    const endpoint = FORM_ENDPOINTS.leadForm;
    if (!endpoint) {
      setStatus("unconfigured");
      return;
    }

    setStatus("submitting");
    try {
      const payload = isCanton
        ? {
            form_type: "canton_fair_business_inquiry",
            lang,
            company_or_name: name.trim(),
            contact: contact.trim(),
            arrival_date: date,
            service_type: serviceType,
            notes: notes.trim(),
          }
        : {
            form_type: "private_driver_custom_itinerary",
            lang,
            name: name.trim(),
            contact: contact.trim(),
            departure_date: date,
            group_size: groupSize,
            destination_cities: cities.trim(),
            notes: notes.trim(),
          };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="no-print embed-hide mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
          {isCanton ? <Briefcase className="h-5 w-5" /> : <Car className="h-5 w-5" />}
        </div>
        <div>
          <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
            {isCanton
              ? tx(t4("Business Concierge · 24h Quote", "广交会/商务陪同 · 24h 报价", "ビジネス通訳・視察手配", "비즈니스 통역·공장 동행"), lang)
              : tx(t4("Vetted Private Driver & Custom Trip", "严选英文包车与定制游 · 24h 报价", "専用車チャーター・オーダーメイド手配", "전용 차량·맞춤 일정 24시간 무료 견적"), lang)}
          </span>
          <h3 className="mt-1.5 text-lg font-bold text-slate-900">
            {isCanton
              ? tx(
                  t4(
                    "Need a bilingual Canton Fair translator or factory visit escort?",
                    "需要广交会双语翻译、验厂陪同或商务专车？",
                    "広州交易会（Canton Fair）の日中/英中通訳・工場視察同行が必要ですか？",
                    "광저우 캔톤페어 통역사 또는 공장 방문 동행·전용 차량이 필요하신가요?"
                  ),
                  lang
                )
              : tx(
                  t4(
                    "Need a vetted English-speaking private driver or custom itinerary? Get a free quote within 24h.",
                    "需要靠谱的英文包车司机或一对一私人定制行程？24 小时内获取免费报价。",
                    "日本語・英語対応の専用車チャーターやオーダーメイド旅程をご希望ですか？24時間以内に無料見積もり。",
                    "검증된 전용 차량 기사 또는 맞춤 자유여행 일정이 필요하신가요? 24시간 내 무료 견적을 받아보세요."
                  ),
                  lang
                )}
          </h3>
          <p className="mt-1 text-xs text-slate-600">
            {tx(
              t4(
                "No obligation, no prepayment. Share your dates and cities to receive transparent pricing directly via Email or WhatsApp.",
                "无需预付、无强制消费。填写日期与城市，我们将通过邮件或 WhatsApp 在 24 小时内发送透明报价。",
                "事前決済・押し売り一切なし。日程と希望をお送りいただければ、メールまたはWhatsAppで透明な見積もりをお送りします。",
                "선결제 및 의무 예약 없음. 일정과 인원을 남겨주시면 이메일 또는 WhatsApp으로 투명한 견적을 보내드립니다."
              ),
              lang
            )}
          </p>
        </div>
      </div>

      {status === "success" ? (
        <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            {tx(
              t4(
                "Inquiry received! We will reply with a custom quote within 24 hours.",
                "已收到您的需求！我们将在 24 小时内通过您留下的联系方式回复报价。",
                "お問い合わせを受け付けました。24時間以内にご指定の連絡先へお見積もりをお送りします。",
                "문의가 접수되었습니다! 24시간 내에 남겨주신 연락처로 맞춤 견적을 보내드리겠습니다."
              ),
              lang
            )}
          </div>
        </div>
      ) : status === "unconfigured" ? (
        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
          <p className="font-semibold">
            {tx(
              t4(
                "Direct form submission is being activated. Please send your dates, group size, and cities directly via our Contact page for a 24h reply.",
                "在线表单提交通道正在接入中，您也可以直接前往「联系我们」页面发送日期与需求，24 小时内人工回复。",
                "フォーム自動送信の連携を準備中です。お急ぎの方はお問い合わせページより日程・ご要望をお送りください。",
                "견적 폼 자동 연동 준비 중입니다. 문의 페이지에서 일정과 요청 사항을 보내주시면 24시간 내 답변드립니다."
              ),
              lang
            )}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          {/* Honeypot anti-spam field */}
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            value={gotcha}
            onChange={(e) => setGotcha(e.target.value)}
            className="hidden"
            aria-hidden="true"
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                {isCanton
                  ? tx(t4("Company / Full Name *", "公司名称 / 姓名 *", "会社名・お名前 *", "회사명 / 성함 *"), lang)
                  : tx(t4("Your Name *", "您的姓名 *", "お名前 *", "성함 *"), lang)}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                {tx(t4("Email or WhatsApp *", "邮箱或 WhatsApp *", "メールまたはWhatsApp *", "이메일 또는 WhatsApp *"), lang)}
              </label>
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="name@email.com / +1 ..."
                className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                {isCanton
                  ? tx(t4("Arrival Date", "抵达日期", "到着予定日", "도착 예정일"), lang)
                  : tx(t4("Departure / Start Date", "出发日期", "出発予定日", "출발 예정일"), lang)}
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
              />
            </div>

            {isCanton ? (
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {tx(t4("Service Needed", "需求类型", "ご希望のサポート", "필요한 서비스"), lang)}
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
                >
                  <option value="interpreter">
                    {tx(t4("Canton Fair Bilingual Interpreter", "广交会双语展会翻译", "広州交易会 バイリンガル通訳", "캔톤페어 비즈니스 통역"), lang)}
                  </option>
                  <option value="factory-escort">
                    {tx(t4("Factory Visit & Supplier Audit Escort", "珠三角/长三角验厂陪同", "工場視察・サプライヤー同行", "공장 방문 및 검품 동행"), lang)}
                  </option>
                  <option value="private-car">
                    {tx(t4("Private Business Car & Airport Transfer", "商务包车与机场接送", "ビジネス専用車・空港送迎", "비즈니스 전용 차량·공항 픽업"), lang)}
                  </option>
                </select>
              </div>
            ) : (
              <>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {tx(t4("Travelers", "出行人数", "人数", "인원"), lang)}
                  </label>
                  <select
                    value={groupSize}
                    onChange={(e) => setGroupSize(e.target.value)}
                    className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
                  >
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3-4">3–4</option>
                    <option value="5-8">5–8</option>
                    <option value="9+">9+</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {tx(t4("Destination Cities", "目的地城市", "訪問予定都市", "방문 예정 도시"), lang)}
                  </label>
                  <input
                    type="text"
                    value={cities}
                    onChange={(e) => setCities(e.target.value)}
                    placeholder={tx(t4("e.g. Beijing, Xi'an, Zhangjiajie", "如：北京、西安、张家界", "例：北京・西安・張家界", "예: 베이징, 장가계, 상하이"), lang)}
                    className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
                  />
                </div>
              </>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              {tx(t4("Trip / Business Notes (Optional)", "补充需求与备注（选填）", "ご要望・備考（任意）", "요청 사항 및 메모 (선택)"), lang)}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                isCanton
                  ? tx(t4("Phase 1/2/3 dates, product category, factories in Foshan/Shenzhen...", "广交会第几期、采购品类、是否需前往佛山/深圳/义乌验厂...", "参加フェーズ、商材、深圳・仏山などの工場訪問予定など", "참가 기수, 관심 품목, 선전·포산 공장 방문 여부 등"), lang)
                  : tx(t4("Luggage count, Great Wall private transfer, wheelchair/family needs...", "行李件数、长城包车、亲子/长辈随行等需求...", "スーツケース数、万里の長城専用車、お子様・ご年配同行など", "캐리어 수량, 만리장성 전용 차량, 가족/부모님 동반 여부 등"), lang)
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            {status === "submitting"
              ? tx(t4("Sending...", "提交中...", "送信中...", "전송 중..."), lang)
              : tx(t4("Request Free 24h Quote", "获取 24 小时免费报价", "24時間以内の無料見積もりを依頼", "24시간 무료 견적 요청하기"), lang)}
          </button>

          {status === "error" && (
            <p className="text-xs font-medium text-red-600">
              {tx(
                t4(
                  "Submission failed. Please try again in a moment.",
                  "提交失败，请稍后重试。",
                  "送信に失敗しました。しばらくしてから再度お試しください。",
                  "전송에 실패했습니다. 잠시 후 다시 시도해 주세요."
                ),
                lang
              )}
            </p>
          )}
        </form>
      )}
    </section>
  );
}
