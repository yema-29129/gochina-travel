import type { Guide } from "@/data/types";
import { t2, t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "alipay-wechat-pay",
  category: "money",
  icon: "pay",
  title: t4(
    "Alipay & WeChat Pay for Foreigners (2026): Setup, ¥200 Fee & Fixes",
    "外国人使用支付宝和微信支付（2026）：外卡绑定、200 元手续费与拒付解决",
    "中国アリペイ・WeChatPay完全ガイド（2026）：クレカ登録・200元3%手数料・決済エラー対処",
    "중국 알리페이·위챗페이 완벽 가이드 (2026): 해외카드 등록·200위안 수수료·결제 오류 해결"
  ),
  seoTitle: t4(
    "Alipay & WeChat Pay with Foreign Credit Card (2026): Setup, ¥200 Fee & Fixes",
    "2026 支付宝与微信支付绑外卡教程：你好中国 (Nihao China) / TourCard、200 元 3% 手续费与拒付解决",
    "アリペイ・WeChatPay手数料（200元超3%）＆海外クレカ登録方法（2026）：エラー対処まで",
    "알리페이·위챗페이 해외 신용카드 등록 방법 (2026): 200위안 3% 수수료·결제 실패 해결법"
  ),
  summary: t4(
    "How foreigners use Alipay & WeChat Pay with foreign credit cards in China (2026): Visa/Mastercard setup, Nihao China & Alipay TourCard, ¥200 3% split-bill trick, and silent payment failure fixes.",
    "2026 外国人使用支付宝与微信支付绑外卡全攻略：Visa/Mastercard 绑卡、你好中国（Nihao China）与 Alipay TourCard 对比、200 元拆单省 3% 技巧、群收款及封号/拒付急救方案。",
    "日本人旅行者向け中国アリペイ・WeChatPay登録手順。Visa/Mastercard/JCB紐付け、Nihao China・TourCard比較、200元以下無料・200元超3%手数料の仕組み、決済失敗時の対処法を解説。",
    "한국인 중국 여행 알리페이·위챗페이 해외 신용카드 등록 완벽 정리: Visa/Mastercard 연동, 니하오차이나(Nihao China)·TourCard 비교, 200위안 분할결제 팁, 결제 오류 30초 해결법."
  ),
  updated: "2026-12-01",
  readMin: 12,
  keyPoints: [
    t4(
      "Alipay & WeChat Pay both support foreign Visa, Mastercard, JCB, Diners Club and Discover cards — register with your home phone number (+1/+44/+81/+82) and verify your passport before flying.",
      "支付宝和微信支付均支持绑定境外 Visa、Mastercard、JCB、Diners Club 和 Discover 卡——用本国手机号即可注册，出发前完成护照认证。",
      "アリペイ・WeChatPayともに日本の電話番号とVisa/Mastercard/JCBカードで登録可能。出国前にパスポート認証まで済ませましょう。",
      "알리페이·위챗페이 모두 한국 휴대폰 번호와 해외 Visa/Mastercard로 등록 가능합니다. 출국 전 여권 인증까지 완료하세요."
    ),
    t4(
      "Payments of ¥200 or less have 0% platform fee. Above ¥200, a 3% fee applies to the WHOLE amount — not just the part over ¥200.",
      "单笔 ¥200 及以下免平台手续费。超过 ¥200 时，按整笔金额收取 3%，而不是只对超出部分收费。",
      "1回200元以下は手数料無料。200元を超えると「全額に対して」3%のプラットフォーム手数料がかかります。",
      "1회 200위안 이하는 플랫폼 수수료 무료! 200위안을 초과하면 '전체 금액'에 3% 수수료가 부과됩니다."
    ),
    t4(
      "Your own bank may add a ~3% foreign transaction fee on top. A zero-FX card (Wise, Revolut) removes that second fee.",
      "你自己的银行可能还会再收约 3% 的货币转换费。免货转费的卡（Wise、Revolut）可以去掉这第二笔费用。",
      "さらに日本のカード会社の海外事務手数料（約2〜3.8%）が上乗せされます。Wiseカード等の低為替手数料カードが有利です。",
      "여기에 본인 카드사의 해외 결제 수수료가 추가될 수 있어 트래블월렛·트래블로그·Wise 같은 해외수수료 무료 카드 연동이 유리합니다."
    ),
    t4(
      "Foreign-card accounts can only pay registered merchant QR codes — NOT personal QR codes, peer transfers or red packets. Carry ¥300–500 in backup cash.",
      "绑外卡的账户只能向注册商户收款码付款——不能扫个人收款码、转账或发红包。请随身带 ¥300–500 现金兜底。",
      "海外カード紐付けでは「店舗用QR」のみ決済可能で、個人QR送金は不可。露店対策に現金300〜500元を必ず携行。",
      "해외카드 연동 시 '가맹점 QR'만 결제 가능하며 개인 송금 QR은 불가합니다. 노점상 대비 현금 300~500위안을 챙기세요."
    ),
    t4(
      "Payment failed at checkout? Switch between Alipay & WeChat Pay, check if it's a personal QR code, keep your home SIM on for 3D Secure SMS, or pay with backup cash/physical card.",
      "现场结账报错？立刻切换支付宝/微信另一通道、确认是否扫到了个人收款码、保持本国卡开机收 3D Secure 短信，或用备用现金/实体卡兜底。",
      "レジで決済エラーが出たら：①アリペイ⇔WeChatPay切替 ②個人QRでないか確認 ③日本のSIMでSMS認証確認 ④現金・物理カードで支払い。",
      "현장 결제 실패 시: ① 알리페이↔위챗페이 전환 ② 개인 QR 여부 확인 ③ 한국 유심 3D Secure 문자 확인 ④ 비상 현금/실물카드 결제."
    ),
  ],
  sections: [
    {
      id: "setup",
      heading: t2("How to set up Alipay and WeChat Pay with a foreign card", "如何用外国银行卡开通支付宝和微信支付"),
      blocks: [
        {
          type: "callout",
          tone: "warn",
          title: t2("Payment failed at checkout? 30-second rescue order", "现场结账付不了？30 秒应急排错顺序"),
          text: t2(
            "1) Check if it's a personal QR code (street stalls/older taxis)—foreign cards cannot pay personal codes; ask for a merchant code or pay cash. 2) Switch to the other app (Alipay ↔ WeChat Pay) or let the cashier scan YOUR payment QR code instead. 3) Keep your home SIM switched on (Data Roaming OFF) so bank 3D Secure SMS codes arrive. 4) Check your app transaction history before tapping Pay again to avoid duplicate charges.",
            "1）确认是否扫到了个人收款码（街边摊/老式出租车）——外卡不能付个人码，请换商户码或付现金。2）立刻切换另一款 App（支付宝 ↔ 微信），或改为打开“付款码”让收银员扫你。3）确保本国手机卡保持开机（关数据漫游）以接收银行 3D Secure 验证短信。4）重试前先看账单记录，避免重复扣款。"
          ),
        },
        t2p(
          "Almost every shop, taxi, metro gate, street stall and restaurant in China accepts Alipay and WeChat Pay. Both apps let foreigners link a Visa, Mastercard, JCB, Diners Club or Discover card. Do the setup at home with good internet, because you may need to receive SMS codes from your bank.",
          "在中国，几乎所有商店、出租车、地铁闸机、街边摊和餐厅都接受支付宝和微信支付。两个 App 都允许外国人绑定 Visa、Mastercard、JCB、Diners Club 或 Discover 卡。请在家里网络良好时完成设置，因为你可能需要接收银行发来的短信验证码。"
        ),
        {
          type: "steps",
          items: [
            t2(
              "Download Alipay (international version) and WeChat from the App Store or Google Play before you leave home.",
              "出发前从 App Store 或 Google Play 下载支付宝（国际版）和微信。"
            ),
            t2(
              "Register with your own phone number (your home number works — no +86 number needed).",
              "用你自己的手机号注册（本国号码即可——不需要 +86 号码）。"
            ),
            t2(
              "Alipay: tap “Add a bank card” on the home screen. WeChat: go to Me → Pay and Services → Wallet → Cards → Add a card.",
              "支付宝：在首页点击“添加银行卡”。微信：进入 我 → 服务 → 钱包 → 银行卡 → 添加银行卡。"
            ),
            t2(
              "Enter your card number, expiry date, CVV and billing details. Complete the 3D Secure code sent by your bank.",
              "输入卡号、有效期、CVV 和账单信息。完成银行发送的 3D Secure 验证码校验。"
            ),
            t2(
              "Complete identity verification: upload a photo of your passport information page and enter your name exactly as on the passport.",
              "完成身份认证：上传护照信息页照片，并按护照上的拼写填写姓名。"
            ),
            t2(
              "Wait for approval (usually minutes, sometimes up to a day). Once verified, you can also receive balance transfers from friends.",
              "等待审核（通常几分钟，有时最长一天）。认证通过后，你还可以接收朋友转入的余额。"
            ),
            t2(
              "Tell your bank you are travelling to China and make sure your bank's phone number can receive international SMS.",
              "告诉你的银行你要去中国旅行，并确保银行预留手机号可以接收国际短信。"
            ),
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: t2("Set up both apps", "两个 App 都要开通"),
          text: t2(
            "Some small merchants only show one of the two QR codes. Having both Alipay and WeChat Pay ready means you are never stuck.",
            "有些小商户只提供其中一种收款码。支付宝和微信支付都准备好，你就不会被卡住。"
          ),
        },
        { type: "tool", tool: "payment-fee-calculator" },
      ],
    },
    {
      id: "nihao-china-tourcard",
      heading: t2("Nihao China (你好中国) & Alipay TourCard: Do You Still Need Prepaid Cards?", "你好中国（Nihao China）与 Alipay TourCard 对比：外国人还需要办预付卡吗？"),
      blocks: [
        t2p(
          "Many travelers search for 'Nihao China' or 'Alipay TourCard' (Bank of Shanghai's prepaid mini-program inside Alipay) when preparing for China. In 2026, direct foreign Visa/Mastercard binding inside Alipay and WeChat Pay is free under ¥200 and far simpler—so prepaid TourCard is only needed in specific edge cases.",
          "很多游客在行前都会搜索「你好中国（Nihao China）」或支付宝里的「TourCard（上海银行预付卡小程序）」。在 2026 年，支付宝和微信直接绑定境外 Visa/Mastercard 在 200 元以下已免手续费且体验更好，预付卡只适合特定人群。"
        ),
        {
          type: "table",
          head: [
            t2("Option", "方案"),
            t2("Fees & Top-up", "手续费与充值"),
            t2("When to Choose It", "适用场景"),
          ],
          rows: [
            [
              t2("Direct Card in Alipay / WeChat (Best for 95% of travelers)", "支付宝 / 微信直接绑外卡（95% 游客首选）"),
              t2("0% fee ≤ ¥200; 3% fee > ¥200. No top-up or leftover balance.", "单笔 ≤ ¥200 免手续费；> ¥200 收 3%。无需预充值、不留余额。"),
              t2("Everyday scanning at restaurants, metros, Didi, shops and hotels.", "日常餐厅、地铁、滴滴、商店和酒店消费。"),
            ],
            [
              t2("Nihao China (你好中国 by China UnionPay)", "你好中国（中国银联官方 App）"),
              t2("Bind Visa/Mastercard/UnionPay or load prepaid Tour Balance.", "支持绑国际卡或充值旅行通余额（Tour Balance）。"),
              t2("Great all-in-one backup if WeChat blocks sign-up: 1 scanner covers UnionPay/Alipay/WeChat merchant codes + 43-city metro QR + voice translator.", "不想折腾微信注册时的绝佳备用：一码通扫银联/支付宝/微信商家码 + 43 城地铁码 + 实时语音翻译。"),
            ],
            [
              t2("Alipay TourCard (Bank of Shanghai prepaid)", "Alipay TourCard（上海银行预付卡）"),
              t2("~5% top-up fee; 90–180 day validity; unused RMB refunded after expiry.", "充值约收 5% 手续费；有效期 90–180 天，到期后余额退回原卡。"),
              t2("Only useful if your home bank refuses to authorize direct Alipay charges or you need a local prepaid RMB card number for a domestic app.", "仅适合本国银行死活拦截支付宝扣款，或某个国内 App 必须输本地预付卡号时兜底。"),
            ],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: t2("How to test your linked card safely on arrival", "落地第一件事：如何安全实测你的绑卡"),
          text: t2(
            "You cannot test foreign-card Alipay/WeChat at shops back home. Right after clearing customs at a Chinese airport, test your setup on a ¥3–5 bottle of water at an airport vending machine or convenience store, or on your first Didi ride. Always keep BOTH Alipay + WeChat Pay + ¥300–500 cash ready—occasionally one app or bank suddenly demands an email/SMS OTP mid-trip, and having the second app saves you at the register.",
            "出发前在海外本地商店无法试刷。落地过海关后，第一时间在机场便利店或自动售货机买一瓶 ¥3–5 的水，或付第一笔滴滴车费实测！务必同时备好「支付宝 + 微信支付 + ¥300–500 现金」——旅途中某家银行偶发要求邮箱/短信 OTP 验证卡壳时，秒切另一款 App 就能救急。"
          ),
        },
      ],
    },
    {
      id: "tenpaygo-nihao",
      heading: t2("Dedicated Foreigner Apps: Tencent TenPayGo & China UnionPay Nihao China", "外国人专属官方工具：腾讯 TenPayGo 与中国银联「你好中国」"),
      blocks: [
        t2p(
          "If you do not want to register a full WeChat account (or get stuck on WeChat friend verification), both Tencent and China UnionPay have launched dedicated English-first apps built specifically for inbound foreign travelers.",
          "如果你不想注册完整版微信（或卡在微信好友辅助验证），腾讯和中国银联都推出了专门面向来华外国游客的独立英文 App。"
        ),
        {
          type: "table",
          head: [
            t2("App", "应用名称"),
            t2("Publisher", "官方出品"),
            t2("How to Sign Up & Fund", "注册与绑卡方式"),
            t2("Best For & Limits", "核心优势与限制"),
          ],
          rows: [
            [
              t2("TenPayGo", "TenPayGo（腾讯国际版）"),
              t2("Tencent / TenPay Global", "腾讯 / TenPay Global"),
              t2(
                "Email address only (no WeChat account, no +86 phone). Supports Visa, Mastercard, Amex, JCB, Discover, Diners & Apple Pay.",
                "仅需电子邮箱即可注册（无需微信、无需 +86 手机号）。支持 Visa、Mastercard、Amex、JCB、Discover、Diners 及 Apple Pay。"
              ),
              t2(
                "Scans tens of millions of Weixin Pay merchant QR codes + AI menu translator. Limit: B2C merchant payments only (no P2P personal QR or WeChat Mini-Programs).",
                "可扫全国数千万微信商家码，内置 AI 菜单翻译。限制：仅支持向商户付款，不支持个人码转账和微信小程序点餐。"
              ),
            ],
            [
              t2("Nihao China (你好中国)", "Nihao China（你好中国）"),
              t2("China UnionPay Co., Ltd.", "中国银联官方"),
              t2(
                "Email, overseas phone, or Apple ID. Bind international Visa, Mastercard, or UnionPay cards, or top up prepaid Tour Balance.",
                "支持邮箱、境外手机号或 Apple ID 注册。可绑国际 Visa/Mastercard/银联卡，或充值旅行通余额（Tour Balance）。"
              ),
              t2(
                "3-in-1 QR scanner covers UnionPay, Alipay & WeChat merchant networks + unified metro QR for 43 cities + voice translator (EN/JA/KO/AR/RU) & tax refund tracking.",
                "一码通扫银联、支付宝和微信商家网络 + 覆盖 43 城地铁统一交通码 + 多语种实时语音翻译与退税追踪。"
              ),
            ],
          ],
        },
      ],
    },
    {
      id: "qr-scenarios",
      heading: t2("3 QR Payment Scenarios at the Counter (How to Tell Them Apart)", "现场扫码支付的 3 种情况与区分方法"),
      blocks: [
        t2p(
          "At checkout in China, you will run into three distinct QR situations. Knowing which button to tap saves awkward moments at the register.",
          "在中国结账时你会遇到三种不同的二维码情况。分清该点哪个按钮，结账才不会手忙脚乱。"
        ),
        {
          type: "table",
          head: [
            t2("Scenario", "场景类型"),
            t2("How to Spot It", "如何一眼区分"),
            t2("What You Do", "正确操作方法"),
          ],
          rows: [
            [
              t2("1. You scan the merchant's QR", "1. 你主动扫商家码（主扫）"),
              t2(
                "A printed QR stand or sticker on the counter/table (blue Alipay, green WeChat, or multi-app stand) with NO scanner gun.",
                "柜台或桌上立着印好的静态二维码牌（蓝/绿/聚合码），没有扫码枪。"
              ),
              t2(
                "Tap 'Scan' → scan the stand → type the RMB amount yourself → show staff to confirm → pay.",
                "点「扫一扫（Scan）」→ 扫牌子 → 自己输入人民币金额 → 给店员确认数字 → 付款。"
              ),
            ],
            [
              t2("2. Cashier scans your code", "2. 商家扫你的付款码（被扫）"),
              t2(
                "Cashier holds a barcode scanner gun or points to a small counter scanner box (7-Eleven, supermarkets, malls, pharmacies).",
                "收银员拿手持扫码枪，或指着柜台上的小白/小黑扫码盒（便利店、超市、商场、药店）。"
              ),
              t2(
                "Tap 'Pay/Receive' (Alipay) or 'Money' (WeChat) → show your barcode/QR to the scanner → beep, done (no typing amount).",
                "点「收付款（Pay/Receive）」或微信「付款码（Money）」→ 亮出屏幕对准扫码枪/盒 → 滴一声自动扣款。"
              ),
            ],
            [
              t2("3. Personal QR code (Carry cash!)", "3. 个人收款码（务必备现金！）"),
              t2(
                "QR has a personal profile photo in the middle or shows an individual's nickname on a vendor/driver's own phone.",
                "二维码中间是个人头像、显示私人昵称，常见于小摊主或包车司机自己手机上的收款码。"
              ),
              t2(
                "Foreign cards CANNOT pay personal QR codes (blocked by regulation). Pay with ¥300–500 backup RMB cash, or pay from Alipay/WeChat Balance transferred by a friend/hotel.",
                "外卡无法向个人码付款（系统报错不支持国际银行卡）。请直接付随身备好的 ¥300–500 现金，或用酒店/朋友转入的本地余额付款。"
              ),
            ],
          ],
        },
      ],
    },
    {
      id: "fees-limits",
      heading: t2("Fees and limits: the ¥200 / 3% rule", "手续费与限额：¥200 / 3% 规则"),
      blocks: [
        {
          type: "table",
          head: [t2("Item", "项目"), t2("Rule", "规则")],
          rows: [
            [t2("Single payment ≤ ¥200", "单笔 ≤ ¥200"), t2("0% platform fee", "0% 平台手续费")],
            [
              t2("Single payment > ¥200", "单笔 > ¥200"),
              t2("3% on the whole amount (e.g. ¥205 → fee on all ¥205)", "按整笔收 3%（例如 ¥205 → 对全部 ¥205 收费）"),
            ],
            [t2("Per-transaction limit", "单笔限额"), t2("About US$5,000", "约 5,000 美元")],
            [t2("Annual limit", "年度限额"), t2("About US$50,000", "约 50,000 美元")],
            [
              t2("Your bank's foreign transaction fee (FTF)", "你的发卡行货币转换费（FTF）"),
              t2("Often 3% on standard US/UK/EU cards; 0% on Wise / Revolut / zero-FX travel cards", "美英欧普通银行卡通常 3%；Wise / Revolut / 免货转旅行卡为 0%"),
            ],
          ],
        },
        t2p(
          "The two fees stack. First the app adds its 3%, then your bank adds its fee on the new total.",
          "两笔费用会叠加。先由 App 加收 3%，然后你的银行再在新的总额上收取它的费用。"
        ),
        {
          type: "callout",
          tone: "warn",
          title: t2("Example: why ¥201 is a trap", "例子：为什么 ¥201 是个坑"),
          text: t2(
            "You pay a ¥201 hotpot bill with a standard US card (3% bank fee). Alipay adds 3%: 201 × 1.03 = ¥207.03. Your bank adds 3% on that: 207.03 × 1.03 = ¥213.24. You lose ¥12.24, or 6.09%. Keep the bill at ¥200 and use a zero-FX card (Wise), and you lose ¥0.",
            "你用一张普通美国银行卡（3% 银行费）支付一笔 ¥201 的火锅账单。支付宝先加收 3%：201 × 1.03 = ¥207.03。你的银行再在此基础上收 3%：207.03 × 1.03 = ¥213.24。你白白损失 ¥12.24，即 6.09%。如果账单控制在 ¥200 并使用免货转卡（Wise），损失为 ¥0。"
          ),
        },
        { type: "tool", tool: "payment-fee-calculator" },
        { type: "affiliate", id: "wise" },
      ],
    },
    {
      id: "split-bill",
      heading: t2("Split-bill strategy (and when NOT to split)", "拆单策略（以及什么时候不要拆）"),
      blocks: [
        {
          type: "table",
          head: [t2("Bill amount", "账单金额"), t2("What to do", "怎么做")],
          rows: [
            [
              t2("¥200 or less", "¥200 及以下"),
              t2(
                "Platform fee is 0%. Just scan and pay. If your bank charges 3% FTF, a zero-FX card like Wise saves you that 3% too.",
                "平台手续费为 0%。直接扫码付款。如果你的银行收 3% 货转费，换用 Wise 等免货转卡还能再省这 3%。"
              ),
            ],
            [
              t2("¥200–600 (group meals, souvenirs)", "¥200–600（聚餐、买伴手礼）"),
              t2(
                "Politely ask the cashier to split it into 2 or 3 payments of ¥200 or less (number of payments = bill ÷ 200, rounded up). Avoid round ¥200 amounts — e.g. split ¥360 into ¥190 + ¥170. You save 3% of the bill.",
                "礼貌地请收银员拆成 2 或 3 笔 ¥200 及以下的付款（笔数 = 账单 ÷ 200，向上取整）。避免每笔都是整数 ¥200——例如把 ¥360 拆成 ¥190 + ¥170。可省下账单金额的 3%。"
              ),
            ],
            [
              t2("Over ¥600 (hotels, long train trips, electronics)", "超过 ¥600（酒店、长途高铁、电子产品）"),
              t2(
                "Do not split. Book hotels and trains online on Trip.com with your foreign card (no 3% scan fee), or insert your physical Visa/Mastercard at the POS in malls and hotels and choose to pay in CNY.",
                "不要拆单。酒店和火车票直接在 Trip.com 线上用外卡支付（没有 3% 扫码费），或者在商场、酒店的 POS 机插实体 Visa/Mastercard 卡，并选择人民币结算。"
              ),
            ],
          ],
        },
        {
          type: "callout",
          tone: "danger",
          title: t2("Anti-fraud warning", "防风控警告"),
          text: t2(
            "Never split a bill into 4 or more back-to-back payments at the counter. Many payments close to ¥200 at the same merchant in a short time very often (about 90% of the time) trigger Alipay's and your bank's fraud protection, and your card gets locked. For big amounts use Trip.com online, or pay by card at the POS and always choose CNY (refuse DCC).",
            "千万不要站在收银台连续拆成 4 笔或更多小额付款。短时间内在同一商户连续多笔接近 ¥200 的交易，极大概率（约 90%）会触发支付宝和你银行的盗刷风控，导致锁卡。大额请在 Trip.com 线上支付，或在 POS 机刷卡并始终选择人民币结算（拒绝 DCC）。"
          ),
        },
        {
          type: "show",
          zh: "您好！我用的是外国银行卡，单笔超过200元会多收3%手续费。麻烦您帮我把这笔账分成两笔付款，每笔不超过200元，可以吗？谢谢！",
          pinyin: "Nín hǎo! Qǐng bāng wǒ fēn chéng liǎng bǐ fùkuǎn, měi bǐ bù chāoguò liǎngbǎi yuán, xièxie!",
          meaning: t2(
            "Hello! I use a foreign bank card, and payments over ¥200 get an extra 3% fee. Could you please split this bill into two payments of no more than ¥200 each? Thank you!",
            "您好！我用的是外国银行卡，单笔超过 200 元会多收 3% 手续费。麻烦您帮我把这笔账分成两笔付款，每笔不超过 200 元，可以吗？谢谢！"
          ),
        },
      ],
    },
    {
      id: "bug-security-decline",
      heading: t2("Bug 1: Silent Payment Failures & Sudden Account Freezes (3 Real Causes & Rescue)", "Bug 1：静默拒付、安全风险拦截与突发封号急救（3 大真实原因）"),
      blocks: [
        { type: "ad" },
        t2p(
          "Travelers frequently report payments failing silently or an Alipay/WeChat account suddenly freezing mid-trip. In almost every case, it comes down to one of three real causes:",
          "很多游客吐槽结账时突然静默失败，甚至旅途中支付宝/微信账号突然被冻结。绝大多数情况都源于以下三个真实原因："
        ),
        {
          type: "list",
          items: [
            t2(
              "Cause 1 — Your issuing bank blocked overseas online transactions: many US/EU/UK banks silently decline 'e-commerce' charges originating in China (Alipay/WeChat process as online card-not-present charges). Call or chat with your bank to whitelist China travel AND online/app transactions.",
              "原因 1 — 发卡行静默拦截境外线上交易：欧美不少银行会把来自中国的支付宝/微信扣款识别为高危境外网购（Card-Not-Present）并直接静默拒付。请联系银行同时报备中国行程与境外线上 App 扣款白名单。"
            ),
            t2(
              "Cause 2 — Cardholder name does NOT match your passport character-for-character: missing a middle name, swapped surname/given name order, or accents/hyphens can trigger instant verification failure or silent declines. Re-enter your card name to match your passport MRZ line exactly.",
              "原因 2 — 银行卡姓名与护照未逐字一致：漏填中间名、姓与名顺序颠倒或带连字符差异，都会导致实名核验异常或静默失败。请严格按护照机读区拼写重新核对。"
            ),
            t2(
              "Cause 3 — Anti-fraud account freeze on a brand-new account: making a big first payment (e.g. ¥800+) or 4+ rapid back-to-back payments triggers automated freeze. Rescue: open the in-app appeal page and submit a clear selfie holding your passport + a photo of your credit card (covering the middle digits). Unlocks typically complete in 10–30 minutes.",
              "原因 3 — 新账号触发反欺诈冻结：刚落地就大额首刷（如 ¥800+）或短时间连刷 4 笔以上，极易触发风控冻结。解封方法：立刻点 App 内申诉入口，上传「手持护照自拍照 + 遮住中间卡号的银行卡照」，通常 10–30 分钟解封。"
            ),
          ],
        },
        {
          type: "steps",
          items: [
            t2(
              "Before you leave, tell your bank in its app that you are travelling to China, and enable international SMS (or authenticator app / email OTP) so you can pass 3D Secure.",
              "出发前在银行 App 里报备中国行程，并开启国际短信（或验证器 App/邮箱 OTP）以便通过 3D Secure。"
            ),
            t2(
              "After landing, warm up your account with a tiny ¥3–5 purchase (airport vending machine water or first Didi ride) before attempting a big restaurant or hotel bill.",
              "落地后先做一笔 ¥3–5 的小额消费（机场自动售货机买水或第一单滴滴）“养一下号”，再去付大额餐饮或酒店账单。"
            ),
            t2(
              "If an appeal is pending, switch immediately to your backup app (Alipay ↔ WeChat Pay) or backup cash so you never stall at checkout.",
              "申诉审核期间，直接切换另一款支付 App（支付宝 ↔ 微信）或现金兜底，绝不耽误行程。"
            ),
          ],
        },
      ],
    },
    {
      id: "wechat-blocked-qr",
      heading: t2(
        "WeChat Account Blocked & the Friend QR Verification Nightmare",
        "微信新号突然被封与“好友扫码辅助验证”噩梦"
      ),
      blocks: [
        t2p(
          "One of the most stressful surprises for first-time visitors is registering a brand-new WeChat account from abroad and getting hit with an immediate 'Account Restricted / Unusual Activity' lock—sometimes right after linking a credit card or scanning a few QR codes.",
          "首次来华游客最崩溃的经历之一，就是在海外刚注册全新微信账号，结果一绑外卡、加几个联系人或连续扫码就被提示「账号存在异常/限制登录」。"
        ),
        {
          type: "list",
          items: [
            t2(
              "Why brand-new foreign accounts get restricted: WeChat's automated anti-spam system flags overseas phone numbers that immediately add multiple contacts, join groups, scan QR codes rapidly, or link a foreign card within minutes of sign-up.",
              "为什么海外新号容易被风控：刚用境外手机号注册就立刻密集加好友、进群、快速连续扫码或马上绑卡，极易触发微信自动反垃圾/风控拦截。"
            ),
            t2(
              "The Friend QR Scan Catch-22: to unlock a restricted new account, WeChat often demands that an existing verified WeChat user (account active 6+ months, no recent violations) scan your verification QR code. Strangers on Reddit or travel forums almost always refuse—because vouching for an unknown account puts THEIR own WeChat account at risk of restriction or ban.",
              "好友扫码辅助验证的死循环：解封常要求一名注册满 6 个月且无违规的老用户扫你的验证二维码担保。网上的陌生人几乎都会拒绝——因为帮陌生账号担保一旦再次触发风控，担保人自己的微信也会被连坐限权甚至封号。"
            ),
            t2(
              "Self-unfreeze steps & 24-hour vs. 30-day lock reality: first, check the restriction screen for a self-service SMS verification or passport ID upload option (often available for mild risk flags and clears within 24 hours). Avoid repeatedly retrying logins or uninstalling/reinstalling. If the system issues a strict new-account security lock without self-unfreeze, automated holds can last 30 days (or remain permanent without a friend scan)—and WeChat customer support rarely overrides it for tourists.",
              "自助解封步骤与 24 小时 vs 30 天锁定期真相：先看弹窗是否有「短信自助解封」或「上传护照核验」入口（轻度风控通常 24 小时内恢复），切勿反复卸载重装或高频尝试登录。若触发严格新号保护且无自助入口，系统自动冻结可能长达 30 天甚至必须老友扫码，客服极少为游客人工破例。"
            ),
          ],
        },
        {
          type: "callout",
          tone: "warn",
          title: t2(
            "Essential redundancy: Alipay + WeChat + TenPayGo + ¥300–¥500 cash BEFORE flying",
            "出发前必备四重兜底：支付宝 + 微信 + TenPayGo + ¥300–¥500 现金"
          ),
          text: t2(
            "Register WeChat 1–2 weeks before your trip, add your passport verification gently, and do NOT spam contacts or QR scans. Most importantly, NEVER rely on WeChat alone: set up Alipay (much more tourist-friendly for new foreign accounts), keep Tencent's TenPayGo / backup wallet ready, and carry ¥300–¥500 in RMB cash so a WeChat lock can never ruin your trip.",
            "务必提前 1–2 周注册微信并循序渐进完成护照认证，别一口气加人或狂扫码。最关键的是绝不单押微信：同时开通支付宝（对海外新号宽容得多）、备好腾讯 TenPayGo 等备用通道，并随身携带 ¥300–¥500 人民币现金，就算微信临时受限也完全不耽误出行。"
          ),
        },
      ],
    },
    {
      id: "bug-personal-qr",
      heading: t2("Bug 2: You can't pay personal QR codes, transfer money or send red packets", "Bug 2：无法扫个人收款码、转账或发红包"),
      blocks: [
        t2p(
          "Because of anti-money-laundering rules, Alipay and WeChat accounts paid with a foreign credit or debit card can only pay registered merchant codes. Person-to-person (P2P) transfers, WeChat red packets and personal static QR codes are not allowed.",
          "出于反洗钱监管规定，用境外信用卡/借记卡付款的支付宝和微信账户，只能向注册商户收款码付款。个人对个人转账（P2P）、微信红包和个人静态收款码都不支持。"
        ),
        t2p(
          "Real situations: renting a bamboo raft in Yangshuo (Guilin), buying candied haws in a hutong, or asking your private driver to buy tickets for you. They show a QR code with their own profile photo — a personal code — and when you scan it you get the error “International bank cards are not supported”.",
          "真实场景：在桂林阳朔租竹筏、在胡同买糖葫芦，或请包车司机代买门票。对方亮出的是带他私人头像的个人收款码，你一扫就弹出报错“不支持使用国际银行卡支付”。"
        ),
        {
          type: "list",
          items: [
            t2(
              "Fix 1: always carry an envelope of ¥300–500 in small cash.",
              "解法 1：随身必须带一个装有 ¥300–500 零钱的信封。"
            ),
            t2(
              "Fix 2 (the clever one): politely give ¥500 in cash to a hotel front desk you trust or to a Chinese friend and ask them to transfer ¥500 to your Alipay Balance or WeChat Change. Once your passport is verified, you can receive this money. With local balance you can pay any personal code and even send red packets.",
              "解法 2（更高级的一招）：礼貌地把 ¥500 现金交给正规酒店前台或你的中国朋友，请他们用支付宝/微信直接转 ¥500 到你的支付宝余额或微信零钱。只要完成了护照实名认证，你就能收到这笔钱。有了本地余额，任何个人码都能付，甚至还能发红包。"
            ),
            t2(
              "Fix 3 (paying a Chinese individual via WeChat 'Split the Bill / 群收款'): need to reimburse a Chinese friend, private guide or tour partner? While direct P2P transfers fail with foreign cards, creating a small WeChat group (3+ people) and having the Chinese recipient initiate 'Split the Bill' (群收款) sometimes allows payment if you have WeChat Balance—or better yet, pay them cash or ask them to use a registered merchant QR.",
              "解法 3（向中国个人付款的「微信群收款」巧法）：需要给中国朋友、私导或同行伙伴 AA 结账时，外卡无法直接点对点转账；可以让对方在 3 人以上的微信群里发起「群收款（Split the Bill）」（使用本地零钱余额即可秒付；若无本地余额仍建议给现金或扫商户码）。"
            ),
          ],
        },
        {
          type: "show",
          zh: "您好！外国银行卡绑支付宝无法扫“个人收款码”，但我有人民币现金，或者我把现金给您、请您帮我代付一下可以吗？万分感谢！",
          pinyin: "Nín hǎo! Wǒ yǒu rénmínbì xiànjīn, kěyǐ fù xiànjīn ma? Huòzhě qǐng nín bāng wǒ dàifù yíxià, xièxie!",
          meaning: t2(
            "Hello! Alipay linked to a foreign bank card can't scan personal payment codes, but I have cash in RMB. Or can I give you cash and you pay for me? Thank you so much!",
            "您好！外国银行卡绑支付宝无法扫“个人收款码”，但我有人民币现金，或者我把现金给您、请您帮我代付一下可以吗？万分感谢！"
          ),
        },
      ],
    },
    {
      id: "bug-teenagers",
      heading: t2("Bug 3: Teenagers under 18", "Bug 3：未满 18 岁的青少年"),
      blocks: [
        t2p(
          "Teenagers aged 14–17 from Europe and North America often use their own teen debit cards, but Alipay and WeChat have strict age limits for passport verification of minors with international cards, and approval often fails.",
          "欧美 14–17 岁的高中生习惯用自己的青少年借记卡，但支付宝和微信对未成年人护照实名认证绑定国际卡有严格的年龄限制，经常审核不通过。"
        ),
        {
          type: "list",
          items: [
            t2(
              "Install Alipay on your child's phone for shared bikes and translation.",
              "在孩子手机上安装支付宝，用于扫共享单车和翻译。"
            ),
            t2(
              "For purchases, a parent can pay, or open a Family Card in Alipay (if your account supports it).",
              "买东西可以由家长支付，或在支付宝开通“亲情卡”（如果账户支持）。"
            ),
            t2(
              "Or give the child a physical transport card (a Beijing/Shanghai T-Union card, top up and pay at convenience stores) plus a small cash pouch.",
              "或者给孩子准备一张实体交通卡（北京/上海交通联合卡，可在便利店充值和消费）外加一个零钱袋。"
            ),
          ],
        },
      ],
    },
    {
      id: "bug-unsupported",
      heading: t2("Bug 4: Where even a foreign-card Alipay doesn't work", "Bug 4：哪些场景连外卡版支付宝也刷不了"),
      blocks: [
        {
          type: "list",
          items: [
            t2(
              "Vending machines & unmanned smart fridges: train stations and subway corridors have smart 'grab-and-go' unmanned beverage cabinets that require Sesame Credit (芝麻信用) or WeChat Pay Score (微信支付分) to unlock the door—foreign accounts CANNOT open these credit-score doors! Look for traditional push-button vending machines that take normal QR-code payment (not face-pay or pay-later).",
              "自动售货机与车站无人智能冷柜：高铁站和地铁通道里的「扫码开门、拿完关门自动扣款」智能冷柜需要开通芝麻信用或微信支付分——外国账户无法开通，门根本打不开！请认准传统按键/选商品后直接扫码付款的普通售货机（不要选刷脸或先享后付）。"
            ),
            t2(
              "Auto-renewals: with an Apple ID outside mainland China, you can't use foreign-card Alipay to auto-renew some Chinese memberships.",
              "自动续费：使用中国区以外的 Apple ID 时，无法用外卡支付宝自动续费部分国内会员。"
            ),
            t2(
              "Hospitals: self-service registration machines sometimes only accept Chinese medical insurance cards or UnionPay chip cards. Go to the staffed cashier window and pay with Alipay there.",
              "医院：挂号自助机有时只认国内医保卡或银联芯片卡。去人工收费窗口即可用支付宝付款。"
            ),
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "Can I set up Alipay outside China and use WeChat Pay International before flying?",
        "可以在出发前（中国境外）注册支付宝并开通国际版微信支付吗？",
        "中国へ出発前に海外でアリペイとWeChat Pay国際版を設定できますか？",
        "중국 출발 전에 해외에서 알리페이와 위챗페이 국제판을 미리 설정할 수 있나요?"
      ),
      a: t4(
        "Yes — you should set up both China payment apps outside China at least 2–3 days before flying. Download Alipay and WeChat on your home phone number, verify your passport in-app, and link a foreign Visa, Mastercard, JCB, or Discover card. Note that foreign cards linked to Alipay or WeChat Pay International only work at merchants inside mainland China (and a few mainland online mini-programs), so you cannot test them at a local cafe back home; your first real scan will be at the airport in China.",
        "可以，而且强烈建议在起飞前 2–3 天就在中国境外把这两款中国支付 App 装好。用本国手机号注册支付宝和微信，在 App 内完成护照实名认证并绑定外国 Visa、Mastercard、JCB 或 Discover 卡。注意：绑定的外卡仅限在中国大陆境内商户（以及部分大陆线上小程序）使用，因此在海外本地商店无法试刷，落地中国机场后再进行第一笔小额消费即可。",
        "はい、出発2〜3日前に海外で両方の中国決済アプリを設定しておくべきです。自国の電話番号で登録し、アプリ内でパスポート認証と海外クレジットカード（Visa/Mastercard/JCB/Discover）の紐付けを済ませましょう。なお、紐付けた海外カードは中国本土の加盟店のみ対応するため、海外の店舗ではテスト決済できません。中国到着後に空港で少額決済をして確認します。",
        "네, 출발 2~3일 전에 해외에서 두 중국 결제 앱을 미리 설정해 두어야 합니다. 본인 국가 전화번호로 가입하고 앱에서 여권 인증 및 해외 카드(Visa/Mastercard/JCB/Discover)를 연결하세요. 연결된 해외 카드는 중국 본토 가맹점에서만 결제되므로 출발 전 해외 매장에서 테스트할 수 없으며, 중국 공항 도착 후 소액 결제로 첫 사용을 확인하면 됩니다."
      ),
    },
    {
      q: t4(
        "My brand-new WeChat account was blocked and asks for Friend QR code verification — what should I do?",
        "我刚注册的微信新号被封了，提示要“好友扫二维码辅助验证”怎么办？",
        "新規作成したWeChatアカウントが凍結され「友人のQRコード認証」を求められました。どうすればいい？",
        "새로 만든 위챗 계정이 차단되어 '친구 QR 코드 인증'을 요구합니다. 어떻게 해결하나요?"
      ),
      a: t4(
        "First check the lock screen for self-service SMS or passport upload appeal (mild flags often clear in 24 hours). Do NOT ask random strangers online to scan your QR code—vouching risks their own account, so most refuse (and paid unlock services are scams). Only ask a real friend, colleague, or your hotel/tour contact in China. If it stays locked (automated holds can last up to 30 days), rely on Alipay + TenPayGo + ¥300–¥500 cash: Alipay covers 99% of tourist payments in China on its own.",
        "先查看限制页面是否有短信验证或上传护照自助解封入口（轻度风控常在 24 小时内解除）。切勿找网上陌生人扫码或买付费解封（担保会连坐对方账号，付费服务多为骗局），只能找现实中的朋友或酒店/向导协助。若进入 30 天系统冻结期，直接使用支付宝 + TenPayGo + ¥300–¥500 现金即可——仅靠支付宝就能覆盖中国 99% 的旅游消费场景。",
        "まず画面にSMS認証やパスポート提出によるセルフ解除があるか確認してください（軽度な制限は24時間ほどで解除されることがあります）。ネット上の見知らぬ人にQRスキャンを頼むのは避けましょう（相手アカウントにも制限リスクがあり、有料解除業者は詐欺です）。リアルな知人や現地のホテル等に頼めない場合、自動ロックは最大30日続くこともありますが、アリペイ＋TenPayGo＋現金300〜500元があれば中国旅行の支払いの99%は問題なく完結します。",
        "먼저 차단 화면에 SMS 인증이나 여권 업로드 셀프 해제 옵션이 있는지 확인하세요(경미한 제한은 24시간 내 풀리기도 합니다). 온라인 모르는 사람에게 QR 스캔을 부탁하지 마세요(보증인 계정도 정지 위험이 있어 대부분 거절하며, 유료 해제 업체는 사기입니다). 실제 지인이나 현지 호텔의 도움을 받기 어렵고 최대 30일 자동 잠금이 걸렸다면, 알리페이 + TenPayGo + 현금 300~500위안으로 충분히 여행 결제의 99%를 해결할 수 있습니다."
      ),
    },
    {
      q: t2("Do I need a Chinese phone number to use Alipay or WeChat Pay?", "使用支付宝或微信支付需要中国手机号吗？"),
      a: t2(
        "No. You can register with your home phone number and link a foreign Visa or Mastercard. Make sure your number can receive international SMS.",
        "不需要。你可以用本国手机号注册并绑定外国 Visa 或 Mastercard。请确保你的号码能接收国际短信。"
      ),
    },
    {
      q: t2("Is the 3% fee charged only on the amount over ¥200?", "3% 手续费只对超过 ¥200 的部分收取吗？"),
      a: t2(
        "No. If a single payment is over ¥200, the 3% fee is charged on the whole amount. A ¥205 bill costs ¥211.15 before any bank fee.",
        "不是。单笔超过 ¥200 时，按整笔金额收取 3%。一笔 ¥205 的账单在银行收费之前就要付 ¥211.15。"
      ),
    },
    {
      q: t2("Why did Alipay decline my Visa card?", "为什么支付宝拒绝了我的 Visa 卡？"),
      a: t2(
        "Usually a security-risk block by your bank or by Alipay. Notify your bank of travel, enable international SMS for 3D Secure, make a small first purchase like a ¥3 water, and use the appeal page (card photo with middle digits covered + passport).",
        "通常是你的银行或支付宝的安全风控拦截。向银行报备行程，开通国际短信以完成 3D Secure，先做一笔小额消费比如 ¥3 的矿泉水，并使用申诉页面（遮住中间数字的手持卡照片 + 护照）。"
      ),
    },
    {
      q: t2("How can I pay a personal WeChat QR code as a foreigner?", "外国人怎样扫个人微信收款码付款？"),
      a: t2(
        "A foreign card can't pay personal codes. Pay in cash, or ask a hotel front desk or Chinese friend to transfer money to your WeChat Change in exchange for cash; then you can pay any code from that balance.",
        "外卡无法扫个人码。用现金支付，或者把现金交给酒店前台或中国朋友，请他们转钱到你的微信零钱；之后你就能用这笔余额付任何收款码。"
      ),
    },
    {
      q: t2("What is the best way to pay a large bill like a hotel?", "酒店这类大额账单最好怎么付？"),
      a: t2(
        "Book online on Trip.com with your foreign card (no 3% scan fee), or insert your physical card at the hotel POS and choose to be charged in CNY.",
        "在 Trip.com 线上用外卡预订（没有 3% 扫码费），或在酒店 POS 机插实体卡并选择人民币结算。"
      ),
    },
  ],
  related: ["atm-cash-dcc", "internet-esim", "essential-apps", "shopping-tax-refund", "metro-didi-maps"],
};

function t2p(en: string, zh: string) {
  return { type: "p" as const, text: t2(en, zh) };
}

export default guide;
