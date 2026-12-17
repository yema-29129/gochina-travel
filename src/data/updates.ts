import { t4, type L } from "@/lib/i18n";
import type { FaqItem, ToolId } from "@/data/types";
import type { JourneyStep } from "@/components/PreTripJourneyBar";

export interface PolicyUpdateExtraLink {
  path: string;
  badge: L;
  title: L;
  desc: L;
}

export interface PolicyUpdate {
  slug: string;
  date: string; // YYYY-MM-DD
  featured?: boolean;
  tag: L;
  tagTone: "red" | "blue" | "emerald" | "amber" | "violet" | "sky";
  sourceName: L;
  sourceUrl: string;
  journeyStep: JourneyStep;
  title: L;
  seoTitle: L;
  summary: L;
  impactSummary: L;
  whatChanged: L[];
  whoAffected: L;
  actionSteps: L[];
  toolIds: ToolId[];
  guideSlugs: string[];
  extraLinks?: PolicyUpdateExtraLink[];
  faq: FaqItem[];
}

export const POLICY_UPDATES: PolicyUpdate[] = [
  {
    slug: "hainan-visa-free-expanded-81-countries-2026",
    date: "2026-12-17",
    tag: t4("Visa Policy", "签证政策", "ビザ政策", "비자 정책"),
    tagTone: "emerald",
    sourceName: t4(
      "National Immigration Administration (NIA) — 6 Hainan FTP Measures (Dec 17, 2026)",
      "中国国家移民管理局《支持高标准建设海南自由贸易港 6 项政策措施》（2026-12-17）",
      "中国国家移民管理局（NIA）「海南自由貿易港6項支援措置」（2026-12-17）",
      "중국 국가이민관리국(NIA) 「하이난 자유무역항 6대 지원 조치」 (2026-12-17)"
    ),
    sourceUrl: "https://en.nia.gov.cn/",
    journeyStep: "visa",
    title: t4(
      "Hainan Adds 20 New 30-Day Visa-Free Countries (Now 81 Dedicated / 108 Total) + Guangzhou Airport Transit",
      "官宣：12 月 18 日起新增 20 国免签入境海南（专项扩至 81 国 / 叠加共 108 国），2027 年 2 月可经广州中转",
      "【速報】海南島30日ビザ免除に20カ国追加（計81カ国／全国枠込み108カ国）＋広州白雲空港経由に対応",
      "[속보] 12월 18일부터 하이난 30일 무비자 20개국 추가 (전용 81개국·총 108개국) + 광저우 공항 경유 허용"
    ),
    seoTitle: t4(
      "Hainan Visa-Free Expanded by 20 Countries (Dec 18, 2026): Full 81-Country List & 6 NIA Measures",
      "2026 年 12 月 18 日起新增 20 国免签入境海南：81 国完整名单、180 天医疗停留与广州中转新规",
      "海南島ビザ免除20カ国追加（2026年12月18日〜）：全81カ国・広州空港経由・医療180日滞在まとめ",
      "하이난 30일 무비자 20개국 확대 (2026년 12월 18일 시행): 81개국 명단·광저우 경유·의료 180일 체류"
    ),
    summary: t4(
      "On Dec 17, 2026, China's NIA announced 6 major Hainan Free Trade Port measures: adding 20 new countries to Hainan's 30-day visa-free list from Dec 18 (81 dedicated / 108 total), e-channel exit clearance, 180-day Boao medical stays, and Guangzhou Baiyun Airport (CAN) 24h transit starting Feb 1, 2027.",
      "2026 年 12 月 17 日，国家移民管理局发布支持高标准建设海南自贸港 6 项新政：12 月 18 日起新增摩尔多瓦、老挝、尼泊尔、约旦、瓦努阿图等 20 国 30 天免签入境海南（专项增至 81 国、叠加全国免签达 108 国），并配套快捷通道出境、博鳌 180 天医疗停留及 2027 年 2 月起经广州白云机场 24 小时中转入出境。",
      "2026年12月17日、中国国家移民管理局（NIA）は海南自由貿易港向け6大新措置を発表。12月18日よりモルドバ・ラオス・ネパール・ヨルダン等20カ国を海南30日ビザ免除に追加（専用81カ国／全国枠込み108カ国）、自動化ゲート出国・医療180日滞在・2027年2月からの広州白雲空港経由に対応します。",
      "2026년 12월 17일 중국 국가이민관리국(NIA)은 하이난 자유무역항 6대 신정책을 발표했습니다. 12월 18일부터 몰도바·라오스·네팔·요르단 등 20개국을 하이난 30일 무비자에 추가(전용 81개국·총 108개국)하고, 자동출국심사·보아오 180일 의료 체류 및 2027년 2월 광저우 바이윈 공항 24시간 경유를 도입합니다."
    ),
    impactSummary: t4(
      "Effective Dec 18, 2026: 20 more countries get 30-day visa-free entry to Hainan (now 81 dedicated / 108 total), plus from Feb 1, 2027 Hainan visa-free travelers can connect via Guangzhou Baiyun Airport (CAN) within 24 hours.",
      "2026 年 12 月 18 日起生效：海南 30 天免签新增 20 国至 81 国（叠加全国免签共 108 国）；2027 年 2 月 1 日起还允许经广州白云机场 24 小时内中转往返海南！",
      "2026年12月18日施行：海南30日ビザ免除に20カ国追加（計81カ国／全国枠込み108カ国）。さらに2027年2月1日からは広州白雲空港（CAN）での24時間以内乗継入出国も可能に！",
      "2026년 12월 18일 시행: 하이난 30일 무비자 20개국 추가(전용 81개국·총 108개국) + 2027년 2월 1일부터는 광저우 바이윈 공항(CAN) 24시간 경유 입출국까지 허용됩니다!"
    ),
    whatChanged: [
      t4(
        "20 New Countries Added (Effective Dec 18, 2026): Moldova, Laos, Timor-Leste, Nepal, Jordan, Vanuatu, Papua New Guinea, Cook Islands, Micronesia, Niue, Nauru, Kiribati, Trinidad and Tobago, Nicaragua, Bolivia, Guyana, Jamaica, Tunisia, Tanzania, and Zambia. Ordinary passport holders can stay up to 30 days in Hainan Province for tourism, business, visits, family visits, exhibitions, medical care, or sports—bringing Hainan's dedicated list to 81 countries (and 108 countries total when combined with China's nationwide visa-free policies).",
        "新增 20 国免签入境海南（2026 年 12 月 18 日起实施）：摩尔多瓦、老挝、东帝汶、尼泊尔、约旦、瓦努阿图、巴布亚新几内亚、库克群岛、密克罗尼西亚、纽埃、瑙鲁、基里巴斯、特立尼达和多巴哥、尼加拉瓜、玻利维亚、圭亚那、牙买加、突尼斯、坦桑尼亚、赞比亚。持普通护照来华旅游、商贸、访问、探亲、会展、医疗、体育竞技可自海南开放口岸免签停留 30 天；调整后海南专项免签增至 81 国，叠加全国性免签共 108 国可免签入境海南。",
        "20カ国を新規追加（2026年12月18日〜）：モルドバ、ラオス、東ティモール、ネパール、ヨルダン、バヌアツ、パプアニューギニア、クック諸島、ミクロネシア、ニウエ、ナウル、キリバス、トリニダード・トバゴ、ニカラグア、ボリビア、ガイアナ、ジャマイカ、チュニジア、タンザニア、ザンビア。一般旅券で観光・商用・親族訪問・展示会・医療・スポーツ目的で最大30日間海南省にビザなし滞在可能（海南専用81カ国・全国枠込み計108カ国）。",
        "20개국 신규 추가 (2026년 12월 18일 시행): 몰도바, 라오스, 동티모르, 네팔, 요르단, 바누아투, 파푸아뉴기니, 쿡 제도, 미크로네시아, 니우에, 나우루, 키리바시, 트리니다드 토바고, 니카라과, 볼리비아, 가이아나, 자메이카, 튀니지, 탄자니아, 잠비아. 일반 여권으로 관광·상용·친지 방문·전시·의료·스포츠 목적 최대 30일 하이난 무비자 체류 가능(전용 81개국·전국 무비자 합산 총 108개국)."
      ),
      t4(
        "Faster Border Clearance & Crew Change (Effective Dec 18, 2026): Foreigners holding e-passports who have already registered fingerprints and facial biometrics upon entry can use fast e-channels when exiting Hainan ports; eligible HK/Macau/Taiwan and Mainland residents can use face-scan smart e-channels. Foreign ship crew transferring via another Hainan port within 24 hours receive streamlined temporary entry permits.",
        "快捷通关与外籍船员换班便利（2026 年 12 月 18 日起实施）：持电子护照入境且已留存指纹、面相信息的外国人，自海南开放口岸出境时可直接走边检快捷通道；符合条件的港澳台及内地居民可使用智能快捷通道“刷脸”通行；24 小时内异地换班离境的外籍船员免办停留证件。",
        "自動化ゲート出国＆船員交代簡素化（2026年12月18日〜）：IC旅券で入国時に指紋・顔情報を登録済みの外国人は海南口岸の出国時に自動化ゲートを利用可能。24時間以内に海南他港から離境する外国船員の手続きも簡素化されます。",
        "자동출국심사 및 외국인 선원 교대 간소화 (2026년 12월 18일 시행): 전자여권 입국 시 지문·안면 정보를 등록한 외국인은 하이난 출국 시 자동심사대를 이용할 수 있으며, 24시간 내 하이난 타 항구 출국 선원의 절차도 간소화됩니다."
      ),
      t4(
        "180-Day Medical Tourism Stay in Boao Lecheng (Effective Dec 18, 2026): Foreign patients visiting the Boao Lecheng International Medical Tourism Pilot Zone or designated Hainan hospitals with international departments can apply for a stay permit or private-affairs visa for up to 180 days per stay within Hainan—plus up to 2 accompanying caregivers.",
        "海南就医体检最长停留 180 天（2026 年 12 月 18 日起实施）：前往海南博鳌乐城国际医疗旅游先行区及指定涉外医疗机构就医体检的外国人，原停留期不够时可凭医院证明申办停留证件或换发私人事务签证，单次最长 180 天（限海南省内），并允许最多 2 名陪护人员随同办理。",
        "博鰲楽城などでの医療滞在最大180日（2026年12月18日〜）：博鰲楽城国際医療観光先行区や指定医療機関での治療・健診で長期滞在が必要な場合、医療機関証明により海南省内限定で最大180日の滞在許可・私事ビザへ切替可能（付き添い2名まで同伴可）。",
        "보아오 러청 등 하이난 의료 체류 최대 180일 (2026년 12월 18일 시행): 보아오 러청 국제의료관광선행구 및 지정 국제의료기관 진료·검진 외국인은 병원 증명서로 하이난 내 최대 180일 체류 허가·사적 용무 비자 전환이 가능합니다(보호자 최대 2인 동반 가능)."
      ),
      t4(
        "Guangzhou Baiyun Airport (CAN) Transit Corridor & Digital Service Code (Effective Feb 1, 2027): Starting February 1, 2027, Hainan visa-free travelers will be allowed to land at Guangzhou Baiyun International Airport (CAN), clear immigration, and catch a domestic flight to Hainan within 24 hours (and exit either directly from Hainan or back via CAN within 24 hours). Hainan will also pilot a voluntary digital Entry-Exit Document Service Code for smoother hotel, transport, and banking checks.",
        "经广州白云机场 24 小时中转海南 + 证件服务码试点（2027 年 2 月 1 日起实施）：适用海南免签的外国人届时可先飞抵广州白云国际机场（CAN）办理入境，并在 24 小时内转乘国内航班赴海南停留 30 天，离境时既可从海南直出，也可经广州白云机场 24 小时内中转出境；同期试点外籍“出入境证件服务码”便利住宿、交通与金融场景。",
        "広州白雲空港（CAN）経由24時間乗継＆電子サービスコード（2027年2月1日〜）：海南ビザ免除対象者が広州白雲国際空港から入国し、24時間以内に国内線で海南へ移動して30日滞在（出国も海南直出または広州24時間経由可）できるようになり、交通・ホテル・金融で使える出入国証件サービスコードも試験導入されます。",
        "광저우 바이윈 공항(CAN) 24시간 경유 및 디지털 서비스 코드 시범 운영 (2027년 2월 1일 시행): 하이난 무비자 대상 외국인이 광저우 바이윈 공항으로 입국해 24시간 내 국내선으로 하이난에 이동·30일 체류(출국도 하이난 직출국 또는 광저우 24시간 경유 가능)할 수 있게 되며, 교통·숙박·금융용 출입국 서비스 코드도 시범 도입됩니다."
      ),
    ],
    whoAffected: t4(
      "Ordinary passport holders from the 20 newly added countries (Moldova, Laos, Nepal, Jordan, Jamaica, Bolivia, Tanzania, Pacific island nations, etc.) and all 81 Hainan visa-free countries (including US, Indonesia, Philippines, Vietnam, Ukraine) planning Sanya/Haikou beach holidays, Boao medical trips, or 2027 flights connecting via Guangzhou.",
      "摩尔多瓦、老挝、尼泊尔、约旦、牙买加、玻利维亚、坦桑尼亚及太平洋岛国等 20 个新增国家公民，以及美国、印尼、菲律宾、越南、乌克兰等全部 81 国（叠加全国共 108 国）计划赴三亚/海口度假、博鳌就医或 2027 年经广州中转海南的国际旅客。",
      "新規追加20カ国（モルドバ・ラオス・ネパール・ヨルダン・ジャマイカ等）および米国・インドネシア・ベトナム・フィリピン等を含む海南対象81カ国（全国枠込み108カ国）の旅行者・医療渡航者・広州経由予定者。",
      "신규 추가 20개국(몰도바·라오스·네팔·요르단·자메이카 등)과 미국·인도네시아·베트남·필리핀 등 하이난 81개국(전국 무비자 포함 총 108개국) 여행객 및 보아오 의료 방문객·2027년 광저우 경유 예정자."
    ),
    actionSteps: [
      t4(
        "Check your passport tier: If you are on Hainan's 81-country list (but not China's nationwide 30-day list), remember your stay is restricted to Hainan Province only—do NOT book onward domestic flights to Shanghai or Beijing without a visa or valid 240h transit route.",
        "先确认你的护照属于哪一档：若仅适用海南 81 国专项免签（不在全国 30 天免签名单内），停留范围严格限定在海南省内，切勿在无签证情况下自行购买三亚飞上海/北京等内地机票。",
        "パスポート条件を確認：海南81カ国枠のみ対象（全国30日免除対象外）の場合、滞在は海南省内限定です。ビザや240時間乗継条件なしで上海・北京行き国内線を予約しないでください。",
        "여권 자격 확인: 하이난 81개국 전용 무비자만 해당하는 경우(전국 30일 무비자 미대상) 체류 범위가 하이난성 내로 엄격히 제한되므로 상하이·베이징행 국내선을 별도 비자 없이 예매하면 안 됩니다."
      ),
      t4(
        "Before Feb 1, 2027, fly directly into Haikou (HAK) or Sanya (SYX) (or connect via Hong Kong/Macau/overseas); from Feb 1, 2027 onward, connecting via Guangzhou Baiyun Airport (CAN) within 24 hours is officially allowed.",
        "2027 年 2 月 1 日之前请直飞海口（HAK）/三亚（SYX）或经香港/澳门/海外转机入境；2027 年 2 月 1 日起可合规经广州白云机场（CAN）24 小时内中转往返海南。",
        "2027年1月末までは海口（HAK）・三亜（SYX）へ直行または香港・海外経由で入国してください。2027年2月1日以降は広州白雲空港（CAN）24時間以内乗継が解禁されます。",
        "2027년 1월 말까지는 하이커우(HAK)·싼야(SYX) 직항 또는 홍콩·해외 경유로 입국해야 하며, 2027년 2월 1일부터 광저우 바이윈 공항(CAN) 24시간 내 경유가 공식 허용됩니다."
      ),
      t4(
        "Fill out the free NIA 12367 Online Arrival Card 24–72 hours before departure, prepare your return flight and Hainan hotel booking, and set up Alipay/WeChat Pay before boarding.",
        "出发前 24–72 小时提前填好免费的 NIA 12367 网上入境卡，备好返程机票与海南酒店确认单，并提前绑好支付宝/微信外卡。",
        "出発24〜72時間前に無料のNIA 12367オンライン入国カードを申請し、帰国便・海南ホテル予約確認書とアリペイ/WeChatPayを準備しておきましょう。",
        "출발 24~72시간 전 무료 NIA 12367 온라인 입국카드를 작성하고 귀국 항공권·하이난 호텔 예약서와 알리페이·위챗페이를 미리 준비하세요."
      ),
    ],
    toolIds: ["visa-checker"],
    guideSlugs: ["special-visa-free", "visa-free-countries", "online-arrival-card"],
    faq: [
      {
        q: t4(
          "Which 20 new countries were added to Hainan's 30-day visa-free policy on Dec 18, 2026?",
          "2026 年 12 月 18 日起新增免签入境海南的 20 个国家是哪些？",
          "2026年12月18日に海南島30日ビザ免除へ追加された20カ国はどこですか？",
          "2026년 12월 18일 하이난 30일 무비자에 새로 추가된 20개국은 어디인가요?"
        ),
        a: t4(
          "The 20 newly added countries are: Moldova, Laos, Timor-Leste, Nepal, Jordan, Vanuatu, Papua New Guinea, Cook Islands, Micronesia, Niue, Nauru, Kiribati, Trinidad and Tobago, Nicaragua, Bolivia, Guyana, Jamaica, Tunisia, Tanzania, and Zambia—bringing Hainan's dedicated list from 61 to 81 countries (108 total including nationwide visa-free policies).",
          "新增 20 国完整名单为：摩尔多瓦、老挝、东帝汶、尼泊尔、约旦、瓦努阿图、巴布亚新几内亚、库克群岛、密克罗尼西亚、纽埃、瑙鲁、基里巴斯、特立尼达和多巴哥、尼加拉瓜、玻利维亚、圭亚那、牙买加、突尼斯、坦桑尼亚、赞比亚。调整后海南专项免签达 81 国，叠加全国性免签共 108 国。",
          "新規20カ国はモルドバ、ラオス、東ティモール、ネパール、ヨルダン、バヌアツ、パプアニューギニア、クック諸島、ミクロネシア、ニウエ、ナウル、キリバス、トリニダード・トバゴ、ニカラグア、ボリビア、ガイアナ、ジャマイカ、チュニジア、タンザニア、ザンビアです（計81カ国／全国枠込み108カ国）。",
          "신규 20개국은 몰도바, 라오스, 동티모르, 네팔, 요르단, 바누아투, 파푸아뉴기니, 쿡 제도, 미크로네시아, 니우에, 나우루, 키리바시, 트리니다드 토바고, 니카라과, 볼리비아, 가이아나, 자메이카, 튀니지, 탄자니아, 잠비아입니다(전용 81개국·총 108개국)."
        ),
      },
      {
        q: t4(
          "Can Hainan visa-free travelers fly via Guangzhou Baiyun Airport (CAN) now?",
          "适用海南免签的外国人现在就能经广州白云机场转机去海南吗？",
          "海南ビザ免除の旅行者は今すぐ広州白雲空港経由で海南へ行けますか？",
          "하이난 무비자 여행객은 지금 바로 광저우 바이윈 공항을 경유해 갈 수 있나요?"
        ),
        a: t4(
          "Starting February 1, 2027! While the 20-country expansion takes effect on December 18, 2026, the Guangzhou Baiyun International Airport (CAN) 24-hour transit entry/exit measure for Hainan visa-free travelers begins on February 1, 2027.",
          "该项措施将于 2027 年 2 月 1 日起正式实施！注意区分时间点：新增 20 国免签、快捷通道出境与 180 天医疗停留自 2026 年 12 月 18 日起实施；经广州白云机场 24 小时中转入出境与出入境证件服务码试点自 2027 年 2 月 1 日起实施。",
          "2027年2月1日から開始です！20カ国追加・自動化ゲート出国・180日医療滞在は2026年12月18日開始ですが、広州白雲空港24時間乗継と電子サービスコードは2027年2月1日開始ですので日程にご注意ください。",
          "2027년 2월 1일부터 시행됩니다! 20개국 추가·자동출국심사·180일 의료 체류는 2026년 12월 18일부터, 광저우 바이윈 공항 24시간 경유와 서비스 코드 시범 운영은 2027년 2월 1일부터 적용됩니다."
        ),
      },
      {
        q: t4(
          "Can I still leave Hainan for Shanghai or Beijing on the Hainan-only 81-country visa-free policy?",
          "凭海南 81 国专项免签入境后，可以坐飞机去上海或北京吗？",
          "海南81カ国専用ビザ免除で入国後、上海や北京へ移動できますか？",
          "하이난 81개국 전용 무비자로 입국한 뒤 상하이나 베이징으로 이동할 수 있나요?"
        ),
        a: t4(
          "No (unless your passport separately qualifies for China's nationwide 30-day visa-free policy or you hold a Chinese visa). The Hainan-only visa-free scheme restricts your stay strictly within Hainan Province (except 24-hour airport transit via Guangzhou Baiyun starting Feb 1, 2027).",
          "不可以（除非你的护照本身同时符合中国全国性 30 天免签政策或持有中国签证）。海南专项免签的活动范围仍严格限定在海南省行政区域内（2027 年 2 月起仅额外允许经广州白云机场 24 小时内中转入出境）。",
          "いいえ（全国30日ビザ免除対象国または中国ビザ所持者を除く）。海南専用ビザ免除の滞在範囲は海南省内に限定されます（2027年2月以降は広州白雲空港24時間乗継のみ追加許可）。",
          "아니요(전국 30일 무비자 대상 국적이거나 중국 비자가 별도로 있는 경우 제외). 하이난 전용 무비자는 하이난성 내 체류로 제한됩니다(2027년 2월부터 광저우 바이윈 공항 24시간 환승만 추가 허용)."
        ),
      },
    ],
  },
  {
    slug: "canton-fair-2027-spring-autumn-dates-visa",
    date: "2026-12-05",
    tag: t4("Trade & Events", "展会与商旅", "展示会・ビジネス", "전시회·비즈니스"),
    tagTone: "violet",
    sourceName: t4("Canton Fair Official", "中国进出口商品交易会（广交会）官网", "広州交易会（カントンフェア）公式", "광저우 캔톤페어 공식 웹사이트"),
    sourceUrl: "https://www.cantonfair.org.cn/en-US",
    journeyStep: "visa",
    title: t4(
      "2027 Canton Fair Dates, Visa-Free Entry & Guangzhou Metro Access Guide",
      "2027 广交会春秋两季排期、50 国 30 天免签商务入境与广州地铁指南",
      "2027年広州交易会（カントンフェア）日程・30日ビザ免除・地下鉄アクセス完全ガイド",
      "2027 광저우 캔톤페어 일정·30일 무비자 비즈니스 입국 및 지하철 이용 가이드"
    ),
    seoTitle: t4(
      "2027 Canton Fair Dates (Phase 1–3), Visa-Free Business Entry & Metro Line 8",
      "2027 广交会时间表（1–3 期）、商务免签与 8 号线地铁攻略",
      "2027年広州交易会（第1〜3期）日程・ビザ免除ビジネス入国・地下鉄8号線ガイド",
      "2027 캔톤페어(1~3기) 일정·비즈니스 무비자 입국 및 광저우 지하철 8호선 안내"
    ),
    summary: t4(
      "2027 Spring (141st) and Autumn (142nd) Canton Fair Phase 1–3 schedule in Guangzhou, 30-day visa-free business entry for 50 countries (incl. UK & Canada, extended through Dec 31, 2028), 240-hour transit for US/Mexico/Indonesia buyers, and Line 8 metro access.",
      "2027 年春季（第 141 届）与秋季（第 142 届）广交会三期排期、50 国 30 天商务免签（含英/加，已延至 2028 年底）、美国/墨西哥/印尼等买家 240 小时过境免签及地铁 8 号线新港东/琶洲站实操指南。",
      "2027年春（第141回）・秋（第142回）広州交易会の第1〜3期日程、50カ国30日ビジネスビザ免除（英・加含む、2028年末まで延長）、米国等のバイヤー向け240時間トランジット活用法と地下鉄8号線アクセスを解説。",
      "2027년 춘계(141회)·추계(142회) 광저우 캔톤페어 1~3기 일정, 50개국 30일 비즈니스 무비자(영국·캐나다 포함, 2028년 말까지 연장), 미국 등 바이어용 240시간 경유 무비자 및 8호선 이동 안내."
    ),
    impactSummary: t4(
      "Buyers from 50 countries (incl. UK, Canada, EU, Japan, Korea & Australia) can attend visa-free for 30 days through 2028; US and other 240h-eligible buyers can cover a full 5-day phase via 240h transit.",
      "50 国买家（含英、加、欧、日、韩、澳）可凭护照 30 天免签参展（单方面免签已延至 2028 年底）；美国等适用过境免签国家的买家可用 240 小时过境免签覆盖单期 5 天展程。",
      "英・加・欧州・日本・韓国・豪州など50カ国のバイヤーは30日間ビザ免除（2028年末まで延長済）で商談可能。米国等のバイヤーも240時間トランジットで1期分（5日間）を十分カバーできます。",
      "영국·캐나다·유럽·한국·일본·호주 등 50개국 바이어는 30일 무비자(2028년 말까지 연장)로 참가 가능하며, 미국 등 바이어도 240시간 경유 무비자로 1개 기수(5일) 전체를 소화할 수 있습니다."
    ),
    whatChanged: [
      t4(
        "The 141st Spring Session runs April 15–19 (Phase 1: Electronics, Machinery & Hardware), April 23–27 (Phase 2: Home, Gifts & Building Materials), and May 1–5, 2027 (Phase 3: Textiles, Apparel, Toys & Health).",
        "2027 春季第 141 届广交会排期：第一期 4 月 15–19 日（电子家电/机械五金）、第二期 4 月 23–27 日（家居礼品/建材）、第三期 5 月 1–5 日（纺织服装/玩具/健康休闲）。",
        "2027年春（第141回）は、第1期：4月15〜19日（電子・機械・金物）、第2期：4月23〜27日（日用品・ギフト・建材）、第3期：5月1〜5日（繊維・アパレル・玩具・ヘルスケア）で開催予定です。",
        "2027년 춘계(제141회)는 1기 4월 15~19일(전자·기계·하드웨어), 2기 4월 23~27일(홈·기프트·건축자재), 3기 5월 1~5일(섬유·의류·완구·헬스케어)로 진행됩니다."
      ),
      t4(
        "The 142nd Autumn Session follows the traditional October–November cadence: October 15–19 (Phase 1), October 23–27 (Phase 2), and October 31–November 4, 2027 (Phase 3) at the Pazhou Complex in Guangzhou.",
        "2027 秋季第 142 届广交会沿用传统档期：第一期 10 月 15–19 日、第二期 10 月 23–27 日、第三期 10 月 31 日–11 月 4 日，展馆仍在广州琶洲展馆。",
        "2027年秋（第142回）は例年通り広州・琶洲（パージョウ）会場にて、第1期：10月15〜19日、第2期：10月23〜27日、第3期：10月31日〜11月4日の日程で実施されます。",
        "2027년 추계(제142회)는 기존과 동일하게 광저우 파저우 전시장에서 1기 10월 15~19일, 2기 10월 23~27일, 3기 10월 31일~11월 4일 일정으로 열립니다."
      ),
      t4(
        "Ordinary passport holders from 50 unilateral visa-free countries (including Germany, France, Italy, UK, Canada, Japan, South Korea, and Australia—49 of which were officially extended through December 31, 2028) plus 29 mutual visa-free partners (including Singapore and Malaysia) qualify for 30-day business entry without an M visa or invitation letter.",
        "50 个 30 天单方面免签国家（含德、法、意、英、加、日、韩、澳等，其中 49 国已官宣延期至 2028 年 12 月 31 日）及 29 个双边互免国（含新加坡、马来西亚等）普通护照持有人可直接 30 天免签入境参展，无需提前办理 M 商贸签证或官方邀请函。",
        "ドイツ・フランス・イタリア・英国・カナダ・日本・韓国・オーストラリアなど50カ国の30日一方的ビザ免除国（うち49カ国は2028年12月31日まで延長確定）および相互免除国（シンガポール・マレーシア等）の一般旅券保持者は、Mビザや招聘状なしで30日間のビジネス入国が可能です。",
        "독일·프랑스·이탈리아·영국·캐나다·일본·한국·호주 등 50개 30일 단방 무비자 국가(49개국 2028년 12월 31일까지 연장 확정)와 29개 상호 무비자 국가(싱가포르·말레이시아 등) 일반 여권 소지자는 M비자나 초청장 없이 30일 무비자로 전시회 비즈니스 입국이 가능합니다."
      ),
      t4(
        "Buyers from the US, Mexico, Indonesia, Vietnam, and other 240-hour transit-eligible countries outside the 30-day list can enter via Guangzhou Baiyun Airport (CAN), Shenzhen Bao'an (SZX), or Hong Kong West Kowloon HSR and stay up to 10 full days when continuing to a third country or region (such as Hong Kong or Macau).",
        "美国、墨西哥、印尼、越南等未纳入 30 天免签但适用 240 小时过境免签国家的买家，只要行程满足 A → 中国内地 → C（如经香港或澳门出境），即可经广州白云机场（CAN）、深圳宝安机场（SZX）或香港西九龙高铁口岸入境，停留最长 10 天。",
        "米国・メキシコ・インドネシア・ベトナムなど30日免除対象外で240時間トランジット免除対象国のバイヤーは、第三国・地域（香港・マカオ等）へ抜けるA→中国→Cルートを組めば、広州白雲空港・深圳宝安空港・香港西九龍駅から入国して最大10日間滞在できます。",
        "미국·멕시코·인도네시아·베트남 등 30일 무비자 미대상국이지만 240시간 경유 무비자에 해당하는 바이어는 제3국·지역(홍콩·마카오 등)으로 출국하는 A→중국→C 노선을 이용하면 광저우 바이윈공항(CAN)·선전 바오안공항(SZX)·홍콩 웨스트카오룽 고속철 역을 통해 최대 10일간 체류할 수 있습니다."
      ),
    ],
    whoAffected: t4(
      "International sourcing buyers, distributors, brand founders, and factory-visit travelers heading to Guangzhou in spring or autumn 2027.",
      "计划于 2027 年春、秋两季赴广州观展、选品、看厂的海外采购商、品牌方与外贸从业者。",
      "2027年春・秋に広州へ仕入れ・商談・工場視察で渡航する海外バイヤー、商社担当者、ブランドオーナー。",
      "2027년 춘계·추계 광저우 전시회 참관, 소싱, 공장 방문을 계획 중인 해외 바이어 및 무역 실무자."
    ),
    actionSteps: [
      t4(
        "Check whether your passport qualifies for 30-day visa-free entry or needs a 240-hour A → China → C itinerary (or an M visa for multi-phase stays over 10 days).",
        "先确认你的护照是否属于 50 国 30 天免签范围；若需使用 240 小时过境免签，务必提前订好前往第三国/地区（含港澳）的联程出境机票或船票；跨多期停留超 10 天建议办 M 签。",
        "まず30日ビザ免除対象かを確認。240時間トランジットを使う場合は第三国・地域行きの出国チケットを事前予約し、10日超の複数期滞在ならMビザを取得しましょう。",
        "먼저 여권이 30일 무비자 대상인지 확인하세요. 240시간 경유 무비자 이용 시 제3국·지역행 출국 티켓을 미리 예매해야 하며, 10일 이상 여러 기수를 연속 참관한다면 M비자가 안전합니다."
      ),
      t4(
        "Pre-register your Overseas Buyer Badge on the official Canton Fair website and collect the badge at Guangzhou Baiyun Airport or designated partner hotels to skip the 90-minute Pazhou morning queue.",
        "提前在广交会官网预登记境外采购商证，落地广州白云机场或在合作酒店前台直接办证，可避开琶洲展馆早高峰 90 分钟长队。",
        "広州交易会公式サイトで海外バイヤー証を事前登録し、白雲空港や提携ホテルのカウンターで事前発券しておくと、朝の会場の長蛇の列を回避できます。",
        "캔톤페어 공식 홈페이지에서 해외 바이어 배지를 사전 등록한 뒤 바이윈 공항이나 지정 제휴 호텔에서 미리 수령하면 아침 전시장 대기줄을 크게 줄일 수 있습니다."
      ),
      t4(
        "Take Guangzhou Metro Line 8: exit at Xingangdong (新港东, Exit A) for Area A, or Pazhou (琶洲, Exit A/B/C) for Areas B, C, and D. Avoid taxis between 17:00 and 19:30 when Pazhou roads gridlock.",
        "前往展馆首选广州地铁 8 号线：A 区在新港东站 A 口出，B/C/D 区在琶洲站 A/B/C 口出。每日 17:00–19:30 散场高峰琶洲周边极度拥堵，尽量乘地铁再换乘打车。",
        "会場へは広州地下鉄8号線が最も確実です。Aエリアは「新港東駅」A出口、B・C・Dエリアは「琶洲駅」A/B/C出口を利用してください。17:00〜19:30は周辺道路が大渋滞するためタクシーは避けるのが賢明です。",
        "전시장 이동은 광저우 지하철 8호선이 가장 빠릅니다. A구역은 신강둥(新港东)역 A출구, B·C·D구역은 파저우(琶洲)역 A/B/C출구에서 내리세요. 17:00~19:30 퇴장 시간대는 도로 정체가 심하므로 택시보다 지하철을 권장합니다."
      ),
      t4(
        "Book hotels in Zhujiang New Town (Line 3/5) or along Line 8 at least 60–90 days ahead—Canton Fair rates routinely double or triple within 3 weeks of opening.",
        "珠江新城（3/5 号线）或地铁 8 号线沿线酒店建议提前 60–90 天预订，开幕前 3 周房价通常会翻倍甚至三倍。",
        "珠江新城（3・5号線）や8号線沿線のホテルは60〜90日前の予約が鉄則です。開催3週間前には料金が2〜3倍に跳ね上がります。",
        "주장신성(3·5호선) 또는 8호선 인근 호텔은 최소 60~90일 전에 예약하세요. 개막 3주 전에는 숙박 요금이 2~3배까지 오르는 경우가 흔합니다."
      ),
    ],
    toolIds: ["visa-checker"],
    guideSlugs: ["visa-free-countries", "240-hour-transit"],
    extraLinks: [
      {
        path: "/cities/guangzhou",
        badge: t4("City Guide", "城市攻略", "都市ガイド", "도시 가이드"),
        title: t4("Guangzhou Complete Travel & Business Guide", "广州完整出行与商旅攻略", "広州完全旅行・ビジネスガイド", "광저우 여행 및 비즈니스 완벽 가이드"),
        desc: t4(
          "Baiyun Airport transfers, best neighborhoods near Pazhou, Cantonese dining, and 240h transit rules.",
          "白云机场进城交通、琶洲及珠江新城住宿选址、地道粤菜与 240 小时过境实操。",
          "白雲空港アクセス、琶洲・珠江新城のホテル選び、広東グルメ、240時間トランジット詳細。",
          "바이윈 공항 이동, 파저우·주장신성 추천 숙소 지역, 광둥 맛집 및 240시간 경유 규정 안내."
        ),
      },
      {
        path: "/metro/guangzhou",
        badge: t4("Metro Map", "地铁线路", "地下鉄マップ", "지하철 노선도"),
        title: t4("Guangzhou Metro Line 8 & Airport Line Map", "广州地铁 8 号线与机场快线图解", "広州地下鉄8号線＆空港線マップ", "광저우 지하철 8호선·공항선 노선 안내"),
        desc: t4(
          "How to ride Line 8 to Xingangdong/Pazhou, Alipay QR transit pass setup, and Line 3 airport transfers.",
          "8 号线直达新港东/琶洲换乘指引、支付宝乘车码开通与 3 号线机场接驳攻略。",
          "新港東・琶洲駅への乗換案内、アリペイ交通QRコード設定、3号線空港アクセス方法。",
          "신강둥·파저우역 환승 경로, 알리페이 교통 QR 설정 및 3호선 공항 환승 방법."
        ),
      },
    ],
    faq: [
      {
        q: t4(
          "Can I attend the Canton Fair on China's 30-day visa-free policy?",
          "可以用中国 30 天免签政策直接参加广交会吗？",
          "中国の30日ビザ免除で広州交易会に参加できますか？",
          "중국 30일 무비자로 캔톤페어에 참가할 수 있나요?"
        ),
        a: t4(
          "Yes. Business, trade, and exhibition visits are explicitly included in the 30-day visa-free scope for eligible ordinary passport holders. Carry your hotel booking, return flight, and Canton Fair pre-registration confirmation.",
          "可以。30 天免签明确涵盖商贸、考察与展会访问。入境时建议准备好酒店预订单、返程机票和广交会预登记确认件备查。",
          "はい。30日ビザ免除の目的に商談・展示会視察が含まれています。入国審査用にホテル予約、帰国便、広州交易会の事前登録控えを持参するとスムーズです。",
          "네, 가능합니다. 30일 무비자 목적에 비즈니스·무역·전시회 참관이 명시적으로 포함됩니다. 입국 시 호텔 예약서, 귀국 항공권, 캔톤페어 사전등록 확인서를 지참하세요."
        ),
      },
      {
        q: t4(
          "Can US buyers use the 240-hour visa-free transit for the Canton Fair (and what about UK & Canada)?",
          "美国买家能用 240 小时过境免签去广交会吗？英国和加拿大买家呢？",
          "米国バイヤーは240時間トランジット免除で広州交易会に行けますか？英国・カナダは？",
          "미국 바이어도 240시간 경유 무비자로 캔톤페어에 갈 수 있나요? 영국·캐나다는?"
        ),
        a: t4(
          "Yes. US buyers can use 240-hour transit by entering an eligible Guangdong port from Country A and departing to a different Country/Region C (such as Hong Kong, Macau, or a third country) within 240 hours (note: Shenzhen land checkpoints are exit-only, while West Kowloon HSR allows both entry and exit). UK and Canadian ordinary passport holders do not even need transit routing—both are in China's 30-day unilateral visa-free policy extended through December 31, 2028.",
          "可以。美国买家只要从国家/地区 A 入境广东指定口岸，并在 240 小时内离境前往不同的国家/地区 C（如香港、澳门或第三国）即可（注意深圳陆路口岸仅支持出境，香港西九龙高铁口岸支持入境与出境）。英国与加拿大普通护照持有人则已纳入 30 天单方面免签名单（延期至 2028 年 12 月 31 日），可直接往返参展无需过境限制。",
          "はい。米国バイヤーは国Aから広東省の対象口岸へ入国し、240時間以内に別の国・地域C（香港・マカオ・第三国）へ出国するルートで利用可能です（深圳の陸路国境は出国専用、香港西九龍駅は入出国とも対応）。なお英国・カナダの一般旅券保持者は30日一方的ビザ免除（2028年12月31日まで延長）対象のため、単純往復でそのまま参加できます。",
          "네. 미국 바이어는 국가 A에서 광둥성 지정 항구로 입국해 240시간 이내에 다른 국가·지역 C(홍콩·마카오·제3국)로 출국하는 일정이면 가능합니다(선전 육로 국경은 출국 전용, 홍콩 웨스트카오룽 고속철 역은 입출국 모두 지원). 영국과 캐나다 일반 여권 소지자는 2028년 12월 31일까지 연장된 30일 단방 무비자 대상이므로 경유 조건 없이 단순 왕복으로 참가할 수 있습니다."
        ),
      },
      {
        q: t4(
          "Which Guangzhou Metro station serves the Canton Fair Complex?",
          "广交会展馆坐广州地铁到哪一站？",
          "広州交易会会場の最寄り地下鉄駅はどこですか？",
          "캔톤페어 전시장과 가장 가까운 광저우 지하철역은 어디인가요?"
        ),
        a: t4(
          "Both stations are on Line 8: use Xingangdong Station (新港东站, Exit A) for Area A, and Pazhou Station (琶洲站, Exits A, B, or C) for Areas B, C, and D.",
          "均在广州地铁 8 号线：去 A 区在新港东站 A 口出；去 B、C、D 区在琶洲站 A、B 或 C 口出。",
          "どちらも地下鉄8号線です。Aエリアは「新港東駅（Xingangdong）」A出口、B・C・Dエリアは「琶洲駅（Pazhou）」A・B・C出口が直結しています。",
          "모두 지하철 8호선입니다. A구역은 신강둥(Xingangdong)역 A출구, B·C·D구역은 파저우(Pazhou)역 A·B·C출구에서 내리면 바로 연결됩니다."
        ),
      },
    ],
  },
  {
    slug: "china-30-day-visa-free-extended-2026-2027",
    date: "2026-12-01",
    tag: t4("Visa Policy", "签证政策", "ビザ政策", "비자 정책"),
    tagTone: "red",
    sourceName: t4("Ministry of Foreign Affairs — Notice on Extending Unilateral Visa-Free Policy (Dec 1, 2026)", "中国领事服务网《关于延长单方面免签政策的通知》（2026-12-01）", "中国外交部領事サービス網「一方的ビザ免除政策延長に関する通知」（2026-12-01）", "중국 외교부 영사서비스망 「단방 무비자 정책 연장 공지」 (2026-12-01)"),
    sourceUrl: "https://cs.mfa.gov.cn/zyxx/202612/t20261201_12070696.html",
    journeyStep: "visa",
    title: t4(
      "China Extends 30-Day Unilateral Visa-Free Policy for 49 Countries Until Dec 31, 2028 (Incl. UK, Canada, EU, Japan & Korea)",
      "官宣：中国对法国、英国、加拿大、日韩澳等 49 国 30 天单方面免签政策延期至 2028 年 12 月 31 日",
      "【公式発表】中国、日本・韓国・英・加・豪・欧州など49カ国の30日一方的ビザ免除を2028年12月31日まで延長",
      "[공식] 중국, 한국·일본·영국·캐나다·호주·유럽 등 49개국 30일 단방 무비자 2028년 12월 31일까지 연장"
    ),
    seoTitle: t4(
      "China 30-Day Visa-Free Extended to Dec 31, 2028: Full 49-Country Official MFA List (Incl. UK & Canada)",
      "中国 49 国 30 天单方面免签延期至 2028 年 12 月 31 日：外交部完整名单与入境规则",
      "中国30日ビザ免除2028年12月31日まで延長：外交部公式49カ国一覧（日本・韓国・英・加含む）",
      "중국 30일 무비자 2028년 12월 31일까지 연장: 외교부 공식 49개국 명단(한국·영국·캐나다 포함)"
    ),
    summary: t4(
      "On December 1, 2026, China's Ministry of Foreign Affairs officially extended the 30-day unilateral visa-free policy for 49 countries (France, Germany, UK, Canada, Japan, South Korea, Australia, New Zealand, Russia, Sweden, Brazil, Saudi Arabia & more) through 24:00 on December 31, 2028.",
      "2026 年 12 月 1 日，中国外交部领事服务网正式发布《关于延长单方面免签政策的通知》：对法国、德国、英国、加拿大、日本、韩国、澳大利亚、新西兰、俄罗斯、瑞典、巴西、沙特等 49 国单方面免签政策统一延期至 2028 年 12 月 31 日 24 时（单次最长 30 天）。",
      "2026年12月1日、中国外交部領事サービス網は、日本・韓国・フランス・ドイツ・英国・カナダ・オーストラリア・ニュージーランド・ロシア・スウェーデン・ブラジル・サウジアラビア等49カ国に対する30日間一方的ビザ免除措置を2028年12月31日24時まで延長すると正式発表しました。",
      "2026년 12월 1일 중국 외교부 영사서비스망은 한국·일본·프랑스·독일·영국·캐나다·호주·뉴질랜드·러시아·스웨덴·브라질·사우디아라비아 등 49개국에 대한 30일 단방 무비자 정책을 2028년 12월 31일 24시까지 연장한다고 공식 발표했습니다."
    ),
    impactSummary: t4(
      "Official MFA notice (Dec 1, 2026): 49 countries—including the UK, Canada, Japan, South Korea, Australia, New Zealand, EU/Schengen states, Russia, Brazil, and Gulf states—now enjoy 30-day visa-free entry all the way through Dec 31, 2028 (24:00).",
      "外交部 2026 年 12 月 1 日正式公告：法国、英国、加拿大、日本、韩国、澳大利亚、新西兰、俄罗斯、巴西、沙特等 49 国 30 天单方面免签全部延期至 2028 年 12 月 31 日 24 时（含文莱共 50 国单方面免签）。",
      "外交部2026年12月1日公式通知：日本・韓国・英国・カナダ・豪州・NZ・欧州諸国・ロシア・ブラジル等49カ国の30日一方的ビザ免除が2028年12月31日24時まで延長確定（ブルネイ含め計50カ国）。",
      "외교부 2026년 12월 1일 공식 발표: 한국·일본·영국·캐나다·호주·뉴질랜드·유럽 주요국·러시아·브라질 등 49개국의 30일 단방 무비자가 2028년 12월 31일 24시까지 일괄 연장되었습니다(브루나이 포함 총 50개국)."
    ),
    whatChanged: [
      t4(
        "Official Extension Deadline: On December 1, 2026, China's Ministry of Foreign Affairs announced that the unilateral 30-day visa-free trial policy for 49 countries is extended through 24:00 (Beijing Time) on December 31, 2028—giving travelers and airlines two full extra years of certainty.",
        "正式延期至 2028 年底：2026 年 12 月 1 日，中国外交部正式公告将法国等 49 国单方面免签政策统一延期至 2028 年 12 月 31 日 24 时，为 2027–2028 年赴华旅游与商旅出行提供长期确定性。",
        "延長期限を正式確定：2026年12月1日、中国外交部はフランス等49カ国に対する一方的ビザ免除政策を「2028年12月31日24時」まで延長すると公式発表しました。2027〜2028年の旅行・出張計画も安心して立てられます。",
        "공식 연장 기한 확정: 2026년 12월 1일 중국 외교부는 프랑스 등 49개국에 대한 단방 무비자 정책을 '2028년 12월 31일 24시'까지 연장한다고 발표해 2027~2028년 여행·출장 일정까지 안정적으로 계획할 수 있게 되었습니다."
      ),
      t4(
        "Complete 49-Country Official List in the Dec 1, 2026 MFA Attachment: Europe (35): France, Germany, Spain, Italy, Netherlands, Switzerland, Ireland, Hungary, Austria, Belgium, Luxembourg, Poland, Portugal, Greece, Cyprus, Slovenia, Slovakia, Norway, Finland, Denmark, Iceland, Monaco, Liechtenstein, Andorra, Bulgaria, Romania, Croatia, Montenegro, North Macedonia, Malta, Estonia, Latvia, Russia, Sweden, United Kingdom; Asia (6): South Korea, Japan, Saudi Arabia, Oman, Kuwait, Bahrain (plus Brunei's standing 30-day unilateral policy = 50 total unilateral countries); Americas (6): Brazil, Argentina, Chile, Peru, Uruguay, Canada; Oceania (2): Australia, New Zealand.",
        "外交部附件 49 国完整名单：欧洲（35 国）法国、德国、西班牙、意大利、荷兰、瑞士、爱尔兰、匈牙利、奥地利、比利时、卢森堡、波兰、葡萄牙、希腊、塞浦路斯、斯洛文尼亚、斯洛伐克、挪威、芬兰、丹麦、冰岛、摩纳哥、列支敦士登、安道尔、保加利亚、罗马尼亚、克罗地亚、黑山、北马其顿、马耳他、爱沙尼亚、拉脱维亚、俄罗斯、瑞典、英国；亚洲（6 国）韩国、日本、沙特、阿曼、科威特、巴林（叠加文莱长期单方面 30 天免签共 50 国）；美洲（6 国）巴西、阿根廷、智利、秘鲁、乌拉圭、加拿大；大洋洲（2 国）澳大利亚、新西兰。",
        "外交部添付リスト全49カ国：欧州（35カ国）フランス、ドイツ、スペイン、イタリア、オランダ、スイス、アイルランド、ハンガリー、オーストリア、ベルギー、ルクセンブルク、ポーランド、ポルトガル、ギリシャ、キプロス、スロベニア、スロバキア、ノルウェー、フィンランド、デンマーク、アイスランド、モナコ、リヒテンシュタイン、アンドラ、ブルガリア、ルーマニア、クロアチア、モンテネグロ、北マケドニア、マルタ、エストニア、ラトビア、ロシア、スウェーデン、英国／アジア（6カ国）韓国、日本、サウジアラビア、オマーン、クウェート、バーレーン（常設のブルネイ含め計50カ国）／米州（6カ国）ブラジル、アルゼンチン、チリ、ペルー、ウルグアイ、カナダ／オセアニア（2カ国）オーストラリア、ニュージーランド。",
        "외교부 첨부 공식 49개국 전체 명단: 유럽(35개국) 프랑스·독일·스페인·이탈리아·네덜란드·스위스·아일랜드·헝가리·오스트리아·벨기에·룩셈부르크·폴란드·포르투갈·그리스·키프로스·슬로베니아·슬로바키아·노르웨이·핀란드·덴마크·아이슬란드·모나코·리히텐슈타인·안도라·불가리아·루마니아·크로아티아·몬테네그로·북마케도니아·몰타·에스토니아·라트비아·러시아·스웨덴·영국 / 아시아(6개국) 한국·일본·사우디아라비아·오만·쿠웨이트·바레인(기존 브루나이 포함 총 50개국) / 아메리카(6개국) 브라질·아르헨티나·칠레·페루·우루과이·캐나다 / 오세아니아(2개국) 호주·뉴질랜드."
      ),
      t4(
        "Unchanged 30-Day Scope: Ordinary passport holders from these countries can enter China visa-free for up to 30 days per visit for business, tourism, visiting family or friends, exchange visits, or transit. Those not meeting visa-free conditions (or staying over 30 days, working, or studying) must still obtain a visa before arrival.",
        "免签事由与天数保持 30 天：上述国家持普通护照人员来华经商、旅游观光、探亲访友、交流访问、过境不超过 30 天，可免办签证入境。不符合免签条件人员（或计划工作、留学、单次停留超 30 天）仍需在入境前办妥来华签证。",
        "対象目的・30日間ルールは継続：上記各国の一般旅券保持者は、商用・観光・親族知人訪問・交流訪問・トランジットの目的で最長30日間ビザなしで入国できます。条件を満たさない場合（30日超の滞在・就労・留学など）は事前ビザ取得が必要です。",
        "30일 체류 및 허용 목적 유지: 해당 국가 일반 여권 소지자는 상용(비즈니스)·관광·친지 방문·교류 방문·경유 목적으로 최대 30일간 무비자 입국이 가능합니다. 조건에 해당하지 않거나 30일 초과 체류·취업·유학 시에는 입국 전 비자를 발급받아야 합니다."
      ),
      t4(
        "What About Non-Listed Countries (e.g., United States, Mexico, Indonesia, Vietnam)? The United States remains outside the 30-day unilateral list—US and other non-30-day eligible passports should use China's 240-hour (10-day) visa-free transit policy (57 countries, 65 ports) or apply for a 10-year L tourist visa. Meanwhile, 29 mutual visa-free countries (Singapore, Thailand, Malaysia, UAE, etc.) continue under their permanent bilateral agreements.",
        "未在名单内的国家（如美国、墨西哥、印尼、越南）：美国护照目前仍不在 30 天单方面免签名单内，美籍及其他非 30 天免签旅客可通过 240 小时（10 天）过境免签（57 国、65 口岸）或办理 10 年多次 L 旅游签证赴华；新加坡、泰国、马来西亚、阿联酋等 29 国则继续适用双边长期互免签证协定。",
        "対象外の国（米国・メキシコ・インドネシア・ベトナム等）：米国は引き続き30日一方的免除の対象外のため、240時間（10日間）トランジット免除（57カ国・65口岸）または10年L観光ビザをご利用ください。シンガポール・タイ・マレーシア等の29カ国は引き続き恒久的な相互免除協定が適用されます。",
        "명단 외 국가(미국·멕시코·인도네시아·베트남 등): 미국 여권은 여전히 30일 단방 무비자 대상이 아니므로 240시간(10일) 경유 무비자(57개국·65개 항구) 또는 10년 L 관광비자를 이용해야 합니다. 싱가포르·태국·말레이시아·UAE 등 29개국은 기존 영구 상호 무비자 협정이 그대로 적용됩니다."
      ),
    ],
    whoAffected: t4(
      "Ordinary passport holders from all 49 extended unilateral visa-free countries (including the UK, Canada, France, Germany, Japan, South Korea, Australia, New Zealand, Russia, Brazil, and Gulf states) planning 2026–2028 trips to mainland China, plus US and other travelers checking 240-hour transit or visa rules.",
      "计划在 2026–2028 年赴中国内地旅游、经商、探亲或过境的 49 国普通护照持有人（含英、加、法、德、日、韩、澳、新、俄、巴、海湾四国等），以及需核验过境免签或签证条件的其他国籍旅客。",
      "2026〜2028年に中国本土へ観光・出張・帰省・乗継で渡航する延長対象49カ国（日本・韓国・英国・カナダ・欧州・豪州等）の一般旅券保持者、および米国など他国籍の旅行者。",
      "2026~2028년 중국 본토 관광·출장·친지 방문·경유를 계획 중인 연장 대상 49개국(한국·일본·영국·캐나다·유럽·호주 등) 일반 여권 소지자 및 미국 등 타 국적 여행객."
    ),
    actionSteps: [
      t4(
        "Verify your exact passport tier (30-day unilateral, mutual exemption, or 240-hour transit) in 10 seconds with our Visa-Free & 240-Hour Transit Checker.",
        "先用我们的免签与 240 小时过境检查器，10 秒确认你的护照归属政策与停留天数。",
        "まずは「ビザ免除＆240時間トランジット判定ツール」で、ご自身のパスポート条件を10秒で確認してください。",
        "먼저 무비자 & 240시간 경유 확인기에서 본인 여권의 적용 제도와 체류 가능 일수를 10초 만에 확인하세요."
      ),
      t4(
        "Confirm you hold an ordinary passport covering your entire stay (airlines strongly recommend 6+ months remaining validity); emergency passports and travel documents do not qualify for unilateral visa-free entry.",
        "确认所持为普通护照且有效期覆盖全程（航司普遍建议剩余 6 个月以上）；临时护照、旅行证等不适用单方面免签。",
        "一般旅券であり滞在期間を十分にカバーしていることを確認してください（航空会社は残存6カ月以上を推奨）。緊急旅券や渡航書は対象外です。",
        "일반 여권인지와 체류 기간을 충분히 넘기는 잔여 유효기간(항공사 기준 6개월 이상 권장)을 확인하세요. 긴급여권·여행증명서는 단방 무비자 대상이 아닙니다."
      ),
      t4(
        "Complete the NIA 12367 Online Arrival Card 24–72 hours before departure and save the QR confirmation screenshot offline.",
        "出发前 24–72 小时提前填写国家移民管理局 12367 网上入境卡，并将二维码回执离线截图保存。",
        "出発の24〜72時間前にNIA 12367オンライン入国カードを申請し、QRコード画面をオフライン保存しておきましょう。",
        "출발 24~72시간 전에 NIA 12367 온라인 입국카드를 미리 작성하고 QR 확인 화면을 오프라인 스크린샷으로 저장해 두세요."
      ),
      t4(
        "Keep proof of your return/onward flight and first hotel booking ready on your phone (or printed) for airline check-in and immigration inspection.",
        "将返程/续程机票与首晚酒店确认单保存在手机或纸质打印，方便值机柜台与边检快速核验。",
        "帰国便（または第三国行き）の航空券控えと最初のホテル予約確認書をスマホ保存または印刷して持参してください。",
        "귀국·제3국행 항공권과 첫 숙소 예약 확인서를 휴대폰에 저장하거나 출력해 두면 체크인과 입국 심사가 빠릅니다."
      ),
    ],
    toolIds: ["visa-checker"],
    guideSlugs: ["visa-free-countries", "online-arrival-card"],
    faq: [
      {
        q: t4(
          "Until when is China's 49-country 30-day unilateral visa-free policy extended?",
          "中国对 49 国的 30 天单方面免签政策延期到什么时候？",
          "中国49カ国の30日一方的ビザ免除はいつまで延長されましたか？",
          "중국 49개국 30일 단방 무비자 정책은 언제까지 연장되었나요?"
        ),
        a: t4(
          "Per the Ministry of Foreign Affairs notice published on December 1, 2026 (cs.mfa.gov.cn/zyxx/202612/t20261201_12070696.html), the 30-day unilateral visa-free policy for all 49 listed countries—including France, Germany, UK, Canada, Japan, South Korea, Australia, and New Zealand—is extended until 24:00 on December 31, 2028.",
          "根据中国领事服务网 2026 年 12 月 1 日发布的《关于延长单方面免签政策的通知》，法国、德国、英国、加拿大、日本、韩国、澳大利亚、新西兰等全部 49 国 30 天单方面免签政策均已延期至 2028 年 12 月 31 日 24 时。",
          "中国外交部領事サービス網の2026年12月1日付公式通知により、フランス・ドイツ・英国・カナダ・日本・韓国・オーストラリア・ニュージーランド等49カ国すべての30日一方的ビザ免除が「2028年12月31日24時」まで延長されました。",
          "2026년 12월 1일 중국 외교부 영사서비스망 공식 공지에 따라 프랑스·독일·영국·캐나다·일본·한국·호주·뉴질랜드 등 49개국 전체의 30일 단방 무비자 정책이 2028년 12월 31일 24시까지 연장되었습니다."
        ),
      },
      {
        q: t4(
          "Are the UK and Canada included in the 49-country extension through 2028?",
          "英国和加拿大在这份延期至 2028 年的 49 国免签名单里吗？",
          "英国とカナダも2028年末まで延長された49カ国リストに含まれていますか？",
          "영국과 캐나다도 2028년까지 연장된 49개국 명단에 포함되어 있나요?"
        ),
        a: t4(
          "Yes! Both the United Kingdom and Canada are explicitly listed in the official 49-country attachment (名单.docx) to the December 1, 2026 MFA notice, extending their 30-day unilateral visa-free entry through December 31, 2028 (24:00).",
          "在的！2026 年 12 月 1 日外交部公告附件《延长单方面免签政策国家名单（49国）》明确包含英国和加拿大，两国普通护照持有人均可享受 30 天单方面免签至 2028 年 12 月 31 日 24 时。",
          "はい！2026年12月1日付外交部通知の公式添付リスト（49カ国）に英国・カナダともに明記されており、両国とも2028年12月31日24時まで30日ビザ免除が延長されています。",
          "네! 2026년 12월 1일 외교부 공지 첨부 공식 49개국 명단에 영국과 캐나다가 모두 명시되어 있어 2028년 12월 31일 24시까지 30일 단방 무비자가 적용됩니다."
        ),
      },
      {
        q: t4(
          "Does the 30-day clock include the day I land in China?",
          "30 天免签停留期包含落地当天吗？",
          "30日間のカウントには中国到着日も含まれますか？",
          "30일 무비자 체류 기간에 입국 당일도 포함되나요?"
        ),
        a: t4(
          "No. The 30-day stay begins at 00:00 the day after you clear immigration, giving you 30 full calendar days until 23:59 on Day 30.",
          "不包含。免签停留期自入境次日零时起算，可在第 30 个自然日的 23:59 前离境。",
          "いいえ。入国審査を通過した翌日の0:00からカウントが始まり、30日目の23:59まで合法的に滞在できます。",
          "아니요. 입국 심사 다음 날 00:00부터 계산되어 30일째 날 23:59까지 합법적으로 체류할 수 있습니다."
        ),
      },
      {
        q: t4(
          "Can I enter mainland China visa-free from Hong Kong or Macau by high-speed train or ferry?",
          "可以从香港或澳门坐高铁、渡轮免签进入中国内地吗？",
          "香港やマカオから高速鉄道やフェリーでビザ免除入国できますか？",
          "홍콩이나 마카오에서 고속철·페리로 중국 본토에 무비자 입국할 수 있나요?"
        ),
        a: t4(
          "Yes. Unlike the 240-hour transit policy (which is restricted to 65 designated ports), 30-day visa-free travelers may enter through any open air, sea, rail, or land port in mainland China, including Shenzhen land borders and Hong Kong West Kowloon HSR.",
          "可以。与仅限 65 个指定口岸的 240 小时过境免签不同，30 天免签旅客可从全国所有对外开放的航空、水运、铁路及陆路口岸入境，包括深圳各陆路口岸与香港西九龙高铁站。",
          "はい。65口岸に限定される240時間トランジットとは異なり、30日ビザ免除は深圳の陸路国境や香港西九龍駅を含む中国本土のすべての開放口岸から入国できます。",
          "네. 65개 지정 항구로 제한되는 240시간 경유 무비자와 달리, 30일 무비자 대상자는 선전 육로 국경과 홍콩 웨스트카오룽 고속철 역을 포함한 중국 본토의 모든 개방 출입국 항구로 입국할 수 있습니다."
        ),
      },
    ],
  },
  {
    slug: "240-hour-transit-65-ports-west-kowloon-update",
    date: "2026-11-28",
    tag: t4("Transit Policy", "过境政策", "トランジット", "경유 정책"),
    tagTone: "blue",
    sourceName: t4("National Immigration Administration (NIA)", "中国国家移民管理局（NIA）官网", "中国国家移民管理局（NIA）公式", "중국 국가이민관리국(NIA) 공식"),
    sourceUrl: "https://en.nia.gov.cn/",
    journeyStep: "visa",
    title: t4(
      "240-Hour Visa-Free Transit Expanded to 57 Countries, 24 Provinces & 65 Ports (West Kowloon HSR Included)",
      "240 小时过境免签扩至 57 国、24 省 65 口岸：香港西九龙高铁可入境，深圳陆路仅限出境",
      "中国240時間トランジット免除が57カ国・24省・65口岸へ拡大（香港西九龍駅からの入国に対応）",
      "중국 240시간 경유 무비자 57개국·24개 성·65개 항구 확대 (홍콩 웨스트카오룽 고속철 입국 포함)"
    ),
    seoTitle: t4(
      "China 240-Hour Visa-Free Transit (2026): 57 Countries, 65 Ports & West Kowloon HSR Rule",
      "2026 中国 240 小时过境免签最新规则：57 国、65 口岸与香港西九龙高铁详解",
      "2026年中国240時間トランジット免除：57カ国・65口岸・香港西九龍駅ルール完全解説",
      "2026 중국 240시간 경유 무비자: 57개국·65개 항구 및 홍콩 웨스트카오룽 고속철 규정"
    ),
    summary: t4(
      "Everything you need to know about China's 240-hour (10-day) visa-free transit expansion: 57 eligible passports, cross-province travel across 24 provinces, Hong Kong West Kowloon HSR entry, and the Shenzhen land-border exit-only rule.",
      "详解中国 240 小时（10 天）过境免签核心升级：57 国适用名单、24 省跨省自由流动、香港西九龙高铁口岸正式可入境，以及深圳罗湖/福田等陆路口岸仅限出境的关键区分。",
      "57カ国対象・24省間の越境移動OK・香港西九龍高速鉄道駅からの入国対応（2025年11月5日〜）と、深圳陸路国境の「出国専用」ルールなど、240時間トランジットの重要ポイントを網羅。",
      "57개국 대상, 24개 성 간 자유 이동, 홍콩 웨스트카오룽 고속철 역 입국 허용 및 선전 육로 국경의 출국 전용 규정 등 240시간 경유 무비자 핵심 변경사항을 정리했습니다."
    ),
    impactSummary: t4(
      "US, Mexican, Indonesian, Vietnamese, and other 57-country travelers can enter by high-speed train from Hong Kong West Kowloon and travel across 24 provinces for 10 days.",
      "美国、墨西哥、印尼、越南等 57 国旅客现可从香港西九龙坐高铁免签过境入境，并在 24 个省区市跨省畅游长达 10 天。",
      "米国・メキシコ・インドネシア・ベトナムなど57カ国の旅行者が、香港西九龍駅から高速鉄道で入国し、24省をまたいで最大10日間滞在できるようになりました。",
      "미국·멕시코·인도네시아·베트남 등 57개국 여행객이 홍콩 웨스트카오룽에서 고속철로 입국해 24개 성을 넘나들며 최대 10일간 여행할 수 있습니다."
    ),
    whatChanged: [
      t4(
        "Eligible nationalities now stand at 57 countries (including the US, UK, Canada, Mexico, Brazil, Argentina, Indonesia, and all major European nations), with allowed stay extended from 72/144 hours to 240 hours (10 full days starting 00:00 the day after arrival).",
        "适用国家已扩充至 57 国（覆盖美、英、加、墨、巴西、阿根廷、印尼及欧洲主要国家），免签停留时长由早期的 72/144 小时统一延长至 240 小时（入境次日零时起算整整 10 天）。",
        "対象国籍は57カ国（米国、英国、カナダ、メキシコ、ブラジル、インドネシア、欧州各国など）となり、滞在時間も従来の72/144時間から240時間（到着翌日0時起算で丸10日間）へ統一延長されています。",
        "적용 국가는 57개국(미국·영국·캐나다·멕시코·브라질·인도네시아·유럽 주요국 등)으로 확대되었으며, 체류 기간도 기존 72/144시간에서 240시간(입국 다음 날 0시 기준 만 10일)으로 늘어났습니다."
      ),
      t4(
        "Cross-province travel is permitted across all 24 participating provinces and municipalities (Beijing, Shanghai, Guangdong, Sichuan, Shaanxi, Zhejiang, Jiangsu, Yunnan, Guangxi, Chongqing, and more)—so you can land in Beijing, take the bullet train to Xi'an and Chengdu, and fly out of Shanghai.",
        "允许在全部 24 个实施省区市之间跨省自由旅行（北京、上海、广东、四川、陕西、浙江、江苏、云南、广西、重庆等），例如北京入境、高铁游西安和成都、最后从上海出境完全合规。",
        "対象となる24省・直轄市（北京、上海、広東、四川、陝西、浙江、江蘇、雲南、広西、重慶など）の間で越境移動が認められています。北京入国→新幹線で西安・成都→上海出国といった周遊が可能です。",
        "참여 중인 24개 성·직할시(베이징·상하이·광둥·쓰촨·산시·저장·장쑤·윈난·광시·충칭 등) 간 자유로운 이동이 허용되어, 베이징 입국→고속철로 시안·청두 여행→상하이 출국 일정이 가능합니다."
      ),
      t4(
        "Since November 5, 2025, 5 new Guangdong entry ports—most notably the Hong Kong West Kowloon High-Speed Rail Port, plus Guangzhou Pazhou Ferry Terminal, Zhongshan Port, Hong Kong-Zhuhai-Macao Bridge Zhuhai Port, and Hengqin Port—brought the nationwide total to 65 eligible entry ports.",
        "自 2025 年 11 月 5 日起，广东新增香港西九龙高铁口岸、广州琶洲客运港、中山港、港珠澳大桥珠海口岸、横琴口岸 5 个入境口岸，全国适用 240 小时过境免签的入境口岸增至 65 个。",
        "2025年11月5日より広東省に5口岸（香港西九龍高速鉄道口岸、広州琶洲フェリー港、中山港、港珠澳大橋珠海口岸、横琴口岸）が追加され、全国の対象入国口岸は計65カ所になりました。",
        "2025년 11월 5일부터 광둥성에 홍콩 웨스트카오룽 고속철 역, 광저우 파저우 페리 터미널, 중산항, 강주아오 대교 주하이 항구, 헝친 항구 등 5곳이 추가되어 전국 입국 가능 항구가 총 65곳으로 늘었습니다."
      ),
      t4(
        "Important boundary rule: Shenzhen land checkpoints (Luohu, Futian, Shenzhen Bay, Huanggang) remain EXIT-ONLY for 240-hour transit travelers. You cannot enter via Shenzhen land borders on a 240h transit—use West Kowloon HSR, Shekou Ferry, or Shenzhen Bao'an Airport (SZX) instead.",
        "重要提醒：深圳陆路口岸（罗湖、福田、深圳湾、皇岗等）对 240 小时过境旅客仍为【仅限出境】。切勿尝试走深圳陆路口岸免签过境入境，请改走香港西九龙高铁、蛇口码头或深圳宝安机场（SZX）。",
        "重要ルール：深圳の陸路国境（羅湖・福田・深圳湾・皇崗など）は240時間トランジットでは【出国専用】のままです。入国には香港西九龍駅・蛇口フェリー・深圳宝安空港（SZX）を利用してください。",
        "중요 주의사항: 선전 육로 국경(뤄후·푸톈·선전완·황강 등)은 240시간 경유 무비자 여행객에게 여전히 【출국 전용】입니다. 입국 시에는 홍콩 웨스트카오룽 고속철, 서커우 페리 또는 선전 바오안 공항(SZX)을 이용해야 합니다."
      ),
    ],
    whoAffected: t4(
      "Passport holders from the US, Mexico, Czech Republic, Lithuania, Ukraine, Indonesia, Vietnam, and Kyrgyzstan who are outside the 30-day visa-free list and want up to 10 days in China without applying for a visa (note: UK and Canada now enjoy 30-day unilateral visa-free entry through Dec 31, 2028).",
      "未享受 30 天免签的美国、墨西哥、捷克、立陶宛、乌克兰、印尼、越南、吉尔吉斯斯坦等国护照持有人，尤其适合将中国内地与香港、澳门、日韩或东南亚串联的 10 天内行程（注：英国与加拿大现已纳入 30 天单方面免签至 2028 年底）。",
      "30日ビザ免除対象外の米国・メキシコ・チェコ・リトアニア・ウクライナ・インドネシア・ベトナム・キルギス国籍の旅行者（英国・カナダは2028年末まで30日ビザ免除対象）。香港・マカオ・日韓・東南アジアと中国本土を組み合わせて最大10日間旅行したい方に最適です。",
      "30일 무비자 대상이 아닌 미국·멕시코·체코·리투아니아·우크라이나·인도네시아·베트남·키르기스스탄 여권 소지자(영국·캐나다는 2028년 말까지 30일 무비자 대상) 및 홍콩·마카오·한국·일본·동남아와 중국 본토를 묶어 최대 10일간 여행하려는 여행객."
    ),
    actionSteps: [
      t4(
        "Confirm your route follows strict A → Mainland China → C logic where Country/Region A and Country/Region C are different (Hong Kong, Macau, and Taiwan each count as separate regions).",
        "确认行程严格满足 A → 中国内地 → C（A 与 C 必须为不同国家或地区；香港、澳门、台湾均视为独立地区，例如 香港 → 广州/北京 → 东京 或 纽约 → 上海 → 香港 均有效）。",
        "ルートが必ず「国・地域A → 中国本土 → 国・地域C（A≠C）」になるよう手配してください（香港・マカオ・台湾はそれぞれ独立した地域として扱われます）。",
        "노선이 반드시 '국가·지역 A → 중국 본토 → 국가·지역 C (A≠C)' 구조를 충족하는지 확인하세요(홍콩·마카오·대만은 각각 별도 지역으로 인정됩니다)."
      ),
      t4(
        "Ensure you have a confirmed, dated, seat-assigned onward ticket (flight, ferry, or West Kowloon HSR train) departing within 240 hours before you board your inbound transport.",
        "在登机或乘车入境前，必须提前买好确定日期与座位的联程出境客票（机票、船票或西九龙高铁票），且离境时间在 240 小时内。",
        "中国入国便に乗る前に、240時間以内に出国する日付・座席確定済みの出国チケット（航空券・フェリー・西九龍行き高速鉄道）を必ず購入しておきましょう。",
        "입국 교통편에 탑승하기 전 240시간 이내에 출국하는 날짜·좌석 확정 출국 티켓(항공권·페리·웨스트카오룽행 고속철)을 반드시 예매해 두세요."
      ),
      t4(
        "Run your exact entry port, exit port, and city list through our Visa-Free & 240-Hour Transit Route Checker before booking non-refundable hotels.",
        "预订不可退酒店前，先在我们的路线检查器中核验你的入境口岸、出境口岸、计划途经城市与最晚离境时间。",
        "返金不可のホテルを予約する前に、当サイトの「240時間トランジット判定ツール」で入出国口岸と滞在可能エリア・最終出国時刻を確認してください。",
        "환불 불가 호텔을 예약하기 전에 노선 확인기에서 입출국 항구, 방문 도시, 정확한 최종 출국 기한을 먼저 검증하세요."
      ),
    ],
    toolIds: ["visa-checker"],
    guideSlugs: ["240-hour-transit", "hong-kong-to-mainland"],
    faq: [
      {
        q: t4(
          "Can I do Hong Kong → Guangzhou → Hong Kong on the 240-hour transit policy?",
          "240 小时过境免签可以走“香港 → 广州 → 香港”往返吗？",
          "240時間トランジット免除で「香港 → 広州 → 香港」の往復はできますか？",
          "240시간 경유 무비자로 '홍콩 → 광저우 → 홍콩' 왕복이 가능한가요?"
        ),
        a: t4(
          "No. Because both your origin (A) and destination (C) are Hong Kong, that is a round trip (A → China → A), not a transit. You must exit to Macau, Taiwan, or another country (for example, Hong Kong → Guangzhou → Macau or Hong Kong → Guangzhou → Tokyo).",
          "不可以。因为出发地 A 和目的地 C 都是香港，属于往返而非过境。你必须离境前往澳门、台湾或其他国家（例如 香港 → 广州 → 澳门，或 香港 → 广州 → 东京）。",
          "いいえ。出発地Aと目的地Cがどちらも香港になるため「往復」とみなされ対象外です。マカオ・台湾・他国へ抜けるルート（例：香港→広州→マカオ、香港→広州→東京）にする必要があります。",
          "아니요. 출발지(A)와 도착지(C)가 모두 홍콩이므로 경유가 아닌 왕복으로 간주되어 불가합니다. 마카오·대만·제3국으로 출국하는 노선(예: 홍콩→광저우→마카오 또는 홍콩→광저우→서울)을 구성해야 합니다."
        ),
      },
      {
        q: t4(
          "Can I buy a West Kowloon HSR ticket to Shenzhen and exit through Luohu on 240-hour transit?",
          "用 240 小时过境免签，可以经香港西九龙高铁入境深圳、再从罗湖口岸出境回香港吗？",
          "240時間トランジットで香港西九龍駅から入国し、羅湖国境から香港へ戻ることはできますか？",
          "240시간 경유 무비자로 홍콩 웨스트카오룽 고속철로 입국한 뒤 뤄후 국경으로 홍콩에 돌아갈 수 있나요?"
        ),
        a: t4(
          "No for two reasons: entering from Hong Kong and exiting back to Hong Kong fails the A ≠ C rule. If you entered from Macau or flew in from Tokyo/London, however, exiting via Shenzhen's Luohu or Futian land ports into Hong Kong is allowed because Shenzhen land ports are valid exit ports.",
          "不行，因为从香港入境再回香港违反 A ≠ C 规则。但如果你是从澳门入境，或从东京/伦敦飞抵中国内地，则可以从深圳罗湖/福田等陆路口岸出境前往香港。",
          "香港発→香港着となるためA≠Cルールに反します。ただし、マカオや東京・ロンドン等から入国した後に、深圳の羅湖・福田から香港へ「出国」するルートは認められています。",
          "홍콩 입국 후 홍콩으로 돌아가면 A≠C 규칙에 어긋납니다. 단, 마카오나 서울·런던 등에서 입국한 뒤 선전 뤄후·푸톈 육로 국경을 통해 홍콩으로 '출국'하는 것은 가능합니다."
        ),
      },
      {
        q: t4(
          "Are Tibet or Xinjiang included in the 240-hour transit area?",
          "240 小时过境免签可以去西藏或新疆吗？",
          "240時間トランジットでチベットや新疆へ行くことはできますか？",
          "240시간 경유 무비자로 티베트나 신장 지역을 방문할 수 있나요?"
        ),
        a: t4(
          "No. Neither Tibet nor Xinjiang is part of the 24 permitted provinces, and Tibet always requires a separate Chinese visa plus a Tibet Travel Permit.",
          "不可以。西藏与新疆均不在 24 个允许跨省停留的省区市名单内；前往西藏另须持有效中国签证及入藏函。",
          "いいえ。チベットと新疆はいずれも対象24省に含まれていません。またチベット渡航には別途中国ビザと入域許可証（パーミット）が必要です。",
          "아니요. 티베트와 신장 모두 허용된 24개 성에 포함되지 않으며, 티베트는 별도의 중국 비자와 입경 허가서(퍼밋)가 필요합니다."
        ),
      },
    ],
  },
  {
    slug: "china-online-arrival-card-nia-12367-launch",
    date: "2026-11-25",
    tag: t4("Immigration", "边检入境", "入国審査", "출입국 심사"),
    tagTone: "emerald",
    sourceName: t4("NIA 12367 Online Arrival Card Portal", "国家移民管理局 12367 网上入境卡官方入口", "NIA 12367 オンライン入国カード公式ポータル", "NIA 12367 온라인 입국카드 공식 포털"),
    sourceUrl: "https://s.nia.gov.cn/ArrivalCardFillingPC/",
    journeyStep: "arrival",
    title: t4(
      "China's NIA 12367 Online Arrival Card: How Early to Submit, QR Receipt & 7 Exempt Groups",
      "中国国家移民管理局 12367 网上入境卡全面上线：提前多久填、二维码通关与 7 类豁免人群",
      "中国NIA 12367オンライン入国カード完全解説：申請時期・QR提示・免除対象7区分",
      "중국 NIA 12367 온라인 입국카드 시행: 작성 시점·QR 통과 및 면제 대상 7유형 안내"
    ),
    seoTitle: t4(
      "China Online Arrival Card (NIA 12367) 2026: How to Fill Out, Timing & Exemptions",
      "2026 中国网上入境卡（NIA 12367）填写指南：提前时间、二维码与豁免条件",
      "2026年中国オンライン入国カード（NIA 12367）書き方・申請期限・免除条件まとめ",
      "2026 중국 온라인 입국카드(NIA 12367) 작성법·신청 시기·면제 대상 총정리"
    ),
    summary: t4(
      "Skip the paper blue arrival slip at Chinese airports. Learn how to file China's official NIA 12367 Online Arrival Card up to 3 months ahead (24–72h recommended), how QR receipts work at immigration, and who is exempt.",
      "告别机场排队手写蓝色纸质入境卡！一文看懂国家移民管理局 12367 网上入境卡官方填报入口、建议提前 24–72 小时（最早 3 个月）提交规则、二维码通关流程与 7 类免填人群。",
      "空港での紙の入国カード記入が不要に。NIA 12367公式オンライン入国カードの申請タイミング（出発24〜72時間前推奨・最大3カ月前から可）、QR控えの提示方法、免除対象7区分を解説。",
      "공항에서 종이 입국카드를 적는 번거로움을 줄이세요. 중국 NIA 12367 공식 온라인 입국카드 작성 시점(출발 24~72시간 전 권장, 최대 3개월 전 가능), QR 확인증 사용법, 7개 면제 대상을 정리했습니다."
    ),
    impactSummary: t4(
      "Submit online 24–72h before landing, save your QR code, and walk straight to the immigration desk—no paper card needed.",
      "落地前 24–72 小时在线填报并保存二维码，下机直接排队过检，省去现场找笔填卡时间。",
      "到着24〜72時間前にオンライン申請してQRコードを保存すれば、空港で紙に記入せず入国審査へ直行できます。",
      "도착 24~72시간 전 온라인 작성 후 QR코드를 저장하면 공항에서 종이 카드를 쓰지 않고 바로 심사대로 이동할 수 있습니다."
    ),
    whatChanged: [
      t4(
        "The National Immigration Administration (NIA) rolled out its official Online Arrival Card across major international airports and ports via the NIA website, the 12367 mobile app, and WeChat/Alipay 12367 mini-programs.",
        "中国国家移民管理局（NIA）已在全国主要国际机场与口岸推广官方网上入境卡，支持通过 NIA 官网、“移民局 12367”App 及微信/支付宝 12367 小程序免费填报。",
        "中国国家移民管理局（NIA）は、公式サイト・12367公式アプリ・WeChat/Alipayの12367ミニプログラムを通じてオンライン入国カードを全国の主要空港・口岸へ展開しました。",
        "중국 국가이민관리국(NIA)은 공식 웹사이트, 12367 앱, 위챗·알리페이 12367 미니프로그램을 통해 전국 주요 국제공항 및 항구에서 온라인 입국카드 제도를 시행하고 있습니다."
      ),
      t4(
        "Travelers can submit up to 3 months before entry, though 24–72 hours prior to departure is recommended so your final flight number, seat, and first hotel address are locked in.",
        "最早可在入境前 3 个月提交，但最推荐在出发前 24–72 小时填写，此时航班号与首晚酒店地址已最终确定，避免因航变反复修改。",
        "入国の最大3カ月前から申請可能ですが、フライト便名や最初のホテル住所が確定する出発24〜72時間前の提出が最もおすすめです。",
        "입국 최대 3개월 전부터 제출 가능하지만, 항공편명과 첫 숙소 주소가 확정되는 출발 24~72시간 전에 작성하는 것이 가장 안전합니다."
      ),
      t4(
        "Once submitted, you receive a digital confirmation QR code. Save a screenshot offline—at the immigration counter, officers pull up your record via passport scan or your QR code. Self-service kiosks and paper cards remain available as backups for travelers who forget.",
        "提交后会生成电子回执二维码，务必截图离线保存。边检柜台扫描护照或该二维码即可直接调取申报信息；未提前填写的旅客仍可在机场自助终端扫码补填或使用备用纸质卡。",
        "提出後に発行されるQRコードをスクショ保存しておけば、入国審査官がパスポートまたはQRスキャンで情報を呼び出します。未申請の場合も空港のキオスク端末や紙カードで対応可能です。",
        "제출 완료 시 발급되는 QR 확인증을 오프라인 스크린샷으로 저장해 두세요. 심사대에서 여권 또는 QR 스캔으로 기록이 조회되며, 미작성자도 공항 키오스크나 예비 종이 카드로 작성할 수 있습니다."
      ),
      t4(
        "Seven traveler groups are exempt from filling out an arrival card altogether: Foreign Permanent Resident ID holders, Mainland Travel Permit holders (HK/Macau/Taiwan), 24-hour direct airside transit passengers staying inside the airport, cruise tour group passengers returning on the same ship, e-channel fast-track registered travelers, foreign crew on duty, and group-visa tourists.",
        "以下 7 类人员可免填外国人入境卡：持中国外国人永久居留身份证者、持港澳居民来往内地通行证（非中国籍）者、24 小时内直接过境不离开口岸限定区域者、乘邮轮入出境且随原船离境的旅游团成员、已备案走快捷通道（e-Channel）者、出入境交通运输工具外籍员工，以及持团体签证入境者。",
        "以下の7区分は入国カードの記入が免除されます：中国外国人永久居留ID保持者、非中国籍香港・マカオ住民通行証保持者、24時間以内で制限区域を出ない直接トランジット客、同一クルーズ船で入出国するツアー客、自動化ゲート（e-Channel）登録者、乗務員、団体ビザ旅行者。",
        "다음 7개 유형은 입국카드 작성이 면제됩니다: 중국 외국인 영주권(영구거류증) 소지자, 비중국 국적 홍콩·마카오 통행증 소지자, 공항 제한구역을 벗어나지 않는 24시간 직접 환승객, 동일 크루즈선 출입국 단체 관광객, 자동출입국심사(e-Channel) 등록자, 운항 승무원, 단체비자 여행객."
      ),
    ],
    whoAffected: t4(
      "All foreign visitors entering mainland China on 30-day visa-free entry, 240-hour visa-free transit, or standard L/M/Q/X visas who do not fall into the 7 exempt categories.",
      "除上述 7 类免填人员外，所有持 30 天免签、240 小时过境免签或普通 L/M/Q/X 签证入境中国内地的外籍旅客。",
      "免除対象7区分を除く、30日ビザ免除・240時間トランジット・各種ビザ（L/M/Q/X）で中国本土へ入国するすべての外国人旅行者。",
      "면제 대상 7유형을 제외하고 30일 무비자, 240시간 경유 무비자 또는 일반 비자(L/M/Q/X)로 중국 본토에 입국하는 모든 외국인 여행객."
    ),
    actionSteps: [
      t4(
        "Fill out the official NIA 12367 Online Arrival Card 24–72 hours before your flight using our field-by-field English/Japanese/Korean walkthrough.",
        "出发前 24–72 小时，对照我们的逐项填写图解通过 NIA 12367 官方入口完成申报（完全免费，切勿点开收费第三方代填网站）。",
        "出発24〜72時間前に、当サイトの項目別ガイドを見ながらNIA 12367公式フォームで無料申請してください（有料の代行サイトに注意）。",
        "출발 24~72시간 전 항목별 가이드를 참고해 NIA 12367 공식 채널에서 무료로 작성하세요(유료 대행 사이트 주의)."
      ),
      t4(
        "Have your passport bio page, inbound flight number, first hotel name and address (in English or Chinese), and onward departure date ready before starting.",
        "填写前备好护照首页、入境航班号、首晚酒店中英文名称与地址，以及计划离境日期。",
        "入力前にパスポート写真ページ、到着便名、最初のホテル名・住所、出国予定日を手元に用意しましょう。",
        "작성 전 여권 신원면, 입국 항공편명, 첫 숙소 영문·중문 주소 및 출국 예정일을 미리 준비하세요."
      ),
      t4(
        "Save the generated QR confirmation screenshot to your phone photo album—airport Wi-Fi can be slow before you clear immigration.",
        "生成确认二维码后立刻截屏存到手机相册，避免在边检大厅尚未联网时打不开网页。",
        "完了後に表示されるQRコードは必ずスマホの写真フォルダにスクショ保存してください。入国審査前は通信が不安定なことがあります。",
        "제출 후 생성된 QR 확인 화면은 반드시 휴대폰 앨범에 스크린샷으로 저장해 두세요. 입국 심사 구역에서는 인터넷 연결이 느릴 수 있습니다."
      ),
    ],
    toolIds: ["packing-checklist", "visa-checker"],
    guideSlugs: ["online-arrival-card", "arrival-immigration"],
    faq: [
      {
        q: t4(
          "Is the NIA 12367 Online Arrival Card free?",
          "中国 12367 网上入境卡收费吗？",
          "NIA 12367オンライン入国カードは無料ですか？",
          "중국 NIA 12367 온라인 입국카드는 무료인가요?"
        ),
        a: t4(
          "Yes, 100% free. Never pay third-party lookalike websites that charge a processing fee for an arrival card.",
          "完全免费。官方申报不收取任何费用，请勿在搜索引擎中点击收费的第三方仿冒网站。",
          "はい、100%無料です。申請手数料を請求する民間の類似サイトには絶対に入力しないでください。",
          "네, 100% 무료입니다. 수수료를 요구하는 제3자 유사 대행 사이트를 이용하지 않도록 주의하세요."
        ),
      },
      {
        q: t4(
          "What if my flight is delayed or I change hotels after submitting?",
          "提交后如果航班变更或换了酒店怎么办？",
          "提出後にフライト変更やホテル変更があった場合はどうなりますか？",
          "제출 후 항공편이 변경되거나 호텔을 바꾼 경우 어떻게 하나요?"
        ),
        a: t4(
          "You can simply submit a fresh entry with the updated details before landing, or let the immigration officer know at the desk—the latest record supersedes the old one.",
          "在落地前重新提交一份更新后的信息即可，最新记录会自动覆盖旧记录；也可在边检柜台现场向警官说明。",
          "到着前に最新情報で再提出すれば新しいデータが優先されます。入国審査官に口頭で伝えて修正してもらうことも可能です。",
          "도착 전 변경된 정보로 새로 제출하면 최신 기록이 반영되며, 입국 심사대에서 심사관에게 직접 알려 수정할 수도 있습니다."
        ),
      },
      {
        q: t4(
          "Do 240-hour visa-free transit travelers also need the Online Arrival Card?",
          "240 小时过境免签旅客也要填网上入境卡吗？",
          "240時間トランジット免除の旅行者もオンライン入国カードが必要ですか？",
          "240시간 경유 무비자 여행객도 온라인 입국카드를 작성해야 하나요?"
        ),
        a: t4(
          "Yes. 240-hour transit travelers enter mainland China and must declare their arrival (selecting the temporary entry / transit option in the NIA form or filling the temporary entry card at the transit desk).",
          "需要。240 小时过境免签旅客需入境中国内地，请在 NIA 12367 中选择临时入境/过境填报，或在机场过境专柜现场填报临时入境外国人入境卡。",
          "はい。240時間トランジットは中国本土へ入国するため、NIA 12367で一時入国・トランジット区分を選択して申請するか、空港の専用カウンターで記入します。",
          "네. 240시간 경유 무비자는 중국 본토로 입국하므로 NIA 12367에서 임시 입국·경유 항목을 선택해 작성하거나 공항 경유 전용 카운터에서 작성해야 합니다."
        ),
      },
    ],
  },
  {
    slug: "china-200-rmb-paperless-tax-refund-2026",
    date: "2026-11-20",
    tag: t4("Tax & Shopping", "退税与购物", "免税・ショッピング", "택스리펀·쇼핑"),
    tagTone: "amber",
    sourceName: t4("State Taxation Administration of China", "国家税务总局官网", "中国国家税務総局（STA）公式", "중국 국가세무총국(STA) 공식"),
    sourceUrl: "https://www.chinatax.gov.cn/",
    journeyStep: "survival",
    title: t4(
      "China's ¥200 Tax Refund Threshold & July 2026 Paperless Customs Verification Explained",
      "中国离境退税 200 元起退与 2026 年 7 月万元以下无纸化核验全攻略",
      "中国免税（タックスリファンド）200元から適用＆2026年7月開始・1万元未満ペーパーレス審査解説",
      "중국 택스리펀 200위안 기준 하향 및 2026년 7월 1만 위안 미만 무서류 세관 심사 총정리"
    ),
    seoTitle: t4(
      "China Tax Refund 2026: ¥200 Minimum, ~9% Net Back & Paperless Customs Under ¥10,000",
      "2026 中国离境退税新政：200 元门槛、净退 9% 与 1 万元以下无纸化通关",
      "2026年中国タックスリファンド最新ルール：200元下限・実質9%還付・1万元未満ペーパーレス化",
      "2026 중국 택스리펀 최신 규정: 최소 200위안·실수령 약 9%·1만 위안 미만 무서류 확인"
    ),
    summary: t4(
      "China cut its departure tax-refund minimum from ¥500 to ¥200, expanded instant in-store 'Refund-upon-Purchase' nationwide, and introduced July 2026 paperless customs verification for purchases under ¥10,000.",
      "中国已将离境退税起退点从 500 元降至 200 元、全国推广“即买即退”，并于 2026 年 7 月起对 1 万元以下退税商品推行海关无纸化快速核验，到手净退约 9%。",
      "中国の出国免税（離境退税）は最低購入額が500元から200元へ引き下げられ、「即買即退（店頭即時還付）」が全国拡大。2026年7月からは1万元未満のペーパーレス税関確認も導入されました。",
      "중국의 출국 택스리펀 최소 구매 금액이 500위안에서 200위안으로 낮아졌으며, 매장 즉시 환급 전국 확대와 2026년 7월 1만 위안 미만 무서류 세관 심사가 도입되었습니다."
    ),
    impactSummary: t4(
      "Spend just ¥200 at one Tax-Free store to get ~9% net back (11% refund minus ~2% agency fee), with faster airport clearance under ¥10,000.",
      "同店单日满 200 元即可享约 9% 净退税（11% 退税率减约 2% 手续费），1 万元以下机场无纸化核验大幅提速。",
      "対象店舗で1日200元以上の買物から実質約9%還付。1万元未満は空港でのペーパーレス確認で手続きが大幅に短縮。",
      "택스프리 매장 1일 200위안 이상 구매 시 실수령 약 9% 환급(11% 환급 - 약 2% 수수료), 1만 위안 미만은 공항 무서류 심사로 빨라졌습니다."
    ),
    whatChanged: [
      t4(
        "The same-day, same-store minimum spend dropped from ¥500 to ¥200 (~$28 USD), making everyday souvenirs, sneakers, skincare, tea, and electronics accessories eligible for departure tax refunds.",
        "同日同店离境退税起退门槛从 500 元大幅下调至 200 元（约 28 美元），普通伴手礼、运动鞋、护肤品、茶叶与数码配件均可轻松达标退税。",
        "同一店舗・同日の最低購入額が500元から200元（約4,200円）に引き下げられ、スニーカー・コスメ・お茶・ガジェット小物でも気軽に免税を受けられるようになりました。",
        "동일 매장·당일 최소 구매 기준이 500위안에서 200위안(약 3만 8천 원)으로 낮아져 기념품·운동화·화장품·차·전자기기 액세서리도 손쉽게 환급받을 수 있습니다."
      ),
      t4(
        "Most general goods carry an 11% statutory refund rate (9% for 9%-VAT categories). After the ~2% refund agency service fee, travelers typically receive ~9% net back to Alipay, WeChat Pay, credit card, or cash (cash refund cap doubled to ¥20,000).",
        "一般商品法定退税率为 11%（适用 9% 增值税商品退 8%），扣除约 2% 退税代理机构手续费后，旅客实得约 9% 净退税，可退至支付宝、微信、银行卡或现金（现金退税上限已提至 20,000 元）。",
        "一般商品の法定還付率は11%で、代理手数料（約2%）を差し引いた実質約9%がアリペイ・WeChatPay・クレジットカード・現金（上限20,000元に倍増）で戻ります。",
        "일반 품목 법정 환급률은 11%이며 대행 수수료(약 2%)를 제외한 실수령액은 약 9%입니다. 알리페이·위챗페이·신용카드 또는 현금(현금 환급 한도 2만 위안으로 상향)으로 받을 수 있습니다."
      ),
      t4(
        "Instant 'Refund-upon-Purchase' (即买即退) is now widely available at flagship malls in Beijing, Shanghai, Guangzhou, Shenzhen, Chengdu, and Xi'an—you get RMB back on the spot via a credit card pre-authorization, which is automatically released once customs verifies your exit.",
        "“即买即退”已全面推广至北京、上海、广州、深圳、成都、西安等核心商圈大型商场：刷信用卡预授权即可现场秒拿人民币退税款，离境海关核验后自动解除预授权。",
        "北京・上海・広州・深圳・成都・西安の主要モールで「即買即退」が普及。クレジットカードの仮押さえで店頭にて即座に還付金を受け取れ、出国時の税関確認後に仮押さえが解除されます。",
        "베이징·상하이·광저우·선전·청두·시안 주요 백화점·쇼핑몰에서 '즉시 환급(即买即退)'이 확대되어 신용카드 가승인으로 매장에서 바로 환급받고 출국 세관 확인 시 가승인이 해제됩니다."
      ),
      t4(
        "Starting July 2026, eligible departure tax-refund claims under ¥10,000 can use paperless electronic customs verification at major airports, eliminating long paper-stamp queues when your e-invoice and passport are linked at purchase.",
        "自 2026 年 7 月起，单笔或适用范围在 10,000 元以下的离境退税在主要机场推行电子化无纸海关核验：购物时凭护照关联电子发票与退税单，离境核验大幅提速，无需排长队盖纸质章。",
        "2026年7月より、主要空港で10,000元未満の対象免税申請についてペーパーレス電子税関確認が導入され、購入時にパスポートと電子インボイスを紐づけておけば、紙の押印待ち行列を大幅に短縮できます。",
        "2026년 7월부터 주요 공항에서 10,000위안 미만 택스리펀 건에 대해 무서류 전자 세관 심사가 도입되어, 구매 시 여권과 전자 영수증을 연동해 두면 종이 도장 대기 시간을 크게 줄일 수 있습니다."
      ),
    ],
    whoAffected: t4(
      "Foreign visitors (plus Hong Kong, Macau, and Taiwan residents) staying in mainland China for no more than 183 consecutive days who shop at stores displaying the blue/gold 'Tax Free' (退税商店) sign.",
      "在中国内地连续居住不超过 183 天的外籍旅客及港澳台同胞，在带有“退税商店 / Tax Free”标识的门店购物时均可享受。",
      "中国本土での連続滞在が183日以内の外国人旅行者（香港・マカオ・台湾住民含む）で、「Tax Free / 退税商店」マークのある店舗で買い物をする方。",
      "중국 본토 연속 체류 기간이 183일 이하인 외국인 여행객(홍콩·마카오·대만 주민 포함) 중 'Tax Free(退税商店)' 표지 매장에서 쇼핑하는 모든 여행객."
    ),
    actionSteps: [
      t4(
        "Carry your physical passport when shopping—stores must scan your passport to issue the electronic Tax Refund Application Form alongside your receipt.",
        "购物务必随身携带护照原件（部分商场支持护照照片，但多数退税柜台要求原件），付款后当场开具电子离境退税申请单。",
        "ショッピング時は必ずパスポート原本を持参し、会計時に電子免税申請書（離境退税申請単）を発行してもらいましょう。",
        "쇼핑 시 반드시 실물 여권을 지참하고, 결제 직후 매장에서 전자 택스리펀 신청서 발급을 요청하세요."
      ),
      t4(
        "Keep tax-refund items unused, unopened, and in your carry-on or inspectable luggage before checking in at the airport—customs may still request a visual spot check.",
        "退税商品在离境核验前须保持未启用、未拆封消费状态；办理托运前先完成海关核验（即使走无纸化通道，海关仍可能随机抽查实物）。",
        "免税品は出国審査まで未使用・未開封のままにし、受託手荷物を預ける前に税関確認を済ませてください（ペーパーレス対象でもランダム現物確認が入る場合があります）。",
        "환급 대상 물품은 출국 세관 확인 전까지 미개봉·미사용 상태를 유지해야 하며, 수하물 위탁 전에 세관 확인을 마치세요(무서류 대상도 무작위 실물 확인이 있을 수 있습니다)."
      ),
      t4(
        "Calculate your exact net payout in RMB, USD, JPY, or KRW before buying with our China Tax Refund Calculator.",
        "下单前可用我们的中国离境退税计算器，一键换算扣除手续费后的实际到手金额。",
        "購入前に当サイトの「中国免税（タックスリファンド）計算機」で、手数料控除後の実質還付額をチェックしましょう。",
        "구매 전 중국 택스리펀 계산기로 수수료 공제 후 실제 수령 금액을 미리 확인해 보세요."
      ),
    ],
    toolIds: ["tax-refund-calculator", "currency-converter"],
    guideSlugs: ["shopping-tax-refund"],
    faq: [
      {
        q: t4(
          "How much money do I actually get back on a ¥1,000 purchase?",
          "买 1,000 元商品实际能退回多少钱？",
          "1,000元の買い物をすると実際にいくら戻ってきますか？",
          "1,000위안짜리 물건을 사면 실제로 얼마를 돌려받나요?"
        ),
        a: t4(
          "On a standard 11% tax-refund item, the gross refund is ¥110 and the ~2% agency fee is ¥20, leaving you with ¥90 net back (9% of the receipt total).",
          "按 11% 标准退税率计算，应退 110 元，扣除约 2%（20 元）代理手续费后，实际到手 90 元（占发票总额 9%）。",
          "標準11%対象品の場合、還付額110元から代理手数料20元（約2%）が引かれ、実質90元（購入額の9%）が手元に戻ります。",
          "표준 11% 환급 품목 기준 총 환급액 110위안에서 대행 수수료 약 2%(20위안)를 제외하고 실질적으로 90위안(구매액의 9%)을 돌려받습니다."
        ),
      },
      {
        q: t4(
          "Can I receive my China tax refund directly into Alipay or WeChat Pay?",
          "离境退税可以直接退到支付宝或微信零钱吗？",
          "還付金はアリペイやWeChatPayで直接受け取れますか？",
          "택스리펀 환급금을 알리페이나 위챗페이로 바로 받을 수 있나요?"
        ),
        a: t4(
          "Yes. At major airports and instant-refund counters, Alipay and WeChat Pay payouts arrive within minutes—often faster and with better FX than waiting 7–15 business days for a foreign credit card refund.",
          "可以。在主流国际机场与即买即退柜台，选择支付宝或微信退税通常几分钟内即可实时到账，比境外信用卡等 7–15 个工作日更快捷。",
          "はい。主要空港や即買即退カウンターではアリペイ・WeChatPayへの即時入金に対応しており、海外クレカ返金（7〜15営業日）より圧倒的にスピーディーです。",
          "네. 주요 공항과 즉시 환급 카운터에서 알리페이·위챗페이 환급을 선택하면 보통 몇 분 내에 입금되어 해외 신용카드 환급(영업일 7~15일)보다 훨씬 빠릅니다."
        ),
      },
      {
        q: t4(
          "Can I combine receipts from different stores to reach ¥200?",
          "不同店铺的小票可以拼单凑满 200 元吗？",
          "別々の店舗のレシートを合算して200元にできますか？",
          "서로 다른 매장 영수증을 합산해 200위안을 채울 수 있나요?"
        ),
        a: t4(
          "No. The ¥200 minimum must be met at the same Tax-Free store on the same calendar day (multiple receipts from the same store on the same day can usually be combined).",
          "不可以跨店拼单。200 元起退点要求同一退税商店、同一天消费满 200 元（同一店铺当日多笔消费一般可合并开单）。",
          "いいえ。200元の条件は「同一免税店舗・同日」での購入金額です（同一店舗内の同日複数レシートは通常合算可能です）。",
          "아니요. 200위안 기준은 '동일 택스프리 매장·당일 구매' 기준입니다(같은 매장에서 당일 여러 번 결제한 영수증은 보통 합산 가능합니다)."
        ),
      },
    ],
  },
  {
    slug: "china-domestic-flight-ccc-powerbank-rule",
    date: "2026-12-15",
    featured: true,
    tag: t4("Aviation Alert", "民航新规", "航空速報", "항공 속보"),
    tagTone: "red",
    sourceName: t4(
      "Civil Aviation Administration of China (CAAC) — Dec 2026 Draft & Active Rules",
      "中国民用航空局（CAAC）2026年12月最新征求意见稿与现行规定",
      "中国民用航空局（CAAC）2026年12月最新改正案＆現行ルール",
      "중국 민용항공국(CAAC) 2026년 12월 최신 개정안 및 현행 규정"
    ),
    sourceUrl: "https://www.caac.gov.cn/",
    journeyStep: "transport",
    title: t4(
      "CAAC 2027 Power Bank Rule Upgrade (Dec 2026 Update): International Outbound Flights, Total In-Flight Ban & GB 47372-2026",
      "民航局充电宝乘机新规重磅升级（2026年12月最新）：拟扩至国际始发航班、机上全程禁用与 2027 新国标详解",
      "【2026年12月最新】中国民航局モバイルバッテリー新規定案：国際線出発便へ拡大・機内使用全面禁止・2027年新基準",
      "[2026년 12월 최신] 중국 민항국 보조배터리 규정 대폭 강화안: 국제선 출발편 확대·기내 사용 전면 금지·2027 신국가표준"
    ),
    seoTitle: t4(
      "China Flight Power Bank Rule 2027 (CAAC Dec 2026 Update): CCC Mark, International Flights & In-Flight Ban",
      "2027 中国民航局充电宝乘机新规（2026年12月更新）：3C 标志、国际航班扩围、机上禁用与生效时间说明",
      "2027年中国フライト・モバイルバッテリー新規則（CAAC 2026年12月更新）：CCC認証・国際線拡大・機内使用禁止",
      "2027 중국 비행기 보조배터리 규정 (CAAC 2026년 12월 업데이트): CCC 인증·국제선 확대·기내 사용 금지"
    ),
    summary: t4(
      "On Dec 11, 2026, China's CAAC released a major draft upgrade (open for comment until Dec 24, 2026) proposing to expand strict CCC compliance to international/regional flights departing mainland China, ban ALL in-flight power bank use, and require China's new GB 47372-2026 standard in 2027. Includes fact-check on 'Jan 1, 2027' rumors + current active rules.",
      "2026 年 12 月 11 日中国民航局发布《关于旅客携带充电宝乘机的规定（征求意见稿）》（意见征集至 12 月 24 日）：拟将 3C 合规核查扩大至境内始发国际及地区航班、明确机上全程禁止使用且开关须保持关闭，并拟在 2027 年衔接强制新国标 GB 47372-2026（2027 年 4 月 1 日实施）。附网传“1 月 1 日生效”核实与现行防没收对策。",
      "2026年12月11日、中国民航局（CAAC）はモバイルバッテリー搭乗規定の大幅強化案を公開（パブコメ締切12月24日）。中国本土発の国際線・地域線へのCCC対象拡大、機内での使用全面禁止（電源OFF徹底）、2027年新国家標準GB 47372-2026対応を提案。「1月1日施行」の噂の真相と現行の没収回避策を解説します。",
      "2026년 12월 11일 중국 민항국(CAAC)이 보조배터리 기내 반입 규정 강화안(의견 수렴 12월 24일 마감)을 발표했습니다. 중국 본토 출발 국제·지역선 CCC 확대, 기내 사용 전면 금지(전원 OFF 유지), 2027년 신국가표준(GB 47372-2026) 도입안과 '1월 1일 시행설' 팩트체크 및 현행 압수 대책을 정리했습니다."
    ),
    impactSummary: t4(
      "BREAKING (Dec 2026 CAAC Draft): Strict 3C checks proposed to expand to ALL international flights departing China + total in-flight ban + 2027 GB 47372-2026 standard. Current domestic CCC ban & 100Wh/2-unit limit remain strictly enforced.",
      "重磅更新（2026年12月民航局征求意见稿）：拟扩至境内始发国际/地区航班、机上全程禁用充电宝并衔接 2027 新国标 GB 47372-2026；现行国内航班 3C 严查与 100Wh/限带 2 个规定持续执行。",
      "【重要速報】2026年12月のCAAC改正案で「中国本土発の国際線へのCCC拡大・機内使用全面禁止・2027年新基準GB 47372-2026」を提案中。現行の国内線CCC必須・100Wh上限・1人2個までも厳格運用中です。",
      "[중요 속보] 2026년 12월 CAAC 개정안으로 '중국 본토 출발 국제선 CCC 확대·기내 사용 전면 금지·2027 신국가표준(GB 47372-2026)' 추진 중. 현행 국내선 CCC 필수·100Wh·1인 2개 한도도 엄격 단속 중입니다."
    ),
    whatChanged: [
      t4(
        "Dec 11, 2026 CAAC Draft Upgrade (Public Comment through Dec 24, 2026): China's Civil Aviation Administration released a comprehensive draft revision to passenger power bank rules. While social-media rumors circulate a 'Jan 1, 2027' effective date, the draft leaves the exact 2027 enforcement date ('2027-XX-XX') to the final official notice—yet travelers flying in early 2027 should prepare for stricter airport checks immediately.",
        "2026 年 12 月 11 日民航局发布重磅征求意见稿（截至 12 月 24 日）：关于网传“2027 年 1 月 1 日正式生效”的说法，目前文件尚处于公开征求意见阶段，草案中具体强制执行日期标注为“2027 年 X 月 X 日”，以民航局后续正式公告为准；但 2027 年初乘机旅客建议立刻按更严标准提前准备。",
        "2026年12月11日にCAACが改正案を公開（意見募集12月24日まで）：SNS等で「2027年1月1日施行」と拡散されていますが、現時点ではパブコメ段階であり草案上の施行日は「2027年X月X日」とされています。正式公告の確定日を注視しつつ、2027年初頭の渡航から厳格基準で備えるのが安全です。",
        "2026년 12월 11일 CAAC 개정 초안 발표(12월 24일까지 의견 수렴): 일부에서 '2027년 1월 1일 시행'으로 알려졌으나, 현재는 의견 수렴 단계로 초안상 시행일은 '2027년 X월 X일'로 표기되어 있습니다. 최종 공식 공고를 확인하되 2027년 초 탑승객은 강화된 기준에 미리 대비하는 것이 안전합니다."
      ),
      t4(
        "Proposed Expansion to International & Regional Outbound Flights: Previously, mandatory CCC (3C) checks primarily targeted mainland domestic flights. The Dec 2026 draft explicitly proposes extending compliance enforcement to international and regional flights departing from mainland China—meaning overseas CE/FCC/PSE/KC power banks without CCC could face outbound scrutiny too.",
        "适用范围拟扩至境内始发国际及地区航班：此前 3C 认证严查主要集中在中国内地国内航班；本次征求意见稿拟将合规要求扩大至从中国境内始发的国际及港澳台地区航班，海外仅带 CE/FCC/PSE/KC 标志的充电宝未来出境安检也可能受影响。",
        "中国本土発の国際線・地域線への対象拡大案：これまでCCC認証の厳格検査は主に国内線が対象でしたが、2026年12月案では中国本土から出発する国際線・香港/マカオ/台湾便にも拡大する方針が明記されました。",
        "중국 본토 출발 국제·지역선 확대 추진: 기존에는 주로 중국 국내선에서만 CCC 마크를 단속했으나, 이번 개정안은 중국 본토에서 출발하는 국제선 및 홍콩·마카오·대만 노선까지 규제 대상을 확대하는 내용을 담고 있습니다."
      ),
      t4(
        "Total In-Flight Usage Ban (Power Switch Must Stay OFF): The draft upgrades the previous 'no charging devices in flight' rule to a blanket ban on using power banks at all on board ('不得在机上使用充电宝'). Any power bank with a power switch must remain turned OFF throughout the entire flight.",
        "机上管控再升级（全程禁用、始终关闭）：草案拟将原先的“不得在机上充电”升级为更严格的“不得在机上使用充电宝”；带有启动开关的充电宝，在飞行全程必须始终保持关闭状态。",
        "機内使用の全面禁止（電源OFF徹底）：従来の「機内での充電禁止」から「機内でのモバイルバッテリー使用そのものを禁止」へ格上げ。電源スイッチ付きの機器は飛行中ずっと電源を切っておくことが義務付けられます。",
        "기내 사용 전면 금지(전원 OFF 유지): 기존 '기내 충전 금지'에서 '기내 보조배터리 사용 일체 금지'로 강화됩니다. 전원 스위치가 있는 제품은 비행 내내 전원을 완전히 꺼두어야 합니다."
      ),
      t4(
        "2027 Dual Standard — CCC + New National Standard (GB 47372-2026): China's dedicated mandatory standard for power banks (GB 47372-2026, published Mar 31, 2026) takes effect April 1, 2027 with stricter nail-penetration, thermal-abuse, and traceability tests. CAAC proposes requiring China-bought power banks to meet both CCC and GB 47372-2026 in 2027 (existing valid CCC units remain accepted during the transition before final enforcement).",
        "2027 年拟实行“3C + 新国标（GB 47372-2026）”双门槛：市场监管总局已发布充电宝强制新国标《移动电源安全技术规范》（GB 47372-2026，2027 年 4 月 1 日正式实施）。民航局草案拟在 2027 年要求境内购买的充电宝同时符合 3C 与新国标；在最终强制节点落地前，现行合规 3C 充电宝仍可正常乘机。",
        "2027年新国家標準（GB 47372-2026）との二重基準案：中国初のモバイルバッテリー専用強制規格「GB 47372-2026」（2027年4月1日施行）に合わせ、2027年以降に中国国内購入品へCCC＋新基準の両立を求める案です（最終施行日までは現行の有効なCCC認証品で搭乗可能）。",
        "2027년 'CCC + 신국가표준(GB 47372-2026)' 이중 기준 추진: 중국 최초의 보조배터리 전용 강제 표준(2027년 4월 1일 시행)에 맞춰 2027년부터 중국 내 구매 제품에 CCC와 신국가표준을 모두 요구하는 안이 추진됩니다(최종 시행 전까지는 기존 정품 CCC 제품 이용 가능)."
      ),
      t4(
        "Active Hard Red Lines Enforced Today (Unchanged): Carry-on ONLY (strictly banned in checked luggage); ≤100Wh (~27,000mAh) allowed without approval; 100–160Wh requires airline approval; >160Wh strictly banned; maximum 2 power banks per passenger; clear factory Wh/mAh & CCC mark required (no swollen, damaged, or recalled units).",
        "现行铁律持续严格执行：严禁托运（仅限随身/手提携带）；额定能量 ≤100Wh 无需批准、100–160Wh 须航司批准、>160Wh 严禁携带；每人限带不超过 2 个；须清晰标注额定能量与椭圆形 CCC 标志，严禁携带鼓包、破损、漏液或召回批次产品。",
        "現行の絶対ルール（引き続き厳格運用）：受託手荷物NG（必ず機内持ち込み）／100Wh以下は承認不要・100〜160Whは航空会社承認要・160Wh超は禁止／1人最大2個まで／鮮明なWh表記とCCCマーク必須（膨張・破損・リコール品は不可）。",
        "현재 엄격 단속 중인 기본 규정: 위탁 수하물 절대 금지(기내 휴대만 가능), 100Wh 이하 승인 불필요 / 100~160Wh 항공사 승인 필수 / 160Wh 초과 금지, 1인 최대 2개, 선명한 Wh·CCC 표기 필수(부풀음·파손·리콜 제품 금지)."
      ),
    ],
    whoAffected: t4(
      "All travelers flying domestically inside mainland China right now AND any international/regional traveler departing mainland Chinese airports in 2027 (plus anyone planning to buy a new power bank in China).",
      "所有当前乘坐中国国内航班的旅客，以及 2027 年计划从中国内地机场出发乘坐国际/地区航班或打算在华购买新充电宝的旅客。",
      "現在中国国内線を利用するすべての旅行者、および2027年に中国本土発の国際・地域便を利用予定の方（中国で新しくバッテリーを購入する方も含む）。",
      "현재 중국 국내선 탑승객은 물론 2027년 중국 본토 출발 국제·지역선 이용 예정자 및 중국 현지에서 새 보조배터리를 구매하려는 모든 여행객."
    ),
    actionSteps: [
      t4(
        "Check your power bank right now with our Power Bank & Airport Security Checker: verify ≤100Wh (max 2 units), clear factory Wh/mAh label, and whether it has the oval CCC logo.",
        "立刻用我们的充电宝与机场安检自检工具核对：≤100Wh、最多 2 个、机身参数清晰，以及是否印有原厂椭圆形 CCC 标志。",
        "今すぐ「モバイルバッテリー＆空港保安チェッカー」で100Wh以下・2個以内・鮮明な印字・楕円CCCマークの有無を確認しましょう。",
        "지금 바로 보조배터리·공항 보안 확인기에서 100Wh 이하·최대 2개·선명한 표기·타원형 CCC 마크 여부를 점검하세요."
      ),
      t4(
        "Never use your power bank on board any flight in/out of China—charge your phone at the airport gate before boarding and keep the power bank switched OFF in your carry-on bag.",
        "乘坐中国国内及始发国际航班时，登机前在候机厅先充满电；上机后全程不要使用充电宝，带开关的务必保持关闭，且严禁托运。",
        "中国発着便では搭乗前にゲートでスマホを満充電にし、機内では一切使用せず電源を切った状態で機内持ち込み手荷物に入れてください。",
        "중국 출도착 항공편에서는 탑승 전 게이트에서 미리 충전하고, 기내에서는 보조배터리를 절대 사용하지 말고 전원을 끈 채 기내 수하물에 보관하세요."
      ),
      t4(
        "If you have domestic flights (or 2027 outbound flights) and no CCC power bank, buy a ¥79–¥129 CCC-certified unit at a Mi Home (小米之家) store in China—or rent street shared power banks (Meituan/Energy Monster) and return them before the airport.",
        "若行程含国内航班或 2027 年从内地出境且手头无 3C 充电宝，建议在华花 79–129 元买一块合规小米/倍思 3C 充电宝（2027 年新购优先认准带 GB 47372-2026 新国标标识的型号），或日常用共享充电宝、登机前归还。",
        "CCCマーク付きをお持ちでない場合は、中国到着後に小米之家（Mi Home）等で79〜129元のCCC認証品を購入する（2027年以降はGB 47372-2026対応モデル推奨）か、街中のシェアバッテリーを活用し空港前に返却しましょう。",
        "CCC 인증 제품이 없다면 중국 현지 샤오미 매장(小米之家) 등에서 79~129위안짜리 정품 CCC 제품을 구매(2027년 신규 구매 시 GB 47372-2026 표기 제품 권장)하거나 길거리 공유 보조배터리를 이용 후 공항 가기 전 반납하세요."
      ),
      t4(
        "Taking high-speed trains instead of short flights (<5 hours)? China's high-speed rail does NOT require the CCC logo—only ≤100Wh and clear labeling.",
        "5 小时以内的短途行程可优先改乘高铁：中国高铁目前不强制查 CCC 标志，只要单块 ≤100Wh 且标识清晰即可正常携带。",
        "5時間以内の都市間移動なら高速鉄道（新幹線）への切り替えも有効。中国新幹線はCCCマーク不要（100Wh以下・表示明確ならOK）です。",
        "5시간 이내 구간은 고속철로 대체하는 것도 좋은 방법입니다. 중국 고속철은 CCC 마크가 필수가 아니며 100Wh 이하 및 표기 명확 여부만 확인합니다."
      ),
    ],
    toolIds: ["powerbank-airport", "packing-checklist"],
    guideSlugs: ["domestic-flights", "airports"],
    faq: [
      {
        q: t4(
          "Is the new CAAC power bank rule officially effective on January 1, 2027?",
          "民航局最新的充电宝乘机新规确定是 2027 年 1 月 1 日生效吗？",
          "中国民航局の新しいモバイルバッテリー規定は2027年1月1日から施行されますか？",
          "중국 민항국의 새 보조배터리 규정은 2027년 1월 1일부터 정식 시행되나요?"
        ),
        a: t4(
          "Not officially confirmed for Jan 1 yet. CAAC published the draft revision on Dec 11, 2026 with public comment open until Dec 24, 2026, leaving the exact 2027 effective date ('2027-XX-XX') to the final notice (while the underlying GB 47372-2026 national standard takes effect April 1, 2027). However, the existing domestic-flight CCC ban, ≤100Wh limit, 2-unit cap, and carry-on-only rule are ALREADY strictly enforced today.",
          "目前尚未官宣定在 1 月 1 日。中国民航局于 2026 年 12 月 11 日发布的是公开征求意见稿（征集截至 12 月 24 日），草案中强制执行日期暂标为“2027 年 X 月 X 日”，最终生效日以民航局正式公告为准（配套的 GB 47372-2026 强制新国标于 2027 年 4 月 1 日实施）。但现行的国内航班 3C 严查、≤100Wh、限带 2 个、严禁托运及机上禁充规定目前已在严格执行。",
          "現時点で1月1日施行は公式確定していません。2026年12月11日公開のファイルはパブコメ案（12月24日締切）で、施行日は「2027年X月X日」とされており最終公告待ちです（関連するGB 47372-2026新国標は2027年4月1日施行）。ただし現行の国内線CCC必須・100Wh上限・2個まで・受託禁止はすでに厳格運用されています。",
          "아직 1월 1일 시행이 공식 확정된 것은 아닙니다. 2026년 12월 11일 발표된 문서는 의견 수렴 초안(12월 24일 마감)으로 시행일이 '2027년 X월 X일'로 되어 있으며 최종 공고에서 확정됩니다(연계된 GB 47372-2026 신국가표준은 2027년 4월 1일 시행). 다만 현행 국내선 CCC 필수·100Wh·2개 한도·위탁 금지 규정은 지금도 엄격히 시행 중입니다."
        ),
      },
      {
        q: t4(
          "My Anker/Apple power bank is under 100Wh (10,000mAh). Will it still be confiscated on a Chinese domestic flight?",
          "我的 Anker 或苹果充电宝不到 100Wh（仅 10,000mAh），坐中国国内航班也会被没收吗？",
          "AnkerやApple製の10,000mAh（100Wh未満）でも中国国内線で没収されますか？",
          "앤커나 애플 정품 10,000mAh(100Wh 미만) 보조배터리도 중국 국내선에서 압수되나요?"
        ),
        a: t4(
          "Yes, if it lacks the oval CCC logo. Security officers check both the 100Wh limit AND the CCC mark on domestic flights, regardless of brand—and under the Dec 2026 draft, outbound international flights from China may soon face the same check.",
          "会的，只要机身没有椭圆形 CCC 认证标志，无论是什么大牌或容量多小，在国内航班安检都可能被拦截；且按 2026 年 12 月新规草案，未来境内始发国际航班也拟纳入核查范围。",
          "はい、楕円形のCCCマークが印字されていなければ、有名ブランドや小容量であっても国内線保安検査で没収対象となります。さらに2026年12月案では中国発国際線への拡大も提案されています。",
          "네. 유명 브랜드나 소용량 제품이라도 타원형 CCC 마크가 없으면 중국 국내선 보안검색에서 압수될 수 있으며, 2026년 12월 개정안에 따라 향후 중국 출발 국제선에도 확대 적용될 수 있습니다."
        ),
      },
      {
        q: t4(
          "What about shared street power banks (Meituan / Energy Monster) in China?",
          "如果不想买新的，在中国用共享充电宝方便吗？",
          "現地でシェアモバイルバッテリー（美団・怪獣充電など）を借りるのは便利ですか？",
          "새로 사지 않고 중국 길거리 공유 보조배터리를 빌려 써도 되나요?"
        ),
        a: t4(
          "Very convenient! You can rent one at nearly every restaurant, cafe, mall, and convenience store by scanning with Alipay or WeChat Pay for ¥2–¥4/hour, then drop it off at another station—just don't forget to return it before flying.",
          "非常方便！几乎每家餐厅、奶茶店、商场和便利店都有共享充电宝，用支付宝/微信扫码即可租借（约 2–4 元/小时），异地任意同品牌机柜归还即可，登机前记得还掉。",
          "とても便利です。飲食店・カフェ・モール・コンビニのほぼすべてに設置されており、アリペイやWeChatで1時間2〜4元ほどで借りて別の場所で返却できます。",
          "매우 편리합니다. 식당·카페·쇼핑몰·편의점 대부분에 비치되어 있어 알리페이·위챗으로 시간당 2~4위안에 대여하고 다른 지점에 반납할 수 있습니다."
        ),
      },
      {
        q: t4(
          "Can I mail my confiscated non-CCC power bank home from the airport?",
          "如果海外充电宝在机场被拦下，可以当场寄回国外吗？",
          "空港で止められた場合、海外の自宅へ郵送できますか？",
          "공항에서 압수된 보조배터리를 해외 집으로 택배 보낼 수 있나요?"
        ),
        a: t4(
          "International courier shipping of loose lithium batteries is usually unavailable at airport counters. Airports typically offer temporary storage (for round trips returning to the same terminal) or domestic Chinese address courier only.",
          "机场快递柜台通常无法寄送纯锂电池到海外，一般仅提供同航站楼暂存（适合原机场往返）或寄往中国内地地址，因此出发前提前规避最省心。",
          "空港カウンターからリチウム電池単体を海外へ郵送することは原則できません。同一空港での一時預かり（往復利用時）か中国国内住所への発送のみとなるため、事前対策が重要です。",
          "공항 택배 카운터에서는 리튬 배터리 단독 해외 발송이 거의 불가능합니다. 동일 공항 임시 보관(왕복 이용 시)이나 중국 국내 주소 발송만 가능하므로 출국 전 미리 대비하는 것이 최선입니다."
        ),
      },
    ],
  },
  {
    slug: "china-apostille-consular-legalisation-rules",
    date: "2026-07-13",
    tag: t4("Document & Law", "公文与法规", "公文書・法規", "공문서·법규"),
    tagTone: "sky",
    sourceName: t4(
      "Ministry of Foreign Affairs — Consular Legalisation / Apostillisation to China",
      "中国领事服务网《送中国使用的公文书的领事认证书/附加证明书手续》",
      "中国外交部領事サービス網「中国向け公文書のアポスティーユ・領事認証手続き」",
      "중국 외교부 영사서비스망 「중국 제출 공문서 아포스티유·영사확인 절차」"
    ),
    sourceUrl: "https://cs.mfa.gov.cn/lh/lsrz_149494/lzg/202607/t20260713_11981406.html",
    journeyStep: "visa",
    title: t4(
      "China Apostille, Consular Legalisation, Entry Laws & Business Expat Official Handbooks (2026 Guide)",
      "外交部来华公文认证、海牙附加证明书（Apostille）、涉外法规与商务人士指引全梳理",
      "中国向けアポスティーユ・領事認証、出入国管理法＆ビジネス駐在公式ガイド総まとめ",
      "중국 제출 공문서 아포스티유·영사확인, 출입국 법규 및 비즈니스 주재원 공식 가이드 총정리"
    ),
    seoTitle: t4(
      "China Apostille & Consular Legalisation Rules (2026): MFA Official Guide, e-Apostille & Expat Handbooks",
      "2026 外交部送中国公文书海牙附加证明书与领事认证新规：电子核查、涉外法规与商务指引",
      "中国アポスティーユ・領事認証公式ルール（2026）：電子申請・出入国法・駐在ガイドまとめ",
      "중국 아포스티유·영사확인 공식 규정 (2026): 전자신청·출입국법·비즈니스 생활 지침"
    ),
    summary: t4(
      "Official MFA framework for foreign public documents used in mainland China (1-step Hague Apostille vs. 2-step Consular Legalisation), e-Apostille & online verification portals, plus plain-English China entry laws and business expat handbooks.",
      "全面解读中国领事服务网「外国公民来华」三大核心板块：送中国公文书 1 步海牙附加证明书 vs 2 步领事认证、电子附加证明书与在线核查系统，以及外国人必知出入境法规与商务人士在华工作生活指引。",
      "中国外交部「外国公民来華」の3大公式セクションを実用ガイド化：ハーグ締約国向け1段階アポスティーユ vs 非締約国2段階領事認証、e-Apostille＆オンライン照会、出入国法ルール、ビジネス駐在ハンドブック。",
      "중국 외교부 '외국인 방중' 3대 핵심 공식 섹션을 실전 가이드로 정리했습니다: 헤이그 1단계 아포스티유 vs 비협약국 2단계 영사확인, e-Apostille 및 진위 확인, 출입국 법규, 비즈니스 주재원 근무·생활 지침."
    ),
    impactSummary: t4(
      "Hague member documents (US, UK, Canada, Australia, Japan, Korea, EU) only need 1 Apostille—no Chinese embassy visit. Tourists don't need this, but Z-visa, marriage & business expats save weeks.",
      "海牙缔约国（美/英/加/澳/日/韩/欧等）公文书只需本国 1 步附加证明书即可直用中国内地，免跑中国使领馆；普通游客无需办理，工作/结婚/商务人士可省 2–4 周。",
      "ハーグ締約国（日・韓・米・英・加・豪・EU等）の公文書は自国アポスティーユ1回のみで中国本土で有効。観光は不要、就労・国際結婚・駐在の方は2〜4週間短縮できます。",
      "헤이그 협약국(한국·일본·미국·영국·캐나다·호주·EU 등) 공문서는 자국 아포스티유 1회만으로 중국 본토에서 바로 사용 가능—관광객은 불필요, 취업·결혼·주재원은 2~4주 절약!"
    ),
    whatChanged: [
      t4(
        "Hague Apostille Member Countries (1-Step): Official documents issued by Apostille Convention members (120+ countries including the US, UK, Canada, Australia, Japan, South Korea, Singapore, and EU states) can be used directly in mainland China after receiving a single Apostille from that country's competent authority—no Chinese Embassy legalisation required.",
        "海牙缔约国 1 步直用：120+ 缔约国（含美、英、加、澳、日、韩、新加坡及欧盟各国）出具、送中国内地使用的公文书，经本国主管机关办理「附加证明书（Apostille）」后即可直接使用，无需再办中国驻外使领馆领事认证。",
        "ハーグ締約国は1段階で完結：日本・韓国・米国・英国・カナダ・豪州・シンガポール・EUなど120以上の締約国発行書類は、自国当局のアポスティーユのみで中国本土でそのまま使用可能（中国大使館認証不要）。",
        "헤이그 협약국 1단계 간소화: 한국·일본·미국·영국·캐나다·호주·싱가포르·EU 등 120여 개 협약국 발급 공문서는 자국 관할 기관의 아포스티유만 받으면 중국 대사관 영사확인 없이 중국 본토에서 바로 사용할 수 있습니다."
      ),
      t4(
        "Non-Member Countries & Bilateral Exceptions (2-Step): Documents from non-member states (e.g., Thailand, Malaysia, Vietnam, UAE, Qatar) and India (bilateral non-application with China) still require home-country Foreign Ministry authentication followed by Chinese Embassy/Consulate legalisation.",
        "非缔约国与双边例外仍走 2 步：泰国、马来西亚、越南、阿联酋、卡塔尔等非缔约国，以及与中国互不适用公约的印度，其公文书仍须先经本国主管机关认证，再由中国驻当地使领馆办理领事认证。",
        "非締約国・例外は2段階認証：タイ・マレーシア・ベトナム・UAE・カタール等の非締約国および中国と相互不適用のインドは、引き続き現地外務省＋中国大使館の2段階領事認証が必要です。",
        "비협약국 및 예외 국가는 2단계 유지: 태국·말레이시아·베트남·UAE·카타르 등 비협약국과 중국과 협약 미적용 국가인 인도는 기존대로 자국 외교부 + 주재 중국 대사관 영사확인이 필요합니다."
      ),
      t4(
        "e-Apostille & Online Verification: China MFA provides an e-Apostille Online Application Platform (consular.mfa.gov.cn/APOSTILLE/) for eligible Chinese documents going abroad, plus an instant Legalization/Apostille Verification System (consular.mfa.gov.cn/VERIFY/#/hcRzYyAdSgcx).",
        "电子申办与官方验真：送国外使用的中国公文书现已上线「电子附加证明书在线申办平台」（consular.mfa.gov.cn/APOSTILLE/），所有中国签发证书均可在官方「在线核查系统」（consular.mfa.gov.cn/VERIFY/#/hcRzYyAdSgcx）随时验真。",
        "電子申請＆オンライン真偽照会：中国公文書を海外で使う向けの「e-Apostilleオンライン申請」（consular.mfa.gov.cn/APOSTILLE/）および真偽照会システム（consular.mfa.gov.cn/VERIFY/#/hcRzYyAdSgcx）が公式稼働中。",
        "전자 신청 및 진위 검증: 중국 공문서 해외 제출용 '전자 아포스티유 플랫폼'(consular.mfa.gov.cn/APOSTILLE/)과 실시간 진위 확인 시스템(consular.mfa.gov.cn/VERIFY/#/hcRzYyAdSgcx)이 공식 운영 중입니다."
      ),
      t4(
        "Official Legal & Business Expat Handbooks Published: MFA's Visiting China portal also consolidates China's Exit and Entry Administration Law, Foreigner Regulations, Guide to Payment Services in China, and Guide to Working and Living in China for Business Expatriates—all distilled into our 3 new plain-English guides below.",
        "同步配套涉外法规与商务指引：外交部「外国公民来华」频道还汇总了《出境入境管理法》《外国人入境出境管理条例》《在华支付指南》及《外国商务人士在华工作生活指引》，我们已全部拆解为下方 3 篇实操攻略。",
        "出入国法・ビジネス駐在公式ガイドも一挙整理：外交部の「外国公民来華」セクションで公開されている出入国管理法・決済ガイド・ビジネス駐在ガイドも、下の3本の日本語解説ガイドにわかりやすくまとめました。",
        "출입국 법령·비즈니스 주재원 공식 핸드북 동시 정리: 외교부 '외국인 방중' 채널의 출입국관리법, 결제 가이드, 외국 비즈니스 인사 근무·생활 지침도 아래 3편의 실전 한국어 가이드로 알기 쉽게 정리했습니다."
      ),
    ],
    whoAffected: t4(
      "Foreigners moving to China for work (Z visa), marriage/family reunion (Q1/S1), study, property/inheritance POAs, or setting up a company—plus business travelers and expats wanting clear rules on China's laws, +86 SIMs, banking, and taxes. Short-term tourists do NOT need an Apostille.",
      "计划来华工作（Z 签）、结婚探亲（Q1/S1）、留学、处理涉华房产/继承委托或设立外企的外籍人士，以及需要了解中国出入境红线、开卡办税的外国商务人士（普通短期游客无需办理公文认证）。",
      "中国への就労赴任（Zビザ）・国際結婚/家族帯同・留学・不動産委任状・法人設立を行う方、および中国の出入国ルールや生活インフラを把握したいビジネス渡航者（短期観光はアポスティーユ不要）。",
      "중국 취업(Z비자)·결혼/가족초청·유학·부동산 위임장·법인 설립을 준비 중인 외국인과 중국 출입국 법규·생활 정착 절차가 필요한 비즈니스 방문객 및 주재원(단기 관광객은 아포스티유 불필요)."
    ),
    actionSteps: [
      t4(
        "Check whether your issuing country is a Hague Apostille member (and remember India is an exception with China) in our complete China Apostille & Legalisation Guide before paying any agency.",
        "花钱找代办前，先在我们的《海牙附加证明书与领事认证攻略》核对文件签发国是否属海牙缔约国（特别注意印度与中国互不适用）。",
        "代行業者に依頼する前に、下の「中国アポスティーユ・領事認証ガイド」で発行国がハーグ締約国か（インド例外に注意）を確認しましょう。",
        "대행사에 비용을 내기 전에 먼저 아래 '중국 아포스티유·영사확인 가이드'에서 발급국의 헤이그 협약 여부(인도 예외 주의)를 확인하세요."
      ),
      t4(
        "Confirm with your Chinese employer, school, or bureau whether they need a paper Apostille original and a locally stamped Chinese translation.",
        "提前向中国接收单位确认是否必须提交纸质原件，以及是否要求到中国境内找有资质翻译公司盖章翻译。",
        "中国側の提出先（会社・学校・公安局等）に、紙原本が必要か・中国国内での公認翻訳が必要かを事前確認してください。",
        "중국 제출처(회사·학교·공안국 등)에 종이 원본이 필수인지, 중국 현지 공인 번역본이 필요한지 사전에 확인하세요."
      ),
      t4(
        "Review China's Entry & Exit Laws Guide (24h police registration, ¥500/day overstay rule, carrying your passport) and Business Expat First-30-Day Playbook before arrival.",
        "登机前顺手看完《外国人必知的中国出入境法律红线》与《外国商务人士在华工作生活全指南》，一次理清 24 小时住宿登记、+86 手机卡、银行开户与完税汇款流程。",
        "渡航前に「中国出入国法ガイド」と「ビジネス駐在30日ガイド」も合わせて確認し、24時間宿泊登録・+86 SIM・口座開設・納税証明の流れを把握しておきましょう。",
        "출국 전 '중국 출입국 법규 가이드'와 '비즈니스·주재원 첫 30일 가이드'도 함께 확인해 24시간 주숙등기, +86 유심, 은행 계좌, 납세증명 절차를 미리 익혀 두세요."
      ),
    ],
    toolIds: ["visa-checker", "payment-fee-calculator"],
    guideSlugs: ["china-apostille-legalisation", "china-entry-exit-laws-foreigners", "working-living-china-business-expats"],
    faq: [
      {
        q: t4(
          "Do tourists entering China visa-free need an Apostille?",
          "免签去中国旅游需要办海牙附加证明书（Apostille）吗？",
          "ビザ免除で中国観光に行く場合、アポスティーユは必要ですか？",
          "무비자로 중국 관광을 갈 때 아포스티유가 필요한가요?"
        ),
        a: t4(
          "No. Apostilles and consular legalisation are only for submitting official civil, academic, criminal-record, or legal documents (e.g., work permits, marriage registration, property POAs) to authorities in China.",
          "完全不需要。海牙附加证明书和领事认证仅用于向中国政府、用人单位、法院或银行提交学历、无犯罪、结婚/出生证或委托书等正式公文书。",
          "不要です。アポスティーユ・領事認証は、就労ビザ・婚姻届・不動産委任状などの公文書を中国当局へ提出する場合のみ必要です。",
          "전혀 필요 없습니다. 아포스티유와 영사확인은 취업허가·혼인신고·부동산 위임장 등 공식 공문서를 중국 기관에 제출할 때만 필요합니다."
        ),
      },
      {
        q: t4(
          "Where is China's official online verification system for Apostilles?",
          "中国签发的附加证明书或领事认证书在哪里在线查真伪？",
          "中国発行のアポスティーユ・領事認証の真偽照会サイトはどこですか？",
          "중국 발급 아포스티유·영사확인서 온라인 진위 확인 사이트는 어디인가요?"
        ),
        a: t4(
          "Use the official MFA Legalization/Apostille Verification System at https://consular.mfa.gov.cn/VERIFY/#/hcRzYyAdSgcx (and apply for Chinese e-Apostilles at https://consular.mfa.gov.cn/APOSTILLE/).",
          "请访问中国外交部官方「领事认证/附加证明书在线核查系统」：https://consular.mfa.gov.cn/VERIFY/#/hcRzYyAdSgcx（电子附加证明书在线申办入口：https://consular.mfa.gov.cn/APOSTILLE/）。",
          "中国外交部公式オンライン照会システム（https://consular.mfa.gov.cn/VERIFY/#/hcRzYyAdSgcx）から確認できます（電子申請は https://consular.mfa.gov.cn/APOSTILLE/）。",
          "중국 외교부 공식 진위 확인 시스템(https://consular.mfa.gov.cn/VERIFY/#/hcRzYyAdSgcx)에서 확인하실 수 있습니다(전자 신청은 https://consular.mfa.gov.cn/APOSTILLE/)."
        ),
      },
    ],
  },
];

/** All policy updates sorted newest-first. */
export const POLICY_UPDATES_SORTED: PolicyUpdate[] = [...POLICY_UPDATES].sort((a, b) =>
  b.date.localeCompare(a.date)
);

export function getPolicyUpdate(slug: string): PolicyUpdate | undefined {
  return POLICY_UPDATES.find((u) => u.slug === slug);
}
