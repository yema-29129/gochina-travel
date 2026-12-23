import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, FileText, ShieldCheck } from "lucide-react";
import { href, isLang, LANGS, t4, tx } from "@/lib/i18n";
import { articleLd, buildMetadata, breadcrumbLd, faqLd } from "@/lib/seo";
import { LAST_UPDATED } from "@/lib/site";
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
  const is30Day = spec.policyType === "30-day-free";

  const arrivalSteps = is30Day
    ? [
        t4(
          "72–24 hours before flying: Pre-fill China's free NIA 12367 Online Arrival Card and save the QR confirmation screenshot offline, plus link your foreign Visa/Mastercard to Alipay and WeChat Pay.",
          "起飞前 72–24 小时：在线免费填报国家移民管理局 NIA 12367 外国人入境卡并离线保存二维码截图，同时在出发前完成支付宝、微信绑外卡和漫游 eSIM 安装。",
          "出発72〜24時間前：無料のNIA 12367オンライン入国カードを登録してQRをオフライン保存。あわせてアリペイ・WeChatPayのカード登録とローミングeSIMを済ませておきましょう。",
          "출발 72~24시간 전: 무료 NIA 12367 온라인 입국카드를 작성해 QR 스크린샷을 오프라인 저장하고, 알리페이·위챗페이 해외카드 등록과 로밍 eSIM 설치를 완료하세요."
        ),
        t4(
          "At airport check-in: Present your ordinary passport and return/onward flight confirmation. Under the 30-day visa-free policy, direct round-trip tickets qualify with no third-country transit requirement.",
          "值机柜台：出示普通护照和返程/续程机票订单。在 30 天免签政策下，直飞往返机票完全合规，不需要经停第三国。",
          "空港チェックイン：一般旅券と帰国・出国航空券を提示。30日ビザ免除では直行往復便も問題なく搭乗できます（第三国経由不要）。",
          "공항 체크인: 일반 여권과 귀국·출국 항공권을 제시하세요. 30일 무비자는 제3국 경유 조건 없이 직항 왕복 항공권도 그대로 탑승 가능합니다."
        ),
        t4(
          "At Chinese border control: Scan fingerprints at the self-service kiosk (ages 14–70), follow the Foreigners lane, and hand over your passport + Online Arrival Card QR. Your 30-day stay starts at 00:00 the day AFTER arrival.",
          "入境边检通关：14–70 岁旅客先在自助指纹机留存指纹，走「外国人」通道递交护照与网上入境卡二维码。30 天停留期自入境次日 00:00 起算。",
          "中国入国審査：14〜70歳は自動端末で指紋登録後、外国人レーンでパスポートとオンライン入国カードQRを提示。30日間は入国翌日の00:00からカウント開始です。",
          "중국 입국 심사: 만 14~70세는 키오스크에서 지문 등록 후 외국인 심사대로 이동해 여권과 온라인 입국카드 QR을 제시하세요. 30일은 입국 다음 날 00:00부터 계산됩니다."
        ),
        t4(
          "Within 24 hours of arrival: Licensed hotels automatically register your passport with local police. If staying at a friend's/relative's home or private apartment, register online or at the neighborhood police station (派出所) within 24 hours.",
          "抵达 24 小时内住宿登记：正规酒店由前台自动上报；若借住亲友家或私人公寓，须在 24 小时内通过当地线上小程序或前往辖区派出所办理《临时住宿登记表》。",
          "到着24時間以内の宿泊登録：ホテルはフロントが自動登録。友人宅・民泊に泊まる場合は24時間以内にオンラインまたは最寄り派出所で登録が必要です。",
          "도착 24시간 내 주숙등기: 정식 호텔은 프런트에서 자동 신고합니다. 지인 집이나 개인 숙소에 머물면 24시간 이내에 온라인 또는 관할 파출소에 직접 신고해야 합니다."
        ),
      ]
    : [
        t4(
          "Before booking flights: Verify your strict A → Mainland China → C routing where Country/Region A and Country/Region C are different (Hong Kong, Macau, and Taiwan each count as separate regions) and your entry port is one of the 65 eligible 240-hour ports.",
          "订票前先核验路线：确保行程严格符合 A 地 → 中国内地 → C 地（A 与 C 不能相同；香港、澳门、台湾均算独立第三地），且入境口岸在 65 个 240 小时适用口岸名单内。",
          "航空券予約前の確認：出発地Aと出国先Cが異なる国・地域（香港・マカオ・台湾は別地域扱い）であり、入国口岸が対象65口岸に含まれていることを必ず確認してください。",
          "항공권 예매 전 확인: 출발지 A와 출국지 C가 서로 다른 국가·지역(홍콩·마카오·대만은 별도 지역 인정)이며, 입국항이 65개 지정 항구에 포함되는지 반드시 확인하세요."
        ),
        t4(
          "At departure check-in: Carry printed PDFs of your confirmed, dated, seat-assigned onward ticket departing within 240 hours + hotel bookings, and tell staff you are using China's 240-Hour Visa-Free Transit (TWOV) policy.",
          "始发机场值机：携带打印版 240 小时内前往第三国/地区的已确定日期与座位的离境机票/车票及酒店单，明确告知地勤使用中国 240 小时过境免签（TWOV）。",
          "出発空港チェックイン：240時間以内に第三国・地域へ出国する日付・座席確定済み航空券とホテル予約票を印刷して持参し、240時間トランジット免除（TWOV）利用を伝えてください。",
          "출발 공항 체크인: 240시간 이내 제3국·지역행 날짜·좌석 확정 출국 티켓과 호텔 예약서를 출력해 지참하고, 직원에게 중국 240시간 경유 무비자(TWOV) 이용을 안내하세요."
        ),
        t4(
          "Upon landing in China: Go to the dedicated '240-Hour Visa-Free Transit / Temporary Entry Permit' counter BEFORE standard immigration to receive your temporary entry sticker. The 240-hour (10-day) clock starts at 00:00 the day after arrival.",
          "落地中国后：先前往专门的「240 小时过境免签 / 临时入境许可」柜台办理临时入境贴纸，再过边检。240 小时（10 天）从落地次日 00:00 起算。",
          "中国到着後：通常の入国審査の前に専用の「240時間トランジット・臨時入境許可」カウンターで許可シールを取得してください。240時間（10日間）は到着翌日の00:00から起算されます。",
          "중국 도착 후: 일반 입국 심사 전 전용 '240시간 경유 무비자 / 임시입경허가' 카운터에서 스티커를 발급받은 뒤 심사대를 통과하세요. 240시간(10일)은 도착 다음 날 00:00부터 시작됩니다."
        ),
        t4(
          "During your stay: Travel freely across all 24 eligible provinces (respecting city limits in restricted provinces such as Sichuan, Yunnan, Shanxi, and Heilongjiang) and ensure your hotel or private host completes 24-hour police registration.",
          "在华停留期间：可在 24 个开放省区市间跨省畅行（注意四川/云南/山西/黑龙江等省的指定城市范围，切勿越界），并确保 24 小时内完成住宿登记。",
          "滞在中のルール：対象24省間を自由に移動できます（四川・雲南・山西・黒龍江などの指定市制限に注意）。ホテル以外では24時間以内の宿泊登録を忘れずに。",
          "체류 중 주의사항: 24개 대상 성 간 자유롭게 이동할 수 있으나 쓰촨·윈난·산시·헤이룽장 등의 허용 도시 제한 구역을 벗어나면 안 되며, 24시간 주숙등기를 반드시 지켜야 합니다."
        ),
      ];

  const extraFaqs = [
    {
      q: is30Day
        ? t4(
            `How are the 30 visa-free days counted for ${spec.country.en}?`,
            `${spec.country.zh}的 30 天免签天数是怎么计算的？`,
            `${spec.country.ja}の30日ビザ免除日数はどう数えますか？`,
            `${spec.country.ko} 30일 무비자 체류 일수는 어떻게 계산하나요?`
          )
        : t4(
            `How is the 240-hour transit clock counted for ${spec.country.en}?`,
            `${spec.country.zh}的 240 小时过境免签时长怎么计算？`,
            `${spec.country.ja}の240時間トランジット免除はどうカウントされますか？`,
            `${spec.country.ko} 240시간 경유 무비자 시간은 어떻게 계산되나요?`
          ),
      a: is30Day
        ? t4(
            "Your arrival day is free. Day 1 begins at 00:00 on the calendar day after you clear Chinese immigration, and you must clear exit immigration before 23:59 on Day 30. Overstaying incurs a ¥500/day fine under Chinese law.",
            "落地当天不计入天数。第 1 天自入境次日 00:00 起算，最晚须在第 30 个自然日 23:59 前过边检出境。逾期滞留按中国法律将面临每日 ¥500 罚款。",
            "到着当日はカウント外です。入国審査翌日の00:00が1日目となり、30日目の23:59までに出国審査を通過すれば合法です（超過は1日500元の罰金対象）。",
            "입국 당일은 제외됩니다. 입국 심사 다음 날 00:00부터 1일 차가 시작되어 30일째 날 23:59 전까지 출국 심사를 마치면 됩니다(초과 시 1일 500위안 벌금)."
          )
        : t4(
            "Your arrival day is free. Hour 1 begins at 00:00 the day after you land, giving you 10 full calendar days (until 23:59 on Day 10) to clear exit immigration at an eligible exit port.",
            "落地当天剩余时间白送。第 1 小时从入境次日 00:00 开始计算，给你整整 10 个自然日（至第 10 天 23:59 前从合规口岸离境）。",
            "到着当日の残り時間は加算されません。翌日の00:00から240時間（丸10日間、10日目の23:59まで）滞在できます。",
            "입국 당일 남은 시간은 무료 보너스입니다. 도착 다음 날 00:00부터 240시간(만 10일, 10일째 날 23:59까지) 체류 후 지정 출국항으로 출국하면 됩니다."
          ),
    },
    {
      q: t4(
        "What essential apps should I set up before landing in China?",
        "落地中国前必须提前装好哪些核心 App？",
        "中国到着前に準備しておくべき必須アプリは何ですか？",
        "중국 도착 전에 꼭 미리 준비해야 할 필수 앱은 무엇인가요?"
      ),
      a: t4(
        "Install and verify Alipay and WeChat Pay with your foreign Visa/Mastercard (0% fee on single payments ≤ ¥200), buy a Singapore-routed roaming eSIM before departure so Google/WhatsApp/Instagram work seamlessly, and use Apple Maps (iOS) or AMap Global (Android) for accurate navigation.",
        "出发前安装并实名认证支付宝与微信支付并绑外卡（单笔 ≤ ¥200 免 3% 手续费）、提前购买新加坡路由国际漫游 eSIM（无缝用 Google/WhatsApp），导航用苹果地图（iOS）或高德地图英文版（Android）。",
        "アリペイ・WeChatPay（海外カード登録済、200元以下手数料無料）、シンガポール経由ローミングeSIM（LINE・Google利用可）、地図はAppleマップ（iPhone）または高徳地図英語版（Android）を事前準備しましょう。",
        "알리페이·위챗페이(해외카드 등록, 200위안 이하 수수료 무료), 싱가포르 라우팅 로밍 eSIM(카카오톡·구글 사용), 지도 앱은 애플 지도(아이폰) 또는 고덕지도 글로벌(안드로이드)을 출국 전에 세팅하세요."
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
            { name: t.nav.visa, path: "/visa" },
            { name: tx(spec.country, lang), path: `/visa/${country}` },
          ]),
          articleLd(lang, {
            title,
            description: tx(spec.summary, lang),
            path: `/visa/${country}`,
            updated: LAST_UPDATED,
          }),
          faqLd(lang, allFaqs),
        ]}
      />
      <PageHeader
        lang={lang}
        title={title}
        subtitle={tx(spec.summary, lang)}
        crumbs={[{ path: "/visa", label: t.nav.visa }, { label: tx(spec.country, lang) }]}
      >
        <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>{tx(t4("Last verified:", "政策核验：", "最終確認日：", "최종 검증일:"), lang)} {LAST_UPDATED}</span>
        </div>
      </PageHeader>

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

        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold text-slate-900">
            {tx(
              t4(
                "Step-by-Step Entry Playbook (Before Flight to First 24 Hours)",
                "从出发到落地 24 小时：通关全流程步骤",
                "出発前から到着24時間までの入国ステップ",
                "출국 전부터 도착 24시간까지 단계별 입국 가이드"
              ),
              lang
            )}
          </h2>
          <ol className="space-y-3.5 text-sm leading-relaxed text-slate-700">
            {arrivalSteps.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span>{tx(step, lang)}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-8 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm leading-relaxed text-slate-700">
          <h2 className="mb-2 text-base font-bold text-slate-900">
            {tx(t4("Official Sources & 24/7 Immigration Hotline", "官方原文依据与 24 小时移民热线", "公式情報ソース＆24時間移民ホットライン", "공식 발표 출처 및 24시간 출입국 핫라인"), lang)}
          </h2>
          <p>
            {tx(
              t4(
                "Policies are verified against China's Ministry of Foreign Affairs (MFA) and National Immigration Administration (NIA). For urgent border questions, call NIA's free 24/7 multilingual hotline at 12367 (from abroad: +86-10-12367).",
                "本页规则均对照中国外交部领事服务网与国家移民管理局（NIA）官方公告核验。遇紧急通关或停留期疑问，可随时拨打国家移民管理局 24 小时多语种热线 12367（境外拨打 +86-10-12367）。",
                "本ページの規定は中国外交部および中国国家移民管理局（NIA）の公式発表に基づき確認しています。緊急の入国相談は24時間多言語ホットライン 12367（海外から +86-10-12367）へ。",
                "본 페이지의 규정은 중국 외교부 및 국가이민관리국(NIA) 공식 공지를 기준으로 검증되었습니다. 긴급 입국·체류 문의는 24시간 다국어 핫라인 12367(해외 +86-10-12367)을 이용하세요."
              ),
              lang
            )}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-semibold">
            <a href="https://cs.mfa.gov.cn/zyxx/202612/t20261201_12070696.html" target="_blank" rel="noopener noreferrer" className="text-red-700 underline underline-offset-2 hover:text-red-800">
              {tx(t4("MFA 49-Country Extension to Dec 31, 2028 ↗", "外交部 49 国免签延至 2028 年底公告 ↗", "外交部 49カ国2028年末延長通知 ↗", "외교부 49개국 2028년 연장 공지 ↗"), lang)}
            </a>
            <a href="https://en.nia.gov.cn/" target="_blank" rel="noopener noreferrer" className="text-red-700 underline underline-offset-2 hover:text-red-800">
              {tx(t4("National Immigration Administration (NIA) ↗", "国家移民管理局英文官网（NIA）↗", "中国国家移民管理局（NIA）↗", "중국 국가이민관리국 (NIA) ↗"), lang)}
            </a>
            <Link href={href(lang, "/guides/china-entry-exit-laws-foreigners")} className="text-slate-700 underline underline-offset-2 hover:text-slate-900">
              {tx(t4("China Entry Laws & Overstay Rules →", "外国人必知出入境法律红线 →", "中国出入国法＆罰則ガイド →", "중국 출입국 법규 및 벌금 안내 →"), lang)}
            </Link>
          </div>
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
          <Faq items={allFaqs} lang={lang} />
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
