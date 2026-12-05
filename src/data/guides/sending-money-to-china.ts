import type { Guide } from "@/data/types";
import { t2, t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "sending-money-to-china",
  category: "money",
  icon: "pay",
  title: t4(
    "Sending Money to & from China (2026): Wise, Alipay, WeChat & Bank Wire",
    "中国跨境汇款与海外汇款指南（2026）：Wise、支付宝、微信与银行电汇",
    "中国への海外送金・中国からの送金完全ガイド（2026）：Wise・アリペイ・銀行送金比較",
    "중국 해외송금·중국에서 송금 완벽 가이드 (2026): Wise·알리페이·은행 송금 비교"
  ),
  seoTitle: t4(
    "How to Send Money to China (2026): Wise to Alipay/WeChat, Fees & Sending Money Out of China",
    "2026 海外汇款到中国与从中国汇款到海外：Wise 秒到支付宝/微信、手续费与限额全解",
    "海外送金 中国・中国からの送金（2026最新）：Wiseでアリペイ即時着金・手数料と上限",
    "중국 송금 방법 (2026): Wise 알리페이·위챗페이 즉시 송금, 수수료 및 한도 총정리"
  ),
  summary: t4(
    "The fastest, cheapest ways to send money to China (Wise direct to Alipay, WeChat Pay or UnionPay in minutes) and how foreigners legally transfer RMB out of China in 2026.",
    "2026 年从海外汇款到中国（Wise 直汇支付宝/微信/银联几分钟到账）以及外籍人士从中国合法汇款回海外的完整对比、手续费与避坑指南。",
    "日本から中国への海外送金（Wiseでアリペイ・WeChatPay・銀聯へ数分着金）と、中国から日本への送金ルール・手数料・必要書類を2026年最新情報で徹底比較。",
    "해외에서 중국으로 송금(Wise로 알리페이·위챗페이·은련 수분 내 입금)하는 가장 저렴한 방법과 중국에서 해외로 합법 송금하는 절차를 한눈에 정리했습니다."
  ),
  updated: "2026-12-06",
  readMin: 6,
  keyPoints: [
    t4(
      "Fastest way TO China: Send via Wise directly to a recipient's Alipay, WeChat Pay, or UnionPay card — usually arrives in minutes at the mid-market exchange rate.",
      "汇款到中国最快方式：通过 Wise 直接汇入收款人的支付宝、微信支付或银联卡，采用中间价汇率，通常几分钟内到账。",
      "日本から中国への最速送金：Wiseを使えば受取人のアリペイ・WeChatPay・銀聯カードへ実勢レートで最短数分着金。",
      "중국으로 가장 빠른 송금: Wise를 통해 수취인의 알리페이·위챗페이·은련카드로 매매기준율 적용, 보통 수 분 내 입금됩니다."
    ),
    t4(
      "Alipay / WeChat personal receive limit: Chinese citizens can receive international remittances via Alipay's 'Flash Remit' (闪速收款) up to ¥50,000 per transaction (within their annual US$50,000 FX quota).",
      "支付宝/微信跨境收款限额：中国公民通过支付宝“闪速收款”或微汇款单笔最高可收 ¥50,000（计入个人每年 5 万美元结汇额度）。",
      "アリペイ・WeChatの受取上限：中国籍の受取人は1回あたり最大5万元まで受取可能（年間5万米ドルの外貨枠内）。",
      "알리페이·위챗 수취 한도: 중국 국적 수취인은 건당 최대 5만 위안(연간 미화 5만 달러 환전 한도 내)까지 받을 수 있습니다."
    ),
    t4(
      "Sending money OUT of China as a foreigner: Requires a Chinese bank account + official tax certificate (完税证明) & employment contract for salary, or US$500/day without tax docs.",
      "外籍人士从中国汇款到海外：汇出工资需持中国银行卡 + 税务局《完税证明》及劳动合同；无完税证明的个人购汇限额为每日 500 美元。",
      "中国から日本への送金（外国人）：給与送金には中国銀行口座＋納税証明書（完税証明）と雇用契約書が必要。証明書なしの場合は1日500米ドルまで。",
      "외국인의 중국→해외 송금: 급여 송금은 중국 은행 계좌 + 세무서 완세증명(完税证明) 및 근로계약서가 필요하며, 서류 없이 환전은 1일 미화 500달러까지 가능합니다."
    ),
    t4(
      "Tourists don't need to wire money to themselves: Just link your home Visa/Mastercard directly to Alipay & WeChat Pay (0% fee ≤ ¥200) or withdraw RMB at a Bank of China ATM.",
      "短期游客无需给自己跨国汇款：直接在支付宝/微信绑定本国 Visa/Mastercard（单笔 ≤ ¥200 免手续费），或在银行 ATM 直接取现即可。",
      "短期旅行者は自分宛ての海外送金不要：アリペイ・WeChatPayに日本のクレカを紐付けるか、中国銀行ATMでキャッシング・出金する方が簡単で安上がりです。",
      "단기 여행객은 본인에게 송금할 필요 없음: 알리페이·위챗페이에 해외 카드를 연결하거나 중국은행 ATM에서 직접 출금하는 것이 훨씬 간편합니다."
    ),
  ],
  sections: [
    {
      id: "to-china-methods",
      heading: t4(
        "Best Ways to Send Money TO China (2026 Comparison)",
        "从海外汇款到中国的 4 种主流方式对比（2026）",
        "日本・海外から中国へ送金する4つの方法比較（2026）",
        "해외에서 중국으로 송금하는 4가지 방법 비교 (2026)"
      ),
      blocks: [
        {
          type: "table",
          head: [
            t4("Method", "方式", "送金方法", "송금 방법"),
            t4("Speed", "到账速度", "着金スピード", "입금 속도"),
            t4("Cost & Rate", "费用与汇率", "手数料・為替レート", "수수료 및 환율"),
            t4("Best For", "最适合", "おすすめ用途", "추천 대상"),
          ],
          rows: [
            [
              t4("Wise → Alipay / WeChat Pay", "Wise 直汇支付宝 / 微信", "Wise → アリペイ / WeChatPay", "Wise → 알리페이 / 위챗페이"),
              t4("Minutes", "几分钟内", "数分〜数時間", "수 분 내"),
              t4("Low transparent fee + real mid-market rate", "低手续费 + 真实中间价汇率", "低手数料＋実勢為替レート", "낮은 수수료 + 매매기준율"),
              t4("Paying family, guides, hotels or Chinese friends", "给亲友、地接、民宿或朋友转人民币", "家族・友人・ガイド・宿泊費の送金", "가족·친구·가이드·숙박비 송금"),
            ],
            [
              t4("Wise / Remitly → UnionPay Card", "Wise / Remitly → 银联借记卡", "Wise → 銀聯デビットカード", "Wise → 은련 직불카드"),
              t4("Minutes – 1 day", "几分钟 – 1 天", "数分〜1営業日", "수 분 ~ 1영업일"),
              t4("Low fee, recipient must be Chinese citizen", "低费率，收款人须持中国身份证", "低コスト（中国籍の口座向け）", "저렴(중국 국적 계좌 대상)"),
              t4("Larger family transfers up to ¥50,000/tx", "单笔 ¥50,000 以内家庭汇款", "5万元以内のまとまった送金", "5만 위안 이하 가족 송금"),
            ],
            [
              t4("SWIFT International Bank Wire", "传统银行 SWIFT 国际电汇", "銀行の国際電信送金（SWIFT）", "은행 SWIFT 국제 전신송금"),
              t4("2 – 5 business days", "2 – 5 个工作日", "2〜5営業日", "2~5영업일"),
              t4("High wire fee ($25–$50) + hidden FX markup", "电报费高（$25–$50）+ 汇率点差", "送金手数料3,000〜7,000円＋為替上乗せ", "높은 수수료 + 환전 스프레드"),
              t4("Tuition, business invoices, or > ¥50,000", "学费、公司对公货款或超大额汇款", "学費・法人決済・高額送金", "학비·법인 결제·고액 송금"),
            ],
            [
              t4("Link Foreign Card to Alipay (Tourists)", "游客直接外卡绑支付宝（免汇款）", "観光客はクレカ紐付け（送金不要）", "여행객은 해외카드 직접 연결"),
              t4("Instant at checkout", "扫码实时扣款", "店頭で即時決済", "현장 즉시 결제"),
              t4("0% fee ≤ ¥200; 3% fee > ¥200", "≤ ¥200 免手续费；> ¥200 收 3%", "200元以下0%・200元超3%", "200위안 이하 0% / 초과 3%"),
              t4("Short-term visitors spending in China", "来华旅游消费（无需换汇汇款）", "短期旅行者の現地支払い", "단기 여행객 현지 결제"),
            ],
          ],
        },
        { type: "affiliate", id: "wise" },
      ],
    },
    {
      id: "from-china-overseas",
      heading: t4(
        "Sending Money OUT of China (China → Japan / US / Europe / Korea)",
        "从中国汇款到海外（中国 → 日本/欧美/韩国）规则",
        "中国から日本・海外への送金ルール（中国からの送金）",
        "중국에서 해외로 송금하기 (중국 → 한국·미국·일본)"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "China maintains strict capital controls (SAFE). How you send RMB out of China depends on whether you are a tourist, an expat worker, or a Chinese citizen:",
            "中国实行严格的外汇管制。从中国向海外汇款的具体方式取决于你是短期游客、在华工作外籍人士，还是中国公民：",
            "中国には厳格な外貨規制（SAFE）があるため、中国から日本へ送金する方法は滞在資格によって異なります：",
            "중국은 엄격한 외환 규제를 시행하므로 중국에서 해외로 송금하는 방법은 체류 자격에 따라 다릅니다:"
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "Foreign expats remitting salary: Bring your passport, Chinese bank card, labor contract, and digital tax record (个人所得税 App → 完税证明) to your bank branch (Bank of China / ICBC / CMB) or use SkyRemit / Wise (where supported for taxed income).",
              "在华工作外籍人士汇出工资：携带护照、中国银行卡、劳动合同和“个人所得税”App 导出的《完税证明》，前往中国银行/工行/招行柜台办理，或使用支持完税证明的合规渠道。",
              "中国在住の外国人（給与送金）：パスポート・中国銀行カード・雇用契約書・「個人所得税」アプリの納税証明（完税証明）を持参し、中国銀行・工商銀行などの窓口からSWIFT送金します。",
              "중국 거주 외국인(급여 송금): 여권, 중국 은행 카드, 근로계약서, 개인소득세 앱의 완세증명(完税证明)을 지참해 은행 창구에서 송금합니다."
            ),
            t4(
              "Without tax documents (tourists / students): Foreign passport holders can exchange up to US$500 equivalent per day at a bank branch, or re-convert leftover RMB back to foreign currency at the airport using your original exchange receipt (水单).",
              "无完税证明（游客/留学生）：外籍护照在银行柜台每日最多购汇等值 500 美元；游客离境前可将未花完的人民币凭原兑换水单在机场换回外币。",
              "納税証明なし（旅行者・留学生）：外国人パスポートでの外貨両替は1日500米ドル相当まで。旅行で余った人民元は元の両替伝票（水単）があれば空港で日本円に戻せます。",
              "완세증명 없음(여행객·유학생): 외국인 여권은 은행 창구에서 1일 미화 500달러 상당까지 환전 가능하며, 남은 위안화는 원래 환전 영수증으로 공항에서 재환전할 수 있습니다."
            ),
            t4(
              "Chinese citizens: Enjoy an annual US$50,000 FX purchase & remittance quota via Mobile Banking (Bank of China, ICBC, CMB) for study, travel, or family support.",
              "中国公民：每人每年享有 5 万美元便利化购汇与跨境汇款额度，可直接在手机银行（中行/工行/招行）向海外账户电汇。",
              "中国籍の方：年間5万米ドル相当の個人外貨枠があり、中国銀行・招商銀行などの公式アプリから海外口座へ直接送金できます。",
              "중국 국적자: 연간 미화 5만 달러 개인 외환 한도 내에서 모바일 뱅킹으로 해외 계좌 송금이 가능합니다."
            ),
          ],
        },
        {
          type: "callout",
          tone: "warn",
          title: t4(
            "Never use unofficial 'underground' money changers",
            "切勿使用非正规“地下换汇”或陌生人私下对敲",
            "非公式の個人間両替（地下銀行）は絶対に利用しないでください",
            "비공식 개인 간 환전(환치기)은 절대 이용하지 마세요"
          ),
          text: t4(
            "Private WeChat currency swaps with strangers frequently involve tainted funds and can permanently freeze your Chinese bank account and Alipay/WeChat Pay.",
            "切勿在微信群找陌生人私下换汇对敲，极易卷入涉诈资金导致银行卡、支付宝和微信被永久冻结。",
            "SNSやWeChat上の個人間両替（地下銀行）は不正資金に巻き込まれ、銀行口座やアリペイが凍結されるリスクが非常に高いため絶対に使わないでください。",
            "위챗 등 개인 간 불법 환치기는 계좌 및 알리페이 영구 동결 위험이 매우 크므로 절대 이용하지 마세요."
          ),
        },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "What is the cheapest way to send money to China in 2026?",
        "2026 年从海外汇款到中国哪种方式最便宜？",
        "2026年に日本から中国へ海外送金する一番安い方法は？",
        "2026년 해외에서 중국으로 송금하는 가장 저렴한 방법은?"
      ),
      a: t4(
        "Wise directly to the recipient's Alipay, WeChat Pay, or UnionPay card is usually the cheapest and fastest option for personal transfers up to ¥50,000, because it uses the real mid-market exchange rate without hidden bank markups.",
        "个人 ¥50,000 以内汇款通常用 Wise 直汇支付宝、微信或银联卡最省钱也最快，采用实时中间价汇率且无银行隐藏点差。",
        "5万元以内の個人送金なら、実勢レートで手数料が明確なWiseからアリペイ・WeChatPay・銀聯カードへの送金が最も安くて速いです。",
        "5만 위안 이하 개인 송금은 숨겨진 환전 마진 없이 매매기준율을 적용하는 Wise(알리페이·위챗페이·은련카드 직송)가 가장 저렴하고 빠릅니다."
      ),
    },
    {
      q: t4(
        "Can I send money to a foreigner's Alipay or WeChat Pay in China?",
        "可以从海外通过 Wise 汇款给外国人在中国的支付宝或微信吗？",
        "中国にいる外国人名義のアリペイやWeChatPayへ海外送金できますか？",
        "중국에 있는 외국인 명의 알리페이·위챗페이로 해외송금할 수 있나요?"
      ),
      a: t4(
        "Most cross-border remittance rails (like Wise → Alipay/WeChat) only allow Chinese Resident ID holders to receive RMB. Foreign travelers in China should instead link their own Wise card or foreign Visa/Mastercard directly inside Alipay/WeChat Pay.",
        "绝大多数跨境汇入支付宝/微信的通道仅限持中国居民身份证的收款人。来华外国游客只需在自己的支付宝/微信内直接绑定 Wise 卡或境外 Visa/Mastercard 消费即可。",
        "Wiseからアリペイ/WeChatPayへの着金は原則として中国身分証保有者のみ対象です。外国人旅行者は自分のアリペイにWiseデビットカードや日本のクレカを直接紐付けて支払うのが正解です。",
        "알리페이·위챗페이 해외송금 수취는 원칙적으로 중국 신분증 소지자만 가능합니다. 외국인 여행객은 본인 알리페이에 Wise 카드나 해외 신용카드를 직접 연결해 결제하세요."
      ),
    },
    {
      q: t4(
        "How do I send money from China back to Japan, the US, or Europe?",
        "如何把在中国赚的人民币合法汇回日本、美国或欧洲？",
        "中国から日本へお金を送金する（中国からの送金）には何が必要ですか？",
        "중국에서 한국·미국·일본으로 돈을 합법적으로 송금하려면 무엇이 필요한가요?"
      ),
      a: t4(
        "Export your official tax certificate (完税证明) from the Chinese Individual Income Tax app, bring your passport, employment contract, and Chinese bank card to your bank branch (e.g., Bank of China or ICBC), and initiate an international wire transfer.",
        "在“个人所得税”App 导出《完税证明》，携带护照、劳动合同与中国银行卡前往开户行（如中国银行、工商银行）柜台即可合法购汇并电汇回海外账户。",
        "「個人所得税」アプリで納税証明書（完税証明）を発行し、パスポート・雇用契約書・中国銀行カードを持って中国銀行などの窓口へ行けば合法的に日本へ送金できます。",
        "중국 개인소득세 앱에서 완세증명(完税证明)을 발급받아 여권·근로계약서·중국 은행 카드와 함께 은행 창구에 방문하면 합법적으로 해외 송금할 수 있습니다."
      ),
    },
  ],
  related: ["alipay-wechat-pay", "atm-cash-dcc", "shopping-tax-refund"],
};

export default guide;
