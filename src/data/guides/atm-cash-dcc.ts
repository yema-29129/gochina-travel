import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "atm-cash-dcc",
  category: "money",
  icon: "pay",
  title: t4(
    "ATMs, Cash & the DCC Trap in China",
    "中国 ATM 取现、现金与 DCC 汇率陷阱",
    "中国ATMキャッシング・現金事情とDCC為替手数料の罠",
    "중국 ATM 현금 인출·현금 준비 및 DCC 환율 함정 완벽 가이드"
  ),
  seoTitle: t4(
    "Best ATMs in China for Foreign Debit Cards (and Avoiding the DCC Conversion Scam)",
    "中国哪些 ATM 能用外国借记卡取现（以及如何避开 DCC 动态货币转换陷阱）",
    "中国で海外カードが使えるATM一覧とDCC（日本円建て決済）回避法",
    "중국 해외 체크카드 ATM 인출 추천 은행 및 DCC 원화 결제 함정 피하기"
  ),
  summary: t4(
    "Which Chinese bank ATMs accept foreign cards, what to do with a 4-digit PIN, why you must always choose CNY to avoid a 5–8% DCC loss, and how much cash to carry.",
    "哪些中国银行 ATM 接受外国卡、4 位 PIN 码怎么输、为什么必须始终选人民币结算以避免 5–8% 的 DCC 损失，以及该带多少现金。",
    "海外カード対応の中国ATM（中国銀行・工商銀行など）、4桁暗証番号の入力方法、5〜8%損するDCCを避けて人民元建て決済を選ぶコツ、携行すべき現金の目安を解説。",
    "해외카드가 되는 중국 은행 ATM, 4자리 비밀번호(PIN) 입력법, 5~8% 손해 보는 DCC를 피해 위안화 현지 통화 결제를 선택하는 법, 비상 현금 준비 금액까지 총정리."
  ),
  updated: "2026-12-01",
  readMin: 6,
  keyPoints: [
    t4(
      "Skip physical currency-exchange bank counters: they are surprisingly hard to find, have long queues, and require passport paperwork. Withdrawing RMB directly from a Bank of China or ICBC ATM is 10× faster and gives a much better rate.",
      "别满街找实体银行人工换汇窗口：不仅极难找、排队久，还要填一堆护照单据。直接去中国银行或工商银行 ATM 插外卡取人民币快 10 倍，汇率也划算得多。",
      "銀行窓口での現金両替は非推奨。対応支店が少なく待ち時間も長いため、中国銀行や工商銀行のATMで海外カードから直接人民元を引き出す方が10倍速くレートもお得です。",
      "시내 은행 환전 창구를 찾아다니지 마세요. 대기 시간이 길고 여권 서류 절차가 번거롭습니다. 중국은행·공상은행 ATM에서 해외카드로 바로 위안화를 인출하는 편이 훨씬 빠르고 환율도 유리합니다."
    ),
    t4(
      "Use ATMs of Bank of China, ICBC, CCB, ABC or China Merchants Bank. Look for Visa/PLUS, Mastercard/Cirrus or UnionPay logos.",
      "使用中国银行、工商银行、建设银行、农业银行或招商银行的 ATM。认准 Visa/PLUS、Mastercard/Cirrus 或 UnionPay 标志。",
      "中国銀行・工商銀行・建設銀行・農業銀行・招商銀行のATMを利用しましょう。Visa/PLUS、Mastercard/Cirrus、銀聯（UnionPay）マークが目印です。",
      "중국은행(BOC), 공상은행(ICBC), 건설은행(CCB), 농업은행(ABC), 초상은행 ATM을 이용하세요. 기기의 Visa/PLUS, Mastercard/Cirrus, 유니온페이 로고를 확인하면 됩니다."
    ),
    t4(
      "Your PIN has 4 digits but Chinese PINs have 6? Don't add zeros — just enter your 4 digits and press Enter.",
      "你的 PIN 码是 4 位而中国密码是 6 位？不要补零——直接输入 4 位然后按确认键。",
      "中国の暗証番号は6桁ですが、日本の4桁PINでも大丈夫。0を足さず、そのまま4桁を入力して「確認（Enter）」を押してください。",
      "중국 비밀번호는 6자리지만 한국 카드의 4자리 PIN 그대로 쓰면 됩니다. 뒤에 0을 붙이지 말고 4자리만 입력한 뒤 확인(Enter) 버튼을 누르세요."
    ),
    t4(
      "Always choose to be charged in CNY / local currency. Choosing your home currency (DCC) costs you 5–8%.",
      "永远选择以人民币/当地货币结算。选择本国货币（DCC）会让你损失 5–8%。",
      "決済通貨は必ず「人民元建て（CNY / 現地通貨）」を選択。自国通貨建て（DCC）を選ぶと5〜8%ほど余計に手数料を取られます。",
      "결제 통화는 무조건 '위안화 현지 통화 결제(CNY)'를 선택하세요. 원화 등 자국 통화 결제(DCC)를 누르면 5~8%의 숨은 환전 수수료를 손해 봅니다."
    ),
    t4(
      "Carry ¥300–500 in cash as a backup for personal QR codes, small stalls and taxis.",
      "随身带 ¥300–500 现金备用，应对个人收款码、小摊和出租车。",
      "個人QRコード決済や屋台、タクシー対策として、300〜500元ほどの現金を予備で持ち歩くと安心です。",
      "개인 QR코드만 쓰는 노점상이나 택시 등 비상 상황을 대비해 300~500위안 정도의 현금을 챙겨 다니세요."
    ),
    t4(
      "Taxis must accept cash by law, so cash always works for a cab.",
      "出租车依法必须收现金，所以打车时现金总能用。",
      "中国のタクシーは法律で現金の受け取りが義務付けられているため、いざという時も現金なら確実に支払えます。",
      "중국 택시는 법적으로 현금 수령이 의무이므로 결제 앱이 안 될 때도 현금으로 언제든 탑승할 수 있습니다."
    ),
  ],
  sections: [
    {
      id: "which-atms",
      heading: t4("Which ATMs accept foreign cards", "哪些 ATM 接受外国卡", "海外カードが使える中国のATM", "해외카드가 되는 중국 은행 ATM"),
      blocks: [
        {
          type: "callout",
          tone: "tip",
          title: t4(
            "Don't waste hours hunting for currency-exchange counters",
            "别浪费半天找实体换汇银行或外币兑换点",
            "街中の両替所や銀行窓口を探し回るのは時間のムダ",
            "시내 환전소나 은행 창구 찾느라 시간 낭비하지 마세요"
          ),
          text: t4(
            "Unlike Thailand or Japan, street money-changers do not exist in China, and walking into a random bank branch to exchange USD/EUR cash often takes 45–60 minutes of waiting and paperwork (and many smaller branches don't handle foreign currency at all). The fastest, cheapest move is to withdraw ¥300–500 straight from a Bank of China or ICBC ATM at the airport or downtown—and ALWAYS decline DCC ('Charge in CNY').",
            "不像泰国或日本，中国街头没有私人换汇亭；随便走进一家银行网点用美元/欧元现钞人工换汇往往要排队填表 45–60 分钟（不少小支行甚至不受理外币兑换）。最省时省钱的做法是落地机场或在市区直接找中国银行/工商银行 ATM 取 ¥300–500 现金——并且务必拒绝 DCC，选择「以人民币结算（Charge in CNY）」。",
            "タイや日本と違い、中国の街中に民間の両替所はありません。銀行の窓口で現金両替をすると45〜60分ほど待たされるうえ、外貨非対応の支店も多いのが実情です。空港や市内の中国銀行・工商銀行ATMで300〜500元を直接引き出すのが最も手軽でお得。その際、必ずDCCを断って「人民元建て（Charge in CNY）」を選んでください。",
            "태국이나 일본과 달리 중국 길거리에는 사설 환전소가 없습니다. 일반 은행 지점에서 현금을 환전하려면 대기 및 서류 작성에 45~60분씩 걸리고, 외화 환전을 아예 취급하지 않는 소규모 지점도 많습니다. 공항이나 시내의 중국은행·공상은행 ATM에서 300~500위안을 바로 인출하는 것이 가장 빠르고 저렴하며, 이때 반드시 DCC를 거절하고 '위안화 현지 통화 결제(Charge in CNY)'를 선택하세요."
          ),
        },
        {
          type: "p",
          text: t4(
            "Not every small bank's ATM accepts foreign cards. Search the map for these big banks:",
            "并不是每家小银行的 ATM 都认外国卡。在地图上直接搜索以下这些大银行：",
            "地方の小さな銀行のATMは海外カード非対応のことがあります。地図アプリで以下の大手銀行を探しましょう。",
            "모든 소규모 은행 ATM이 해외카드를 지원하는 것은 아닙니다. 지도 앱에서 아래 대형 은행을 검색해 이용하세요."
          ),
        },
        {
          type: "table",
          head: [
            t4("Bank", "银行", "銀行名", "은행"),
            t4("Chinese name", "中文名", "中国語表記", "중국어 표기"),
            t4("Note", "说明", "特徴・メモ", "특징"),
          ],
          rows: [
            [
              t4("Bank of China", "中国银行", "中国銀行（BOC）", "중국은행 (BOC)"),
              "中国银行",
              t4("Best foreign-card compatibility in China", "外币兼容性全中国第一", "海外カード対応率No.1、迷ったらここ", "중국 내 해외카드 호환성 최고"),
            ],
            [
              t4("ICBC", "工商银行", "中国工商銀行（ICBC）", "중국공상은행 (ICBC)"),
              "工商银行",
              t4("State-owned, widely available", "国有银行，网点众多", "大手国有銀行、店舗・ATM数が豊富", "대형 국유은행, 지점·ATM 매우 많음"),
            ],
            [
              t4("CCB", "建设银行", "中国建設銀行（CCB）", "중국건설은행 (CCB)"),
              "建设银行",
              t4("State-owned, widely available", "国有银行，网点众多", "大手国有銀行、主要エリアで見つけやすい", "대형 국유은행, 접근성 우수"),
            ],
            [
              t4("ABC", "农业银行", "中国農業銀行（ABC）", "중국농업은행 (ABC)"),
              "农业银行",
              t4("State-owned, widely available", "国有银行，网点众多", "大手国有銀行、地方都市にも多い", "대형 국유은행, 지방 도시에도 많음"),
            ],
            [
              t4("China Merchants Bank", "招商银行", "招商銀行（CMB）", "초상은행 (CMB)"),
              "招商银行",
              t4("Good foreign-card support", "外卡支持良好", "海外カード対応が良好で操作しやすい", "해외카드 지원 양호"),
            ],
          ],
        },
        {
          type: "list",
          items: [
            t4(
              "Check the machine for Visa / PLUS, Mastercard / Cirrus or UnionPay logos — if you see your card's logo, you can insert it.",
              "查看机器外壳上的 Visa / PLUS、Mastercard / Cirrus 或 UnionPay 标志——看到你卡上的标志就可以插卡。",
              "ATM本体にVisa/PLUS、Mastercard/Cirrus、銀聯（UnionPay）のロゴがあるか確認してください。手持ちカードのマークがあれば利用可能です。",
              "ATM 외관에 Visa/PLUS, Mastercard/Cirrus, 유니온페이 로고가 붙어 있는지 확인하세요. 본인 카드와 같은 로고가 있으면 인출 가능합니다."
            ),
            t4(
              "All these machines have an English button for the screen and voice.",
              "这些机器全部配有屏幕和语音的 English 切换按钮。",
              "これら大手銀行のATMはすべて、画面表示・音声案内ともに英語（English）切替に対応しています。",
              "이 대형 은행 ATM들은 모두 화면과 음성 안내를 영어(English)로 전환하는 버튼을 지원합니다."
            ),
          ],
        },
        {
          type: "show",
          zh: "请问附近哪里有中国银行或者工商银行的ATM取款机？",
          pinyin: "Qǐngwèn fùjìn nǎlǐ yǒu Zhōngguó Yínháng huòzhě Gōngshāng Yínháng de ATM qǔkuǎnjī?",
          meaning: t4(
            "Excuse me, where is the nearest Bank of China or ICBC ATM?",
            "请问附近哪里有中国银行或者工商银行的 ATM 取款机？",
            "すみません、この近くに中国銀行か工商銀行のATMはありますか？",
            "실례합니다, 이 근처에 중국은행이나 공상은행 ATM이 어디에 있나요?"
          ),
        },
      ],
    },
    {
      id: "pin",
      heading: t4("4-digit PIN? Just press Enter", "4 位 PIN 码？直接按确认", "4桁の暗証番号（PIN）はそのまま入力してOK", "4자리 비밀번호(PIN)? 그대로 입력 후 확인"),
      blocks: [
        {
          type: "p",
          text: t4(
            "Many Western bank cards have a 4-digit PIN, while Chinese bank cards use 6 digits. At a Chinese bank ATM, type your 4-digit PIN and do NOT add two zeros. Just press the green Enter / 确认 key and it will go through.",
            "欧美很多银行卡的 PIN 码只有 4 位数字，而中国本地银行卡密码是 6 位。在中国银行 ATM 输完你的 4 位 PIN 码后，不要补按两个零。直接按键盘上的绿色 Enter / 确认 键即可通过。",
            "日本や欧米のカードは4桁暗証番号が一般的ですが、中国の銀行カードは6桁です。中国のATMで入力する際は、0を2つ足したりせず、4桁のPINをそのまま押してから緑色の「Enter / 确认」ボタンを押せば正常に認証されます。",
            "한국 및 서구권 카드는 4자리 비밀번호를 쓰지만 중국 현지 카드는 6자리입니다. 중국 ATM에서는 0을 두 개 덧붙이지 말고 본인 카드의 4자리 PIN만 입력한 뒤 초록색 확인(Enter / 确认) 버튼을 누르면 정상 승인됩니다."
          ),
        },
      ],
    },
    {
      id: "dcc",
      heading: t4("The DCC trap: always charge in CNY", "DCC 陷阱：永远选人民币结算", "DCCの罠に注意：必ず「人民元建て決済」を選ぶ", "DCC 환율 함정: 무조건 '위안화 현지 통화 결제' 선택"),
      blocks: [
        {
          type: "p",
          text: t4(
            "At some ATMs and at card terminals (POS) in tourist-facing malls, the screen may suddenly ask: “Would you like to be charged in your home currency (USD/EUR/GBP) with a guaranteed exchange rate, OR be charged in local currency (CNY/RMB)?” This is Dynamic Currency Conversion (DCC).",
            "在部分 ATM 或涉外商场的刷卡机（POS）上，屏幕可能会突然问：“您希望以本国货币（USD/EUR/GBP）按保证汇率结算，还是以当地货币（CNY/RMB）结算？”这就是动态货币转换（DCC）。",
            "一部のATMや観光客向けモールのカード端末（POS）では、「確定レートで自国通貨建て（JPY/USDなど）で決済しますか？それとも現地通貨（CNY/RMB）にしますか？」と尋ねられることがあります。これがDCC（動的通貨換算）です。",
            "일부 ATM이나 외국인 관광객이 많은 쇼핑몰 카드 단말기(POS)에서는 '확정 환율로 자국 통화(KRW/USD 등)로 결제하시겠습니까, 아니면 현지 통화(CNY/RMB)로 결제하시겠습니까?'라는 화면이 뜹니다. 이것이 바로 DCC(자국 통화 결제)입니다."
          ),
        },
        {
          type: "callout",
          tone: "danger",
          title: t4("Always choose CNY", "永远选人民币", "必ず「CNY（人民元建て）」を選択", "무조건 위안화(CNY) 선택"),
          text: t4(
            "Always tap “Continue WITHOUT Conversion” or “Charge in Local Currency (CNY / RMB)”. If you choose USD or EUR, the operator uses its own bad exchange rate and you lose a hidden 5–8%. Choosing CNY gives you the official Visa/Mastercard rate, close to the central bank rate.",
            "永远点击“Continue WITHOUT Conversion（不转换继续）”或“Charge in Local Currency (CNY / RMB)（以人民币结算）”。如果选了美元或欧元，收单机构会用它自己的差劲汇率，让你隐形损失 5–8%。选人民币结算才能拿到 Visa/Mastercard 接近央行中间价的官方汇率。",
            "必ず「Continue WITHOUT Conversion（換算せずに続行）」または「Charge in Local Currency (CNY / RMB)」を選んでください。自国通貨建てを選ぶと端末業者独自の割高レートが適用され、5〜8%も損します。人民元建て決済ならVisa/Mastercardの基準レートで決済されます。",
            "반드시 'Continue WITHOUT Conversion(환전 없이 계속)' 또는 'Charge in Local Currency (CNY / RMB)'를 누르세요. 원화나 달러를 선택하면 가맹점/단말기 측의 불리한 자체 환율이 적용되어 5~8%의 숨은 손실이 발생합니다. 위안화 현지 통화 결제를 선택해야 Visa/Mastercard 기준 환율이 적용됩니다."
          ),
        },
        {
          type: "p",
          text: t4(
            "Example: one tourist withdrew cash, tapped “Yes” to being charged in US dollars, and lost 7% to the DCC exchange rate for nothing.",
            "例子：一位游客在 ATM 取现时，顺手点了“Yes”按美元结算，结果白白被 DCC 汇率吃掉了 7%。",
            "実例：ATMキャッシング時にうっかり自国通貨建ての「Yes」を押してしまい、DCCレートで7%も余分に取られてしまった旅行者も少なくありません。",
            "실제 사례: 한 여행자가 ATM 인출 중 무심코 자국 통화 결제에 'Yes'를 눌렀다가 DCC 환율로 7%를 고스란히 손해 본 경우도 흔합니다."
          ),
        },
        { type: "tool", tool: "payment-fee-calculator" },
      ],
    },
    {
      id: "cash-backup",
      heading: t4("How much cash to carry", "该带多少现金", "現金はいくら持ち歩くべき？", "현금은 얼마나 챙겨야 할까?"),
      blocks: [
        {
          type: "list",
          items: [
            t4(
              "Keep ¥300–500 in small notes in an envelope as a backup.",
              "在信封里放 ¥300–500 零钱作为备用。",
              "予備として300〜500元ほどを少額紙幣（10元・20元・50元札など）で封筒や財布に入れておきましょう。",
              "비상용으로 300~500위안 정도를 소액권 위주로 봉투나 지갑에 챙겨 두세요."
            ),
            t4(
              "Cash saves you when a seller only has a personal QR code (foreign cards can't pay those), at small stalls, bamboo rafts and markets.",
              "当卖家只有个人收款码（外卡无法支付）时，或者在小摊、竹筏、市场，现金都能救场。",
              "海外カードでは払えない個人QRコードのみの露店、屋台、観光地のいかだ乗り場や市場などで現金が役立ちます。",
              "해외카드로 결제가 안 되는 개인 QR코드 전용 노점, 재래시장, 소규모 관광지 등에서 현금이 큰 도움이 됩니다."
            ),
            t4(
              "Taxis must accept cash, so you can always pay a cab with cash.",
              "出租车必须收现金，所以你总能用现金付车费。",
              "タクシーは現金払い義務があるため、スマホのバッテリー切れや通信トラブル時も安心です。",
              "택시는 현금 결제가 의무이므로 앱 오류나 배터리 방전 시에도 현금으로 문제없이 결제할 수 있습니다."
            ),
            t4(
              "Tip: give cash to your hotel front desk and ask them to transfer it to your Alipay/WeChat balance — then you can pay personal QR codes too.",
              "小技巧：把现金交给酒店前台，请他们转到你的支付宝/微信余额——这样你也能付个人收款码了。",
              "裏ワザ：ホテルのフロントに現金を渡し、自分のアリペイ残高やウィーチャットペイ残高に送金してもらえば、個人QRコードの支払いにも使えるようになります。",
              "꿀팁: 호텔 프런트에 현금을 주고 본인 알리페이·위챗페이 잔액으로 송금해 달라고 부탁해 두면, 그 잔액으로 개인 QR코드 결제도 가능해집니다."
            ),
          ],
        },
        { type: "affiliate", id: "wise" },
      ],
    },
  ],
  faq: [
    {
      q: t4("Which ATM in China is best for foreign cards?", "中国哪家 ATM 最适合外国卡？", "中国で海外カードに一番おすすめのATMはどこですか？", "중국에서 해외카드 인출에 가장 좋은 ATM은 어디인가요?"),
      a: t4(
        "Bank of China has the best foreign-card compatibility. ICBC, CCB, ABC and China Merchants Bank also work if the machine shows Visa/PLUS, Mastercard/Cirrus or UnionPay.",
        "中国银行的外卡兼容性最好。只要机器上有 Visa/PLUS、Mastercard/Cirrus 或 UnionPay 标志，工商银行、建设银行、农业银行和招商银行也能用。",
        "中国銀行（Bank of China）が海外カードとの相性が最も良好です。Visa/PLUS、Mastercard/Cirrus、銀聯（UnionPay）マークがあれば、工商銀行・建設銀行・農業銀行・招商銀行のATMも問題なく使えます。",
        "중국은행(Bank of China)이 해외카드 호환성이 가장 뛰어납니다. 기기에 Visa/PLUS, Mastercard/Cirrus 또는 유니온페이 로고가 있다면 공상은행, 건설은행, 농업은행, 초상은행 ATM도 모두 이용할 수 있습니다."
      ),
    },
    {
      q: t4("My PIN has 4 digits. Will it work in China?", "我的 PIN 码是 4 位，在中国能用吗？", "日本の4桁の暗証番号（PIN）でも中国のATMで使えますか？", "카드 비밀번호가 4자리인데 중국 ATM에서 쓸 수 있나요?"),
      a: t4(
        "Yes. Enter your 4 digits and press Enter / 确认. Don't add zeros.",
        "能。输入 4 位数字后按 Enter / 确认 即可。不要补零。",
        "はい、そのまま使えます。0を足さず4桁だけ入力して「Enter / 确认」キーを押してください。",
        "네, 가능합니다. 0을 덧붙이지 말고 4자리 그대로 입력한 뒤 확인(Enter / 确认) 버튼을 누르세요."
      ),
    },
    {
      q: t4("Should I be charged in my home currency or CNY?", "应该以本国货币还是人民币结算？", "決済通貨は自国通貨建てと人民元建てのどちらを選ぶべき？", "자국 통화 결제와 위안화 현지 통화 결제 중 무엇을 선택해야 하나요?"),
      a: t4(
        "Always CNY. Home-currency conversion (DCC) adds a hidden 5–8% markup.",
        "永远选人民币。本国货币转换（DCC）会加收隐形的 5–8% 差价。",
        "必ず人民元建て（CNY）を選んでください。自国通貨建て（DCC）は5〜8%ほど割高な隠れ手数料が上乗せされます。",
        "무조건 위안화(CNY) 현지 통화 결제를 선택하세요. 자국 통화 결제(DCC)는 5~8%의 숨은 환전 수수료가 추가됩니다."
      ),
    },
    {
      q: t4(
        "Do Chinese ATMs support cardless / Apple Pay / contactless cash withdrawal for foreign cards?",
        "中国 ATM 支持外卡无卡取现（Cardless / Apple Pay / 手机闪付）吗？",
        "中国のATMで海外カードのスマホタッチ決済（Apple Pay）やカードレス出金はできますか？",
        "중국 ATM에서 해외카드 애플페이·비접촉·무카드 인출이 되나요?"
      ),
      a: t4(
        "No. Cardless, QR-code, and NFC/Apple Pay ATM cash withdrawals in China only work with local Chinese UnionPay bank cards. Foreign travelers MUST carry a physical Visa/Mastercard debit card (chip + PIN) to insert into Bank of China, ICBC, or CCB ATMs.",
        "不支持。中国 ATM 的扫码无卡取现和 NFC/Apple Pay 闪付取现仅限中国本地银联借记卡使用。外国游客必须随身携带实体 Visa/Mastercard 借记卡（带芯片和 PIN 码），插入中国银行（Bank of China）或工商银行（ICBC）等 ATM 取现。",
        "いいえ、非対応です。中国ATMのQRコード出金やNFC/Apple Payでのカードレス出金は中国国内の銀聯カード専用です。旅行者は必ずICチップ・暗証番号付きの物理Visa/Mastercardデビットカードまたはクレジットカードを持参し、中国銀行や工商銀行のATMに挿入して引き出してください。",
        "아니요, 지원되지 않습니다. 중국 ATM의 QR 무카드 인출 및 NFC/애플페이 인출은 중국 현지 유니온페이 카드 전용입니다. 외국인 여행자는 반드시 IC 칩과 비밀번호가 있는 실물 Visa/Mastercard 체크카드(트래블월렛·트래블로그 등)를 챙겨 중국은행·공상은행·건설은행 ATM에 삽입해 인출해야 합니다."
      ),
    },
    {
      q: t4("Do I still need cash in China?", "在中国还需要现金吗？", "キャッシュレスの中国でも現金はまだ必要ですか？", "중국 여행에서 현금이 아직도 필요한가요?"),
      a: t4(
        "Yes, a little: ¥300–500 for personal QR codes, small stalls and taxis, which must accept cash.",
        "需要一点：¥300–500，用于个人收款码、小摊和出租车（出租车必须收现金）。",
        "はい、少額は必要です。個人QRコードのみの屋台や露店、現金対応義務のあるタクシー用に300〜500元ほど持っておくと安心です。",
        "네, 소액은 필요합니다. 개인 QR코드만 쓰는 소규모 노점상이나 비상시 택시 이용(현금 수령 의무)을 위해 300~500위안 정도 준비하세요."
      ),
    },
  ],
  related: ["alipay-wechat-pay", "shopping-tax-refund", "essential-apps", "safety-health"],
};

export default guide;
