"use client";

import { useState } from "react";
import {
  Download,
  CheckCircle2,
  AlertTriangle,
  ScanLine,
  QrCode,
  Banknote,
  ChevronRight,
  ChevronLeft,
  Maximize2,
  ExternalLink,
  ShieldCheck,
  Smartphone,
  CreditCard,
  TrainFront,
  Wallet,
  Plus,
  Mail,
  Globe,
  Camera,
  UserCheck,
  Search,
  MessageCircle,
} from "lucide-react";
import { Lang, L, t4, tx } from "@/lib/i18n";
import { ShowCard, useShowCard } from "@/components/ShowCard";

type AppId = "alipay" | "wechat" | "tenpaygo" | "nihao";

interface TutorialStep {
  title: L;
  desc: L;
  callout: L;
}

interface AppGuide {
  id: AppId;
  name: string;
  zhName: L;
  tagline: L;
  badge: L;
  badgeCls: string;
  iosUrl: string;
  androidUrl: string;
  developer: string;
  pros: L[];
  limits: L;
  steps: TutorialStep[];
}

const APPS: AppGuide[] = [
  {
    id: "alipay",
    name: "Alipay",
    zhName: t4("支付宝", "支付宝", "アリペイ / 支付宝", "알리페이 / 支付宝"),
    tagline: t4(
      "Best all-in-one app: payments, metro QR codes, DiDi taxis & menu translation in English.",
      "最全能必装 App：扫码支付、城市地铁码、英文滴滴打车与拍照翻译菜单一站搞定。",
      "中国旅行の必携アプリ：QR決済・地下鉄乗車・DiDi配車・カメラ翻訳までこれ1つで完結。",
      "중국 여행 필수 앱: QR 결제, 지하철 승차권, 디디(DiDi) 택시 호출, 메뉴 번역까지 한 번에 해결."
    ),
    badge: t4("#1 Must-Have", "首选必装", "最優先・必携", "1순위 필수"),
    badgeCls: "bg-blue-100 text-blue-700",
    iosUrl: "https://apps.apple.com/us/app/alipay-simplify-your-life/id333206289",
    androidUrl: "https://play.google.com/store/apps/details?id=com.eg.android.AlipayGphone",
    developer: "Alipay (Hangzhou) Information Technology Co., Ltd.",
    pros: [
      t4(
        "Full English interface built in",
        "内置完整英文界面",
        "日本語・英語対応のわかりやすい操作画面",
        "영어 등 다국어 인터페이스로 간편한 사용"
      ),
      t4(
        "Links foreign Visa, Mastercard, JCB, Discover & Diners",
        "支持绑定境外 Visa、Mastercard、JCB、Discover 和 Diners",
        "海外発行のVisa・Mastercard・JCB・Discover・Dinersを登録可能",
        "해외 발급 Visa·Mastercard·JCB·Discover·Diners 카드 등록 가능"
      ),
      t4(
        "0% fee on single payments ≤ ¥200 (3% above ¥200)",
        "单笔 ≤ 200 元免手续费（超过 200 元收 3%）",
        "1回200元以下の決済は手数料無料（200元超は3%）",
        "1회 200위안 이하 결제 수수료 무료 (200위안 초과 시 3%)"
      ),
    ],
    limits: t4(
      "Cannot pay personal P2P QR codes with a foreign card (only registered merchant codes).",
      "绑外卡仅支持扫注册商家码，无法向个人收款码付款或转账。",
      "海外カード紐づけでは登録済み店舗のQR決済のみ対応。個人QRコードへの送金・支払いはできません。",
      "해외 카드 연결 시 등록된 가맹점 QR 결제만 가능하며, 개인 QR 코드 송금·결제는 지원되지 않습니다."
    ),
    steps: [
      {
        title: t4(
          "Step 1: Download & Sign Up Before Flying",
          "第 1 步：出发前下载并用境外手机号注册",
          "Step 1：出発前にダウンロード＆日本の携帯番号で登録",
          "Step 1: 출국 전 다운로드 및 본인 휴대폰 번호로 가입"
        ),
        desc: t4(
          "Download Alipay at home while you can receive SMS codes. Choose your country code, enter your home mobile number, and verify via SMS.",
          "出发前在家下载支付宝（方便接收短信验证码）。选择你的国家区号，输入本国手机号完成短信验证；如需英文可在设置中切换。",
          "SMS認証コードを受け取れる出発前に、自宅でAlipayをインストールしておきましょう。国番号（日本は+81）を選んで携帯番号を入力し、SMS認証を完了します。",
          "SMS 인증 문자를 받을 수 있는 출국 전에 미리 설치하세요. 국가 번호(한국 +82)를 선택해 본인 휴대폰 번호를 입력하고 문자 인증을 완료합니다."
        ),
        callout: t4(
          "Use your home country code — no +86 Chinese SIM required",
          "直接选本国区号，无需中国 +86 手机号",
          "普段お使いの携帯番号で登録OK（中国の+86番号は不要）",
          "한국 번호(+82) 그대로 가입 가능 — 중국 현지 번호(+86) 불필요"
        ),
      },
      {
        title: t4(
          "Step 2: Link Your Foreign Credit / Debit Card",
          "第 2 步：绑定你的境外信用卡 / 借记卡",
          "Step 2：クレジットカード／デビットカードを登録",
          "Step 2: 해외 결제 신용·체크카드 등록"
        ),
        desc: t4(
          "Tap Account (bottom right) → Bank Cards → Add Card. Enter your Visa or Mastercard number, expiry date, and CVV. Link 2 cards from different banks as backup.",
          "点击右下角 Account（我的）→ Bank Cards（银行卡）→ Add Card（添加银行卡），输入 Visa/Mastercard 卡号、有效期和 CVV。建议绑定 2 张不同银行的卡备用。",
          "右下の「Account（マイページ／我的）」→「Bank Cards（銀行カード／银行卡）」→「Add Card（カード追加）」からVisa・Mastercard・JCBなどの情報を入力します。万一の決済エラーに備え、異なるカード会社の2枚を登録しておくと安心です。",
          "우측 하단 Account → Bank Cards → Add Card에서 Visa·Mastercard 등의 카드 정보를 입력하세요. 결제 오류에 대비해 서로 다른 카드사의 카드 2장을 등록해 두는 것이 안전합니다."
        ),
        callout: t4(
          "Link 2 foreign cards before departure so a bank alert won't strand you",
          "出发前绑 2 张不同银行卡，防止某张卡被银行风控",
          "不正検知による一時停止に備え、出発前に2枚登録しておくのがおすすめ",
          "해외 결제 차단(FDS)에 대비해 출국 전 카드 2장을 미리 연결해 두세요"
        ),
      },
      {
        title: t4(
          "Step 3: Verify Identity with Passport",
          "第 3 步：上传护照完成实名认证",
          "Step 3：パスポートで本人確認（実名認証）",
          "Step 3: 여권으로 실명 인증 완료"
        ),
        desc: t4(
          "Go to Account → Settings → Account & Security → Identity Information. Scan your passport photo page and take a quick selfie to unlock full limits and Metro/DiDi.",
          "进入 Account → Settings → Account & Security → Identity Information，拍摄护照资料页并完成人脸核验，即可提升消费限额并解锁地铁码和滴滴。",
          "「Account（マイページ／我的）」→「Settings（設定）」→「Account & Security（アカウントとセキュリティ）」→「Identity Information（本人確認情報）」へ進み、パスポートの顔写真ページを撮影して顔認証を行います。これで利用上限が引き上げられ、地下鉄QRやDiDiも使えるようになります。",
          "Account → Settings → Account & Security → Identity Information에서 여권 사진 면을 스캔하고 얼굴 인증을 완료하세요. 결제 한도가 풀리고 지하철 QR과 디디(DiDi)도 바로 이용할 수 있습니다."
        ),
        callout: t4(
          "Passport verification lifts the low unverified cap & enables Metro QR",
          "护照实名后可解除低额限制，并开通城市地铁码",
          "本人確認を済ませると利用上限がアップし、地下鉄QRも利用可能に",
          "여권 인증을 마치면 결제 한도 제한이 해제되고 지하철 QR도 열립니다"
        ),
      },
      {
        title: t4(
          "Step 4: Know the 2 Main Buttons on Home Screen",
          "第 4 步：认清首页 2 个核心付款按钮",
          "Step 4：ホーム画面の2つの支払いボタンを覚える",
          "Step 4: 홈 화면의 핵심 결제 버튼 2가지 익히기"
        ),
        desc: t4(
          "On the blue top bar of Alipay: tap 'Scan' when you scan a shop's QR stand; tap 'Pay/Receive' when a cashier uses a barcode scanner on your phone.",
          "支付宝首页顶部蓝色栏里：看到桌牌二维码点「Scan（扫一扫）」；看到收银台扫码枪/扫码盒点「Pay/Receive（收付款）」出示你的码。",
          "青い上部バーの「Scan（スキャン／扫一扫）」はお店側のQRコードを読み取るとき、「Pay/Receive（支払い・受取／收付款）」はコンビニなどで店員さんに自分のQRコードをスキャンしてもらうときに使います。",
          "홈 상단 파란 바에서 가게 QR 코드를 직접 찍을 때는 'Scan', 편의점 등에서 직원이 내 코드를 스캔할 때는 'Pay/Receive'를 누르면 됩니다."
        ),
        callout: t4(
          "Test with a ¥3 water bottle at the airport convenience store first",
          "落地先在机场便利店买瓶 3 元矿泉水破冰测试",
          "到着後、まずは空港のコンビニで3元のお水を買って試し払いしてみましょう",
          "도착 직후 공항 편의점에서 3위안짜리 생수를 사며 첫 결제를 테스트해 보세요"
        ),
      },
    ],
  },
  {
    id: "wechat",
    name: "WeChat Pay",
    zhName: t4("微信支付", "微信支付", "ウィーチャットペイ / 微信支付", "위챗페이 / 微信支付"),
    tagline: t4(
      "Essential backup payment + required for restaurant table QR menus & chatting with hotels.",
      "必备第二支付渠道 + 餐厅桌码点餐、酒店/向导沟通刚需。",
      "必須のサブ決済手段。レストランのテーブルQR注文やホテル・ガイドとの連絡にも欠かせません。",
      "필수 보조 결제 수단이자 식당 테이블 QR 주문·호텔 및 가이드 소통에 꼭 필요한 앱."
    ),
    badge: t4("Essential Backup", "必备 + 点餐", "必須サブ・注文用", "필수 보조 + 주문"),
    badgeCls: "bg-emerald-100 text-emerald-700",
    iosUrl: "https://apps.apple.com/us/app/wechat/id414478124",
    androidUrl: "https://play.google.com/store/apps/details?id=com.tencent.mm",
    developer: "WeChat International Pte. Ltd.",
    pros: [
      t4(
        "Needed to scan restaurant table QR codes to view/order menus",
        "几乎所有餐厅桌角扫码点餐都依赖微信小程序",
        "多くの飲食店のテーブルQR注文（ミニプログラム）に必須",
        "중국 대부분의 식당 테이블 QR 주문(미니프로그램)에 필수"
      ),
      t4(
        "Links Visa, Mastercard, JCB, Discover & Amex",
        "支持绑定境外 Visa、Mastercard、JCB、Discover 和 Amex",
        "Visa・Mastercard・JCB・Discover・Amexに対応",
        "Visa·Mastercard·JCB·Discover·Amex 카드 등록 지원"
      ),
      t4(
        "Built-in Translate button turns Chinese mini-programs into English",
        "内置翻译功能可将中文点餐小程序一键翻成英文",
        "内蔵の翻訳機能で中国語の注文画面をワンタップ翻訳可能",
        "내장 번역 기능으로 중국어 주문 화면을 간편하게 번역 가능"
      ),
    ],
    limits: t4(
      "New accounts sometimes require an existing WeChat user to scan a security QR during signup.",
      "新注册微信账号有时需要一位老用户帮忙扫码辅助验证，务必在家提前注册。",
      "新規登録時に既存WeChatユーザーによるセキュリティQR認証を求められる場合があります。必ず出発前に作成してください。",
      "신규 가입 시 기존 위챗 사용자의 보안 QR 인증을 요구할 수 있으니 반드시 출국 전에 미리 가입해 두세요."
    ),
    steps: [
      {
        title: t4(
          "Step 1: Install WeChat & Complete Signup at Home",
          "第 1 步：在家下载微信并完成注册",
          "Step 1：出発前にWeChatをインストールして登録",
          "Step 1: 출국 전 위챗 설치 및 회원가입 완료"
        ),
        desc: t4(
          "Download WeChat and sign up with your mobile number. If prompted for 'Friend Verification', ask any friend who has used WeChat for 6+ months to scan your QR code.",
          "下载微信并用本国手机号注册。若提示“好友辅助验证”，请任意使用微信满 6 个月的朋友扫码确认。",
          "携帯番号でWeChatに新規登録します。「友人による認証」が出た場合は、WeChatを6か月以上利用している知人にQRコードをスキャンしてもらってください。",
          "휴대폰 번호로 위챗에 가입합니다. '친구 보조 인증' 화면이 나오면 위챗을 6개월 이상 사용한 지인에게 QR 코드 스캔을 부탁하세요."
        ),
        callout: t4(
          "Do NOT wait until you land in China to create a WeChat account",
          "切勿等落地中国再注册微信，务必在出发前搞定",
          "中国到着後の新規登録はトラブルのもと。必ず日本で済ませましょう",
          "중국 도착 후 가입하려 하면 인증이 막힐 수 있으니 꼭 출국 전에 마치세요"
        ),
      },
      {
        title: t4(
          "Step 2: Open Wallet Inside Services",
          "第 2 步：进入「服务 → 钱包」",
          "Step 2：「サービス」から「ウォレット」を開く",
          "Step 2: '서비스 → 지갑(Wallet)' 메뉴 열기"
        ),
        desc: t4(
          "Tap Me (bottom right) → Services → Wallet. If 'Services' does not appear yet, go to Me → Settings → General → Tools → Weixin Pay to enable it.",
          "点击右下角 Me（我）→ Services（服务）→ Wallet（钱包）。如果看不到服务入口，先在 Settings → General → Tools 里开启 Weixin Pay。",
          "右下の「Me（自分）」→「Services（サービス）」→「Wallet（ウォレット）」をタップ。表示されない場合は「設定 → 一般 → ツール → Weixin Pay」を有効にしてください。",
          "우측 하단 Me(나) → Services(서비스) → Wallet(지갑)으로 이동하세요. 서비스 메뉴가 보이지 않으면 설정 → 일반 → 도구에서 Weixin Pay를 활성화하면 됩니다."
        ),
        callout: t4(
          "Look for the green Services / Pay icon in the Me tab",
          "在「我」页面找到绿色「服务」入口",
          "「自分」タブ内の緑色の「サービス」アイコンが目印です",
          "'나(Me)' 탭에서 초록색 '서비스' 아이콘을 찾으세요"
        ),
      },
      {
        title: t4(
          "Step 3: Add Foreign Card & Passport Info",
          "第 3 步：绑定外卡并填护照信息",
          "Step 3：海外カードの登録とパスポート認証",
          "Step 3: 해외 카드 등록 및 여권 인증"
        ),
        desc: t4(
          "Inside Wallet, tap Bank Cards → Add a Bank Card. Set a 6-digit payment PIN, enter your foreign card details, and complete passport verification.",
          "在钱包中点击 Bank Cards（银行卡）→ Add a Bank Card（添加银行卡），设置 6 位支付密码、输入外卡卡号并完成护照认证。",
          "ウォレット内の「Bank Cards」→「Add a Bank Card」から6桁の決済暗証番号を設定し、海外カード情報とパスポート情報を登録します。",
          "지갑에서 Bank Cards → Add a Bank Card를 눌러 6자리 결제 비밀번호를 설정하고, 해외 카드 정보와 여권 인증을 완료하세요."
        ),
        callout: t4(
          "Same fee rule as Alipay: 0% up to ¥200, 3% over ¥200",
          "手续费同支付宝：单笔 ≤ 200 元免收，超过收 3%",
          "手数料ルールはAlipayと同じ（200元以下無料・超過時3%）",
          "수수료 기준은 알리페이와 동일 (200위안 이하 무료, 초과 시 3%)"
        ),
      },
      {
        title: t4(
          "Step 4: Scan or Show Money Code",
          "第 4 步：扫码付款或出示付款码",
          "Step 4：スキャン決済または支払いコード提示",
          "Step 4: 스캔 결제 또는 내 결제 코드 제시"
        ),
        desc: t4(
          "Tap the '+' icon (top right of Chats) → choose 'Scan' to scan a merchant/table QR, or choose 'Money' to display your barcode for convenience stores.",
          "点击聊天页右上角「+」号：选「Scan（扫一扫）」扫商家码或桌码点餐；选「Money（收付款）」向便利店收银员亮出你的付款码。",
          "トーク画面右上の「＋」から、店舗・テーブルQRを読むときは「Scan」、コンビニ等で提示するときは「Money」を選びます。",
          "채팅 화면 우측 상단 '+' 버튼을 눌러 매장·테이블 QR을 찍을 때는 'Scan', 편의점 등에서 코드를 보여줄 때는 'Money'를 선택하세요."
        ),
        callout: t4(
          "Keep both Alipay & WeChat ready — if one declines, switch instantly",
          "支付宝和微信同时备好，一个报错立刻换另一个",
          "AlipayとWeChatの2つを準備しておけば、片方が弾かれてもすぐ切り替え可能",
          "알리페이와 위챗페이를 모두 준비해 두면 한쪽이 거절되어도 바로 전환할 수 있어요"
        ),
      },
    ],
  },
  {
    id: "tenpaygo",
    name: "TenPayGo",
    zhName: t4("Tencent International Pay", "腾讯国际支付工具 TenPayGo", "テンセント公式国際決済", "텐센트 공식 국제 결제"),
    tagline: t4(
      "Tencent's standalone 2026 app for foreign visitors — sign up with email only, no WeChat account needed!",
      "腾讯 2026 专为外国游客推出的独立支付 App——仅用邮箱即可注册，无需下载完整版微信！",
      "テンセントが2026年に公開した訪中旅行者専用アプリ。メールアドレスだけで登録でき、WeChatアカウント不要！",
      "텐센트가 2026년 외국인 여행객을 위해 출시한 독립 결제 앱 — 위챗 계정 없이 이메일만으로 간편 가입!"
    ),
    badge: t4("Tencent 2026 · Email Only", "腾讯新品 · 仅邮箱", "Tencent公式・メール登録", "텐센트 신작 · 이메일 가입"),
    badgeCls: "bg-teal-100 text-teal-800",
    iosUrl: "https://apps.apple.com/search?term=TenPayGo",
    androidUrl: "https://play.google.com/store/search?q=TenPayGo&c=apps",
    developer: "TenPay Global / Tencent",
    pros: [
      t4(
        "No WeChat account, no friend verification, no +86 phone number needed",
        "无需微信账号、无需好友辅助验证、无需中国 +86 手机号",
        "WeChatアカウント不要・友人認証不要・中国の携帯番号不要",
        "위챗 계정·친구 보조 인증·중국 현지 번호(+86) 모두 불필요"
      ),
      t4(
        "Supports Visa, Mastercard, Amex, JCB, Discover, Diners & Apple Pay",
        "支持绑定国际 Visa/Mastercard/Amex/JCB/Discover 及 Apple Pay",
        "Visa・Mastercard・Amex・JCB・Discoverに加えApple Payにも対応",
        "Visa·Mastercard·Amex·JCB·Discover 및 Apple Pay 결제 지원"
      ),
      t4(
        "Scans tens of millions of Weixin Pay merchant QR codes + AI menu translation",
        "可扫全国数千万微信支付商家码，内置 AI 菜单翻译与交通码",
        "中国全土のWeChat Pay加盟店QRに対応。AIメニュー翻訳・交通コード内蔵",
        "중국 전역 수천만 위챗페이 가맹점 QR 결제 + AI 메뉴 번역·교통 코드 내장"
      ),
    ],
    limits: t4(
      "Built strictly for merchant (B2C) payments: does NOT support P2P personal transfers, red packets, or WeChat Mini-Programs.",
      "仅支持向商户消费付款（B2C），不支持个人转账、发红包，也不能打开微信小程序点餐。",
      "店舗への支払い専用（B2C）です。個人間送金・紅包（お年玉）、およびWeChatミニプログラムでの注文には非対応です。",
      "가맹점 결제(B2C) 전용 앱으로, 개인 간 송금·홍바오 및 위챗 미니프로그램 주문은 지원하지 않습니다."
    ),
    steps: [
      {
        title: t4(
          "Step 1: Download TenPayGo from Official Store",
          "第 1 步：在官方应用商店下载 TenPayGo",
          "Step 1：公式ストアからTenPayGoをダウンロード",
          "Step 1: 공식 앱스토어에서 TenPayGo 다운로드"
        ),
        desc: t4(
          "Search 'TenPayGo' in the Apple App Store or Google Play (published by Tencent / TenPay Global). Ideal if you couldn't pass WeChat's friend verification.",
          "在 App Store 或 Google Play 搜索「TenPayGo」（腾讯/TenPay Global 出品）。如果你不想装微信或卡在好友验证，这个工具最省心。",
          "App StoreまたはGoogle Playで「TenPayGo」（提供元：Tencent / TenPay Global）を検索してインストールします。WeChatの友人認証で詰まった方にも最適です。",
          "App Store 또는 Google Play에서 'TenPayGo'(개발사: Tencent / TenPay Global)를 검색해 설치하세요. 위챗 친구 인증이 번거로운 분들께 특히 편리합니다."
        ),
        callout: t4(
          "Great solution if WeChat signup asked for friend verification",
          "微信注册受阻时的最佳官方平替",
          "WeChat登録で友人認証が通らなかったときの公式代替手段",
          "위챗 가입 시 친구 인증에 막혔을 때 가장 좋은 공식 대안"
        ),
      },
      {
        title: t4(
          "Step 2: Register with Email Address Only",
          "第 2 步：仅用电子邮箱快速注册",
          "Step 2：メールアドレスだけでかんたん登録",
          "Step 2: 이메일 주소만으로 빠르게 가입"
        ),
        desc: t4(
          "Open TenPayGo and sign up using your email address and a verification code. No Chinese SIM card or bank account is required.",
          "打开 TenPayGo，直接用常用电子邮箱收验证码即可注册，无需任何中国手机号或银行卡。",
          "アプリを開き、普段使っているメールアドレスと認証コードで登録完了。中国のSIMカードも銀行口座も不要です。",
          "앱을 열고 평소 쓰는 이메일 주소로 인증 코드를 받아 바로 가입하세요. 중국 유심이나 현지 계좌가 필요 없습니다."
        ),
        callout: t4(
          "Fastest onboarding — takes under 2 minutes with just email",
          "注册门槛最低，仅邮箱 2 分钟即可开通",
          "登録ハードルが最も低く、メールだけで2分以内に完了",
          "가장 간단한 가입 절차 — 이메일만으로 2분 내 개통"
        ),
      },
      {
        title: t4(
          "Step 3: Add Foreign Card or Apple Pay",
          "第 3 步：绑定国际银行卡或 Apple Pay",
          "Step 3：海外カードまたはApple Payを連携",
          "Step 3: 해외 카드 또는 Apple Pay 연결"
        ),
        desc: t4(
          "Bind your Visa, Mastercard, American Express, JCB, or Diners Club card — or pay directly via Apple Pay and supported overseas wallets.",
          "添加你的 Visa、Mastercard、Amex、JCB 或 Diners 国际卡，也可直接接入 Apple Pay 或合作海外钱包付款。",
          "Visa・Mastercard・Amex・JCB・Dinersを登録するか、Apple Payや提携海外ウォレットからそのまま支払えます。",
          "Visa·Mastercard·Amex·JCB·Diners 카드를 등록하거나, Apple Pay 및 제휴 해외 월렛으로 바로 결제할 수 있습니다."
        ),
        callout: t4(
          "Also supports built-in AI menu translator & transit codes (e.g. Shenzhen)",
          "还自带 AI 菜单翻译与深圳等城市公交地铁码",
          "AIメニュー翻訳や深センなどの交通QRコードも内蔵",
          "AI 메뉴 번역과 선전 등 주요 도시 대중교통 코드도 함께 지원"
        ),
      },
      {
        title: t4(
          "Step 4: Scan Weixin Pay Merchant Codes Anywhere",
          "第 4 步：畅扫全国微信支付商家码",
          "Step 4：全国のWeChat Pay店舗QRでそのまま決済",
          "Step 4: 중국 전역 위챗페이 가맹점 QR 자유롭게 결제"
        ),
        desc: t4(
          "Use Scan to pay any green Weixin Pay merchant QR stand, or tap Pay Code at supermarkets and shops. Remember: personal QR codes still require cash.",
          "遇到绿色微信支付商家码点 Scan 扫描付款，在便利店出示付款码即可。注意：个人收款码仍需使用现金。",
          "緑色のWeChat Pay店舗QRは「Scan」で読み取り、スーパーやコンビニでは「Pay Code」を提示します。※個人QRコードには現金をご用意ください。",
          "초록색 위챗페이 가맹점 QR은 'Scan'으로 찍고, 마트·편의점에서는 'Pay Code'를 보여주면 됩니다. 단, 개인 QR 코드는 현금이 필요합니다."
        ),
        callout: t4(
          "Pair TenPayGo with Alipay for the smoothest backup coverage",
          "建议与支付宝搭配使用，覆盖率拉满",
          "Alipayと組み合わせておけば、街中の決済カバー率は万全",
          "알리페이와 함께 준비해 두면 중국 전역 결제 커버리지가 완벽합니다"
        ),
      },
    ],
  },
  {
    id: "nihao",
    name: "Nihao China",
    zhName: t4("China UnionPay Nihao China", "中国银联「你好中国」Nihao China", "中国銀聯「Nihao China」", "중국 은련 'Nihao China'"),
    tagline: t4(
      "China UnionPay's official all-in-one foreigner app: scans UnionPay, Alipay & WeChat merchant QRs + 43-city metro.",
      "中国银联国际官方打造的来华全能 App：一码通扫银联/支付宝/微信商家码 + 全国 43 城地铁码。",
      "中国銀聯公式の訪中オールインワンアプリ：銀聯・Alipay・WeChatの3大店舗QRをこれ1つで決済＋43都市の地下鉄に対応。",
      "중국 유니온페이(은련) 공식 외국인 올인원 앱: 은련·알리페이·위챗 가맹점 QR 통합 결제 + 43개 도시 지하철 승차."
    ),
    badge: t4("UnionPay Official · 3-in-1 QR", "银联官方 · 三码通扫", "銀聯公式・3大QR対応", "은련 공식 · 3대 QR 통합"),
    badgeCls: "bg-red-100 text-red-700",
    iosUrl: "https://apps.apple.com/search?term=Nihao+China+UnionPay",
    androidUrl: "https://play.google.com/store/search?q=Nihao+China+UnionPay&c=apps",
    developer: "China UnionPay Co., Ltd.",
    pros: [
      t4(
        "Single QR scanner works across UnionPay, Alipay AND WeChat Pay merchant networks",
        "一个扫码入口同时打通银联、支付宝和微信支付商家收款网络",
        "1つのスキャナーで銀聯・Alipay・WeChat Payの店舗QRすべてに対応",
        "하나의 스캐너로 은련·알리페이·위챗페이 가맹점 QR 모두 결제 가능"
      ),
      t4(
        "Unified transit QR covers metros in 43 major cities + buses in 1,760+ counties",
        "内置统一交通码，覆盖 43 城地铁与 1,760+ 县市公交",
        "共通交通QRで主要43都市の地下鉄・1,760以上の自治体のバスに乗車可能",
        "통합 교통 QR로 주요 43개 도시 지하철과 1,760여 지역 버스 이용 가능"
      ),
      t4(
        "Built-in voice translator (EN/JA/KO/AR/RU), 12306 rail, tax refund tracking & Tour Balance",
        "自带英日韩阿俄实时语音翻译、12306/美团入口与离境退税追踪",
        "日・英・韓など対応の音声翻訳、12306鉄道連携、免税還付の追跡機能付き",
        "한·영·일 실시간 음성 번역, 12306 기차표 연동, 택스 리펀 조회 기능 탑재"
      ),
    ],
    limits: t4(
      "If topping up the prepaid 'Tour Balance' (instead of direct card binding), check top-up fee terms; unused balance can be refunded back to your card.",
      "如果选择预充值「旅行通余额（Tour Balance）」而非直接绑卡，注意查看充值手续费；剩余余额可原路退回。",
      "カード直結ではなくプリペイド残高「Tour Balance」にチャージする場合はチャージ手数料をご確認ください（未使用残高はカードへ返金可能）。",
      "카드 직접 연결 대신 선불 잔액 'Tour Balance'를 충전할 경우 충전 수수료를 확인하세요 (미사용 잔액은 카드로 환불 가능)."
    ),
    steps: [
      {
        title: t4(
          "Step 1: Download 'Nihao China' by China UnionPay",
          "第 1 步：下载中国银联官方「Nihao China」",
          "Step 1：中国銀聯公式「Nihao China」をダウンロード",
          "Step 1: 중국 은련 공식 'Nihao China' 다운로드"
        ),
        desc: t4(
          "Search 'Nihao China' on the App Store or Google Play and verify the developer is China UnionPay Co., Ltd. Much simpler in English than the domestic Yunshanfu (云闪付) app.",
          "在 App Store 或 Google Play 搜索「Nihao China」，确认开发者为 China UnionPay Co., Ltd.。相比国内版云闪付，它的纯英文界面对老外友好得多。",
          "App StoreまたはGoogle Playで「Nihao China」を検索し、提供元が China UnionPay Co., Ltd. であることを確認して入手します。中国国内版の雲閃付（Yunshanfu）よりずっとシンプルです。",
          "App Store나 Google Play에서 'Nihao China'를 검색해 개발사가 China UnionPay Co., Ltd.인지 확인 후 설치하세요. 중국 내수용 윈산푸(云闪付)보다 외국인에게 훨씬 간편합니다."
        ),
        callout: t4(
          "Prefer Nihao China over domestic Yunshanfu for an English-first experience",
          "外国游客优先下 Nihao China，比国内版云闪付简单得多",
          "旅行者には国内版「雲閃付」より多言語対応の「Nihao China」がおすすめ",
          "외국인 여행객은 중국 내수용 윈산푸 대신 'Nihao China'를 설치하세요"
        ),
      },
      {
        title: t4(
          "Step 2: Register with Email, Phone or Apple ID",
          "第 2 步：用邮箱、手机号或 Apple ID 注册",
          "Step 2：メール・携帯番号・Apple IDで登録",
          "Step 2: 이메일, 휴대폰 번호 또는 Apple ID로 가입"
        ),
        desc: t4(
          "Sign in with your email, overseas mobile number, or Apple account. No Chinese bank account is required.",
          "支持电子邮箱、境外手机号或 Apple ID 一键注册，不需要中国银行卡。",
          "メールアドレス・海外携帯番号・Apple IDのいずれかでかんたんにサインインできます。中国の銀行口座は不要です。",
          "이메일, 해외 휴대폰 번호, Apple ID 중 편한 방법으로 간편 가입할 수 있으며 중국 은행 계좌는 필요 없습니다."
        ),
        callout: t4(
          "Also supports travelers who carry international UnionPay cards",
          "同时完美支持持有境外银联卡、Visa 与 Mastercard 的游客",
          "海外発行の銀聯カードはもちろん、Visa・Mastercardにも対応",
          "해외 발급 은련 카드는 물론 Visa·Mastercard도 모두 지원"
        ),
      },
      {
        title: t4(
          "Step 3: Bind Foreign Card or Top Up Tour Balance",
          "第 3 步：绑定外卡或开通旅行通余额",
          "Step 3：海外カード登録またはTour Balanceチャージ",
          "Step 3: 해외 카드 등록 또는 Tour Balance 충전"
        ),
        desc: t4(
          "Go to Pay / Cards to bind an international Visa, Mastercard, or UnionPay card — OR activate a prepaid digital 'Tour Balance' if your home bank often declines direct Chinese QR charges.",
          "进入卡包绑定你的国际 Visa、Mastercard 或银联卡；如果你的发卡行容易拦截跨境扫码，也可开通预充值的「Tour Balance」作为稳定备用钱包。",
          "「Pay / Cards」からVisa・Mastercard・銀聯カードを紐づけます。日本のカード会社が中国のQR決済を止めやすい場合は、プリペイドの「Tour Balance」にチャージしておくと安定します。",
          "Pay / Cards에서 Visa·Mastercard·은련 카드를 연결하세요. 한국 카드사가 해외 QR 결제를 자주 차단한다면 선불 지갑 'Tour Balance'를 충전해 두면 안정적입니다."
        ),
        callout: t4(
          "Best backup when your home bank blocks Alipay/WeChat transactions",
          "当外卡在支付宝/微信被发卡行拦截时，银联是最强兜底",
          "AlipayやWeChatでカードが弾かれたときの強力なバックアップに",
          "알리페이·위챗페이 결제가 카드사에서 막힐 때 가장 든든한 비상 수단"
        ),
      },
      {
        title: t4(
          "Step 4: One-App QR Pay + 43-City Metro + Translator",
          "第 4 步：一码通扫 + 43 城地铁 + 实时翻译",
          "Step 4：3大QR決済＋43都市の地下鉄＋音声翻訳を1アプリで",
          "Step 4: 3대 QR 통합 결제 + 43개 도시 지하철 + 음성 번역"
        ),
        desc: t4(
          "Scan UnionPay, Alipay, or WeChat merchant codes directly from Nihao China. Tap 'Transit' to ride subways in 43 cities without setting up separate city cards.",
          "直接用 Nihao China 扫银联、支付宝或微信商家码；点「Transit」即可一码通乘全国 43 城地铁，无需每个城市单独开卡。",
          "Nihao Chinaから銀聯・Alipay・WeChatの店舗QRをそのままスキャン可能。「Transit」をタップすれば、都市ごとに設定し直さずに43都市の地下鉄に乗れます。",
          "Nihao China 하나로 은련·알리페이·위챗 가맹점 QR을 바로 결제하고, 'Transit' 탭에서 도시별 별도 발급 없이 43개 도시 지하철을 탈 수 있습니다."
        ),
        callout: t4(
          "One transit code across 43 cities saves huge time on multi-city trips",
          "多城联游时一个交通码通坐 43 城地铁非常省心",
          "複数都市を周遊する旅行では、共通交通QRが圧倒的に便利",
          "여러 도시를 이동하는 여행에서 통합 교통 QR 하나로 시간을 크게 아낄 수 있어요"
        ),
      },
    ],
  },
];

/** Realistic, clean App UI Screen visual for each app & step */
function RealisticAppScreen({ appId, stepIdx, lang }: { appId: AppId; stepIdx: number; lang: Lang }) {
  const tr = (en: string, zh: string, ja: string, ko: string) => tx(t4(en, zh, ja, ko), lang);

  // ALIPAY SCREENS
  if (appId === "alipay") {
    if (stepIdx === 0) {
      return (
        <div className="flex h-full flex-col bg-white p-4">
          <div className="mt-2 flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1677FF] text-lg font-bold text-white shadow-xs">支</div>
            <div>
              <div className="text-sm font-bold text-slate-900">Alipay</div>
              <div className="text-[10px] text-slate-400">
                {tr("International Sign Up", "海外用户注册", "海外ユーザー新規登録", "해외 사용자 가입")}
              </div>
            </div>
          </div>
          <div className="mt-5 space-y-3">
            <div className="rounded-lg border-2 border-[#1677FF] bg-blue-50/40 px-3 py-2.5">
              <div className="text-[10px] text-slate-400">{tr("Country / Region", "国家/地区区号", "国・地域番号", "국가 / 지역 번호")}</div>
              <div className="mt-0.5 flex items-center justify-between text-xs font-semibold text-slate-900">
                <span>{tr("🇺🇸 +1 United States", "🇺🇸 +1 United States", "🇯🇵 +81 Japan", "🇰🇷 +82 South Korea")}</span>
                <ChevronRight className="h-3.5 w-3.5 text-[#1677FF]" />
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
              <div className="text-[10px] text-slate-400">{tr("Mobile Number", "输入本国手机号", "携帯電話番号", "휴대폰 번호")}</div>
              <div className="mt-0.5 text-xs font-medium text-slate-700">{tr("415 555 0192", "415 555 0192", "90 1234 5678", "10 1234 5678")}</div>
            </div>
            <div className="rounded-lg bg-[#1677FF] py-2.5 text-center text-xs font-semibold text-white">
              {tr("Next · Verify via SMS", "获取短信验证码", "次へ・SMS認証", "다음 · SMS 인증")}
            </div>
          </div>
        </div>
      );
    }
    if (stepIdx === 1) {
      return (
        <div className="flex h-full flex-col bg-slate-50">
          <div className="bg-[#1677FF] px-4 pb-5 pt-3 text-white">
            <div className="text-xs font-semibold opacity-90">
              {tr("Account → Bank Cards", "我的 → 银行卡", "Account（マイページ）→ 銀行カード", "Account → Bank Cards")}
            </div>
            <div className="mt-1 text-base font-bold">{tr("Add Foreign Card", "添加国际银行卡", "海外カードを追加", "해외 카드 추가")}</div>
          </div>
          <div className="-mt-3 px-3.5">
            {/* Realistic Credit Card Visual */}
            <div className="rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 p-3.5 text-white shadow-md">
              <div className="flex items-center justify-between text-[10px] opacity-80">
                <span>VISA / MASTERCARD</span>
                <CreditCard className="h-4 w-4" />
              </div>
              <div className="mt-4 font-mono text-xs tracking-widest">4532 •••• •••• 8841</div>
              <div className="mt-3 flex justify-between text-[9px] opacity-75">
                <span>JANE DOE</span>
                <span>09/29</span>
              </div>
            </div>
            <div className="mt-3 rounded-xl border-2 border-[#1677FF] bg-white p-2.5 text-center text-xs font-bold text-[#1677FF]">
              + {tr("Add Bank Card", "添加银行卡 (Add Card)", "カードを追加 (Add Card)", "카드 추가 (Add Card)")}
            </div>
            <div className="mt-2 text-center text-[10px] text-slate-400">Visa · Mastercard · JCB · Discover</div>
          </div>
        </div>
      );
    }
    if (stepIdx === 2) {
      return (
        <div className="flex h-full flex-col bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
            <UserCheck className="h-4 w-4 text-[#1677FF]" />
            {tr("Passport Verification", "护照实名认证", "パスポート本人確認", "여권 실명 인증")}
          </div>
          <div className="mt-4 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#1677FF] bg-blue-50/40 p-5 text-center">
            <div className="flex h-12 w-16 flex-col items-center justify-center rounded-md border border-blue-300 bg-white shadow-xs">
              <Globe className="h-5 w-5 text-[#1677FF]" />
              <span className="mt-0.5 text-[7px] font-bold tracking-wider text-slate-500">PASSPORT</span>
            </div>
            <div className="mt-3 text-xs font-semibold text-slate-800">
              {tr("Scan Passport Photo Page", "拍摄护照资料页", "パスポート顔写真ページを撮影", "여권 사진 면 스캔")}
            </div>
            <div className="mt-1 text-[10px] text-slate-500">
              {tr("Auto-fills name & passport number", "自动识别姓名与护照号", "氏名・旅券番号を自動読み取り", "이름과 여권 번호 자동 인식")}
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-2 text-[11px] font-medium text-emerald-700">
            <span>{tr("Verified Annual Limit", "认证后年额度", "認証後の年間上限", "인증 후 연간 한도")}</span>
            <span className="font-bold">{tr("$50,000", "约 $50,000", "約750万円相当", "연 약 5만 달러")}</span>
          </div>
        </div>
      );
    }
    // Step 3: Authentic Alipay Home Top Bar
    return (
      <div className="flex h-full flex-col bg-slate-100">
        {/* Authentic Alipay Blue Header */}
        <div className="bg-[#1677FF] px-3 pb-4 pt-2.5 text-white">
          <div className="flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[10px] text-slate-400">
            <Search className="h-3 w-3 text-[#1677FF]" />
            <span>DiDi · Metro · Translate</span>
          </div>
          <div className="mt-3.5 grid grid-cols-4 gap-1 text-center">
            <div className="rounded-lg bg-white/15 p-1.5 ring-2 ring-amber-300">
              <ScanLine className="mx-auto h-5 w-5" />
              <div className="mt-1 text-[9px] font-bold">Scan</div>
            </div>
            <div className="rounded-lg bg-white/15 p-1.5 ring-2 ring-amber-300">
              <QrCode className="mx-auto h-5 w-5" />
              <div className="mt-1 text-[9px] font-bold">Pay/Receive</div>
            </div>
            <div className="rounded-lg p-1.5 opacity-90">
              <TrainFront className="mx-auto h-5 w-5" />
              <div className="mt-1 text-[9px]">Transport</div>
            </div>
            <div className="rounded-lg p-1.5 opacity-90">
              <Wallet className="mx-auto h-5 w-5" />
              <div className="mt-1 text-[9px]">Pocket</div>
            </div>
          </div>
        </div>
        {/* Clean App Body */}
        <div className="space-y-2 p-3">
          <div className="grid grid-cols-3 gap-1.5 text-center text-[9px] font-medium text-slate-600">
            <div className="rounded-lg bg-white py-2 shadow-2xs">🚗 DiDi</div>
            <div className="rounded-lg bg-white py-2 shadow-2xs">🌐 Translate</div>
            <div className="rounded-lg bg-white py-2 shadow-2xs">🚄 12306</div>
          </div>
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-2 text-[10px] leading-snug text-amber-900">
            <strong>{tr("2 Key Buttons:", "黄框 2 个核心键：", "黄枠の重要ボタン2つ：", "핵심 버튼 2가지:")}</strong>{" "}
            {tr(
              "Scan = merchant stand; Pay/Receive = cashier scans you",
              "Scan 扫商家牌；Pay/Receive 给店员扫",
              "Scan＝店のQRを読む／Pay/Receive＝店員に提示",
              "Scan＝가게 QR 찍기 / Pay/Receive＝직원에게 보여주기"
            )}
          </div>
        </div>
      </div>
    );
  }

  // WECHAT SCREENS
  if (appId === "wechat") {
    if (stepIdx === 0) {
      return (
        <div className="flex h-full flex-col bg-white p-4">
          <div className="mt-2 flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#07C160] text-white">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">WeChat</div>
              <div className="text-[10px] text-slate-400">
                {tr("Sign Up via Mobile", "手机号注册", "携帯番号で新規登録", "휴대폰 번호로 가입")}
              </div>
            </div>
          </div>
          <div className="mt-4 space-y-2.5">
            <div className="flex justify-between border-b border-slate-100 pb-2 text-xs">
              <span className="text-slate-400">{tr("Region", "国家/地区", "国・地域", "국가/지역")}</span>
              <span className="font-semibold text-slate-800">{tr("United Kingdom (+44)", "United Kingdom (+44)", "日本 (+81)", "대한민국 (+82)")}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-2 text-xs">
              <span className="text-slate-400">{tr("Phone", "手机号", "携帯番号", "전화번호")}</span>
              <span className="font-semibold text-slate-800">{tr("7700 900123", "7700 900123", "90 1234 5678", "10 1234 5678")}</span>
            </div>
            <div className="mt-3 rounded-lg bg-[#07C160] py-2 text-center text-xs font-semibold text-white">
              {tr("Accept & Continue", "注册微信账号", "同意して続行", "동의하고 계속")}
            </div>
          </div>
        </div>
      );
    }
    if (stepIdx === 1) {
      return (
        <div className="flex h-full flex-col bg-slate-100">
          <div className="bg-white px-4 py-3 text-xs font-bold text-slate-900">Services</div>
          <div className="p-3">
            {/* Authentic WeChat Green Pay/Wallet Banner */}
            <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#07C160] p-4 text-center text-white shadow-sm">
              <div className="flex flex-col items-center">
                <QrCode className="h-6 w-6" />
                <span className="mt-1.5 text-xs font-semibold">Money</span>
              </div>
              <div className="flex flex-col items-center rounded-lg bg-white/15 py-1 ring-2 ring-amber-300">
                <Wallet className="h-6 w-6" />
                <span className="mt-1.5 text-xs font-bold">Wallet</span>
                <span className="text-[9px] opacity-85">{lang === "ja" ? "0.00元" : "¥0.00"}</span>
              </div>
            </div>
            <div className="mt-3 rounded-lg bg-white p-2.5 text-[10px] text-slate-600">
              Me → <strong>Services</strong> → <strong className="text-[#07C160]">Wallet</strong>
            </div>
          </div>
        </div>
      );
    }
    if (stepIdx === 2) {
      return (
        <div className="flex h-full flex-col bg-slate-100">
          <div className="bg-white px-4 py-3 text-xs font-bold text-slate-900">Wallet → Cards</div>
          <div className="space-y-2.5 p-3">
            <div className="rounded-xl bg-gradient-to-r from-[#07C160] to-emerald-600 p-3.5 text-white">
              <div className="text-[10px] opacity-85">International Card Linked</div>
              <div className="mt-2 font-mono text-xs tracking-wider">5218 •••• •••• 3309</div>
              <div className="mt-2 text-[9px] opacity-80">Mastercard · Passport Verified ✓</div>
            </div>
            <div className="flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#07C160] bg-white py-2.5 text-xs font-bold text-[#07C160]">
              <Plus className="h-3.5 w-3.5" />
              {tr("Add a Bank Card", "添加银行卡 (Add a Card)", "カードを追加 (Add a Card)", "카드 추가 (Add a Card)")}
            </div>
          </div>
        </div>
      );
    }
    // Step 3: Authentic WeChat '+' Menu
    return (
      <div className="flex h-full flex-col bg-slate-100">
        <div className="flex items-center justify-between bg-slate-200/80 px-4 py-2.5 text-xs font-bold text-slate-900">
          <span>WeChat</span>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-white">
            <Plus className="h-3.5 w-3.5" />
          </span>
        </div>
        <div className="relative flex-1 p-3">
          {/* Authentic dark '+' dropdown menu */}
          <div className="ml-auto w-36 rounded-lg bg-slate-800 p-1.5 text-xs text-white shadow-lg">
            <div className="flex items-center gap-2 rounded px-2 py-1.5 opacity-60">
              <MessageCircle className="h-3.5 w-3.5" /> New Chat
            </div>
            <div className="flex items-center gap-2 rounded bg-[#07C160] px-2 py-1.5 font-bold">
              <ScanLine className="h-3.5 w-3.5" /> Scan
            </div>
            <div className="mt-1 flex items-center gap-2 rounded bg-[#07C160] px-2 py-1.5 font-bold">
              <QrCode className="h-3.5 w-3.5" /> Money
            </div>
          </div>
        </div>
      </div>
    );
  }

  // TENPAYGO SCREENS
  if (appId === "tenpaygo") {
    return (
      <div className="flex h-full flex-col bg-white">
        <div className="bg-gradient-to-r from-teal-600 to-emerald-600 px-4 py-4 text-white">
          <div className="text-[10px] uppercase tracking-wider opacity-80">
            {tr("Tencent · Foreign Visitor App", "腾讯 · 外籍游客专用", "テンセント公式・訪中旅行者向け", "텐센트 · 외국인 여행자 전용")}
          </div>
          <div className="mt-0.5 text-base font-bold">TenPayGo</div>
        </div>
        <div className="space-y-2.5 p-3.5">
          {stepIdx === 0 || stepIdx === 1 ? (
            <>
              <div className="rounded-lg border-2 border-teal-500 bg-teal-50/50 p-3">
                <div className="flex items-center gap-2 text-xs font-bold text-teal-900">
                  <Mail className="h-4 w-4 text-teal-600" />
                  {tr("Sign Up with Email Only", "仅用邮箱即可注册", "メールだけで登録OK", "이메일만으로 간편 가입")}
                </div>
                <div className="mt-1 text-[10px] text-teal-700">
                  {tr("No WeChat account · No +86 SIM", "无需微信账号 · 无需 +86 手机号", "WeChat不要・中国SIM不要", "위챗 계정·중국 유심 불필요")}
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-500">traveler@gmail.com</div>
              <div className="rounded-lg bg-teal-600 py-2 text-center text-xs font-semibold text-white">Continue</div>
            </>
          ) : stepIdx === 2 ? (
            <>
              <div className="rounded-lg bg-slate-900 px-3 py-2.5 text-center text-xs font-bold text-white"> Pay · Apple Pay</div>
              <div className="rounded-lg border border-teal-500 bg-teal-50/40 px-3 py-2.5 text-center text-xs font-semibold text-teal-900">
                Visa · Mastercard · Amex · JCB
              </div>
              <div className="text-center text-[10px] text-slate-400">
                {tr("International cards & partner e-wallets", "支持国际信用卡与合作海外钱包", "国際カード・提携ウォレット対応", "해외 카드 및 제휴 월렛 지원")}
              </div>
            </>
          ) : (
            <div className="grid grid-cols-2 gap-2 pt-1 text-center">
              <div className="rounded-xl border-2 border-teal-500 bg-teal-50/50 p-3">
                <ScanLine className="mx-auto h-6 w-6 text-teal-600" />
                <div className="mt-1.5 text-xs font-bold text-slate-900">Scan QR</div>
                <div className="text-[9px] text-slate-500">Weixin Pay Merchants</div>
              </div>
              <div className="rounded-xl border-2 border-teal-500 bg-teal-50/50 p-3">
                <QrCode className="mx-auto h-6 w-6 text-teal-600" />
                <div className="mt-1.5 text-xs font-bold text-slate-900">Pay Code</div>
                <div className="text-[9px] text-slate-500">Stores & Malls</div>
              </div>
              <div className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg bg-slate-100 py-2 text-[10px] font-medium text-slate-700">
                <Camera className="h-3.5 w-3.5 text-teal-600" /> AI Menu Translator · Transit
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // UNIONPAY NIHAO CHINA SCREENS
  return (
    <div className="flex h-full flex-col bg-white">
      <div className="bg-gradient-to-r from-[#C8102E] to-rose-700 px-4 py-4 text-white">
        <div className="text-[10px] uppercase tracking-wider opacity-85">
          {tr("China UnionPay Official", "中国银联官方", "中国銀聯公式アプリ", "중국 유니온페이 공식")}
        </div>
        <div className="mt-0.5 text-base font-bold">Nihao China · 你好中国</div>
      </div>
      <div className="space-y-2.5 p-3.5">
        {stepIdx <= 1 ? (
          <>
            <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-3 text-center">
              <div className="text-xs font-bold text-slate-900">UnionPay + Alipay + WeChat</div>
              <div className="mt-1 text-[10px] text-slate-600">
                {tr("One official app across all 3 QR networks", "一个 App 覆盖三大收款网络", "1つの公式アプリで3大QRをカバー", "공식 앱 하나로 3대 QR 모두 결제")}
              </div>
            </div>
            <div className="rounded-lg bg-[#C8102E] py-2 text-center text-xs font-semibold text-white">
              {tr("Sign in with Email / Apple ID", "邮箱 / Apple ID 注册", "メール／Apple IDで登録", "이메일 / Apple ID로 가입")}
            </div>
          </>
        ) : stepIdx === 2 ? (
          <>
            <div className="rounded-xl bg-gradient-to-br from-[#C8102E] to-slate-900 p-3 text-white">
              <div className="text-[9px] uppercase opacity-80">UnionPay Tour Balance</div>
              <div className="mt-2 text-lg font-bold">{lang === "ja" ? "1,000元" : "¥1,000.00"}</div>
              <div className="mt-1 text-[9px] opacity-80">Or link Visa / Mastercard directly</div>
            </div>
            <div className="text-center text-[10px] text-slate-500">
              {tr("Great fallback if home bank blocks QR scans", "外卡被银行风控时的最强兜底", "カード会社の決済制限時に頼れる予備手段", "카드사 해외 차단 시 든든한 비상 수단")}
            </div>
          </>
        ) : (
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="rounded-xl border-2 border-[#C8102E] bg-rose-50/40 p-3">
              <ScanLine className="mx-auto h-6 w-6 text-[#C8102E]" />
              <div className="mt-1 text-xs font-bold text-slate-900">3-in-1 Scan</div>
              <div className="text-[9px] text-slate-500">All Merchant QRs</div>
            </div>
            <div className="rounded-xl border-2 border-[#C8102E] bg-rose-50/40 p-3">
              <TrainFront className="mx-auto h-6 w-6 text-[#C8102E]" />
              <div className="mt-1 text-xs font-bold text-slate-900">43-City Metro</div>
              <div className="text-[9px] text-slate-500">Unified Transit QR</div>
            </div>
            <div className="col-span-2 rounded-lg bg-slate-100 py-1.5 text-[10px] font-medium text-slate-700">
              EN · JA · KO · AR · RU Voice Translator
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function PaymentSetupTutorial({ lang, startPart = 1 }: { lang: Lang; startPart?: number }) {
  const tr = (en: string, zh: string, ja: string, ko: string) => tx(t4(en, zh, ja, ko), lang);
  const [appId, setAppId] = useState<AppId>("alipay");
  const [stepIdx, setStepIdx] = useState<number>(0);
  const sc = useShowCard();

  const app = APPS.find((a) => a.id === appId) ?? APPS[0];
  const step = app.steps[stepIdx] ?? app.steps[0];

  const switchApp = (id: AppId) => {
    setAppId(id);
    setStepIdx(0);
  };

  const personalQrCard = {
    zh: "您好！外国银行卡绑定的支付宝/微信无法扫“个人收款码”，但我带了人民币现金，可以直接付现金吗？或者我给您现金、请您帮我转到余额可以吗？非常感谢！",
    pinyin: "Nínhǎo! Wàiguó yínhángkǎ bǎngdìng de Zhīfùbǎo/Wēixìn wúfǎ sǎo 'gèrén shōukuǎnmǎ', dàn wǒ dài le rénmínbì xiànjīn, kěyǐ zhíjiē fù xiànjīn ma? Fēicháng gǎnxiè!",
    meaning: tr(
      "Explain that foreign cards cannot pay personal QR codes and offer RMB cash instead",
      "向无法刷外卡的个人收款码摊主/司机说明并改付人民币现金",
      "海外カードでは個人QRに支払えない旨を伝え、人民元の現金払いを申し出るカード",
      "해외 카드로는 개인 QR 결제가 불가함을 알리고 위안화 현금 결제를 요청하는 카드"
    ),
  };

  return (
    <div className="space-y-10">
      {/* SECTION 1: 4 PAYMENT APPS DOWNLOAD & STEP-BY-STEP VISUAL TUTORIAL */}
      <div>
        <div className="mb-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
            <Smartphone className="h-3.5 w-3.5" />
            {tr(
              `PART ${startPart} · DOWNLOAD & BINDING TUTORIAL`,
              "第一部分 · 4 大支付 App 下载与绑卡图解教程",
              "ステップ1 · 決済アプリ導入＆カード登録ガイド",
              `PART ${startPart} · 결제 앱 다운로드 및 카드 등록 가이드`
            )}
          </span>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            {tr(
              "Step-by-Step Setup: Alipay, WeChat Pay, TenPayGo & UnionPay Nihao China",
              "分步图解教程：支付宝、微信支付、腾讯 TenPayGo 与银联「你好中国」",
              "画面つき設定手順：Alipay・WeChat Pay・TenPayGo・銀聯 Nihao China",
              "단계별 설정 가이드: 알리페이·위챗페이·TenPayGo·은련 Nihao China"
            )}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {tr(
              "Pick an app below to get official download links and walk through every screen before you fly. We recommend setting up Alipay + one backup (WeChat Pay, TenPayGo, or Nihao China).",
              "点击下方任意 App 查看官方下载入口与逐屏绑卡图解。建议出发前主装「支付宝」+ 至少 1 个备用工具（微信支付、腾讯 TenPayGo 或银联 Nihao China）。",
              "下のアプリを選ぶと、公式ダウンロードリンクと出発前の設定画面を確認できます。メインに「Alipay」、サブに1つ（WeChat Pay・TenPayGo・Nihao China）を入れておくのがおすすめです。",
              "아래에서 앱을 선택하면 공식 다운로드 링크와 출국 전 설정 화면을 한눈에 볼 수 있습니다. 메인으로 '알리페이' + 보조 앱 1개(위챗페이·TenPayGo·Nihao China)를 함께 준비하세요."
            )}
          </p>
        </div>

        {/* App Selector Tabs */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {APPS.map((a) => {
            const active = a.id === appId;
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => switchApp(a.id)}
                className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
                  active
                    ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-800 hover:border-slate-400"
                }`}
              >
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${active ? "bg-white/20 text-white" : a.badgeCls}`}>
                  {tx(a.badge, lang)}
                </span>
                <span className="mt-2 text-base font-bold">{a.name}</span>
                <span className={`text-xs ${active ? "text-slate-300" : "text-slate-500"}`}>{tx(a.zhName, lang)}</span>
              </button>
            );
          })}
        </div>

        {/* Active App Header & Download Links */}
        <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-bold text-slate-900">
                  {app.name}
                  {lang === "ja" ? (
                    <span className="text-base font-medium text-slate-500">（{tx(app.zhName, lang)}）</span>
                  ) : (
                    <>{" "}<span className="text-base font-medium text-slate-500">({tx(app.zhName, lang)})</span></>
                  )}
                </h3>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${app.badgeCls}`}>{tx(app.badge, lang)}</span>
              </div>
              <p className="mt-1 text-sm text-slate-600">{tx(app.tagline, lang)}</p>
              <p className="mt-1 text-xs text-slate-500">
                {tr("Official developer:", "核对官方开发者：", "公式提供元：", "공식 개발사:")}{" "}
                <span className="font-medium text-slate-700">{app.developer}</span>
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <a
                href={app.iosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-700"
              >
                <Download className="h-3.5 w-3.5" />
                App Store (iOS)
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>
              <a
                href={app.androidUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
              >
                <Download className="h-3.5 w-3.5" />
                Google Play (Android)
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>
            </div>
          </div>

          {/* Pros & Limit Strip */}
          <div className="mt-4 grid gap-3 border-t border-slate-200 pt-4 md:grid-cols-2">
            <ul className="space-y-1.5 text-xs text-slate-700">
              {app.pros.map((p, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{tx(p, lang)}</span>
                </li>
              ))}
            </ul>
            <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <div>
                <span className="font-semibold">
                  {tr("Important limit: ", "使用限制提醒：", "利用上の注意点：", "이용 시 주의: ")}
                </span>
                {tx(app.limits, lang)}
              </div>
            </div>
          </div>

          {/* Interactive Stepper + Clean Realistic Phone Screen */}
          <div className="mt-5 grid gap-5 lg:grid-cols-12">
            {/* Left: Step List */}
            <div className="space-y-2 lg:col-span-7">
              {app.steps.map((s, idx) => {
                const isCur = idx === stepIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setStepIdx(idx)}
                    className={`w-full rounded-xl border p-4 text-left transition-all ${
                      isCur
                        ? "border-red-500 bg-white shadow-sm ring-1 ring-red-100"
                        : "border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          isCur ? "bg-red-600 text-white" : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="font-bold text-slate-900">{tx(s.title, lang)}</span>
                    </div>
                    <p className="mt-2 pl-10 text-sm leading-relaxed text-slate-600">{tx(s.desc, lang)}</p>
                  </button>
                );
              })}
            </div>

            {/* Right: Clean Realistic Phone Frame */}
            <div className="flex flex-col items-center justify-center lg:col-span-5">
              <div className="flex w-full max-w-[276px] flex-col overflow-hidden rounded-[2.25rem] border-[7px] border-slate-900 bg-white shadow-xl">
                {/* Status Bar */}
                <div className="flex items-center justify-between bg-slate-900 px-5 py-2 text-[10px] font-medium text-white">
                  <span>9:41</span>
                  <span className="h-3.5 w-16 rounded-full bg-slate-800" />
                  <span>5G</span>
                </div>
                {/* Realistic Screen Content — tall smartphone aspect ratio with generous spacing */}
                <div className="flex min-h-[390px] flex-1 flex-col bg-white [&>*]:flex-1 [&>*]:py-5">
                  <RealisticAppScreen appId={app.id} stepIdx={stepIdx} lang={lang} />
                </div>
                {/* Bottom Tip Strip + iOS Home Indicator */}
                <div className="border-t border-slate-800 bg-slate-900 px-4 pb-3 pt-3 text-[11px] leading-relaxed text-slate-100">
                  <div>
                    <span className="font-bold text-amber-300">{tr("TIP: ", "提示：", "ポイント：", "팁: ")}</span>
                    {tx(step.callout, lang)}
                  </div>
                  <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-white/30" />
                </div>
              </div>

              {/* Prev / Next Step Controls */}
              <div className="mt-3 flex items-center gap-3">
                <button
                  type="button"
                  disabled={stepIdx === 0}
                  onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  {tr("Prev", "上一步", "前へ", "이전")}
                </button>
                <span className="text-xs font-medium text-slate-500">
                  {stepIdx + 1} / {app.steps.length}
                </span>
                <button
                  type="button"
                  disabled={stepIdx === app.steps.length - 1}
                  onClick={() => setStepIdx((i) => Math.min(app.steps.length - 1, i + 1))}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700 disabled:opacity-40"
                >
                  {tr("Next", "下一步", "次へ", "다음")}
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: 3 REAL-WORLD QR PAYMENT SCENARIOS IN CHINA */}
      <div className="border-t border-slate-200 pt-8">
        <div className="mb-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
            <ShieldCheck className="h-3.5 w-3.5" />
            {tr(
              `PART ${startPart + 1} · HOW TO PAY AT THE COUNTER`,
              "第二部分 · 现场扫码支付的 3 种情况与一眼区分法",
              "ステップ2 · レジでのQR決済3パターン見分け方",
              `PART ${startPart + 1} · 현장 QR 결제 3가지 상황 한눈에 구분하기`
            )}
          </span>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            {tr(
              "3 QR Payment Scenarios in China (And How to Tell Them Apart Instantly)",
              "中国现场付款的 3 种二维码场景（如何 1 秒区分）",
              "中国のQR決済3パターン（1秒で見分けるコツ）",
              "중국 현장 QR 결제 3가지 유형 (1초 만에 구분하는 법)"
            )}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {tr(
              "Quick rule of thumb: if you see a barcode scanner gun or little white scanner box → show YOUR code. If you see a printed QR stand on the counter → YOU scan it. If it's a personal avatar QR → use cash!",
              "1 秒区分口诀：看到收银台有「扫码枪 / 小白扫码盒」→ 亮你的付款码；看到桌上/柜台立着「收款二维码牌」→ 你扫商家码；看到是「个人头像二维码」→ 外卡大概率扫不了，改付现金！",
              "覚え方は簡単：レジにバーコードリーダーや読み取り端末がある → 自分のQRを提示。レジ横に印刷されたQRスタンドがある → 自分でスキャン。個人アイコン入りのQR → 現金で支払う！",
              "쉬운 구분법: 계산대에 바코드 스캐너나 작은 스캔 박스가 보이면 → 내 결제 코드 제시! 카운터에 인쇄된 QR 판이 놓여 있으면 → 내가 직접 스캔! 개인 프로필 사진이 있는 QR이면 → 현금 결제!"
            )}
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {/* Scenario 1: You Scan Merchant QR */}
          <div className="flex flex-col rounded-2xl border border-blue-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-700">
                {tr("Scenario 1 · You Scan", "情况 1 · 主动扫商家码", "パターン 1 · 自分でスキャン", "유형 1 · 내가 직접 스캔")}
              </span>
              <ScanLine className="h-5 w-5 text-blue-600" />
            </div>

            <div className="my-4 flex items-center justify-center gap-3 rounded-xl bg-blue-50/70 p-4 text-center">
              <div className="rounded-lg border border-blue-300 bg-white px-3 py-2">
                <ScanLine className="mx-auto h-5 w-5 text-blue-600" />
                <div className="mt-1 text-[11px] font-bold text-slate-800">{tr("Tap Scan", "你点扫一扫", "Scanをタップ", "스캔 누르기")}</div>
              </div>
              <ChevronRight className="h-5 w-5 text-blue-500" />
              <div className="rounded-lg border-2 border-blue-500 bg-white px-3 py-2">
                <QrCode className="mx-auto h-5 w-5 text-blue-700" />
                <div className="mt-1 text-[11px] font-bold text-blue-700">{tr("Counter QR", "桌牌商家码", "店頭QR", "매장 QR 판")}</div>
              </div>
            </div>

            <h3 className="text-lg font-bold text-slate-900">
              {tr("You Scan the Merchant's QR Code", "游客主动扫商家的收款码", "お店のQRコードを自分で読み取る", "매장 QR 코드를 직접 스캔하기")}
            </h3>
            <ul className="mt-3 flex-1 space-y-2 text-sm text-slate-600">
              <li>
                <strong className="text-slate-800">{tr("How to spot it: ", "怎么区分：", "見分け方：", "구분 방법: ")}</strong>
                {tr(
                  "A printed plastic stand or sticker on the counter/wall (blue Alipay, green WeChat, or multi-app aggregate QR), with NO scanner gun.",
                  "柜台或墙上立着一块印好的静态二维码牌子（蓝色支付宝/绿色微信/聚合码），收银台没有扫码枪。",
                  "カウンターや壁に青いAlipay・緑のWeChat・共通QRのスタンドやシールが貼ってあり、レジにスキャナーがありません。",
                  "카운터나 벽에 파란 알리페이·초록 위챗·통합 QR 거치대나 스티커가 놓여 있고, 계산대에 스캐너가 없습니다."
                )}
              </li>
              <li>
                <strong className="text-slate-800">{tr("Common places: ", "常见场景：", "よくある場所：", "주요 장소: ")}</strong>
                {tr(
                  "Small restaurants, noodle shops, cafés, taxis, markets.",
                  "小餐馆、面馆、咖啡店、出租车、街头小吃店。",
                  "街の食堂、麺屋、カフェ、タクシー、市場や屋台など。",
                  "동네 식당, 국숫집, 카페, 택시, 시장 및 간식 가게 등."
                )}
              </li>
              <li>
                <strong className="text-slate-800">{tr("How to pay: ", "操作步骤：", "支払い手順：", "결제 방법: ")}</strong>
                {tr(
                  "Tap 'Scan' → scan the stand → type the RMB amount yourself → show the screen to staff to confirm the number → pay.",
                  "点「扫一扫（Scan）」→ 对准牌子扫 → 自己输入人民币金额 → 给店员看一眼确认数字 → 确认付款。",
                  "「Scan」でQRを読み取り、人民元の金額を自分で入力。画面を店員に見せて金額を確認してもらってから決済します。",
                  "'Scan'으로 QR을 찍고 위안화 금액을 직접 입력한 뒤, 직원에게 화면을 보여 금액을 확인받고 결제하세요."
                )}
              </li>
            </ul>
          </div>

          {/* Scenario 2: Merchant Scans Your Code */}
          <div className="flex flex-col rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                {tr("Scenario 2 · They Scan You", "情况 2 · 商家扫你的码", "パターン 2 · 店員がスキャン", "유형 2 · 직원이 내 코드 스캔")}
              </span>
              <QrCode className="h-5 w-5 text-emerald-600" />
            </div>

            <div className="my-4 flex items-center justify-center gap-3 rounded-xl bg-emerald-50/70 p-4 text-center">
              <div className="rounded-lg border-2 border-emerald-500 bg-white px-3 py-2">
                <QrCode className="mx-auto h-5 w-5 text-emerald-600" />
                <div className="mt-1 text-[11px] font-bold text-slate-800">{tr("Pay Code", "亮出付款码", "支払いコード", "내 결제 코드")}</div>
              </div>
              <ChevronLeft className="h-5 w-5 text-emerald-500" />
              <div className="rounded-lg border border-emerald-300 bg-white px-3 py-2">
                <ScanLine className="mx-auto h-5 w-5 text-emerald-700" />
                <div className="mt-1 text-[11px] font-bold text-emerald-700">{tr("Scanner Gun", "收银扫码枪", "レジスキャナー", "계산대 스캐너")}</div>
              </div>
            </div>

            <h3 className="text-lg font-bold text-slate-900">
              {tr("Cashier Scans Your Payment Code", "商家用扫码枪/扫码盒扫你的付款码", "自分の支払いコードをレジで提示する", "직원이 스캐너로 내 결제 코드 스캔")}
            </h3>
            <ul className="mt-3 flex-1 space-y-2 text-sm text-slate-600">
              <li>
                <strong className="text-slate-800">{tr("How to spot it: ", "怎么区分：", "見分け方：", "구분 방법: ")}</strong>
                {tr(
                  "The cashier holds a handheld barcode scanner gun or points at a small white/black counter scanner box.",
                  "收银员拿着手持扫码枪，或指着柜台上的白色/黑色正方形扫码盒子。",
                  "店員がハンディスキャナーを持っている、またはレジ前に四角い白・黒の読み取り端末が置かれています。",
                  "직원이 핸드 스캐너를 들고 있거나, 계산대 위의 흰색·검은색 사각형 스캔 박스를 가리킵니다."
                )}
              </li>
              <li>
                <strong className="text-slate-800">{tr("Common places: ", "常见场景：", "よくある場所：", "주요 장소: ")}</strong>
                {tr(
                  "7-Eleven, FamilyMart, Lawson, supermarkets, chain stores, malls, pharmacies.",
                  "7-Eleven/全家/罗森便利店、大型超市、连锁品牌、商场专柜、药店。",
                  "セブン-イレブン・ファミマ・ローソン、スーパー、チェーン店、ショッピングモール、薬局など。",
                  "세븐일레븐·패밀리마트·로손 편의점, 대형 마트, 프랜차이즈, 쇼핑몰, 약국 등."
                )}
              </li>
              <li>
                <strong className="text-slate-800">{tr("How to pay: ", "操作步骤：", "支払い手順：", "결제 방법: ")}</strong>
                {tr(
                  "Tap 'Pay/Receive' (Alipay) or 'Money' (WeChat) → hold your barcode/QR toward the scanner → hear a beep — done! No need to type any amount.",
                  "点「收付款（Pay/Receive）」或微信「付款码（Money）」→ 把手机亮给扫码枪/扫码盒 → 滴一声自动扣款，无需自己输金额。",
                  "Alipayの「Pay/Receive」またはWeChatの「Money」を開いて画面をかざすだけ。ピッと鳴れば自動で決済完了（金額入力は不要）。",
                  "알리페이 'Pay/Receive' 또는 위챗 'Money'를 열어 바코드/QR을 스캐너에 대세요. '삐' 소리가 나면 금액 입력 없이 자동 결제 완료!"
                )}
              </li>
            </ul>
          </div>

          {/* Scenario 3: Personal QR Code Warning -> Carry Cash! */}
          <div className="flex flex-col rounded-2xl border-2 border-red-300 bg-red-50/40 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-red-600 px-2.5 py-0.5 text-xs font-bold text-white">
                {tr("Scenario 3 · Personal QR Trap", "情况 3 · 个人收款码（需备现金）", "パターン 3 · 個人QR（現金必須）", "유형 3 · 개인 QR (현금 필수)")}
              </span>
              <Banknote className="h-5 w-5 text-red-600" />
            </div>

            <div className="my-4 flex items-center justify-center gap-3 rounded-xl bg-red-100/70 p-4 text-center">
              <div className="rounded-lg border border-red-300 bg-white px-3 py-2">
                <AlertTriangle className="mx-auto h-5 w-5 text-red-600" />
                <div className="mt-1 text-[11px] font-bold text-red-700">{tr("Personal QR", "个人头像码", "個人アイコンQR", "개인 프로필 QR")}</div>
              </div>
              <span className="text-base font-bold text-red-600">→</span>
              <div className="rounded-lg border-2 border-emerald-600 bg-white px-3 py-2">
                <Banknote className="mx-auto h-5 w-5 text-emerald-600" />
                <div className="mt-1 text-[11px] font-bold text-emerald-700">
                  {lang === "ja" ? "300〜500元" : "¥300–500"}
                </div>
              </div>
            </div>

            <h3 className="text-lg font-bold text-red-900">
              {tr(
                "Personal QR Codes Often Reject Foreign Cards!",
                "个人支付宝/微信收款码无法用外卡扫码！",
                "個人QRコードは海外カードで決済できません！",
                "개인 알리페이·위챗 QR 코드는 해외 카드 결제가 막혀 있습니다!"
              )}
            </h3>
            <ul className="mt-3 flex-1 space-y-2 text-sm text-slate-700">
              <li>
                <strong className="text-slate-900">{tr("How to spot it: ", "怎么区分：", "見分け方：", "구분 방법: ")}</strong>
                {tr(
                  "The QR has a person's profile photo in the center or shows a personal nickname rather than a registered business name — often shown on a driver's or vendor's own phone.",
                  "二维码正中间是个人微信/支付宝头像，或显示私人昵称而非正规商户名（常见于摊主/包车司机用自己手机亮出的收款码）。",
                  "QR中央に個人のアイコン写真が入っている、または店名ではなく個人ニックネームが表示されるもの（屋台や個人ドライバーがスマホ画面で見せるQRに多い）。",
                  "QR 중앙에 개인 프로필 사진이 있거나 정식 상호 대신 개인 닉네임이 표시되는 경우(노점상이나 개인 기사가 본인 휴대폰으로 보여주는 QR)."
                )}
              </li>
              <li>
                <strong className="text-slate-900">{tr("Why it fails: ", "为什么付不了：", "払えない理由：", "결제가 안 되는 이유: ")}</strong>
                {tr(
                  "Regulations block foreign credit/debit cards from personal P2P transfers. Scanning it triggers 'International cards not supported for this transaction'.",
                  "监管规定境外银行卡仅支持商户消费，不能用于个人转账。扫码时会直接弹窗报错“不支持使用国际银行卡”。",
                  "規制により、海外カードは店舗決済専用で個人間送金に使えません。スキャンすると「国際カード非対応」のエラーが表示されます。",
                  "규정상 해외 카드는 가맹점 결제만 가능하고 개인 송금은 제한됩니다. 스캔 시 '해외 카드 미지원' 오류가 뜹니다."
                )}
              </li>
              <li>
                <strong className="text-red-800">{tr("Always carry ¥300–¥500 cash: ", "务必随身备 ¥300–¥500 现金：", "現金300〜500元を必ず携行：", "현금 300~500위안을 꼭 챙기세요: ")}</strong>
                {tr(
                  "Cash solves this immediately (street snacks, bamboo rafts, local markets, private drivers). Or hand cash to your hotel front desk and ask them to transfer the same RMB into your verified Alipay/WeChat Balance.",
                  "街边小吃、菜市场、景区竹筏、个体包车遇个人码直接给现金最省事；或请酒店前台收你现金、转等额人民币到你已实名认证的支付宝/微信“余额”，有了本地余额就能扫一切个人码。",
                  "屋台・市場・個人送迎などは現金払いが一番確実です。またはホテルのフロントに現金を渡し、本人確認済みのAlipay／WeChat残高へ同額を送金してもらえば、残高から個人QRへも支払えます。",
                  "길거리 음식, 재래시장, 개인 차량 등에서는 현금이 가장 확실합니다. 또는 호텔 프런트에 현금을 드리고 실명 인증된 내 알리페이·위챗 '잔액'으로 송금받으면 개인 QR도 결제할 수 있습니다."
                )}
              </li>
            </ul>

            <button
              type="button"
              onClick={() => sc.show(personalQrCard)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-red-700"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              {tr(
                "Show Chinese Cash-Payment Card",
                "全屏展示「个人码改付现金」中文沟通卡",
                "中国語「現金で支払います」カードを表示",
                "중국어 '현금으로 결제할게요' 카드 보기"
              )}
            </button>
          </div>
        </div>
      </div>

      <ShowCard content={sc.content} close={sc.close} lang={lang} />
    </div>
  );
}
