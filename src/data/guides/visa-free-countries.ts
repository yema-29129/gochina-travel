import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "visa-free-countries",
  category: "visa",
  icon: "visa",
  title: t4(
    "China Visa-Free Countries (2026): Complete 50-Country List & Hidden Rules",
    "中国免签国家（2026）：50 国完整名单、旧护照 10 年签与隐藏避坑规则",
    "中国ビザ免除対象国一覧（2026年最新）：日本人30日免除条件・注意点・空港提示カード",
    "중국 무비자 입국 가능 국가 (2026): 한국인 30일 무비자 조건, 주의사항, 체크인 카드"
  ),
  seoTitle: t4(
    "China Visa Free (2026–2028): 50 Countries (30 Days), 29 Mutual & China Transit Visa",
    "中国对哪些国家免签 30 天？（2026 最新 50 国完整名单 + 29 国互免 + 240 小时过境免签）",
    "中国ビザ免除 30日間（2026年最新）：日本・韓国含む50カ国一覧とビザラン・警察登録の注意点",
    "중국 무비자 30일 국가 목록 (2026): 한국 포함 50개국 조건·비자런 주의·체크인 카드"
  ),
  summary: t4(
    "Complete China visa free list (2026–2028): 50 countries with 30-day entry (UK, Canada, Japan, Korea), 29 mutual, 57 transit-eligible & visa-run rules.",
    "2026 最新入境中国免签国家完整名单：50 国 30 天单方面免签（含英/加/日/韩/澳/欧）、29 国互免、57 国 240 小时过境免签，附停留天数算法、旧护照 10 年签与 24 小时住宿登记避坑。",
    "2026年にビザなしで中国入国できる全対象国（日本・韓国・英・加など50カ国30日免除、相互免除29カ国、240時間トランジット57カ国）と、ビザラン注意点・24時間宿泊登録・空港提示カードを解説。",
    "2026년 중국 무비자 입국 전체 정리: 한국, 일본, 영국 등 50개국 30일 무비자, 29개국 상호면제, 57개국 240시간 경유 및 구여권 10년 비자, 24시간 숙박 등록 주의사항."
  ),
  updated: "2026-12-26",
  readMin: 10,
  keyPoints: [
    t4(
      "50 countries get 30-day unilateral visa-free entry, including Japan, South Korea, Australia, EU/Schengen, plus the UK and Canada (since 17 February 2026); on 1 December 2026 MFA officially extended all 49 trial countries through 31 December 2028 (24:00).",
      "50 国享受 30 天单方面免签，包括日本、韩国、澳大利亚、欧洲多国及英国、加拿大（自 2026 年 2 月 17 日起纳入）；中国外交部已于 2026 年 12 月 1 日正式公告将法国等 49 国单方面免签延期至 2028 年 12 月 31 日 24 时。",
      "日本・韓国・豪州・欧州・英加を含む50カ国が30日間の片務ビザ免除対象（2026年12月1日の外交部通知により49カ国が2028年12月31日24時まで延長確定）。",
      "한국·일본·호주·유럽·영국·캐나다 등 50개국 국민은 30일 단방향 무비자 입국 가능 (2026년 12월 1일 외교부 공식 공지로 49개국 2028년 12월 31일 24시까지 연장 확정)."
    ),
    t4(
      "29 countries have mutual visa exemption — but many cap you at 90 days in any 180 days.",
      "29 国与中国互免签证——但很多国家规定每 180 天内累计停留不得超过 90 天。",
      "29カ国は相互ビザ免除（シンガポール・タイ等は180日あたり通算90日上限あり）。",
      "29개국은 상호 비자 면제 협정 대상 (싱가포르·태국 등은 180일 중 누적 90일 제한)."
    ),
    t4(
      "57 countries can use 240-hour (10-day) visa-free transit; for 8 of them (incl. the USA and Mexico) it is the main visa-free option.",
      "57 国可使用 240 小时（10 天）过境免签；其中 8 国（含美国、墨西哥）主要依靠这一政策免签入境。",
      "57カ国が240時間（10日間）トランジット免除対象（米国・メキシコ等は主にこの制度を利用）。",
      "57개국은 240시간(10일) 경유 무비자 대상 (미국·멕시코 등은 주로 이 제도를 이용)."
    ),
    t4(
      "Your stay is counted from 00:00 on the day after you arrive, not from the moment you land.",
      "停留时间从入境次日 00:00 起算，而不是从飞机落地那一刻起算。",
      "滞在30日間は入国翌日の00:00からカウント開始（到着当日はカウント外）。",
      "체류 기간은 입국 다음 날 00:00부터 계산됩니다 (도착 당일은 제외)."
    ),
    t4(
      "Valid 10-year China visa inside an expired passport? Still valid if you carry BOTH passports and your personal details match!",
      "旧护照过期了但上面还有有效 10 年中国签证？只要新旧护照个人信息一致，两本一起带着就能直接入境！",
      "期限切れの旧パスポートに有効な10年ビザが残っている場合、氏名が一致していれば新旧2冊持参でそのまま入国可能。",
      "만료된 구여권에 유효한 10년 중국 비자가 남아 있다면, 인적사항이 동일할 경우 신·구 여권 2권을 함께 지참해 입국 가능."
    ),
  ],
  sections: [
    {
      id: "check-your-passport",
      heading: t4(
        "Check your passport in 10 seconds",
        "10 秒查询你的护照",
        "10秒でわかるパスポート別ビザ判定",
        "10초 만에 내 여권 무비자 여부 확인하기"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Before you plan anything, find the tier your passport belongs to. There are four options: 30-day unilateral visa-free entry, mutual visa exemption, 240-hour visa-free transit, or a standard tourist (L) visa.",
            "在做任何计划之前，先找到你的护照属于哪一档。共有四种情况：30 天单方面免签、双边互免签证、240 小时过境免签，或者普通旅游（L 字）签证。",
            "旅程を組む前に、まずは自分のパスポートがどのカテゴリーに当てはまるか確認しましょう。30日間片務ビザ免除、相互ビザ免除、240時間トランジット免除、通常の観光（L）ビザの4パターンに分かれます。",
            "여행 계획을 세우기 전에 먼저 본인 여권이 어디에 해당하는지 확인하세요. 30일 단방향 무비자, 상호 비자 면제, 240시간 경유 무비자, 일반 관광(L) 비자 등 4가지로 나뉩니다."
          ),
        },
        { type: "tool", tool: "visa-checker" },
      ],
    },
    {
      id: "30-day-visa-free",
      heading: t4(
        "Tier 1: 30-day unilateral visa-free entry (50 countries)",
        "第一档：30 天单方面免签（50 国）",
        "区分1：30日間 片務ビザ免除（50カ国・日本含む）",
        "1유형: 30일 단방향 무비자 입국 (50개국·한국 포함)"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "If your passport is on this list, you can simply buy a return ticket and go. Here is the complete list, by continent:",
            "如果你的护照在这个名单上，直接买往返机票就能出发。以下是按大洲排列的完整名单：",
            "こちらのリストに載っている国籍なら、往復航空券を取るだけですぐに出発できます。地域別の全対象国一覧は以下のとおりです。",
            "아래 목록에 포함된 국가의 여권이라면 왕복 항공권만 예매해서 바로 떠나시면 됩니다. 대륙별 전체 대상국 목록입니다."
          ),
        },
        {
          type: "table",
          head: [t4("Region", "地区", "地域", "지역"), t4("Countries", "国家", "対象国", "대상 국가")],
          rows: [
            [
              t4("Europe (35)", "欧洲（35 国）", "ヨーロッパ（35カ国）", "유럽 (35개국)"),
              t4(
                "France, Germany, Italy, Netherlands, Spain, Switzerland, Ireland, Hungary, Austria, Belgium, Luxembourg, Poland, Slovenia, Portugal, Greece, Cyprus, Slovakia, Norway, Finland, Denmark, Iceland, Andorra, Monaco, Liechtenstein, Bulgaria, Romania, Croatia, Montenegro, North Macedonia, Malta, Estonia, Latvia, Russia, Sweden, United Kingdom (from 17 February 2026)",
                "法国、德国、意大利、荷兰、西班牙、瑞士、爱尔兰、匈牙利、奥地利、比利时、卢森堡、波兰、斯洛文尼亚、葡萄牙、希腊、塞浦路斯、斯洛伐克、挪威、芬兰、丹麦、冰岛、安道尔、摩纳哥、列支敦士登、保加利亚、罗马尼亚、克罗地亚、黑山、北马其顿、马耳他、爱沙尼亚、拉脱维亚、俄罗斯、瑞典、英国（自 2026 年 2 月 17 日起）",
                "フランス、ドイツ、イタリア、オランダ、スペイン、スイス、アイルランド、ハンガリー、オーストリア、ベルギー、ルクセンブルク、ポーランド、スロベニア、ポルトガル、ギリシャ、キプロス、スロバキア、ノルウェー、フィンランド、デンマーク、アイスランド、アンドラ、モナコ、リヒテンシュタイン、ブルガリア、ルーマニア、クロアチア、モンテネグロ、北マケドニア、マルタ、エストニア、ラトビア、ロシア、スウェーデン、英国（2026年2月17日より対象）",
                "프랑스, 독일, 이탈리아, 네덜란드, 스페인, 스위스, 아일랜드, 헝가리, 오스트리아, 벨기에, 룩셈부르크, 폴란드, 슬로베니아, 포르투갈, 그리스, 키프로스, 슬로바키아, 노르웨이, 핀란드, 덴마크, 아이슬란드, 안도라, 모나코, 리히텐슈타인, 불가리아, 루마니아, 크로아티아, 몬테네그로, 북마케도니아, 몰타, 에스토니아, 라트비아, 러시아, 스웨덴, 영국 (2026년 2월 17일부터 적용)"
              ),
            ],
            [
              t4("Asia (7)", "亚洲（7 国）", "アジア（7カ国）", "아시아 (7개국)"),
              t4(
                "Japan, South Korea, Brunei, Saudi Arabia, Oman, Kuwait, Bahrain",
                "日本、韩国、文莱、沙特阿拉伯、阿曼、科威特、巴林",
                "日本、韓国、ブルネイ、サウジアラビア、オマーン、クウェート、バーレーン",
                "일본, 대한민국, 브루나이, 사우디아라비아, 오만, 쿠웨이트, 바레인"
              ),
            ],
            [
              t4("Americas (6)", "美洲（6 国）", "アメリカ大陸（6カ国）", "아메리카 (6개국)"),
              t4(
                "Canada (from 17 February 2026), Brazil, Argentina, Chile, Peru, Uruguay",
                "加拿大（自 2026 年 2 月 17 日起）、巴西、阿根廷、智利、秘鲁、乌拉圭",
                "カナダ（2026年2月17日より対象）、ブラジル、アルゼンチン、チリ、ペルー、ウルグアイ",
                "캐나다 (2026년 2월 17일부터 적용), 브라질, 아르헨티나, 칠레, 페루, 우루과이"
              ),
            ],
            [
              t4("Oceania (2)", "大洋洲（2 国）", "オセアニア（2カ国）", "오세아니아 (2개국)"),
              t4("Australia, New Zealand", "澳大利亚、新西兰", "オーストラリア、ニュージーランド", "호주, 뉴질랜드"),
            ],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: t4("Not on the list?", "不在名单上？", "リストにない国籍は？", "목록에 없는 국가라면?"),
          text: t4(
            "The USA is NOT on the 30-day list. US citizens enter visa-free only with 240-hour transit (see Tier 3) or need an L visa.",
            "美国不在 30 天免签名单上。美国公民只能通过 240 小时过境免签（见第三档）免签入境，否则需要办理 L 签证。",
            "米国は30日ビザ免除の対象外です。米国籍の方は240時間トランジット免除（区分3参照）を利用するか、事前にLビザを取得する必要があります。",
            "미국은 30일 무비자 대상국에 포함되지 않습니다. 미국 시민권자는 240시간 경유 무비자(3유형 참고)를 이용하거나 관광(L) 비자를 미리 발급받아야 합니다."
          ),
        },
      ],
    },
    {
      id: "30-day-rules",
      heading: t4(
        "The practical rules for 30-day visa-free entry",
        "30 天免签的实操规则",
        "30日間ビザ免除で押さえるべき実務ルール",
        "30일 무비자 입국 실전 규정"
      ),
      blocks: [
        {
          type: "steps",
          items: [
            t4(
              "Passport: you must hold an ordinary passport, valid beyond your planned exit date. We strongly recommend at least 6 months of validity and at least 2 blank visa pages. Special travel documents such as the UK emergency travel document do not qualify.",
              "证件：必须持普通护照，有效期须超过计划离境日期。强烈建议留足 6 个月以上有效期及至少 2 页空白签证页。英国紧急临时旅行证件等特殊证件不适用。",
              "パスポート：一般旅券（普通パスポート）が必須で、有効期限が出国予定日以降まで残っていること。残存期間6カ月以上・査証欄余白2ページ以上を強く推奨します。英国の緊急渡航文書など特殊な渡航証明書は対象外です。",
              "여권 조건: 일반 여권 소지자에 한하며 유효기간이 출국 예정일 이후까지 남아 있어야 합니다. 잔여 유효기간 6개월 이상과 사증란 여백 2페이지 이상을 강력히 권장합니다. 영국 긴급여행증명서 등 특수 여행서류는 불가합니다."
            ),
            t4(
              "Permitted purposes: tourism, business, visiting family and friends, exchange visits and transit. Working, studying or resident journalism are strictly NOT allowed on visa-free entry.",
              "准许事由：旅游观光、经商、探亲访友、交流访问、过境。严禁免签入境来华工作、留学或常驻采访。",
              "認められる渡航目的：観光、商用、親族・知人訪問、交流訪問、トランジット。就労・留学・常駐取材でのビザ免除入国は厳禁です。",
              "허용 방문 목적: 관광, 비즈니스(상용), 친지 방문, 교류 방문, 경유. 무비자 입국 후 취업, 유학, 상주 취재 활동은 엄격히 금지됩니다."
            ),
            t4(
              "Ports and travel area: you can enter through any port (air, land or sea) open to foreigners and travel freely between provinces in all open areas of China, except places like Tibet that need a special permit. Direct flights and connections are both fine — even a simple London → Shanghai → London return ticket is fully compliant.",
              "口岸与活动范围：可从任何一个对外国人开放的海陆空口岸入境，在中国全境开放区域自由跨省旅行（西藏等需特殊通行证的地区除外）。直飞或转机均可——哪怕是“伦敦 → 上海 → 伦敦”的简单往返票也完全合规。",
              "入国口岸と行動範囲：外国人に開放されている空・海・陸のすべての口岸から入国でき、チベットなど特別許可が必要な地域を除き中国全土を自由に省をまたいで移動できます。直行便・乗継便どちらもOKで、東京→上海→東京のような単純往復航空券でも問題ありません。",
              "입국항 및 이동 범위: 외국인에게 개방된 모든 공항·항만·육로 입국항으로 입국할 수 있으며, 티베트 등 별도 허가가 필요한 지역을 제외한 중국 전역의 개방 지역을 자유롭게 이동할 수 있습니다. 직항·경유 모두 가능하며 인천 → 상하이 → 인천 같은 단순 왕복 항공권도 완벽히 허용됩니다."
            ),
            t4(
              "How the 30 days are counted: from 00:00 on the day after you enter, you can stay up to 30 full calendar days. Example: you land at 08:00 on 1 May → day 1 starts at 00:00 on 2 May → you must leave by 24:00 on 31 May.",
              "停留时长算法：自入境次日 00:00 起算，最长可停留满 30 个自然日。例如：5 月 1 日 08:00 落地 → 5 月 2 日 00:00 开始算第 1 天 → 最晚须在 5 月 31 日 24:00 前出境。",
              "30日間の数え方：入国翌日の00:00から丸30暦日滞在できます。例：5月1日08:00に入国 → 5月2日00:00が1日目 → 5月31日24:00までに出国すればOKです。",
              "30일 체류 기간 계산법: 입국 다음 날 00:00부터 만 30일(달력 기준) 동안 체류할 수 있습니다. 예: 5월 1일 08:00 도착 → 5월 2일 00:00부터 1일 차 시작 → 5월 31일 24:00 전까지 출국하면 됩니다."
            ),
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: t4(
            "Official Extension Confirmed Until Dec 31, 2028 (MFA Notice, Dec 1, 2026)",
            "官方已延期至 2028 年 12 月 31 日 24 时（外交部 2026-12-01 公告）",
            "【公式確定】2028年12月31日24時まで延長（2026年12月1日外交部通知）",
            "[공식 확정] 2028년 12월 31일 24시까지 연장 (2026-12-01 외교부 공지)"
          ),
          text: t4(
            "On 1 December 2026, China's Ministry of Foreign Affairs officially extended the 30-day unilateral visa-free policy for all 49 listed trial countries—including France, Germany, Spain, Italy, UK, Canada, Japan, South Korea, Australia, New Zealand, Russia, Sweden, Brazil, and Gulf states—until 24:00 on 31 December 2028 (Brunei continues under its separate standing 30-day policy, making 50 unilateral countries in total). Official notice: https://cs.mfa.gov.cn/zyxx/202612/t20261201_12070696.html",
            "2026 年 12 月 1 日，中国外交部领事服务网正式发布《关于延长单方面免签政策的通知》，将法国、德国、西班牙、意大利、英国、加拿大、日本、韩国、澳大利亚、新西兰、俄罗斯、瑞典、巴西、沙特等全部 49 国的 30 天单方面免签政策延期至 2028 年 12 月 31 日 24 时（叠加上文莱长期单方面 30 天免签共 50 国）。官方原文：https://cs.mfa.gov.cn/zyxx/202612/t20261201_12070696.html",
            "2026年12月1日、中国外交部領事サービス網は、日本・韓国・フランス・ドイツ・英国・カナダ・豪州・NZ・ロシア・スウェーデン・ブラジル・サウジアラビアなど49カ国の30日一方的ビザ免除措置を「2028年12月31日24時」まで延長すると公式発表しました（常設のブルネイと合わせ計50カ国）。公式原文：https://cs.mfa.gov.cn/zyxx/202612/t20261201_12070696.html",
            "2026년 12월 1일 중국 외교부 영사서비스망은 한국·일본·프랑스·독일·영국·캐나다·호주·뉴질랜드·러시아·스웨덴·브라질·사우디아라비아 등 49개국에 대한 30일 단방 무비자 정책을 2028년 12월 31일 24시까지 연장한다고 공식 발표했습니다(기존 브루나이 포함 총 50개국). 공식 원문: https://cs.mfa.gov.cn/zyxx/202612/t20261201_12070696.html"
          ),
        },
      ],
    },
    {
      id: "mutual-visa-exemption",
      heading: t4(
        "Tier 2: mutual visa exemption (29 countries)",
        "第二档：双边互免签证（29 国）",
        "区分2：相互ビザ免除協定（29カ国）",
        "2유형: 상호 비자 면제 협정 (29개국)"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "These countries have a long-term agreement with China for ordinary passports. The full list:",
            "这些国家与中国签有普通护照长期互免签证协定。完整名单：",
            "以下の国々は中国と一般旅券の長期相互ビザ免除協定を結んでいます。",
            "아래 국가들은 중국과 일반 여권 장기 상호 비자 면제 협정을 체결하고 있습니다."
          ),
        },
        {
          type: "table",
          head: [t4("Region", "地区", "地域", "지역"), t4("Countries", "国家", "対象国", "대상 국가")],
          rows: [
            [
              t4("Asia (11)", "亚洲（11 国）", "アジア（11カ国）", "아시아 (11개국)"),
              t4(
                "Singapore, Malaysia, Thailand, Kazakhstan, UAE, Qatar, Maldives, Armenia, Georgia, Azerbaijan, Uzbekistan",
                "新加坡、马来西亚、泰国、哈萨克斯坦、阿联酋、卡塔尔、马尔代夫、亚美尼亚、格鲁吉亚、阿塞拜疆、乌兹别克斯坦",
                "シンガポール、マレーシア、タイ、カザフスタン、アラブ首長国連邦、カタール、モルディブ、アルメニア、ジョージア、アゼルバイジャン、ウズベキスタン",
                "싱가포르, 말레이시아, 태국, 카자흐스탄, 아랍에미리트, 카타르, 몰디브, 아르메니아, 조지아, 아제르바이잔, 우즈베키스탄"
              ),
            ],
            [
              t4("Europe (5)", "欧洲（5 国）", "ヨーロッパ（5カ国）", "유럽 (5개국)"),
              t4(
                "Serbia, Belarus, Bosnia and Herzegovina, Albania, San Marino",
                "塞尔维亚、白俄罗斯、波黑、阿尔巴尼亚、圣马力诺",
                "セルビア、ベラルーシ、ボスニア・ヘルツェゴビナ、アルバニア、サンマリノ",
                "세르비아, 벨라루스, 보스니아 헤르체고비나, 알바니아, 산마리노"
              ),
            ],
            [
              t4("Americas (7)", "美洲（7 国）", "アメリカ大陸（7カ国）", "아메리카 (7개국)"),
              t4(
                "Bahamas, Barbados, Grenada, Dominica, Antigua and Barbuda, Suriname, Ecuador",
                "巴哈马、巴巴多斯、格林纳达、多米尼克、安提瓜和巴布达、苏里南、厄瓜多尔",
                "バハマ、バルバドス、グレナダ、ドミニカ国、アンティグア・バーブーダ、スリナム、エクアドル",
                "바하마, 바베이도스, 그레나다, 도미니카연방, 앤티가 바부다, 수리남, 에콰도르"
              ),
            ],
            [
              t4("Oceania & Africa (6)", "大洋洲与非洲（6 国）", "オセアニア・アフリカ（6カ国）", "오세아니아 및 아프리카 (6개국)"),
              t4(
                "Fiji, Tonga, Samoa, Solomon Islands, Mauritius, Seychelles",
                "斐济、汤加、萨摩亚、所罗门群岛、毛里求斯、塞舌尔",
                "フィジー、トンガ、サモア、ソロモン諸島、モーリシャス、セーシェル",
                "피지, 통가, 사모아, 솔로몬제도, 모리셔스, 세이셸"
              ),
            ],
          ],
        },
        {
          type: "callout",
          tone: "warn",
          title: t4("The 180-day / 90-day rule", "“180 天累计 90 天”规则", "「180日間で通算90日」ルールに注意", "'180일 중 누적 90일' 제한 주의"),
          text: t4(
            "Agreements with Singapore, Malaysia, Thailand, Kazakhstan, Georgia, Azerbaijan, Uzbekistan and others say: each visit can be up to 30 days, but your total stay must not exceed 90 days in any 180 days. Frequent business travellers and people visiting family in China often overstay without noticing.",
            "新加坡、马来西亚、泰国、哈萨克斯坦、格鲁吉亚、阿塞拜疆、乌兹别克斯坦等国的协定规定：单次入境可停留不超过 30 日，但每 180 日内累计停留不得超过 90 日。经常往返中国的商务旅客和探亲人员很容易不知不觉超期。",
            "シンガポール、マレーシア、タイ、カザフスタン、ジョージア、アゼルバイジャン、ウズベキスタン等との協定では、1回あたり最長30日、かつ直近180日間で通算90日以内と定められています。頻繁に中国を出張・帰省する方は気づかないうちに超過しやすいので要注意です。",
            "싱가포르, 말레이시아, 태국, 카자흐스탄, 조지아, 아제르바이잔, 우즈베키스탄 등과의 협정은 1회 최대 30일, 단 180일 중 누적 90일 이내 체류로 제한합니다. 중국을 자주 오가는 출장자나 친지 방문객은 모르고 초과 체류하기 쉬우니 주의하세요."
          ),
        },
      ],
    },
    {
      id: "hainan-and-regional",
      heading: t4(
        "Bonus: Hainan Island 30-day visa-free (81 countries / 108 total) & cruise/tour schemes",
        "补充福利：海南岛 81 国 30 天免签（叠加共 108 国）与邮轮/港澳团免签",
        "おまけ：海南島30日間ビザ免除（81カ国／計108カ国）＆クルーズ・港澳ツアー免除",
        "추가 혜택: 하이난 81개국 30일 무비자(총 108개국) 및 크루즈·홍콩/마카오 단체 무비자"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Even if your passport is NOT on the nationwide 30-day list (for example, the USA, Indonesia, Vietnam, the Philippines, Laos, Nepal, Jordan, Jamaica or Ukraine), you can still visit tropical Hainan Island (Sanya & Haikou) visa-free for up to 30 days under Hainan's dedicated 81-country policy (expanded by 20 countries on Dec 18, 2026; 108 total with nationwide policies)—no tour group required!",
            "即使你的护照不在全国 30 天免签名单上（例如美国、印度尼西亚、越南、菲律宾、老挝、尼泊尔、约旦、牙买加、乌克兰等），依然可以凭海南专属 81 国免签政策（2026 年 12 月 18 日起新增 20 国；叠加全国免签共 108 国），个人直接免签飞往海南岛（三亚/海口）停留最长 30 天——无需跟团！",
            "全国の30日ビザ免除リストに入っていない国籍（米国・インドネシア・ベトナム・フィリピン・ラオス・ネパール・ヨルダン等）でも、2026年12月18日に20カ国追加された海南島独自の81カ国ビザ免除（全国枠込み108カ国）を使えば、ツアー不要の個人旅行で三亜・海口へ最長30日間ビザなし滞在できます。",
            "전국 30일 무비자 대상국이 아닌 여권(예: 미국, 인도네시아, 베트남, 필리핀, 라오스, 네팔, 요르단 등)이라도 2026년 12월 18일 20개국이 추가된 하이난 전용 81개국 무비자(총 108개국)로 패키지 투어 없이 개인 여행으로 싼야·하이커우에 최대 30일간 무비자로 머물 수 있습니다."
          ),
        },
        {
          type: "table",
          head: [
            t4("Regional Scheme", "区域免签政策", "地域限定ビザ免除", "지역 한정 무비자 정책"),
            t4("Who qualifies & key limits", "适用范围与核心限制", "対象と主な制限", "대상 및 핵심 제한"),
          ],
          rows: [
            [
              t4("Hainan 30-Day Visa-Free", "海南岛 30 天免签", "海南島30日間ビザ免除", "하이난 30일 무비자"),
              t4(
                "81 dedicated countries from Dec 18, 2026 (108 total with nationwide visa-free — incl. USA, Indonesia, Vietnam, Philippines, Laos, Nepal, Jordan, Jamaica, Bolivia, Tanzania, etc.). Enter via Haikou (HAK)/Sanya (SYX) and stay within Hainan Province (24h transit via Guangzhou Baiyun Airport CAN allowed from Feb 1, 2027).",
                "2026 年 12 月 18 日起专项覆盖 81 国（叠加全国免签共 108 国，含美、印尼、越、菲、老挝、尼泊尔、约旦、牙买加、玻利维亚、坦桑尼亚等）。须经海口/三亚等海南口岸入境并限海南省内停留（2027 年 2 月 1 日起允许经广州白云机场 24 小时中转）。",
                "2026年12月18日より専用81カ国対象（全国枠込み108カ国：米・インドネシア・ベトナム・フィリピン・ラオス・ネパール等）。海口（HAK）・三亜（SYX）から入国し海南省内限定滞在（2027年2月1日より広州白雲空港24時間乗継可）。",
                "2026년 12월 18일부터 전용 81개국(총 108개국: 미국·인도네시아·베트남·필리핀·라오스·네팔 등). 하이커우(HAK)·싼야(SYX) 입국 및 하이난성 내 체류 한정(2027년 2월 1일부터 광저우 바이윈 공항 24시간 경유 허용)."
              ),
            ],
            [
              t4("Cruise Ship 15-Day Visa-Free", "邮轮 15 天免签", "クルーズ船15日間ビザ免除", "크루즈선 15일 무비자"),
              t4(
                "Foreign tour groups of 2+ arriving by cruise at 13 coastal ports (Shanghai, Tianjin, Shenzhen, Xiamen, Qingdao, Sanya, etc.) can visit coastal provinces and Beijing.",
                "2 人及以上外国邮轮旅游团经上海、天津、深圳、厦门、青岛、三亚等 13 个邮轮口岸入境，可免签停留 15 天并随团游览沿海省市及北京。",
                "上海・天津・深圳・アモイ・青島・三亜など沿海13港へクルーズ船で入国する2名以上の外国人ツアー客は、15日間ビザ免除で沿海省市および北京を周遊可能。",
                "상하이·톈진·선전·샤먼·칭다오·싼야 등 13개 연안 크루즈 항구로 입항하는 2인 이상 외국인 크루즈 단체 관광객은 15일간 무비자로 연안 성·시와 베이징을 여행할 수 있습니다."
              ),
            ],
            [
              t4("HK/Macau 144-Hour Tour Group", "港澳外国团 144 小时免签", "香港・マカオ発144時間ツアー免除", "홍콩·마카오발 144시간 단체 무비자"),
              t4(
                "Groups of 2+ organized by licensed Hong Kong/Macau agencies can enter 9 Guangdong Greater Bay Area cities + Shantou (or Guilin) for up to 144 hours.",
                "由港澳合法旅行社组织的 2 人及以上外国旅游团，可 144 小时免签进入广东大湾区内地 9 市及汕头（或桂林）。",
                "香港・マカオの認可旅行社が催行する2名以上の外国人ツアーは、広東省大湾区9都市＋汕頭（または桂林）へ最長144時間ビザなし入国可能。",
                "홍콩·마카오의 정식 여행사가 모객한 2인 이상 외국인 단체 관광객은 광둥성 웨강아오 대만구 9개 도시 및 산터우(또는 구이린)에 최대 144시간 무비자로 입국할 수 있습니다."
              ),
            ],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: t4(
            "Hainan & Sanya 30-Day Visa-Free Resort Quick Guide (2026)",
            "海南三亚 30 天免签自由行实操速查（2026）",
            "海南島・三亜 30日間ビザ免除リゾート実用ガイド（2026）",
            "하이난 싼야(三亚) 30일 무비자 자유여행 핵심 정리 (2026)"
          ),
          text: t4(
            "Hainan's 79-country 30-day visa-free entry covers direct international flights and transit arrivals into Sanya (SYX) and Haikou (HAK). Stay in Yalong Bay for calm resort beaches or Haitang Bay for luxury family hotels & Atlantis waterpark; book SYX airport pickup in advance (35–55 min to bays) and link a zero-FX card to Alipay/WeChat for DiDi, resort dining, and duty-free shopping.",
            "海南 79 国 30 天免签覆盖直飞及中转抵达三亚凤凰（SYX）与海口美兰（HAK）的旅客。度假首选亚龙湾（细腻沙滩与成熟度假村）或海棠湾（高端亲子酒店与亚特兰蒂斯水世界）；建议提前预订三亚机场接机（至各大海湾约 35–55 分钟），并在出发前绑好支付宝/微信外卡，打车、餐饮与免税购物无缝通行。",
            "海南79カ国30日ビザ免除は、三亜（SYX）・海口（HAK）への直行便・乗継便に対応。静かなビーチなら亜龍湾、大型高級リゾート・アトランティスなら海棠湾が定番。SYX空港から各湾まで車で35〜55分かかるため事前送迎予約が安心で、Alipay・WeChat Payに外貨手数料無料カードを連携しておけばDiDiや免税店もスムーズです。",
            "인천·부산 등에서 직항 약 4시간이면 도착하는 하이난 싼야(SYX)는 한국 여권 30일 무비자(전국 30일 무비자 + 하이난 79개국 특화 정책 모두 해당)로 별도 비자 없이 입국할 수 있습니다. 해변 휴양은 야롱베이(亚龙湾), 아틀란티스·신축 특급 리조트와 면세점은 하이탕베이(海棠湾)가 인기이며, 싼야 공항에서 리조트까지 차로 35~55분 걸리므로 한국에서 미리 공항 픽업과 리조트를 예약하고 알리페이/위챗페이에 트래블로그·트래블월렛 카드를 연동해 두면 디디 택시와 리조트 주변 결제까지 막힘없이 해결됩니다."
          ),
        },
        { type: "affiliate", id: "tripHotels" },
        { type: "affiliate", id: "airportTransfer" },
      ],
    },
    {
      id: "240-hour-transit",
      heading: t4(
        "Tier 3: 240-hour (10-day) visa-free transit (57 countries)",
        "第三档：240 小时（10 天）过境免签（57 国）",
        "区分3：240時間（10日間）トランジットビザ免除（57カ国）",
        "3유형: 240시간(10일) 경유 무비자 (57개국)"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Citizens of these 57 countries can stay up to 240 hours in specific areas if they arrive from one country and leave to a different third country or region. The full list:",
            "这 57 国公民如果从一个国家飞来、再前往另一个第三国或地区，可在指定区域停留最长 240 小时。完整名单：",
            "以下57カ国の国民は、ある国から中国本土へ入国し、別の第三国・地域へ抜ける旅程であれば、指定エリア内に最長240時間ビザなしで滞在できます。",
            "아래 57개국 국민은 한 국가에서 중국 본토로 입국해 다른 제3국·지역으로 출국하는 일정이라면 지정 구역 내에서 최대 240시간 무비자로 체류할 수 있습니다."
          ),
        },
        {
          type: "table",
          head: [t4("Region", "地区", "地域", "지역"), t4("Countries", "国家", "対象国", "대상 국가")],
          rows: [
            [
              t4("Americas (6)", "美洲（6 国）", "アメリカ大陸（6カ国）", "아메리카 (6개국)"),
              t4(
                "USA, Canada, Brazil, Mexico, Argentina, Chile",
                "美国、加拿大、巴西、墨西哥、阿根廷、智利",
                "米国、カナダ、ブラジル、メキシコ、アルゼンチン、チリ",
                "미국, 캐나다, 브라질, 멕시코, 아르헨티나, 칠레"
              ),
            ],
            [
              t4("Europe (40)", "欧洲（40 国）", "ヨーロッパ（40カ国）", "유럽 (40개국)"),
              t4(
                "Austria, Belgium, Czech Republic, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Iceland, Italy, Latvia, Lithuania, Luxembourg, Malta, Netherlands, Poland, Portugal, Slovakia, Slovenia, Spain, Sweden, Switzerland, Monaco, Russia, United Kingdom, Ireland, Cyprus, Bulgaria, Romania, Ukraine, Serbia, Croatia, Bosnia and Herzegovina, Montenegro, North Macedonia, Albania, Belarus, Norway",
                "奥地利、比利时、捷克、丹麦、爱沙尼亚、芬兰、法国、德国、希腊、匈牙利、冰岛、意大利、拉脱维亚、立陶宛、卢森堡、马耳他、荷兰、波兰、葡萄牙、斯洛伐克、斯洛文尼亚、西班牙、瑞典、瑞士、摩纳哥、俄罗斯、英国、爱尔兰、塞浦路斯、保加利亚、罗马尼亚、乌克兰、塞尔维亚、克罗地亚、波黑、黑山、北马其顿、阿尔巴尼亚、白俄罗斯、挪威",
                "オーストリア、ベルギー、チェコ、デンマーク、エストニア、フィンランド、フランス、ドイツ、ギリシャ、ハンガリー、アイスランド、イタリア、ラトビア、リトアニア、ルクセンブルク、マルタ、オランダ、ポーランド、ポルトガル、スロバキア、スロベニア、スペイン、スウェーデン、スイス、モナコ、ロシア、英国、アイルランド、キプロス、ブルガリア、ルーマニア、ウクライナ、セルビア、クロアチア、ボスニア・ヘルツェゴビナ、モンテネグロ、北マケドニア、アルバニア、ベラルーシ、ノルウェー",
                "오스트리아, 벨기에, 체코, 덴마크, 에스토니아, 핀란드, 프랑스, 독일, 그리스, 헝가리, 아이슬란드, 이탈리아, 라트비아, 리투아니아, 룩셈부르크, 몰타, 네덜란드, 폴란드, 포르투갈, 슬로바키아, 슬로베니아, 스페인, 스웨덴, 스위스, 모나코, 러시아, 영국, 아일랜드, 키프로스, 불가리아, 루마니아, 우크라이나, 세르비아, 크로아티아, 보스니아 헤르체고비나, 몬테네그로, 북마케도니아, 알바니아, 벨라루스, 노르웨이"
              ),
            ],
            [
              t4("Asia (9)", "亚洲（9 国）", "アジア（9カ国）", "아시아 (9개국)"),
              t4(
                "South Korea, Japan, Singapore, Brunei, UAE, Qatar, Indonesia, Vietnam (added August 2026), Kyrgyzstan (added August 2026)",
                "韩国、日本、新加坡、文莱、阿联酋、卡塔尔、印度尼西亚、越南（2026 年 8 月新增）、吉尔吉斯斯坦（2026 年 8 月新增）",
                "韓国、日本、シンガポール、ブルネイ、アラブ首長国連邦、カタール、インドネシア、ベトナム（2026年8月追加）、キルギス（2026年8月追加）",
                "대한민국, 일본, 싱가포르, 브루나이, 아랍에미리트, 카타르, 인도네시아, 베트남 (2026년 8월 추가), 키르기스스탄 (2026년 8월 추가)"
              ),
            ],
            [
              t4("Oceania (2)", "大洋洲（2 国）", "オセアニア（2カ国）", "오세아니아 (2개국)"),
              t4("Australia, New Zealand", "澳大利亚、新西兰", "オーストラリア、ニュージーランド", "호주, 뉴질랜드"),
            ],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: t4(
            "Who really depends on 240-hour transit?",
            "谁真正依赖 240 小时过境免签？",
            "240時間トランジット免除を実質使うのはどの国？",
            "실제로 240시간 경유 무비자를 주로 쓰는 국가는?"
          ),
          text: t4(
            "Countries on this list that are also in Tier 1 or Tier 2 (such as the UK, France, Australia and Canada) can simply use the easier 30-day visa-free entry. The travellers who really depend on the 240-hour policy are citizens of these 8 countries: USA, Mexico, Czech Republic, Lithuania, Ukraine, Indonesia, Vietnam and Kyrgyzstan.",
            "名单中与前两档重合的国家（如英国、法国、澳大利亚、加拿大）直接使用更宽松的 30 天免签即可。真正必须依赖 240 小时政策的是这 8 国公民：美国、墨西哥、捷克、立陶宛、乌克兰、印度尼西亚、越南和吉尔吉斯斯坦。",
            "区分1・2と重複する国（日本・韓国・英国・フランス・豪州・カナダ等）は、制限の少ない30日間ビザ免除を使えばOKです。実質240時間制度に頼ることになるのは、米国・メキシコ・チェコ・リトアニア・ウクライナ・インドネシア・ベトナム・キルギスの8カ国です。",
            "1·2유형과 겹치는 국가(한국·일본·영국·프랑스·호주·캐나다 등)는 훨씬 자유로운 30일 무비자를 이용하시면 됩니다. 실제로 240시간 경유 제도에 의존해야 하는 국가는 미국, 멕시코, 체코, 리투아니아, 우크라이나, 인도네시아, 베트남, 키르기스스탄 등 8개국입니다."
          ),
        },
        {
          type: "callout",
          tone: "danger",
          title: t4("The A → Mainland China → C rule", "“A → 中国内地 → C”铁律", "「A → 中国本土 → C」の鉄則", "'A → 중국 본토 → C' 필수 원칙"),
          text: t4(
            "Only the flight immediately before and immediately after Mainland China counts, and A must not equal C. Hong Kong, Macau and Taiwan count as separate regions. You also need a passport valid for at least 3 months and a confirmed onward ticket (date and seat) within 240 hours. Read our full 240-hour transit guide before booking.",
            "只看紧邻中国内地的前一站和后一站，且 A 不能等于 C。中国香港、中国澳门、中国台湾均算作独立地区。此外护照有效期须不少于 3 个月，并持有 240 小时内已确定日期和座位的联程客票。订票前请阅读我们完整的 240 小时过境免签攻略。",
            "判定対象は中国本土の直前（A）と直後（C）の区間のみで、A≠Cであることが必須です（香港・マカオ・台湾は別地域扱い）。また、パスポート残存期間3カ月以上と、240時間以内の日付・座席確定済み第三国行き航空券等が必要です。予約前に240時間トランジット完全ガイドを必ずご確認ください。",
            "중국 본토 직전(A)과 직후(C) 구간만 따지며 반드시 A ≠ C여야 합니다(홍콩·마카오·대만은 별도 지역 인정). 또한 여권 잔여 유효기간 3개월 이상과 240시간 이내 출발하는 날짜·좌석 확정 출국 티켓이 필요합니다. 예매 전 240시간 경유 무비자 상세 가이드를 꼭 읽어보세요."
          ),
        },
      ],
    },
    {
      id: "l-visa",
      heading: t4(
        "Tier 4: the standard tourist (L) visa",
        "第四档：普通旅游（L 字）签证",
        "区分4：通常の観光ビザ（Lビザ）",
        "4유형: 일반 관광(L) 비자"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "If your passport is on none of the lists above, or you want to stay longer than the visa-free limit allows, you must apply in advance for an L (tourist) visa at a Chinese Visa Application Service Center (CVASC).",
            "如果你的护照不在以上任何名单中，或者你的停留时间超过免签上限，就必须提前到中国签证申请服务中心（CVASC）申请 L 字旅游签证。",
            "上記のいずれにも該当しない国籍の方や、ビザ免除の上限日数を超えて滞在したい場合は、事前に中国ビザ申請サービスセンター（CVASC）で観光（L）ビザを取得してください。",
            "위 목록에 해당하지 않거나 무비자 허용 기간보다 더 길게 체류하려는 경우에는 사전에 중국 비자신청서비스센터(CVASC)에서 관광(L) 비자를 발급받아야 합니다."
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "Any passport with less than 3 months of validity will be refused entry under every visa-free policy — renew it first.",
              "无论何种免签政策，护照有效期不足 3 个月都会被拒绝入境——请先换发新护照。",
              "どのビザ免除制度であっても、パスポートの残存有効期間が3カ月未満だと入国を拒否されます。必ず事前に更新しましょう。",
              "어떤 무비자 정책이든 여권 잔여 유효기간이 3개월 미만이면 입국이 거부됩니다. 반드시 먼저 여권을 재발급받으세요."
            ),
            t4(
              "Tibet always needs a Tibet Travel Permit arranged by a Tibetan travel agency, even with visa-free entry or a visa.",
              "进入西藏始终需要由西藏旅行社代办《外国人入藏旅游批准函》，无论是免签还是持签证。",
              "チベット自治区へ入るには、ビザ免除でもビザ所持でも、現地の旅行社を通じて「チベット入境許可証（Tibet Travel Permit）」を必ず事前取得する必要があります。",
              "티베트(시짱) 지역은 무비자 입국이든 비자 소지자든 상관없이 반드시 현지 여행사를 통해 '티베트 입경허가서(입장함)'를 발급받아야 방문할 수 있습니다."
            ),
          ],
        },
      ],
    },
    {
      id: "hidden-rules-nobody-tells-you",
      heading: t4(
        "5 hidden entry rules other China travel sites forget to mention",
        "别人网站没写、但极容易踩坑的 5 条真实入境规则",
        "他サイトでは見落としがちな中国入国の隠れルール5選",
        "다른 블로그엔 잘 안 나오는 중국 입국 실전 주의사항 5가지"
      ),
      blocks: [
        {
          type: "list",
          items: [
            t4(
              "Expired passport with a valid 10-year Chinese visa: you do NOT need to apply for a new visa! As long as your name, sex, date of birth and nationality are identical on both passports, carry BOTH the old and new passports together and immigration will admit you smoothly.",
              "旧护照过期但上面的 10 年中国签证还在有效期内：不用重办！只要新旧护照上的姓名、性别、出生日期、国籍完全一致，把新旧两本护照一起带着就能直接入境。",
              "期限切れの旧パスポートに有効な10年中国ビザがある場合：取り直し不要です！新旧パスポートの氏名・性別・生年月日・国籍が完全に一致していれば、新旧2冊を一緒に持参するだけで問題なく入国できます。",
              "만료된 구여권에 유효한 10년 중국 비자가 남아 있는 경우: 새로 발급받을 필요 없습니다! 신·구 여권의 영문 이름, 성별, 생년월일, 국적이 모두 동일하다면 두 여권을 함께 지참해 그대로 입국할 수 있습니다."
            ),
            t4(
              "Back-to-back 30-day 'Visa Runs' to Hong Kong or Macau: although the unilateral 30-day policy has no written annual cap (unlike the 90-in-180-day mutual rule), hopping across to Hong Kong and returning the same day 3+ times in a row triggers secondary questioning for suspected illegal work or unauthorized residence—and can result in entry refusal.",
              "30 天免签去香港/澳门“刷天数（Visa Run）”风险：虽然单方面 30 天免签未写死年度总天数上限，但连续 2–3 次当天出境去香港再回深圳刷新 30 天，极易被边检请进问询室怀疑非法打工或变相常住，甚至当场拒入境。",
              "香港・マカオへの連続「ビザラン」のリスク：30日間片務ビザ免除には「180日で90日」のような明文化された上限はありませんが、香港へ日帰り出国して深圳へ戻る動きを2〜3回連続で繰り返すと、不法就労や実質居住を疑われて別室聴取・入国拒否の対象になります。",
              "홍콩·마카오 당일치기 연속 '비자런' 주의: 30일 단방향 무비자에는 180일 중 90일 같은 명문화된 연간 상한이 없지만, 홍콩으로 나갔다 당일 선전으로 재입국해 체류 기간을 2~3회 연속 초기화하면 불법 취업이나 편법 장기 체류로 의심받아 정밀 심사를 받거나 입국 거부될 수 있습니다."
            ),
            t4(
              "24-hour police registration when staying at friends' homes or private Airbnbs: hotels register foreigners automatically, but if you stay at a friend's/relative's home or unlicensed guesthouse, you MUST register with the local police station (or city WeChat police mini-program) within 24 hours—failure risks fines up to ¥2,000.",
              "住朋友家/私人 Airbnb 必须 24 小时内派出所登记：住正规酒店前台会自动申报；但住亲友家或非涉外民宿，必须在抵达后 24 小时内去当地派出所（或当地微信公安小程序线上）办理《临时住宿登记表》，否则最高罚 2,000 元且留不良记录。",
              "友人宅・個人手配民泊に泊まる場合の「24時間以内宿泊登録」：ホテル宿泊時はフロントが自動登録してくれますが、親族・友人宅や個人民泊に滞在する場合は到着24時間以内に管轄の派出所（または各都市のWeChat公安ミニプログラム）で「臨時宿泊登記」が必須。怠ると最大2,000元の罰金対象になります。",
              "지인 집·개인 숙소 체류 시 24시간 이내 주숙등기(거주 등록): 정식 호텔은 프런트에서 자동 신고해 주지만, 친척·친구 집이나 일반 민박에 묵을 때는 도착 24시간 이내에 관할 파출소(또는 해당 도시 위챗 공안 미니프로그램)에서 반드시 임시 주숙등기를 해야 합니다. 미신고 시 최대 2,000위안의 과태료가 부과될 수 있습니다."
            ),
            t4(
              "Former Chinese nationals & dual-heritage travelers: on your first entry with a newly acquired foreign passport, carry your cancelled old Chinese passport or official renunciation proof to avoid delays at border control.",
              "原中国籍/华裔首次持新外籍护照入境：建议随身携带已剪角作废的原中国护照或退籍证明，避免边检核验身份时耽误时间。",
              "元中国籍の方の新しい外国籍パスポートでの初入国：入国審査での確認に時間がかかることがあるため、角を切った旧中国パスポートや国籍離脱証明を持参しておくとスムーズです。",
              "구 중국 국적자·화교의 새 외국 여권 첫 입국: 출입국 심사 확인 지연을 피하려면 모서리가 잘린 기존 중국 여권이나 국적 이탈 증명서를 함께 지참하는 것이 안전합니다."
            ),
            t4(
              "Already hold a valid Chinese visa AND a 30-day visa-free passport? Border officers normally admit you using your existing visa unless you explicitly request visa-free entry (handy if you want to save a single-entry visa).",
              "同时持有有效中国签证且属于 30 天免签国：边检默认优先核销你护照上的有效签证；如果你不想用掉单次签，请在递护照时明确告知边检官要走 30 天免签。",
              "有効な中国ビザと30日免除パスポートを両方持っている場合：審査官は原則としてパスポート内の有効ビザを優先消費します。1次ビザを温存して30日ビザ免除で入りたい場合は、パスポートを渡す際にその旨をはっきり伝えてください。",
              "유효한 중국 비자와 30일 무비자 여권을 동시에 보유한 경우: 심사관은 기본적으로 여권에 붙은 유효 비자를 먼저 사용 처리합니다. 단수 비자를 아끼고 30일 무비자로 입국하고 싶다면 여권을 건넬 때 무비자 입국을 원한다고 명확히 말씀하세요."
            ),
          ],
        },
        { type: "widget", widget: "timaticRescueCard" },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "Do Australian citizens need a visa for China in 2026?",
        "2026 年澳大利亚公民去中国需要签证吗？",
        "2026年、オーストラリア国籍は中国入国にビザが必要ですか？",
        "2026년 호주 시민권자는 중국 입국 시 비자가 필요한가요?"
      ),
      a: t4(
        "No. Australian ordinary passport holders enjoy 30-day unilateral visa-free entry to China for tourism, business, family visits, exchanges and transit. Just carry your valid passport (6+ months recommended), return/onward ticket, and hotel booking.",
        "不需要。澳大利亚普通护照持有人享受中国 30 天单方面免签入境（适用于旅游、经商、探亲访友、交流访问与过境），持有效护照、返程机票和酒店订单即可。",
        "不要です。オーストラリア一般旅券保有者は観光・商用・親族訪問・交流・乗継の目的で30日間ビザ免除の対象です。有効なパスポート（残存6カ月以上推奨）、帰国・出国用航空券、ホテル予約確認書を持参してください。",
        "아니요, 필요 없습니다. 호주 일반 여권 소지자는 관광·비즈니스·친지 방문·교류·경유 목적으로 30일 단방향 무비자 입국이 가능합니다. 유효한 여권(잔여 6개월 이상 권장), 귀국/출국 항공권, 호텔 예약서만 챙기시면 됩니다."
      ),
    },
    {
      q: t4(
        "Can I get a China visa-free extension — and how long is the policy extended?",
        "中国 30 天免签可以延期吗？免签政策延续到什么时候？",
        "中国の30日ビザ免除は現地で延長できますか？また制度自体はいつまで続きますか？",
        "중국 30일 무비자는 현지에서 연장할 수 있나요? 또 무비자 정책은 언제까지인가요?"
      ),
      a: t4(
        "Two meanings: (1) Policy validity: per the MFA notice on 1 December 2026 (cs.mfa.gov.cn/zyxx/202612/t20261201_12070696.html), China officially extended the 30-day unilateral visa-free policy for all 49 listed countries (including France, Germany, UK, Canada, Japan, South Korea, Australia, and New Zealand) until 24:00 on 31 December 2028. (2) Once inside China on 30-day visa-free entry, stays are normally NOT extendable except for genuine emergencies or humanitarian reasons at the local Exit-Entry Administration Bureau; for trips over 30 days, apply for an L visa in advance.",
        "分两层意思：（1）政策有效期方面，根据中国外交部 2026 年 12 月 1 日发布的《关于延长单方面免签政策的通知》（cs.mfa.gov.cn/zyxx/202612/t20261201_12070696.html），法国、德国、英国、加拿大、日本、韩国、澳大利亚、新西兰等 49 国的 30 天单方面免签政策已统一延期至 2028 年 12 月 31 日 24 时。（2）入境后停留期通常不可直接延期（除非确有紧急/人道事由向当地出入境管理局申请）；若计划连续停留超 30 天，请提前办理 L 字旅游签证。",
        "2つの意味に分かれます。（1）制度の適用期限：2026年12月1日付の中国外交部公式通知（cs.mfa.gov.cn/zyxx/202612/t20261201_12070696.html）により、日本・韓国・フランス・ドイツ・英国・カナダ・豪州・NZなど49カ国の30日一方的ビザ免除は「2028年12月31日24時」まで延長されました。（2）入国後の滞在延長：緊急・人道上のやむを得ない理由で現地出入境管理局に申請する場合を除き、原則延長できません。30日超の連続滞在は事前にLビザを取得してください。",
        "두 가지로 나뉩니다. (1) 정책 시행 기간: 2026년 12월 1일 중국 외교부 공식 공지(cs.mfa.gov.cn/zyxx/202612/t20261201_12070696.html)에 따라 한국·일본·프랑스·독일·영국·캐나다·호주·뉴질랜드 등 49개국의 30일 단방 무비자가 2028년 12월 31일 24시까지 연장되었습니다. (2) 입국 후 체류 연장: 긴급·인도적 사유로 현지 출입국관리국에 신청하는 예외를 제외하면 원칙적으로 연장이 불가합니다. 30일 초과 체류 일정이라면 미리 L비자를 발급받으세요."
      ),
    },
    {
      q: t4(
        "What documents do I need to enter China visa-free?",
        "免签入境中国需要准备哪些文件（China documents）？",
        "ビザ免除で中国に入国する際、どんな書類を用意すればいいですか？",
        "중국 무비자 입국 시 어떤 서류를 준비해야 하나요?"
      ),
      a: t4(
        "Bring 4 documents: (1) Ordinary passport valid beyond exit date (6+ months & 2+ blank pages recommended), (2) Completed China Online Arrival Card QR code (free at s.nia.gov.cn, or paper card on arrival), (3) Printed English return/onward flight ticket, and (4) Printed English hotel booking confirmation(s) or host invitation.",
        "建议备齐 4 份文件：（1）有效期超过离境日且建议留足 6 个月/2 页空白页的普通护照；（2）中国在线入境卡回执二维码（或落地纸质卡）；（3）英文返程/联程机票订单；（4）英文酒店预订单或亲友邀请函。",
        "次の4点を用意しましょう。（1）出国予定日以降まで有効な一般パスポート（残存6カ月以上・余白2ページ以上推奨）、（2）オンライン入国カードQRコードのスクショ（s.nia.gov.cn で無料登録、または空港で紙記入）、（3）印刷した英文の往復・出国航空券控え、（4）印刷した英文のホテル予約確認書または親族・知人の招聘状。",
        "다음 4가지를 준비하세요. (1) 출국 예정일 이후까지 유효한 일반 여권(잔여 6개월 이상·여백 2페이지 이상 권장), (2) 중국 온라인 입국카드 QR 코드 캡처본(s.nia.gov.cn 무료 작성 또는 공항 종이 카드), (3) 출력한 영문 왕복·출국 항공권 e-티켓, (4) 출력한 영문 호텔 예약 확인서 또는 지인 초청장."
      ),
    },
    {
      q: t4(
        "My old passport expired, but my 10-year Chinese visa inside is still valid. Can I still use it?",
        "我的旧护照过期了，但里面的 10 年中国签证还有效，还能直接用吗？",
        "旧パスポートの期限が切れましたが、中の10年中国ビザはまだ有効です。そのまま使えますか？",
        "구여권은 만료됐는데 안에 있는 10년 중국 비자가 아직 유효합니다. 그대로 쓸 수 있나요?"
      ),
      a: t4(
        "Yes! Carry both your expired passport (containing the valid visa) and your new valid passport together. As long as your name, date of birth, sex and nationality have not changed, Chinese immigration accepts it with no transfer fee.",
        "可以！同时携带贴有有效签证的旧护照和新护照即可。只要新旧护照上的姓名、出生日期、性别和国籍均未变更，中国边检完全认可，无需重办或转移签证。",
        "はい、使えます！有効なビザが貼られた旧パスポートと新しい有効パスポートの2冊を一緒に持参してください。氏名・生年月日・性別・国籍に変更がなければ、転記手数料なしでそのまま入国できます。",
        "네, 가능합니다! 유효한 비자가 붙어 있는 구여권과 새 여권 2권을 함께 지참하시면 됩니다. 영문 이름, 생년월일, 성별, 국적에 변동이 없다면 별도 이전 수수료 없이 그대로 입국할 수 있습니다."
      ),
    },
    {
      q: t4(
        "Can I do a same-day 'visa run' to Hong Kong to reset my 30-day visa-free stay?",
        "可以当天去一趟香港再回深圳，无限刷新 30 天免签吗？",
        "香港へ日帰り出国して深圳へ戻れば、30日ビザ免除を何度でもリセットできますか？",
        "홍콩으로 당일치기 출국했다가 선전으로 돌아오면 30일 무비자를 계속 초기화할 수 있나요?"
      ),
      a: t4(
        "Occasional separate trips are fine, but repeated back-to-back border hops to live or work remotely in China will trigger secondary inspection and possible refusal of entry. If you plan to stay more than 30 days continuously, apply for a proper visa.",
        "正常的多次短期旅行没问题，但连续多次当天去香港再回深圳“刷天数”会被边检怀疑非法打工或变相常住，可能被问询甚至拒入。如需连续停留超 30 天，请提前办理相应签证。",
        "通常の複数回旅行なら問題ありませんが、中国での実質的な長期滞在やリモートワーク目的で日帰り越境を繰り返すと、別室審査や入国拒否のリスクが高まります。30日以上連続で滞在したい場合は適切なビザを取得してください。",
        "정상적인 여러 차례의 단기 여행은 괜찮지만, 중국 내 편법 거주나 원격 근무를 위해 당일치기 출입국을 반복하면 정밀 심사를 받거나 입국이 거부될 수 있습니다. 30일 이상 연속 체류할 계획이라면 정식 비자를 받으세요."
      ),
    },
    {
      q: t4(
        "Do US citizens need a visa for China in 2026?",
        "2026 年美国公民去中国需要签证吗？",
        "2026年、米国籍者は中国旅行にビザが必要ですか？",
        "2026년 미국 시민권자는 중국 여행 시 비자가 필요한가요?"
      ),
      a: t4(
        "The USA is not on the 30-day visa-free list. US citizens can visit visa-free for up to 240 hours if they fly in from one country and out to a different third country or region (A ≠ C). Otherwise they need an L visa.",
        "美国不在 30 天免签名单上。美国公民如果从一个国家飞入、再飞往另一个不同的第三国或地区（A ≠ C），可免签停留最长 240 小时，否则需要办理 L 签证。",
        "米国は30日ビザ免除の対象外です。ある国から中国へ入り、別の第三国・地域へ抜ける旅程（A≠C）なら最長240時間ビザなしで滞在できますが、単純往復や10日超の滞在はLビザが必要です。",
        "미국은 30일 무비자 대상국이 아닙니다. 한 국가에서 입국해 다른 제3국·지역으로 출국하는 일정(A ≠ C)이라면 최대 240시간 경유 무비자를 이용할 수 있으며, 그 외에는 L비자가 필요합니다."
      ),
    },
    {
      q: t4(
        "Can UK and Canadian citizens visit China visa-free?",
        "英国和加拿大公民可以免签去中国吗？",
        "英国・カナダ国籍はビザなしで中国を旅行できますか？",
        "영국·캐나다 시민권자도 중국 무비자 입국이 가능한가요?"
      ),
      a: t4(
        "Yes. Both countries were added to the 30-day unilateral visa-free list from 17 February 2026 and were officially extended through 31 December 2028 (24:00) in the 1 December 2026 MFA notice. A direct return ticket to the same country is completely fine.",
        "可以。两国均自 2026 年 2 月 17 日起纳入 30 天单方面免签名单，并已在 2026 年 12 月 1 日外交部公告中正式延期至 2028 年 12 月 31 日 24 时，买同一国家的直飞往返票完全合规。",
        "はい、可能です。両国とも2026年2月17日より30日間片務ビザ免除の対象に追加され、2026年12月1日の外交部通知で2028年12月31日24時まで延長されました。同一国への単純往復航空券でも入国できます。",
        "네, 가능합니다. 두 국가 모두 2026년 2월 17일부터 30일 단방향 무비자 대상에 포함되었고 2026년 12월 1일 외교부 공지로 2028년 12월 31일 24시까지 연장되었습니다. 동일 국가 왕복 항공권으로도 자유롭게 입국할 수 있습니다."
      ),
    },
    {
      q: t4(
        "How are the 30 visa-free days counted?",
        "30 天免签是怎么计算的？",
        "30日間のビザ免除日数はどうカウントされますか？",
        "30일 무비자 체류 기간은 어떻게 계산하나요?"
      ),
      a: t4(
        "From 00:00 on the day after you enter. If you land at 08:00 on 1 May, day 1 is 2 May and you must leave by 24:00 on 31 May.",
        "从入境次日 00:00 起算。如果你 5 月 1 日 08:00 落地，第 1 天是 5 月 2 日，最晚须在 5 月 31 日 24:00 前出境。",
        "入国翌日の00:00からカウントします。5月1日08:00に到着した場合、5月2日が1日目となり、5月31日24:00までに出国すればOKです。",
        "입국 다음 날 00:00부터 계산합니다. 5월 1일 08:00에 도착했다면 5월 2일이 1일 차이며, 5월 31일 24:00 전까지 출국하시면 됩니다."
      ),
    },
    {
      q: t4(
        "Can I work or study in China on visa-free entry?",
        "免签入境可以在中国工作或留学吗？",
        "ビザ免除で入国して中国で就労や留学はできますか？",
        "무비자로 입국해서 중국에서 일하거나 유학할 수 있나요?"
      ),
      a: t4(
        "No. Visa-free entry only covers tourism, business, visiting family and friends, exchange visits and transit. Work, study and resident journalism need the proper visa.",
        "不可以。免签入境仅限旅游观光、经商、探亲访友、交流访问和过境。工作、留学和常驻采访必须办理相应签证。",
        "できません。ビザ免除の対象は観光・商用・親族知人訪問・交流・乗継に限られます。就労・留学・常駐取材にはそれぞれ専用のビザが必要です。",
        "불가능합니다. 무비자 입국은 관광, 비즈니스, 친지 방문, 교류 방문, 경유 목적에만 허용되며 취업·유학·상주 취재는 반드시 해당 목적의 비자를 발급받아야 합니다."
      ),
    },
    {
      q: t4(
        "I'm from Singapore or Thailand — is there a limit on repeat visits?",
        "我来自新加坡或泰国——多次往返有限制吗？",
        "シンガポール・タイ国籍ですが、繰り返し入国する場合の上限はありますか？",
        "싱가포르나 태국 국적인데 여러 번 왕래할 때 체류 제한이 있나요?"
      ),
      a: t4(
        "Yes. Each visit can be up to 30 days, but your total stay must not exceed 90 days in any 180-day period.",
        "有。单次可停留不超过 30 天，但每 180 天内累计停留不得超过 90 天。",
        "はい。1回の滞在は最長30日間ですが、直近180日間での通算滞在日数は90日以内という上限があります。",
        "네, 있습니다. 1회 입국 시 최대 30일까지 체류할 수 있지만, 임의의 180일 기간 중 누적 체류 일수가 90일을 초과할 수 없습니다."
      ),
    },
    {
      q: t4(
        "Can I visit Hainan (Sanya / Haikou) visa-free for 30 days in 2026?",
        "2026 年去海南（三亚/海口）可以 30 天免签吗？",
        "2026年に海南島（三亜・海口）へ30日間ビザなしで旅行できますか？",
        "2026년에 한국인은 하이난 싼야(三亚)에 30일 무비자로 갈 수 있나요?"
      ),
      a: t4(
        "Yes. Citizens of 79 eligible countries (including South Korea, Japan, USA, UK, Canada, Australia and EU states) can stay in Hainan Province visa-free for up to 30 days. Nationals of the 50 nationwide 30-day visa-free countries can also combine Hainan with other Mainland Chinese cities on the same trip.",
        "可以。79 个指定国家公民（含韩、日、美、英、加、澳及欧盟等）可免签入境海南省停留最长 30 天；同时属于 50 国全国 30 天免签名单的游客，还可以把海南与北京、上海等内地城市串联在同一趟行程中。",
        "はい。日本・韓国・米国・英国・豪州など79カ国の国民は海南省に最長30日間ビザなしで滞在できます。さらに全国30日間ビザ免除対象国（日本・韓国など50カ国）であれば、海南島と上海・北京など中国本土の他都市を1回の旅行で自由に周遊できます。",
        "네, 가능합니다. 한국 여권은 중국 전역 30일 무비자와 하이난 79개국 30일 무비자 대상에 모두 포함되므로, 인천·부산발 싼야(SYX) 직항편으로 별도 비자 없이 최대 30일간 체류할 수 있으며 상하이·베이징 등 중국 내 다른 도시와 연계 여행도 자유롭게 가능합니다."
      ),
    },
  ],
  related: ["240-hour-transit", "special-visa-free", "online-arrival-card", "arrival-immigration"],
};

export default guide;
