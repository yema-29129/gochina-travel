import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "online-arrival-card",
  category: "visa",
  icon: "visa",
  title: t4(
    "China Online Arrival Card (NIA 12367): How Early to Fill Out & Step-by-Step Guide",
    "中国外国人入境卡网上填写提前多久？2026 移民局 12367 填报全攻略",
    "中国オンライン入国カード（NIA 12367）：いつから入力？2026年手順ガイド",
    "중국 온라인 입국카드(NIA 12367) 언제 작성하나요? 2026 단계별 가이드"
  ),
  seoTitle: t4(
    "China Online Arrival Card (NIA 12367 / WeChat 12367): How Early to Fill Out (24–72h Before Flight, 2026)",
    "外国人入境卡网上填写提前多久？2026 中国移民局 NIA 12367 在线申报保姆级教程",
    "中国オンライン入国カード（NIA 12367）いつから入力可能？出発24〜72時間前・2026最新手順",
    "중국 온라인 입국카드(NIA 12367) 언제 작성하나요? 출발 24~72시간 전 작성법 (2026)"
  ),
  summary: t4(
    "Official NIA 12367 (s.nia.gov.cn & Tencent WeChat 12367) Online Arrival Card guide: fill out 24–72 hours before your flight (accepted up to 3 months early). Free portal link, QR receipt saving & 7 exempt groups.",
    "最佳时间为起飞前 24–72 小时（最早可提前 3 个月填报）。详解国家移民管理局 12367 官网与微信（腾讯）12367 小程序逐屏步骤、保存二维码与 7 类免填人群。",
    "中国オンライン入国カード（NIA 12367）は出発24〜72時間前（最長3カ月前）から入力可能。公式サイト・WeChat 12367ミニプログラムのQRコード保存手順と免除対象7カテゴリーを解説。",
    "중국 온라인 입국카드(NIA 12367)는 출발 24~72시간 전(최대 3개월 전)부터 작성 가능합니다. 공식 웹·위챗 12367 미니프로그램 QR 저장법, 공항 키오스크 및 면제 대상 7가지 총정리."
  ),
  updated: "2026-12-15",
  readMin: 6,
  keyPoints: [
    t4(
      "Launched November 20, 2025 by China's National Immigration Administration (NIA), online submission lets you skip the paper-card queue at the airport.",
      "中国国家移民管理局于 2025 年 11 月 20 日正式上线外国人入境卡网上填报系统，提前填好可省去落地排队填纸质表的时间。",
      "中国国家移民管理局（NIA）が2025年11月20日に導入したオンライン入国カード。事前入力しておけば、空港で紙のカードを記入する列に並ばずに済みます。",
      "중국 국가이민관리국(NIA)이 2025년 11월 20일 정식 도입한 온라인 입국카드 시스템입니다. 미리 작성해 두면 공항에서 종이 입국카드를 쓰느라 줄 서는 시간을 아낄 수 있습니다."
    ),
    t4(
      "Submit 24–72 hours before your flight on the NIA web portal (https://s.nia.gov.cn/ArrivalCardFillingPC/) or the “NIA 12367” mini-program in WeChat/Alipay.",
      "登机前 24–72 小时在国家移民管理局网页（https://s.nia.gov.cn/ArrivalCardFillingPC/）或微信/支付宝“移民局 12367”小程序内填报。",
      "搭乗の24〜72時間前に、NIA公式サイト（https://s.nia.gov.cn/ArrivalCardFillingPC/）またはWeChat・Alipayのミニプログラム「移民局 12367（NIA 12367）」から送信します。",
      "탑승 24~72시간 전에 NIA 공식 웹페이지(https://s.nia.gov.cn/ArrivalCardFillingPC/) 또는 위챗·알리페이의 '移民局 12367(NIA 12367)' 미니프로그램에서 작성하세요."
    ),
    t4(
      "Screenshot the generated electronic QR receipt and walk straight to the staffed immigration counter upon landing — saving around 20 minutes.",
      "务必截图保存生成的电子申报回执二维码，落地后直接走边检人工柜台扫护照过关，可省下约 20 分钟排队时间。",
      "完了後に表示される電子申告QRコードは必ずスクリーンショット保存を。到着後は有人入国審査カウンターへ直行でき、約20分の時短になります。",
      "제출 후 생성되는 전자 신고 QR 코드는 반드시 캡처해 두세요. 도착 후 종이 작성대를 건너뛰고 바로 유인 입국심사대로 이동할 수 있어 약 20분 정도 절약됩니다."
    ),
    t4(
      "Forgot to fill it out online? Airport smart self-service kiosks and traditional blue-and-white paper cards are still available on arrival.",
      "忘了提前网填也没关系：机场现场仍配有智能自助填报机和传统蓝白纸质入境卡兜底。",
      "事前入力を忘れても大丈夫。到着空港にはスマート自動入力機と、従来どおりの青と白の紙の入国カードも用意されています。",
      "미리 작성하는 걸 깜빡했어도 괜찮습니다. 공항 현장에 스마트 무인 키오스크와 기존 파란색·흰색 종이 입국카드가 그대로 비치되어 있습니다."
    ),
    t4(
      "Seven groups are completely exempt from filling out an Arrival Card, including 24-hour airside transit passengers and Five-Star Card holders.",
      "有 7 类人群免填外国人入境卡，包括 24 小时不出国际中转区直接过境旅客及中国五星卡持有人等。",
      "24時間以内の国際乗継エリア内トランジット客や中国永住権（五星カード）保有者など、7つのカテゴリーは入国カードの提出が免除されます。",
      "24시간 이내 국제 환승 구역 내 직접 경유객, 중국 영주권(오성카드) 소지자 등 7개 유형은 입국카드 작성이 완전히 면제됩니다."
    ),
  ],
  sections: [
    {
      id: "what-is-it",
      heading: t4(
        "How early to fill out the China NIA 12367 Online Arrival Card",
        "外国人入境卡网上填写提前多久？最佳时间与新政说明",
        "中国オンライン入国カード（NIA 12367）はいつから入力できる？ベストタイミングと制度概要",
        "중국 온라인 입국카드(NIA 12367) 언제 작성하는 게 좋을까? 작성 시기와 제도 안내"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Quick answer: The ideal window to fill out China's NIA 12367 Online Arrival Card is 24–72 hours before your flight departure, though the portal accepts submissions up to 3 months before landing. Filling it out 1–3 days before flying ensures your inbound flight number and first-night hotel address won't change — and saves ~20 minutes of queuing at the paper-card desks after you land.",
            "一句话结论：外国人入境卡网上填写最佳时间是航班起飞前 24–72 小时（系统最长支持在入境落地前 3 个月内提前填报）。建议在出发前 1–3 天、航班号与首晚酒店已彻底敲定时提交，落地后可直接跳过纸质填表台，省下约 20 分钟排队时间。",
            "結論から言うと、入力のベストタイミングは出発24〜72時間前です（システム上は到着3カ月前から受付可能）。出発1〜3日前なら便名や初日のホテル住所が変わる心配もなく、到着後は紙の記入台をスルーして約20分短縮できます。",
            "결론부터 말씀드리면 출발 24~72시간 전에 작성하는 것이 가장 좋습니다(시스템상 입국 최대 3개월 전부터 가능). 출발 1~3일 전이면 항공편명과 첫날 호텔 주소가 바뀔 걱정이 없고, 도착 후 종이 입국카드 작성대를 건너뛰어 약 20분을 절약할 수 있습니다."
          ),
        },
        {
          type: "p",
          text: t4(
            "Rolled out nationwide on November 20, 2025 by China's National Immigration Administration (NIA), the digital Arrival Card links directly to your passport number so border officers pull up your entry details in seconds.",
            "该系统由中国国家移民管理局于 2025 年 11 月 20 日起在全国口岸正式推行，网上提交后数据会直接与护照号关联，边检人员扫护照即可瞬间调取申报信息。",
            "2025年11月20日より中国全国の口岸で本格導入されたデジタル入国カードは、パスポート番号と直接紐づくため、入国審査官がパスポートをスキャンするだけで申告内容が瞬時に呼び出されます。",
            "2025년 11월 20일부터 중국 전역 입국항에 도입된 전자 입국카드는 여권번호와 바로 연동되므로, 출입국 심사관이 여권을 스캔하는 즉시 신고 내역이 조회됩니다."
          ),
        },
        {
          type: "callout",
          tone: "tip",
          title: t4("Official NIA 12367 Portal & WeChat (Tencent) 12367 Mini-Program", "官方 NIA 12367 网页与微信（腾讯）12367 小程序入口", "公式NIA 12367ポータル＆WeChat（テンセント）12367ミニプログラム", "공식 NIA 12367 웹페이지 및 위챗(텐센트) 12367 미니프로그램"),
          text: t4(
            "Use the official NIA web portal at https://s.nia.gov.cn/ArrivalCardFillingPC/ or search “移民局 12367” (NIA 12367 / Tencent WeChat 12367 mini-program) inside WeChat or Alipay. The service is 100% free — never pay a third-party website.",
            "请直接使用国家移民管理局政务服务平台官方网页 https://s.nia.gov.cn/ArrivalCardFillingPC/，或在微信/支付宝搜索“移民局 12367”（NIA 12367 / 腾讯微信 12367 小程序）。官方填报完全免费，切勿向任何第三方代填网站付费。",
            "必ず公式ポータル（https://s.nia.gov.cn/ArrivalCardFillingPC/）またはWeChat（テンセント）／Alipayで「移民局 12367（NIA 12367）」と検索して手続きしてください。公式サービスは完全無料ですので、有料の代行サイトには絶対に入力しないでください。",
            "반드시 공식 웹페이지(https://s.nia.gov.cn/ArrivalCardFillingPC/)나 위챗(텐센트)·알리페이에서 '移民局 12367(NIA 12367)'을 검색해 이용하세요. 공식 서비스는 100% 무료이므로 유료 대행 사이트에 결제하지 마세요."
          ),
        },
      ],
    },
    {
      id: "step-by-step",
      heading: t4(
        "How to fill it out 24–72 hours before departure",
        "登机前 24–72 小时填报步骤",
        "出発24〜72時間前のオンライン入力ステップ",
        "출발 24~72시간 전 온라인 작성 방법"
      ),
      blocks: [
        {
          type: "steps",
          items: [
            t4(
              "Open https://s.nia.gov.cn/ArrivalCardFillingPC/ in your browser, or open the “移民局 12367” (NIA 12367) mini-program inside WeChat or Alipay 24–72 hours before your flight.",
              "在登机前 24–72 小时，打开浏览器访问 https://s.nia.gov.cn/ArrivalCardFillingPC/，或在微信/支付宝中打开“移民局 12367”（NIA 12367）小程序。",
              "出発24〜72時間前に、ブラウザで https://s.nia.gov.cn/ArrivalCardFillingPC/ を開くか、WeChat／Alipay内のミニプログラム「移民局 12367（NIA 12367）」を起動します。",
              "출발 24~72시간 전에 브라우저로 https://s.nia.gov.cn/ArrivalCardFillingPC/ 에 접속하거나 위챗·알리페이에서 '移民局 12367(NIA 12367)' 미니프로그램을 엽니다."
            ),
            t4(
              "Photograph or scan your passport bio-data page so the system automatically reads your name, passport number, date of birth and nationality.",
              "拍摄或扫描护照资料页，系统会自动识别并填入你的姓名、护照号、出生日期与国籍。",
              "パスポートの顔写真ページを撮影またはスキャンすると、氏名・パスポート番号・生年月日・国籍が自動入力されます。",
              "여권 인적사항 페이지를 촬영하거나 스캔하면 영문 이름, 여권번호, 생년월일, 국적이 자동으로 입력됩니다."
            ),
            t4(
              "Enter your inbound flight number, arrival port, purpose of visit (e.g., tourism), and the full address of your first night's hotel in China.",
              "填入你的入境航班号、入境口岸、来华事由（如旅游观光）以及第一晚入住的中国酒店完整地址。",
              "中国行きの便名、到着空港（口岸）、渡航目的（観光など）、初日に宿泊する中国ホテルの住所を入力します。",
              "입국 항공편명, 도착 공항(입국항), 방문 목적(관광 등), 그리고 첫날 묵을 중국 호텔의 전체 주소를 입력합니다."
            ),
            t4(
              "Submit the form and immediately take a screenshot of the generated electronic submission QR code receipt so you can access it offline after landing.",
              "提交表单后，立刻截图保存生成的电子申报回执二维码，确保飞机落地断网时也能随时调出。",
              "フォームを送信したら、表示された電子申告QRコードをすぐにスクリーンショット保存してください。着陸直後にオフラインでも提示できます。",
              "양식을 제출한 뒤 화면에 뜨는 전자 신고 QR 코드를 바로 캡처해 두세요. 착륙 직후 데이터가 안 터져도 오프라인으로 바로 보여줄 수 있습니다."
            ),
            t4(
              "At the Chinese airport, walk straight past the paper-card desks to the staffed immigration counter, hand over your passport and show the QR screenshot if requested — saving roughly 20 minutes.",
              "落地中国机场后，直接跳过纸质填表台，前往边检人工柜台递交护照（如需查验则出示二维码截图）即可过关，省下约 20 分钟排队填表时间。",
              "中国の空港に着いたら、紙カードの記入台を通り過ぎてそのまま有人入国審査カウンターへ。パスポートを渡し、求められたらQRコードのスクショを見せるだけで約20分早く通過できます。",
              "중국 공항에 도착하면 종이 입국카드 작성대를 지나 바로 유인 입국심사대로 가세요. 여권을 건네고 요청 시 QR 캡처 화면을 보여주면 약 20분 정도 빠르게 통과할 수 있습니다."
            ),
          ],
        },
        { type: "ad" },
      ],
    },
    {
      id: "airport-fallback",
      heading: t4(
        "Didn't submit online? Airport kiosks & paper fallback",
        "没来得及网填？机场自助机与纸质卡兜底",
        "事前入力を忘れた場合は？空港の自動機・紙カードで対応可能",
        "미리 작성하지 못했다면? 공항 키오스크 및 종이 카드 대안"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Online submission is strongly recommended for speed, not a strict boarding requirement. If you forget or have connectivity issues before flying, two fallbacks are waiting right before the immigration hall:",
            "网上提前填报是为了帮你省时间，并非强制登机前置条件。如果出发前忘记填写或网络不便，在机场边检大厅前仍有两种兜底方式：",
            "オンライン入力は時短のため強く推奨されますが、搭乗の必須条件ではありません。忘れたり通信環境が悪くてできなかった場合も、入国審査場のすぐ手前に2つの代替手段があります。",
            "온라인 사전 작성은 시간 절약을 위한 권장 사항이며 탑승 필수 조건은 아닙니다. 출발 전 깜빡했거나 인터넷 문제로 못 썼더라도 입국심사장 바로 앞에서 아래 두 가지 방법으로 해결할 수 있습니다."
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "Smart self-service kiosks: Major international airports provide touch-screen kiosks where you scan your passport and print a slip in 1–2 minutes.",
              "智能自助填报机：主要国际机场现场均配有触屏自助填报机，扫描护照 1–2 分钟即可打印回执。",
              "スマート自動入力機：主要国際空港に設置されたタッチパネル端末で、パスポートをスキャンすれば1〜2分で控えを印刷できます。",
              "스마트 무인 키오스크: 주요 국제공항에 설치된 터치스크린 기기에서 여권을 스캔하면 1~2분 만에 확인증을 출력할 수 있습니다."
            ),
            t4(
              "Traditional paper Arrival Card: Blue-and-white paper cards and pens remain available at the writing desks (or are handed out on the plane). Keep your hotel address saved offline so you can copy it quickly.",
              "传统纸质入境卡：填表台（或机舱内）仍提供传统的蓝白纸质卡片。请提前离线保存第一晚酒店地址，方便现场快速抄写。",
              "従来の紙の入国カード：記入台や機内で青と白の紙カードとペンが引き続き利用できます。ホテル住所をオフラインでメモしておくと素早く書けます。",
              "기존 종이 입국카드: 공항 작성대나 기내에서 파란색·흰색 종이 카드와 펜을 계속 이용할 수 있습니다. 첫날 호텔 주소를 오프라인 메모에 저장해 두면 빠르게 옮겨 적을 수 있습니다."
            ),
          ],
        },
      ],
    },
    {
      id: "seven-exempt-groups",
      heading: t4(
        "The 7 groups exempt from filling out an Arrival Card",
        "免填外国人入境卡的 7 类人群",
        "入国カードの提出が免除される7つの対象",
        "입국카드 작성이 면제되는 7가지 유형"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "You do NOT need to submit an Online Arrival Card or fill out a paper card if you belong to any of these seven categories:",
            "如果你属于以下 7 类人群中的任意一类，则完全无需在网上或现场填写外国人入境卡：",
            "以下の7つのカテゴリーに該当する方は、オンライン・紙のどちらの入国カードも提出不要です。",
            "아래 7가지 유형 중 하나에 해당한다면 온라인·종이 입국카드 모두 작성할 필요가 없습니다."
          ),
        },
        {
          type: "table",
          head: [
            t4("#", "序号", "No.", "번호"),
            t4("Exempt category", "免填人群类别", "免除対象", "면제 대상"),
            t4("Notes", "说明", "備考", "비고"),
          ],
          rows: [
            [
              "1",
              t4(
                "China Foreign Permanent Resident ID Card holders",
                "持中国“五星卡”（外国人永久居留身份证）者",
                "中国外国人永住居留身分証（五星カード）保有者",
                "중국 외국인 영주거류 신분증(오성카드) 소지자"
              ),
              t4("Permanent residents of China", "中国永久居留人员", "中国の永住権保有者", "중국 영주권자"),
            ],
            [
              "2",
              t4(
                "Non-Chinese holders of Mainland Travel Permit for HK/Macau Residents",
                "非中国籍港澳居民来往内地通行证持有者",
                "非中国籍の香港・マカオ住民内地往来通行証保有者",
                "비중국 국적 홍콩·마카오 주민 본토 왕래 통행증 소지자"
              ),
              t4(
                "Permanent residents of Hong Kong or Macau holding the card",
                "持该通行证的港澳永久性居民",
                "同通行証を持つ香港・マカオ永住者",
                "해당 통행증을 보유한 홍콩·마카오 영주권자"
              ),
            ],
            [
              "3",
              t4(
                "24-hour direct airside transit passengers",
                "24 小时直接过境不离开机场国际中转区者",
                "24時間以内の直接トランジット客（制限エリア外に出ない場合）",
                "24시간 이내 직접 경유객(공항 국제 환승 구역 내 체류)"
              ),
              t4(
                "Must remain inside the international transit area",
                "须全程留在国际中转区内不入境",
                "国際乗継エリア内にとどまり入国しないこと",
                "입국하지 않고 국제 환승 구역 내에만 머무는 경우"
              ),
            ],
            [
              "4",
              t4(
                "Same-ship international cruise passengers",
                "原船进出的国际邮轮旅客",
                "同一クルーズ船で入出国する乗客",
                "동일 크루즈선으로 입출국하는 승객"
              ),
              t4(
                "Arriving and departing on the same cruise vessel",
                "乘同一艘国际邮轮入出境",
                "同じ国際クルーズ船で入港・出港",
                "같은 국제 크루즈선으로 입항 및 출항"
              ),
            ],
            [
              "5",
              t4(
                "Registered E-channel users",
                "已备案走边检快捷通道（E-channel）人员",
                "自動化ゲート（E-channel）事前登録済み利用者",
                "자동출입국심사(E-channel) 사전 등록자"
              ),
              t4(
                "Pre-registered for automated border gates",
                "已完成生物信息备案使用自助通道",
                "生体情報の事前登録を済ませ自動化ゲートを利用",
                "생체정보 사전 등록 완료 후 자동게이트 이용"
              ),
            ],
            [
              "6",
              t4("Group visa holders", "团体签证成员", "団体ビザでの入国者", "단체비자 입국자"),
              t4(
                "Traveling on an official Chinese group visa sheet",
                "持统一团体签证入境",
                "公式の中国団体ビザで入国",
                "공식 중국 단체비자 명단으로 입국"
              ),
            ],
            [
              "7",
              t4("International flight crew members", "国际航班机组人员", "国際線の運航乗務員", "국제선 항공기 승무원"),
              t4(
                "Operating crew on international flights",
                "执飞国际航班的机组成员",
                "国際線に乗務するクルー",
                "국제선 운항 승무원"
              ),
            ],
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "Do 240-hour visa-free transit passengers still need to fill out the Online Arrival Card?",
        "走 240 小时过境免签的旅客需要填网上入境卡吗？",
        "240時間トランジットビザ免除の場合もオンライン入国カードは必要ですか？",
        "240시간 경유 무비자 이용객도 온라인 입국카드를 작성해야 하나요?"
      ),
      a: t4(
        "Yes, if you are leaving the airport to enter China. Only 24-hour direct transit passengers who stay inside the international transit zone without passing immigration are exempt. At the airport, 240-hour transit travelers also go to the dedicated Temporary Entry Permit counter.",
        "需要，只要你离开机场进入中国境内就需要填报。只有 24 小时直接过境且不离开国际中转区的旅客才免填。落地后，240 小时过境免签旅客仍需前往专设的临时入境许可柜台办理手续。",
        "はい、空港の外に出て中国に入国する場合は必要です。免除されるのは入国審査を通らず国際乗継エリア内にとどまる24時間直接トランジットのみです。到着後は240時間トランジット専用の一時入国許可カウンターへ進んでください。",
        "네, 공항 밖으로 나가 중국에 입국한다면 작성해야 합니다. 입국심사를 거치지 않고 국제 환승 구역에만 머무는 24시간 직접 경유객만 면제됩니다. 도착 후 240시간 경유객은 전용 임시입국허가 카운터에서 절차를 밟으시면 됩니다."
      ),
    },
    {
      q: t4(
        "How early can I submit the China Online Arrival Card?",
        "外国人入境卡网上填写最早可以提前多久？",
        "中国オンライン入国カードは最短・最長でいつから入力できますか？",
        "중국 온라인 입국카드는 최대 얼마나 일찍 작성할 수 있나요?"
      ),
      a: t4(
        "You can submit it up to 3 months before landing, though 24 to 72 hours before your flight departure is the recommended sweet spot so your flight number and first-night hotel details are confirmed and won't need re-entry.",
        "系统最长可提前 3 个月填报，但最推荐在航班起飞前 24 至 72 小时提交，确保航班号和第一晚酒店信息已经最终确定、无需反复重填。",
        "最長で到着3カ月前から送信できますが、便名や初日のホテルが確定して入力し直す手間がない出発24〜72時間前が最もおすすめです。",
        "입국 최대 3개월 전부터 제출할 수 있지만, 항공편명과 첫날 호텔 정보가 확정되어 다시 입력할 일이 없는 출발 24~72시간 전 작성을 가장 권장합니다."
      ),
    },
    {
      q: t4(
        "What if I don't have internet at the Chinese airport to show the QR code?",
        "落地中国机场时手机没网怎么出示二维码？",
        "中国の空港でネットがつながらない場合、QRコードはどう提示すればいいですか？",
        "중국 공항 도착 시 인터넷이 안 되면 QR 코드는 어떻게 보여주나요?"
      ),
      a: t4(
        "Take a screenshot of the QR code receipt right after submitting before you board your flight. Your submission is also linked to your passport number in the immigration system.",
        "提交成功后请在登机前立刻截图保存二维码回执。同时，你的申报信息在边检系统里也已与护照号绑定。",
        "搭乗前の送信直後にQRコード画面をスクリーンショット保存しておけば、オフラインで提示できます。また、申告データは入国審査システム上でパスポート番号にも紐づいています。",
        "탑승 전 제출 직후 QR 코드 화면을 캡처해 두면 오프라인 상태에서도 바로 보여줄 수 있습니다. 또한 신고 정보는 출입국 시스템상 여권번호와도 자동 연동되어 있습니다."
      ),
    },
    {
      q: t4(
        "Do I need a WeChat or Alipay account to fill out the Online Arrival Card?",
        "填写网上入境卡必须有微信或支付宝吗？",
        "オンライン入国カードの入力にWeChatやAlipayのアカウントは必須ですか？",
        "온라인 입국카드를 작성하려면 위챗이나 알리페이 계정이 꼭 필요한가요?"
      ),
      a: t4(
        "No. You can fill it out directly in any mobile or desktop browser at https://s.nia.gov.cn/ArrivalCardFillingPC/ without needing WeChat or Alipay.",
        "不需要。你可以直接用任何手机或电脑浏览器打开 https://s.nia.gov.cn/ArrivalCardFillingPC/ 完成填报，无需微信或支付宝。",
        "いいえ、不要です。スマホやPCのブラウザから公式サイト（https://s.nia.gov.cn/ArrivalCardFillingPC/）へ直接アクセスすれば、WeChatやAlipayなしで入力できます。",
        "아니요, 필요 없습니다. 위챗이나 알리페이 없이도 휴대폰이나 PC 브라우저로 공식 사이트(https://s.nia.gov.cn/ArrivalCardFillingPC/)에 바로 접속해 작성할 수 있습니다."
      ),
    },
  ],
  related: ["arrival-immigration", "visa-free-countries", "240-hour-transit", "special-visa-free"],
};

export default guide;
