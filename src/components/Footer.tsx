import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { href, Lang, t4, tx } from "@/lib/i18n";
import { UI } from "@/data/ui";
import { SITE } from "@/lib/site";
import { SafeEmail, SafeEmailButton } from "@/components/SafeEmail";

type FooterLink = { path: string; label: ReturnType<typeof t4> };

const FOOTER_COLS: { titleKey: "visa" | "money" | "transport" | "tools"; viewAllPath: string; items: FooterLink[] }[] = [
  {
    titleKey: "visa",
    viewAllPath: "/visa",
    items: [
      { path: "/guides/visa-free-countries", label: t4("30-Day Visa-Free Countries", "中国 30 天免签国家", "30日ビザ免除対象国", "30일 무비자 국가") },
      { path: "/guides/240-hour-transit", label: t4("240-Hour Visa-Free Transit", "240 小时过境免签", "240時間トランジット免除", "240시간 경유 무비자") },
      { path: "/guides/online-arrival-card", label: t4("Online Arrival Card (12367)", "外国人网上入境卡", "オンライン入国カード", "온라인 입국카드") },
      { path: "/guides/china-tourist-visa-l", label: t4("Tourist Visa (L) Guide", "L 字旅游签证申请", "中国Lビザ申請ガイド", "중국 관광(L) 비자") },
      { path: "/guides/special-visa-free", label: t4("Hainan, Cruise & Tibet Rules", "海南免签与西藏新疆规则", "海南免税・チベット規定", "하이난·티베트 규정") },
      { path: "/guides/arrival-immigration", label: t4("Airport Immigration & First Hour", "落地通关与住宿登记", "空港入国・到着1時間", "공항 입국·첫 1시간") },
      { path: "/guides/hong-kong-to-mainland", label: t4("Hong Kong to Mainland Border", "香港至内地高铁与口岸", "香港→中国本土 越境ガイド", "홍콩→중국 본토 이동") },
    ],
  },
  {
    titleKey: "money",
    viewAllPath: "/money",
    items: [
      { path: "/guides/alipay-wechat-pay", label: t4("Alipay & WeChat Pay Setup", "支付宝与微信绑外卡", "アリペイ・WeChatPay登録", "알리페이·위챗페이 설정") },
      { path: "/guides/internet-esim", label: t4("China Roaming eSIM Guide", "中国国际漫游 eSIM", "中国eSIM通信ガイド", "중국 로밍 eSIM 가이드") },
      { path: "/guides/shopping-tax-refund", label: t4("¥200 Instant Tax Refund", "200 元即买即退离境退税", "200元即時免税・還付", "200위안 즉시 택스리펀") },
      { path: "/guides/sending-money-to-china", label: t4("Sending Money to China", "海外汇款与跨境转账", "中国への海外送金", "중국 해외송금 가이드") },
      { path: "/guides/atm-cash-dcc", label: t4("ATMs, Cash & DCC Trap", "ATM 取现与 DCC 陷阱", "ATM出金・DCC回避", "ATM 출금·DCC 주의") },
      { path: "/guides/food-ordering-allergies", label: t4("Ordering Food & Allergies", "扫码点餐与食物过敏", "食事注文・アレルギー", "식당 주문·알레르기") },
      { path: "/guides/bubble-tea-coffee", label: t4("Luckin Coffee & Bubble Tea", "瑞幸咖啡与奶茶点单", "瑞幸コーヒー・タピオカ", "루이싱 커피·버블티") },
    ],
  },
  {
    titleKey: "transport",
    viewAllPath: "/transport",
    items: [
      { path: "/guides/high-speed-trains", label: t4("High-Speed Trains & 12306", "中国高铁与 12306 订票", "中国新幹線・12306予約", "중국 고속철·12306") },
      { path: "/guides/metro-didi-maps", label: t4("Maps, Subways & DiDi", "高德地图、地铁与滴滴", "地図・地下鉄・DiDi配車", "지도·지하철·디디") },
      { path: "/guides/airports", label: t4("Top 12 Entry Airports", "12 大入境国际机场", "中国12大国際空港", "중국 12대 국제공항") },
      { path: "/guides/domestic-flights", label: t4("Domestic Flights & CCC Rule", "国内航班与充电宝 3C 规定", "国内線・CCCバッテリー", "국내선·보조배터리 CCC") },
      { path: "/guides/hotels-in-china", label: t4("Booking Hotels for Foreigners", "外宾酒店预订与避坑", "外国人向けホテル予約", "외국인 호텔 예약 팁") },
      { path: "/guides/china-travel-scams", label: t4("Common Scams & Traps", "防骗指南（茶托/称重/黑车）", "中国の詐欺・ぼったくり対策", "중국 여행 사기 주의") },
      { path: "/guides/what-to-pack-for-china", label: t4("What to Pack & Survival Tips", "必带物品与文化冲击实录", "持ち物・トイレ・現実ガイド", "필수 준비물·현실 팁") },
    ],
  },
  {
    titleKey: "tools",
    viewAllPath: "/tools",
    items: [
      { path: "/tools/visa-checker", label: t4("240h Visa-Free Checker", "免签与 240h 路线检查器", "ビザ免除・240h判定", "무비자·240h 확인기") },
      { path: "/tools/payment-fee-calculator", label: t4("¥200 Payment Fee Calculator", "200 元支付手续费计算器", "200元3%手数料計算機", "200위안 수수료 계산기") },
      { path: "/tools/app-checker", label: t4("Does X Work in China?", "中国 App 可用性速查器", "中国アプリ利用可否チェッカー", "중국 앱 작동 확인기") },
      { path: "/tools/china-metro-maps", label: t4("49-City HD Metro Maps", "全国 49 城高清地铁图", "全国49都市地下鉄路線図", "전국 49개 도시 지하철도") },
      { path: "/tools/tax-refund-calculator", label: t4("Tax Refund Calculator", "离境退税计算器", "免税還付額計算ツール", "택스리펀 계산기") },
      { path: "/tools/chinese-dish-decoder", label: t4("Chinese Dish Decoder", "中餐防踩雷菜名解码器", "中華メニュー解読カード", "중국 요리 메뉴 해독기") },
      { path: "/tools/crowd-calendar", label: t4("2026–2027 Crowd Calendar", "节假日客流红绿灯日历", "中国祝日・混雑カレンダー", "중국 공휴일·혼잡 달력") },
    ],
  },
];

export function Footer({ lang }: { lang: Lang }) {
  const t = UI[lang];
  const nums = [
    { n: "110", l: t.police },
    { n: "120", l: t.ambulance },
    { n: "119", l: t.fire },
    { n: "12367", l: t.immigration },
  ];

  return (
    <footer className="no-print mt-16 bg-slate-900 text-slate-300 max-md:pb-[calc(6rem+env(safe-area-inset-bottom,0px))]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex flex-col gap-4 rounded-xl border border-emerald-600 bg-slate-950 p-4 sm:p-5 md:flex-row md:items-center md:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <Mail aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            <div>
              <p className="font-bold text-white">{tx(t4(
                "Built by a Local in China",
                "由中国本地人搭建和维护",
                "中国在住の地元の人が運営",
                "중국에 사는 현지인이 운영"
              ), lang)}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-300">{tx(t4(
                "Have a question? Email me directly for a personal reply within 24–48h.",
                "有问题？直接发邮件给我，我会在 24–48 小时内亲自回复。",
                "ご質問は直接メールでどうぞ。24〜48時間以内に私がお返事します。",
                "궁금한 점이 있나요? 이메일을 보내 주시면 24~48시간 안에 제가 직접 답장드립니다."
              ), lang)}</p>
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-2 text-center md:shrink-0">
            <SafeEmailButton className="min-h-[40px] rounded-lg bg-red-700 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              {tx(t4("Email Me Directly", "直接给我发邮件", "直接メールする", "이메일로 문의하기"), lang)}
            </SafeEmailButton>
            <SafeEmail className="select-all break-all text-sm font-medium text-slate-200" />
          </div>
        </div>
        <div className="mb-10 rounded-xl bg-slate-800 p-5">
          <div className="mb-3 flex items-center gap-2 font-semibold text-white">
            <Phone className="h-4 w-4 text-red-400" />
            {t.emergency}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {nums.map((x) => (
              <a key={x.n} href={`tel:${x.n}`} className="rounded-lg bg-slate-900 px-4 py-3 hover:bg-slate-700">
                <div className="text-2xl font-bold text-white">{x.n}</div>
                <div className="text-sm text-slate-400">{x.l}</div>
              </a>
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-400">
            {lang === "zh"
              ? "提示：纯流量 eSIM 无法直接拨打普通电话，紧急呼叫请保持原手机卡开启（关闭数据漫游）或借用酒店前台座机（12367 提供 24 小时英文移民咨询服务）。"
              : lang === "ja"
                ? "注意：データ専用eSIMでは通常の音声通話ができません。緊急時は元のSIMをオン（データローミングOFF）のままにするか、ホテルのフロント電話をご利用ください。12367は中国国家移民管理局の24時間ホットライン（英語・中国語対応／日本語は通じにくいため簡単な英語または翻訳アプリをご用意ください）。"
                : lang === "ko"
                  ? "참고: 데이터 전용 eSIM으로는 일반 음성 통화가 불가합니다. 긴급 시 기존 유심을 켜두거나(데이터 로밍 OFF) 호텔 프런트 전화를 이용하세요(12367은 24시간 영어 지원)."
                  : "Note: Data-only eSIMs cannot make regular voice calls. Keep your home SIM switched ON (with Data Roaming OFF) or use your hotel front-desk phone for emergency calls. 12367 provides 24/7 English immigration support."}
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <div className="text-xl font-extrabold text-white">
              Go<span className="text-red-500">China</span>
              <span className="ml-1.5 text-xs font-medium text-slate-400">gochinadesk.com</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">{t.footerAbout}</p>
            <div className="mt-3 rounded-lg border border-slate-800 bg-slate-800/50 p-3 text-xs leading-relaxed text-slate-300">
              {tx(
                t4(
                  "100% independent & free (no login wall). Verified against China MFA, NIA, CAAC & 12306 notices.",
                  "100% 独立免费（无需注册），内容逐条核对外交部、移民局（NIA）、民航局与 12306 官方公告。",
                  "完全無料・登録不要の独立系ガイド。中国外交部・NIA・CAAC・12306公式発表と照合して更新。",
                  "회원가입 없는 100% 독립 무료 가이드. 중국 외교부·NIA·CAAC·12306 공식 공지와 대조 검증합니다."
                ),
                lang
              )}{" "}
              <Link href={href(lang, "/about")} className="font-semibold text-red-400 hover:underline">
                {tx(t4("About & Editorial Policy →", "了解我们与核验机制 →", "運営方針・検証プロセス →", "운영진 및 검증 원칙 →"), lang)}
              </Link>
            </div>
            <div className="mt-4 space-y-1.5 text-xs text-slate-400">
              <div>
                WeChat: <span className="font-semibold text-white">{SITE.wechat}</span>{" "}
                <span className="text-slate-500">
                  ({tx(t4("works on China Wi-Fi", "国内 Wi-Fi 100% 可用", "中国Wi-Fiでそのまま利用可", "중국 Wi-Fi에서 바로 연결"), lang)})
                </span>
              </div>
              <div>
                Email:{" "}
                <SafeEmail className="select-all font-medium text-slate-200" />
              </div>
              {lang !== "ja" && (
                <div>
                  WhatsApp:{" "}
                  <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-emerald-400 hover:underline">
                    {SITE.whatsapp}
                  </a>{" "}
                  <span className="text-slate-500">
                    ({tx(t4("roaming data", "需漫游流量", "ローミング通信が必要", "로밍 데이터 필요"), lang)})
                  </span>
                </div>
              )}
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800">
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {tx(t4("Follow & Community", "官方社媒与社区", "公式SNS・コミュニティ", "공식 SNS · 커뮤니티"), lang)}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SITE.socials
                  .filter((s) => !(lang === "ja" && s.name === "Naver Blog"))
                  .map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:border-red-400 hover:bg-slate-800 hover:text-white"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
          {FOOTER_COLS.map((c) => (
            <div key={c.titleKey}>
              <div className="mb-3 font-semibold text-white">{t.nav[c.titleKey]}</div>
              <ul className="space-y-2 text-sm">
                {c.items.map((item) => (
                  <li key={item.path}>
                    <Link href={href(lang, item.path)} className="block truncate hover:text-white">
                      {tx(item.label, lang)}
                    </Link>
                  </li>
                ))}
                <li className="pt-1">
                  <Link href={href(lang, c.viewAllPath)} className="text-xs font-semibold text-red-400 hover:text-red-300">
                    {t.viewAll} →
                  </Link>
                </li>
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-800 pt-6 text-sm">
          <Link href={href(lang, "/updates")} className="font-medium text-red-400 hover:text-red-300">
            {tx(t4("Policy Updates", "政策快讯", "最新ポリシー速報", "정책 업데이트"), lang)}
          </Link>
          {(["about", "contact", "privacy", "terms", "disclaimer"] as const).map((k) => (
            <Link key={k} href={href(lang, `/${k}`)} className="hover:text-white">{t.footerLinks[k]}</Link>
          ))}
          <Link href={href(lang, "/for-agents")} className="text-slate-400 hover:text-white">
            {tx(t4("AI / Agent Guide", "AI / 智能体指南", "AI / エージェントガイド", "AI / 에이전트 가이드"), lang)}
          </Link>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          © 2026 {SITE.name}. {t.disclaimerShort}
        </p>
      </div>
    </footer>
  );
}
