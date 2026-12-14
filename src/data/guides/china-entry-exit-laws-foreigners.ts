import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "china-entry-exit-laws-foreigners",
  category: "visa",
  icon: "shield",
  title: t4(
    "China Entry & Exit Laws for Foreigners (2026): Overstay Fines, 24h Registration & Red Lines",
    "外国人必知的中国出入境法律红线（2026）：逾期罚款、24 小时住宿登记、查护照与非法打工",
    "外国人が必ず知るべき中国出入国法（2026）：オーバーステイ罰金・24時間宿泊登録・パスポート携帯義務",
    "외국인이 꼭 알아야 할 중국 출입국 법규 (2026): 불법체류 벌금·24시간 주숙등기·여권 휴대·불법취업 금지"
  ),
  seoTitle: t4(
    "China Laws for Foreign Tourists & Expats (2026): Overstay Fine ¥500/Day, 24h Police Registration & Passport Rule",
    "2026 外国人在华法律红线指南：签证逾期每天罚 500 元、24 小时派出所登记、随身带护照与三非避坑",
    "中国 出入国管理法 外国人ルール（2026）：オーバーステイ1日500元罰金・24時間登録・不法就労の禁止",
    "중국 외국인 출입국관리법 핵심 정리 (2026): 체류초과 1일 500위안 벌금·24시간 거주등록·여권 휴대 규정"
  ),
  summary: t4(
    "Plain-English breakdown of China's Exit & Entry Administration Law and Foreigner Regulations: exact overstay penalties (¥500/day), 24h police registration, carrying your passport, illegal work traps & residence permit deadlines.",
    "把晦涩的《中国出境入境管理法》《外国人入境出境管理条例》与《领事认证办法》翻译成大白话：签证/免签逾期每天罚 500 元、住亲友家 24 小时登记、随身携带护照、严禁旅游签打工及 30 天居留许可换发全避坑。",
    "「中国出境入境管理法」「外国人入境出境管理条例」を旅行者・駐在員向けにわかりやすく翻訳。オーバーステイ（1日500元〜最大1万元）、24時間宿泊登録、パスポート携帯義務、不法就労（三非）の罰則と緊急対処法を解説。",
    "어려운 중국 출입국관리법·외국인 입출국관리조례를 실전 언어로 풀어드립니다. 체류 초과 벌금(1일 500위안), 24시간 주숙등기, 여권 상시 휴대, 무비자·관광비자 불법취업 금지 및 거류허가 전환 기한 총정리."
  ),
  updated: "2026-12-15",
  readMin: 9,
  keyPoints: [
    t4(
      "Carry your passport (Article 38): Foreigners aged 16+ in China are legally required to carry their passport or stay/residence permit and show it if police conduct an ID check—plus trains and major sights require the physical passport anyway.",
      "随身携带护照（出境入境管理法第 38 条）：年满 16 周岁的外国人在华停留居留期间须随身携带护照或居留证件以备公安机关查验；且高铁刷证、进景点也需要原件。",
      "パスポート携帯義務（第38条）：満16歳以上の外国人は滞在・居留中、パスポートまたは居留許可証の携帯と警察提示が法律で義務付けられています（新幹線・主要観光地でも原本必須）。",
      "여권 상시 휴대 의무(제38조): 만 16세 이상 외국인은 중국 체류 중 여권 또는 거류허가증을 휴대하고 공안 확인 요청 시 제시해야 합니다(고속철·주요 관광지 입장에도 실물 여권 필수)."
    ),
    t4(
      "24-hour accommodation registration (Article 39): Licensed hotels register you automatically at check-in. Staying at a friend's/relative's home or unlicensed Airbnb? You MUST register online or at the local police station (派出所) within 24 hours—failure risks a warning or fine up to ¥2,000.",
      "24 小时住宿登记（第 39 条）：住正规酒店由前台自动申报；借住亲友家或非涉外民宿，必须在抵达后 24 小时内线上或去当地派出所办理《临时住宿登记表》，逾期最高可罚 2,000 元。",
      "24時間以内の臨時宿泊登録（第39条）：ホテル宿泊時はフロントが自動登録。友人・親族宅や個人手配の民泊に泊まる場合は到着24時間以内に派出所（または各都市オンライン）で登録必須。怠ると最大2,000元の罰金対象。",
      "24시간 이내 임시 주숙등기(제39조): 정식 호텔은 체크인 시 자동 신고됩니다. 지인 집이나 일반 민박에 머물면 도착 24시간 이내에 파출소(또는 해당 도시 온라인)에 직접 신고해야 하며, 미신고 시 최대 2,000위안 과태료가 부과됩니다."
    ),
    t4(
      "Overstaying costs ¥500/day (Article 78): Overstaying your 30-day visa-free stay, 240-hour transit, or visa incurs a warning or ¥500/day fine (capped at ¥10,000), or 5–15 days detention in serious cases—plus potential future entry bans.",
      "逾期滞留按天罚款（第 78 条）：超过 30 天免签、240 小时过境或签证停留期属于非法居留，可处警告或每非法居留 1 日罚款 500 元（总额不超过 10,000 元），情节严重者处 5–15 日拘留并可能影响今后入境。",
      "オーバーステイ罰則（第78条）：30日ビザ免除・240時間トランジット・ビザ期限を超過すると、警告または1日500元（上限10,000元）の罰金、悪質な場合は5〜15日の拘留および将来の入国制限対象になります。",
      "체류 기간 초과(불법체류, 제78조): 30일 무비자·240시간 경유·비자 기한을 넘기면 경고 또는 1일당 500위안(최대 10,000위안) 벌금, 사안이 중대하면 5~15일 구류 및 향후 입국 제한 처분을 받을 수 있습니다."
    ),
    t4(
      "Zero tolerance for illegal work (Articles 41 & 80): Paid work (teaching English, modeling, freelance gigs, paid performances, running a store) on visa-free entry, tourist (L), business (M), or student (X) visas is strictly illegal—fines ¥5,000–¥20,000, 5–15 days detention, and deportation.",
      "严禁非法就业（第 41/80 条）：持免签、旅游（L）、商贸（M）或学习签证在华从事有报酬工作（如兼职教英语、走秀模特、商演、代购打工）均属非法就业，罚款 5,000–20,000 元，情节严重拘留 5–15 日并遣送出境。",
      "不法就労は厳罰対象（第41・80条）：ビザ免除・観光（L）・商用（M）・留学ビザでの報酬を伴う労働（語学講師バイト・モデル・出演・店舗手伝い等）は違法。罰金5,000〜20,000元、悪質な場合は5〜15日拘留＋強制送還。",
      "불법 취업 엄격 금지(제41·80조): 무비자·관광(L)·상용(M)·유학 비자로 보수를 받는 활동(영어 과외, 모델, 공연, 아르바이트 등)을 하면 5,000~20,000위안 벌금 및 사안 중대 시 5~15일 구류·강제추방 대상입니다."
    ),
    t4(
      "Long-term visa & change deadlines: Holders of Z/X1/Q1/S1/J1 visas must apply for a Residence Permit within 30 days of entry; passport number or address changes must be reported within 10 days; visa extensions must be filed at least 7 days before expiry.",
      "长期居留关键时限：持 Z/X1/Q1/S1/J1 签证须在入境后 30 日内申办居留证件；居留证件登记事项（如换新护照、改住址）变更须在 10 日内申报；常规签证延期须在到期前至少 7 日提交申请。",
      "長期滞在の重要期限：Z/X1/Q1/S1/J1ビザは入国後30日以内に居留許可へ切替必須。パスポート更新や住所変更は10日以内に変更申請、通常のビザ延長は期限の7日前までに申請する必要があります。",
      "장기 체류 핵심 기한: Z·X1·Q1·S1·J1 비자는 입국 후 30일 이내에 거류허가증으로 전환해야 하며, 여권 재발급·주소 변경은 10일 이내 신고, 비자 연장은 만료 최소 7일 전에 신청해야 합니다."
    ),
  ],
  sections: [
    {
      id: "official-legal-framework",
      heading: t4(
        "The 3 Official China Laws Behind Every Border & Paperwork Rule",
        "看懂这 3 部官方法律，就懂了外国人在华 99% 的规矩",
        "外国人に直接関わる中国の3大公式法規",
        "중국 내 외국인 규정의 근거가 되는 3대 공식 법령"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "China's Ministry of Foreign Affairs publishes three core legal statutes for foreign visitors (cs.mfa.gov.cn/lh/flxy/). Nobody wants to read 100 articles of legalese before a flight—so here is what those three laws actually mean for your trip, translated into plain English.",
            "中国外交部领事服务网「法律法规」栏目（cs.mfa.gov.cn/lh/flxy/）专门列出了与外国公民直接相关的 3 部核心法规。普通游客和商务人士没时间逐条啃法条，我们帮你把最容易踩雷、最常被问到的条款直接翻译成实操人话：",
            "中国外交部領事サービス網の「法律法规（Laws and Regulations）」ページ（cs.mfa.gov.cn/lh/flxy/）では、外国人に関わる3つの基本法規が公開されています。条文を丸暗記する必要はありません。実生活・旅行で本当に効いてくるルールだけを噛み砕いてまとめました。",
            "중국 외교부 영사서비스망 '법률법규' 코너(cs.mfa.gov.cn/lh/flxy/)에는 외국인과 직결된 3대 핵심 법령이 공개되어 있습니다. 복잡한 조문을 다 읽을 필요 없이, 실제 여행·체류 중 꼭 알아야 할 핵심 규정만 알기 쉽게 정리했습니다."
          ),
        },
        {
          type: "table",
          head: [
            t4("Official Law / Regulation", "官方法律法规", "公式法令名", "공식 법령명"),
            t4("What It Actually Governs for You", "管你哪些事（大白话）", "あなたに関係するポイント", "여행객·체류자에게 미치는 영향"),
          ],
          rows: [
            [
              t4("Exit and Entry Administration Law of the PRC (中华人民共和国出境入境管理法)", "中华人民共和国出境入境管理法", "中華人民共和国出境入境管理法", "중화인민공화국 출경입경관리법"),
              t4(
                "The supreme rulebook for crossing borders, carrying your passport (Art. 38), 24h police registration (Art. 39), work permits (Art. 41), and exact fines/detention for overstaying or illegal work (Arts. 76–80). Official text: cs.mfa.gov.cn/lh/flxy/202607/t20260716_11984066.html",
                "管通关、随身带护照（第 38 条）、24 小时住宿登记（第 39 条）、合法就业（第 41 条）以及逾期滞留与非法打工的罚款/拘留标准（第 76–80 条）。原文：cs.mfa.gov.cn/lh/flxy/202607/t20260716_11984066.html",
                "国境通過、パスポート携帯（38条）、24時間宿泊登録（39条）、就労許可（41条）、オーバーステイ・不法就労の罰則（76〜80条）を規定。原文：cs.mfa.gov.cn/lh/flxy/202607/t20260716_11984066.html",
                "국경 통과, 여권 휴대(38조), 24시간 주숙등기(39조), 취업 허가(41조), 불법체류·불법취업 처벌(76~80조)의 최상위 법령. 원문: cs.mfa.gov.cn/lh/flxy/202607/t20260716_11984066.html"
              ),
            ],
            [
              t4("Regulations on Administration of Entry and Exit of Foreigners (外国人入境出境管理条例)", "中华人民共和国外国人入境出境管理条例", "外国人入境出境管理条例", "외국인 입경출경관리조례"),
              t4(
                "The operational playbook for every visa letter (L, M, Z, Q1/Q2, S1/S2, X1/X2, F, R), 7-day advance visa extension rules, 30-day residence permit conversion, and passport loss procedures. Official text: cs.mfa.gov.cn/lh/flxy/202607/t20260716_11984071.html",
                "细化各类签证字母（L/M/Z/Q/S/X/F/R）、签证延期须提前 7 日、30 天内换居留许可、护照丢失补办等具体实操时限。原文：cs.mfa.gov.cn/lh/flxy/202607/t20260716_11984071.html",
                "ビザ種類（L/M/Z/Q/S/X等）、7日前までの延長申請、30日以内の居留許可切替、パスポート紛失時の手続きなど実務細則を規定。原文：cs.mfa.gov.cn/lh/flxy/202607/t20260716_11984071.html",
                "각 비자 유형(L/M/Z/Q/S/X 등), 만료 7일 전 연장 신청, 30일 내 거류허가 전환, 여권 분실 시 절차 등 실무 세칙을 규정. 원문: cs.mfa.gov.cn/lh/flxy/202607/t20260716_11984071.html"
              ),
            ],
            [
              t4("Measures for Consular Legalization (领事认证办法)", "领事认证办法", "領事認証弁法", "영사인증방법"),
              t4(
                "Defines how foreign public documents gain legal standing in China (now streamlined by Hague Apostilles for member countries) and how Chinese notarial documents are authenticated for use overseas. Official text: cs.mfa.gov.cn/lh/flxy/202607/t20260713_11980964.html",
                "界定外国公文书如何在中国内地获得法律效力（现对海牙缔约国已简化为附加证明书）以及中国公文书送国外认证的法定依据。原文：cs.mfa.gov.cn/lh/flxy/202607/t20260713_11980964.html",
                "外国公文書が中国で法的効力を持つための認証ルール（締約国はアポスティーユで簡素化）と、中国公文書の海外向け認証手続きを規定。原文：cs.mfa.gov.cn/lh/flxy/202607/t20260713_11980964.html",
                "해외 공문서가 중국에서 법적 효력을 인정받는 절차(협약국은 아포스티유로 간소화) 및 중국 공문서의 해외 제출 인증 근거 법령. 원문: cs.mfa.gov.cn/lh/flxy/202607/t20260713_11980964.html"
              ),
            ],
          ],
        },
      ],
    },
    {
      id: "top-6-real-scenarios",
      heading: t4(
        "6 Real-Life Situations: What's Legal, What Gets You Fined & How to Stay Safe",
        "6 个高频真实场景：哪些合法、哪些会被罚、怎么安全应对？",
        "よくある6つの場面：合法ライン・罰金リスク・安全な対処法",
        "실제 자주 겪는 6가지 상황: 합법 기준·벌금 리스크·안전 대처법"
      ),
      blocks: [
        {
          type: "steps",
          items: [
            t4(
              "1. Do I really have to carry my physical passport everywhere? YES (Article 38). Police rarely stop tourists randomly, EXCEPT at Tiananmen Square, major train stations, political events, or occasionally outside nightlife areas. Always carry your physical passport—you also need it to scan through high-speed rail gates and enter the Forbidden City or museums. If your passport is temporarily held by an embassy or Exit-Entry Bureau for renewal, carry the official paper receipt (受理回执)!",
              "1. 出门真的必须随身带护照原件吗？是的（第 38 条）。平时街头很少随机盘查游客，但在天安门广场、大型火车站、重要活动周边或部分夜间场所常有核验；况且坐高铁、进故宫和博物馆也必须刷护照原件。如果护照正交在使馆或出入境大厅办延期/换证，务必随身携带官方纸质《受理回执》！",
              "1. パスポート原本は本当に常に持ち歩くべき？はい（第38条）。天安門広場・主要鉄道駅・観光スポットや繁華街周辺で確認されることがあり、新幹線改札や故宮などの入場にも原本が必須です。ビザ更新等で出入境管理局に預けている間は、必ず公式の「受理回執（預り証）」原本を持ち歩いてください。",
              "1. 여권 원본을 정말 항상 들고 다녀야 하나요? 네(제38조). 천안문 광장·대형 기차역·주요 관광지 등에서 신분 확인이 이루어지며, 고속철 개찰구나 자금성 입장에도 실물 여권이 필수입니다. 비자 연장 등으로 출입국관리국에 여권을 맡긴 상태라면 반드시 공식 종이 접수증(受理回执)을 휴대하세요."
            ),
            t4(
              "2. Staying at a friend's house or private Airbnb (24-Hour Police Registration — Article 39): Regular hotels upload your passport automatically. If you stay in a private home, you OR your host must register within 24 hours (72 hours in rural areas) via your city's WeChat police mini-program (e.g., Beijing/Shanghai/Guangzhou/Shenzhen online self-registration) or in person at the neighborhood police station (派出所) with passport + host's ID/lease. Penalty for skipping: warning or fine up to ¥2,000.",
              "2. 住朋友家/亲戚家/私人 Airbnb（24 小时住宿登记 · 第 39 条）：住正规酒店前台会自动上报；住私人住宅须在抵达 24 小时内（农村 72 小时内）由本人或房东办理临时住宿登记。北上广深等大城市已支持微信“公安/政务小程序”线上自助申报，也可带护照 + 房东身份证/房产证或租房合同去辖区派出所办理。未登记将面临警告或最高 2,000 元罚款。",
              "2. 友人宅・個人手配民泊での「24時間以内宿泊登録」（第39条）：ホテルは自動登録ですが、個人宅宿泊は到着24時間以内（農村部72時間以内）に本人またはホストが登録必須。北京・上海・広州・深圳など主要都市はWeChat公式ミニプログラムでオンライン登録可、それ以外はパスポート＋ホストの身分証・賃貸契約書を持って最寄り派出所へ。未登録は警告または最大2,000元の罰金。",
              "2. 지인 집·개인 민박 숙박 시 24시간 주숙등기(제39조): 정식 호텔은 자동 신고되지만, 개인 주택 숙박은 도착 24시간 이내(농촌 72시간 이내)에 본인 또는 집주인이 직접 신고해야 합니다. 베이징·상하이·광저우·선전 등은 위챗 공안 미니프로그램으로 온라인 신고 가능하며, 그 외 지역은 여권과 집주인 신분증·임대차계약서를 들고 관할 파출소에 방문하세요(미신고 시 경고 또는 최대 2,000위안 과태료)."
            ),
            t4(
              "3. What if you accidentally overstay your 30-day visa-free or 240h transit (Article 78)? NEVER try to sneak out or ignore it—and do NOT wait until the airport gate! Go proactively to the local Exit-Entry Administration Bureau (出入境管理局) as soon as you realize it, bring your passport, flight delay/hospital proof (if force majeure), and accommodation registration. Voluntary reporting for a 1–2 day honest mistake often results in a warning or lower administrative fine (standard statutory rate is ¥500/day, capped at ¥10,000).",
              "3. 不小心超过 30 天免签或 240 小时过境期怎么办（第 78 条）？绝对不要拖着不动或想着到机场碰运气！一旦发现即将逾期（如航班取消、突发急病）或刚逾期，立刻带上护照、住宿登记单与延误/病历证明，主动前往当地「出入境管理局」说明情况申请停留证件或接受处理。法定标准为每逾期 1 天罚 500 元（上限 1 万元），情节轻微且主动配合的常获警告或从轻处理；恶意长期滞留则可能被拘留 5–15 天并列入黑名单。",
              "3. うっかりオーバーステイしそう／してしまったら（第78条）：空港へ直行してごまかすのは厳禁！フライト欠航・急病や計算ミスに気づいた時点で、パスポート・宿泊登録証・遅延/診断書を持って速やかに現地の「出入境管理局」へ自主申告してください。法定罰則は1日500元（上限1万元）ですが、やむを得ない事情や軽微な過失で速やかに申告した場合は警告・減軽となるケースが多いです。",
              "3. 실수로 30일 무비자나 240시간 경유 기한을 넘겼다면(제78조): 절대 공항까지 버티거나 숨기려 하지 마세요! 항공편 결항·질병이나 계산 착오를 인지하는 즉시 여권, 주숙등기표, 결항/진단 증빙을 들고 현지 출입국관리국(出入境管理局)에 자진 방문해 신고하세요. 법정 기준은 1일 500위안(최대 10,000위안)이지만 불가항력이나 경미한 착오로 신속히 자진 신고하면 경고 또는 감경되는 경우가 많습니다."
            ),
            t4(
              "4. Business meetings vs. Illegal Work (Article 41 & 80): Attending trade shows (like Canton Fair), visiting factories, negotiating contracts, or answering emails for your overseas employer during a short trip is NORMAL business travel. Taking a paid job from a Chinese entity, teaching English/language classes, modeling, performing on stage, or working in a bar/shop without a Foreigner's Work Permit + Work Residence Permit is illegal work (¥5,000–¥20,000 fine + possible 5–15 days detention and deportation).",
              "4. 合法商务出差 vs 非法打工（第 41/80 条）：短期赴华逛广交会、看厂验货、签合同、处理海外雇主日常邮件，都属于合规商务活动；但未取得《外国人工作许可证》和工作类居留许可，就在中国境内拿报酬兼职教英语、当模特、商演、帮店铺打工等，即构成「非法就业」，面临 5,000–20,000 元罚款，严重者拘留 5–15 天并遣返。",
              "4. 合法な出張 vs 不法就労（第41・80条）：広州交易会の視察、工場見学、商談、日本の勤務先向けのメール対応などは通常の商用範囲です。一方、外国人工作許可と就労居留許可なしで中国側から報酬を得る行為（語学講師バイト、モデル、イベント出演、店舗労働等）は不法就労となり、5,000〜20,000元の罰金・拘留・強制送還の対象です。",
              "4. 합법적 출장 vs 불법 취업(제41·80조): 캔톤페어 참관, 공장 실사, 계약 협상, 본국 회사 원격 이메일 처리 등은 정상적인 비즈니스 활동입니다. 반면 외국인 취업허가와 취업 거류허가 없이 중국 내에서 보수를 받고 일하는 행위(영어·한국어 과외, 모델, 공연, 매장 근무 등)는 불법 취업으로 5,000~20,000위안 벌금 및 구류·강제추방 대상입니다."
            ),
            t4(
              "5. Converting a long-term visa & reporting changes (Foreigner Regulations): If you enter on a Z (work), X1 (long-term study), Q1/S1 (family), or J1 visa, you have 30 days from entry to convert it to a Residence Permit at the local Exit-Entry Bureau. Got a brand-new passport or moved apartments while holding a Residence Permit? Report the change within 10 days (fine up to ¥2,000 for late reporting).",
              "5. 长期签证 30 天换居留 + 信息变更 10 天申报：持 Z/X1/Q1/S1/J1 签证入境后，必须在 30 日内到居住地出入境管理局换发居留证件；持有居留证件期间如换发新护照、搬家改地址或更换单位，必须在变更后 10 日内申报变更，否则最高可罚 2,000 元。",
              "5. 長期ビザの30日切替＆変更事項の10日届出：Z/X1/Q1/S1/J1ビザでの入国者は30日以内に居留許可証への切替が必須。居留許可保有中に新パスポート取得や引っ越しがあった場合も、10日以内に変更届出が必要です（遅延時は最大2,000元罰金）。",
              "5. 장기 비자 30일 내 거류허가 전환 & 변경 시 10일 내 신고: Z·X1·Q1·S1·J1 비자 입국자는 입국 후 30일 이내에 거주지 출입국관리국에서 거류허가증을 발급받아야 합니다. 거류허가 보유 중 새 여권 발급이나 이사 등으로 정보가 바뀌면 10일 이내에 변경 신고를 해야 합니다(위반 시 최대 2,000위안 과태료)."
            ),
            t4(
              "6. Lost passport in China? Follow the 3-step chain: (1) Report immediately to the nearest police station to get a Loss Report (报警回执); (2) Apply for an emergency passport at your embassy/consulate; (3) Take the new passport + police loss report to the local Exit-Entry Administration Bureau to issue a Replacement Stay Permit / Exit Visa BEFORE heading to the airport—you cannot clear border control on a blank emergency passport without an entry/stay record!",
              "6. 在中国丢了护照怎么办？严格按 3 步走：① 立刻去附近派出所报案开具《报警回执》；② 去本国驻华使领馆补办临时护照/旅行证；③ 拿到新证件后，**务必先去当地出入境管理局补办停留证件/出境签证**，才能去机场过边检（空白临时护照没有入境章会被边检拦下）。",
              "6. 中国でパスポートを紛失したら3ステップ：① 最寄り派出所で紛失届を出し「報警回執（紛失証明）」を取得 → ② 在華大使館・領事館で帰国のための渡航書または新規旅券を取得 → ③ 空港へ行く前に必ず現地「出入境管理局」で出国用滞在許可を貼付してもらう（白紙の新旅券だけでは出国審査を通過できません）。",
              "6. 중국에서 여권을 분실했을 때 필수 3단계: ① 가장 가까운 파출소에서 분실 신고 후 신고접수증(报警回执) 발급 → ② 주중 대사관·영사관에서 긴급여권/신규 여권 발급 → ③ 공항에 가기 전 반드시 현지 출입국관리국에서 출국용 체류 허가를 받아야 합니다(입국 기록 없는 빈 긴급여권만으로는 출국 심사를 통과할 수 없습니다)."
            ),
          ],
        },
        {
          type: "show",
          zh: "您好，我住在亲友家，来办理外国人 24 小时临时住宿登记。这是我的护照和房东材料。",
          pinyin: "Nín hǎo, wǒ zhù zài qīnyǒu jiā, lái bànlǐ wàiguórén èrshísì xiǎoshí línshí zhùsù dēngjì. Zhè shì wǒ de hùzhào hé fángdōng cáiliào.",
          meaning: t4(
            "Hello, I am staying at a friend's/relative's home and here for the 24-hour foreigner temporary accommodation registration. Here are my passport and host documents.",
            "住亲友家去派出所办理 24 小时住宿登记时直接亮屏出示",
            "友人・親族宅宿泊時に派出所で24時間臨時宿泊登録をする際に提示",
            "지인 집 숙박 시 파출소에서 24시간 임시 주숙등기를 신청할 때 보여주세요"
          ),
        },
      ],
    },
    {
      id: "hotlines-and-help",
      heading: t4(
        "Official English Immigration Hotline & Legal Sources",
        "官方 24 小时英文移民热线与权威法规入口",
        "公式24時間英語ホットライン＆法規リンク",
        "공식 24시간 영어 출입국 핫라인 및 법령 원문"
      ),
      blocks: [
        {
          type: "callout",
          tone: "info",
          title: t4("Call 12367 (24/7 NIA Multilingual Hotline)", "遇到签证/停留疑问，直接拨打 12367（国家移民管理局 24 小时多语种热线）", "ビザ・滞在の疑問は24時間多言語ホットライン「12367」へ", "비자·체류 규정 문의는 24시간 다국어 핫라인 12367"),
          text: t4(
            "China's National Immigration Administration (NIA) runs a free 24/7 hotline at 12367 (from outside China: +86-10-12367) with English, Japanese, Korean, Russian, and Chinese support for visa extensions, 240-hour transit rules, and border questions. Official MFA legal texts: https://cs.mfa.gov.cn/lh/flxy/",
            "中国国家移民管理局提供 7×24 小时 12367 咨询热线（境外拨打 +86-10-12367），支持中、英、日、韩、俄多语种，可权威解答签证延期、240 小时过境、住宿登记与口岸通关问题。外交部官方法律法规汇总页：https://cs.mfa.gov.cn/lh/flxy/",
            "中国国家移民管理局（NIA）の「12367」（海外からは +86-10-12367）は24時間対応で日本語・英語・韓国語・中国語に対応。ビザ延長・240時間トランジット・宿泊登録の公式回答が得られます。外交部公式法規集：https://cs.mfa.gov.cn/lh/flxy/",
            "중국 국가이민관리국(NIA) 12367 핫라인(해외에서는 +86-10-12367)은 24시간 한국어·영어·일본어·중국어 상담을 지원합니다. 외교부 공식 법령 모음: https://cs.mfa.gov.cn/lh/flxy/"
          ),
        },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "What is the exact fine for overstaying a China visa or 30-day visa-free stay?",
        "中国签证或 30 天免签逾期滞留具体罚多少钱？",
        "中国でオーバーステイした場合の罰金はいくらですか？",
        "중국 무비자 또는 비자 체류 기간을 초과하면 벌금이 얼마인가요?"
      ),
      a: t4(
        "Under Article 78 of the Exit and Entry Administration Law, overstaying carries a warning or a fine of ¥500 per day of illegal stay (capped at ¥10,000 total). Serious or intentional overstays can also result in 5–15 days of administrative detention and future entry restrictions.",
        "根据《出境入境管理法》第 78 条，外国人非法居留的，给予警告；情节严重的，处每非法居留一日 500 元、总额不超过 10,000 元的罚款，或者处五日以上十五日以下拘留，并可能影响后续来华。",
        "出境入境管理法第78条により、警告または1日あたり500元（上限10,000元）の罰金が科されます。悪質な場合は5〜15日の行政拘留や将来の入国禁止措置となることがあります。",
        "출입국관리법 제78조에 따라 경고 또는 불법체류 1일당 500위안(총액 최대 10,000위안)의 벌금이 부과되며, 사안이 중대한 경우 5~15일 구류 및 향후 입국 제한을 받을 수 있습니다."
      ),
    },
    {
      q: t4(
        "Is a photo of my passport on my phone enough if police ask for ID in China?",
        "在中国出门只带手机里的护照照片，不带原件可以吗？",
        "中国ではパスポートのスマホ写真だけで原本の代わりになりますか？",
        "중국에서 여권 원본 대신 휴대폰 사진만 가지고 다녀도 되나요?"
      ),
      a: t4(
        "Legally, no—Article 38 requires carrying the physical passport or residence permit (age 16+). In practice, a phone photo is useful as a backup if you lose your passport, and some small attractions accept it, but high-speed trains, Tiananmen Square, major museums, and formal police checks all require the physical document.",
        "法律上不行（第 38 条要求满 16 周岁随身携带护照或居留证件原件）。手机存护照首页与入境章照片可作为丢证备份，但坐高铁、进天安门和主要博物馆及公安正式核验都必须出示原件。",
        "法律上は不可です（第38条は原本携帯を義務付け）。スマホ写真は紛失時の控えとして保存しておくべきですが、新幹線・天安門広場・主要博物館・警察の確認には必ず原本が必要です。",
        "법적으로는 불가합니다(제38조는 실물 원본 휴대를 규정). 휴대폰 사진은 분실 대비 백업용으로는 필수지만, 고속철·천안문 광장·주요 박물관 및 공안 신분 확인 시에는 반드시 실물 여권이 필요합니다."
      ),
    },
    {
      q: t4(
        "Can I work remotely on my laptop for my home-country company while visiting China visa-free?",
        "30 天免签来中国旅游，在酒店用笔记本远程给本国公司办公算非法就业吗？",
        "ビザ免除で中国滞在中、ホテルで日本の会社のリモートワークをするのは違法ですか？",
        "30일 무비자 중국 여행 중 호텔에서 한국 회사 원격 업무(이메일·회의)를 하면 불법 취업인가요?"
      ),
      a: t4(
        "Checking emails, joining remote calls, or handling tasks for your foreign employer during a short trip is routine and not treated as illegal employment. What's strictly illegal is taking paid work from a Chinese company/client, teaching, performing, or using repeated back-to-back 'visa runs' to live and work in China long-term without a Z visa and Work Permit.",
        "短期旅行期间顺手回邮件、开远程会、处理本国雇主的日常工作属于常见情形；真正触碰红线的是接受中国境内雇主/个人付费雇佣（如教课、演出、兼职），或通过连续往返港澳“刷免签”变相在华常住工作。",
        "短期旅行中に日本の勤務先のメール返信やオンライン会議に出る程度は通常問題視されません。厳禁なのは中国国内の企業・個人から報酬を得て働くこと、またはビザランを繰り返して実質的に中国居住・就労することです。",
        "단기 여행 중 본국 회사 이메일 확인이나 화상회의를 하는 정도는 문제되지 않습니다. 금지되는 것은 중국 내 기업·개인으로부터 보수를 받고 일하거나, 반복적인 비자런으로 취업비자 없이 중국에 장기 거주·근무하는 행위입니다."
      ),
    },
    {
      q: t4(
        "Can I extend my 30-day visa-free stay inside China if I want to travel longer?",
        "30 天免签入境后想多玩几天，可以在中国境内直接延期吗？",
        "30日ビザ免除で入国後、観光をもっと続けたいので現地で延長できますか？",
        "30일 무비자로 입국한 뒤 여행을 더 하고 싶으면 중국 현지에서 연장할 수 있나요?"
      ),
      a: t4(
        "Usually NO for ordinary tourism. Unilateral 30-day visa-free stays can only be converted into a stay permit inside China for genuine emergencies, force majeure, or humanitarian reasons at the local Exit-Entry Bureau (apply at least 7 days before expiry if possible). If you plan to stay over 30 days, apply for an L visa before flying.",
        "普通旅游通常不可以。30 天单方面免签原则上不能在境内常规延期，仅在确有突发疾病、航班取消等不可抗力或人道事由时，才可持证明向当地出入境管理局申请停留证件。计划连续玩超 30 天请出发前办 L 签。",
        "通常の観光目的での現地延長は原則不可です。急病や不可抗力などやむを得ない事情がある場合のみ、証明書類を添えて出入境管理局で滞在許可を申請できます。30日超の旅程は出発前にLビザを取得しましょう。",
        "일반 관광 목적의 현지 연장은 원칙적으로 불가합니다. 질병·불가항력 등 정당한 긴급 사유가 있을 때만 증빙을 갖춰 현지 출입국관리국에 체류 허가를 신청할 수 있습니다. 30일 초과 일정은 출국 전 L비자를 받으세요."
      ),
    },
    {
      q: t4(
        "What happens if my friend forgets to register me at the police station within 24 hours?",
        "借住朋友家忘了在 24 小时内去派出所登记会怎样？",
        "友人宅に泊まって24時間以内の派出所登録を忘れた場合はどうなりますか？",
        "지인 집에 묵으면서 24시간 내 주숙등기를 깜빡 잊었으면 어떻게 되나요?"
      ),
      a: t4(
        "Go register immediately as soon as you realize it—don't hide it! First-time honest delays usually receive a verbal/written warning, whereas refusing to register or skipping it for weeks can incur a fine up to ¥2,000 under Article 76 and complicate any visa extension or lost-passport replacement.",
        "发现忘登记后立刻补办，千万别躲！首次无心延误主动补报的，派出所通常给予口头或书面警告；若长期不报或拒不登记，按《出境入境管理法》第 76 条最高可罚 2,000 元，且后续办延期或补办护照时会被卡住。",
        "気づいた時点で直ちに申告してください。初めてのうっかり遅延で自ら申し出た場合は警告で済むことが多いですが、放置すると第76条に基づき最大2,000元の罰金対象になり、紛失パスポート再発行等の手続きも止まります。",
        "인지한 즉시 바로 신고하세요! 처음 실수로 늦어 자진 신고하면 경고로 끝나는 경우가 많지만, 장기간 방치하면 제76조에 따라 최대 2,000위안 과태료가 부과되고 비자 연장·여권 분실 처리에도 문제가 생깁니다."
      ),
    },
  ],
  related: ["visa-free-countries", "china-apostille-legalisation", "working-living-china-business-expats", "medications-customs-lost-phone"],
};

export default guide;
