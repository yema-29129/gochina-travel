import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "bubble-tea-coffee",
  category: "food",
  icon: "food",
  title: t4(
    "Ordering Bubble Tea & Coffee in China: Chains, Ice & Sugar Guide",
    "中国奶茶与咖啡点单指南：必喝连锁、冰量与甜度词典",
    "中国のタピオカ・ティードリンク＆カフェ注文ガイド：人気チェーン・氷と甘さの選び方",
    "중국 밀크티 & 커피 주문 가이드: 필수 브랜드, 얼음·당도 선택법"
  ),
  seoTitle: t4(
    "How to Order Bubble Tea & Coffee in China: Luckin, CHAGEE, HEYTEA & MIXUE (2026)",
    "中国奶茶咖啡点单攻略：瑞幸、霸王茶姬、喜茶、蜜雪冰城冰量甜度全表（2026）",
    "中国の瑞幸コーヒー・覇王茶姫・喜茶・蜜雪氷城の注文方法と氷・甘さ用語集（2026年版）",
    "중국 루이싱 커피·차지(CHAGEE)·헤이티·미쉐빙청 주문법 & 얼음·당도 완벽 정리 (2026)"
  ),
  summary: t4(
    "How to order at Luckin Coffee, CHAGEE, HEYTEA and MIXUE via mini-programs, with the full Chinese ice and sweetness dictionary and a tap-to-show order card.",
    "教你在瑞幸、霸王茶姬、喜茶、蜜雪冰城用小程序点单，附完整中英冰量甜度对照表与一键全屏点单卡。",
    "瑞幸コーヒー・覇王茶姫・喜茶・蜜雪氷城をアリペイ・WeChatミニプログラムで注文する手順と、氷の量・甘さの中国語用語集＆見せるだけ注文カードをまとめました。",
    "루이싱 커피, 차지(CHAGEE), 헤이티, 미쉐빙청 미니프로그램 주문법부터 얼음·당도 중국어 표현, 카운터에서 바로 보여주는 주문 카드까지 한 번에 정리했습니다."
  ),
  updated: "2026-11-24",
  readMin: 5,
  keyPoints: [
    t4(
      "Four must-try chains: Luckin Coffee (Coconut Latte), CHAGEE (Jasmine Green Milk Tea), HEYTEA (Juicy Grape), and MIXUE (¥4 Lemonade).",
      "四大必打卡连锁：瑞幸咖啡（生椰拿铁）、霸王茶姬（伯牙绝弦茉莉奶绿）、喜茶（多肉葡萄）、蜜雪冰城（4 元柠檬水）。",
      "必飲の4大チェーン：瑞幸コーヒー（生椰拿鉄）、覇王茶姫（伯牙絶弦・ジャスミンミルクティー）、喜茶（多肉葡萄）、蜜雪氷城（4元レモネード）。",
      "꼭 마셔봐야 할 4대 브랜드: 루이싱 커피(코코넛 라떼), 차지/패왕차희(자스민 밀크티), 헤이티(포도 스무디), 미쉐빙청(4위안 레모네이드)."
    ),
    t4(
      "Almost all Chinese tea and coffee chains expect you to order ahead on an Alipay or WeChat mini-program and pick up by number.",
      "几乎所有中国茶饮和咖啡连锁都需要用支付宝或微信小程序点单自取，按取餐号领杯。",
      "中国のティードリンク＆カフェチェーンはほぼすべてアリペイ／WeChatのミニプログラムで事前注文し、受取番号でピックアップする方式です。",
      "중국 대부분의 밀크티·커피 체인점은 알리페이나 위챗 미니프로그램으로 선주문한 뒤 픽업 번호로 수령하는 방식입니다."
    ),
    t4(
      "Go for 少冰 (Less Ice) and 三分糖 (30% Sugar) or 五分糖 (50% Sugar) so you do not end up with a boiling hot, 100% sugar drink.",
      "推荐选“少冰”搭配“三分糖”或“五分糖”，避免看不懂选项误点出一杯滚烫的全糖饮品。",
      "迷ったら「少冰（氷少なめ）」＋「三分糖（甘さ30％）」または「五分糖（甘さ50％）」が鉄板。うっかり熱々の激甘ドリンクを注文してしまう失敗を防げます。",
      "메뉴가 헷갈릴 땐 '少冰(얼음 적게)' + '三分糖(당도 30%)' 또는 '五分糖(당도 50%)'을 고르면 실패하지 않습니다."
    ),
    t4(
      "In a hurry? Show our full-screen Chinese order card at the counter and staff will help you place the order.",
      "赶时间时，直接把全屏中文点单卡给店员看，对方通常都会热心帮你点好。",
      "急いでいるときは、下の全画面中国語注文カードをスタッフに見せれば親切にサポートしてくれます。",
      "시간이 없거나 주문이 어려울 땐 아래 전체 화면 중국어 주문 카드를 직원에게 보여주면 친절히 도와줍니다."
    ),
  ],
  sections: [
    {
      id: "iconic-chains",
      heading: t4(
        "Four iconic Chinese coffee & tea chains to try",
        "来中国必打卡的四大国民咖啡与茶饮",
        "中国旅行で外せない4大国民カフェ＆ティーチェーン",
        "중국 여행에서 꼭 마셔야 할 4대 국민 커피 & 밀크티"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "China's modern tea and coffee scene is fast, creative and surprisingly cheap compared with Europe or North America. You will see these four brands on almost every shopping street and mall floor.",
            "中国的新中式茶饮和连锁咖啡出杯极快、创意十足，价格比欧美便宜得多。几乎每条商业街和商场里都能看到这四个品牌。",
            "中国の最新ティー＆カフェ文化は提供がスピーディーで独創的、しかも日本や欧米と比べて驚くほどリーズナブル。どの繁華街やショッピングモールでも必ず見かける定番4ブランドを押さえておきましょう。",
            "중국의 최신 밀크티와 커피 문화는 제조가 빠르고 메뉴가 다채로우며 가격도 한국이나 서구권보다 훨씬 저렴합니다. 번화가와 쇼핑몰마다 자리 잡은 대표 4대 브랜드를 소개합니다."
          ),
        },
        {
          type: "table",
          head: [
            t4("Brand", "品牌", "ブランド", "브랜드"),
            t4("Signature Drink", "招牌必点", "定番おすすめメニュー", "시그니처 메뉴"),
            t4("Typical Price", "参考价格", "価格の目安", "평균 가격"),
            t4("What to Expect", "风味特点", "味わいの特徴", "맛과 특징"),
          ],
          rows: [
            [
              t4("Luckin Coffee (瑞幸咖啡)", "瑞幸咖啡（Luckin Coffee）", "瑞幸コーヒー（Luckin Coffee）", "루이싱 커피 (瑞幸咖啡)"),
              t4("Coconut Latte (生椰拿铁)", "生椰拿铁（Coconut Latte）", "生椰拿鉄（生ココナッツラテ）", "코코넛 라떼 (生椰拿铁)"),
              "¥9.9–19",
              t4(
                "Rich espresso poured over chilled sweet coconut milk—China's most famous coffee order.",
                "浓郁浓缩咖啡搭配冰爽生椰乳，中国知名度最高的爆款咖啡。",
                "香り高いエスプレッソに冷たい生ココナッツミルクを合わせた、中国で最も有名な大ヒットドリンク。",
                "진한 에스프레소에 시원하고 달콤한 생코코넛 밀크를 더한 중국 최고의 국민 인기 커피."
              ),
            ],
            [
              t4("CHAGEE (霸王茶姬)", "霸王茶姬（CHAGEE）", "覇王茶姫（CHAGEE）", "차지 / 패왕차희 (霸王茶姬)"),
              t4("BO·YA Jasmine Green Milk Tea (伯牙绝弦)", "伯牙绝弦（茉莉奶绿）", "伯牙絶弦（ジャスミン緑茶ミルクティー）", "보야절현 / 자스민 밀크티 (伯牙绝弦)"),
              "¥16–20",
              t4(
                "Fragrant freshly brewed jasmine green tea with light milk; no heavy toppings, clean finish.",
                "现泡茉莉绿茶配清爽鲜奶，不加厚重小料，茶香清雅顺口。",
                "淹れたてのジャスミン緑茶に軽やかなミルクを合わせた一杯。タピオカ等のトッピングなしで茶葉の香りとすっきりした後味を楽しめます。",
                "갓 우린 자스민 녹차에 깔끔한 생우유를 블렌딩한 프리미엄 밀크티. 펄 등 토핑 없이 향긋하고 산뜻한 목넘김이 특징입니다."
              ),
            ],
            [
              t4("HEYTEA (喜茶)", "喜茶（HEYTEA）", "喜茶（HEYTEA）", "헤이티 (喜茶)"),
              t4("Succulent / Juicy Grape (多肉葡萄)", "多肉葡萄（Juicy Grape）", "多肉葡萄（ジューシーグレープ）", "포도 스무디 (多肉葡萄)"),
              "¥18–22",
              t4(
                "Freshly peeled grape slush with green tea base and optional cheese foam.",
                "手剥新鲜葡萄果肉冰沙配绿茶底，可选加芝士奶盖。",
                "手むきのフレッシュぶどう果肉をたっぷり使った緑茶ベースのスラッシー。名物の濃厚チーズフォーム追加もおすすめ。",
                "손으로 직접 깐 생포도 과육을 듬뿍 넣은 녹차 베이스 스무디. 취향에 따라 시그니처 치즈폼을 추가할 수 있습니다."
              ),
            ],
            [
              t4("MIXUE (蜜雪冰城)", "蜜雪冰城（MIXUE）", "蜜雪氷城（MIXUE）", "미쉐빙청 (蜜雪冰城)"),
              t4("Fresh Lemonade (冰鲜柠檬水)", "冰鲜柠檬水（Lemonade）", "氷鮮レモネード（冰鲜柠檬水）", "아이스 레모네이드 (冰鲜柠檬水)"),
              "¥4",
              t4(
                "Iconic snowman mascot; ¥4 (about US$0.55) fresh-squeezed lemonade and ¥2–3 soft serve.",
                "标志性雪王吉祥物；4 元（约 0.55 美元）现捣柠檬水和 2–3 元冰淇淋。",
                "雪だるまのキャラクターが目印。1杯4元（約85円）のフレッシュレモネードや2〜3元のソフトクリームで圧倒的コスパを誇ります。",
                "귀여운 눈사람 마스코트가 트레이드마크. 4위안(약 800원)짜리 생레몬 레모네이드와 2~3위안 소프트아이스크림으로 가성비 끝판왕입니다."
              ),
            ],
          ],
        },
      ],
    },
    {
      id: "luckin-coffee-guide",
      heading: t4(
        "How to order Luckin Coffee in China as a foreigner",
        "外国游客怎么点瑞幸咖啡（Luckin Coffee）？保姆级 4 步教程",
        "外国人旅行者向け：瑞幸コーヒー（Luckin Coffee）の注文方法4ステップ",
        "외국인 여행객을 위한 루이싱 커피(Luckin Coffee) 주문 4단계 가이드"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Luckin Coffee (瑞幸咖啡) has 20,000+ stores across China and does NOT accept cash or traditional counter ordering — every drink is ordered via mini-program and picked up from the shelf by a 4-digit code. You do not need a +86 Chinese phone number.",
            "瑞幸咖啡在全国有超过 2 万家门店，但不支持现金或传统柜台人工点单——全部通过小程序下单、凭 4 位取餐码到台面自取，且不需要中国 +86 手机号。",
            "中国全土に2万店舗以上を展開する瑞幸コーヒーは、現金払い・レジでの口頭注文に一切対応していません。すべてミニプログラムから注文し、4桁の番号で棚から受け取るシステムですが、中国の+86電話番号は不要です。",
            "중국 전역에 2만 개 이상의 매장을 둔 루이싱 커피는 현금 결제나 카운터 직접 주문을 받지 않습니다. 모든 주문은 미니프로그램으로 진행하고 4자리 번호로 픽업하는 방식이며, 중국(+86) 전화번호 없이도 이용할 수 있습니다."
          ),
        },
        {
          type: "steps",
          items: [
            t4(
              "Open Alipay or WeChat, search “Luckin Coffee” (or “瑞幸咖啡”), and open the official mini-program — or scan the store's counter QR code. Allow location access so it auto-selects the store in front of you.",
              "打开支付宝或微信，搜索“瑞幸咖啡（Luckin Coffee）”进入官方小程序，或直接扫门店台面二维码；允许定位自动匹配当前门店。",
              "アリペイまたはWeChatで「瑞幸咖啡（Luckin Coffee）」を検索して公式ミニプログラムを開くか、店頭カウンターのQRコードをスキャン。位置情報を許可すると目の前の店舗が自動選択されます。",
              "알리페이나 위챗에서 '瑞幸咖啡(Luckin Coffee)'를 검색해 공식 미니프로그램을 열거나 매장 카운터 QR을 스캔하세요. 위치 권한을 허용하면 눈앞의 매장이 자동 선택됩니다."
            ),
            t4(
              "Claim the ¥9.9 new-user coupon (新人 9.9 元券) that pops up on the home banner or under “Coupons / 优惠券” before checkout — it cuts most lattes to ¥9.9 (~US$1.35).",
              "结账前记得领首页弹窗或“优惠券”里的 9.9 元新人券/每周 9.9 元券，大多数招牌拿铁立减至 9.9 元（约 1.35 美元）。",
              "決済前にトップバナーや「优惠券（クーポン）」から9.9元初回クーポン・毎週9.9元クーポンを取得しましょう。定番ラテの大半が9.9元（約210円）になります。",
              "결제 전 홈 배너나 '쿠폰(优惠券)' 탭에서 9.9위안 신규·주간 쿠폰을 꼭 받으세요. 대부분의 시그니처 라떼를 9.9위안(약 1,900원)에 마실 수 있습니다."
            ),
            t4(
              "Pick a signature drink: Raw Coconut Latte (生椰拿铁 — #1 bestseller, dairy-free coconut milk), Velvet Latte (丝绒拿铁 — silky Hokkaido-style milk), or Orange Americano (橙C美式). Choose 少冰 (Less Ice) and 不另外加糖 (0% Added Sugar) or 微糖 (Light Sweet).",
              "选招牌单品：生椰拿铁（Coconut Latte，销量第一且不含牛奶）、丝绒拿铁（Velvet Latte，丝滑奶香）或橙C美式；温度选“少冰/热”，甜度选“不另外加糖”或“微糖”。",
              "定番メニューを選択：生椰拿鉄（人気No.1・乳製品不使用のココナッツミルク）、絲絨拿鉄（なめらかなミルク感）、橙C美式（オレンジアメリカーノ）など。氷は「少冰」、甘さは「不另外加糖（無加糖）」か「微糖」がおすすめです。",
              "인기 메뉴를 고르세요: 코코넛 라떼(生椰拿铁, 판매 1위·우유 미함유), 벨벳 라떼(丝绒拿铁, 부드러운 우유 풍미), 오렌지 아메리카노(橙C美式). 얼음은 '少冰(적게)', 당도는 '不另外加糖(설탕 추가 없음)'이나 '微糖(약간 달게)'을 추천합니다."
            ),
            t4(
              "Pay with your linked foreign Visa/Mastercard inside Alipay/WeChat. Wait 2–4 minutes until your 4-digit pickup code (取餐码) flashes on the screen or in the mini-program, then grab your cup from the counter.",
              "直接用支付宝/微信已绑定的外卡付款，等待 2–4 分钟看到叫号屏或小程序提示你的 4 位取餐码完成，直接到取餐台拿杯即可。",
              "アリペイ／WeChatに紐付けた日本のクレジットカードで決済します。2〜4分ほど待ち、店頭モニターかアプリ画面に4桁の受取番号（取餐码）が表示されたらカウンターから受け取ります。",
              "알리페이·위챗에 등록한 해외 카드로 결제합니다. 2~4분 후 매장 모니터나 미니프로그램에 4자리 픽업 번호(取餐码)가 뜨면 픽업대에서 음료를 가져가면 됩니다."
            ),
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: t4(
            "Best Luckin order for first-timers",
            "首次打卡瑞幸推荐点法",
            "初めての瑞幸コーヒーにおすすめの鉄板カスタム",
            "루이싱 커피 첫 방문 시 실패 없는 추천 조합"
          ),
          text: t4(
            "Order an Iced Raw Coconut Latte (冰生椰拿铁) with 不另外加糖 (0% added sugar) — the coconut milk is already naturally lightly sweet, so 0% added sugar tastes perfectly balanced.",
            "首推“冰生椰拿铁 + 不另外加糖”——生椰乳本身自带清甜，不另外加糖的甜度最平衡顺口。",
            "まずは「アイス生椰拿鉄＋不另外加糖（砂糖追加なし）」一択！生ココナッツミルク自体に自然な甘みがあるため、無加糖がいちばんバランスの良い美味しさです。",
            "'아이스 생코코넛 라떼(冰生椰拿铁) + 설탕 추가 없음(不另外加糖)'을 강력 추천합니다. 코코넛 밀크 자체에 은은한 단맛이 있어 추가 당도 없이 마실 때 밸런스가 가장 완벽합니다."
          ),
        },
      ],
    },
    {
      id: "mini-program-ordering",
      heading: t4(
        "How mini-program ordering works",
        "小程序点单怎么操作",
        "ミニプログラム注文の基本ステップ",
        "미니프로그램 주문 기본 방법"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "These chains are virtually 100% mini-program pickup. Walking up to the counter without scanning often results in staff pointing you to the QR code on the counter or wall.",
            "这些茶饮和咖啡连锁几乎 100% 采用小程序点单自取。直接走到吧台点单时，店员往往会指着台面或墙上的二维码让你扫码。",
            "中国のティー・カフェチェーンはほぼ100％モバイルオーダー制です。そのままレジへ行っても、カウンターや壁のQRコードを案内されることがほとんどです。",
            "이 브랜드들은 거의 100% 미니프로그램 주문·픽업 방식입니다. 카운터로 바로 가더라도 직원이 테이블이나 벽면의 QR코드를 스캔하라고 안내하는 경우가 대부분입니다."
          ),
        },
        {
          type: "steps",
          items: [
            t4(
              "Scan the store QR code using Alipay or WeChat (or search the brand name inside Alipay/WeChat to order while walking toward the store).",
              "用支付宝或微信扫描店内二维码（也可提前在支付宝/微信里搜品牌名边走边点）。",
              "アリペイまたはWeChatで店頭のQRコードをスキャンします（向かっている途中にアプリ内でブランド名を検索して事前注文することも可能）。",
              "알리페이나 위챗으로 매장 QR코드를 스캔하세요(매장으로 걸어가면서 앱 내 브랜드명을 검색해 미리 주문할 수도 있습니다)."
            ),
            t4(
              "Turn on built-in translation (Alipay's Translate button or WeChat's '...' → Translate) to read the drink names.",
              "打开内置翻译（支付宝悬浮“翻译”按钮，或微信右上角“...”→“翻译”）查看饮品名。",
              "アプリ内蔵の翻訳機能（アリペイの翻訳ボタン、WeChat右上の「…」→「翻訳」）をオンにするとメニュー名が簡単に読めます。",
              "앱 내장 번역 기능(알리페이 번역 버튼 또는 위챗 우측 상단 '…' → 번역)을 켜면 메뉴 이름을 쉽게 확인할 수 있습니다."
            ),
            t4(
              "Pick your temperature and sweetness using the exact Chinese terms in the table below so you don't accidentally order a scalding hot, 100% sugar fruit tea.",
              "对照下表的中文词选好温度和甜度，避免误点出一杯滚烫的全糖果茶。",
              "下の対照表を見ながら温度と甘さの中国語表記を選びましょう。うっかり激甘・熱々のフルーツティーを頼んでしまうミスを防げます。",
              "아래 표의 중국어 표현을 참고해 온도와 당도를 선택하세요. 실수로 뜨겁고 엄청나게 단 과일티를 주문하는 일을 막아줍니다."
            ),
            t4(
              "Pay with your linked card, watch the pickup screen for your order number (取餐号), and grab your drink from the pickup counter.",
              "用绑好的卡付款，盯着叫号屏看你的取餐号，到取餐台拿杯即可。",
              "登録済みカードで決済し、店頭モニターに自分の受取番号（取餐号）が表示されたらカウンターで受け取れば完了です。",
              "연결된 카드로 결제한 뒤 픽업 화면에 내 주문 번호(取餐号)가 뜨면 픽업대에서 음료를 받으면 됩니다."
            ),
          ],
        },
        { type: "ad" },
      ],
    },
    {
      id: "ice-sugar-dictionary",
      heading: t4(
        "Full Chinese ice & sweetness dictionary",
        "完整中英冰量与甜度对照表",
        "保存版：中国語の氷の量＆甘さ完全対照表",
        "중국어 얼음·당도 옵션 완벽 정리표"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Every tea and coffee mini-program uses the same standard Chinese labels for temperature and sweetness. Save this cheat sheet:",
            "几乎所有茶饮和咖啡小程序都使用同一套标准的温度与甜度中文标签。收藏这张小抄：",
            "どのティードリンクやカフェのミニプログラムでも、氷と甘さの表記はほぼ共通です。この早見表をブックマークしておくと便利です。",
            "중국 대부분의 밀크티·커피 미니프로그램은 동일한 온도와 당도 용어를 사용합니다. 이 표를 저장해 두면 어디서나 유용합니다."
          ),
        },
        {
          type: "table",
          head: [
            t4("Temperature (温度选项)", "温度选项（Temperature）", "温度・氷の表記", "온도·얼음 옵션"),
            t4("English Meaning", "英文含义", "日本語の意味", "한국어 의미"),
            t4("Sweetness (甜度选项)", "甜度选项（Sweetness Level）", "甘さの表記", "당도 옵션"),
            t4("English Meaning & Taste Tip", "英文含义与口味建议", "日本語の意味・おすすめ度", "한국어 의미 & 맛 팁"),
          ],
          rows: [
            [
              "标准冰 / 正常冰",
              t4("Regular Ice", "Regular Ice（正常冰）", "普通の氷", "보통 얼음 (레귤러)"),
              "标准糖 / 全糖",
              t4(
                "100% Sugar (quite sweet; pick only if you love sweet drinks)",
                "100% 糖（偏甜，喜甜者选）",
                "甘さ100％（かなり甘め。甘党向け）",
                "당도 100% (꽤 단 편, 단맛을 좋아할 때만 추천)"
              ),
            ],
            [
              "少冰",
              t4("Less Ice (most recommended!)", "Less Ice（最推荐！）", "氷少なめ（一番おすすめ！）", "얼음 적게 (가장 추천!)"),
              "七分糖 / 少糖",
              t4("70% Sugar", "70% 糖", "甘さ70％（少し控えめ）", "당도 70% (약간 덜 달게)"),
            ],
            [
              "去冰",
              t4("No Ice Cubes (still chilled cold)", "No Ice Cubes（仍为冰镇凉感）", "氷抜き（ドリンク自体は冷たい）", "얼음 빼기 (음료 자체는 차가움)"),
              "五分糖 / 半糖",
              t4(
                "50% Sugar (best balance of tea aroma and sweetness!)",
                "50% 糖（茶香与甜味最平衡！）",
                "甘さ50％（お茶の香りと甘さの黄金比！）",
                "당도 50% (차 향과 단맛의 베스트 밸런스!)"
              ),
            ],
            [
              "常温",
              t4("Room Temperature", "Room Temperature（常温）", "常温（冷たくない）", "상온 (차갑지 않음)"),
              "三分糖 / 微糖",
              t4(
                "30% Sugar (light and refreshing, strongly recommended!)",
                "30% 糖（清爽低负担，强推！）",
                "甘さ30％（すっきり軽やか・日本人イチオシ！）",
                "당도 30% (깔끔하고 부담 없는 단맛, 강력 추천!)"
              ),
            ],
            [
              "热 / 温热",
              t4("Hot / Warm", "Hot / Warm（热/温热）", "ホット／ぬるめ", "뜨겁게 / 따뜻하게"),
              "不另外加糖",
              t4(
                "0% Added Sugar (note: fruit teas still have natural fruit sweetness)",
                "不另外加糖（注意水果本身仍有自然果甜）",
                "砂糖追加なし（フルーツティー等は果物由来の甘みあり）",
                "설탕 추가 없음 (과일티는 과일 자체의 단맛이 남음)"
              ),
            ],
          ],
        },
        {
          type: "show",
          zh: "您好！我要一杯【茉莉奶绿】，【少冰】、【三分糖】，打包带走，谢谢！",
          pinyin: "Nín hǎo! Wǒ yào yī bēi Mòlì Nǎilǜ, shǎo bīng, sān fēn táng, dǎbāo dàizǒu, xièxie!",
          meaning: t4(
            "Hello! I would like one Jasmine Milk Tea, less ice, 30% sugar, to go please. Thank you!",
            "您好！我要一杯【茉莉奶绿】，【少冰】、【三分糖】，打包带走，谢谢！",
            "こんにちは！ジャスミンミルクティーを1杯、氷少なめ・甘さ30％（微糖）でテイクアウトお願いします。ありがとうございます！",
            "안녕하세요! 자스민 밀크티 1잔, 얼음 적게, 당도 30%로 테이크아웃 부탁드립니다. 감사합니다!"
          ),
        },
        { type: "tool", tool: "allergy-card" },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "How do foreigners order Luckin Coffee in China?",
        "外国游客在中国怎么点瑞幸咖啡（Luckin Coffee）？",
        "中国で外国人が瑞幸コーヒー（Luckin Coffee）を注文する方法は？",
        "중국에서 외국인이 루이싱 커피(Luckin Coffee) 주문하는 법은?"
      ),
      a: t4(
        "Luckin Coffee has no counter ordering. Open the Luckin Coffee (瑞幸咖啡) mini-program inside Alipay or WeChat (no +86 phone number needed), claim the ¥9.9 new-user coupon, pick a drink like Coconut Latte (生椰拿铁) or Velvet Latte (丝绒拿铁), pay with your linked foreign card, and pick up your cup by the 4-digit code shown on screen.",
        "瑞幸不支持柜台现金点单。直接打开支付宝或微信里的“瑞幸咖啡”小程序（无需 +86 手机号），领取 ¥9.9 新人券，选择生椰拿铁（Coconut Latte）或丝绒拿铁（Velvet Latte）并用绑定的外卡付款，几分钟后凭 4 位取餐码到台面自取即可。",
        "瑞幸コーヒー（Luckin）はレジ注文不可です。アリペイまたはWeChat内で「瑞幸咖啡」ミニプログラムを開き（+86番号不要）、9.9元の初回クーポンを取得して生椰拿鉄（ココナッツラテ）や絲絨拿鉄（ベルベットラテ）を注文・決済し、4桁の受取番号でカウンターから受け取ります。",
        "루이싱 커피는 카운터 직접 주문이 불가합니다. 알리페이나 위챗에서 '瑞幸咖啡(Luckin Coffee)' 미니프로그램을 열고(+86 번호 불필요) 9.9위안 신규 쿠폰을 받은 뒤 코코넛 라떼(生椰拿铁)·벨벳 라떼(丝绒拿铁)를 해외카드로 결제하고 화면의 4자리 픽업 번호로 수령하세요."
      ),
    },
    {
      q: t4(
        "Does '去冰' (No Ice) mean the drink is warm?",
        "选“去冰”饮料是温的吗？",
        "「去冰（氷抜き）」を選ぶとぬるいドリンクになりますか？",
        "'去冰(얼음 빼기)'를 선택하면 미지근한 음료가 나오나요?"
      ),
      a: t4(
        "No. 去冰 means no ice cubes in the cup, but the drink is still served chilled. If you want unchilled room temperature, choose 常温.",
        "不是。“去冰”只是杯里不放冰块，饮料本身仍是冰镇凉感。想要不冰的常温饮品请选“常温”。",
        "いいえ。「去冰」はカップに氷を入れないだけで、ドリンク自体はしっかり冷えた状態で提供されます。冷たくない常温を希望する場合は「常温」を選んでください。",
        "아니요. '去冰'은 컵에 얼음만 넣지 않을 뿐 음료 자체는 차갑게 제공됩니다. 차갑지 않은 음료를 원하시면 '常温(상온)'을 선택하세요."
      ),
    },
    {
      q: t4(
        "Can I order at Luckin Coffee without a +86 Chinese phone number?",
        "没有 +86 中国手机号能在瑞幸点单吗？",
        "中国の+86電話番号がなくても瑞幸コーヒーで注文できますか？",
        "중국 +86 전화번호 없이도 루이싱 커피를 주문할 수 있나요?"
      ),
      a: t4(
        "Yes, most foreign visitors use the Luckin Coffee mini-program inside Alipay or WeChat. If a phone prompt blocks you, ask the counter staff—many stores can place an order for you at the register.",
        "可以，大多数外国游客直接用支付宝或微信里的瑞幸小程序。如果遇到手机号弹窗拦截，礼貌请吧台店员帮忙即可。",
        "はい、ほとんどの外国人旅行者はアリペイやWeChat内の瑞幸ミニプログラムからそのまま注文できます。万が一電話番号認証で止まった場合は、カウンターのスタッフに頼めば代理操作してくれる店舗も多いです。",
        "네, 대부분의 외국인 여행객은 알리페이·위챗 내 루이싱 미니프로그램으로 문제없이 주문합니다. 혹시 전화번호 인증 화면에서 막히면 카운터 직원에게 정중히 도움을 요청해 보세요."
      ),
    },
    {
      q: t4(
        "Are Chinese milk teas dairy-free?",
        "中国的奶茶是不含乳制品的吗？",
        "中国のミルクティーは乳製品不使用ですか？",
        "중국 밀크티는 유제품이 들어가지 않나요?"
      ),
      a: t4(
        "No—most milk teas (like CHAGEE and HEYTEA cheese teas) use real cow's milk or cream. For dairy-free options, pick fruit tea without cheese foam or Luckin's Coconut Latte (check plant-milk options).",
        "不是——大多数奶茶（如霸王茶姬和喜茶芝士茶）使用鲜牛奶或奶油。乳制品过敏者建议选不加奶盖的纯果茶，或确认植物奶选项。",
        "いいえ、覇王茶姫のミルクティーや喜茶のチーズティーなど、多くは牛乳や生クリームを使用しています。乳製品を避けたい場合は、チーズフォームなしのフルーツティーや瑞幸の生ココナッツラテ（植物性ミルク）を選びましょう。",
        "아니요, 차지(CHAGEE)나 헤이티 치즈티 등 대부분의 밀크티는 생우유나 크림을 사용합니다. 유제품 알레르기가 있다면 치즈폼을 뺀 순수 과일티나 루이싱의 코코넛 라떼(식물성 우유 옵션 확인)를 선택하세요."
      ),
    },
    {
      q: t4(
        "Why is MIXUE so cheap?",
        "蜜雪冰城为什么这么便宜？",
        "蜜雪氷城（MIXUE）はなぜあんなに安いのですか？",
        "미쉐빙청(MIXUE)은 왜 이렇게 저렴한가요?"
      ),
      a: t4(
        "MIXUE runs a massive nationwide supply chain with tens of thousands of stores, letting them sell fresh lemonade for ¥4 and ice cream for ¥2–3 everywhere in China.",
        "蜜雪冰城依托庞大的全国自建供应链和数万家门店规模，所以全国各地都能卖出 4 元柠檬水和 2–3 元冰淇淋。",
        "中国全土に数万店舗を展開し、原料調達から物流まで自社で完結する巨大なサプライチェーンを持っているためです。そのため全国どこでも4元のレモネードや2〜3元のソフトクリームを実現しています。",
        "전국 수만 개 매장과 자체 원재료·물류 공급망을 구축해 규모의 경제를 이루었기 때문입니다. 덕분에 중국 어디서나 4위안 레모네이드와 2~3위안 아이스크림을 즐길 수 있습니다."
      ),
    },
  ],
  related: ["food-ordering-allergies", "food-delivery-luggage", "alipay-wechat-pay", "essential-apps"],
};

export default guide;
