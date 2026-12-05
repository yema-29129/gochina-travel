import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "safety-health",
  category: "practical",
  icon: "shield",
  title: t4(
    "Safety, Health, Pharmacies & Practical Survival in China",
    "中国安全防骗、药店买药、应急电话与日常生存指南",
    "中国の安全対策・薬局の市販薬・緊急連絡先と現地サバイバルガイド",
    "중국 안전·사기 예방, 약국 상비약, 긴급 전화 & 현지 생활 가이드"
  ),
  seoTitle: t4(
    "China Travel Safety, Pharmacy OTC Meds, Plugs (220V), Scams & Emergency Numbers",
    "中国旅游安全防骗、药店非处方药中英对照、220V电压插头与紧急电话全指南",
    "中国旅行の安全対策・薬局の市販薬対照表・220Vコンセント・ぼったくり対策と緊急電話番号",
    "중국 여행 안전, 약국 일반의약품 대조표, 220V 전압·플러그, 사기 예방 & 긴급번호 총정리"
  ),
  summary: t4(
    "Practical China survival guide: 220V plugs, tap water, toilets, scams, clinics, 7-row OTC pharmacy drug table, emergency numbers and lost passport steps.",
    "中国日常生存指南：220V 电压插头、饮水与公厕、常见骗局、涉外诊所、7 大症状药店通用名对照表、应急电话与护照遗失补办步骤。",
    "中国旅行の実用サバイバルガイド。220Vコンセント、水道水・トイレ事情、定番詐欺、外国人向けクリニック、7症状別・薬局で使える市販薬表、緊急電話番号、パスポート紛失時の手順を網羅。",
    "중국 실전 생활 가이드: 220V 전압·플러그, 수돗물·화장실, 대표 사기 수법, 외국인 진료 병원, 7대 증상별 약국 일반의약품 표, 긴급 번호, 여권 분실 대처법까지 정리했습니다."
  ),
  updated: "2026-11-24",
  readMin: 9,
  keyPoints: [
    t4(
      "China uses 220V / 50Hz electricity (Type A & Type I plugs) — NEVER plug US or Japanese 110V single-voltage hair dryers, curling irons or straighteners into a wall outlet.",
      "中国电压为 220V / 50Hz（A 型两脚扁插与 I 型三脚斜插）——绝对不要把美国或日本买的 110V 单电压吹风机、卷发棒或直发夹直接插上墙，会瞬间冒烟烧毁。",
      "中国の電圧は220V／50Hz（Aタイプ・O/Iタイプ対応）です。日本や米国製の100〜110V専用ドライヤー・ヘアアイロンをそのまま差し込むと一瞬で発煙・故障するため絶対に避けてください。",
      "중국 전압은 220V / 50Hz(A타입·I타입 콘센트)입니다. 미국·일본산 110V 단일 전압 드라이기나 고데기를 그대로 꽂으면 즉시 연기가 나며 고장 나므로 절대 사용하지 마세요."
    ),
    t4(
      "China has very low violent crime, but watch out for four classic tourist scams: tea ceremony invites, art student exhibitions, fake airport taxis and overpriced rickshaws.",
      "中国治安极好、暴力犯罪极低，但仍需提防四大经典旅游骗局：茶托品茶、假美院学生画展、机场黑车和高价观光三轮车。",
      "中国は凶悪犯罪が極めて少なく治安は良好ですが、旅行者向けの定番ぼったくり4つ（お茶の誘い、自称美大生の画廊、空港の白タク、法外な観光三輪車）には注意しましょう。",
      "중국은 강력 범죄가 매우 적어 치안이 좋은 편이지만, 대표적인 관광객 대상 바가지 4가지(찻집 호객, 가짜 미대생 전시회, 공항 불법 택시, 바가지 관광 삼륜차)는 주의해야 합니다."
    ),
    t4(
      "Walk into any green-cross pharmacy (大药房) and show the Chinese generic drug name from our 7-row OTC table below — note that compound cold meds with pseudoephedrine require passport registration.",
      "走进街边任意亮绿十字灯的大药房，出示下方 7 大症状的中文药品通用名即可买到非处方药（注意：含伪麻黄碱的复方感冒药需登记护照，纯对乙酰氨基酚则无需登记）。",
      "緑の十字マークがある薬局（大药房）に入り、下の7症状別・中国語一般名を見せれば市販薬を購入できます（プソイドエフェドリン配合の総合感冒薬はパスポート提示が必要ですが、単剤のアセトアミノフェン等は不要です）。",
      "초록색 십자가 간판의 약국(大药房)에 들어가 아래 7대 증상별 중국어 일반명을 보여 주면 상비약을 살 수 있습니다. 단, 슈도에페드린 성분이 든 복합 감기약은 여권 등록이 필요합니다."
    ),
    t4(
      "Save China's key numbers: 110 (Police), 120 (Ambulance), 119 (Fire), 122 (Traffic), 12345 (Mayor's multilingual hotline) and 12367 (NIA Immigration hotline).",
      "牢记中国核心号码：110（报警）、120（急救）、119（火警）、122（交通事故）、12345（政务/旅游多语种热线）、12367（国家移民管理局热线）。",
      "中国の重要電話番号を保存しておきましょう：110（警察）、120（救急）、119（消防）、122（交通事故）、12345（多言語市民・観光相談窓口）、12367（国家移民管理局）。",
      "중국 핵심 긴급번호를 저장해 두세요: 110(경찰), 120(구급차), 119(화재), 122(교통사고), 12345(다국어 시정·관광 민원 핫라인), 12367(국가이민관리국 핫라인)."
    ),
    t4(
      "Public squat toilets are common in older areas — look for the wheelchair-accessible / third restroom (无障碍/第三卫生间) for a Western sit-down toilet, and always carry pocket tissues.",
      "老城区公厕多为蹲便——寻找带轮椅标志的“无障碍/第三卫生间”即可确保有西式坐便马桶和扶手，且务必随身带一包抽纸。",
      "旧市街の公衆トイレは和式（しゃがみ式）が多めです。洋式便座が必要な場合は車いすマークの「無障碍／第三衛生間」を探し、ポケットティッシュは常に携帯しましょう。",
      "구시가지 공중화장실은 좌변기가 아닌 재래식(쪼그려 앉는 형태)이 많습니다. 양변기가 필요하면 휠체어 표시가 있는 '무장애/제3화장실(无障碍/第三卫生间)'을 찾고, 휴대용 티슈를 꼭 챙기세요."
    ),
  ],
  sections: [
    {
      id: "practical-basics",
      heading: t4(
        "Daily practical basics: power, water, toilets & tipping",
        "日常基础常识：电压、饮水、公厕与小费",
        "現地生活の基本：電圧・飲料水・トイレ・チップ",
        "현지 생활 기본 상식: 전압·식수·화장실·팁"
      ),
      blocks: [
        {
          type: "table",
          head: [
            t4("Topic", "项目", "項目", "항목"),
            t4("What to know in China", "中国实操规则与避坑细节", "中国での実用ポイントと注意点", "중국 실전 정보 및 주의사항"),
          ],
          rows: [
            [
              t4("Electricity & plugs", "电压与插头", "電圧・コンセント", "전압 및 플러그"),
              t4(
                "220V, 50Hz. Wall sockets accept Type A (two flat parallel pins) and Type I (three angled flat pins). Phone/laptop chargers are dual-voltage (100–240V) and work fine, but US/Japan 110V single-voltage hair tools (curling irons, straighteners, hair dryers) will smoke and burn out instantly!",
                "220V、50Hz，插座兼容 A 型（两脚扁插）和 I 型（三脚斜插）。手机和电脑充电器通常支持 100–240V 宽电压可直插，但美国/日本购买的 110V 单电压卷发棒、直发夹或吹风机插上会瞬间冒烟烧毁！",
                "220V／50Hz。壁コンセントはAタイプ（平行2ピン）とIタイプ（ハの字3ピン）に対応。スマホ・PCの充電器は100〜240V対応でそのまま使えますが、日本・米国製の100〜110V専用ドライヤーやヘアアイロンは一瞬で故障・発煙します。",
                "220V, 50Hz이며 A타입(11자 2핀)과 I타입(삼발이) 플러그를 지원합니다. 휴대폰·노트북 충전기(100~240V 프리볼트)는 바로 쓸 수 있지만, 미국·일본산 110V 전용 고데기·드라이기는 꽂자마자 타 버립니다."
              ),
            ],
            [
              t4("Tap water", "自来水与饮水", "水道水・飲料水", "수돗물 및 식수"),
              t4(
                "Do not drink tap water straight from the faucet. Drink bottled water (¥2–3 everywhere) or use the free 100°C boiling-water dispensers at hotels, airports and high-speed trains.",
                "不要直接生饮自来水。请喝瓶装水（随处 2–3 元），或使用酒店、机场和高铁车厢内免费提供的 100°C 开水机。",
                "水道水の生飲はNGです。どこでも2〜3元で買えるミネラルウォーターを飲むか、ホテル・空港・高速鉄道に備え付けの無料熱湯サーバー（100℃）を利用しましょう。",
                "수돗물은 그대로 마시지 마세요. 어디서나 2~3위안에 살 수 있는 생수를 마시거나, 호텔·공항·고속열차에 비치된 무료 100℃ 온수기를 이용하세요."
              ),
            ],
            [
              t4("Tipping", "小费习惯", "チップ文化", "팁 문화"),
              t4(
                "No tipping culture. Restaurants, taxis, bars and hotel staff do not expect tips — leaving cash on the table may cause staff to chase you down to return it.",
                "中国没有小费文化。餐厅、出租车、酒吧和酒店员工均不收小费——把现金留在桌上，服务员可能会追出来还给你。",
                "中国にチップの習慣はありません。レストラン・タクシー・バー・ホテルいずれも不要で、テーブルに現金を残すと忘れ物と思って店員が追いかけて返してくれることがあります。",
                "중국에는 팁 문화가 없습니다. 식당, 택시, 바, 호텔 직원 모두 팁을 기대하지 않으며, 테이블에 현금을 두고 나오면 놓고 간 줄 알고 직원이 쫓아와 돌려줍니다."
              ),
            ],
            [
              t4("Time zone", "时区", "タイムゾーン", "시간대"),
              t4(
                "All of China runs on one single time zone: Beijing Standard Time (UTC+8), with no Daylight Saving Time.",
                "全中国统一使用一个时区：北京时间（UTC+8），不实行夏令时。",
                "中国全土が北京標準時（UTC+8、日本時間−1時間）の単一タイムゾーンです。サマータイムはありません。",
                "중국 전역은 서머타임 없이 단일 시간대인 베이징 표준시(UTC+8, 한국보다 1시간 느림)를 사용합니다."
              ),
            ],
            [
              t4("Toilets & tissues", "公共厕所与抽纸", "公衆トイレ・ティッシュ", "공중화장실 및 휴지"),
              t4(
                "Squat toilets are common in older neighborhoods, parks and train stations. Look for the wheelchair-accessible / “Third Restroom” (无障碍/第三卫生间) for a guaranteed Western sit-down toilet and grab bars. Many public restrooms lack toilet paper — always carry pocket tissues.",
                "老城区、公园和车站常见蹲便。认准带轮椅标志的“无障碍/第三卫生间”可确保有西式坐便马桶和扶手。很多公厕不提供厕纸，请务必随身带抽纸。",
                "旧市街・公園・駅ではしゃがみ式トイレが一般的です。車いすマークの「無障碍／第三衛生間」なら手すり付きの洋式便座があります。トイレットペーパーがない場所も多いため、ポケットティッシュを必携してください。",
                "구시가지·공원·기차역에는 재래식 화장실이 흔합니다. 휠체어 표시가 있는 '무장애/제3화장실(无障碍/第三卫生间)'을 이용하면 손잡이가 있는 양변기를 쓸 수 있습니다. 휴지가 없는 곳도 많으니 휴대용 티슈를 꼭 챙기세요."
              ),
            ],
            [
              t4("Smoking", "吸烟规定", "喫煙ルール", "흡연 규정"),
              t4(
                "Indoor smoking is officially banned in Tier-1 cities (Beijing, Shanghai, Shenzhen), though enforcement can be looser in small local restaurants, bars and smaller towns.",
                "一线城市（北京、上海、深圳等）官方禁止室内吸烟，但在部分小型餐馆、酒吧及中小城市执行相对宽松。",
                "北京・上海・深圳などの大都市では屋内禁煙が法律で定められていますが、地元の小さな食堂やバー、地方都市では緩やかな場合もあります。",
                "베이징·상하이·선전 등 1선 도시는 공식적으로 실내 금연이지만, 소규모 로컬 식당이나 바, 중소도시에서는 단속이 느슨한 편입니다."
              ),
            ],
            [
              t4("Toiletries to pack", "建议自带的个护用品", "持参をおすすめする日用品", "미리 챙겨 가면 좋은 개인용품"),
              t4(
                "Applicator tampons and Western-style solid stick deodorant are very hard to find in Chinese convenience stores and supermarkets — pack enough for your entire trip.",
                "中国便利店和超市几乎买不到导管式卫生棉条（Tampons）以及欧美固体止汗香体膏（Stick Deodorant），请在行李中带足全程用量。",
                "アプリケーター付きタンポンやスティック型の制汗剤（デオドラント）は中国のコンビニ・スーパーではほとんど手に入りません。滞在日数分を日本から持参しましょう。",
                "어플리케이터형 탐폰과 스틱형 데오도란트는 중국 편의점·마트에서 구하기 매우 어렵습니다. 여행 기간 동안 쓸 만큼 미리 챙겨 가세요."
              ),
            ],
          ],
        },
      ],
    },
    {
      id: "hotel-foreign-guest",
      heading: t4(
        "Hotel foreign-guest eligibility & front-desk passport check",
        "酒店“外宾资质”避坑与前台扫护照说明",
        "ホテルの「外国人宿泊可否」とフロントでのパスポートスキャン",
        "호텔 외국인 투숙 가능 여부 & 프런트 여권 스캔 안내"
      ),
      blocks: [
        {
          type: "callout",
          tone: "danger",
          title: t4(
            "Critical check before booking budget hotels or guesthouses",
            "订经济型酒店/民宿前必查：是否可接待外宾",
            "格安ホテル・民宿の予約前に必ず「外国人宿泊可」を確認",
            "가성비 호텔·민박 예약 전 필수 확인: 외국인 투숙 가능 여부"
          ),
          text: t4(
            "In China, hotels must hold a foreign-guest registration license to legally host non-Chinese passport holders. While 4–5 star hotels and international chains always accept foreigners, some budget domestic hotels and private apartments do NOT—and international booking sites (Booking/Agoda) do not always filter them out, leading to painful late-night check-in refusals. Always book on Trip.com (which filters foreign-eligible hotels automatically) or confirm “Foreign guests accepted / 可接待外宾” before paying.",
            "中国法律规定只有具备涉外接待资质的酒店才能合法接待持外国护照的旅客。四五星级及国际连锁酒店一般都没问题，但部分国内经济型酒店和民宿并不具备该资质，且 Booking/Agoda 等国际平台未必全部过滤，容易出现深夜到店被拒入住。建议优先在 Trip.com 预订（自动筛选可接待外宾酒店），或下单前务必确认标注“可接待外宾”。",
            "中国では外国人を受け入れるための資格を持つ宿泊施設でないと、外国籍パスポートでのチェックインができません。4〜5つ星や外資系チェーンは問題ありませんが、一部の格安ホテルや民泊は非対応で、BookingやAgodaでも完全に除外されない場合があります。外国人宿泊可を自動判定するTrip.comを使うか、予約前に必ず「外国人宿泊可／可接待外宾」を確認してください。",
            "중국에서는 외국인 등록 자격을 갖춘 숙소만 외국 여권 소지자를 합법적으로 받을 수 있습니다. 4~5성급 및 글로벌 체인은 문제없지만, 일부 저가 로컬 호텔이나 민박은 불가하며 Booking·Agoda에서도 완전히 걸러지지 않아 심야 체크인이 거절될 수 있습니다. 외국인 투숙 가능 숙소를 자동 필터링해 주는 Trip.com을 이용하거나 결제 전 '외국인 투숙 가능(可接待外宾)' 여부를 꼭 확인하세요."
          ),
        },
        {
          type: "callout",
          tone: "info",
          title: t4(
            "Why the hotel front desk scans/photocopies your passport",
            "为什么酒店前台要扫/复印你的护照？",
            "フロントでパスポートをスキャン・コピーする理由",
            "호텔 프런트에서 여권을 스캔·복사하는 이유"
          ),
          text: t4(
            "Don't be alarmed! Under Chinese law, hotels must register foreign guests with the local police system within 24 hours of check-in. Letting the receptionist scan your passport and entry stamp is 100% standard, legal, and protects you—you do NOT need to visit a police station yourself if you stay at a licensed hotel.",
            "请完全放心！按中国法律，酒店必须在外国人入住 24 小时内向公安系统报送住宿登记。前台扫描你的护照和入境章是 100% 正常的法定流程，而且住正规酒店后你就不用自己跑派出所登记了。",
            "ご安心ください。中国の法律により、ホテルは外国人宿泊客の到着から24時間以内に公安システムへ宿泊登記を送る義務があります。フロントでパスポートと入国スタンプをスキャンするのは100%正規の手続きであり、これのおかげで自分で派出所へ出向く必要がなくなります。",
            "걱정하지 않으셔도 됩니다! 중국 법상 호텔은 외국인 체크인 후 24시간 이내에 공안 시스템에 거주등록을 해야 합니다. 프런트에서 여권과 입국 도장을 스캔하는 것은 100% 정상적인 법적 절차이며, 정식 호텔에 머물면 직접 파출소에 갈 필요가 없습니다."
          ),
        },
        { type: "affiliate", id: "tripHotels" },
      ],
    },
    {
      id: "common-scams",
      heading: t4(
        "Common tourist scams to recognize instantly",
        "四大经典涉外旅游骗局识别",
        "一瞬で見抜くべき外国人向け定番ぼったくり4選",
        "바로 알아채야 할 대표적인 관광객 대상 사기 4가지"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "China is one of the safest countries in the world for walking around even late at night, with virtually no mugging or violent street crime. The main things to guard against are non-violent tourist overcharging scams:",
            "中国是全球治安最好的国家之一，即便深夜街头散步也非常安全，几乎没有暴力抢劫。主要只需防范以下几种非暴力宰客套路：",
            "中国は深夜の街歩きでも極めて安全な国のひとつで、強盗や暴力犯罪はほとんどありません。気をつけるべきなのは、以下のような非暴力の観光客向けぼったくり手口です。",
            "중국은 밤늦게 걸어 다녀도 매우 안전한 나라 중 하나로, 노상 강도나 강력 범죄가 거의 없습니다. 주로 아래와 같은 비폭력 바가지 수법만 주의하면 됩니다."
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "Tea ceremony scam: Friendly English-speaking strangers near Tiananmen, Wangfujing, Nanjing Road or the Bund invite you to practice English at a “traditional tea tasting.” The bill arrives at ¥2,000–5,000. Politely decline and walk away.",
              "“茶托”品茶骗局：在天安门、王府井、南京路或外滩附近，热情的英语搭讪者邀请你去体验“传统茶道顺便练英语”，结账时账单高达 2,000–5,000 元。礼貌拒绝并离开即可。",
              "お茶の客引き詐欺（茶托）：天安門・王府井・南京路・外灘周辺で、英語や日本語が堪能な人から「伝統茶道でお茶を飲みながら話そう」と誘われ、会計で2,000〜5,000元を請求される手口です。きっぱり断って立ち去りましょう。",
              "찻집 호객 사기(차퉈): 천안문·왕푸징·난징루·와이탄 인근에서 영어나 한국어로 친절하게 다가와 '전통 다도 체험을 하며 대화하자'고 초대한 뒤 2,000~5,000위안을 청구하는 수법입니다. 정중히 거절하고 바로 자리를 뜨세요."
            ),
            t4(
              "Art student scam: Young people claiming to be art students invite you to see their “final exhibition” nearby, then pressure you to buy mass-produced scrolls at inflated prices.",
              "假“美院学生”画展骗局：自称艺术系学生的年轻人邀你去附近看“毕业画展”，随后软磨硬泡让你高价买下批量印刷的字画。",
              "自称「美大生」の展示会詐欺：美大生を名乗る若者に「近くの卒業制作展を見てほしい」と誘われ、大量印刷の掛け軸を高値で売りつけられる手口です。",
              "가짜 '미대생' 전시회 사기: 미대생이라고 소개하는 젊은이들이 근처 '졸업 전시회'를 보러 가자고 유인한 뒤, 대량 인쇄된 그림을 비싼 값에 강매하는 수법입니다."
            ),
            t4(
              "Fake / unmetered black taxis: Drivers approaching you inside airport or train station arrivals halls quote flat rates 3–5× higher than the meter. Always use the official taxi queue or DiDi inside Alipay.",
              "机场/火车站黑车：在到达大厅内主动拉客的司机往往一口价宰客 3–5 倍。请永远走官方出租车排队区打表，或用支付宝叫滴滴。",
              "空港・駅の白タク：到着ロビー内で声をかけてくる運転手はメーターを使わず通常の3〜5倍の言い値を請求します。必ず公式タクシー乗り場かAlipay内のDiDiを利用してください。",
              "공항·기차역 불법 택시: 입국장 안에서 호객하는 기사들은 미터기 없이 정상 요금의 3~5배를 부릅니다. 반드시 공식 택시 승강장이나 알리페이 내 디디(DiDi)를 이용하세요."
            ),
            t4(
              "Overpriced tourist rickshaws / unlicensed electric tuk-tuks (“laotouche”): Near hutongs or scenic gates, drivers may quote “30” and demand “300”, and solo female travelers have reported uncomfortable encounters in unlicensed enclosed scooters. Always stick to metro, shared bikes, official taxis, or DiDi inside Alipay (and call 12345 if pressured into forced shopping).",
              "高价观光三轮车与无证“老头乐”低速电动车：胡同口或景区门口的非正规三轮/低速电动车不仅常乱要价，还偶有针对独行女性游客的不适骚扰案例。请始终选择地铁、共享单车、正规出租车或支付宝滴滴（遇强制购物立刻拨打 12345）。",
              "ぼったくり観光三輪車・無許可の電動カート（老頭楽）：胡同や観光地入口の非正規三輪車は「30元」と言って後から「300元」を請求するトラブルや、女性一人客への不快な接触事例も報告されています。移動は地下鉄・シェアサイクル・正規タクシー・DiDiに統一し、押し売り等に遭ったら「12345」へ連絡してください。",
              "바가지 관광 삼륜차·무허가 저속 전기차(라오터우러): 후퉁이나 관광지 입구의 무허가 삼륜차는 '30위안'이라 했다가 나중에 '300위안'을 요구하거나, 혼자 여행하는 여성 관광객에게 불쾌한 상황을 유발한 사례도 있습니다. 이동은 지하철·공유자전거·정규 택시·알리페이 디디만 이용하고, 강매 등 피해 시 즉시 12345로 신고하세요."
            ),
          ],
        },
        { type: "ad" },
      ],
    },
    {
      id: "clinics-and-pharmacy",
      heading: t4(
        "International clinics & 7-row OTC pharmacy lookup table",
        "涉外医院与药店 7 大常见症状非处方药对照表",
        "外国人対応クリニック＆薬局でそのまま見せられる7症状別市販薬表",
        "외국인 진료 병원 & 약국에서 바로 보여 주는 7대 증상별 상비약 표"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "For serious illness or injury, go to an international clinic (such as United Family Healthcare / Raffles / Parkway in major cities) or the International Medical Department / VIP Clinic (国际医疗部 / 特需门诊) of a public Tier-3A hospital (公立三甲医院), where English-speaking doctors and international insurance billing are available.",
            "若遇较严重的疾病或外伤，建议前往大城市的国际诊所（如和睦家等），或直接前往公立三甲医院的“国际医疗部 / 特需门诊”，通常配有英语医生并支持国际商保直付或开具英文理赔单据。",
            "重い体調不良やケガの際は、大都市の国際クリニック（和睦家／ラッフルズ／パークウェイなど）か、公立三甲病院の「国際医療部／特需門診」を受診しましょう。英語（一部日本語）対応の医師がおり、海外旅行保険のキャッシュレス決済や保険請求書類の発行にも対応しています。",
            "심한 질병이나 부상 시에는 대도시의 국제 클리닉(허무자/래플스/파크웨이 등)이나 공립 3갑 병원의 '국제의료부 / 특진과(国际医疗部 / 特需门诊)'를 방문하세요. 영어 진료가 가능하며 해외 여행자보험 직불 또는 영문 청구 서류 발급을 지원합니다."
          ),
        },
        {
          type: "p",
          text: t4(
            "For everyday fever, upset stomach, allergies or blisters, walk into any street-corner pharmacy with a green cross sign (大药房) and show the Chinese generic name below:",
            "日常发烧、拉肚子、过敏或磨出水泡，直接走进街边任意亮绿十字灯的大药房，向药师出示下表对应的国家标准中文非处方药通用名即可：",
            "軽い発熱・腹痛・アレルギー・靴擦れなどは、街角の緑の十字看板が目印の薬局（大药房）で、下の中国語一般名を薬剤師に見せれば購入できます。",
            "가벼운 발열, 배탈, 알레르기, 물집 등은 길가의 초록색 십자가 간판 약국(大药房)에 들어가 아래 중국어 일반명을 약사에게 보여 주면 됩니다."
          ),
        },
        {
          type: "table",
          head: [
            t4("Symptom / Western reference", "症状 / 熟悉的欧美药名", "症状／日本の定番薬の目安", "증상 / 익숙한 상비약 참고"),
            t4("Chinese OTC drug to show pharmacist", "给药师看的中文标准药名", "薬剤師に見せる中国語薬名", "약사에게 보여 줄 중국어 약품명"),
            t4("Active ingredient & safety notes", "有效成分与用药提醒", "有効成分と服用の注意点", "유효 성분 및 복용 주의사항"),
          ],
          rows: [
            [
              t4(
                "Fever / Headache / Pain (Advil / Motrin)",
                "发烧 / 头痛 / 止痛（类似 Advil / Motrin）",
                "発熱・頭痛・鎮痛（イブ／ロキソニン系・Advil相当）",
                "발열·두통·진통 (애드빌·부루펜 계열)"
              ),
              "布洛芬缓释胶囊（如芬必得） / 布洛芬片",
              t4(
                "Ibuprofen (0.2 g or 0.3 g). Ask the pharmacist to confirm exact dosage per tablet.",
                "布洛芬（0.2 g 或 0.3 g），请向药师确认每粒剂量与服用间隔。",
                "イブプロフェン（0.2gまたは0.3g）。1錠あたりの含有量と服用間隔を薬剤師に確認してください。",
                "이부프로펜(0.2g 또는 0.3g). 1정당 용량과 복용 간격을 약사에게 확인하세요."
              ),
            ],
            [
              t4(
                "Fever / Cold Pain, stomach-gentle (Tylenol / Panadol)",
                "发烧 / 感冒痛、不伤胃（类似 Tylenol / Panadol）",
                "発熱・風邪の痛み／胃に優しい（タイレノール／カロナール相当）",
                "발열·감기 통증, 위 부담 적음 (타이레놀 계열)"
              ),
              "纯对乙酰氨基酚片（如泰诺林）",
              t4(
                "Acetaminophen / Paracetamol (single-ingredient only). Note: compound cold meds containing pseudoephedrine require passport registration; plain acetaminophen does not!",
                "单一成分对乙酰氨基酚。注意：含伪麻黄碱的复方感冒药需实名登记护照，买纯对乙酰氨基酚片则无需登记。",
                "アセトアミノフェン単剤。プソイドエフェドリン配合の総合感冒薬はパスポート登録が必要ですが、単剤のアセトアミノフェンなら登録不要で買えます。",
                "아세트아미노펜 단일 성분. 슈도에페드린이 포함된 복합 감기약은 여권 등록이 필요하지만, 순수 아세트아미노펜 단일제는 등록 없이 구매할 수 있습니다."
              ),
            ],
            [
              t4(
                "Traveler's Diarrhea / Upset Stomach (Smecta / Imodium)",
                "水土不服 / 腹泻（类似 Smecta / Imodium）",
                "旅行者下痢・お腹の調子（スメクタ／整腸・止瀉）",
                "물갈이·설사·배탈 (스멕타 계열)"
              ),
              "蒙脱石散（思密达） + 口服补液盐 III",
              t4(
                "Montmorillonite Powder (mix 1 sachet in 50 ml warm water) + Oral Rehydration Salts III (electrolytes to prevent dehydration).",
                "蒙脱石散（1 袋兑 50 ml 温水冲服）+ 口服补液盐 III（补充防脱水电解质）。",
                "モンモリロナイト散（1包を50mlのぬるま湯に溶かして服用）＋経口補水塩III（脱水予防の電解質補給）。",
                "몬모릴로나이트 산제(1포를 따뜻한 물 50ml에 타서 복용) + 경구 수분 보충염 III(탈수 예방 전해질)."
              ),
            ],
            [
              t4(
                "Heartburn / Acid Reflux / Spicy Stomach (Tums / Prilosec)",
                "吃辣烧心 / 胃酸胃痛（类似 Tums / Prilosec）",
                "辛い物による胃もたれ・胸やけ・胃酸過多",
                "매운 음식 속쓰림·위산 역류·위통 (개비스콘·제산제 계열)"
              ),
              "铝碳酸镁咀嚼片（达喜） / 奥美拉唑肠溶胶囊",
              t4(
                "Hydrotalcite chewable tablets (fast antacid relief) or Omeprazole.",
                "铝碳酸镁咀嚼片（快速中和胃酸）或奥美拉唑肠溶胶囊。",
                "ハイドロタルサイトチュアブル錠（素早く胃酸を中和）またはオメプラゾール腸溶カプセル。",
                "히드로탈시트 츄어블정(빠른 위산 중화) 또는 오메프라졸 장용 캡슐."
              ),
            ],
            [
              t4(
                "Skin Rash / Hay Fever / Hives (Claritin / Zyrtec)",
                "过敏起疹 / 鼻炎打喷嚏（类似 Claritin / Zyrtec）",
                "じんましん・花粉症・アレルギー鼻炎（クラリチン／ジルテック相当）",
                "피부 발진·두드러기·비염 알레르기 (클라리틴·지르텍 계열)"
              ),
              "氯雷他定片（开瑞坦） / 盐酸西替利嗪片",
              t4(
                "Loratadine (10 mg, non-drowsy) or Cetirizine.",
                "氯雷他定（10 mg，不嗜睡）或盐酸西替利嗪。",
                "ロラタジン（10mg・眠くなりにくい）またはセチリジン塩酸塩。",
                "로라타딘(10mg, 졸음 적음) 또는 세티리진 염산염."
              ),
            ],
            [
              t4(
                "Motion Sickness — Bus / Boat (Dramamine)",
                "晕车 / 晕船（类似 Dramamine）",
                "乗り物酔い（バス・船）",
                "멀미 — 버스·배 (멀미약)"
              ),
              "茶苯海明片（乘晕宁） / 晕车贴",
              t4(
                "Dimenhydrinate — take 30 minutes before winding mountain bus rides in Zhangjiajie or Sichuan.",
                "茶苯海明——在张家界或川西坐盘山大巴前 30 分钟服用。",
                "ジメンヒドリナート（張家界や四川の山道バスに乗る30分前に服用）。",
                "디멘히드리네이트 — 장자제나 쓰촨 산악 버스 탑승 30분 전에 복용하세요."
              ),
            ],
            [
              t4(
                "Blisters / Cuts / Sprained Ankle",
                "磨脚水泡 / 擦伤 / 扭伤",
                "靴擦れ・切り傷・捻挫",
                "발 물집·찰과상·발목 접질림"
              ),
              "防水创可贴 + 碘伏消毒棉签 + 扭伤消肿贴膏",
              t4(
                "Waterproof Band-Aids + Povidone-iodine swabs (twist/snap the colored ring tip to let iodine flow down to the opposite cotton head!).",
                "防水创可贴 + 碘伏消毒棉签（注意：掰断带彩环的一端，碘伏才会流到另一头棉球上！）。",
                "防水絆創膏＋ポビドンヨード綿棒（色付きリング側をポキッと折ると反対側の綿球に消毒液が染み込みます）＋湿布。",
                "방수 밴드 + 포비돈 요오드 면봉(색깔 띠가 있는 쪽 끝을 톡 부러뜨리면 반대쪽 솜으로 소독약이 흘러내립니다) + 파스."
              ),
            ],
          ],
        },
        { type: "tool", tool: "rescue-cards" },
        { type: "affiliate", id: "insurance" },
      ],
    },
    {
      id: "emergency-and-passport",
      heading: t4(
        "Emergency numbers & what to do if you lose your passport",
        "紧急电话与护照遗失补办步骤",
        "緊急電話番号＆パスポート紛失時の4ステップ",
        "긴급 전화번호 & 여권 분실 시 대처 4단계"
      ),
      blocks: [
        {
          type: "table",
          head: [
            t4("Number", "号码", "番号", "번호"),
            t4("Service", "用途", "窓口", "용도"),
            t4("Notes", "说明", "補足", "안내"),
          ],
          rows: [
            [
              "110",
              t4("Police", "报警电话", "警察", "경찰 신고"),
              t4("24/7; major cities offer English transfer", "24 小时；大城市支持英语转接", "24時間対応。大都市は英語転送あり", "24시간 운영, 대도시 영어 통역 연결 지원"),
            ],
            [
              "120",
              t4("Ambulance / Medical Emergency", "医疗急救车", "救急車", "구급차 / 응급의료"),
              t4(
                "Ask a local or hotel staff to give the exact Chinese address",
                "建议请路人或酒店员工报中文精准地址",
                "ホテルスタッフや近くの人に中国語住所を伝えてもらうのが確実",
                "호텔 직원이나 주변 현지인에게 정확한 중국어 주소를 전달해 달라고 부탁하세요"
              ),
            ],
            [
              "119",
              t4("Fire", "火警电话", "消防・火災", "화재 신고"),
              t4("24/7 fire and rescue", "24 小时消防救援", "24時間消防・救助", "24시간 소방 및 구조"),
            ],
            [
              "122",
              t4("Traffic Accident", "交通事故报警", "交通事故", "교통사고 신고"),
              t4("Road accidents and highway emergencies", "道路交通事故与高速求助", "一般道・高速道路の事故対応", "도로 교통사고 및 고속도로 긴급 지원"),
            ],
            [
              "12345",
              t4("Mayor's Citizen & Tourist Hotline", "政务服务便民热线", "市民・観光総合ホットライン", "시정·관광 민원 핫라인"),
              t4(
                "24/7 multilingual help for tourist complaints & local info",
                "24 小时多语种服务，处理旅游纠纷与本地咨询",
                "24時間多言語対応。観光トラブルや苦情相談に有効",
                "24시간 다국어 지원, 관광 분쟁 및 현지 민원 상담"
              ),
            ],
            [
              "12367",
              t4("National Immigration Administration (NIA)", "国家移民管理局热线", "国家移民管理局ホットライン", "국가이민관리국 핫라인"),
              t4(
                "24/7 multilingual support for visa, transit & hotel registration",
                "24 小时多语种服务，解答签证、过境与住宿登记问题",
                "24時間多言語対応。ビザ・乗継免除・ホテル登記の相談",
                "24시간 다국어 지원, 비자·경유·숙소 등록 문의"
              ),
            ],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: t4(
            "What actually happens when you call 120 (China Ambulance / ER)",
            "真正拨打 120 急救电话后会发生什么？",
            "中国で120番（救急車）を呼んだときの実際の流れ",
            "중국에서 120(구급차)을 부르면 실제로 어떻게 진행되나요?"
          ),
          text: t4(
            "1) Operators mostly speak Mandarin—hand the phone to hotel staff or a local passerby, or clearly state your saved Chinese hotel address. 2) The ambulance takes you to the nearest public hospital ER (bring your physical passport). 3) Public ERs triage urgent cases first, then ask you to register and pay a modest upfront deposit (usually ¥100–500 via Alipay/WeChat/card). 4) Ask for stamped official receipts (发票) and medical records so your travel insurance reimburses you.",
            "1）120 接线员主要说普通话——直接把手机递给酒店前台或身边路人，或报出提前存好的中文酒店地址。2）救护车会送往最近公立医院急诊科（务必带上护照原件）。3）急诊先分诊抢救，再凭护照挂号并先交少量押金（通常 100–500 元，支持支付宝/微信/刷卡）。4）离院时务必保留医院盖章的正式发票和病历，方便回国找旅行险全额理赔。",
            "1）オペレーターは基本中国語のため、ホテルスタッフや通行人に電話を渡すか、保存しておいたホテルの中国語住所を伝えます。2）最寄りの公立病院の救急外来へ搬送されます（パスポート原本を持参）。3）緊急度に応じてトリアージ後、受付と少額のデポジット支払い（通常100〜500元、Alipay/WeChat/カード可）を行います。4）帰国後の保険請求のため、病院印のある公式領収書（发票）と診断書を必ず受け取ってください。",
            "1) 상담원은 대부분 중국어만 사용하므로 호텔 직원이나 주변 행인에게 전화를 건네거나 저장해 둔 중국어 호텔 주소를 알려 주세요. 2) 구급차는 가장 가까운 공립병원 응급실로 이송합니다(여권 원본 필수). 3) 응급 처치 후 여권으로 접수하고 소액 보증금(보통 100~500위안, 알리페이·위챗·카드 가능)을 결제합니다. 4) 여행자보험 청구를 위해 병원 도장이 찍힌 공식 영수증(发票)과 진료기록을 꼭 챙기세요."
          ),
        },
        {
          type: "p",
          text: t4(
            "If your passport is lost or stolen in China, follow these four steps in exact order (keep a photo of your passport bio page and entry stamp on your phone before you travel):",
            "如果不幸在中国遗失或被盗护照，请严格按以下 4 步处理（出发前务必在手机里存好护照资料页和入境章照片）：",
            "万が一中国でパスポートを紛失・盗難に遭った場合は、必ず次の4ステップを順番どおりに進めてください（出発前に顔写真ページと入国スタンプの写真をスマホに保存しておきましょう）。",
            "중국에서 여권을 분실하거나 도난당했다면 반드시 아래 4단계를 순서대로 진행하세요(출발 전 여권 신원정보면과 입국 도장 사진을 휴대폰에 저장해 두세요)."
          ),
        },
        {
          type: "steps",
          items: [
            t4(
              "Report the loss immediately at the nearest local police station (派出所) where it went missing to obtain a Police Receipt of Report (报案回执).",
              "立刻前往遗失地最近的辖区派出所报案，领取《报案回执》。",
              "紛失場所を管轄する最寄りの派出所へ直ちに届け出て、「報案回執（盗難・紛失届受理票）」を受け取ります。",
              "분실 장소 관할 최인근 파출소에 즉시 신고해 '신고 접수증(报案回执)'을 발급받습니다."
            ),
            t4(
              "Take the Police Receipt, passport photos and your Temporary Residence Registration slip (from your hotel) to the city's Exit-Entry Administration Bureau (出入境管理局) to get a Confirmation of Reporting Loss of Passport (护照报失证明).",
              "携带《报案回执》、证件照及酒店出具的《临时住宿登记表》，前往当地市级出入境管理局开具《护照报失证明》。",
              "報案回執・証明写真・ホテル発行の「臨時宿泊登記表」を持参し、市の出入境管理局で「護照報失証明（パスポート紛失証明書）」を発行してもらいます。",
              "신고 접수증, 증명사진, 호텔에서 발급받은 '임시거주등록표'를 지참해 해당 시의 출입경관리국에서 '여권 분실 증명서(护照报失证明)'를 발급받습니다."
            ),
            t4(
              "Visit your country's embassy or consulate in China to apply for an emergency travel document or replacement passport.",
              "持报失证明前往本国驻华大使馆或领事馆申办紧急旅行证或补发新护照。",
              "紛失証明書を持って在中国の自国大使館・領事館へ行き、帰国のための渡航書または新規パスポートを申請します。",
              "여권 분실 증명서를 가지고 주중 자국 대사관 또는 영사관에 방문해 긴급여권(여행증명서) 또는 새 여권을 신청합니다."
            ),
            t4(
              "Return to the local Exit-Entry Administration Bureau with your new passport/travel document to get a replacement stay/exit visa before heading to the airport — you cannot clear exit immigration without it.",
              "拿到新护照或旅行证后，必须再次返回当地出入境管理局补办停留/出境签证，之后才能合法出境登机。",
              "新しいパスポートまたは渡航書を受け取ったら、空港へ向かう前に再度現地の出入境管理局へ戻り、滞在・出国ビザを取得してください。これがないと出国審査を通過できません。",
              "새 여권이나 긴급여권을 수령한 뒤에는 반드시 다시 현지 출입경관리국에 방문해 체류·출국 비자를 발급받아야 합니다. 이것이 없으면 공항 출국심사를 통과할 수 없습니다."
            ),
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "Is China safe for solo female travelers?",
        "女性独自去中国旅游安全吗？",
        "女性の中国ひとり旅は安全ですか？",
        "여성 혼자 중국 여행을 가도 안전한가요?"
      ),
      a: t4(
        "Yes — China is widely regarded as one of the safest destinations in the world for solo travelers, including at night in major cities. Normal common sense still applies for tourist overcharging scams and keeping valuables zipped in crowded subways.",
        "非常安全。中国被公认为全球最适合独行旅客（包括女性夜行）的目的地之一。只需保持常规警惕，防范景区搭讪宰客并在拥挤地铁里拉好包拉链即可。",
        "はい、非常に安全です。中国は大都市の夜間を含め、女性の一人旅でも世界で最も安全な旅行先のひとつとされています。観光地での客引きぼったくりや、満員地下鉄でのスリ対策など基本的な注意だけ心がければ安心です。",
        "네, 매우 안전합니다. 중국은 대도시 야간 이동을 포함해 여성 혼자 여행하기에도 세계에서 손꼽힐 만큼 치안이 좋은 여행지입니다. 관광지 호객 바가지나 혼잡한 지하철 소매치기 등 기본적인 주의만 기울이면 됩니다."
      ),
    },
    {
      q: t4(
        "Can I bring my US Dyson Airwrap or hair straightener to China?",
        "能把美国买的戴森卷发棒或直发夹带到中国用吗？",
        "日本や米国で買ったダイソンのエアラップやヘアアイロンは中国で使えますか？",
        "미국이나 일본에서 산 다이슨 에어랩·고데기를 중국에서 써도 되나요?"
      ),
      a: t4(
        "No. US and Japanese hair styling tools are single-voltage 110–120V. Plugging them into China's 220V outlets — even with a plug adapter — will instantly damage or burn them out. Use the hotel hair dryer or buy a dual-voltage travel tool.",
        "不可以。美国和日本版的美发电器多为 110–120V 单电压，哪怕套了插头转换器，插进中国 220V 插座也会瞬间烧毁。请使用酒店吹风机或购买 100–240V 宽电压旅行款。",
        "いいえ。日本・米国仕様のヘアケア家電の多くは100〜120V専用のため、変換プラグを使っても中国の220Vコンセントに差すと一瞬で故障・発煙します。ホテル備え付けのドライヤーを使うか、100〜240V対応の海外兼用モデルをお持ちください。",
        "아니요. 미국·일본용 헤어 기기는 대부분 110~120V 단일 전압이라 플러그 어댑터를 껴도 중국 220V 콘센트에 꽂는 순간 고장 나거나 타 버립니다. 호텔 드라이기를 쓰거나 100~240V 프리볼트 여행용 제품을 챙기세요."
      ),
    },
    {
      q: t4(
        "Why did a Chinese pharmacy ask for my passport when I bought cold medicine?",
        "为什么在中国药店买感冒药时要登记我的护照？",
        "中国の薬局で風邪薬を買おうとしたらパスポートを求められたのはなぜですか？",
        "중국 약국에서 감기약을 살 때 왜 여권을 요구하나요?"
      ),
      a: t4(
        "Under Chinese drug regulations, compound cold medications containing pseudoephedrine (伪麻黄碱) require ID/passport registration at purchase. If you only need fever or pain relief, ask for plain single-ingredient acetaminophen (纯对乙酰氨基酚片) or ibuprofen (布洛芬), which do not require registration.",
        "根据中国药品监管规定，购买含伪麻黄碱的复方感冒药需实名登记证件。如果只需要退烧止痛，直接买单一成分的纯对乙酰氨基酚片或布洛芬，无需登记护照。",
        "中国の医薬品規制により、プソイドエフェドリン（伪麻黄碱）配合の総合感冒薬を購入する際は身分証・パスポートの実名登録が義務付けられています。解熱・鎮痛だけが目的なら、単剤のアセトアミノフェン（纯对乙酰氨基酚片）やイブプロフェン（布洛芬）を選べば登録不要です。",
        "중국 의약품 규정에 따라 슈도에페드린(伪麻黄碱) 성분이 포함된 복합 감기약 구매 시 신분증·여권 실명 등록이 의무입니다. 해열·진통만 필요하다면 단일 성분인 순수 아세트아미노펜(纯对乙酰氨基酚片)이나 이부프로펜(布洛芬)을 달라고 하면 여권 등록 없이 살 수 있습니다."
      ),
    },
    {
      q: t4(
        "Do I need travel medical insurance for China?",
        "去中国旅游需要买旅行医疗保险吗？",
        "中国旅行に海外旅行医療保険は必要ですか？",
        "중국 여행 갈 때 해외 여행자 의료보험이 필요한가요?"
      ),
      a: t4(
        "Strongly recommended. While public Chinese hospitals are affordable, international clinics and Tier-3A hospital International Medical Departments charge Western-level fees and usually require upfront payment or direct-billing travel insurance.",
        "强烈建议购买。虽然中国公立医院普通门诊价格低廉，但涉外诊所和三甲医院国际医疗部收费接近欧美水平，通常需要垫付或使用支持直付的国际旅行医疗险。",
        "強くおすすめします。公立病院の一般外来は安価ですが、外国人向けクリニックや三甲病院の国際医療部は欧米並みの診察費がかかり、立替払いまたはキャッシュレス対応の海外旅行保険が求められます。",
        "강력히 권장합니다. 중국 공립병원 일반 외래는 저렴하지만, 외국인 클리닉이나 3갑 병원 국제의료부는 서구권 수준의 진료비가 나오며 선결제나 직불 지원 여행자보험이 필요한 경우가 많습니다."
      ),
    },
  ],
  related: ["arrival-immigration", "when-to-go", "food-ordering-allergies", "essential-apps"],
};

export default guide;
