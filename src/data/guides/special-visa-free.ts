import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "special-visa-free",
  category: "visa",
  icon: "map",
  title: t4(
    "Special Regional Visa-Free Schemes, Tibet Permits & Xinjiang Rules",
    "特殊区域免签政策、西藏入藏函与新疆出行规则",
    "中国・地域限定の特別ビザ免除制度とチベット入域許可証・新疆の渡航ルール",
    "중국 지역별 특별 무비자 제도, 티베트 입경허가서 & 신장 여행 규정"
  ),
  seoTitle: t4(
    "Hainan 30-Day Visa-Free, Cruise 15-Day, HK 144-Hour & Tibet Travel Permit Rules (2026)",
    "海南30天免签、邮轮15天免签、港澳144小时与西藏入藏函全规则（2026）",
    "海南30日間ビザ免除・クルーズ15日間・香港/マカオ144時間＆チベット入域許可証ルール（2026年版）",
    "하이난 30일 무비자, 크루즈 15일, 홍콩·마카오 144시간 & 티베트 입경허가서 완벽 정리 (2026)"
  ),
  summary: t4(
    "How Hainan 30-day, cruise 15-day, and HK/Macau 144-hour visa-free schemes work, plus mandatory Tibet Travel Permit rules and Xinjiang border access.",
    "海南30天免签、邮轮15天免签与港澳外国旅游团144小时免签细则，以及西藏入藏函强制规定与新疆开放城市和边境区域说明。",
    "海南島30日間・クルーズ15日間・香港/マカオ発144時間の地域限定ビザ免除の仕組みに加え、必須となるチベット入域許可証の取得ルールや新疆の開放都市・辺境エリアの注意点を解説。",
    "하이난 30일, 크루즈 15일, 홍콩·마카오발 144시간 지역 무비자 제도 이용법과 필수 티베트 입경허가서 규정, 신장 개방 도시 및 국경 지역 출입 안내를 정리했습니다."
  ),
  updated: "2026-12-17",
  readMin: 7,
  keyPoints: [
    t4(
      "Hainan 30-day visa-free expanded by 20 new countries from Dec 18, 2026 to 81 dedicated countries (108 total with China's nationwide visa-free policies)—covering the US, Indonesia, Vietnam, Philippines, Laos, Nepal, Jordan, Jamaica, etc., strictly within Hainan Province (with Guangzhou Baiyun 24h transit starting Feb 1, 2027).",
      "2026 年 12 月 18 日起，海南 30 天免签新增 20 国扩至 81 国（叠加全国免签共 108 国，含美国、印尼、越南、菲律宾、老挝、尼泊尔、约旦、牙买加等），活动范围限海南省内（2027 年 2 月 1 日起允许经广州白云机场 24 小时中转）。",
      "2026年12月18日より海南島30日ビザ免除に20カ国追加され計81カ国（全国枠込み108カ国）へ拡大。滞在は海南省内限定（2027年2月1日からは広州白雲空港24時間乗継も解禁）。",
      "2026년 12월 18일부터 하이난 30일 무비자에 20개국이 추가되어 전용 81개국(전국 무비자 포함 총 108개국)으로 확대되었습니다. 하이난성 내 체류 한정(2027년 2월 1일부터 광저우 바이윈 공항 24시간 경유 허용)."
    ),
    t4(
      "Foreign tour groups of 2+ arriving by cruise ship get 15 days visa-free via 13 cruise ports and can travel to coastal provinces and as far as Beijing.",
      "2 人及以上外国邮轮旅游团可从 13 个邮轮口岸享受 15 天免签，可随团前往沿海省市并远至北京市。",
      "クルーズ船で到着する2名以上の外国人団体ツアーは、13の指定クルーズ港から15日間ビザ免除で入国でき、沿海の各省・市や北京市まで観光できます。",
      "크루즈선으로 입국하는 2인 이상 외국인 단체 여행객은 13개 지정 크루즈 항구를 통해 15일 무비자 입국이 가능하며, 연해 성·시와 베이징까지 여행할 수 있습니다."
    ),
    t4(
      "Foreign tour groups from Hong Kong or Macau (2+ via a licensed agency) get 144 hours visa-free into 9 Guangdong Greater Bay Area cities plus Shantou, or into Guilin.",
      "港澳地区合法旅行社组织的 2 人及以上外国旅游团，可享受 144 小时免签入境广东大湾区内地 9 市及汕头，或入境桂林。",
      "香港またはマカオの正規旅行会社が催行する2名以上の外国人ツアーは、広東・大湾区の本土9都市および汕頭、または桂林へ144時間ビザ免除で入国可能です。",
      "홍콩·마카오의 정식 여행사가 모집한 2인 이상 외국인 단체는 광둥 웨강아오 대만구 내륙 9개 도시와 산터우, 또는 구이린에 144시간 무비자로 입국할 수 있습니다."
    ),
    t4(
      "Tibet is off-limits to independent foreign travelers: even 30-day visa-free citizens MUST obtain a Tibet Travel Permit 15–20 days ahead through a licensed Tibetan agency.",
      "西藏禁止外籍游客独自自由行：哪怕是 30 天免签国公民，也必须提前 15–20 天通过有资质的西藏本地旅行社办理入藏函。",
      "チベットは外国人の個人自由旅行が禁止されています。30日間ビザ免除の対象国籍であっても、必ず出発の15〜20日前までにチベットの正規現地旅行会社を通じて「チベット入域許可証（入蔵函）」を取得してください。",
      "티베트는 외국인 개별 자유여행이 금지되어 있습니다. 30일 무비자 대상 국적이라도 반드시 출발 15~20일 전까지 티베트 현지 지정 여행사를 통해 티베트 입경허가서(입장함)를 발급받아야 합니다."
    ),
    t4(
      "Main Xinjiang tourist cities like Urumqi, Kashgar city and Ili/Nalati are open to foreigners, but border zones like Tashkurgan and Baihaba require extra border permits.",
      "新疆乌鲁木齐、喀什市区、伊犁那拉提等常规景区对外国人开放，但塔什库尔干、白哈巴村等边境区需另办边境通行证。",
      "新疆のウルムチ、カシュガル市街、イリ・ナラティなど主要観光エリアは外国人に開放されていますが、タシュクルガンや白哈巴村などの辺境管理区は別途「辺境通行証」が必要です。",
      "신장의 우루무치, 카스 시내, 이리·나라티 등 주요 관광지는 외국인에게 개방되어 있으나, 타스쿠얼간과 바이하바 마을 같은 국경 지역은 별도의 변경통행증이 필요합니다."
    ),
  ],
  sections: [
    {
      id: "overview-table",
      heading: t4(
        "Regional visa-free schemes at a glance",
        "区域性特殊免签政策一览",
        "地域限定の特別ビザ免除制度・一覧",
        "지역별 특별 무비자 제도 한눈에 보기"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Beyond the 30-day unilateral/mutual visa-free lists and 240-hour transit visa-free policy, China offers three targeted regional schemes for beach travelers, cruise passengers and Hong Kong/Macau side-trippers.",
            "除了 30 天单方面/双边互免签证和 240 小时过境免签之外，中国还面向海岛度假游客、邮轮旅客以及港澳延伸客提供三项专门的区域免签福利。",
            "全国対象の30日間ビザ免除（一方的・相互免除）や240時間トランジットビザ免除のほか、中国ではリゾート客、クルーズ乗客、香港・マカオからの立ち寄り旅行者向けに3つの地域限定ビザ免除制度が設けられています。",
            "전국 대상 30일 일방·상호 무비자와 240시간 경유 무비자 외에도, 중국은 휴양지 여행객, 크루즈 승객, 홍콩·마카오 연계 여행객을 위한 3가지 지역별 무비자 제도를 운영합니다."
          ),
        },
        {
          type: "table",
          head: [
            t4("Scheme", "政策名称", "制度名", "제도명"),
            t4("Stay limit", "停留期限", "滞在上限", "체류 한도"),
            t4("Who qualifies", "适用对象", "対象者", "적용 대상"),
            t4("Allowed area", "允许活动范围", "滞在可能エリア", "체류 가능 지역"),
          ],
          rows: [
            [
              t4("Hainan Visa-Free", "海南入境免签", "海南島ビザ免除", "하이난 입국 무비자"),
              t4("30 days", "30 天", "30日間", "30일"),
              t4(
                "Ordinary passport holders from 81 countries (108 total with nationwide visa-free)",
                "81 国普通护照持有人（叠加全国免签共 108 国）",
                "対象81か国の一般旅券所持者（全国枠込み計108か国）",
                "81개국 일반 여권 소지자 (전국 무비자 포함 총 108개국)"
              ),
              t4(
                "Hainan Province only (plus 24h transit via Guangzhou Baiyun Airport from Feb 1, 2027)",
                "仅限海南省全域（2027 年 2 月 1 日起可经广州白云机场 24 小时中转）",
                "海南省全域のみ（2027年2月1日より広州白雲空港24時間経由可）",
                "하이난성 전역만 가능 (2027년 2월 1일부터 광저우 바이윈 공항 24시간 경유 허용)"
              ),
            ],
            [
              t4(
                "Cruise Ship Tour Group",
                "外国旅游团乘坐邮轮入境免签",
                "クルーズ船・外国人団体ビザ免除",
                "크루즈선 외국인 단체 무비자"
              ),
              t4("15 days", "15 天", "15日間", "15일"),
              t4(
                "2+ foreign tourists organized by a Chinese travel agency",
                "境内旅行社组织接待的 2 人及以上外国旅游团",
                "中国国内の旅行会社が受入れる2名以上の外国人ツアー",
                "중국 현지 여행사가 주관·접수하는 2인 이상 외국인 단체"
              ),
              t4(
                "Coastal provinces & municipalities + Beijing",
                "沿海省（区、市）及北京市",
                "沿海の各省・自治区・直轄市および北京市",
                "연해 성·자치구·직할시 및 베이징시"
              ),
            ],
            [
              t4(
                "HK/Macau Tour Group to Guangdong / Guilin",
                "港澳外国旅游团入境广东/桂林免签",
                "香港・マカオ発 広東／桂林団体ビザ免除",
                "홍콩·마카오발 광둥/구이린 단체 무비자"
              ),
              t4("144 hours (6 days)", "144 小时（6 天）", "144時間（6日間）", "144시간 (6일)"),
              t4(
                "2+ citizens of countries with diplomatic ties to China via a licensed HK/Macau agency",
                "与中国建交国家公民，在港澳参加合法注册旅行社组团（2 人起）",
                "中国と国交のある国の国民で、香港・マカオの正規旅行会社のツアー（2名〜）に参加",
                "중국 수교국 국민으로 홍콩·마카오 등록 정식 여행사 단체(2인 이상) 참가자"
              ),
              t4(
                "9 Guangdong Greater Bay Area cities + Shantou, or Guilin",
                "大湾区内地 9 市及汕头市，或桂林市",
                "広東・大湾区の本土9都市＋汕頭市、または桂林市",
                "광둥 대만구 내륙 9개 도시 및 산터우시, 또는 구이린시"
              ),
            ],
          ],
        },
      ],
    },
    {
      id: "hainan-30-day",
      heading: t4(
        "Hainan 30-day visa-free (81 countries — expanded Dec 18, 2026)",
        "海南 30 天入境免签（81 国 · 2026 年 12 月 18 日新增 20 国）",
        "海南島30日間ビザ免除（81か国・2026年12月18日に20カ国追加）",
        "하이난 30일 입국 무비자 (81개국 · 2026년 12월 18일 20개국 추가)"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Effective December 18, 2026, China's National Immigration Administration added 20 new countries to Hainan's dedicated 30-day visa-free list—bringing it to 81 countries (108 countries total when combined with China's nationwide visa-free policies). Ordinary passport holders can enter via Haikou Meilan (HAK) or Sanya Phoenix (SYX) and stay in Hainan Province for up to 30 days for tourism, business, visits, family visits, exhibitions, medical care, or sports (no tour group required). Starting February 1, 2027, eligible travelers may also connect via Guangzhou Baiyun International Airport (CAN) within 24 hours!",
            "自 2026 年 12 月 18 日起，国家移民管理局新增 20 国免签入境海南，海南专项 30 天免签国家增至 81 国（叠加全国性免签政策共 108 国可免签入境海南）。上述国家普通护照持有人可直飞或经港澳/海外转机抵海口美兰（HAK）或三亚凤凰（SYX）机场，免签在海南省内停留最长 30 天（涵盖旅游、商贸、访问、探亲、医疗、会展、体育竞技，个人即可免签，无需跟团）。2027 年 2 月 1 日起，还将允许适用海南免签的外国人经广州白云国际机场（CAN）24 小时内中转入出境！",
            "2026年12月18日より中国国家移民管理局（NIA）が海南30日ビザ免除に20カ国を追加し、海南専用は81カ国（全国枠込み計108カ国）に拡大しました。海口美蘭（HAK）や三亜鳳凰（SYX）空港から入国し、観光・商用・親族訪問・医療・展示会・スポーツ目的で最大30日間個人でもビザなし滞在可能。2027年2月1日からは広州白雲国際空港（CAN）での24時間以内乗継入出国にも対応します。",
            "2026년 12월 18일부터 중국 국가이민관리국(NIA)이 하이난 30일 무비자에 20개국을 추가해 전용 81개국(전국 무비자 포함 총 108개국)으로 확대되었습니다. 하이커우 메이란(HAK) 또는 싼야 펑황(SYX) 공항으로 입국해 관광·상용·친지 방문·의료·전시·스포츠 목적 최대 30일간 개인 무비자 체류가 가능하며, 2027년 2월 1일부터는 광저우 바이윈 공항(CAN) 24시간 경유 입출국도 허용됩니다."
          ),
        },
        {
          type: "callout",
          tone: "tip",
          title: t4(
            "Dec 18, 2026 & Feb 1, 2027 Hainan Upgrades (6 NIA Measures)",
            "2026-12-18 与 2027-02-01 海南免签 6 项升级要点",
            "2026年12月18日・2027年2月1日 海南6大アップデート",
            "2026-12-18 및 2027-02-01 하이난 6대 업그레이드 핵심"
          ),
          text: t4(
            "(1) +20 new countries from Dec 18, 2026: Moldova, Laos, Timor-Leste, Nepal, Jordan, Vanuatu, Papua New Guinea, Cook Islands, Micronesia, Niue, Nauru, Kiribati, Trinidad and Tobago, Nicaragua, Bolivia, Guyana, Jamaica, Tunisia, Tanzania, Zambia. (2) Biometric e-passport holders can use fast e-channels when exiting Hainan. (3) Boao Lecheng & designated medical tourists can extend stays up to 180 days (+ up to 2 caregivers). (4) From Feb 1, 2027: 24-hour transit entry/exit via Guangzhou Baiyun Airport (CAN) + digital Entry-Exit Document Service Code pilot.",
            "① 2026 年 12 月 18 日起新增 20 国：摩尔多瓦、老挝、东帝汶、尼泊尔、约旦、瓦努阿图、巴布亚新几内亚、库克群岛、密克罗尼西亚、纽埃、瑙鲁、基里巴斯、特立尼达和多巴哥、尼加拉瓜、玻利维亚、圭亚那、牙买加、突尼斯、坦桑尼亚、赞比亚；② 电子护照已采生物信息者可走海南快捷通道出境；③ 博鳌乐城及指定医院就医体检可办最长 180 天停留（含最多 2 名陪护）；④ 2027 年 2 月 1 日起允许经广州白云机场（CAN）24 小时中转入出境并试点证件服务码。",
            "① 2026年12月18日より20カ国追加（モルドバ・ラオス・東ティモール・ネパール・ヨルダン等）；② 生体情報登録済みIC旅券は海南出国時に自動化ゲート利用可；③ 博鰲楽城等での医療滞在は最大180日延長可（付き添い2名まで）；④ 2027年2月1日より広州白雲空港（CAN）24時間乗継＆電子サービスコード開始。",
            "① 2026년 12월 18일 20개국 추가(몰도바·라오스·동티모르·네팔·요르단 등), ② 생체정보 등록 전자여권은 하이난 출국 시 자동심사대 이용 가능, ③ 보아오 러청 등 의료 방문객 최대 180일 연장(보호자 2인 동반), ④ 2027년 2월 1일부터 광저우 바이윈 공항(CAN) 24시간 경유 및 서비스 코드 시범 시행."
          ),
        },
        {
          type: "table",
          head: [
            t4("Region", "地区", "地域", "지역"),
            t4(
              "All 81 Eligible Countries for Hainan 30-Day Visa-Free",
              "海南 30 天免签全部 81 国完整名单",
              "海南島30日間ビザ免除 対象81か国一覧",
              "하이난 30일 무비자 대상 81개국 전체 목록"
            ),
          ],
          rows: [
            [
              t4("Europe (41)", "欧洲（41 国）", "ヨーロッパ（41か国）", "유럽 (41개국)"),
              t4(
                "Albania, Austria, Belarus, Belgium, Bosnia and Herzegovina, Bulgaria, Croatia, Cyprus, Czech Republic, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Iceland, Ireland, Italy, Latvia, Lithuania, Luxembourg, Malta, Moldova (new), Monaco, Montenegro, Netherlands, North Macedonia, Norway, Poland, Portugal, Romania, Russia, Serbia, Slovakia, Slovenia, Spain, Sweden, Switzerland, Ukraine, United Kingdom",
                "阿尔巴尼亚、奥地利、白俄罗斯、比利时、波黑、保加利亚、克罗地亚、塞浦路斯、捷克、丹麦、爱沙尼亚、芬兰、法国、德国、希腊、匈牙利、冰岛、爱尔兰、意大利、拉脱维亚、立陶宛、卢森堡、马耳他、摩尔多瓦（新增）、摩纳哥、黑山、荷兰、北马其顿、挪威、波兰、葡萄牙、罗马尼亚、俄罗斯、塞尔维亚、斯洛伐克、斯洛文尼亚、西班牙、瑞典、瑞士、乌克兰、英国",
                "アルバニア、オーストリア、ベラルーシ、ベルギー、ボスニア・ヘルツェゴビナ、ブルガリア、クロアチア、キプロス、チェコ、デンマーク、エストニア、フィンランド、フランス、ドイツ、ギリシャ、ハンガリー、アイスランド、アイルランド、イタリア、ラトビア、リトアニア、ルクセンブルク、マルタ、モルドバ（新規）、モナコ、モンテネグロ、オランダ、北マケドニア、ノルウェー、ポーランド、ポルトガル、ルーマニア、ロシア、セルビア、スロバキア、スロベニア、スペイン、スウェーデン、スイス、ウクライナ、英国",
                "알바니아, 오스트리아, 벨라루스, 벨기에, 보스니아 헤르체고비나, 불가리아, 크로아티아, 키프로스, 체코, 덴마크, 에스토니아, 핀란드, 프랑스, 독일, 그리스, 헝가리, 아이슬란드, 아일랜드, 이탈리아, 라트비아, 리투아니아, 룩셈부르크, 몰타, 몰도바(신규), 모나코, 몬테네그로, 네덜란드, 북마케도니아, 노르웨이, 폴란드, 포르투갈, 루마니아, 러시아, 세르비아, 슬로바키아, 슬로베니아, 스페인, 스웨덴, 스위스, 우크라이나, 영국"
              ),
            ],
            [
              t4("Asia (17)", "亚洲（17 国）", "アジア（17か国）", "아시아 (17개국)"),
              t4(
                "Brunei, Indonesia, Japan, Jordan (new), Kazakhstan, Kyrgyzstan, Laos (new), Malaysia, Nepal (new), Philippines, Qatar, Singapore, South Korea, Thailand, Timor-Leste (new), United Arab Emirates, Vietnam",
                "文莱、印度尼西亚、日本、约旦（新增）、哈萨克斯坦、吉尔吉斯斯坦、老挝（新增）、马来西亚、尼泊尔（新增）、菲律宾、卡塔尔、新加坡、韩国、泰国、东帝汶（新增）、阿联酋、越南",
                "ブルネイ、インドネシア、日本、ヨルダン（新規）、カザフスタン、キルギス、ラオス（新規）、マレーシア、ネパール（新規）、フィリピン、カタール、シンガポール、韓国、タイ、東ティモール（新規）、アラブ首長国連邦、ベトナム",
                "브루나이, 인도네시아, 일본, 요르단(신규), 카자흐스탄, 키르기스스탄, 라오스(신규), 말레이시아, 네팔(신규), 필리핀, 카타르, 싱가포르, 한국, 태국, 동티모르(신규), 아랍에미리트, 베트남"
              ),
            ],
            [
              t4("Americas (11)", "美洲（11 国）", "米州（11か国）", "아메리카 (11개국)"),
              t4(
                "Argentina, Bolivia (new), Brazil, Canada, Chile, Guyana (new), Jamaica (new), Mexico, Nicaragua (new), Trinidad and Tobago (new), United States",
                "阿根廷、玻利维亚（新增）、巴西、加拿大、智利、圭亚那（新增）、牙买加（新增）、墨西哥、尼加拉瓜（新增）、特立尼达和多巴哥（新增）、美国",
                "アルゼンチン、ボリビア（新規）、ブラジル、カナダ、チリ、ガイアナ（新規）、ジャマイカ（新規）、メキシコ、ニカラグア（新規）、トリニダード・トバゴ（新規）、米国",
                "아르헨티나, 볼리비아(신규), 브라질, 캐나다, 칠레, 가이아나(신규), 자메이카(신규), 멕시코, 니카라과(신규), 트리니다드 토바고(신규), 미국"
              ),
            ],
            [
              t4("Oceania (9)", "大洋洲（9 国）", "オセアニア（9か国）", "오세아니아 (9개국)"),
              t4(
                "Australia, Cook Islands (new), Kiribati (new), Micronesia (new), Nauru (new), New Zealand, Niue (new), Papua New Guinea (new), Vanuatu (new)",
                "澳大利亚、库克群岛（新增）、基里巴斯（新增）、密克罗尼西亚（新增）、瑙鲁（新增）、新西兰、纽埃（新增）、巴布亚新几内亚（新增）、瓦努阿图（新增）",
                "オーストラリア、クック諸島（新規）、キリバス（新規）、ミクロネシア（新規）、ナウル（新規）、ニュージーランド、ニウエ（新規）、パプアニューギニア（新規）、バヌアツ（新規）",
                "호주, 쿡 제도(신규), 키리바시(신규), 미크로네시아(신규), 나우루(신규), 뉴질랜드, 니우에(신규), 파푸아뉴기니(신규), 바누아투(신규)"
              ),
            ],
            [
              t4("Africa (3)", "非洲（3 国）", "アフリカ（3か国）", "아프리카 (3개국)"),
              t4(
                "Tanzania (new), Tunisia (new), Zambia (new)",
                "坦桑尼亚（新增）、突尼斯（新增）、赞比亚（新增）",
                "タンザニア（新規）、チュニジア（新規）、ザンビア（新規）",
                "탄자니아(신규), 튀니지(신규), 잠비아(신규)"
              ),
            ],
          ],
        },
        {
          type: "callout",
          tone: "warn",
          title: t4(
            "Cannot leave Hainan for other mainland provinces",
            "不可离开海南前往大陆其他省份",
            "海南島から中国本土の他省へは移動できません",
            "하이난을 벗어나 중국 본토 다른 지역으로 이동 불가"
          ),
          text: t4(
            "If you enter under the Hainan 30-day scheme (rather than the nationwide 30-day visa-free list or a regular Chinese visa), you cannot board a domestic flight or ferry to Shanghai, Beijing or other mainland provinces.",
            "如果你是以海南 30 天免签身份入境（而非享受全国 30 天免签或持常规中国签证），则不能乘坐国内航班或轮渡前往上海、北京等中国大陆其他省份。",
            "全国対象の30日間ビザ免除や通常の中国ビザではなく「海南30日間ビザ免除」で入国した場合、国内線やフェリーで上海・北京など中国本土の他省へ移動することはできません。",
            "전국 30일 무비자나 일반 중국 비자가 아닌 '하이난 30일 무비자' 자격으로 입국한 경우, 국내선 항공편이나 페리를 타고 상하이·베이징 등 중국 본토의 다른 성으로 이동할 수 없습니다."
          ),
        },
      ],
    },
    {
      id: "cruise-and-hk-macau",
      heading: t4(
        "Cruise 15-day & HK/Macau 144-hour tour groups",
        "邮轮 15 天免签与港澳 144 小时免签团",
        "クルーズ15日間・香港/マカオ144時間ビザ免除ツアー",
        "크루즈 15일 & 홍콩·마카오 144시간 무비자 단체"
      ),
      blocks: [
        {
          type: "list",
          items: [
            t4(
              "Cruise ship 15-day visa-free: Foreign tour groups of 2 or more organized and received by a licensed Chinese travel agency can enter visa-free for up to 15 days through 13 designated cruise ports — including Shanghai, Tianjin, Qingdao, Dalian, Xiamen, Shenzhen, Sanya and Guangzhou. Groups must enter and exit with the same cruise ship and may visit coastal provinces and even travel inland to Beijing.",
              "邮轮 15 天免签：由境内合法旅行社组织接待的 2 人及以上外国旅游团，可乘邮轮经上海、天津、青岛、大连、厦门、深圳、三亚、广州等 13 个指定邮轮口岸整团免签入境，停留不超过 15 天。全团须随同一邮轮出入境，可游览沿海省市并远至北京市。",
              "クルーズ船15日間ビザ免除：中国国内の正規旅行会社が受入れる2名以上の外国人団体ツアーは、上海・天津・青島・大連・厦門・深圳・三亜・広州など13の指定クルーズ港から最大15日間ビザなしで入国できます。同一クルーズ船での出入国が条件で、沿海各省市および北京市まで観光可能です。",
              "크루즈선 15일 무비자: 중국 현지 정식 여행사가 주관·접수하는 2인 이상 외국인 단체는 상하이·톈진·칭다오·다롄·샤먼·선전·싼야·광저우 등 13개 지정 크루즈 항구로 최대 15일간 무비자 입국이 가능합니다. 반드시 같은 크루즈선으로 출입국해야 하며, 연해 성·시와 베이징까지 관광할 수 있습니다."
            ),
            t4(
              "Hong Kong & Macau 144-hour visa-free tour groups: Citizens of countries with diplomatic relations with China who join a legally registered Hong Kong or Macau travel agency group (minimum 2 people) can enter visa-free for 144 hours (6 days) to visit the 9 mainland cities of the Greater Bay Area plus Shantou in Guangdong, or fly into Guilin.",
              "港澳外国旅游团 144 小时免签：与中国建交国家的公民在香港或澳门参加合法注册旅行社组团（2 人起），可免签停留 144 小时（6 天），前往广东大湾区内地 9 市及汕头市，或飞往桂林游览。",
              "香港・マカオ発144時間ビザ免除ツアー：中国と国交のある国の国民が香港またはマカオの正規登録旅行会社のツアー（2名以上）に参加する場合、144時間（6日間）ビザなしで広東・大湾区の本土9都市と汕頭市、または空路で桂林市を観光できます。",
              "홍콩·마카오 외국인 단체 144시간 무비자: 중국 수교국 국민이 홍콩 또는 마카오의 합법 등록 여행사 단체(2인 이상)에 참가하면 144시간(6일) 동안 무비자로 광둥 대만구 내륙 9개 도시 및 산터우시, 또는 항공편으로 구이린시를 여행할 수 있습니다."
            ),
          ],
        },
        { type: "ad" },
      ],
    },
    {
      id: "tibet-permit",
      heading: t4(
        "Tibet Travel Permit: mandatory for all foreigners",
        "西藏入藏函：所有外籍人士强制办理",
        "チベット入域許可証（入蔵函）：すべての外国人に取得義務",
        "티베트 입경허가서(입장함): 모든 외국인 필수 발급"
      ),
      blocks: [
        {
          type: "callout",
          tone: "danger",
          title: t4(
            "No independent travel to Tibet — even with 30-day visa-free",
            "严禁外籍人士自行入藏——30 天免签也不行",
            "外国人のチベット個人旅行は厳禁（30日間ビザ免除でも不可）",
            "외국인 티베트 자유여행 전면 금지 (30일 무비자도 불가)"
          ),
          text: t4(
            "Even if you hold a French, German or Singaporean passport with 30-day visa-free entry, you CANNOT simply buy a plane or train ticket to Lhasa and go on your own. Travelers on 240-hour transit visa-free cannot visit Tibet at all.",
            "哪怕你是拥有 30 天免签资格的法国、德国或新加坡公民，也绝对不能自己买张机票或火车票就去拉萨！持 240 小时过境免签的旅客更完全无法前往西藏。",
            "30日間ビザ免除の対象となるフランス・ドイツ・シンガポール（日本・韓国も同様）のパスポートをお持ちでも、自分で航空券や鉄道チケットを買ってラサへ個人旅行することはできません。240時間トランジットビザ免除ではチベット訪問自体が不可です。",
            "30일 무비자 혜택을 받는 프랑스·독일·싱가포르(한국·일본 포함) 여권 소지자라도 직접 항공권이나 기차표를 사서 혼자 라싸로 갈 수 없습니다. 240시간 경유 무비자 여행객은 티베트 방문 자체가 불가능합니다."
          ),
        },
        {
          type: "steps",
          items: [
            t4(
              "Book 15–20 days in advance through a licensed Tibet-based travel agency. Individual travelers cannot apply directly to the Tibet Tourism Bureau.",
              "提前 15–20 天委托有资质的西藏本地旅行社申办《外国人入藏旅游批准函（Tibet Travel Permit）》，外籍个人无法自行向旅游局申请。",
              "出発の15〜20日前までにチベット現地の正規旅行会社へツアーと「外国人入蔵旅游批准函（Tibet Travel Permit）」の申請を依頼します。外国人が個人でチベット観光局へ直接申請することはできません。",
              "출발 15~20일 전까지 티베트 현지 지정 여행사를 통해 외국인 티베트 입경허가서(Tibet Travel Permit)를 신청하세요. 개인이 직접 티베트 관광국에 신청할 수 없습니다."
            ),
            t4(
              "Provide your passport scan (and Chinese visa if you are not from a 30-day visa-free country) plus your fixed day-by-day itinerary.",
              "向旅行社提交护照扫描件（非 30 天免签国还需提交中国签证）及确定的逐日行程单。",
              "パスポートのスキャンデータ（30日間ビザ免除対象外の国籍は中国ビザも必要）と、確定した日別スケジュールを旅行会社へ提出します。",
              "여행사에 여권 스캔본(30일 무비자 비대상 국적은 중국 비자 포함)과 확정된 일자별 세부 일정을 제출합니다."
            ),
            t4(
              "Receive the original paper Tibet Travel Permit before boarding. Airlines and railway staff strictly check the physical paper permit before letting you board a flight or train into Tibet.",
              "出发前拿到纸质入藏函原件。登机和上火车进藏时，航空公司和铁路工作人员会严格查验该纸质原件。",
              "出発前に紙の入域許可証「原本」を受け取ります。チベット行きの航空機・列車に乗る際、航空会社や鉄道係員が原本を厳格に確認します。",
              "출발 전 종이 입경허가서 원본을 반드시 수령해야 합니다. 티베트행 항공편·기차 탑승 시 항공사 및 철도 직원이 종이 원본을 철저히 확인합니다."
            ),
            t4(
              "Travel with an assigned licensed guide along your approved route for the entire stay in Tibet.",
              "在藏期间必须全程由正规导游陪同，并按批准的既定路线游览。",
              "チベット滞在中は、正規ガイドの同行のもと承認されたルートに沿って行動する必要があります。",
              "티베트 체류 기간 동안 반드시 배정된 정식 가이드와 동행하며 승인된 일정·노선에 따라 이동해야 합니다."
            ),
          ],
        },
      ],
    },
    {
      id: "xinjiang-rules",
      heading: t4(
        "Xinjiang: open cities vs. border areas",
        "新疆：开放城市与边境管理区区别",
        "新疆ウイグル自治区：開放都市と辺境管理区の違い",
        "신장: 개방 도시 vs 국경 관리 구역 규정"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Unlike Tibet, Xinjiang does NOT require a special region-wide permit for standard tourist cities. However, rules differ depending on your entry type and exact destination:",
            "与西藏不同，前往新疆常规旅游城市并不需要全区统一的入藏类批准函，但具体规定取决于你的入境方式和目的地：",
            "チベットとは異なり、新疆の主要観光都市を訪れる際に全域共通の特別許可証は不要です。ただし、入国区分や訪問先によって以下のルールが異なります。",
            "티베트와 달리 신장의 일반 관광 도시는 전역 공통 입경허가서가 필요하지 않습니다. 다만 입국 자격과 방문 지역에 따라 규정이 달라집니다."
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "Open tourist areas: Urumqi, Kashgar city, and the Ili / Nalati region are open to foreign visitors holding a standard Chinese visa or 30-day visa-free entry.",
              "常规开放区域：乌鲁木齐、喀什市区、伊犁那拉提等主流景区对持常规签证或 30 天免签入境的外国人开放。",
              "一般開放エリア：ウルムチ、カシュガル市街、イリ・ナラティなどの定番観光地は、通常の中国ビザまたは30日間ビザ免除で入国した外国人にも開放されています。",
              "일반 개방 지역: 우루무치, 카스 시내, 이리·나라티 등 주요 관광지는 일반 중국 비자 또는 30일 무비자 입국 외국인에게 개방되어 있습니다."
            ),
            t4(
              "Not included in 240-hour transit: Xinjiang is NOT among the 24 provinces covered by the 240-hour visa-free transit policy. US or other transit-only travelers need a regular L tourist visa to visit Xinjiang.",
              "不支持 240 小时过境免签：新疆不在 240 小时过境免签的 24 个省区市名单内。美国等仅走过境免签的游客需提前办理 L 字旅游签证才能前往新疆。",
              "240時間トランジット免除は対象外：新疆は240時間トランジットビザ免除の対象24省区市に含まれていません。米国籍などトランジット免除のみ利用する旅行者は、通常のL観光ビザが必要です。",
              "240시간 경유 무비자 제외: 신장은 240시간 경유 무비자 적용 24개 성·시에 포함되지 않습니다. 미국 등 경유 무비자만 이용하는 여행객은 일반 L 관광비자를 발급받아야 합니다."
            ),
            t4(
              "Border management zones: Visiting border areas such as Tashkurgan (on the Pamir Plateau toward Khunjerab Pass) or Baihaba Village requires obtaining a Border Pass in advance and confirming current seasonal foreign-visitor reception policies.",
              "边境管理区限制：前往塔什库尔干（帕米尔高原红其拉甫方向）、白哈巴村等边境管理区，须提前办理边境通行证，并确认当季的外宾接待政策。",
              "辺境管理区の制限：タシュクルガン（パミール高原・クンジュラブ峠方面）や白哈巴村などの辺境管理区へ行く場合は、事前に辺境通行証を取得し、その時期の外国人受入れ状況を確認する必要があります。",
              "국경 관리 구역 제한: 타스쿠얼간(파미르 고원 쿤제랍 고개 방면)이나 바이하바 마을 등 국경 지역 방문 시 사전에 변경통행증을 발급받고 해당 시즌 외국인 출입 가능 여부를 확인해야 합니다."
            ),
          ],
        },
        { type: "tool", tool: "visa-checker" },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "Can I fly from Sanya (Hainan) to Shanghai on the Hainan 30-day visa-free scheme?",
        "用海南 30 天免签入境后，能从三亚飞上海吗？",
        "海南30日間ビザ免除で入国した後、三亜から上海へ飛べますか？",
        "하이난 30일 무비자로 입국한 뒤 싼야에서 상하이로 갈 수 있나요?"
      ),
      a: t4(
        "No. The Hainan 81-country visa-free policy restricts you to Hainan Province only (plus 24-hour airport transit via Guangzhou Baiyun Airport starting Feb 1, 2027). To visit Shanghai as well, you must enter under the nationwide 30-day visa-free policy (if eligible), a regular Chinese visa, or a qualifying 240-hour transit itinerary.",
        "不能。海南 81 国专项免签政策仅限在海南省内停留（2027 年 2 月 1 日起仅新增经广州白云机场 24 小时中转）。如果你想顺道去上海，必须符合全国 30 天免签资格、持常规中国签证，或按合规的 240 小时过境免签路线入境。",
        "いいえ。海南81か国ビザ免除は海南省内のみの滞在に限定されます（2027年2月1日より広州白雲空港24時間乗継のみ追加許可）。上海も訪れたい場合は、全国対象の30日間ビザ免除（対象国籍の場合）、通常の中国ビザ、または条件を満たす240時間トランジット免除で入国する必要があります。",
        "아니요. 하이난 81개국 무비자 제도는 하이난성 내 체류만 허용합니다(2027년 2월 1일부터 광저우 바이윈 공항 24시간 경유만 추가 허용). 상하이도 함께 방문하려면 전국 30일 무비자(대상 국적), 일반 중국 비자, 또는 조건에 맞는 240시간 경유 무비자 일정으로 입국해야 합니다."
      ),
    },
    {
      q: t4(
        "Can I visit Tibet on a 30-day visa-free passport without a tour?",
        "持 30 天免签护照能自由行去西藏吗？",
        "30日間ビザ免除のパスポートがあれば、ツアーなしでチベットへ行けますか？",
        "30일 무비자 대상 여권으로 투어 없이 티베트 자유여행을 갈 수 있나요?"
      ),
      a: t4(
        "No. Every foreign passport holder — including 30-day visa-free nationals — must book a guided itinerary through a licensed Tibetan travel agency and obtain the paper Tibet Travel Permit 15–20 days before departure.",
        "不可以。所有外籍护照持有人（包括 30 天免签国公民）都必须提前 15–20 天通过有资质的西藏本地旅行社办理纸质入藏函，并在藏期间由导游陪同按既定路线游览。",
        "いいえ。30日間ビザ免除の対象国籍を含め、すべての外国籍パスポート所持者は出発15〜20日前までにチベットの正規現地旅行会社でガイド付き日程を予約し、紙のチベット入域許可証を取得する必要があります。",
        "아니요. 30일 무비자 대상 국적을 포함한 모든 외국 여권 소지자는 출발 15~20일 전까지 티베트 현지 지정 여행사를 통해 가이드 동반 일정을 예약하고 종이 입경허가서를 발급받아야 합니다."
      ),
    },
    {
      q: t4(
        "Does the 15-day cruise visa-free scheme allow a day trip to Beijing?",
        "邮轮 15 天免签可以去北京游览吗？",
        "クルーズ15日間ビザ免除で北京へ観光に行くことはできますか？",
        "크루즈 15일 무비자로 베이징 당일치기나 관광이 가능한가요?"
      ),
      a: t4(
        "Yes. Foreign tour groups of 2+ organized by a Chinese travel agency entering via the 13 cruise ports (such as Tianjin International Cruise Home Port) can visit coastal provinces and Beijing during their 15-day stay.",
        "可以。由境内旅行社组织接待的 2 人及以上外国邮轮旅游团，经天津国际邮轮母港等 13 个邮轮口岸免签入境后，在 15 天停留期内可游览沿海省市并远至北京市。",
        "はい。中国の旅行会社が受入れる2名以上の外国人クルーズツアーであれば、天津国際クルーズ母港など13のクルーズ港から入国し、15日間の滞在期間中に沿海各省市および北京市を観光できます。",
        "네. 중국 현지 여행사가 주관하는 2인 이상 외국인 크루즈 단체는 톈진 국제 크루즈 모항 등 13개 크루즈 항구로 입국해 15일 체류 기간 동안 연해 성·시와 베이징을 관광할 수 있습니다."
      ),
    },
    {
      q: t4(
        "Do I need a special permit to visit Urumqi or Kashgar in Xinjiang?",
        "去新疆乌鲁木齐或喀什需要办特殊通行证吗？",
        "新疆のウルムチやカシュガルへ行くのに特別な許可証は必要ですか？",
        "신장 우루무치나 카스 여행 시 별도 통행증이 필요한가요?"
      ),
      a: t4(
        "No special permit is required for Urumqi, Kashgar city, or Ili/Nalati if you hold a regular Chinese visa or 30-day visa-free entry. You only need a border pass if you continue into restricted border zones such as Tashkurgan or Baihaba Village.",
        "如果你持常规中国签证或符合 30 天免签，去乌鲁木齐、喀什市区和伊犁那拉提不需要特殊通行证。只有继续深入塔什库尔干或白哈巴村等边境管理区时，才需办理边境通行证并确认当季接待政策。",
        "通常の中国ビザまたは30日間ビザ免除で入国している場合、ウルムチ・カシュガル市街・イリ/ナラティの観光に特別な許可証は不要です。タシュクルガンや白哈巴村などの辺境管理区へ足を延ばす場合のみ、辺境通行証の取得と最新ポリシーの確認が必要です。",
        "일반 중국 비자나 30일 무비자로 입국한 경우 우루무치, 카스 시내, 이리·나라티 방문에는 별도 통행증이 필요 없습니다. 타스쿠얼간이나 바이하바 마을 같은 국경 관리 구역으로 더 들어갈 때만 변경통행증 발급과 최신 출입 정책 확인이 필요합니다."
      ),
    },
  ],
  related: ["visa-free-countries", "240-hour-transit", "online-arrival-card", "arrival-immigration"],
};

export default guide;
