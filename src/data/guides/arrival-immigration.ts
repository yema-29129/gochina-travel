import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "arrival-immigration",
  category: "visa",
  icon: "plane",
  title: t4(
    "Landing in China: Immigration, Customs & First-Hour Guide",
    "落地中国第一小时：边检通关、海关与住宿登记指南",
    "中国到着後1時間ガイド：入国審査・税関・宿泊登記の流れ",
    "중국 도착 첫 1시간 가이드: 입국심사·세관·임시거주등록 완벽 정리"
  ),
  seoTitle: t4(
    "China Airport Arrival Guide: Immigration, Customs, 24-Hour Police Registration & 12367",
    "中国机场入境通关全流程：边检按指纹、海关红绿通道、24小时住宿登记与12367热线",
    "中国空港到着ガイド：入国審査・指紋採取・税関・24時間以内の宿泊登記と12367ホットライン",
    "중국 공항 입국 절차 총정리: 입국심사, 지문 등록, 세관 통로, 24시간 거주등록 & 12367"
  ),
  summary: t4(
    "Step-by-step China airport arrival guide: documents to prepare, immigration lanes, customs channels, official taxis, 24-hour police registration & 12367.",
    "落地中国机场全流程指南：必备证件、边检通道、海关红绿通道、正规出租车、住朋友家 24 小时住宿登记与 12367 热线。",
    "中国到着時の手順を完全ガイド。必要書類、入国審査レーン、税関の赤/緑レーン、正規タクシー、友人宅滞在時の24時間以内宿泊登記、12367ホットラインまで網羅。",
    "중국 공항 도착 후 단계별 가이드: 준비 서류, 입국심사 라인, 세관 녹색·적색 통로, 정규 택시, 지인 집 숙박 시 24시간 거주등록 및 12367 핫라인까지 정리했습니다."
  ),
  updated: "2026-11-24",
  readMin: 7,
  keyPoints: [
    t4(
      "Keep your passport, Online Arrival Card QR screenshot, first-night hotel booking (with Chinese address) and printed onward ticket ready before reaching the counter.",
      "抵达边检柜台前，请提前备好护照、网上入境卡二维码截图、第一晚酒店预订单（含中文地址）及打印好的离境联程客票。",
      "審査カウンターへ進む前に、パスポート、オンライン入国カードのQRスクリーンショット、初泊ホテル予約票（中国語住所入り）、印刷済みの出国航空券を手元に用意しましょう。",
      "입국심사대 도착 전에 여권, 온라인 입국카드 QR 캡처, 첫날 호텔 예약서(중국어 주소 포함), 출력한 출국 항공권을 미리 꺼내 두세요."
    ),
    t4(
      "240-hour transit travelers go to the dedicated 24/240-hour Temporary Entry Permit counter FIRST before regular immigration.",
      "走 240 小时过境免签的旅客须先前往专设的“24/240 小时临时入境许可”柜台办理，再去常规边检通道。",
      "240時間トランジットビザ免除を利用する場合は、一般の入国審査に並ぶ前に、まず専用の「24/240時間臨時入国許可」カウンターで手続きを済ませます。",
      "240시간 경유 무비자 이용객은 일반 입국심사 줄에 서기 전에 먼저 전용 '24/240시간 임시입국허가' 카운터에서 수속을 받아야 합니다."
    ),
    t4(
      "Ignore anyone approaching you inside the arrivals hall offering a taxi — only use the official airport taxi rank, metro/rail, or DiDi inside Alipay.",
      "无视在到达大厅内主动搭讪拉客的黑车司机——只坐机场官方出租车排队区、地铁/市域快铁，或用支付宝叫滴滴。",
      "到着ロビー内で声をかけてくる白タクの客引きは完全に無視してください。必ず空港公式タクシー乗り場、地下鉄・空港線、またはAlipay内のDiDiを利用しましょう。",
      "입국장 안에서 택시를 권하며 다가오는 호객꾼은 무조건 무시하세요. 공항 공식 택시 승강장, 지하철·공항철도, 또는 알리페이 내 디디(DiDi)만 이용해야 합니다."
    ),
    t4(
      "Hotels register you with police automatically; if you stay in a private home or with friends, you MUST register within 24 hours of arrival.",
      "住正规酒店由前台自动上报住宿登记；若住在朋友家或私人公寓，必须在抵达后 24 小时内自行办理临时住宿登记。",
      "正規ホテルに泊まる場合はフロントが自動で公安へ宿泊登記を行います。友人宅や民泊などに滞在する場合は、到着後24時間以内に必ず自分で臨時宿泊登記を行ってください。",
      "정식 호텔은 체크인 시 프런트에서 공안에 자동 등록해 줍니다. 하지만 지인 집이나 개인 숙소에 머무는 경우 도착 후 24시간 이내에 반드시 직접 임시거주등록을 해야 합니다."
    ),
    t4(
      "If a small-city hotel front desk asks for a paper visa sticker when you entered visa-free, point to your oval entry stamp or dial 12367 (NIA 24/7 multilingual hotline).",
      "若小城市酒店前台因找不到纸质签证贴纸而卡住入住，请指引其查看护照上的椭圆入境章，或直接拨打 12367 国家移民管理局热线协助。",
      "地方都市のホテルでビザ免除入国なのに紙のビザを求められたら、パスポートの楕円形の入国スタンプを見せるか、24時間多言語対応の国家移民管理局ホットライン「12367」へ電話してもらいましょう。",
      "중소도시 호텔 프런트에서 무비자 입국인데 종이 비자 스티커를 요구하면 여권의 타원형 입국 도장을 보여 주거나, 24시간 다국어 지원 국가이민관리국 핫라인 12367로 연결하세요."
    ),
  ],
  sections: [
    {
      id: "documents-ready",
      heading: t4(
        "Documents to have ready before you land",
        "下飞机前随手备好的 4 样材料",
        "降機前に手元に用意しておく4つのもの",
        "비행기에서 내리기 전 미리 준비할 4가지"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Airport Wi-Fi often requires an SMS code or takes time to connect, so keep these four items offline on your phone or printed in your carry-on before disembarking:",
            "机场免费 Wi-Fi 有时需要短信验证或连接缓慢，下飞机前请务必把以下 4 样材料离线保存在手机或打印随身携带：",
            "空港の無料Wi-FiはSMS認証が必要だったり接続に時間がかかったりするため、機内を出る前に以下の4点をオフライン保存または印刷して手荷物に入れておきましょう。",
            "공항 무료 Wi-Fi는 문자 인증이 필요하거나 연결이 느린 경우가 많으므로, 하차 전에 아래 4가지를 휴대폰에 오프라인 저장하거나 출력해 기내 수하물에 챙겨 두세요."
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "Passport: Original ordinary passport with sufficient validity (at least 3 months for 240-hour transit; 6+ months and 2 blank pages strongly recommended).",
              "护照原件：有效普通护照（240 小时过境免签须剩至少 3 个月有效期；强烈建议留足 6 个月以上有效期和 2 页空白页）。",
              "パスポート原本：残存有効期間が十分な一般旅券（240時間トランジット免除は3か月以上必要。一般渡航でも残存6か月以上・査証欄余白2ページ以上を強く推奨）。",
              "여권 원본: 잔여 유효기간이 충분한 일반 여권 (240시간 경유 무비자는 최소 3개월 이상 필수, 일반 여행도 6개월 이상 및 빈 사증란 2페이지 이상 권장)."
            ),
            t4(
              "Online Arrival Card QR screenshot: Saved after submitting on the NIA portal or 12367 mini-program 24–72 hours before departure.",
              "网上入境卡二维码截图：登机前 24–72 小时在国家移民管理局网站或 12367 小程序填报后生成的回执截图。",
              "オンライン入国カードのQRスクリーンショット：出発24〜72時間前に国家移民管理局の公式サイトまたは12367ミニプログラムで入力して発行されたもの。",
              "온라인 입국카드 QR 캡처: 출발 24~72시간 전 국가이민관리국 포털 또는 12367 미니프로그램에서 사전 입력 후 발급받은 QR 화면."
            ),
            t4(
              "Confirmed onward ticket (printed in English): Mandatory for 240-hour visa-free transit (must show confirmed date and seat to a third country/region — standby tickets are invalid) and helpful for 30-day visa-free entry.",
              "已确定日期与座位的英文纸质离境行程单：240 小时过境免签强制要求查验（候补票无效），30 天免签备着也能加快通关。",
              "英文の確定済み出国航空券（印刷推奨）：240時間トランジットビザ免除では必須提示（第三国・地域行きの座席確定便のみ有効、オープン・スタンバイ不可）。30日間ビザ免除でも提示できると審査がスムーズです。",
              "확정된 영문 출국 항공권(출력본): 240시간 경유 무비자는 필수 제시(제3국·지역행 날짜·좌석 확정본만 유효, 대기표 불가). 30일 무비자 입국 시에도 준비해 두면 심사가 빨라집니다."
            ),
            t4(
              "First-night hotel confirmation with Chinese address: Officers may check where you are staying, and you will need the Chinese address for taxis.",
              "第一晚酒店预订单（附中文地址）：边检官可能核对入住地址，出关打车时也能直接给司机看。",
              "初泊ホテルの予約確認書（中国語住所付き）：入国審査官に滞在先を確認されることがあるほか、空港からタクシーに乗る際もそのまま運転手に見せられます。",
              "첫날 호텔 예약 확인서(중국어 주소 표기): 심사관이 체류지를 확인할 수 있으며, 입국 후 택시 기사에게 바로 보여 주기에도 유용합니다."
            ),
          ],
        },
      ],
    },
    {
      id: "immigration-steps",
      heading: t4(
        "Step-by-step through immigration",
        "边检通关分步流程",
        "入国審査のステップ別フロー",
        "입국심사 단계별 진행 순서"
      ),
      blocks: [
        {
          type: "steps",
          items: [
            t4(
              "Follow signs for “Foreigners” (外国人). If you are using 24-hour or 240-hour visa-free transit, stop at the dedicated “24/240-Hour Visa-Free Transit / Temporary Entry Permit” counter first to get your temporary entry sticker.",
              "沿“外国人（Foreigners）”标识前行。如果你走 24 小时或 240 小时过境免签，请先前往专设的“24/240 小时过境免签 / 临时入境许可”柜台申领临时入境许可。",
              "「外国人（Foreigners）」の案内に沿って進みます。24時間または240時間トランジットビザ免除を使う方は、先に専用の「24/240時間過境免簽／臨時入国許可」カウンターへ立ち寄り、シールを受け取ってください。",
              "'외국인(Foreigners)' 표지판을 따라 이동합니다. 24시간 또는 240시간 경유 무비자 이용객은 먼저 전용 '24/240시간 경유 무비자 / 임시입국허가' 카운터에서 임시입국허가 스티커를 발급받으세요."
            ),
            t4(
              "Scan your fingerprints at the self-service fingerprint kiosk (if prompted before the queue) or directly at the officer's desk, and look at the camera for your arrival photo. Most foreign visitors aged 14–70 provide fingerprints on entry.",
              "按指引在自助指纹采集机或边检柜台采集指纹，并直视摄像头拍摄入境照片（绝大多数 14–70 岁外籍入境旅客需留存指纹）。",
              "列の手前にあるセルフ指紋登録機（案内がある場合）または審査ブースで指紋を登録し、カメラを見て顔写真を撮影します。原則として14〜70歳の外国人渡航者は入国時に指紋採取が必要です。",
              "대기 줄 앞 셀프 지문 등록기(안내가 있는 경우) 또는 심사대 창구에서 지문을 스캔하고 카메라를 보며 입국 사진을 촬영합니다. 보통 만 14~70세 외국인 입국자는 지문 등록이 필요합니다."
            ),
            t4(
              "Hand over your passport (and show your Online Arrival Card QR screenshot or completed paper card). Answer brief routine questions about your trip length and cities.",
              "递交护照（并出示网上入境卡二维码截图或填好的纸质卡），如实简短回答停留天数和行程城市等常规询问。",
              "パスポートとオンライン入国カードのQR画面（または記入済みの紙カード）を提示し、滞在日数や訪問都市などの簡単な質問に答えます。",
              "여권과 온라인 입국카드 QR 화면(또는 작성한 종이 입국카드)을 제시하고, 체류 기간과 방문 도시 등 간단한 기본 질문에 답합니다."
            ),
            t4(
              "Before walking away from the desk, check that your passport has the oval China entry stamp (or temporary entry permit sticker) with the correct date.",
              "离开柜台前，确认护照上已盖好清晰的椭圆中国入境章（或贴好临时入境许可），并核对日期无误。",
              "ブースを離れる前に、パスポートに楕円形の中国入国スタンプ（または臨時入国許可シール）が押されていること、日付に誤りがないことを必ず確認しましょう。",
              "심사대를 떠나기 전에 여권에 타원형 중국 입국 도장(또는 임시입국허가 스티커)이 제대로 찍혔는지, 날짜가 정확한지 꼭 확인하세요."
            ),
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: t4(
            "Airport international service counters",
            "机场外籍人员一站式服务台",
            "空港の「外国人ワンストップ総合サービスセンター」",
            "공항 외국인 원스톱 종합 서비스 센터"
          ),
          text: t4(
            "Major hubs like Shanghai Pudong (PVG T1/T2), Beijing Capital (PEK T2/T3) and Guangzhou Baiyun (CAN T2) have one-stop international visitor centers right outside arrivals. Staff help free of charge with Alipay setup, local SIM cards, small cash exchange and transit cards.",
            "上海浦东（PVG T1/T2）、北京首都（PEK T2/T3）、广州白云（CAN T2）等大型枢纽在国际到达出口处均设有“外籍人员一站式综合服务中心”，免费协助绑定支付宝、办理电话卡、换零钱和领取交通卡。",
            "上海浦東（PVG T1/T2）、北京首都（PEK T2/T3）、広州白雲（CAN T2）などの主要国際空港では、国際線到着ロビー出口すぐ横に「外国人ワンストップ総合サービスセンター」があります。Alipayの設定、現地SIMの購入、少額両替、交通カードの案内などを無料でサポートしてくれます。",
            "상하이 푸둥(PVG T1/T2), 베이징 서우두(PEK T2/T3), 광저우 바이윈(CAN T2) 등 주요 국제공항 입국장 출구 바로 옆에는 '외국인 원스톱 종합 서비스 센터'가 있습니다. 알리페이 설정, 현지 유심 개통, 소액 환전, 교통카드 안내 등을 무료로 도와줍니다."
          ),
        },
        { type: "ad" },
      ],
    },
    {
      id: "customs-and-taxis",
      heading: t4(
        "Customs channels & avoiding airport taxi touts",
        "海关红绿通道与机场防黑车",
        "税関の赤・緑レーンと空港白タク対策",
        "세관 녹색·적색 통로 & 공항 불법 택시 주의"
      ),
      blocks: [
        {
          type: "list",
          items: [
            t4(
              "Green Channel (Nothing to Declare): Walk through if you carry personal luggage only, cash within the duty-free limit (up to USD 5,000 equivalent in foreign currency or ¥20,000 in RMB), and no fresh meat, fruit, seeds or restricted items. Expect an X-ray scan of your suitcases.",
              "绿色通道（无申报通道）：仅携带自用行李、外币现金不超过等值 5,000 美元（或人民币不超过 20,000 元），且无新鲜肉类、水果、种子或违禁品时走绿通道。所有大箱子通常需过一次 X 光机查验。",
              "緑レーン（申告なし）：個人使用の手荷物のみで、現金が上限内（外貨は米ドル5,000ドル相当以下、人民元は20,000元以下）、生肉・果物・種子などの持込禁止品がない場合は緑レーンへ進みます。大型スーツケースは出口付近でX線検査に通すのが一般的です。",
              "녹색 통로(신고할 물품 없음): 개인 수하물만 소지하고 현금이 한도 이내(외화 미화 5,000달러 상당 이하 또는 위안화 20,000위안 이하)이며 신선 육류·과일·종자 등 반입 금지 물품이 없다면 녹색 통로로 이동합니다. 대형 캐리어는 X-ray 검사를 거치는 경우가 많습니다."
            ),
            t4(
              "Red Channel (Goods to Declare): Use this if you exceed cash limits, bring commercial samples, high-value items requiring declaration, or prescription medications in large quantities.",
              "红色通道（申报通道）：携带超额现金、商业样品、需申报的高价值物品或大剂量处方药时请主动走红通道。",
              "赤レーン（申告あり）：上限を超える現金、商業サンプル、申告が必要な高額品、大量の処方薬などを持ち込む場合は、自主的に赤レーンで申告してください。",
              "적색 통로(신고할 물품 있음): 한도를 초과하는 현금, 상업용 샘플, 신고 대상 고가 물품, 다량의 처방약 등을 소지한 경우 반드시 적색 통로로 자진 신고하세요."
            ),
            t4(
              "Official taxi queues only: Ignore anyone whispering “taxi, DiDi?” inside the arrivals hall — they are unlicensed touts charging 3–5× normal fares. Follow overhead “Taxi” signs to the official outdoor queue, take the airport express rail/metro, or call DiDi inside Alipay from the designated ride-hailing pickup zone.",
              "只坐正规出租车队列：绝不理会在到达大厅里凑上来问“Taxi / DiDi?”的拉客黑车（宰客高达 3–5 倍）。请认准头顶“出租车（Taxi）”标识去室外官方排队区打表上车，或坐机场快轨/地铁，或在指定网约车上车点用支付宝叫滴滴。",
              "正規タクシー乗り場のみ利用：到着ロビー内で「タクシー？DiDi？」と声をかけてくる客引きは相場の3〜5倍を請求する白タクです。頭上の「Taxi」案内板に従って屋外の公式タクシー乗り場に並ぶか、空港鉄道・地下鉄、または指定の配車アプリ乗降場からAlipay内のDiDiを呼んでください。",
              "공식 택시 승강장만 이용: 입국장 안에서 '택시? 디디?'라며 다가오는 호객꾼은 정상 요금의 3~5배를 요구하는 불법 차량입니다. 천장 'Taxi' 표지판을 따라 야외 공식 택시 승강장에서 미터기 택시를 타거나 공항철도·지하철, 또는 지정 호출 차량 승차 구역에서 알리페이 내 디디를 이용하세요."
            ),
          ],
        },
        { type: "tool", tool: "powerbank-airport" },
      ],
    },
    {
      id: "police-registration",
      heading: t4(
        "24-hour police registration (private homes vs. hotels)",
        "24 小时临时住宿登记（住民宿/朋友家必看）",
        "到着後24時間以内の臨時宿泊登記（ホテル vs 友人宅・民泊）",
        "도착 후 24시간 이내 임시거주등록 (호텔 vs 지인 집·민박)"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Under Chinese law, every foreign visitor must complete Temporary Residence Registration (临时住宿登记) within 24 hours of arriving at each place of stay.",
            "根据中国出入境管理法规定，所有外籍旅客在每处住地抵达后 24 小时内都必须完成“临时住宿登记”。",
            "中国の法律により、すべての外国人滞在者は宿泊先に到着してから24時間以内に「臨時宿泊登記（临时住宿登记）」を行う義務があります。",
            "중국 법령에 따라 모든 외국인 방문객은 숙소 도착 후 24시간 이내에 '임시거주등록(临时住宿登记)'을 완료해야 합니다."
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "Staying in a hotel: You don't need to do anything extra. When the front desk scans your passport at check-in, the system automatically submits your registration to the police.",
              "入住酒店：你无需自行跑腿。酒店前台办理入住扫描你护照的那一刻，系统会自动将住宿登记上传至公安机关。",
              "ホテルに宿泊する場合：特別な手続きは不要です。チェックイン時にフロントがパスポートをスキャンすると、システム経由で自動的に公安へ登録されます。",
              "호텔 투숙 시: 별도로 할 일이 없습니다. 체크인할 때 프런트에서 여권을 스캔하면 시스템으로 공안에 자동 등록됩니다."
            ),
            t4(
              "Staying with friends, family, or in a private apartment: You MUST register within 24 hours of arrival. Go to the local neighborhood police station (派出所) with your passport, your host's ID card and property/lease document — or use the city's online registration mini-program (available in Shanghai, Beijing, Guangzhou, Shenzhen, Hangzhou and other major cities).",
              "住在朋友家、亲属家或私人公寓：必须在抵达后 24 小时内办理登记。携带本人护照、房东身份证及房产证/租房合同前往辖区派出所办理，或在支持线上申报的城市（上海、北京、广州、深圳、杭州等）通过官方小程序在线完成登记。",
              "友人・親族宅や個人所有のマンションに宿泊する場合：到着後24時間以内に必ず手続きが必要です。パスポート、ホストの身分証、不動産証または賃貸契約書を持って管轄の派出所へ行くか、上海・北京・広州・深圳・杭州など対応都市の公式オンライン登録ミニプログラムで申請してください。",
              "지인·친척 집 또는 개인 아파트 체류 시: 도착 후 24시간 이내에 반드시 등록해야 합니다. 여권, 집주인(호스트) 신분증, 부동산 등기증 또는 임대차계약서를 지참해 관할 파출소를 방문하거나, 상하이·베이징·광저우·선전·항저우 등 지원 도시의 공식 온라인 등록 미니프로그램으로 신고하세요."
            ),
          ],
        },
        {
          type: "callout",
          tone: "warn",
          title: t4(
            "Don't skip private-home registration",
            "切勿漏办住朋友家的住宿登记",
            "友人宅・個人宅の宿泊登記を忘れないでください",
            "지인 집·개인 숙소 거주등록 누락 주의"
          ),
          text: t4(
            "Failure to register within 24 hours can result in a warning or a fine of up to ¥2,000, and can cause delays if you later need to extend a stay or report a lost passport.",
            "逾期未办理临时住宿登记可能面临警告或最高 2,000 元罚款，也会影响后续办理签证延期或护照挂失补办。",
            "24時間以内の登記を怠ると、警告または最大2,000元の罰金対象となるほか、滞在延長やパスポート紛失時の再発行手続きにも支障が出ます。",
            "24시간 이내에 등록하지 않으면 경고나 최대 2,000위안의 벌금이 부과될 수 있으며, 추후 체류 연장이나 여권 분실 재발급 절차에도 차질이 생길 수 있습니다."
          ),
        },
      ],
    },
    {
      id: "hotel-checkin-12367",
      heading: t4(
        "Hotel check-in on visa-free entry & the 12367 hotline",
        "免签入住酒店受阻怎么办与 12367 热线",
        "ビザ免除入国でホテルのチェックインが止まったときの対処法と12367",
        "무비자 입국 호텔 체크인 문제 해결 & 12367 핫라인"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Hotels in Tier-1 cities handle visa-free passports every day, but a junior receptionist in a smaller city may look for a full-page paper visa sticker and get confused when you entered visa-free. Show them the card below — it explains how to read the oval entry stamp and gives them China's official 24/7 NIA hotline (12367) for instant guidance.",
            "一线城市酒店每天都在接待免签外宾，但部分中小城市的新手前台可能习惯翻找整页的纸质签证贴纸，看到免签护照一时不知怎么录入。直接向他们出示下方卡片——里面写明了如何核验椭圆入境章，并附有国家移民管理局 24 小时官方热线 12367 供前台免费致电指导录入。",
            "大都市のホテルはビザ免除客の対応に慣れていますが、地方都市の新人スタッフはパスポートにビザシールがないことに戸惑う場合があります。そんなときは下の中国語カードをそのまま見せてください。楕円形の入国スタンプの確認方法と、24時間無料の国家移民管理局ホットライン（12367）が書かれています。",
            "대도시 호텔은 무비자 투숙객에 익숙하지만, 중소도시의 신입 프런트 직원은 여권에 종이 비자 스티커가 없어 당황할 수 있습니다. 아래 중국어 카드를 바로 보여 주세요. 타원형 입국 도장 확인 방법과 24시간 무료 국가이민관리국 공식 핫라인(12367) 안내가 적혀 있습니다."
          ),
        },
        {
          type: "show",
          zh: "您好！我是合法免签入境中国的外国游客，因此护照上没有纸质签证贴纸，请查看我护照上的椭圆形中国边检入境章（或240小时临时入境许可）。如系统录入需要协助，可免费拨打国家移民管理局24小时官方热线 12367，工作人员会指导您完成外宾入住登记，非常感谢！",
          pinyin: "Nínhǎo! Wǒ shì héfǎ miǎnqiān rùjìng Zhōngguó de wàiguó yóukè, qǐng chákàn hùzhào shàng de tuǒyuánxíng rùjìngzhāng. Rú xū xiézhù kě bōdǎ 12367.",
          meaning: t4(
            "Hello! I entered China legally visa-free, so there is no paper visa sticker in my passport. Please check the oval China Immigration entry stamp (or 240-hour Temporary Entry Permit). If you need help entering my details into the system, please call the free 24/7 National Immigration Administration hotline 12367 for official guidance. Thank you!",
            "您好！我是合法免签入境的外国游客，无纸质签证贴纸，请查看椭圆入境章（或 240 小时临时入境许可）。如需系统录入协助，可免费拨打 12367 国家移民管理局官方热线。",
            "こんにちは。私は合法的にビザ免除で中国に入国した外国人旅行者のため、パスポートに紙のビザシールはありません。楕円形の中国入国スタンプ（または240時間臨時入国許可）をご確認ください。システム入力でお困りの場合は、国家移民管理局の24時間無料ホットライン「12367」にお電話いただければ登録方法を案内してもらえます。よろしくお願いいたします。",
            "안녕하세요! 저는 합법적으로 무비자 입국한 외국인 여행객이라 여권에 종이 비자 스티커가 없습니다. 여권의 타원형 중국 입국 도장(또는 240시간 임시입국허가)을 확인해 주세요. 시스템 입력에 도움이 필요하시면 국가이민관리국 24시간 무료 공식 핫라인 12367로 전화하시면 안내받으실 수 있습니다. 감사합니다!"
          ),
        },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "How long does China airport immigration take?",
        "中国机场入境边检大概要排多久？",
        "中国の空港で入国審査にはどれくらい時間がかかりますか？",
        "중국 공항 입국심사는 보통 얼마나 걸리나요?"
      ),
      a: t4(
        "Typically 30–60 minutes at major hubs like PVG, PEK or CAN, or up to 90 minutes during evening arrival peaks. Completing the Online Arrival Card beforehand usually saves about 20 minutes.",
        "在浦东、首都、白云等大枢纽通常需要 30–60 分钟，晚间航班高峰期可能达 90 分钟。提前填好网上入境卡通常能省下约 20 分钟。",
        "浦東（PVG）・北京首都（PEK）・広州白雲（CAN）などの主要ハブ空港では通常30〜60分、夕方の到着ラッシュ時は最大90分ほどかかります。事前にオンライン入国カードを済ませておくと約20分短縮できます。",
        "푸둥(PVG)·서우두(PEK)·바이윈(CAN) 등 대형 허브 공항은 보통 30~60분, 저녁 입국 피크 시간대에는 최대 90분까지 걸립니다. 온라인 입국카드를 미리 작성해 두면 약 20분 정도 단축됩니다."
      ),
    },
    {
      q: t4(
        "How much transfer time do I need if my domestic flight leaves from a different airport in the same city?",
        "同城双机场转机（如浦东转虹桥）至少要留多久？",
        "同じ都市の別空港（浦東↔虹橋など）へ乗り継ぐ場合、最低何時間必要ですか？",
        "같은 도시 내 다른 공항(푸둥↔훙차오 등) 환승 시 최소 몇 시간을 잡아야 하나요?"
      ),
      a: t4(
        "Allow at least 4.5–5 hours for Shanghai PVG ↔ SHA, 5–5.5 hours for Chengdu TFU ↔ CTU, and 6+ hours for Beijing PKX ↔ PEK to cover immigration, baggage, cross-city transit and check-in cutoffs.",
        "上海浦东 PVG ↔ 虹桥 SHA 至少预留 4.5–5 小时，成都天府 TFU ↔ 双流 CTU 至少 5–5.5 小时，北京大兴 PKX ↔ 首都 PEK 至少 6 小时以上，以覆盖边检、取行李、跨城交通和值机截载时间。",
        "入国審査・荷物受取・空港間移動・チェックイン締切を含め、上海（PVG↔SHA）は最低4.5〜5時間、成都（TFU↔CTU）は5〜5.5時間、北京（PKX↔PEK）は6時間以上を確保してください。",
        "입국심사, 수하물 수취, 도심 이동, 체크인 마감 시간을 모두 고려해 상하이 PVG↔SHA 최소 4.5~5시간, 청두 TFU↔CTU 5~5.5시간, 베이징 PKX↔PEK 6시간 이상 여유를 두세요."
      ),
    },
    {
      q: t4(
        "Do I have to carry my physical passport every day after entering China?",
        "入境中国后每天出门都要随身带护照原件吗？",
        "中国滞在中、外出時は毎日パスポート原本を持ち歩く必要がありますか？",
        "중국 입국 후 매일 외출할 때마다 여권 원본을 들고 다녀야 하나요?"
      ),
      a: t4(
        "Yes. You need your physical passport for high-speed trains, domestic flights, major attractions like the Forbidden City and Tiananmen Square, and occasional police checks.",
        "是的。乘坐高铁、国内航班、进入故宫和天安门广场等核心景点以及偶尔的街头核验，都需要出示护照原件。",
        "はい。高速鉄道、国内線、故宮や天安門広場などの主要観光地の入場、さらに街中での身分確認の際もパスポート原本が必要です。",
        "네. 고속열차, 국내선 탑승, 자금성·천안문 광장 등 주요 관광지 입장, 그리고 간혹 있는 불시 신분 확인 시 여권 원본이 필요합니다."
      ),
    },
    {
      q: t4(
        "What is the 12367 hotline and does it speak English?",
        "12367 是什么电话？有英文服务吗？",
        "「12367」とは何の番号ですか？英語は通じますか？",
        "12367은 어떤 번호인가요? 영어 상담도 가능한가요?"
      ),
      a: t4(
        "12367 is the official 24/7 service hotline of China's National Immigration Administration. It offers Chinese, English and other language support for visa, transit, entry stamp and hotel registration questions.",
        "12367 是中国国家移民管理局 24 小时官方服务热线，提供中、英等多语种服务，专门解答签证、过境免签、入境章及外宾住宿登记等问题。",
        "12367は中国国家移民管理局の24時間公式サービスホットラインです。中国語・英語などの多言語に対応しており、ビザ・トランジット免除・入国スタンプ・ホテルの宿泊登記トラブルなどを相談できます。",
        "12367은 중국 국가이민관리국의 24시간 공식 서비스 핫라인입니다. 중국어·영어 등 다국어 상담을 제공하며 비자, 경유 무비자, 입국 도장, 외국인 호텔 등록 관련 문의를 지원합니다."
      ),
    },
  ],
  related: ["online-arrival-card", "airports", "240-hour-transit", "safety-health"],
};

export default guide;
