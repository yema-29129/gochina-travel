import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, CreditCard, MapPin } from "lucide-react";
import { href, isLang, LANGS, t4, tx } from "@/lib/i18n";
import { articleLd, buildMetadata, breadcrumbLd, faqLd } from "@/lib/seo";
import { LAST_UPDATED } from "@/lib/site";
import { CITY_METROS, getCityMetro } from "@/data/programmatic";
import { UI } from "@/data/ui";
import { PageHeader } from "@/components/PageHeader";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PreTripJourneyBar } from "@/components/PreTripJourneyBar";

type P = { params: Promise<{ lang: string; city: string }> };

export function generateStaticParams() {
  return LANGS.flatMap((lang) => CITY_METROS.map((m) => ({ lang, city: m.slug })));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, city } = await params;
  const spec = getCityMetro(city);
  if (!spec || !isLang(lang)) return {};
  return buildMetadata({
    lang,
    path: `/metro/${city}`,
    title: spec.seoTitle,
    description: spec.summary,
    type: "article",
  });
}

export default async function CityMetroPage({ params }: P) {
  const { lang, city } = await params;
  if (!isLang(lang)) notFound();
  const spec = getCityMetro(city);
  if (!spec) notFound();
  const t = UI[lang];
  const heading = tx(
    t4(
      `${spec.cityName.en} Metro Map & Subway Guide (2026)`,
      `${spec.cityName.zh}地铁线路图与乘车指南（2026）`,
      `${spec.cityName.ja}地下鉄路線図・乗り方ガイド（2026）`,
      `${spec.cityName.ko} 지하철 노선도 및 이용 가이드 (2026)`
    ),
    lang
  );

  const rideSteps = [
    spec.tapForeignCard
      ? t4(
          `Pay at the gate (Zero Setup): ${spec.cityName.en} supports direct contactless tap-to-ride with foreign Visa, Mastercard, Amex, or JCB cards (including Apple Pay / Google Pay). Alternatively, activate the free ${spec.cityName.en} Metro QR code inside Alipay > Transport in 10 seconds.`,
          `进站刷卡/扫码（零门槛）：${spec.cityName.zh}地铁全网支持境外 Visa/Mastercard/Amex/JCB 拍卡过闸（含 Apple Pay），也可以在支付宝「出行」里 10 秒免费开通${spec.cityName.zh}地铁乘车码。`,
          `改札の支払い方法：${spec.cityName.ja}の地下鉄は海外Visa・Mastercard・JCB・Amexのタッチ決済にそのまま対応！またはアリペイ「Transport（出行）」から10秒で無料乗車QRを発行できます。`,
          `개찰구 결제(초간편): ${spec.cityName.ko} 지하철은 해외 Visa·Mastercard·Amex·JCB 컨택리스 태그 승차를 바로 지원합니다. 알리페이 'Transport'에서 10초 만에 무료 교통 QR을 개통해 쓸 수도 있습니다.`
        )
      : t4(
          `Pay at the gate with Alipay QR: Open Alipay → tap "Transport" (top bar) → confirm the city is set to ${spec.cityName.en} (${spec.zhName}) → activate the Metro QR code in 10 seconds with your linked foreign card. Ticket machines also accept cash (¥1/¥5/¥10 bills) and Alipay/WeChat QR.`,
          `进站扫码乘车：打开支付宝 → 顶部点「出行」→ 定位/切换城市为${spec.cityName.zh} → 10 秒免费开通地铁乘车码即可刷码进出站；站内自动售票机也支持人民币零钱现金和扫码买单程票。`,
          `改札の支払い方法：アリペイ上部「Transport（出行）」→ 都市を「${spec.cityName.ja}（${spec.zhName}）」に設定 → 10秒で無料乗車QRを有効化すればOK。券売機で現金・QR切符購入も可能です。`,
          `개찰구 결제(알리페이 QR): 알리페이 상단 'Transport' → 도시를 ${spec.cityName.ko}(${spec.zhName})로 설정 → 10초 만에 지하철 QR을 활성화해 스캔하세요. 역 매표기에서 현금·QR 1회권 구매도 가능합니다.`
        ),
    t4(
      "Mandatory bag X-ray security: Every Chinese subway entrance has an X-ray scanner. Put ALL bags (suitcases, backpacks, handbags, even small slings) on the belt; if carrying bottled water or coffee, staff may ask you to take a quick sip or place it in the liquid tester.",
      "全员进站安检：所有进站口均设安检机，行李箱、双肩包乃至随身小包都必须过 X 光机；携带水杯或奶茶时，安检员可能会请你喝一口或放进液体检测仪查验。",
      "全駅で荷物X線検査が必須：スーツケースから小さなサコッシュまで必ずベルトに通します。ペットボトルやコーヒーを持っている場合は一口飲むか液体検査機に通すよう求められます。",
      "모든 역 수하물 보안검색 필수: 캐리어·백팩은 물론 작은 크로스백도 반드시 X-ray 검색대에 올려야 합니다. 생수나 커피를 들고 있으면 한 모금 마시거나 액체 검사기에 대도록 요청할 수 있습니다."
    ),
    t4(
      "Navigating bilingual signs & transfers: All stations display clear English + Chinese names, numbered exits (Exit A/B/C/D), and color-coded line numbers. Use Apple Maps (iOS) or AMap Global (Android) to see the exact exit letter and carriage number closest to your transfer.",
      "看懂双语站牌与出口：全网均有清晰的中英文站名、线路编号与 A/B/C/D 出口指示。用苹果地图（iOS）或高德地图英文版（Android）可直接查看离目的地最近的出口字母和换乘车厢。",
      "駅表示＆乗換のコツ：全駅に英語＋中国語表示、路線番号、A/B/C/D出口案内が整備されています。Appleマップ（iPhone）または高徳地図英語版（Android）を使えば最適な出口番号が一目でわかります。",
      "이중언어 표지판 및 환승 팁: 모든 역에 영문·중문 역명과 A/B/C/D 출구 안내가 잘 되어 있습니다. 애플 지도(아이폰)나 고덕지도 글로벌(안드로이드)을 쓰면 목적지와 가장 가까운 출구 번호를 바로 확인할 수 있습니다."
    ),
    t4(
      "Late-night & rush-hour tip: Avoid 07:30–09:00 and 17:30–19:30 with large luggage. If your flight lands after the last subway (~22:30–23:30), open the DiDi mini-program inside Alipay to hail a metered ride with your foreign card—no +86 phone number required.",
      "避峰与夜班落地建议：拎大行李箱尽量避开 07:30–09:00 与 17:30–19:30 通勤高峰。若航班在末班地铁（约 22:30–23:30）后落地，直接打开支付宝内置「滴滴出行」小程序用外卡叫车，无需 +86 手机号。",
      "ラッシュ回避＆深夜到着時：大型荷物がある場合は07:30〜09:00・17:30〜19:30の通勤ラッシュを避けるのが賢明。終電後の空港到着時はアリペイ内の「DiDi」ミニプログラムなら+86番号なしで配車できます。",
      "출퇴근 시간 및 심야 도착 팁: 큰 캐리어가 있다면 07:30~09:00, 17:30~19:30 혼잡 시간대를 피하세요. 막차 이후 공항에 도착했다면 알리페이 내 디디(DiDi) 미니프로그램으로 +86 번호 없이 바로 택시를 호출할 수 있습니다."
    ),
  ];

  const extraFaqs = [
    {
      q: t4(
        `Do I need a Chinese +86 phone number to ride the ${spec.cityName.en} subway?`,
        `坐${spec.cityName.zh}地铁需要中国 +86 手机号吗？`,
        `${spec.cityName.ja}の地下鉄に乗るのに中国の+86電話番号は必要ですか？`,
        `${spec.cityName.ko} 지하철을 타려면 중국 +86 전화번호가 필요한가요?`
      ),
      a: t4(
        "No! You can set up Alipay Transport QR using your home country phone number and foreign Visa/Mastercard, tap a contactless card directly (in supported cities), or buy paper single-journey tickets from station machines.",
        "不需要！用你本国手机号注册并绑定外卡的支付宝就能直接开通乘车码，支持外卡拍闸的城市更是直接刷银行卡进站，也可在机器上买单程票。",
        "不要です！日本の電話番号で登録したアリペイの交通QRコード、対応都市での海外クレカタッチ決済、または券売機での切符購入のいずれも+86番号なしで利用できます。",
        "필요 없습니다! 한국 번호로 가입해 해외카드를 등록한 알리페이 교통 QR이나 해외카드 태그(지원 도시), 매표기 1회권 모두 +86 번호 없이 이용할 수 있습니다."
      ),
    },
    {
      q: t4(
        "What if my phone loses internet or battery dies at a Chinese subway exit gate?",
        "地铁出站闸机万一断网或手机没电出不去怎么办？",
        "地下鉄の改札でスマホが圏外・充電切れになって出られない時はどうすればいいですか？",
        "지하철 개찰구에서 인터넷이 끊기거나 배터리가 방전돼 못 나가면 어떡하나요?"
      ),
      a: t4(
        "Walk straight to the staffed Service Center booth (客服中心) next to the gates, show your physical passport and tell staff which station you boarded at (or show our offline Rescue Card). Staff will settle the exact fare manually in cash or QR and open the gate.",
        "直接走向闸机旁的「人工客服中心（服务中心）」，出示护照并告知进站站点（或展示本站离线急救大字卡），工作人员会为您人工补票开闸。",
        "改札横の有人窓口「客服中心（サービスセンター）」へ行き、パスポートと乗車駅（またはオフラインSOSカード）を提示すれば、現金またはQRで精算してすぐ改札を開けてくれます。",
        "개찰구 옆 유인 안내소(客服中心)로 가서 여권과 승차역(또는 오프라인 긴급 카드)을 보여주면 직원이 현금이나 QR로 정산 후 바로 게이트를 열어줍니다."
      ),
    },
    {
      q: t4(
        "Are large suitcases allowed on the subway?",
        "可以把大号行李箱带进地铁吗？",
        "大きなスーツケースを持って地下鉄に乗れますか？",
        "큰 캐리어를 들고 지하철에 탈 수 있나요?"
      ),
      a: t4(
        "Yes, suitcases are allowed on the metro (especially on airport lines), and stations have elevators (look for the wheelchair/elevator icon). Just remember every suitcase must pass through the entrance X-ray belt, and avoid peak commuter hours when possible.",
        "可以！特别是机场线普遍允许携带大号行李箱，站内均有直梯（认准无障碍电梯图标）。只需配合将行李箱过进站安检机，并尽量避开早晚高峰。",
        "はい、特に空港線を含めスーツケース持込可能です。構内にはエレベーターもあります（バリアフリー表示を目印に）。入口のX線検査に通し、なるべく通勤ラッシュを避けて乗車してください。",
        "네, 공항선을 포함해 대형 캐리어 반입이 가능하며 역내 엘리베이터도 잘 갖춰져 있습니다. 입구 X-ray 검색대에 통과시켜야 하며 가급적 출퇴근 혼잡 시간대만 피해 탑승하세요."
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
            { name: heading, path: `/metro/${city}` },
          ]),
          articleLd(lang, {
            title: heading,
            description: tx(spec.summary, lang),
            path: `/metro/${city}`,
            updated: LAST_UPDATED,
          }),
          faqLd(lang, allFaqs),
        ]}
      />
      <PageHeader
        lang={lang}
        title={heading}
        subtitle={tx(spec.summary, lang)}
        crumbs={[{ path: "/tools/china-metro-maps", label: tx(t4("All China Metro Maps", "全国地铁图", "中国地下鉄マップ", "중국 지하철 노선도"), lang) }, { label: tx(spec.cityName, lang) }]}
      >
        <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>{tx(t4("Last verified:", "线路与票价核验：", "最終確認日：", "최종 검증일:"), lang)} {LAST_UPDATED}</span>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <PreTripJourneyBar currentStep="transport" lang={lang} />

        {/* Japanese High-Value Pitfall Rescue Cards (Apple Maps + Offline Gate Exit) */}
        {lang === "ja" && (
          <section className="mb-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-xs leading-relaxed text-sky-950 sm:text-sm">
              <div className="font-bold text-sky-950">🗺️ iPhone標準「Appleマップ」が中国で最強！</div>
              <p className="mt-1">
                iPhoneユーザーは中国に入国すると、標準の<strong>Appleマップ</strong>が自動的に高徳地図（Amap）の高精度データ（日本語・中国語対応）へ切り替わります。GPSが大きくずれるGoogleマップを我慢する必要はありません！
              </p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950 sm:text-sm">
              <div className="font-bold text-amber-950">🔋 改札で圏外・充電切れで出られない時は？</div>
              <p className="mt-1">
                慌てず改札横の<strong>有人窓口（客服中心）</strong>へ行き、パスポートと乗車履歴（または乗った駅名）を見せて現金・QRで精算すればすぐ出られます。{" "}
                <Link href={href(lang, "/tools/rescue-cards")} className="font-bold text-red-700 underline">
                  中国語SOS大文字カードを開く →
                </Link>
              </p>
            </div>
          </section>
        )}

        <div className="mb-8 grid gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-semibold uppercase text-slate-500">{tx(t4("Network", "线路数量", "路線数", "노선 수"), lang)}</div>
            <div className="mt-1 text-lg font-bold text-slate-900">{spec.linesCount} {tx(t4("lines", "条线路", "路線", "개 노선"), lang)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-1 text-xs font-semibold uppercase text-slate-500">
              <CreditCard className="h-3.5 w-3.5 text-red-600" />
              {tx(t4("Tap Foreign Card", "直接拍外卡", "海外クレカタッチ", "해외카드 태그"), lang)}
            </div>
            <div className={`mt-1 text-base font-bold ${spec.tapForeignCard ? "text-emerald-700" : "text-amber-700"}`}>
              {spec.tapForeignCard
                ? tx(t4("Yes (Visa/MC)", "支持（Visa/MC）", "対応（Visa/MC）", "지원 (Visa/MC)"), lang)
                : tx(t4("Use Alipay QR", "用支付宝乘车码", "アリペイQR使用", "알리페이 QR 사용"), lang)}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-semibold uppercase text-slate-500">{tx(t4("Fares", "票价区间", "運賃目安", "요금 범위"), lang)}</div>
            <div className="mt-1 text-base font-bold text-slate-900">{tx(spec.fareRange, lang)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-semibold uppercase text-slate-500">{tx(t4("Hours", "运营时间", "運行時間", "운행 시간"), lang)}</div>
            <div className="mt-1 text-sm font-bold text-slate-900">{tx(spec.hours, lang)}</div>
          </div>
        </div>

        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-900">
            <MapPin className="h-5 w-5 text-red-600" />
            {tx(t4("Airport & Key Tourist Lines", "机场线与核心旅游线路", "空港アクセス＆主要観光路線", "공항철도 및 핵심 관광 노선"), lang)}
          </h2>
          <p className="mb-4 rounded-lg bg-slate-50 p-3 text-sm font-medium text-slate-800">
            <strong>{tx(t4("Airport Express: ", "机场线路：", "空港路線：", "공항 노선: "), lang)}</strong>
            {tx(spec.airportLine, lang)}
          </p>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {spec.keyLines.map((line, i) => (
              <li key={i} className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{tx(line, lang)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="mb-3 text-xl font-bold text-slate-900">
            {tx(t4("Practical Subway Tips", "乘车避坑贴士", "乗車のポイント・注意点", "지하철 이용 실전 팁"), lang)}
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {spec.tips.map((tip, i) => (
              <li key={i} className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <span>{tx(tip, lang)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold text-slate-900">
            {tx(
              t4(
                `How Foreigners Ride the ${spec.cityName.en} Subway (4 Steps)`,
                `外国游客乘坐${spec.cityName.zh}地铁 4 步实操指南`,
                `外国人向け ${spec.cityName.ja}地下鉄の乗り方4ステップ`,
                `외국인 ${spec.cityName.ko} 지하철 이용 4단계 가이드`
              ),
              lang
            )}
          </h2>
          <ol className="space-y-3.5 text-sm leading-relaxed text-slate-700">
            {rideSteps.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span>{tx(step, lang)}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="mb-10 grid gap-3 sm:grid-cols-2">
          <Link
            href={href(lang, "/tools/china-metro-maps")}
            className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50/50 p-4 font-semibold text-slate-900 hover:bg-white hover:shadow-sm"
          >
            <span>{tx(t4("Open Interactive HD Zoom Map (49 Cities)", "打开交互式高清缩放地铁图（49 城）", "拡大できる高画質路線図を開く（49都市）", "확대 가능한 고화질 노선도 열기 (49개 도시)"), lang)}</span>
            <ArrowRight className="h-4 w-4 text-red-600" />
          </Link>
          <Link
            href={href(lang, `/cities/${city}`)}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-red-200 hover:shadow-sm"
          >
            <span>{tx(t4(`Full ${spec.cityName.en} City Travel Guide`, `${spec.cityName.zh}完整城市旅游指南`, `${spec.cityName.ja}観光完全ガイドを見る`, `${spec.cityName.ko} 완벽 여행 가이드 보기`), lang)}</span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </Link>
          <Link
            href={href(lang, "/guides/metro-didi-maps")}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-red-200 hover:shadow-sm"
          >
            <span>{tx(t4("AMap Global, Apple Maps & DiDi Guide", "高德英文版、苹果地图与滴滴打车攻略", "高徳地図・Appleマップ・DiDi完全ガイド", "고덕지도·애플지도·디디 택시 완벽 가이드"), lang)}</span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </Link>
          <Link
            href={href(lang, "/tools/taxi-card")}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-red-200 hover:shadow-sm"
          >
            <span>{tx(t4("Chinese Taxi Address Card (Show Driver)", "出租车全屏中文地址卡（离线存图）", "タクシー運転手に見せる中国語住所カード", "기사님께 보여주는 중국어 택시 주소 카드"), lang)}</span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </Link>
          <Link
            href={href(lang, "/guides/alipay-wechat-pay")}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-red-200 hover:shadow-sm"
          >
            <span>{tx(t4("Alipay & WeChat Pay Foreign Card Setup", "支付宝与微信绑外卡乘车码教程", "アリペイ・WeChatPay海外カード登録手順", "알리페이·위챗페이 해외카드 등록 방법"), lang)}</span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </Link>
        </div>

        <section className="mb-10">
          <h2 className="mb-4 text-xl font-bold text-slate-900">{t.faq}</h2>
          <Faq items={allFaqs} lang={lang} />
        </section>

        <section>
          <h2 className="mb-3 text-base font-bold text-slate-900">
            {tx(t4("Other Top China Metro Maps", "其他热门城市地铁图", "その他の主要都市地下鉄マップ", "다른 중국 주요 도시 지하철 노선도"), lang)}
          </h2>
          <div className="flex flex-wrap gap-2">
            {CITY_METROS.filter((m) => m.slug !== city).map((m) => (
              <Link
                key={m.slug}
                href={href(lang, `/metro/${m.slug}`)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-red-300 hover:text-red-600"
              >
                {tx(m.cityName, lang)} ({m.zhName})
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
