"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarClock, CheckSquare, Square, ShieldCheck } from "lucide-react";
import { href, t4, tx, type Lang } from "@/lib/i18n";

const ITEMS = [
  t4(
    "Check passport validity (6+ months recommended) & verify 30-day visa-free or 240-hour transit route",
    "核对护照有效期（建议剩余 6 个月以上），确认属于 30 天免签或 240 小时过境免签路线",
    "パスポート残存期限を確認し、30日ビザ免除または240時間トランジット条件をチェック",
    "여권 유효기간을 확인하고 30일 무비자 또는 240시간 경유 무비자 조건을 확인"
  ),
  t4(
    "Keep your flight number, arrival airport, and first-night Chinese hotel name + address ready",
    "提前备好入境航班号、落地机场，以及首晚酒店的英文/中文名称与详细地址",
    "到着便名・到着空港・初日ホテルの名称と住所（中国語または英語）を手元に準備",
    "입국 항공편명, 도착 공항, 첫날 호텔 이름과 주소를 미리 준비"
  ),
  t4(
    "Submit the free NIA 12367 Online Arrival Card 24–72 hours before departure (opens up to 3 months early)",
    "起飞前 24–72 小时免费填报官方 NIA 12367 网上入境卡（最早可提前 3 个月提交）",
    "出発24〜72時間前に無料のNIA 12367オンライン入国カードを登録（最大3か月前から可能）",
    "출발 24~72시간 전 무료 NIA 12367 온라인 입국카드 제출 (최대 3개월 전부터 가능)"
  ),
  t4(
    "Save a full-screen offline screenshot of the confirmation QR code (airport Wi-Fi can fail before immigration)",
    "将填报成功生成的二维码全屏离线截图保存在相册（边检前可能无信号或连不上机场 Wi-Fi）",
    "登録完了後に表示されるQRコードをオフライン用にスクリーンショット保存（印刷でもOK）",
    "발급된 완료 QR코드를 오프라인 스크린샷으로 저장 (입국심사대 앞 Wi-Fi 불통 대비)"
  ),
  t4(
    "Have return/onward ticket PDF ready if flying under 30-day visa-free or 240-hour transit",
    "随身备好返程或第三国续程机票订单 PDF，供值机与边检核验",
    "帰国便または第三国行き航空券の控え（PDF/印刷）を提示できるよう準備",
    "귀국 항공권 또는 제3국 출국 티켓 PDF를 체크인·입국심사용으로 준비"
  ),
];

export function OnlineArrivalChecklist({ lang }: { lang: Lang }) {
  const [checked, setChecked] = useState<boolean[]>(() => ITEMS.map(() => false));
  const doneCount = checked.filter(Boolean).length;

  function toggle(idx: number) {
    setChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  }

  return (
    <section className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      <div className="grid divide-y divide-slate-100 border-b border-slate-200 bg-slate-50 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-red-700">
            <CalendarClock className="h-3.5 w-3.5" />
            {tx(t4("Best Time to Fill", "最佳填报时间", "おすすめの申請時期", "추천 작성 시점"), lang)}
          </div>
          <div className="mt-1 text-base font-extrabold text-slate-900">
            {tx(t4("24–72 hours before flight", "起飞前 24–72 小时", "出発24〜72時間前", "출발 24~72시간 전"), lang)}
          </div>
          <div className="mt-0.5 text-xs text-slate-600">
            {tx(t4("Opens up to 3 months ahead · Free", "最早提前 3 个月 · 100% 免费", "最大3か月前から受付・完全無料", "최대 3개월 전 오픈 · 완전 무료"), lang)}
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
            {tx(t4("QR Screenshot Valid?", "二维码截图有效吗？", "QRスクショでOK？", "QR 스크린샷 가능?"), lang)}
          </div>
          <div className="mt-1 text-base font-extrabold text-emerald-700">
            {tx(t4("Yes — Offline Screenshot OK", "可以 — 离线截图即可过检", "OK — スクショ/印刷どちらも可", "가능 — 오프라인 캡처 OK"), lang)}
          </div>
          <div className="mt-0.5 text-xs text-slate-600">
            {tx(t4("No paper slip needed at most airports", "绝大多数口岸免填纸质蓝卡", "主要空港では紙の入国カード不要", "주요 공항에서 종이 카드 생략"), lang)}
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
            {tx(t4("Who Is Exempt?", "谁无需填写？", "入力不要な対象", "작성 면제 대상"), lang)}
          </div>
          <div className="mt-1 text-base font-extrabold text-slate-900">
            {tx(t4("24h Airside Transit / RP", "24h 直接过境不入境 / 永居", "24h制限エリア乗継・永住証", "24h 미입국 환승 · 영주증"), lang)}
          </div>
          <div className="mt-0.5 text-xs text-slate-600">
            {tx(t4("30-day & 240h entries MUST fill", "30 天免签与 240h 过境均需填写", "30日免除・240h入国は要登録", "30일 무비자·240h 입국은 필수"), lang)}
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900">
            {tx(
              t4(
                "Pre-Flight NIA 12367 Arrival Card Checklist",
                "行前 NIA 12367 网上入境卡自查清单（可勾选）",
                "出発前 NIA 12367 オンライン入国カードチェックリスト",
                "출국 전 NIA 12367 온라인 입국카드 체크리스트"
              ),
              lang
            )}
          </h2>
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
            {doneCount}/{ITEMS.length}
          </span>
        </div>

        <ul className="mt-3 space-y-2">
          {ITEMS.map((item, idx) => (
            <li key={idx}>
              <button
                type="button"
                onClick={() => toggle(idx)}
                className={`flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm transition ${
                  checked[idx]
                    ? "border-emerald-200 bg-emerald-50/70 text-slate-500 line-through"
                    : "border-slate-200 bg-white text-slate-800 hover:border-red-200 hover:bg-slate-50"
                }`}
              >
                {checked[idx] ? (
                  <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                )}
                <span className="leading-snug">{tx(item, lang)}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50/60 px-4 py-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-red-950 sm:text-sm">
            <ShieldCheck className="h-4 w-4 shrink-0 text-red-600" />
            <span>
              {tx(
                t4(
                  "Not sure if you qualify for 30-day visa-free or 240-hour transit before filling out the card?",
                  "填卡前不确定自己属于 30 天免签还是 240 小时过境免签？",
                  "登録前に30日免除・240時間トランジット対象か15秒で確認できます",
                  "입국카드 작성 전 30일 무비자 또는 240시간 경유 자격을 15초 만에 확인하세요"
                ),
                lang
              )}
            </span>
          </div>
          <Link
            href={href(lang, "/tools/visa-checker")}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-red-700"
          >
            {tx(t4("Open Visa & 240h Checker", "打开免签与 240h 检查器", "ビザ・240hチェッカー", "무비자·240h 확인기"), lang)}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
