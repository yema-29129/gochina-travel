import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock, TrainFront } from "lucide-react";
import { href, isLang, LANGS, t4, tx } from "@/lib/i18n";
import { articleLd, buildMetadata, breadcrumbLd, faqLd } from "@/lib/seo";
import { LAST_UPDATED } from "@/lib/site";
import { TRAIN_ROUTES, getTrainRoute } from "@/data/programmatic";
import { UI } from "@/data/ui";
import { PageHeader } from "@/components/PageHeader";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PreTripJourneyBar } from "@/components/PreTripJourneyBar";
import { AffiliateBox } from "@/components/AffiliateBox";

type P = { params: Promise<{ lang: string; route: string }> };

export function generateStaticParams() {
  return LANGS.flatMap((lang) => TRAIN_ROUTES.map((r) => ({ lang, route: r.slug })));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, route } = await params;
  const spec = getTrainRoute(route);
  if (!spec || !isLang(lang)) return {};
  return buildMetadata({
    lang,
    path: `/trains/${route}`,
    title: spec.seoTitle,
    description: spec.summary,
    type: "article",
  });
}

export default async function TrainRoutePage({ params }: P) {
  const { lang, route } = await params;
  if (!isLang(lang)) notFound();
  const spec = getTrainRoute(route);
  if (!spec) notFound();
  const t = UI[lang];
  const title = tx(spec.routeName, lang);
  const isCrossBorderHK = route.startsWith("hong-kong");

  const boardingSteps = [
    t4(
      "Book 15 days ahead: China Railway opens ticket sales exactly 15 days before departure. Book with zero booking fee on the official Railway 12306 English app (passport verification takes ~5 minutes) or pre-order on Trip.com with foreign Visa/Mastercard.",
      "提前 15 天抢票：中国铁路提前 15 天放票。可通过官方「铁路 12306」英文版零手续费直购（外籍护照核验约 5 分钟），或在 Trip.com 用境外卡预约购票。",
      "15日前に予約開始：中国鉄路は出発15日前に発売開始。手数料無料の公式「Railway 12306」英語版アプリ、または海外カード決済しやすいTrip.comで予約できます。",
      "출발 15일 전 예매 오픈: 중국철도 승차권은 15일 전에 열립니다. 수수료 없는 공식 'Railway 12306' 영문 앱 또는 해외카드 결제가 편한 트립닷컴에서 예매하세요."
    ),
    isCrossBorderHK
      ? t4(
          "Arrive 60 minutes early at Hong Kong West Kowloon Station: This route clears BOTH Hong Kong exit and Mainland China immigration inside West Kowloon Station (co-location). Gate boarding closes 15–30 minutes before departure.",
          "香港西九龙站请提前 60 分钟到站：西九龙实行「一地两检」，需在站内连续完成香港出境与中国内地入境边检，开车前 15–30 分钟停止检票。",
          "香港西九龍駅は60分前到着必須：駅構内で香港出国と中国本土入国審査を連続して行う「一地両検」方式のため、余裕を持って到着してください。",
          "홍콩 웨스트카오룽역은 60분 전 도착 필수: 역 내부에서 홍콩 출국과 중국 본토 입국 심사를 연속 진행하는 '일지양검' 방식이므로 충분한 여유 시간이 필요합니다."
        )
      : t4(
          "Arrive 45–60 minutes before departure: Major Chinese high-speed rail stations are airport-sized and require mandatory X-ray bag security + passport ID checks before reaching your waiting gate (gates close 5 minutes prior to departure).",
          "提前 45–60 分钟到站：中国大型高铁站规模堪比机场，进站须经过全员行李安检和护照核验，开车前 5 分钟停止检票。",
          "出発45〜60分前に駅へ到着：中国の主要新幹線駅は空港並みの広さがあり、全員の荷物X線検査とパスポート確認が必要です（発車5分前に改札締切）。",
          "출발 45~60분 전 역 도착 권장: 중국 대형 고속철 역은 공항급 규모이며 전 승객 수하물 X-ray 보안검색과 여권 확인을 거쳐야 합니다(출발 5분 전 개찰 마감)."
        ),
    t4(
      "Passport IS your e-ticket: Do NOT queue for paper tickets. Hold your physical passport photo page flat on the automatic e-gate scanner (or walk through the staffed manual lane on the far right if your chip passport doesn't read).",
      "护照就是电子车票：无需排队取纸质票。在检票闸机将护照资料页平放扫描即可进站；若个别旧版护照识别慢，直接走最右侧人工通道刷证秒过。",
      "パスポートが乗車券：紙の切符発券は不要です。自動改札にパスポート顔写真ページをかざすだけで通過可能（反応しない場合は右端の有人レーンへ）。",
      "여권이 곧 전자 승차권: 종이 티켓 발권이 필요 없습니다. 자동 개찰구에 여권 사진면을 대고 통과하면 되며, 인식이 안 될 때는 맨 오른쪽 유인 통로를 이용하세요."
    ),
    t4(
      "Luggage & power banks: Standard 26\"–28\" suitcases fit on car-end luggage racks (board early when the gate opens 15 min before departure). Unlike China domestic flights, overseas power banks without a CCC logo are allowed on high-speed trains (up to 100Wh).",
      "行李与充电宝：26–28 寸大行李箱可放车厢连接处大件行李架（建议提前 15 分钟检票后尽早上车占位）；与中国国内航班不同，高铁允许携带 ≤100Wh 的常规海外充电宝，不查 CCC 标。",
      "スーツケース＆モバイルバッテリー：26〜28インチの大型スーツケースは車両端の荷物棚へ（15分前の改札開始と同時に乗車すると確保しやすい）。国内線と異なり新幹線ではCCCマークなしの100Wh以下バッテリーも持込可能です。",
      "수하물 및 보조배터리: 26~28인치 대형 캐리어는 객차 끝 수하물 선반에 보관합니다(출발 15분 전 개찰 직후 탑승 추천). 중국 국내선과 달리 고속철은 CCC 마크 없는 100Wh 이하 해외 보조배터리도 반입 가능합니다."
    ),
  ];

  const extraFaqs = [
    {
      q: t4(
        "Which seat class should I pick (Second vs. First vs. Business Class)?",
        "二等座、一等座和商务座应该怎么选？",
        "二等席・一等席・ビジネス席はどれを選ぶべきですか？",
        "2등석, 1등석, 비즈니스석 중 어떤 좌석이 좋을까요?"
      ),
      a: t4(
        `Second Class (3+2 layout, power outlets under every seat) is clean, fast, and great value for rides under 3 hours. First Class (2+2 wider reclining seats, quieter cabin) is well worth the small upgrade for ${spec.distanceKm > 500 ? "long-distance routes like this one" : "extra legroom and suitcase space"}. Business Class offers 1+1 lie-flat airline-style pods plus VIP station lounge access.`,
        `二等座（3+2 排布、配电源插座）干净准点，3 小时内车程性价比最高；一等座（2+2 宽大座椅、车厢更安静）适合追求腿部与行李空间的旅客；商务座为 1+1 全平躺太空舱座椅并含车站商务候车厅。`,
        `二等席（3+2配列・電源付）は清潔でコスパ抜群。一等席（2+2配列）は足元が広く静かで荷物が多い方に最適。ビジネス席は1+1のフルフラット仕様で駅VIPラウンジも利用できます。`,
        `2등석(3+2 배열, 전원 콘센트 완비)은 쾌적하고 가성비가 뛰어납니다. 1등석(2+2 배열)은 좌석이 넓고 조용해 장거리나 짐이 많을 때 추천하며, 비즈니스석은 1+1 풀플랫 좌석과 역 VIP 라운지를 제공합니다.`
      ),
    },
    {
      q: t4(
        "Can I bring a large 28-inch suitcase on this Chinese bullet train?",
        "坐这趟中国高铁可以带 28 寸大行李箱吗？",
        "この中国新幹線に28インチの大型スーツケースは持ち込めますか？",
        "이 중국 고속철에 28인치 대형 캐리어를 들고 탈 수 있나요?"
      ),
      a: t4(
        "Yes! In practice, station staff rarely measure 26\"–28\" tourist suitcases. Place big bags in the luggage rack at the end of your carriage or behind the last row of seats, or ship heavy bags hotel-to-hotel via SF Express (顺丰速运) for ~¥40–¥80.",
        "可以！实操中车站几乎不会拿尺量游客的 26–28 寸行李箱，上车后放在车厢两端大件行李架或最后一排座椅后方即可；如果不想拎大箱子，也可用顺丰速运在酒店间寄送（约 ¥40–¥80，1–2 天送达）。",
        "はい、実務上26〜28インチのスーツケースは問題なく持ち込めます。車両端の大型荷物棚や最後部座席の後ろに置くか、順豊速運（SF Express）でホテル間配送（約40〜80元）するのも便利です。",
        "네! 실제로 역에서 26~28인치 여행용 캐리어 크기를 엄격히 재는 경우는 거의 없습니다. 객차 끝 선반이나 맨 뒷좌석 뒤에 두시거나, 순펑택배(SF Express)로 호텔 간 배송(약 40~80위안)을 이용해도 편리합니다."
      ),
    },
  ];
  const allFaqs = [...spec.faq, ...extraFaqs];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(lang, [
            { name: t.home, path: "/" },
            { name: t.nav.transport, path: "/transport" },
            { name: title, path: `/trains/${route}` },
          ]),
          articleLd(lang, {
            title,
            description: tx(spec.summary, lang),
            path: `/trains/${route}`,
            updated: LAST_UPDATED,
          }),
          faqLd(lang, allFaqs),
        ]}
      />
      <PageHeader
        lang={lang}
        title={title}
        subtitle={tx(spec.summary, lang)}
        crumbs={[{ path: "/transport", label: t.nav.transport }, { label: title }]}
      >
        <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>{tx(t4("Last verified:", "车次与票价核验：", "最終確認日：", "최종 검증일:"), lang)} {LAST_UPDATED}</span>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <PreTripJourneyBar currentStep="transport" lang={lang} />

        <div className="mb-8 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase text-slate-500">
              <Clock className="h-3.5 w-3.5 text-red-600" />
              {tx(t4("Fastest Time", "最快耗时", "最短所要時間", "최단 소요 시간"), lang)}
            </div>
            <div className="mt-1 text-base font-bold text-slate-900">{tx(spec.duration, lang)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase text-slate-500">
              <TrainFront className="h-3.5 w-3.5 text-red-600" />
              {tx(t4("Frequency", "每日班次", "運行本数", "운행 횟수"), lang)}
            </div>
            <div className="mt-1 text-base font-bold text-slate-900">{tx(spec.frequency, lang)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-semibold uppercase text-slate-500">
              {tx(t4("Stations", "主要车站", "発着駅", "주요 발착역"), lang)}
            </div>
            <div className="mt-1 text-sm font-bold text-slate-900">{tx(spec.stations, lang)}</div>
          </div>
        </div>

        <section className="mb-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 bg-slate-50 px-5 py-3 text-sm font-bold text-slate-900">
            {tx(t4("2026 Ticket Prices by Seat Class", "2026 各席别参考票价", "2026年 座席クラス別料金目安", "2026년 좌석 등급별 요금 안내"), lang)}
          </div>
          <div className="grid divide-y divide-slate-100 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="p-4">
              <div className="text-xs text-slate-500">{tx(t4("Second Class (二等座)", "二等座", "二等席（標準）", "2등석 (일반)"), lang)}</div>
              <div className="mt-1 text-lg font-bold text-emerald-700">{tx(spec.secondClass, lang)}</div>
            </div>
            <div className="p-4">
              <div className="text-xs text-slate-500">{tx(t4("First Class (一等座)", "一等座", "一等席（広め）", "1등석 (넓음)"), lang)}</div>
              <div className="mt-1 text-lg font-bold text-slate-900">{tx(spec.firstClass, lang)}</div>
            </div>
            <div className="p-4">
              <div className="text-xs text-slate-500">{tx(t4("Business Class (商务座)", "商务座", "ビジネス席", "비즈니스석"), lang)}</div>
              <div className="mt-1 text-lg font-bold text-slate-900">{tx(spec.businessClass, lang)}</div>
            </div>
          </div>
        </section>

        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold text-slate-900">
            {tx(t4("Booking & Boarding Tips for Foreigners", "外籍游客订票与乘车贴士", "外国人旅行者の予約・乗車ポイント", "외국인 여행객 예매 및 탑승 팁"), lang)}
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed text-slate-700">
            {spec.tips.map((tip, i) => (
              <li key={i} className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{tx(tip, lang)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold text-slate-900">
            {tx(t4("Step-by-Step Boarding Guide for Foreigners", "外籍旅客高铁乘车 4 步实操流程", "外国人旅行者の新幹線乗車4ステップ", "외국인 고속철도 탑승 4단계 실전 가이드"), lang)}
          </h2>
          <ol className="space-y-3.5 text-sm leading-relaxed text-slate-700">
            {boardingSteps.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span>{tx(step, lang)}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* 12306 vs Trip.com + MRZ Passport Name Quick Card */}
        <section className="mb-8 rounded-xl border border-amber-200 bg-amber-50/60 p-5 sm:p-6">
          <h2 className="text-lg font-bold text-slate-900">
            {tx(
              t4(
                "12306 vs. Trip.com + Passport MRZ Name Tip (2026)",
                "12306 vs Trip.com 实测对比 + 护照 MRZ 姓名格式提醒",
                "12306 vs Trip.com 比較＆パスポートMRZ氏名入力の注意点",
                "12306 vs 트립닷컴 비교 & 여권 MRZ 성명 입력 팁"
              ),
              lang
            )}
          </h2>
          <div className="mt-3 grid gap-3 text-xs leading-relaxed sm:grid-cols-2 sm:text-sm">
            <div className="rounded-lg border border-slate-200 bg-white p-3.5 text-slate-700">
              <div className="font-bold text-slate-900">
                🛂 {tx(t4("12306 MRZ Verification Pitfalls", "12306 核验失败 3 大原因", "12306本人確認エラー3大原因", "12306 여권 인증 실패 3대 원인"), lang)}
              </div>
              <p className="mt-1">
                {tx(
                  t4(
                    "Switch ID type to Passport, type your name matching the bottom MRZ line (e.g. SMITH JOHN, no hyphens), and use the 12306 mobile App (passport + selfie) if Gmail fails on web. Minors often trigger in-person station checks.",
                    "务必将证件类型改为 Passport、按护照底部 MRZ 机读区一字不差填全大写姓名、网页版收不到 Gmail 时改用 12306 手机 App 上传护照页+手持自拍（带未成年人常触发车站核验）。",
                    "書類種別をPassportへ変更し、パスポート最下部MRZ通りに全大文字入力（ハイフン不可）。Gmailが届かない場合は12306アプリでパスポート＋自撮り提出（未成年同伴時は駅窓口確認になりやすい）。",
                    "신분증 유형을 Passport로 바꾸고 여권 하단 MRZ대로 대문자 입력(하이픈 금지). 웹에서 Gmail이 안 오면 12306 앱에서 여권+셀카 인증을 진행하세요(미성년자 동반 시 역 창구 확인 주의)."
                  ),
                  lang
                )}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3.5 text-slate-700">
              <div className="font-bold text-slate-900">
                ⚡ {tx(t4("Why Many Foreigners Pick Trip.com", "为什么很多外宾更推荐 Trip.com", "Trip.comが選ばれる理由", "외국인이 트립닷컴을 많이 쓰는 이유"), lang)}
              </div>
              <p className="mt-1">
                {tx(
                  t4(
                    "Effortless foreign Visa/Mastercard payment, refunds back to your card in minutes (vs. days on 12306), easy English seat preferences—and identical physical passport e-gate boarding & station counter changes.",
                    "外卡丝滑支付、退票几分钟原路退回信用卡、全英文选座；进站方式与 12306 完全相同——刷护照原件过闸机，人工窗口均可改签。",
                    "海外クレカ決済がスムーズで、払戻も数分でカードへ返金。改札通過は12306と全く同じくパスポート原本をかざすだけで、駅窓口での変更も可能です。",
                    "해외카드 결제 간편, 취소 시 몇 분 내 카드 즉시 환불, 한국어 좌석 선택 지원. 탑승은 12306과 똑같이 여권 원본 스캔으로 통과하며 역 유인 창구 변경도 동일합니다."
                  ),
                  lang
                )}
              </p>
            </div>
          </div>
        </section>

        <AffiliateBox id="tripTrains" lang={lang} />

        <div className="my-8 grid gap-3 sm:grid-cols-3">
          <Link
            href={href(lang, "/guides/high-speed-trains")}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-red-200"
          >
            <span>{tx(t4("Full 12306 vs. Trip.com Train Guide", "完整 12306 与高铁行李攻略", "12306・Trip.com完全予約ガイド", "12306 vs 트립닷컴 완벽 가이드"), lang)}</span>
            <ArrowRight className="h-4 w-4 text-red-600" />
          </Link>
          <Link
            href={href(lang, "/tools/china-metro-maps")}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-red-200"
          >
            <span>{tx(t4("Open 49-City HD Metro Maps", "查看全国 49 城高清地铁图", "全国49都市の地下鉄路線図を見る", "전국 49개 도시 지하철 노선도 보기"), lang)}</span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </Link>
          <Link
            href={href(lang, "/tools/taxi-card")}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-red-200"
          >
            <span>{tx(t4("Station Taxi Address Show-Card", "高铁站打车全屏中文地址卡", "駅からのタクシー中国語住所カード", "기차역 택시용 중국어 주소 카드"), lang)}</span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </Link>
        </div>

        <section className="mb-10">
          <h2 className="mb-4 text-xl font-bold text-slate-900">{t.faq}</h2>
          <Faq items={allFaqs} lang={lang} />
        </section>

        <section>
          <h2 className="mb-3 text-base font-bold text-slate-900">
            {tx(t4("More Popular Bullet Train Routes", "更多热门高铁路线", "その他の人気新幹線ルート", "기타 인기 고속철도 노선"), lang)}
          </h2>
          <div className="flex flex-wrap gap-2">
            {TRAIN_ROUTES.filter((r) => r.slug !== route).map((r) => (
              <Link
                key={r.slug}
                href={href(lang, `/trains/${r.slug}`)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-red-300 hover:text-red-600"
              >
                {tx(r.routeName, lang)}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
