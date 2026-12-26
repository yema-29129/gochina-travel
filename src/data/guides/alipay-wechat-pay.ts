import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "alipay-wechat-pay",
  category: "money",
  icon: "pay",
  title: t4(
    "Alipay & WeChat Pay for Foreigners (2026): Setup, ¥200 Fee & Fixes",
    "外国人使用支付宝和微信支付（2026）：外卡绑定、200 元手续费与拒付解决",
    "中国アリペイ・WeChatPay完全ガイド（2026）：クレカ登録・200元3%手数料・決済エラー対処",
    "중국 알리페이 & 위챗페이 완벽 가이드 (2026): 해외카드 등록, 200위안 수수료, 결제 오류 해결"
  ),
  seoTitle: t4(
    "How to Pay in China (2026): Alipay, WeChat Pay, Apple Pay & ¥200 3% Fee",
    "2026 外国人在中国怎么付款：支付宝、微信支付绑外卡、Apple Pay 拍卡与 200 元 3% 手续费",
    "中国での支払い方法（2026）：アリペイ・WeChatPay・Apple Pay＆200元超3%手数料ガイド",
    "중국 결제 방법 총정리 (2026): 알리페이·위챗페이·애플페이 해외카드 & 200위안 3% 수수료"
  ),
  summary: t4(
    "How to pay in China with foreign cards (2026): set up Alipay, WeChat Pay & Apple Pay tap-to-ride, avoid the ¥200 3% fee, and fix declined payments.",
    "2026 外国人使用支付宝与微信支付绑外卡全攻略：Visa/Mastercard 绑卡、你好中国（Nihao China）与 Alipay TourCard 对比、200 元拆单省 3% 技巧、群收款及封号/拒付急救方案。",
    "日本人旅行者向け中国アリペイ・WeChatPay登録手順。Visa/Mastercard/JCB紐付け、Nihao China・TourCard比較、200元以下無料・200元超3%手数料の仕組み、決済失敗時の対処法を解説。",
    "한국인 중국 여행 알리페이 및 위챗페이 해외카드 등록 완벽 정리: Visa/Mastercard 연동, 니하오차이나와 TourCard 비교, 200위안 분할결제 팁, 결제 오류 30초 해결법."
  ),
  updated: "2026-12-26",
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
      heading: t4(
        "How to set up Alipay and WeChat Pay with a foreign card",
        "如何用外国银行卡开通支付宝和微信支付",
        "アリペイ・ウィーチャットペイの初期設定とクレジットカード紐付け手順",
        "알리페이·위챗페이 해외카드 등록 및 초기 설정 방법"
      ),
      blocks: [
        {
          type: "callout",
          tone: "warn",
          title: t4(
            "Payment failed at checkout? 30-second rescue order",
            "现场结账付不了？30 秒应急排错顺序",
            "レジで決済エラーが出たら？30秒リカバリー手順",
            "현장 결제 실패 시 30초 응급 대처 순서"
          ),
          text: t4(
            "1) Check if it's a personal QR code (street stalls/older taxis)—foreign cards cannot pay personal codes; ask for a merchant code or pay cash. 2) Switch to the other app (Alipay ↔ WeChat Pay) or let the cashier scan YOUR payment QR code instead. 3) Keep your home SIM switched on (Data Roaming OFF) so bank 3D Secure SMS codes arrive. 4) Check your app transaction history before tapping Pay again to avoid duplicate charges.",
            "1）确认是否扫到了个人收款码（街边摊/老式出租车）——外卡不能付个人码，请换商户码或付现金。2）立刻切换另一款 App（支付宝 ↔ 微信），或改为打开“付款码”让收银员扫你。3）确保本国手机卡保持开机（关数据漫游）以接收银行 3D Secure 验证短信。4）重试前先看账单记录，避免重复扣款。",
            "1）個人QRコード（屋台や一部タクシー）でないか確認——海外カードでは払えないため、店舗QRを出してもらうか現金で支払います。2）もう片方のアプリ（アリペイ⇔ウィーチャットペイ）に即切替するか、自分の「支払いQRコード」を店員にスキャンしてもらいます。3）銀行の3DセキュアSMSを受信できるよう日本のSIMはオン（データローミングOFF）にしておきましょう。4）二重決済を防ぐため、再試行前に必ず取引履歴を確認してください。",
            "1) 개인 QR코드(노점·구형 택시 등)인지 확인하세요 — 해외카드로는 결제가 불가하니 가맹점 QR을 요청하거나 현금으로 결제합니다. 2) 다른 앱(알리페이 ↔ 위챗페이)으로 즉시 전환하거나, 내 '결제 바코드/QR'을 점원에게 스캔하게 하세요. 3) 은행 3D Secure 문자를 받을 수 있게 한국 유심은 켜두세요(데이터 로밍 OFF). 4) 중복 결제를 막기 위해 다시 누르기 전 반드시 결제 내역을 확인하세요."
          ),
        },
        t4p(
          "Almost every shop, taxi, metro gate, street stall and restaurant in China accepts Alipay and WeChat Pay. Both apps let foreigners link a Visa, Mastercard, JCB, Diners Club or Discover card. Do the setup at home with good internet, because you may need to receive SMS codes from your bank.",
          "在中国，几乎所有商店、出租车、地铁闸机、街边摊和餐厅都接受支付宝和微信支付。两个 App 都允许外国人绑定 Visa、Mastercard、JCB、Diners Club 或 Discover 卡。请在家里网络良好时完成设置，因为你可能需要接收银行发来的短信验证码。",
          "中国ではレストラン、コンビニ、地下鉄、タクシー、屋台までほぼすべての場所でアリペイとウィーチャットペイが使えます。どちらも海外のVisa・Mastercard・JCB・Diners Club・Discoverカードの紐付けに対応。銀行のSMS認証が必要になるため、出発前に安定したネット環境で設定を済ませておきましょう。",
          "중국에서는 식당, 편의점, 지하철, 택시, 노점상까지 거의 모든 곳에서 알리페이와 위챗페이를 사용합니다. 두 앱 모두 해외 Visa, Mastercard, JCB, Diners Club, Discover 카드 등록을 지원합니다. 카드사 SMS 인증이 필요하므로 출국 전 인터넷이 안정적인 곳에서 미리 설정해 두세요."
        ),
        {
          type: "steps",
          items: [
            t4(
              "Download Alipay (international version) and WeChat from the App Store or Google Play before you leave home.",
              "出发前从 App Store 或 Google Play 下载支付宝（国际版）和微信。",
              "出発前にApp StoreまたはGoogle Playから「Alipay（アリペイ）」と「WeChat（ウィーチャット）」をインストールします。",
              "출국 전 앱스토어나 구글 플레이에서 알리페이(Alipay)와 위챗(WeChat)을 다운로드합니다."
            ),
            t4(
              "Register with your own phone number (your home number works — no +86 number needed).",
              "用你自己的手机号注册（本国号码即可——不需要 +86 号码）。",
              "日本の携帯番号（+81）でそのまま新規登録します（中国の+86番号は不要です）。",
              "한국 휴대폰 번호(+82)로 그대로 가입합니다(+86 중국 번호는 필요 없습니다)."
            ),
            t4(
              "Alipay: tap “Add a bank card” on the home screen. WeChat: go to Me → Pay and Services → Wallet → Cards → Add a card.",
              "支付宝：在首页点击“添加银行卡”。微信：进入 我 → 服务 → 钱包 → 银行卡 → 添加银行卡。",
              "アリペイ：ホーム画面から「Add a bank card（カード追加）」をタップ。WeChat：「自分 → サービス → ウォレット → 銀行カード → カードを追加」へ進みます。",
              "알리페이: 홈 화면에서 'Add a bank card(카드 추가)' 선택. 위챗: '나 → 서비스 → 지갑 → 은행 카드 → 카드 추가'로 이동합니다."
            ),
            t4(
              "Enter your card number, expiry date, CVV and billing details. Complete the 3D Secure code sent by your bank.",
              "输入卡号、有效期、CVV 和账单信息。完成银行发送的 3D Secure 验证码校验。",
              "カード番号・有効期限・セキュリティコード（CVV）・請求先情報を入力し、カード会社から届く3Dセキュア認証を完了します。",
              "카드 번호, 유효기간, CVC(CVV) 및 청구지 정보를 입력하고 카드사에서 오는 3D Secure 인증을 완료합니다."
            ),
            t4(
              "Complete identity verification: upload a photo of your passport information page and enter your name exactly as on the passport.",
              "完成身份认证：上传护照信息页照片，并按护照上的拼写填写姓名。",
              "本人確認（実名認証）を行います：パスポートの顔写真ページを撮影してアップロードし、パスポート記載と完全一致するローマ字氏名を入力します。",
              "실명 인증(여권 인증)을 진행합니다: 여권 사진 면을 촬영해 업로드하고, 여권 영문 성명과 한 글자도 틀리지 않게 입력합니다."
            ),
            t4(
              "Wait for approval (usually minutes, sometimes up to a day). Once verified, you can also receive balance transfers from friends.",
              "等待审核（通常几分钟，有时最长一天）。认证通过后，你还可以接收朋友转入的余额。",
              "審査完了を待ちます（通常は数分、長くて1日程度）。認証が完了すると、友人からの残高送金も受け取れるようになります。",
              "승인을 기다립니다(보통 몇 분, 길면 하루 소요). 인증이 끝나면 지인에게 위안화 잔액을 송금받을 수도 있습니다."
            ),
            t4(
              "Tell your bank you are travelling to China and make sure your bank's phone number can receive international SMS.",
              "告诉你的银行你要去中国旅行，并确保银行预留手机号可以接收国际短信。",
              "不正利用ロックを防ぐためカード会社へ中国渡航を事前連絡し、登録電話番号で海外SMSが受信できるか確認しておきましょう。",
              "해외 부정 사용 차단을 막기 위해 카드사에 중국 여행 일정을 알리고, 등록된 휴대폰 번호로 해외 문자(SMS) 수신이 가능한지 확인하세요."
            ),
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: t4(
            "Pre-Flight 3-Minute Anti-Lock Checklist (2026 Field-Tested)",
            "出发前 3 分钟防锁卡自检清单（2026 实测）",
            "出発前3分・アリペイ＆カード凍結防止チェックリスト（2026実測）",
            "출국 전 3분 알리페이 해외카드 결제 오류·잠금 방지 체크리스트 (2026)"
          ),
          text: t4(
            "1) Link TWO cards (1 Visa + 1 Mastercard) in BOTH Alipay and WeChat Pay as backup. 2) Complete passport + facial identity verification BEFORE flying to prevent sudden 30-minute Alipay identity verification freezes mid-trip. 3) Buy a ¥3–¥5 water bottle from an airport vending machine on arrival to test your first scan. 4) Carry pocket tissues and basic stomach medicine in your daypack.",
            "1）提前在支付宝和微信各绑定 2 张卡（1 张 Visa + 1 张 Mastercard 双卡备份），防单卡风控拦截；2）出发前完成护照 + 人脸实名认证，避免落地后中途突然触发 30 分钟付款冻结；3）落地机场先在自动售货机买一瓶水完成首次实测；4）随身备少量纸巾和常备肠胃药。",
            "1）アリペイ・WeChatPayの両方にVisaとMastercardの2枚を事前登録してロック対策。2）出発前にパスポート＋顔認証の本人確認を完了させ、現地での突然の30分間決済凍結を防止。3）到着直後に空港の自販機で水を買い初回テスト。4）ポケットティッシュと常備の胃腸薬も携行を。",
            "1) 알리페이·위챗페이 모두에 Visa 1장 + Mastercard 1장(2장 백업)을 미리 등록하세요. 2) 현지에서 갑자기 30분 결제 정지가 걸리지 않도록 출국 전 여권 + 얼굴 실명 인증을 끝내세요. 3) 공항 도착 후 자판기에서 생수 한 병을 사며 첫 결제를 테스트하세요. 4) 휴대용 티슈와 상비 배탈약도 챙기면 든든합니다."
          ),
        },
        {
          type: "callout",
          tone: "warn",
          title: t4(
            "Both QR Scan Modes (Be Scanned vs. Scan Counter QR) & Turn OFF VPN When Paying",
            "必须分清两种扫码方式（被扫 vs 主动扫）+ 付款时务必关闭 VPN",
            "2つのQR決済方式（提示 vs 読み取り）＆決済時は必ずVPNをOFFに！",
            "2가지 QR 결제 방식 (제시 vs 스캔) & 결제 시 반드시 VPN 끄기"
          ),
          text: t4(
            "Mode 1 — Merchant Scans You (被扫): Open your Pay QR code for the cashier's scanner gun (7-Eleven, FamilyMart, malls, supermarkets & chain restaurants) — nearly 100% foreign-card success. Mode 2 — You Scan a Printed QR (主动扫): Tap Scan on a counter standee and type the amount; official business QRs accept foreign cards, but street stalls using personal QRs block foreign cards (keep ¥300–¥500 cash as backup). CRITICAL: Always turn OFF your VPN before scanning to pay — active VPNs frequently trigger 'payment environment not secure' blocks!",
            "场景 1（被扫）：打开支付宝/微信「付款码」给店员扫码枪扫，适用于 7-Eleven/全家/罗森、大型商超与大部分正规餐饮，外卡成功率接近 100%。场景 2（主动扫）：柜台没有扫码枪、只立着二维码牌子时，点「扫一扫」输金额付款——正规商户码支持外卡，但路边摊/菜场的个人收款码会拦截外卡（建议随身备 ¥300–¥500 现金兜底）。重要提醒：付款时务必先关掉 VPN，开着 VPN 极易触发「支付环境不安全」风控拦截！",
            "方式1（被掃・提示型）：自分の支払いQR（Pay）をレジのスキャナーで読み取ってもらう方式（コンビニ・スーパー・大手飲食店など、日本のカード成功率ほぼ100%）。方式2（主動掃・読み取り型）：レジのQR立札をScanして金額入力する方式（正規店舗QRはOKだが屋台等の個人QRは外貨カード不可のため現金300〜500元を予備携帯）。※超重要：決済時は必ずVPNをOFFに！VPN接続中だとセキュリティブロックが発生しやすくなります。",
            "방식 1 (피소·제시형): 내 결제 QR(Pay)을 직원 스캐너에 보여주는 방식(편의점·대형마트·프랜차이즈 식당 등, 해외카드 승인율 거의 100%). 방식 2 (주동소·스캔형): 카운터 QR 표지판을 Scan해 금액을 직접 입력하는 방식(사업자 QR은 가능하나 노점 개인 송금 QR은 해외카드 차단 → 현금 300~500위안 비상 지참). ※필수: 결제 전 반드시 VPN을 끄세요! VPN을 켜 두면 보안 차단이 자주 발생합니다."
          ),
        },
        {
          type: "callout",
          tone: "tip",
          title: t4("Set up both apps", "两个 App 都要开通", "2つのアプリを両方登録しておこう", "두 앱 모두 미리 등록해 두세요"),
          text: t4(
            "Some small merchants only show one of the two QR codes. Having both Alipay and WeChat Pay ready means you are never stuck.",
            "有些小商户只提供其中一种收款码。支付宝和微信支付都准备好，你就不会被卡住。",
            "個人店や屋台ではどちらか一方のQRコードしか置いていないこともあります。アリペイとウィーチャットペイの両方を用意しておけば安心です。",
            "일부 소규모 매장이나 식당은 둘 중 하나의 QR코드만 지원하는 경우가 있습니다. 알리페이와 위챗페이를 모두 준비해 두면 현장에서 당황할 일이 없습니다."
          ),
        },
        {
          type: "table",
          head: [
            t4("Comparison (KR / Global)", "对比项（含韩国游客常用方案）", "比較項目（韓国KakaoPay等との違い）", "카카오페이(KakaoPay) vs 알리페이(Alipay) 중국 결제 비교"),
            t4("KakaoPay (Alipay+ QR)", "KakaoPay 直接扫码（Alipay+）", "KakaoPay（Alipay+連携）", "카카오페이 (Alipay+ 현장 QR)"),
            t4("Alipay + Zero-FX Card (Travel Wallet / Wise)", "支付宝直绑零货转外卡（推荐主力）", "Alipay＋低手数料カード（主力推奨）", "알리페이 + 트래블월렛/트래블로그 (메인 추천)"),
          ],
          rows: [
            [
              t4("Merchant coverage", "适用商户范围", "使える店舗の範囲", "결제 가능 가맹점 범위"),
              t4("Alipay+ partner chains, malls & major shops (~60–70%; fails at many small eateries/taxis)", "支持 Alipay+ 标识的连锁店与商场（部分小店、个人码、出租车不支持）", "Alipay+対応チェーン・モール中心（小規模店やタクシーは非対応あり）", "Alipay+ 로고가 있는 대형 매장·체인점 중심 (소규모 로컬 식당·택시·미니프로그램 제한)"),
              t4("99% of Chinese merchants, metro QR, DiDi taxis & table QR ordering", "覆盖 99% 中国商户、地铁码、滴滴打车与餐厅桌码点单", "中国の99%の店舗・地下鉄QR・DiDi配車・テーブル注文に対応", "중국 가맹점 99% 커버 + 지하철 QR·디디 택시·식당 테이블 주문까지 완벽 지원"),
            ],
            [
              t4("Fees & FX rate", "汇率与单笔限制", "為替レート・上限", "수수료 및 환율·한도"),
              t4("Convenient KRW wallet deduction, but FX spread applies & daily/per-tx caps exist", "直接扣韩元省事，但含平台汇率加点且有单笔/日限额", "ウォン直結で手軽だが為替スプレッド・利用上限あり", "원화 바로 차감으로 간편하나 환전 수수료(스프레드) 및 1회·일일 한도 존재"),
              t4("0% platform fee ≤ ¥200 (3% > ¥200) + 0% FX with Travel Wallet / Travelog / Wise", "单笔 ≤ ¥200 免 3% 平台费，配零货转卡享最优汇率", "200元以下手数料0%＋低為替手数料カードで最安", "건당 200위안 이하 수수료 0% + 트래블월렛·트래블로그 연동 시 환율 최강"),
            ],
            [
              t4("Backup strategy", "防失败备用方案", "失敗時のバックアップ", "결제 실패 대비 추천 전략"),
              t4("Best as a quick backup when your main card hits a bank alert", "适合作为主卡临时风控时的快捷备用支付通道", "メインカード一時ロック時のサブ決済として有効", "알리페이 카드 오류 시 1초 만에 꺼내 쓰는 '비상 백업 수단'으로 최고"),
              t4("Primary daily payment + WeChat Pay + ¥300–¥500 cash for personal QR stalls", "日常主力支付 + 微信支付 + ¥300–¥500 现金兜底", "メイン決済＋WeChatPay＋現金300〜500元で完璧", "일상 메인 결제(알리페이) + 위챗페이 + 노점용 비상 현금 300~500위안 조합"),
            ],
          ],
        },
        { type: "tool", tool: "payment-fee-calculator" },
      ],
    },
    {
      id: "nfc-tap-and-errors",
      heading: t4(
        "Alipay NFC 'Tap!' (碰一下) & 5-Second Payment Error Troubleshooting",
        "支付宝「碰一下（NFC）」外卡实测与常见支付报错 5 秒排查表",
        "Alipay NFCタッチ決済（碰一下）の使い方＆QR決済エラー5秒対処法",
        "알리페이 NFC '터치 결제(碰一下)' 사용법 & 결제 오류 5초 해결표"
      ),
      blocks: [
        {
          type: "callout",
          tone: "tip",
          title: t4(
            "What is the Blue Ring on Chinese Counters? Alipay NFC 'Tap!' (碰一下)",
            "收银台那个蓝色小圆环是什么？支付宝「碰一下（NFC）」外卡也能用吗？",
            "レジ横の青い丸い端末は何？Alipay「碰一下（NFCタッチ決済）」の仕組み",
            "계산대 옆 파란색 원형 단말기는? 알리페이 NFC '터치 결제(碰一下)' 안내"
          ),
          text: t4(
            "Across China's convenience stores, cafes, and malls, cashiers now have a small blue Alipay NFC ring ('碰一下'). Unlock your phone (with NFC turned on) and tap the top of your phone to the blue ring — Alipay pops open automatically to confirm payment without hunting for the QR code! If your overseas phone or linked foreign card does not trigger NFC Tap smoothly, simply fall back to showing your standard Alipay Pay QR code.",
            "现在中国各地便利店、咖啡店和商场收银台都摆了一个蓝色圆形小设备（支付宝「碰一下」）。只要手机解锁且开启 NFC，把手机顶部轻碰蓝色圆环，支付宝会自动弹出付款确认页，连打开 App 找付款码都省了！如果个别海外机型或外卡偶发碰一下无反应，直接切回常规出示「付款码」即可 100% 顺利买单。",
            "中国のコンビニ・カフェ・モールのレジにある青い丸い端末がAlipayのNFC決済「碰一下」です。スマホのロックを解除（NFCオン）して端末にかざすだけでAlipayの支払い画面が自動起動します。海外端末や一部外貨カードで反応しない場合は、通常のQRコード提示（Pay）に切り替えれば問題なく決済できます。",
            "중국 편의점·카페·쇼핑몰 계산대에 놓인 파란색 원형 단말기가 알리페이 NFC 결제(碰一下)입니다. 스마트폰 잠금을 풀고(NFC 켜짐) 단말기에 살짝 대면 QR을 찾을 필요 없이 결제창이 바로 뜹니다. 해외 기기·카드로 인식이 안 될 때는 일반 결제 QR(Pay)을 보여주면 100% 정상 결제됩니다."
          ),
        },
        {
          type: "table",
          head: [
            t4("Error / Symptom", "常见报错与症状", "よくあるエラー・症状", "자주 발생하는 결제 오류"),
            t4("Root Cause", "真实原因", "原因", "원인"),
            t4("5-Second Fix", "5 秒解决方法", "5秒でできる対処法", "5초 해결 방법"),
          ],
          rows: [
            [
              t4("'Payment environment not secure' / Transaction blocked", "提示「支付环境不安全」或交易被拦截", "「決済環境が不安全」／取引ブロック", "'결제 환경 불안전' 또는 거래 차단"),
              t4("VPN is active or suspicious proxy IP", "手机开着 VPN 或使用了异常代理 IP", "VPNをONにしたまま決済している", "VPN이 켜져 있거나 프록시 IP 감지"),
              t4("Turn OFF VPN completely (use roaming eSIM) and retry", "立刻彻底关闭 VPN（用漫游 eSIM 直连）后重试", "VPNを完全にOFFにして再試行（ローミングeSIM推奨）", "VPN을 완전히 끄고 로밍 eSIM 데이터로 재시도"),
            ],
            [
              t4("'Foreign card not supported at this merchant'", "提示「当前商户不支持外卡支付」", "「この店舗では海外カード非対応」", "'해외 카드 결제를 지원하지 않는 가맹점'"),
              t4("Small vendor is using a personal transfer QR code", "路边摊/小店摆的是个人收款码而非商户码", "屋台・個人店が「個人用送金QR」を使用している", "노점·소규모 매장이 개인 송금용 QR을 사용 중"),
              t4("Pay with ¥300–¥500 backup cash or ask if they have a business QR", "用随身 ¥300–¥500 备用现金支付，或询问有无商户码", "予備の現金（300〜500元）で支払う", "비상용 현금(300~500위안)으로 결제"),
            ],
            [
              t4("Sudden 30-minute account freeze / ID check", "付款中途突然提示身份核验冻结 30 分钟", "突然の本人確認要求・30分間ロック", "갑작스러운 본인 인증 요구 / 30분 결제 정지"),
              t4("Passport + facial verification wasn't completed before flying", "出发前未完成护照 + 人脸实名认证", "出発前にパスポート＋顔認証を完了していない", "출국 전 여권 + 얼굴 실명 인증 미완료"),
              t4("Switch to your backup app (WeChat Pay) while completing passport photo check", "先切用备用 App（微信支付）买单，同时补传护照认证", "サブアプリ（WeChatPay）で決済しつつ本人確認を完了", "백업 앱(위챗페이)으로 먼저 결제하고 여권 인증 완료"),
            ],
            [
              t4("Card declined by your home bank (3DS / fraud)", "银行卡扣款失败 / 触发发卡行风控", "カード会社側の不正検知・3DSエラー", "카드사 해외 부정 사용 차단 / 3DS 실패"),
              t4("Home bank flagged China spend or couldn't deliver 2FA SMS", "发卡行误判异地盗刷或主号没收到验证短信", "カード会社のセキュリティロックまたはSMS未着", "카드사 보안 차단 또는 해외 문자(SMS) 미수신"),
              t4("Switch to your 2nd linked card (Mastercard ↔ Visa) and keep home SIM SMS ON", "秒切绑定的第 2 张卡（Visa ↔ Mastercard），并保持主号可收短信", "登録済みの2枚目カードへ切替＋主回線SMS受信ON確認", "미리 등록한 2번째 카드로 즉시 전환 + 한국 유심 SMS 수신 확인"),
            ],
          ],
        },
      ],
    },
    {
      id: "nihao-china-tourcard",
      heading: t4(
        "Nihao China (你好中国) & Alipay TourCard: Do You Still Need Prepaid Cards?",
        "你好中国（Nihao China）与 Alipay TourCard 对比：外国人还需要办预付卡吗？",
        "Nihao China（你好中国）とAlipay TourCard比較：プリペイドカードはまだ必要？",
        "니하오차이나(Nihao China) vs 알리페이 TourCard: 선불카드가 아직 필요할까?"
      ),
      blocks: [
        t4p(
          "Many travelers search for 'Nihao China' or 'Alipay TourCard' (Bank of Shanghai's prepaid mini-program inside Alipay) when preparing for China. In 2026, direct foreign Visa/Mastercard binding inside Alipay and WeChat Pay is free under ¥200 and far simpler—so prepaid TourCard is only needed in specific edge cases.",
          "很多游客在行前都会搜索「你好中国（Nihao China）」或支付宝里的「TourCard（上海银行预付卡小程序）」。在 2026 年，支付宝和微信直接绑定境外 Visa/Mastercard 在 200 元以下已免手续费且体验更好，预付卡只适合特定人群。",
          "中国旅行の準備で「Nihao China（你好中国）」やアリペイ内の上海銀行プリペイド「TourCard」を調べる方も多いですが、2026年現在はアリペイ・ウィーチャットペイへの直接クレジットカード紐付けが200元以下無料かつ最も手軽です。プリペイド型は特殊なケースの予備として考えましょう。",
          "중국 여행을 준비하며 '니하오차이나(Nihao China)'나 알리페이 내 상하이은행 선불카드 'TourCard'를 찾아보는 분들이 많습니다. 하지만 2026년 현재 알리페이·위챗페이에 해외 Visa/Mastercard를 직접 등록하면 200위안 이하 무료에 훨씬 간편하므로 선불카드는 예외적인 경우에만 필요합니다."
        ),
        {
          type: "table",
          head: [
            t4("Option", "方案", "決済方法", "방식"),
            t4("Fees & Top-up", "手续费与充值", "手数料・チャージ", "수수료 및 충전"),
            t4("When to Choose It", "适用场景", "おすすめのケース", "추천 상황"),
          ],
          rows: [
            [
              t4(
                "Direct Card in Alipay / WeChat (Best for 95% of travelers)",
                "支付宝 / 微信直接绑外卡（95% 游客首选）",
                "アリペイ・WeChatPayへクレカ直接紐付け（旅行者の95%に最適）",
                "알리페이·위챗페이 해외카드 직접 등록 (여행자 95% 추천)"
              ),
              t4(
                "0% fee ≤ ¥200; 3% fee > ¥200. No top-up or leftover balance.",
                "单笔 ≤ ¥200 免手续费；> ¥200 收 3%。无需预充值、不留余额。",
                "200元以下0%、200元超3%。事前チャージ不要・残高余りなし。",
                "200위안 이하 0%, 200위안 초과 3%. 사전 충전 불필요·잔액 남지 않음."
              ),
              t4(
                "Everyday scanning at restaurants, metros, Didi, shops and hotels.",
                "日常餐厅、地铁、滴滴、商店和酒店消费。",
                "飲食店・地下鉄・DiDi・コンビニ・ホテルなど普段の支払い全般。",
                "식당, 지하철, 디디, 쇼핑몰, 호텔 등 일상 결제 전반."
              ),
            ],
            [
              t4(
                "Nihao China (你好中国 by China UnionPay)",
                "你好中国（中国银联官方 App）",
                "Nihao China（你好中国・中国銀聯公式アプリ）",
                "니하오차이나 (Nihao China · 중국 유니온페이 공식 앱)"
              ),
              t4(
                "Bind Visa/Mastercard/UnionPay or load prepaid Tour Balance.",
                "支持绑国际卡或充值旅行通余额（Tour Balance）。",
                "国際カード紐付け、またはプリペイド残高（Tour Balance）チャージに対応。",
                "해외 Visa/Mastercard/유니온페이 등록 또는 선불 잔액(Tour Balance) 충전."
              ),
              t4(
                "Great all-in-one backup if WeChat blocks sign-up: 1 scanner covers UnionPay/Alipay/WeChat merchant codes + 43-city metro QR + voice translator.",
                "不想折腾微信注册时的绝佳备用：一码通扫银联/支付宝/微信商家码 + 43 城地铁码 + 实时语音翻译。",
                "WeChat登録で詰まった時の強力な予備アプリ。銀聯・アリペイ・WeChat店舗QRを1つでスキャンでき、43都市の地下鉄QRや音声翻訳も内蔵。",
                "위챗 가입이 막혔을 때 최고의 대체 앱: 유니온페이·알리페이·위챗 가맹점 QR 통합 스캔 + 43개 도시 지하철 QR + 실시간 음성 번역."
              ),
            ],
            [
              t4(
                "Alipay TourCard (Bank of Shanghai prepaid)",
                "Alipay TourCard（上海银行预付卡）",
                "Alipay TourCard（上海銀行プリペイド）",
                "알리페이 TourCard (상하이은행 선불카드)"
              ),
              t4(
                "~5% top-up fee; 90–180 day validity; unused RMB refunded after expiry.",
                "充值约收 5% 手续费；有效期 90–180 天，到期后余额退回原卡。",
                "チャージ手数料約5%。有効期限90〜180日、期限後に残高は返金。",
                "충전 수수료 약 5%. 유효기간 90~180일, 만료 후 미사용 잔액 환불."
              ),
              t4(
                "Only useful if your home bank refuses to authorize direct Alipay charges or you need a local prepaid RMB card number for a domestic app.",
                "仅适合本国银行死活拦截支付宝扣款，或某个国内 App 必须输本地预付卡号时兜底。",
                "手持ちの日本のカード会社がどうしてもアリペイ直接決済を承認しない場合や、中国国内アプリで現地カード番号が必要な場合のみ。",
                "보유한 카드사가 알리페이 직접 결제를 계속 차단하거나, 중국 현지 앱에서 현지 선불카드 번호가 꼭 필요할 때만 활용."
              ),
            ],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: t4(
            "How to test your linked card safely on arrival",
            "落地第一件事：如何安全实测你的绑卡",
            "中国到着後に紐付けたカードを安全にテストする方法",
            "중국 공항 도착 후 등록한 카드 안전하게 테스트하는 법"
          ),
          text: t4(
            "You cannot test foreign-card Alipay/WeChat at shops back home. Right after clearing customs at a Chinese airport, test your setup on a ¥3–5 bottle of water at an airport vending machine or convenience store, or on your first Didi ride. Always keep BOTH Alipay + WeChat Pay + ¥300–500 cash ready—occasionally one app or bank suddenly demands an email/SMS OTP mid-trip, and having the second app saves you at the register.",
            "出发前在海外本地商店无法试刷。落地过海关后，第一时间在机场便利店或自动售货机买一瓶 ¥3–5 的水，或付第一笔滴滴车费实测！务必同时备好「支付宝 + 微信支付 + ¥300–500 现金」——旅途中某家银行偶发要求邮箱/短信 OTP 验证卡壳时，秒切另一款 App 就能救急。",
            "海外カード紐付けのアリペイ・WeChatPayは日本国内の店舗ではテスト決済できません。中国の空港で入国審査を終えたら、まず自販機やコンビニで3〜5元のペットボトルを買うか、最初のDiDi支払いで動作確認しましょう。旅の途中で急にOTP認証を求められても焦らないよう、「アリペイ＋WeChatPay＋現金300〜500元」の3点セットを常に用意しておくのが鉄則です。",
            "해외카드를 등록한 알리페이·위챗페이는 한국 매장에서 사전 테스트가 불가능합니다. 중국 공항 입국 심사 직후 자판기나 편의점에서 3~5위안짜리 생수를 사거나 첫 디디 요금을 결제해 작동 여부를 확인하세요. 여행 중 갑자기 카드사 OTP 인증이 떠서 막힐 수 있으므로 '알리페이 + 위챗페이 + 비상 현금 300~500위안'을 항상 함께 챙기세요."
          ),
        },
      ],
    },
    {
      id: "tenpaygo-nihao",
      heading: t4(
        "Dedicated Foreigner Apps: Tencent TenPayGo & China UnionPay Nihao China",
        "外国人专属官方工具：腾讯 TenPayGo 与中国银联「你好中国」",
        "外国人旅行者専用アプリ：テンセント「TenPayGo」＆銀聯「Nihao China」",
        "외국인 전용 공식 앱: 텐센트 TenPayGo & 중국 유니온페이 '니하오차이나'"
      ),
      blocks: [
        t4p(
          "If you do not want to register a full WeChat account (or get stuck on WeChat friend verification), both Tencent and China UnionPay have launched dedicated English-first apps built specifically for inbound foreign travelers.",
          "如果你不想注册完整版微信（或卡在微信好友辅助验证），腾讯和中国银联都推出了专门面向来华外国游客的独立英文 App。",
          "WeChat本体の新規登録や友人認証が面倒な場合のために、テンセントと中国銀聯がそれぞれ外国人旅行者専用の独立アプリを提供しています。",
          "위챗 계정을 새로 만들기 번거롭거나 친구 보조 인증에서 막혔다면, 텐센트와 중국 유니온페이가 외국인 관광객 전용으로 출시한 독립 앱을 활용할 수 있습니다."
        ),
        {
          type: "table",
          head: [
            t4("App", "应用名称", "アプリ名", "앱 이름"),
            t4("Publisher", "官方出品", "提供元", "운영사"),
            t4("How to Sign Up & Fund", "注册与绑卡方式", "登録・カード紐付け", "가입 및 카드 등록"),
            t4("Best For & Limits", "核心优势与限制", "メリット・制限", "장점 및 제한 사항"),
          ],
          rows: [
            [
              t4("TenPayGo", "TenPayGo（腾讯国际版）", "TenPayGo（テンセント公式）", "TenPayGo (텐센트 글로벌)"),
              t4("Tencent / TenPay Global", "腾讯 / TenPay Global", "Tencent / TenPay Global", "Tencent / TenPay Global"),
              t4(
                "Email address only (no WeChat account, no +86 phone). Supports Visa, Mastercard, Amex, JCB, Discover, Diners & Apple Pay.",
                "仅需电子邮箱即可注册（无需微信、无需 +86 手机号）。支持 Visa、Mastercard、Amex、JCB、Discover、Diners 及 Apple Pay。",
                "メールアドレスのみで登録可能（WeChatアカウント・+86番号不要）。Visa/Mastercard/Amex/JCB/Discover/Diners・Apple Pay対応。",
                "이메일만으로 가입 가능(위챗 계정·+86 번호 불필요). Visa, Mastercard, Amex, JCB, Discover, Diners 및 애플페이 지원."
              ),
              t4(
                "Scans tens of millions of Weixin Pay merchant QR codes + AI menu translator. Limit: B2C merchant payments only (no P2P personal QR or WeChat Mini-Programs).",
                "可扫全国数千万微信商家码，内置 AI 菜单翻译。限制：仅支持向商户付款，不支持个人码转账和微信小程序点餐。",
                "中国全土のWeChat店舗QRコードに対応し、AIメニュー翻訳機能付き。制限：店舗決済専用で、個人QR送金やWeChatミニプログラム注文は不可。",
                "중국 전역 수천만 위챗페이 가맹점 QR 결제 가능 + AI 메뉴 번역 내장. 제한: 가맹점 결제 전용(개인 QR 송금 및 위챗 미니프로그램 주문 불가)."
              ),
            ],
            [
              t4("Nihao China (你好中国)", "Nihao China（你好中国）", "Nihao China（你好中国）", "Nihao China (니하오차이나)"),
              t4("China UnionPay Co., Ltd.", "中国银联官方", "中国銀聯（China UnionPay）", "중국 유니온페이 (China UnionPay)"),
              t4(
                "Email, overseas phone, or Apple ID. Bind international Visa, Mastercard, or UnionPay cards, or top up prepaid Tour Balance.",
                "支持邮箱、境外手机号或 Apple ID 注册。可绑国际 Visa/Mastercard/银联卡，或充值旅行通余额（Tour Balance）。",
                "メール・海外電話番号・Apple IDで登録可能。国際Visa/Mastercard/銀聯カードの紐付け、またはTour Balanceチャージに対応。",
                "이메일·해외 휴대폰 번호·Apple ID로 가입. 해외 Visa/Mastercard/유니온페이 카드 등록 또는 Tour Balance 선불 충전 가능."
              ),
              t4(
                "3-in-1 QR scanner covers UnionPay, Alipay & WeChat merchant networks + unified metro QR for 43 cities + voice translator (EN/JA/KO/AR/RU) & tax refund tracking.",
                "一码通扫银联、支付宝和微信商家网络 + 覆盖 43 城地铁统一交通码 + 多语种实时语音翻译与退税追踪。",
                "銀聯・アリペイ・WeChatの店舗QRを1つでスキャン可能。43都市の共通地下鉄QR、多言語音声翻訳（日本語対応）、免税手続き追跡も搭載。",
                "유니온페이·알리페이·위챗 가맹점 QR 3-in-1 통합 스캔 + 43개 도시 통합 지하철 QR + 한국어 지원 실시간 음성 번역 및 택스리펀 조회."
              ),
            ],
          ],
        },
      ],
    },
    {
      id: "qr-scenarios",
      heading: t4(
        "3 QR Payment Scenarios at the Counter (How to Tell Them Apart)",
        "现场扫码支付的 3 种情况与区分方法",
        "レジでのQR決済3パターンと見分け方",
        "매장 QR 결제 3가지 방식과 한눈에 구분하는 법"
      ),
      blocks: [
        t4p(
          "At checkout in China, you will run into three distinct QR situations. Knowing which button to tap saves awkward moments at the register.",
          "在中国结账时你会遇到三种不同的二维码情况。分清该点哪个按钮，结账才不会手忙脚乱。",
          "中国のレジでは3パターンのQR決済に出会います。どちらのボタンを押すべきか事前に知っておけば、会計時に慌てません。",
          "중국 매장에서 결제할 때는 크게 세 가지 QR 상황이 나옵니다. 어떤 버튼을 눌러야 하는지 미리 알아두면 계산대에서 당황하지 않습니다."
        ),
        {
          type: "table",
          head: [
            t4("Scenario", "场景类型", "パターン", "결제 유형"),
            t4("How to Spot It", "如何一眼区分", "見分け方", "구분 방법"),
            t4("What You Do", "正确操作方法", "操作手順", "올바른 결제 방법"),
          ],
          rows: [
            [
              t4("1. You scan the merchant's QR", "1. 你主动扫商家码（主扫）", "1. お店のQRを自分でスキャン", "1. 내가 매장 QR을 스캔 (주스캔)"),
              t4(
                "A printed QR stand or sticker on the counter/table (blue Alipay, green WeChat, or multi-app stand) with NO scanner gun.",
                "柜台或桌上立着印好的静态二维码牌（蓝/绿/聚合码），没有扫码枪。",
                "レジやテーブルに青（アリペイ）・緑（WeChat）または共通QRスタンドが置かれており、読み取り機がない。",
                "카운터나 테이블에 파란색(알리페이)·초록색(위챗) 또는 통합 QR 스탠드가 세워져 있고 바코드 스캐너가 없음."
              ),
              t4(
                "Tap 'Scan' → scan the stand → type the RMB amount yourself → show staff to confirm → pay.",
                "点「扫一扫（Scan）」→ 扫牌子 → 自己输入人民币金额 → 给店员确认数字 → 付款。",
                "「スキャン（Scan）」をタップ → QRを読み取る → 金額を自分で入力 → 店員に画面を見せて確認 → 決済。",
                "'스캔(Scan)' 터치 → QR 스캔 → 위안화 금액 직접 입력 → 직원에게 금액 확인 → 결제 완료."
              ),
            ],
            [
              t4("2. Cashier scans your code", "2. 商家扫你的付款码（被扫）", "2. 自分のQRを店員にスキャンしてもらう", "2. 직원이 내 결제 코드를 스캔 (피스캔)"),
              t4(
                "Cashier holds a barcode scanner gun or points to a small counter scanner box (7-Eleven, supermarkets, malls, pharmacies).",
                "收银员拿手持扫码枪，或指着柜台上的小白/小黑扫码盒（便利店、超市、商场、药店）。",
                "店員がバーコードリーダーを持っているか、レジの読み取りボックスを指差す（コンビニ・スーパー・モール・薬局など）。",
                "직원이 핸드 스캐너를 들고 있거나 카운터의 작은 스캔 박스를 가리킴(편의점, 마트, 쇼핑몰, 약국 등)."
              ),
              t4(
                "Tap 'Pay/Receive' (Alipay) or 'Money' (WeChat) → show your barcode/QR to the scanner → beep, done (no typing amount).",
                "点「收付款（Pay/Receive）」或微信「付款码（Money）」→ 亮出屏幕对准扫码枪/盒 → 滴一声自动扣款。",
                "アリペイの「Pay/Receive」またはWeChatの「Money」を開き、表示されたコードをかざすだけ（金額入力不要）。",
                "알리페이 'Pay/Receive' 또는 위챗 'Money(결제)'를 눌러 바코드/QR을 스캐너에 대면 삐 소리와 함께 자동 결제(금액 입력 불필요)."
              ),
            ],
            [
              t4("3. Personal QR code (Carry cash!)", "3. 个人收款码（务必备现金！）", "3. 個人QRコード（現金を用意！）", "3. 개인 송금 QR코드 (비상 현금 필수!)"),
              t4(
                "QR has a personal profile photo in the middle or shows an individual's nickname on a vendor/driver's own phone.",
                "二维码中间是个人头像、显示私人昵称，常见于小摊主或包车司机自己手机上的收款码。",
                "QRの中央に個人の顔写真アイコンがあり、屋台店主やドライバー個人のスマホ画面にニックネームが表示される。",
                "QR 중앙에 개인 프로필 사진이 있고 노점상이나 개인 기사 휴대폰 화면에 개인 닉네임이 표시됨."
              ),
              t4(
                "Foreign cards CANNOT pay personal QR codes (blocked by regulation). Pay with ¥300–500 backup RMB cash, or pay from Alipay/WeChat Balance transferred by a friend/hotel.",
                "外卡无法向个人码付款（系统报错不支持国际银行卡）。请直接付随身备好的 ¥300–500 现金，或用酒店/朋友转入的本地余额付款。",
                "規制により海外カードでは決済不可。予備の現金300〜500元で支払うか、ホテルや知人から送金してもらった残高で支払います。",
                "규정상 해외카드로는 개인 QR 결제가 불가합니다. 준비해 둔 비상 현금 300~500위안으로 결제하거나 호텔·지인에게 받은 현지 잔액으로 결제하세요."
              ),
            ],
          ],
        },
      ],
    },
    {
      id: "fees-limits",
      heading: t4(
        "Fees and limits: the ¥200 / 3% rule",
        "手续费与限额：¥200 / 3% 规则",
        "手数料と利用上限：200元超の3%手数料ルール",
        "수수료 및 한도: 200위안 초과 3% 수수료 규칙"
      ),
      blocks: [
        {
          type: "table",
          head: [
            t4("Item", "项目", "項目", "항목"),
            t4("Rule", "规则", "ルール・上限", "규정"),
          ],
          rows: [
            [
              t4("Single payment ≤ ¥200", "单笔 ≤ ¥200", "1回の決済が200元以下", "1회 결제 200위안 이하"),
              t4("0% platform fee", "0% 平台手续费", "プラットフォーム手数料0%（無料）", "플랫폼 수수료 0% (무료)"),
            ],
            [
              t4("Single payment > ¥200", "单笔 > ¥200", "1回の決済が200元超", "1회 결제 200위안 초과"),
              t4(
                "3% on the whole amount (e.g. ¥205 → fee on all ¥205)",
                "按整笔收 3%（例如 ¥205 → 对全部 ¥205 收费）",
                "全額に対して3%（例：205元なら5元分ではなく205元全額に3%課金）",
                "전체 금액에 3% 부과 (예: 205위안 결제 시 205위안 전액에 3%)"
              ),
            ],
            [
              t4("Per-transaction limit", "单笔限额", "1回あたりの利用上限", "1회 결제 한도"),
              t4("About US$5,000", "约 5,000 美元", "約5,000米ドル相当", "약 5,000달러 상당"),
            ],
            [
              t4("Annual limit", "年度限额", "年間利用上限", "연간 결제 한도"),
              t4("About US$50,000", "约 50,000 美元", "約50,000米ドル相当", "약 50,000달러 상당"),
            ],
            [
              t4("Your bank's foreign transaction fee (FTF)", "你的发卡行货币转换费（FTF）", "カード会社の海外事務手数料（FTF）", "본인 카드사 해외 결제 수수료(FTF)"),
              t4(
                "Often 3% on standard US/UK/EU cards; 0% on Wise / Revolut / zero-FX travel cards",
                "美英欧普通银行卡通常 3%；Wise / Revolut / 免货转旅行卡为 0%",
                "日本の一般的なクレカは2.2〜3.8%程度。WiseやRevolutなどの低手数料カードなら大幅に節約可能",
                "일반 해외 카드는 약 1~3% 부과. 트래블월렛·트래블로그·Wise 등 해외 결제 수수료 무료 카드는 0%"
              ),
            ],
          ],
        },
        t4p(
          "The two fees stack. First the app adds its 3%, then your bank adds its fee on the new total.",
          "两笔费用会叠加。先由 App 加收 3%，然后你的银行再在新的总额上收取它的费用。",
          "この2つの手数料は二重にかかります。まずアプリ側が3%を上乗せし、その合計額に対してさらにカード会社の海外事務手数料が加算されます。",
          "두 수수료는 중복 적용됩니다. 먼저 알리페이·위챗페이가 3%를 더한 뒤, 그 합산 금액에 본인 카드사의 해외 결제 수수료가 추가로 붙습니다."
        ),
        {
          type: "callout",
          tone: "warn",
          title: t4("Example: why ¥201 is a trap", "例子：为什么 ¥201 是个坑", "実例：なぜ「201元」の会計は損なのか", "예시: 왜 '201위안' 결제가 손해일까?"),
          text: t4(
            "You pay a ¥201 hotpot bill with a standard US card (3% bank fee). Alipay adds 3%: 201 × 1.03 = ¥207.03. Your bank adds 3% on that: 207.03 × 1.03 = ¥213.24. You lose ¥12.24, or 6.09%. Keep the bill at ¥200 and use a zero-FX card (Wise), and you lose ¥0.",
            "你用一张普通美国银行卡（3% 银行费）支付一笔 ¥201 的火锅账单。支付宝先加收 3%：201 × 1.03 = ¥207.03。你的银行再在此基础上收 3%：207.03 × 1.03 = ¥213.24。你白白损失 ¥12.24，即 6.09%。如果账单控制在 ¥200 并使用免货转卡（Wise），损失为 ¥0。",
            "201元の火鍋代を海外事務手数料3%の通常カードで払うと、まずアリペイが3%加算して207.03元、さらにカード会社が3%加算して合計213.24元になり、実に6.09%（12.24元）も余計に払うことに。1回200元以下に収めてWise等の低為替手数料カードを使えば、手数料のムダを最小限に抑えられます。",
            "201위안 훠궈 식사비를 해외 수수료 3%짜리 일반 카드로 결제하면, 알리페이가 3%를 더해 207.03위안이 되고 카드사가 다시 3%를 붙여 총 213.24위안(6.09% 손실)이 청구됩니다. 결제 금액을 200위안 이하로 맞추고 트래블월렛·Wise 같은 무료 카드를 쓰면 수수료 손실이 0원입니다."
          ),
        },
        { type: "tool", tool: "payment-fee-calculator" },
        { type: "affiliate", id: "wise" },
      ],
    },
    {
      id: "split-bill",
      heading: t4(
        "Split-bill strategy (and when NOT to split)",
        "拆单策略（以及什么时候不要拆）",
        "200元以下の分割決済テクニック（やってはいけないNG例も）",
        "200위안 분할 결제 전략 (그리고 분할하면 안 되는 경우)"
      ),
      blocks: [
        {
          type: "table",
          head: [
            t4("Bill amount", "账单金额", "お会計金額", "결제 금액"),
            t4("What to do", "怎么做", "ベストな支払い方", "추천 결제 방법"),
          ],
          rows: [
            [
              t4("¥200 or less", "¥200 及以下", "200元以下", "200위안 이하"),
              t4(
                "Platform fee is 0%. Just scan and pay. If your bank charges 3% FTF, a zero-FX card like Wise saves you that 3% too.",
                "平台手续费为 0%。直接扫码付款。如果你的银行收 3% 货转费，换用 Wise 等免货转卡还能再省这 3%。",
                "プラットフォーム手数料は0%。そのままQR決済でOK。Wise等の海外事務手数料が安いカードを紐付けておくとさらにお得です。",
                "플랫폼 수수료 0%. 그대로 QR 결제하면 됩니다. 트래블월렛·Wise 등 해외 수수료 무료 카드를 연동하면 카드사 수수료까지 아낄 수 있습니다."
              ),
            ],
            [
              t4("¥200–600 (group meals, souvenirs)", "¥200–600（聚餐、买伴手礼）", "200〜600元（会食・お土産など）", "200~600위안 (식사·기념품)"),
              t4(
                "Politely ask the cashier to split it into 2 or 3 payments of ¥200 or less (number of payments = bill ÷ 200, rounded up). Avoid round ¥200 amounts — e.g. split ¥360 into ¥190 + ¥170. You save 3% of the bill.",
                "礼貌地请收银员拆成 2 或 3 笔 ¥200 及以下的付款（笔数 = 账单 ÷ 200，向上取整）。避免每笔都是整数 ¥200——例如把 ¥360 拆成 ¥190 + ¥170。可省下账单金额的 3%。",
                "店員に2〜3回（各200元以下）に分けて決済できるか丁寧に頼みましょう。ちょうど200元ずつの連続決済は避け、例えば360元なら「190元＋170元」のように分けると3%手数料を節約できます。",
                "직원에게 200위안 이하로 2~3회 나누어 결제할 수 있는지 정중히 부탁해 보세요. 딱 200위안 단위 반복은 피하고 예컨대 360위안은 190위안 + 170위안으로 나누면 3% 수수료를 절약할 수 있습니다."
              ),
            ],
            [
              t4("Over ¥600 (hotels, long train trips, electronics)", "超过 ¥600（酒店、长途高铁、电子产品）", "600元超（ホテル・長距離高速鉄道・家電）", "600위안 초과 (호텔·장거리 고속철·전자제품)"),
              t4(
                "Do not split. Book hotels and trains online on Trip.com with your foreign card (no 3% scan fee), or insert your physical Visa/Mastercard at the POS in malls and hotels and choose to pay in CNY.",
                "不要拆单。酒店和火车票直接在 Trip.com 线上用外卡支付（没有 3% 扫码费），或者在商场、酒店的 POS 机插实体 Visa/Mastercard 卡，并选择人民币结算。",
                "分割決済はNG。ホテルや高速鉄道はTrip.com等で事前にクレカ決済（3%手数料なし）するか、ホテルや百貨店のPOS端末で物理Visa/Mastercardを挿して「人民元建て決済（CNY）」を選びましょう。",
                "분할 결제하지 마세요. 호텔과 기차표는 Trip.com 등에서 해외카드로 온라인 결제(3% 수수료 없음)하거나, 백화점·호텔 POS 단말기에 실물 카드를 꽂아 '위안화 현지 통화 결제(CNY)'를 선택하세요."
              ),
            ],
          ],
        },
        {
          type: "callout",
          tone: "danger",
          title: t4("Anti-fraud warning", "防风控警告", "不正利用ロック（カード停止）に注意", "부정 사용 차단(카드 정지) 주의"),
          text: t4(
            "Never split a bill into 4 or more back-to-back payments at the counter. Many payments close to ¥200 at the same merchant in a short time very often (about 90% of the time) trigger Alipay's and your bank's fraud protection, and your card gets locked. For big amounts use Trip.com online, or pay by card at the POS and always choose CNY (refuse DCC).",
            "千万不要站在收银台连续拆成 4 笔或更多小额付款。短时间内在同一商户连续多笔接近 ¥200 的交易，极大概率（约 90%）会触发支付宝和你银行的盗刷风控，导致锁卡。大额请在 Trip.com 线上支付，或在 POS 机刷卡并始终选择人民币结算（拒绝 DCC）。",
            "レジで4回以上連続して分割決済するのは絶対NGです。短時間に同じ店舗で200元前後の決済を繰り返すと高確率（約90%）でアリペイやカード会社の不正検知が作動し、カードがロックされます。高額決済はTrip.comオンライン決済か、POS端末での物理カード（人民元建て決済・DCC拒否）を使いましょう。",
            "계산대에서 4회 이상 연속으로 분할 결제하는 것은 절대 금물입니다. 짧은 시간에 같은 가맹점에서 200위안 안팎의 결제를 여러 번 반복하면 매우 높은 확률(약 90%)로 알리페이나 카드사 부정 사용 방지가 작동해 카드가 정지됩니다. 고액은 Trip.com 온라인 결제나 POS 실물 카드(위안화 현지 통화 결제, DCC 거절)를 이용하세요."
          ),
        },
        {
          type: "show",
          zh: "您好！我用的是外国银行卡，单笔超过200元会多收3%手续费。麻烦您帮我把这笔账分成两笔付款，每笔不超过200元，可以吗？谢谢！",
          pinyin: "Nín hǎo! Qǐng bāng wǒ fēn chéng liǎng bǐ fùkuǎn, měi bǐ bù chāoguò liǎngbǎi yuán, xièxie!",
          meaning: t4(
            "Hello! I use a foreign bank card, and payments over ¥200 get an extra 3% fee. Could you please split this bill into two payments of no more than ¥200 each? Thank you!",
            "您好！我用的是外国银行卡，单笔超过 200 元会多收 3% 手续费。麻烦您帮我把这笔账分成两笔付款，每笔不超过 200 元，可以吗？谢谢！",
            "すみません、海外のカードを使っており1回200元を超えると3%の手数料がかかってしまいます。各200元以下になるよう2回に分けてお会計してもらえますか？ありがとうございます！",
            "안녕하세요! 해외 카드를 쓰고 있어서 1회 200위안이 넘으면 3% 수수료가 붙습니다. 각각 200위안 이하로 두 번 나누어 결제해 주실 수 있을까요? 감사합니다!"
          ),
        },
      ],
    },
    {
      id: "bug-security-decline",
      heading: t4(
        "Bug 1: Silent Payment Failures & Sudden Account Freezes (3 Real Causes & Rescue)",
        "Bug 1：静默拒付、安全风险拦截与突发封号急救（3 大真实原因）",
        "トラブル1：理由不明の決済エラー・突然のアカウント凍結（3大原因と解除法）",
        "트러블 1: 원인 불명 결제 실패 & 갑작스러운 계정 정지 (3가지 원인과 해결법)"
      ),
      blocks: [
        { type: "ad" },
        t4p(
          "Travelers frequently report payments failing silently or an Alipay/WeChat account suddenly freezing mid-trip. In almost every case, it comes down to one of three real causes:",
          "很多游客吐槽结账时突然静默失败，甚至旅途中支付宝/微信账号突然被冻结。绝大多数情况都源于以下三个真实原因：",
          "旅行中に突然決済が弾かれたり、アリペイやWeChatアカウントが凍結されたりするケースは、ほぼ以下の3つの原因に集約されます。",
          "여행 중 갑자기 결제가 거절되거나 알리페이·위챗 계정이 정지되는 사례는 거의 대부분 아래 세 가지 원인 때문입니다."
        ),
        {
          type: "list",
          items: [
            t4(
              "Cause 1 — Your issuing bank blocked overseas online transactions: many US/EU/UK banks silently decline 'e-commerce' charges originating in China (Alipay/WeChat process as online card-not-present charges). Call or chat with your bank to whitelist China travel AND online/app transactions.",
              "原因 1 — 发卡行静默拦截境外线上交易：欧美不少银行会把来自中国的支付宝/微信扣款识别为高危境外网购（Card-Not-Present）并直接静默拒付。请联系银行同时报备中国行程与境外线上 App 扣款白名单。",
              "原因1 — カード会社が海外オンライン決済を自動ブロック：アリペイ・WeChatPayはカード会社側で「中国発のネット決済」として処理されるため不正利用と誤認されがちです。出発前にカード会社へ中国渡航とアプリ決済の許可を伝えておきましょう。",
              "원인 1 — 카드사의 해외 온라인 결제 자동 차단: 알리페이·위챗페이 결제는 카드사 시스템에 중국발 온라인 결제(Card-Not-Present)로 잡혀 자동 거절되기 쉽습니다. 카드사 앱이나 고객센터에서 해외 온라인 결제 차단을 해제하고 중국 여행 일정을 등록하세요."
            ),
            t4(
              "Cause 2 — Cardholder name does NOT match your passport character-for-character: missing a middle name, swapped surname/given name order, or accents/hyphens can trigger instant verification failure or silent declines. Re-enter your card name to match your passport MRZ line exactly.",
              "原因 2 — 银行卡姓名与护照未逐字一致：漏填中间名、姓与名顺序颠倒或带连字符差异，都会导致实名核验异常或静默失败。请严格按护照机读区拼写重新核对。",
              "原因2 — カード名義とパスポート表記の不一致：姓名の順が逆だったり、ミドルネームやハイフン表記がずれていると認証エラーや決済拒否が起きます。パスポート下部の機械読取領域（MRZ）のスペルと完全一致するよう再登録してください。",
              "원인 2 — 카드 명의와 여권 영문명 불일치: 성과 이름 순서가 바뀌거나 띄어쓰기·하이픈이 다르면 인증 오류나 결제 거절이 발생합니다. 여권 하단 MRZ(기계판독영역) 영문 철자와 정확히 일치하도록 다시 입력하세요."
            ),
            t4(
              "Cause 3 — Anti-fraud account freeze on a brand-new account: making a big first payment (e.g. ¥800+) or 4+ rapid back-to-back payments triggers automated freeze. Rescue: open the in-app appeal page and submit a clear selfie holding your passport + a photo of your credit card (covering the middle digits). Unlocks typically complete in 10–30 minutes.",
              "原因 3 — 新账号触发反欺诈冻结：刚落地就大额首刷（如 ¥800+）或短时间连刷 4 笔以上，极易触发风控冻结。解封方法：立刻点 App 内申诉入口，上传「手持护照自拍照 + 遮住中间卡号的银行卡照」，通常 10–30 分钟解封。",
              "原因3 — 新規アカウントの不正検知ロック：登録直後に高額決済（800元以上など）や4回以上の連続決済をすると自動凍結されることがあります。解除法：アプリ内の異議申し立て画面から「パスポートを持った自撮り写真＋中央桁を隠したカード写真」を提出すると、通常10〜30分ほどで解除されます。",
              "원인 3 — 신규 계정 부정 사용 방지 잠금: 가입 직후 첫 결제부터 고액(800위안 이상)을 쓰거나 짧은 시간에 4회 이상 연속 결제하면 자동 정지될 수 있습니다. 해결법: 앱 내 이의제기(Appeal) 메뉴에서 '여권을 들고 찍은 셀카 + 가운데 번호를 가린 카드 사진'을 제출하면 보통 10~30분 내로 풀립니다."
            ),
          ],
        },
        {
          type: "steps",
          items: [
            t4(
              "Before you leave, tell your bank in its app that you are travelling to China, and enable international SMS (or authenticator app / email OTP) so you can pass 3D Secure.",
              "出发前在银行 App 里报备中国行程，并开启国际短信（或验证器 App/邮箱 OTP）以便通过 3D Secure。",
              "出発前にカード会社アプリで中国渡航を連絡し、3Dセキュア用の海外SMS・認証アプリ・メールOTPを受け取れる状態にしておきます。",
              "출국 전 카드사 앱에서 중국 여행 일정을 알리고, 3D Secure 통과를 위해 해외 SMS 또는 앱·이메일 OTP를 활성화하세요."
            ),
            t4(
              "After landing, warm up your account with a tiny ¥3–5 purchase (airport vending machine water or first Didi ride) before attempting a big restaurant or hotel bill.",
              "落地后先做一笔 ¥3–5 的小额消费（机场自动售货机买水或第一单滴滴）“养一下号”，再去付大额餐饮或酒店账单。",
              "到着後はいきなり高額決済をせず、空港で3〜5元の水を買う・最初のDiDiに乗るなど少額決済でアカウントを慣らしましょう。",
              "공항 도착 후 바로 고액을 결제하지 말고, 자판기 생수(3~5위안)나 첫 디디 택시 등 소액 결제로 계정을 먼저 활성화하세요."
            ),
            t4(
              "If an appeal is pending, switch immediately to your backup app (Alipay ↔ WeChat Pay) or backup cash so you never stall at checkout.",
              "申诉审核期间，直接切换另一款支付 App（支付宝 ↔ 微信）或现金兜底，绝不耽误行程。",
              "解除審査の待ち時間は、もう一方の決済アプリ（アリペイ⇔WeChatPay）か予備の現金にすぐ切り替えればレジで立ち往生しません。",
              "잠금 해제 심사를 기다리는 동안에는 다른 결제 앱(알리페이 ↔ 위챗페이)이나 비상 현금으로 바로 전환해 일정에 차질이 없도록 하세요."
            ),
          ],
        },
      ],
    },
    {
      id: "wechat-blocked-qr",
      heading: t4(
        "WeChat Account Blocked & the Friend QR Verification Nightmare",
        "微信新号突然被封与“好友扫码辅助验证”噩梦",
        "WeChat新規アカウントの凍結＆「友人QRコード認証」の落とし穴",
        "위챗 신규 계정 차단 & '친구 QR코드 보조 인증' 악몽 대처법"
      ),
      blocks: [
        t4p(
          "One of the most stressful surprises for first-time visitors is registering a brand-new WeChat account from abroad and getting hit with an immediate 'Account Restricted / Unusual Activity' lock—sometimes right after linking a credit card or scanning a few QR codes.",
          "首次来华游客最崩溃的经历之一，就是在海外刚注册全新微信账号，结果一绑外卡、加几个联系人或连续扫码就被提示「账号存在异常/限制登录」。",
          "中国初訪問の旅行者が最も焦るのが、日本でWeChatを新規作成した直後に「アカウントに異常なアクティビティが検出されました（ログイン制限）」と凍結されてしまうトラブルです。",
          "중국 첫 여행자가 가장 당황하는 상황 중 하나가 출국 전 위챗 계정을 새로 만들자마자 해외카드를 등록하거나 몇 번 스캔했을 뿐인데 갑자기 '계정 제한/비정상 활동'으로 차단되는 것입니다."
        ),
        {
          type: "list",
          items: [
            t4(
              "Why brand-new foreign accounts get restricted: WeChat's automated anti-spam system flags overseas phone numbers that immediately add multiple contacts, join groups, scan QR codes rapidly, or link a foreign card within minutes of sign-up.",
              "为什么海外新号容易被风控：刚用境外手机号注册就立刻密集加好友、进群、快速连续扫码或马上绑卡，极易触发微信自动反垃圾/风控拦截。",
              "海外新規アカウントが制限されやすい理由：海外番号で登録した直後に立て続けに友だち追加・グループ参加・連続QRスキャン・即カード紐付けを行うと、WeChatの自動スパム検知に引っかかりやすくなります。",
              "해외 신규 계정이 잘 막히는 이유: 해외 번호로 가입하자마자 단시간에 여러 친구를 추가하거나 단톡방 참여, 연속 QR 스캔, 즉각적인 해외카드 등록을 하면 위챗 자동 스팸 차단 시스템에 걸리기 쉽습니다."
            ),
            t4(
              "The Friend QR Scan Catch-22: to unlock a restricted new account, WeChat often demands that an existing verified WeChat user (account active 6+ months, no recent violations) scan your verification QR code. Strangers on Reddit or travel forums almost always refuse—because vouching for an unknown account puts THEIR own WeChat account at risk of restriction or ban.",
              "好友扫码辅助验证的死循环：解封常要求一名注册满 6 个月且无违规的老用户扫你的验证二维码担保。网上的陌生人几乎都会拒绝——因为帮陌生账号担保一旦再次触发风控，担保人自己的微信也会被连坐限权甚至封号。",
              "友人QRスキャン認証のジレンマ：解除には「登録6カ月以上・違反歴なし」の既存WeChatユーザーに自分の認証QRを読み取ってもらう必要があります。見知らぬ人にネットで頼んでも、保証人自身のアカウントまで凍結リスクを負うためほぼ断られます。",
              "친구 QR 스캔 인증의 딜레마: 차단을 풀려면 '가입 6개월 이상·위반 기록 없음' 조건을 충족하는 기존 위챗 사용자가 내 인증 QR을 스캔해 보증해 줘야 합니다. 온라인 커뮤니티의 모르는 사람에게 부탁해도 보증인 본인 계정이 연좌제로 정지될 위험이 있어 대부분 거절합니다."
            ),
            t4(
              "Self-unfreeze steps & 24-hour vs. 30-day lock reality: first, check the restriction screen for a self-service SMS verification or passport ID upload option (often available for mild risk flags and clears within 24 hours). Avoid repeatedly retrying logins or uninstalling/reinstalling. If the system issues a strict new-account security lock without self-unfreeze, automated holds can last 30 days (or remain permanent without a friend scan)—and WeChat customer support rarely overrides it for tourists.",
              "自助解封步骤与 24 小时 vs 30 天锁定期真相：先看弹窗是否有「短信自助解封」或「上传护照核验」入口（轻度风控通常 24 小时内恢复），切勿反复卸载重装或高频尝试登录。若触发严格新号保护且无自助入口，系统自动冻结可能长达 30 天甚至必须老友扫码，客服极少为游客人工破例。",
              "セルフ解除と24時間 vs 30日ロックの現実：まず制限画面にSMS認証やパスポート提出によるセルフ解除があるか確認しましょう（軽度なら24時間以内に復旧）。アプリの削除・再インストールやログイン連打は逆効果です。セルフ解除が出ない厳格ロックの場合、自動解除まで最大30日かかる（または友人認証が必須になる）ことがあり、サポートへの問い合わせでも観光客向けの手動解除はほぼ期待できません。",
              "셀프 해제 절차 및 24시간 vs 30일 잠금 현실: 먼저 차단 화면에 SMS 인증이나 여권 업로드 셀프 해제 옵션이 있는지 확인하세요(경미한 제한은 24시간 내 해제). 앱을 지웠다 깔거나 로그인을 반복 시도하면 더 악화됩니다. 셀프 해제 없이 엄격한 신규 계정 잠금이 걸리면 최대 30일간 자동 정지되거나 친구 스캔이 필수이며, 고객센터에서도 관광객 예외 해제는 거의 해주지 않습니다."
            ),
          ],
        },
        {
          type: "callout",
          tone: "warn",
          title: t4(
            "Essential redundancy: Alipay + WeChat + TenPayGo + ¥300–¥500 cash BEFORE flying",
            "出发前必备四重兜底：支付宝 + 微信 + TenPayGo + ¥300–¥500 现金",
            "出発前の4重バックアップ：アリペイ＋WeChat＋TenPayGo＋現金300〜500元",
            "출국 전 필수 4중 대비: 알리페이 + 위챗 + TenPayGo + 현금 300~500위안"
          ),
          text: t4(
            "Register WeChat 1–2 weeks before your trip, add your passport verification gently, and do NOT spam contacts or QR scans. Most importantly, NEVER rely on WeChat alone: set up Alipay (much more tourist-friendly for new foreign accounts), keep Tencent's TenPayGo / backup wallet ready, and carry ¥300–¥500 in RMB cash so a WeChat lock can never ruin your trip.",
            "务必提前 1–2 周注册微信并循序渐进完成护照认证，别一口气加人或狂扫码。最关键的是绝不单押微信：同时开通支付宝（对海外新号宽容得多）、备好腾讯 TenPayGo 等备用通道，并随身携带 ¥300–¥500 人民币现金，就算微信临时受限也完全不耽误出行。",
            "WeChatは出発1〜2週間前に登録し、焦らず段階的にパスポート認証を済ませましょう。何よりWeChat1本に頼らないことが重要。外国人新規アカウントに寛容なアリペイをメインにし、テンセント公式のTenPayGoと現金300〜500元を備えておけば、万が一WeChatが使えなくなっても旅行に支障は出ません。",
            "위챗은 출국 1~2주 전에 미리 가입해 천천히 여권 인증을 진행하고 단시간에 친구 추가나 스캔을 몰아서 하지 마세요. 무엇보다 위챗 하나에만 의존하지 마세요. 외국인 신규 계정에 훨씬 관대한 알리페이를 메인으로 두고, 텐센트 TenPayGo와 비상 현금 300~500위안을 챙기면 위챗이 막혀도 여행에 전혀 문제가 없습니다."
          ),
        },
      ],
    },
    {
      id: "bug-personal-qr",
      heading: t4(
        "Bug 2: You can't pay personal QR codes, transfer money or send red packets",
        "Bug 2：无法扫个人收款码、转账或发红包",
        "トラブル2：個人QRコード決済・送金・紅包（お年玉）は不可",
        "트러블 2: 개인 QR코드 결제·개인 송금·홍바오(세뱃돈) 불가"
      ),
      blocks: [
        t4p(
          "Because of anti-money-laundering rules, Alipay and WeChat accounts paid with a foreign credit or debit card can only pay registered merchant codes. Person-to-person (P2P) transfers, WeChat red packets and personal static QR codes are not allowed.",
          "出于反洗钱监管规定，用境外信用卡/借记卡付款的支付宝和微信账户，只能向注册商户收款码付款。个人对个人转账（P2P）、微信红包和个人静态收款码都不支持。",
          "マネーロンダリング防止規制により、海外クレジットカード・デビットカード紐付けのアリペイやウィーチャットペイでは、登録済み「店舗用QR」しか支払えません。個人間送金（P2P）、WeChatの紅包（ホンバオ）、個人QRコードへの支払いは非対応です。",
          "자금세탁 방지 규정에 따라 해외 신용·체크카드가 연동된 알리페이·위챗페이 계정은 정식 등록된 '가맹점 QR코드'에만 결제할 수 있습니다. 개인 간 송금(P2P), 위챗 홍바오, 개인 정적 QR코드 결제는 지원되지 않습니다."
        ),
        t4p(
          "Real situations: renting a bamboo raft in Yangshuo (Guilin), buying candied haws in a hutong, or asking your private driver to buy tickets for you. They show a QR code with their own profile photo — a personal code — and when you scan it you get the error “International bank cards are not supported”.",
          "真实场景：在桂林阳朔租竹筏、在胡同买糖葫芦，或请包车司机代买门票。对方亮出的是带他私人头像的个人收款码，你一扫就弹出报错“不支持使用国际银行卡支付”。",
          "よくある場面：桂林・陽朔でのいかだ乗船、胡同（フートン）の屋台での食べ歩き、チャーター車のドライバーへのチケット代精算など。相手のスマホに出た個人顔写真付きQRをスキャンすると「国際銀行カードには対応していません」とエラーが出ます。",
          "실제 상황: 구이린 양숴에서 뗏목을 타거나, 베이징 후퉁 노점에서 탕후루를 살 때, 혹은 개인 투어 기사님께 입장권 대납비를 정산할 때. 상대방의 프로필 사진이 들어간 개인 QR을 스캔하면 '국제 은행 카드는 지원되지 않습니다'라는 오류가 뜹니다."
        ),
        {
          type: "list",
          items: [
            t4(
              "Fix 1: always carry an envelope of ¥300–500 in small cash.",
              "解法 1：随身必须带一个装有 ¥300–500 零钱的信封。",
              "対処法1：常に300〜500元ほどの少額紙幣を予備現金として持ち歩く。",
              "해결법 1: 항상 300~500위안 정도의 소액권 비상 현금을 챙겨 다니세요."
            ),
            t4(
              "Fix 2 (the clever one): politely give ¥500 in cash to a hotel front desk you trust or to a Chinese friend and ask them to transfer ¥500 to your Alipay Balance or WeChat Change. Once your passport is verified, you can receive this money. With local balance you can pay any personal code and even send red packets.",
              "解法 2（更高级的一招）：礼貌地把 ¥500 现金交给正规酒店前台或你的中国朋友，请他们用支付宝/微信直接转 ¥500 到你的支付宝余额或微信零钱。只要完成了护照实名认证，你就能收到这笔钱。有了本地余额，任何个人码都能付，甚至还能发红包。",
              "対処法2（上級ワザ）：信頼できるホテルのフロントや中国の知人に現金500元を渡し、自分のアリペイ残高やWeChat残高に500元を送金してもらう。パスポート認証済みなら受け取り可能で、アプリ残高からなら個人QRも紅包もすべて支払えます。",
              "해결법 2 (꿀팁): 믿을 수 있는 호텔 프런트나 중국 지인에게 현금 500위안을 건네고 본인 알리페이·위챗페이 잔액으로 송금해 달라고 부탁하세요. 여권 인증을 마친 계정이면 수령 가능하며, 이 현지 잔액으로는 개인 QR 결제와 홍바오까지 모두 가능합니다."
            ),
            t4(
              "Fix 3 (paying a Chinese individual via WeChat 'Split the Bill / 群收款'): need to reimburse a Chinese friend, private guide or tour partner? While direct P2P transfers fail with foreign cards, creating a small WeChat group (3+ people) and having the Chinese recipient initiate 'Split the Bill' (群收款) sometimes allows payment if you have WeChat Balance—or better yet, pay them cash or ask them to use a registered merchant QR.",
              "解法 3（向中国个人付款的「微信群收款」巧法）：需要给中国朋友、私导或同行伙伴 AA 结账时，外卡无法直接点对点转账；可以让对方在 3 人以上的微信群里发起「群收款（Split the Bill）」（使用本地零钱余额即可秒付；若无本地余额仍建议给现金或扫商户码）。",
              "対処法3（WeChat「割り勘／群収款」機能の活用）：現地ガイドや中国人の友人と割り勘精算したい場合、3人以上のWeChatグループを作って相手から「群収款（Split the Bill）」を発行してもらえばWeChat残高からスムーズに支払えます（残高がない場合は現金か店舗QRが確実です）。",
              "해결법 3 (위챗 '더치페이 / 群收款' 활용): 중국인 친구나 개인 가이드와 정산해야 할 때 3명 이상 위챗 그룹방에서 상대방이 '群收款(Split the Bill)'을 요청하면 위챗 잔액으로 간편하게 정산할 수 있습니다(현지 잔액이 없다면 현금이나 가맹점 QR 결제가 가장 확실합니다)."
            ),
          ],
        },
        {
          type: "show",
          zh: "您好！外国银行卡绑支付宝无法扫“个人收款码”，但我有人民币现金，或者我把现金给您、请您帮我代付一下可以吗？万分感谢！",
          pinyin: "Nín hǎo! Wǒ yǒu rénmínbì xiànjīn, kěyǐ fù xiànjīn ma? Huòzhě qǐng nín bāng wǒ dàifù yíxià, xièxie!",
          meaning: t4(
            "Hello! Alipay linked to a foreign bank card can't scan personal payment codes, but I have cash in RMB. Or can I give you cash and you pay for me? Thank you so much!",
            "您好！外国银行卡绑支付宝无法扫“个人收款码”，但我有人民币现金，或者我把现金给您、请您帮我代付一下可以吗？万分感谢！",
            "すみません、海外カード紐付けのアリペイでは個人QRコードに支払えないのですが、人民元の現金を持っています。現金払い、または現金をお渡しして代わりに支払っていただくことはできますか？ありがとうございます！",
            "안녕하세요! 해외카드를 등록한 알리페이로는 개인 QR코드 결제가 안 되는데, 위안화 현금이 있습니다. 현금으로 드려도 될까요? 아니면 현금을 드릴 테니 대신 결제해 주실 수 있을까요? 정말 감사합니다!"
          ),
        },
      ],
    },
    {
      id: "bug-teenagers",
      heading: t4(
        "Bug 3: Teenagers under 18",
        "Bug 3：未满 18 岁的青少年",
        "トラブル3：18歳未満の中高生・未成年者の決済",
        "트러블 3: 만 18세 미만 청소년 결제 방법"
      ),
      blocks: [
        t4p(
          "Teenagers aged 14–17 from Europe and North America often use their own teen debit cards, but Alipay and WeChat have strict age limits for passport verification of minors with international cards, and approval often fails.",
          "欧美 14–17 岁的高中生习惯用自己的青少年借记卡，但支付宝和微信对未成年人护照实名认证绑定国际卡有严格的年龄限制，经常审核不通过。",
          "14〜17歳の学生が自分のデビットカード等で登録しようとしても、アリペイ・ウィーチャットペイは未成年者のパスポート実名認証＋海外カード紐付けに厳しい年齢制限があり、審査に通らないことがよくあります。",
          "14~17세 청소년이 본인 명의 체크카드로 등록하려 해도 알리페이와 위챗페이는 미성년자 여권 실명 인증 및 해외카드 등록에 엄격한 연령 제한을 두고 있어 승인이 거절되는 경우가 많습니다."
        ),
        {
          type: "list",
          items: [
            t4(
              "Install Alipay on your child's phone for shared bikes and translation.",
              "在孩子手机上安装支付宝，用于扫共享单车和翻译。",
              "お子様のスマホにもアリペイ自体は入れておくと、翻訳や一部サービスに便利です。",
              "자녀 휴대폰에도 알리페이 앱은 설치해 두면 번역이나 공유 자전거 등 편의 기능을 활용할 수 있습니다."
            ),
            t4(
              "For purchases, a parent can pay, or open a Family Card in Alipay (if your account supports it).",
              "买东西可以由家长支付，或在支付宝开通“亲情卡”（如果账户支持）。",
              "買い物は保護者がまとめて支払うか、アカウントが対応していればアリペイの「ファミリーカード（親情卡）」を発行しましょう。",
              "결제는 보호자가 대신 해 주거나, 계정이 지원한다면 알리페이의 '패밀리 카드(亲情卡)'를 발급해 주세요."
            ),
            t4(
              "Or give the child a physical transport card (a Beijing/Shanghai T-Union card, top up and pay at convenience stores) plus a small cash pouch.",
              "或者给孩子准备一张实体交通卡（北京/上海交通联合卡，可在便利店充值和消费）外加一个零钱袋。",
              "あるいは北京・上海などの物理交通系ICカード（交通連合カード：地下鉄やコンビニで利用可）と少額現金を持たせるのが確実です。",
              "또는 베이징·상하이 실물 교통카드(교통연합 카드: 지하철 및 편의점 결제 가능)와 소액 현금을 챙겨 주는 것이 가장 확실합니다."
            ),
          ],
        },
      ],
    },
    {
      id: "bug-unsupported",
      heading: t4(
        "Bug 4: Where even a foreign-card Alipay doesn't work",
        "Bug 4：哪些场景连外卡版支付宝也刷不了",
        "トラブル4：海外カード版アリペイでも使えない意外な場所",
        "트러블 4: 해외카드 등록 알리페이로도 결제가 안 되는 곳"
      ),
      blocks: [
        {
          type: "list",
          items: [
            t4(
              "Vending machines & unmanned smart fridges: train stations and subway corridors have smart 'grab-and-go' unmanned beverage cabinets that require Sesame Credit (芝麻信用) or WeChat Pay Score (微信支付分) to unlock the door—foreign accounts CANNOT open these credit-score doors! Look for traditional push-button vending machines that take normal QR-code payment (not face-pay or pay-later).",
              "自动售货机与车站无人智能冷柜：高铁站和地铁通道里的「扫码开门、拿完关门自动扣款」智能冷柜需要开通芝麻信用或微信支付分——外国账户无法开通，门根本打不开！请认准传统按键/选商品后直接扫码付款的普通售货机（不要选刷脸或先享后付）。",
              "駅の無人スマート冷蔵自販機：高速鉄道駅や地下鉄構内にある「QRスキャンで扉を開け、商品を取って閉めると自動決済される」スマート冷蔵庫は芝麻信用やWeChatペイ・スコアが必須のため、海外アカウントでは扉が開きません。商品を選んで普通にQR決済する従来型の自販機を利用しましょう。",
              "기차역·지하철 무인 스마트 냉장고 자판기: QR을 찍어 문을 열고 음료를 꺼내면 자동 결제되는 스마트 냉장고는 즈마신용(芝麻信用)이나 위챗페이 점수가 필요해 외국인 계정으로는 문이 열리지 않습니다. 상품을 고른 뒤 일반 QR로 결제하는 전통형 자판기를 이용하세요."
            ),
            t4(
              "Auto-renewals: with an Apple ID outside mainland China, you can't use foreign-card Alipay to auto-renew some Chinese memberships.",
              "自动续费：使用中国区以外的 Apple ID 时，无法用外卡支付宝自动续费部分国内会员。",
              "月額自動更新（サブスク）：中国本土以外のApple IDでは、海外カード紐付けのアリペイで一部中国アプリの自動更新決済ができません。",
              "정기 자동 결제(구독): 중국 본토 외 국가의 Apple ID를 쓰는 경우, 해외카드 알리페이로 일부 중국 앱 멤버십 자동 결제가 불가능합니다."
            ),
            t4(
              "Hospitals: self-service registration machines sometimes only accept Chinese medical insurance cards or UnionPay chip cards. Go to the staffed cashier window and pay with Alipay there.",
              "医院：挂号自助机有时只认国内医保卡或银联芯片卡。去人工收费窗口即可用支付宝付款。",
              "病院の自動受付・精算機：中国の健康保険証や国内銀聯ICカード専用の端末があります。有人窓口（人工收费窗口）に行けばアリペイや現金で支払えます。",
              "병원 무인 접수·수납기: 중국 건강보험증이나 현지 유니온페이 칩 카드만 인식하는 경우가 많습니다. 유인 수납 창구(人工收费窗口)로 가면 알리페이나 현금으로 결제할 수 있습니다."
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
      q: t4(
        "Do I need a Chinese phone number to use Alipay or WeChat Pay?",
        "使用支付宝或微信支付需要中国手机号吗？",
        "アリペイやウィーチャットペイの利用に中国の電話番号は必要ですか？",
        "알리페이나 위챗페이를 쓰려면 중국 전화번호가 필요한가요?"
      ),
      a: t4(
        "No. You can register with your home phone number and link a foreign Visa or Mastercard. Make sure your number can receive international SMS.",
        "不需要。你可以用本国手机号注册并绑定外国 Visa 或 Mastercard。请确保你的号码能接收国际短信。",
        "いいえ、不要です。日本の携帯番号（+81）で登録して海外のVisa/Mastercard/JCBカードを紐付けられます。海外SMSを受信できる設定になっているか確認しておきましょう。",
        "아니요, 필요 없습니다. 한국 휴대폰 번호(+82)로 가입하고 해외 Visa/Mastercard를 등록할 수 있습니다. 해외 SMS 수신이 가능한 상태인지만 확인하세요."
      ),
    },
    {
      q: t4(
        "Is the 3% fee charged only on the amount over ¥200?",
        "3% 手续费只对超过 ¥200 的部分收取吗？",
        "3%の手数料は200元を超えた差額分だけにかかりますか？",
        "3% 수수료는 200위안을 초과한 금액에만 부과되나요?"
      ),
      a: t4(
        "No. If a single payment is over ¥200, the 3% fee is charged on the whole amount. A ¥205 bill costs ¥211.15 before any bank fee.",
        "不是。单笔超过 ¥200 时，按整笔金额收取 3%。一笔 ¥205 的账单在银行收费之前就要付 ¥211.15。",
        "いいえ。1回の決済が200元を超えると、超えた分だけでなく「全額に対して」3%がかかります。205元のお会計なら、カード会社手数料を加える前の時点で211.15元になります。",
        "아니요. 1회 결제가 200위안을 넘으면 초과분이 아닌 '전체 금액'에 3%가 부과됩니다. 예를 들어 205위안을 결제하면 카드사 수수료 전 기준으로 211.15위안이 청구됩니다."
      ),
    },
    {
      q: t4(
        "Why did Alipay decline my Visa card?",
        "为什么支付宝拒绝了我的 Visa 卡？",
        "アリペイでVisaカードが決済エラー・拒否された原因は？",
        "알리페이에서 내 Visa 카드 결제가 거절된 이유는 무엇인가요?"
      ),
      a: t4(
        "Usually a security-risk block by your bank or by Alipay. Notify your bank of travel, enable international SMS for 3D Secure, make a small first purchase like a ¥3 water, and use the appeal page (card photo with middle digits covered + passport).",
        "通常是你的银行或支付宝的安全风控拦截。向银行报备行程，开通国际短信以完成 3D Secure，先做一笔小额消费比如 ¥3 的矿泉水，并使用申诉页面（遮住中间数字的手持卡照片 + 护照）。",
        "多くはカード会社またはアリペイ側の不正利用ロックが原因です。カード会社への渡航連絡と3Dセキュア用SMS受信を有効にし、最初は3元の水など少額決済から試してください。ロックされた場合はアプリ内の異議申し立て（中央桁を隠したカード写真＋パスポート）で解除できます。",
        "대부분 카드사 또는 알리페이의 보안 차단 때문입니다. 카드사에 중국 여행 일정을 알리고 3D Secure용 해외 SMS를 켠 뒤, 3위안짜리 생수 같은 소액 결제부터 시도해 보세요. 계정이 잠겼다면 앱 내 이의제기(가운데 번호를 가린 카드 사진 + 여권)로 해제할 수 있습니다."
      ),
    },
    {
      q: t4(
        "How can I pay a personal WeChat QR code as a foreigner?",
        "外国人怎样扫个人微信收款码付款？",
        "外国人が個人のWeChat QRコードへ支払う方法はありますか？",
        "외국인이 개인 위챗 QR코드로 결제할 수 있는 방법이 있나요?"
      ),
      a: t4(
        "A foreign card can't pay personal codes. Pay in cash, or ask a hotel front desk or Chinese friend to transfer money to your WeChat Change in exchange for cash; then you can pay any code from that balance.",
        "外卡无法扫个人码。用现金支付，或者把现金交给酒店前台或中国朋友，请他们转钱到你的微信零钱；之后你就能用这笔余额付任何收款码。",
        "海外カード紐付けでは個人QRへ支払えません。現金で支払うか、ホテルのフロントや中国の友人に現金を渡してWeChat残高へ送金してもらえば、その残高から個人QRにも支払えるようになります。",
        "해외카드로는 개인 QR 결제가 불가합니다. 현금으로 결제하거나, 호텔 프런트나 중국 지인에게 현금을 주고 본인 위챗 잔액으로 송금받으면 그 잔액으로 모든 개인 QR을 결제할 수 있습니다."
      ),
    },
    {
      q: t4(
        "How do I avoid a sudden 30-minute Alipay identity verification freeze in China?",
        "如何避免在华消费时突然触发支付宝 30 分钟身份核验冻结？",
        "中国滞在中にアリペイの本人確認（パスポート認証）で30分間決済凍結されるのを防ぐには？",
        "중국 여행 중 알리페이 해외카드 결제 오류나 30분 본인인증 잠금을 피하려면?"
      ),
      a: t4(
        "Complete full passport + facial identity verification in Alipay BEFORE flying, link 2 different cards (1 Visa + 1 Mastercard) across both Alipay and WeChat Pay, and test your first small scan (e.g. a ¥3–¥5 bottle of water at an airport vending machine) right after landing.",
        "务必在出发前于支付宝内完成完整的护照 + 人脸实名认证，同时在支付宝和微信各绑定 1 张 Visa + 1 张 Mastercard 双卡备份，并在落地机场后先去自动售货机买瓶水完成首次小额实测。",
        "出発前にアリペイ内でパスポート＋顔認証による本人確認を必ず完了させ、VisaとMastercardの2枚をアリペイ・WeChatPay双方に事前登録しておきましょう。到着直後に空港の自販機で水を買い初回決済を確認しておくと安心です。",
        "출국 전 알리페이에서 여권 + 얼굴 실명 인증을 미리 완료하고, 알리페이·위챗페이 모두에 Visa 1장 + Mastercard 1장을 백업 등록하세요. 공항 도착 직후 자판기에서 생수 한 병을 결제하며 첫 정상 작동을 확인하면 현지 결제 오류를 크게 줄일 수 있습니다."
      ),
    },
    {
      q: t4(
        "What is the best way to pay a large bill like a hotel?",
        "酒店这类大额账单最好怎么付？",
        "ホテル代など高額な支払いに一番お得な決済方法は？",
        "호텔 숙박비 같은 고액 결제는 어떻게 하는 게 가장 유리한가요?"
      ),
      a: t4(
        "Book online on Trip.com with your foreign card (no 3% scan fee), or insert your physical card at the hotel POS and choose to be charged in CNY.",
        "在 Trip.com 线上用外卡预订（没有 3% 扫码费），或在酒店 POS 机插实体卡并选择人民币结算。",
        "Trip.com等で事前にオンラインカード決済する（3%手数料なし）か、ホテルのフロント端末（POS）で物理カードを挿して「人民元建て決済（CNY）」を選ぶのが最もお得です。",
        "Trip.com 등에서 해외카드로 사전 온라인 결제(3% 수수료 없음)하거나, 호텔 프런트 단말기(POS)에 실물 카드를 꽂아 '위안화 현지 통화 결제(CNY)'를 선택하는 것이 가장 유리합니다."
      ),
    },
  ],
  related: ["atm-cash-dcc", "internet-esim", "essential-apps", "shopping-tax-refund", "metro-didi-maps"],
};

function t4p(en: string, zh: string, ja: string, ko: string) {
  return { type: "p" as const, text: t4(en, zh, ja, ko) };
}

export default guide;
