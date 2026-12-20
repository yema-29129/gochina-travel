import { t4 } from "@/lib/i18n";
import type { City } from "@/data/types";

/**
 * First-timer city guides. Sources: chapter 2 (12 entry airports), chapter 6 (ticket release table),
 * chapter 1 (240-hour transit province boundaries) and city wireframe 3.
 * zh must stay a 1:1 translation of en.
 */
export const CITIES: City[] = [
  /* ------------------------------------------------------------------ BEIJING */
  {
    id: "beijing",
    name: t4("Beijing", "北京", "北京", "베이징"),
    zh: "北京",
    province: t4("Capital · Beijing Municipality", "首都 · 北京市", "首都・北京市", "수도 · 베이징시"),
    image: "https://images.unsplash.com/photo-1599571234909-29ed5d1321d6?auto=format&fit=crop&w=1400&q=80",
    summary: t4(
      "China's capital: the Forbidden City, the Great Wall, hutong alleys and Peking duck. Tickets open 7 days ahead and you need your passport everywhere.",
      "中国的首都：故宫、长城、胡同和北京烤鸭。门票提前 7 天开放预约，而且到哪儿都需要护照。",
      "中国の首都・北京。故宮、万里の長城、胡同の路地歩き、北京ダックと王道スポットが凝縮。入場券は7日前から予約開始、どこへ行くにもパスポート必携です。",
      "중국의 수도 베이징: 자금성, 만리장성, 후퉁 골목과 베이징덕의 도시. 입장권은 7일 전 예약이 열리며 어디를 가든 여권 지참이 필수입니다."
    ),
    seoTitle: t4(
      "Beijing First-Timer Survival Guide (2026): Tickets, Airports & Metro",
      "北京首访生存指南（2026）：门票、机场与地铁",
      "北京はじめての観光サバイバルガイド（2026）：チケット予約・空港アクセス・地下鉄",
      "베이징 첫 방문 생존 가이드(2026): 입장권 예약, 공항 이동 & 지하철"
    ),
    bestTime: t4("Apr–May, Sep–Oct", "4–5 月、9–10 月", "4〜5月、9〜10月", "봄·가을"),
    days: t4("3–4 days", "3–4 天", "3〜4日間", "3~4일"),
    budget: t4("¥500–900 / day", "每天 ¥500–900", "1日 ¥500〜900", "하루 ¥500~900"),
    difficulty: 2,
    tapCardOnMetro: true,
    airports: [
      {
        code: "PEK",
        name: t4("Beijing Capital International Airport", "北京首都国际机场", "北京首都国際空港", "베이징 서우두 국제공항"),
        distance: t4("About 28 km (35–50 min)", "约 28 公里（35–50 分钟）", "約28km（35〜50分）", "약 28km(35~50분)"),
        transfer: t4(
          "Capital Airport Express: ¥25, and the gates accept a foreign Visa/Mastercard tapped directly. 20 minutes to Sanyuanqiao / Dongzhimen, then change to the metro for Sanlitun or Wangfujing. Taxi to inside the 2nd Ring Road about ¥100–130.",
          "首都机场线：票价 ¥25，闸机支持直接拍境外 Visa/Mastercard 实体卡。20 分钟直达三元桥/东直门，再换乘地铁去三里屯或王府井。打车进二环约 ¥100–130。",
          "首都空港線（エアポートエクスプレス）：運賃¥25、改札で海外Visa/Mastercardのタッチ決済に対応。三元橋・東直門まで20分で、地下鉄に乗り換えて三里屯や王府井へ。二環路内までタクシーなら約¥100〜130。",
          "수도공항선(공항철도): 요금 ¥25, 개찰구에서 해외 Visa/Mastercard 실물 카드 태그 탑승 가능. 싼위안차오/둥즈먼까지 20분 소요 후 지하철로 환승해 싼리툰·왕푸징 이동. 2환 내 택시는 약 ¥100~130."
        ),
        trap: t4(
          "Help desk: the T3 and T2 international arrivals exits both have a “Beijing Service” counter for international travelers — SIM cards, cash withdrawal with foreign cards and the Beijing transport card (BEIJING PASS) in one place.",
          "求助柜台：T3 和 T2 国际到达出口均设有“北京服务（Beijing Service）”国际旅客柜台，一站式办理电话卡、外卡取现和北京一卡通（BEIJING PASS）。",
          "案内カウンター：T3・T2の国際線到着出口に訪中客向け「北京サービス（Beijing Service）」を設置。SIMカード購入、海外カードでの現金引き出し、北京交通カード（BEIJING PASS）まで一括で手続きできます。",
          "안내 데스크: T3·T2 국제선 도착 출구에 외국인 전용 ‘베이징 서비스(Beijing Service)’ 카운터가 있어 유심 개통, 해외카드 현금 인출, 베이징 교통카드(BEIJING PASS) 발급을 한 번에 해결할 수 있습니다."
        ),
      },
      {
        code: "PKX",
        name: t4("Beijing Daxing International Airport", "北京大兴国际机场", "北京大興国際空港", "베이징 다싱 국제공항"),
        distance: t4("About 50 km (45–65 min)", "约 50 公里（45–65 分钟）", "約50km（45〜65分）", "약 50km(45~65분)"),
        transfer: t4(
          "① Daxing Airport Express metro: 19 minutes to Caoqiao (¥35, foreign cards can be tapped), then change to Line 19 / Line 10. ② Beijing–Xiong'an intercity high-speed train: from under the airport to Beijing West Station in only 28 minutes. ③ Taxi to Wangfujing / the Forbidden City area is far, about ¥160–220.",
          "① 大兴机场线地铁：19 分钟到草桥站（票价 ¥35，支持拍外卡），再换乘 19 号线/10 号线进城。② 京雄城际高铁：从机场地下直接坐高铁到北京西站仅 28 分钟。③ 打车去王府井/故宫周边较远，约 ¥160–220。",
          "①大興空港線：草橋駅まで19分（¥35、海外カードタッチ対応）、19号線・10号線へ乗換。②京雄都市間高速鉄道：空港地下から北京西駅までわずか28分。③王府井・故宮周辺へのタクシーは距離があり約¥160〜220。",
          "① 다싱공항선 지하철: 차오차오역까지 19분(¥35, 해외카드 태그 가능), 19호선·10호선 환승. ② 징슝 고속열차: 공항 지하에서 베이징서역까지 단 28분. ③ 왕푸징·자금성 일대 택시는 거리가 멀어 약 ¥160~220."
        ),
        trap: t4(
          "The new “starfish” airport with brand-new facilities. If you land after 23:00 the metro has stopped — book a Trip.com meet-and-greet pickup in advance (about USD 30) instead of queuing for a taxi at night.",
          "海星造型的新机场，设施极新。如果 23:00 后落地，地铁已停运——请提前预订 Trip.com 举牌接机（约 30 美元），免去夜间排长队等出租车。",
          "ヒトデ型の最新鋭空港で設備もピカピカ。23:00以降に到着すると地下鉄は終電後なので、深夜のタクシー行列を避けるためTrip.comのネームボード送迎（約30ドル）を事前予約しておくと安心です。",
          "불가사리 모양의 신식 공항으로 시설이 매우 쾌적합니다. 23:00 이후 도착하면 지하철이 끊기므로, 밤늦게 택시 줄을 서지 말고 트립닷컴 피켓 픽업(약 30달러)을 미리 예약하세요."
        ),
      },
    ],
    neighborhoods: [
      {
        name: t4("Wangfujing / Dongcheng", "王府井 / 东城", "王府井・東城区", "왕푸징 / 둥청구"),
        zh: "王府井",
        goodFor: t4(
          "First-timers: walk to the Forbidden City and Tiananmen, big international hotels, Metro Line 1.",
          "首次来访者：步行可达故宫和天安门，大型国际酒店多，地铁 1 号线。",
          "北京ビギナーに最適：故宮や天安門へ徒歩圏内。外資系ホテルが多く、地下鉄1号線で移動も快適。",
          "첫 방문객 추천: 자금성·천안문 도보 이동 가능, 대형 글로벌 호텔 밀집, 지하철 1호선 이용 편리."
        ),
      },
      {
        name: t4("Qianmen / Dashilan", "前门 / 大栅栏", "前門・大柵欄", "첸먼 / 다스란"),
        zh: "前门",
        goodFor: t4(
          "Hutong atmosphere and courtyard hotels, south of Tiananmen Square, good value.",
          "胡同氛围和四合院酒店，位于天安门广场以南，性价比高。",
          "天安門広場の南側。胡同の風情が残る四合院ホテルが多く、コスパ重視派にもおすすめ。",
          "천안문 광장 남쪽. 후퉁 정취와 사합원 호텔을 즐길 수 있으며 가성비가 좋습니다."
        ),
      },
      {
        name: t4("Sanlitun / Chaoyang", "三里屯 / 朝阳", "三里屯・朝陽区", "싼리툰 / 차오양구"),
        zh: "三里屯",
        goodFor: t4(
          "Nightlife, Western food and embassies; easy from Capital Airport via Dongzhimen / Sanyuanqiao.",
          "夜生活、西餐和使馆区；从首都机场经东直门/三元桥过来很方便。",
          "ナイトライフ・洋食・大使館が集まるおしゃれエリア。首都空港から東直門・三元橋経由でアクセス抜群。",
          "나이트라이프, 양식당, 대사관 밀집 지역. 서우두 공항에서 둥즈먼·싼위안차오 경유로 접근성이 좋습니다."
        ),
      },
    ],
    attractions: [
      {
        name: t4("Forbidden City (Palace Museum)", "故宫博物院", "故宮博物院（紫禁城）", "자금성(고궁박물원)"),
        zh: "故宫博物院",
        ticket: t4("¥60 (peak season) / ¥40 (off season)", "¥60（旺季）/ ¥40（淡季）", "¥60（繁忙期）/ ¥40（閑散期）", "¥60(성수기) / ¥40(비수기)"),
        booking: t4(
          "Opens 7 days ahead at 20:00 Beijing time. Closed every Monday (except public holidays). No tickets at the gate.",
          "提前 7 天北京时间晚上 20:00 准时开抢。每周一闭馆（法定节假日除外）。现场绝对无票。",
          "訪問7日前の北京時間20:00に予約開始。毎週月曜休館（祝日除く）。当日券の現地販売はありません。",
          "방문 7일 전 베이징 시간 20:00 오픈. 매주 월요일 휴관(공휴일 제외). 현장 발권 불가."
        ),
        time: t4("3–4 h", "3–4 小时", "3〜4時間", "3~4시간"),
        tip: t4(
          "Book with your passport number on the official multilingual website. Sold out? Buy a licensed English half-day tour that includes the ticket. You must enter from the south through the Meridian Gate (午门); cars cannot drive to it — book the Tiananmen area first or walk round via Donghuamen.",
          "可在故宫官方多语种网站凭护照号实名抢票。抢不到？买包含故宫门票的正规英语半日团。必须从南门午门进入；不能开车直接到午门——须先预约天安门地区或从东华门绕行步行前往。",
          "公式多言語サイトからパスポート番号で予約可能。完売時はチケット付きの正規英語半日ツアーを利用。入場は南側の午門からのみで車は横付け不可のため、天安門エリアを事前予約するか東華門から歩いて回り込みます。",
          "공식 다국어 웹사이트에서 여권번호로 실명 예약하세요. 매진 시 입장권 포함 정식 영어 반일 투어를 이용하는 게 방법입니다. 남쪽 오문(午门)으로만 입장 가능하며 차량 진입 불가하므로 천안문 구역을 미리 예약하거나 둥화먼으로 돌아서 걸어가야 합니다."
        ),
      },
      {
        name: t4("Tiananmen Square & flag-raising", "天安门广场与升旗", "天安門広場・国旗掲揚式", "천안문 광장 & 국기 게양식"),
        zh: "天安门广场",
        ticket: t4("Free (time-slot booking)", "免费（预约时段票）", "無料（時間帯予約制）", "무료(시간대 사전 예약)"),
        booking: t4(
          "Book 1–7 days ahead — you must book at least 1 day before. Open all year.",
          "可提前 1–7 天预约——必须至少提前 1 天预约。全年开放。",
          "1〜7日前に要予約（遅くとも前日まで）。年中無休。",
          "방문 1~7일 전 예약(최소 하루 전 필수). 연중무휴."
        ),
        time: t4("1 h", "1 小时", "約1時間", "1시간"),
        tip: t4(
          "Even if you only want to walk onto the square to see the Monument to the People's Heroes or photograph the Tiananmen Gate, you need a free time-slot booking — without it you cannot pass the security check.",
          "哪怕你只想走到广场上看一眼人民英雄纪念碑或拍天安门城楼正面，也必须提前预约免费时段票——否则连安检口都进不去。",
          "人民英雄記念碑を見たり天安門城楼の写真を撮るだけでも無料の時間帯予約が必須。予約なしでは保安検査を通過できません。",
          "광장에서 인민영웅기념비를 보거나 천안문 성루 사진만 찍으려 해도 무료 시간대 예약이 필수입니다. 예약 없이는 보안검색대를 통과할 수 없습니다."
        ),
      },
      {
        name: t4("National Museum of China", "中国国家博物馆", "中国国家博物館", "중국국가박물관"),
        zh: "中国国家博物馆",
        ticket: t4("Free", "免费", "無料", "무료"),
        booking: t4("Opens 7 days ahead at 17:00. Closed every Monday.", "提前 7 天下午 17:00 放票。每周一闭馆。", "7日前の17:00に予約開始。毎週月曜休館。", "7일 전 17:00 예약 오픈. 매주 월요일 휴관."),
        time: t4("2–3 h", "2–3 小时", "2〜3時間", "2~3시간"),
        tip: t4(
          "Free but harder to get than the Forbidden City. There is an English booking page / email channel for international visitors — book the second tickets open.",
          "免费但比故宫还难抢。设有面向国际游客的英文预约网页/邮箱通道——务必准点抢票。",
          "無料ながら故宮以上の争奪戦。外国人向けの英語予約ページ・メール窓口があるため、受付開始と同時に予約しましょう。",
          "무료지만 자금성보다 예약이 더 치열합니다. 외국인 전용 영어 예약 페이지/이메일 채널이 있으니 오픈 정각에 맞춰 신청하세요."
        ),
      },
      {
        name: t4("Mutianyu Great Wall (or Badaling)", "慕田峪长城（或八达岭）", "慕田峪長城（または八達嶺）", "무톈위 만리장성(또는 바다링)"),
        zh: "慕田峪长城",
        ticket: t4("¥40 + cable car ¥100–140", "¥40 + 缆车 ¥100–140", "¥40＋ロープウェイ ¥100〜140", "¥40 + 케이블카 ¥100~140"),
        booking: t4("Tickets available 1–10 days ahead, usually not sold out. Open all year.", "提前 1–10 天随时有余票。全年开放。", "1〜10日前から予約可能で、ほぼ売り切れなし。年中無休。", "1~10일 전 여유롭게 예약 가능. 연중무휴."),
        time: t4("Half day", "半天", "半日", "반나절"),
        tip: t4(
          "Choose Mutianyu over Badaling: more foreign visitors, less commercial, take the cable car up and the toboggan slide down. Go early.",
          "推荐去慕田峪而非八达岭：外国游客比例高、商业化适度，可坐缆车上山再坐旱地雪橇滑道下来。尽早出发。",
          "八達嶺より慕田峪がおすすめ。外国人観光客が多く落ち着いた雰囲気で、登りはロープウェイ、下りはスライダー（トボガン）が爽快。早朝出発がベスト。",
          "바다링보다 무톈위 추천: 외국인 비율이 높고 덜 상업적이며, 케이블카로 올라가 터보건 슬라이드로 내려오는 재미가 쏠쏠합니다. 아침 일찍 출발하세요."
        ),
      },
      {
        name: t4("Temple of Heaven", "天坛公园", "天壇公園", "천단공원"),
        zh: "天坛公园",
        ticket: t4("¥34 combo", "联票 ¥34", "共通券 ¥34", "통합권 ¥34"),
        booking: t4("Real-name ticket with passport; buy online or at the gate on the day.", "凭护照实名购票；可当天网上或现场购买。", "パスポート提示で実名購入。当日オンラインまたは窓口で購入可。", "여권 제시 실명 발권. 당일 온라인 또는 현장 구매 가능."),
        time: t4("2 h", "2 小时", "約2時間", "2시간"),
        tip: t4("Arrive before 8 AM to see locals doing tai chi.", "早上 8 点前到，可以看到当地人打太极。", "朝8時前に行くと、太極拳に励む地元市民の朝の風景に出会えます。", "오전 8시 전에 가면 현지인들이 태극권을 수련하는 풍경을 볼 수 있습니다."),
      },
      {
        name: t4("Summer Palace", "颐和园", "頤和園", "이화원"),
        zh: "颐和园",
        ticket: t4("¥60 combo", "联票 ¥60", "共通券 ¥60", "통합권 ¥60"),
        booking: t4("Real-name ticket with passport; buy online or at the gate on the day.", "凭护照实名购票；可当天网上或现场购买。", "パスポート提示で実名購入。当日オンラインまたは窓口で購入可。", "여권 제시 실명 발권. 당일 온라인 또는 현장 구매 가능."),
        time: t4("3 h", "3 小时", "約3時間", "3시간"),
        tip: t4("Take a boat across Kunming Lake.", "坐船横渡昆明湖。", "遊覧船で昆明湖を渡るのがおすすめ。", "유람선을 타고 쿤밍호를 건너보세요."),
      },
      {
        name: t4("Hutongs (Gulou / Nanluoguxiang)", "胡同（鼓楼 / 南锣鼓巷）", "胡同（鼓楼・南鑼鼓巷）", "후퉁(구러우 / 난뤄구샹)"),
        zh: "南锣鼓巷 · 鼓楼",
        ticket: t4("Free", "免费", "無料", "무료"),
        booking: t4("No booking needed.", "无需预约。", "予約不要。", "예약 불필요."),
        time: t4("2 h", "2 小时", "約2時間", "2시간"),
        tip: t4(
          "Ride a shared bike (scan with Alipay) through the side alleys. Street snacks like candied haws are often paid by personal QR code, which foreign cards cannot pay — carry small cash.",
          "用支付宝扫共享单车穿行小巷。糖葫芦等街头小吃常用个人收款码收款，外卡无法支付——请带零钱。",
          "アリペイでシェアサイクルを借りて路地裏を巡るのが楽しい。サンザシ飴などの屋台は個人用QRが多く海外カード非対応のことがあるため、小額の現金を携帯しておくと安心。",
          "알리페이로 공유자전거를 빌려 골목 사이사이를 누벼보세요. 탕후루 등 길거리 간식은 개인 QR 결제가 많아 해외카드가 안 될 수 있으니 소액 현금을 챙기세요."
        ),
      },
    ],
    food: [
      { name: t4("Peking Roast Duck", "北京烤鸭", "北京ダック", "베이징덕(북경오리)"), zh: "北京烤鸭", pinyin: "Běijīng kǎoyā", price: "¥150–300", note: t4("Wrapped in pancakes with scallion and sweet bean sauce. A big bill: bills over ¥200 paid with a foreign card in Alipay carry a 3% fee — use a zero-fee card or split the bill.", "用薄饼卷葱丝和甜面酱。账单金额大：用绑定外卡的支付宝付款超过 ¥200 会收 3% 手续费——请用零手续费卡或分开付款。", "薄餅にネギと甜麺醤を巻いて頬張る名物。会計が大きくなりやすく、アリペイ連携の海外カードは1回¥200超で3%手数料がかかるため、手数料無料のカードを使うか分割決済がおすすめ。", "전병에 파채와 춘장 소스를 곁들여 싸 먹는 명물. 금액이 커지기 쉬운데 알리페이 해외카드 결제는 건당 ¥200 초과 시 3% 수수료가 붙으므로 분할 결제나 수수료 면제 카드를 활용하세요.") },
      { name: t4("Zhajiang Noodles", "老北京炸酱面", "老北京ジャージャー麺", "라오베이징 자장면"), zh: "老北京炸酱面", pinyin: "Lǎo Běijīng zhájiàngmiàn", price: "¥25–40", note: t4("Noodles with savory fermented soybean paste and fresh vegetables.", "拌有咸香黄豆酱和新鲜菜码的面条。", "コクのある発酵大豆味噌ダレと彩り豊かな生野菜を混ぜて食べる地元麺。", "구수한 발효 콩장 소스와 신선한 채소 고명을 비벼 먹는 베이징식 자장면.") },
      { name: t4("Copper-Pot Lamb Hotpot", "铜锅涮肉", "銅鍋しゃぶしゃぶ（涮羊肉）", "동냄비 양고기 샤부샤부"), zh: "铜锅涮肉", pinyin: "Tóngguō shuànròu", price: "¥100–150", note: t4("Clear broth, paper-thin lamb, sesame dipping sauce.", "清汤锅底、薄切羊肉、芝麻酱蘸料。", "あっさり出汁に極薄ラム肉をくぐらせ、濃厚なごまダレで味わう北京の冬の定番。", "맑은 육수에 얇게 썬 양고기를 데쳐 고소한 참깨 소스에 찍어 먹는 별미.") },
    ],
    gettingAround: [
      t4("Metro covers almost every sight. You can tap a foreign Visa/Mastercard at airport-line gates, or use the Beijing metro QR code in Alipay → Transport.", "地铁几乎覆盖所有景点。机场线闸机可以直接拍境外 Visa/Mastercard，也可以在支付宝 → 出行里使用北京地铁乘车码。", "主要観光地はほぼ地下鉄で網羅。空港線の改札は海外Visa/Mastercardのタッチ決済に対応し、市内線はアリペイの「モビリティ（出行）」で北京地下鉄QRを出すのが簡単。", "주요 관광지 대부분이 지하철로 연결됩니다. 공항선 개찰구는 해외 Visa/Mastercard 태그가 가능하며, 시내 노선은 알리페이 ‘교통(Transport)’의 베이징 지하철 QR이 가장 편합니다."),
      t4("Didi (inside Alipay) works in English. Avoid taxis 7:30–9:30 AM and 5–7:30 PM.", "滴滴（支付宝内）有英文界面。早 7:30–9:30 和晚 5:00–7:30 尽量避免打车。", "アリペイ内の配車アプリ「Didi」は英語対応。朝7:30〜9:30と夕方17:00〜19:30は渋滞が激しいためタクシー利用は避けるのが無難。", "알리페이 내 디디(Didi)는 영어 인터페이스를 지원합니다. 출퇴근 시간(07:30~09:30, 17:00~19:30)에는 극심한 정체로 택시 이용을 피하세요."),
      t4("Carry your passport every day: it is checked at Tiananmen, the Forbidden City, all museums, hotels and train stations.", "每天随身带护照：天安门、故宫、所有博物馆、酒店和火车站都会查验。", "パスポートは毎日必携。天安門、故宮、各種博物館、ホテル、鉄道駅すべてで原本確認があります。", "여권은 매일 챙기세요. 천안문, 자금성, 모든 박물관, 호텔, 기차역에서 실물 여권을 확인합니다."),
      t4("Shared bikes cost about ¥1.5 per ride and are the best way to explore the hutongs.", "共享单车每次约 ¥1.5，是逛胡同的最佳方式。", "シェアサイクルは1回約¥1.5。胡同エリアの散策には最適の足です。", "공유자전거는 1회 약 ¥1.5로 후퉁 골목을 둘러보기에 최고입니다."),
      t4("Teenagers whose phones cannot link a card can use a physical Beijing transport card (T-Union), topped up at convenience stores.", "手机无法绑卡的青少年可以使用实体北京一卡通（交通联合卡），在便利店充值。", "スマホにカード登録できないお子様・学生は、コンビニでチャージできる実物の北京一卡通（交通聯合カード）が便利。", "휴대폰 카드 등록이 어려운 청소년은 편의점에서 충전 가능한 실물 베이징 교통카드(교통연합 카드)를 쓰면 됩니다."),
      t4("Foreign visitors can get a temporary Chinese driving license at the service points at Daxing and Capital airports.", "外国游客可在大兴和首都机场的服务点办理中国临时驾驶证。", "外国人旅行者でも、大興空港・首都空港のサービス窓口で中国の臨時運転免許証を取得できます。", "외국인 여행객도 다싱·서우두 공항 서비스 창구에서 중국 임시 운전면허증을 발급받을 수 있습니다."),
    ],
    transit240: t4(
      "Beijing: the whole of Beijing Municipality. Entry/exit ports: Beijing Capital (PEK) and Beijing Daxing (PKX). You may combine it with any other allowed area during the 240 hours, e.g. take the train to Datong (Shanxi) or Xi'an.",
      "北京：北京市全域。适用出入境口岸：北京首都国际机场（PEK）和北京大兴国际机场（PKX）。240 小时内可以与其他任何允许区域自由组合，例如坐火车去大同（山西）或西安。",
      "北京：北京市全域が滞在可能。出入国対象は北京首都国際空港（PEK）と北京大興国際空港（PKX）。240時間以内なら他の対象エリアとも自由に組み合わせでき、高速鉄道で大同（山西）や西安へも足を延ばせます。",
      "베이징: 베이징시 전역 이동 가능. 출입국 공항은 서우두(PEK)와 다싱(PKX). 240시간 내 다른 허용 지역과 자유롭게 연계할 수 있어 기차로 다퉁(산시성)이나 시안 방문도 가능합니다."
    ),
    nearby: t4("Tianjin (30 min by train), Chengde (1 h), Datong (2 h), Xi'an (4.5 h)", "天津（火车 30 分钟）、承德（1 小时）、大同（2 小时）、西安（4.5 小时）", "天津（鉄道30分）、承徳（1時間）、大同（2時間）、西安（4.5時間）", "톈진(기차 30분), 청더(1시간), 다퉁(2시간), 시안(4.5시간)"),
    faq: [
      { q: t4("When do Forbidden City tickets go on sale?", "故宫门票什么时候开售？", "故宮のチケットはいつ発売されますか？", "자금성 입장권은 언제 오픈하나요?"), a: t4("7 days before your visit at 20:00 Beijing time, on the official website with your passport number. It is closed on Mondays (except public holidays) and no tickets are sold at the gate.", "参观日前 7 天北京时间 20:00，在官方网站凭护照号购买。每周一闭馆（法定节假日除外），现场不售票。", "訪問日の7日前・北京時間20:00に公式サイトでパスポート番号を入力して購入します。毎週月曜休館（祝日除く）で、当日窓口販売はありません。", "방문 7일 전 베이징 시간 20:00 공식 웹사이트에서 여권번호로 예매합니다. 매주 월요일 휴관(공휴일 제외)이며 현장 판매는 없습니다.") },
      { q: t4("Do I need to book to walk onto Tiananmen Square?", "走上天安门广场需要预约吗？", "天安門広場を歩くだけでも予約は必要？", "천안문 광장에 들어가기만 해도 예약이 필요한가요?"), a: t4("Yes. Even just to see the square you need a free time-slot booking made at least 1 day (up to 7 days) ahead, otherwise you cannot pass security.", "需要。哪怕只是看一眼广场，也必须至少提前 1 天（最多 7 天）预约免费时段票，否则过不了安检。", "はい。広場を眺めるだけでも1〜7日前の無料時間帯予約が必須で、未予約だと保安検査を通れません。", "네. 광장만 둘러보더라도 최소 1일 전(최대 7일 전) 무료 시간대 예약을 해야 보안검색을 통과할 수 있습니다.") },
      { q: t4("Which airport is better, PEK or PKX?", "首都机场（PEK）和大兴机场（PKX）哪个更好？", "首都空港（PEK）と大興空港（PKX）はどちらが便利？", "서우두(PEK)와 다싱(PKX) 공항 중 어디가 더 좋나요?"), a: t4("PEK is closer (about 28 km, ¥25 Airport Express to Dongzhimen in 20 min). PKX is about 50 km away but has a 19-minute express metro (¥35) and a 28-minute train to Beijing West. After 23:00 the metro stops at PKX, so book a pickup.", "PEK 更近（约 28 公里，机场线 ¥25，20 分钟到东直门）。PKX 约 50 公里，但有 19 分钟的机场快线（¥35）和 28 分钟到北京西站的高铁。23:00 后大兴地铁停运，请预订接机。", "市内への近さはPEK（約28km、空港線¥25で東直門まで20分）。PKXは約50kmと遠いものの、空港快線19分（¥35）や北京西駅行き高速鉄道28分が使えます。23:00以降はPKXの地下鉄が終電になるため送迎予約が安心です。", "PEK가 더 가깝습니다(약 28km, 공항철도 ¥25로 둥즈먼 20분). PKX는 약 50km 거리지만 19분 공항선(¥35)과 베이징서역행 28분 고속열차가 있습니다. 23:00 이후에는 PKX 지하철이 끊기므로 픽업을 예약하세요.") },
      { q: t4("Mutianyu or Badaling?", "去慕田峪还是八达岭？", "万里の長城は慕田峪と八達嶺どっちがいい？", "무톈위와 바다링 중 어디로 갈까요?"), a: t4("Mutianyu: fewer crowds, less commercial, a cable car up and a toboggan down. Tickets are available 1–10 days ahead.", "慕田峪：人更少、商业化适度，可以坐缆车上山、坐滑道下山。提前 1–10 天都有票。", "慕田峪がおすすめ。混雑が少なく落ち着いた雰囲気で、ロープウェイで登ってスライダーで下れます。1〜10日前なら余裕でチケットが取れます。", "무톈위를 추천합니다. 인파가 적고 덜 상업적이며 케이블카로 올라가 터보건으로 내려올 수 있습니다. 1~10일 전에 여유 있게 예매 가능합니다.") },
      { q: t4("Can I tap my foreign credit card on the Beijing metro?", "北京地铁能拍外国信用卡吗？", "北京の地下鉄は海外クレジットカードでタッチ乗車できますか？", "베이징 지하철에서 해외 신용카드 태그 탑승이 되나요?"), a: t4("Yes on the Capital Airport Express and Daxing Airport Express gates. Elsewhere, the Alipay metro QR code is the easiest option.", "首都机场线和大兴机场线的闸机可以。其他线路使用支付宝地铁乘车码最方便。", "首都空港線と大興空港線の改札でタッチ決済が可能です。それ以外の路線はアリペイの北京地下鉄QRコードが一番スムーズです。", "수도공항선과 다싱공항선 개찰구에서 가능합니다. 나머지 시내 노선은 알리페이 지하철 QR코드를 쓰는 게 가장 간편합니다.") },
    ],
  },

  /* ------------------------------------------------------------------ SHANGHAI */
  {
    id: "shanghai",
    name: t4("Shanghai", "上海", "上海", "상하이"),
    zh: "上海",
    province: t4("Shanghai Municipality", "上海市", "上海市", "상하이시"),
    image: "https://images.unsplash.com/photo-1548919973-5cef591cdbc9?auto=format&fit=crop&w=1400&q=80",
    summary: t4(
      "China's most international city: the Bund skyline, French Concession streets and great food. Two airports, tap-card metro and easy day trips to Suzhou and Hangzhou.",
      "中国最国际化的城市：外滩天际线、法租界街道和美食。两座机场、可拍卡的地铁，以及去苏州和杭州的轻松一日游。",
      "中国屈指の国際都市・上海。外灘の摩天楼、旧フランス租界の並木道、絶品グルメが魅力。2つの空港、タッチ決済対応の地下鉄、蘇州・杭州への日帰り旅も軽快に楽しめます。",
      "중국에서 가장 국제적인 도시 상하이: 와이탄 스카이라인, 구 프랑스 조계지 거리와 다채로운 미식. 두 공항, 해외카드 태그 지하철, 쑤저우·항저우 당일치기까지 여행하기 가장 편한 도시입니다."
    ),
    seoTitle: t4(
      "Shanghai First-Timer Survival Guide (2026): PVG vs SHA, Metro & Museums",
      "上海首访生存指南（2026）：浦东与虹桥机场、地铁与博物馆",
      "上海はじめての観光サバイバルガイド（2026）：浦東vs虹橋空港・地下鉄・博物館",
      "상하이 첫 방문 생존 가이드(2026): 푸둥 vs 훙차오 공항, 지하철 & 박물관"
    ),
    bestTime: t4("Mar–May, Oct–Nov", "3–5 月、10–11 月", "3〜5月、10〜11月", "봄·가을"),
    days: t4("3 days", "3 天", "3日間", "3일"),
    budget: t4("¥600–1,000 / day", "每天 ¥600–1,000", "1日 ¥600〜1,000", "하루 ¥600~1,000"),
    difficulty: 1,
    tapCardOnMetro: true,
    airports: [
      {
        code: "PVG",
        name: t4("Shanghai Pudong International Airport", "上海浦东国际机场", "上海浦東国際空港", "상하이 푸둥 국제공항"),
        distance: t4("About 45 km (45–60 min)", "约 45 公里（45–60 分钟）", "約45km（45〜60分）", "약 45km(45~60분)"),
        transfer: t4(
          "① Airport Link Line: only 40 minutes direct to the Hongqiao hub. ② Maglev + Metro Line 2: 300 km/h, 8 minutes to Longyang Road, then the metro to the Bund / People's Square (¥40 with a same-day air ticket, 20% off; the gates accept a foreign Visa/Mastercard tapped directly). ③ Didi/taxi to the Bund: about ¥160–200 by day, about ¥220 at night (+30%).",
          "① 市域机场联络线：仅 40 分钟直达上海虹桥枢纽。② 磁悬浮 + 地铁 2 号线：时速 300 公里，8 分钟到龙阳路，再换地铁去外滩/人民广场（凭当天机票八折仅 ¥40；闸机直接支持拍境外 Visa/Mastercard 卡）。③ 滴滴/出租车到外滩：白天约 ¥160–200，夜间加收 30% 约 ¥220。",
          "①市域空港連絡線：虹橋ハブまでわずか40分直結。②リニア（磁浮）＋地下鉄2号線：時速300kmで龍陽路まで8分、そこから外灘・人民広場へ（当日航空券提示で2割引の¥40、改札は海外Visa/Mastercardタッチ対応）。③外灘までDidi・タクシーは日中約¥160〜200、夜間3割増で約¥220。",
          "① 시역 공항연락선: 훙차오 허브까지 단 40분 직통. ② 자기부상열차 + 지하철 2호선: 시속 300km로 룽양루까지 8분 후 와이탄·인민광장 환승(당일 항공권 제시 시 20% 할인 ¥40, 개찰구 해외 Visa/Mastercard 태그 가능). ③ 와이탄 택시/디디: 주간 약 ¥160~200, 심야(30% 할증) 약 ¥220."
        ),
        trap: t4(
          "Help desk: the Foreigners' One-Stop Service Center faces the T1 and T2 international arrivals exits — staffed 24 hours, free help linking Alipay, China Unicom/China Mobile SIM cards, small change and transport cards. Connection trap: check whether your next domestic flight leaves from PVG (Pudong) or SHA (Hongqiao) — they are 60 km apart. The metro used to take 90 minutes; take the new Airport Link Line.",
          "求助柜台：外籍人员一站式综合服务中心就在 T1 和 T2 国际到达出口正对面——24 小时有人免费帮忙绑支付宝、办中国联通/移动电话卡、换零钱、领交通卡。转机大坑：看清下一程国内航班是从 PVG（浦东）还是 SHA（虹桥）出发——两机场相距 60 公里。以前坐地铁要 90 分钟，现在务必坐新建的市域机场线。",
          "案内カウンター：T1・T2国際線到着口の正面に「外国人ワンストップ総合サービスセンター」があり、24時間体制でアリペイ設定、中国聯通・移動のSIM手配、両替、交通カード発行を無料サポート。乗継注意：国内線がPVG（浦東）かSHA（虹橋）か必ず確認を（60km離れています）。両空港間は新しい市域空港連絡線の利用が鉄則。",
          "안내 데스크: T1·T2 국제선 도착 출구 정면에 24시간 운영 ‘외국인 원스톱 서비스 센터’가 있어 알리페이 연동, 유심 개통, 잔돈 환전, 교통카드 발급을 무료로 도와줍니다. 환승 주의: 다음 국내선이 PVG(푸둥)인지 SHA(훙차오)인지 꼭 확인하세요(60km 거리). 두 공항 이동은 신설 공항연락선이 필수입니다."
        ),
      },
      {
        code: "SHA",
        name: t4("Shanghai Hongqiao International Airport", "上海虹桥国际机场", "上海虹橋国際空港", "상하이 훙차오 국제공항"),
        distance: t4("Only 13 km (25 min)", "仅 13 公里（25 分钟）", "わずか13km（約25分）", "불과 13km(25분)"),
        transfer: t4(
          "Metro Line 2 / Line 10 direct to Jing'an Temple, Xintiandi and East Nanjing Road; taxi to the center only ¥45–70. Mainly flights to Japan/Korea (Haneda/Gimpo) and Hong Kong, Macau and Taiwan.",
          "地铁 2 号线/10 号线直达静安寺、新天地、南京东路；打车进市中心仅 ¥45–70。主要飞日韩（羽田/金浦）及港澳台航线。",
          "地下鉄2号線・10号線で静安寺、新天地、南京東路へ直通。市内中心部までタクシーでも¥45〜70と格安。主に羽田・金浦便や香港・マカオ・台湾線が発着します。",
          "지하철 2호선·10호선으로 징안쓰, 신톈디, 난징둥루 직통. 시내 중심까지 택시비도 ¥45~70으로 저렴합니다. 주로 김포·하네다 및 홍콩·마카오·대만 노선이 운항합니다."
        ),
        trap: t4(
          "The terminals are far apart: T1 (international and Spring Airlines) and T2 (major domestic airlines and Hongqiao railway station) are on opposite sides of the runway. Going to the wrong one by taxi costs a 20-minute detour — one stop on Metro Line 10 is fastest.",
          "航站楼相隔甚远：T1（国际及春秋航空）与 T2（国内主流航司及虹桥高铁站）之间隔着整条跑道。打车走错航站楼绕一圈要 20 分钟——坐地铁 10 号线一站最快。",
          "ターミナル間の距離に注意：T1（国際線・春秋航空）とT2（国内主要航空会社・虹橋高速鉄道駅）は滑走路を挟んで反対側。タクシーで間違えると20分の大回りになるため、移動は地下鉄10号線で1駅乗るのが最速です。",
          "터미널 간 거리가 매우 멉니다: T1(국제선·춘추항공)과 T2(국내 주요 항공사·훙차오 고속철도역)는 활주로 반대편에 있어 택시로 잘못 가면 20분 돌아가야 합니다. 지하철 10호선 한 정거장 이동이 가장 빠릅니다."
        ),
      },
    ],
    neighborhoods: [
      { name: t4("The Bund / People's Square", "外滩 / 人民广场", "外灘・人民広場", "와이탄 / 인민광장"), zh: "外滩", goodFor: t4("First-timers: skyline views, East Nanjing Road, Metro Lines 1/2/10.", "首次来访者：天际线景观、南京东路，地铁 1/2/10 号线。", "上海ビギナー向き：摩天楼の夜景、南京東路、地下鉄1・2・10号線が交差する好立地。", "첫 방문객 추천: 스카이라인 야경, 난징둥루, 지하철 1·2·10호선 환승 요충지.") },
      { name: t4("Former French Concession / Jing'an", "原法租界 / 静安", "旧フランス租界・静安", "구 프랑스 조계지 / 징안"), zh: "静安", goodFor: t4("Tree-lined streets, cafés, boutique hotels, Wukang Road and Anfu Road.", "梧桐街道、咖啡馆、精品酒店、武康路和安福路。", "プラタナス並木とおしゃれカフェ、ブティックホテルが集まる武康路・安福路エリア。", "플라타너스 가로수길, 감성 카페, 부티크 호텔이 모인 우캉루·안푸루 일대.") },
      { name: t4("Lujiazui (Pudong)", "陆家嘴（浦东）", "陸家嘴（浦東）", "루자쭈이(푸둥)"), zh: "陆家嘴", goodFor: t4("High-rise hotels with Bund views, closer to PVG and Disneyland.", "可看外滩景观的高层酒店，离浦东机场和迪士尼更近。", "外灘を一望する高層ホテルが並び、浦東空港や上海ディズニーにも好アクセス。", "와이탄 전망의 초고층 호텔이 많고 푸둥 공항·디즈니랜드와 가깝습니다.") },
    ],
    attractions: [
      {
        name: t4("Shanghai Museum East", "上海博物馆东馆", "上海博物館 東館", "상하이박물관 동관"),
        zh: "上海博物馆东馆",
        ticket: t4("Free", "免费", "無料", "무료"),
        booking: t4(
          "Opens 7 days ahead at 12:00 (walk-in entry with a passport is now widely allowed, except special exhibitions). The Pudong East branch closes on Tuesdays; the People's Square branch closes on Mondays.",
          "提前 7 天中午 12:00 放票（近期已大幅放开免预约、现场凭护照入馆，特展除外）。浦东东馆周二闭馆；人民广场馆周一闭馆。",
          "7日前の12:00に予約開始（最近は特別展を除き、予約不要・パスポート提示で当日入館できる場合が拡大）。浦東東館は火曜休館、人民広場館は月曜休館。",
          "7일 전 12:00 오픈(최근 특별전 제외 예약 없이 여권 제시만으로 현장 입장 대폭 허용). 푸둥 동관은 화요일, 인민광장관은 월요일 휴관."
        ),
        time: t4("2–3 h", "2–3 小时", "2〜3時間", "2~3시간"),
        tip: t4("World-class bronze and ceramics collections. Very friendly to foreign passports — use the overseas visitors' lane to verify your passport.", "青铜器与陶瓷馆藏世界顶级。对外国护照非常友好——可走境外观众通道核验护照。", "青銅器と陶磁器は世界最高峰の充実度。外国パスポートにとても親切で、海外来館者専用レーンからスムーズに入館できます。", "청동기와 도자기 소장품은 세계 최고 수준. 외국인 전용 여권 확인 통로가 잘 되어 있어 입장이 수월합니다."),
      },
      { name: t4("The Bund", "外滩", "外灘（バンド）", "와이탄"), zh: "外滩", ticket: t4("Free", "免费", "無料", "무료"), booking: t4("No booking needed.", "无需预约。", "予約不要。", "예약 불필요."), time: t4("1–2 h", "1–2 小时", "1〜2時間", "1~2시간"), tip: t4("Best after 6:30 PM when the skyline lights up (lights off around 10 PM).", "晚上 6:30 后天际线亮灯时最佳（约 10 点熄灯）。", "18:30以降のライトアップが絶景（22:00頃に消灯するので注意）。", "오후 6시 30분 점등 이후 야경이 압권입니다(오후 10시경 소등).") },
      { name: t4("Yu Garden", "豫园", "豫園", "예원"), zh: "豫园", ticket: t4("¥40", "¥40", "¥40", "¥40"), booking: t4("Buy at the gate or online on the day.", "当天现场或网上购票。", "当日窓口またはオンラインで購入可。", "당일 현장 또는 온라인 구매."), time: t4("1.5 h", "1.5 小时", "約1.5時間", "1.5시간"), tip: t4("Go at opening (9 AM) to avoid crowds.", "开门时（上午 9 点）去，避开人群。", "混雑を避けるなら開園直後の9:00がベスト。", "인파를 피하려면 개장 시간(오전 9시)에 맞춰 방문하세요.") },
      { name: t4("Former French Concession", "原法租界", "旧フランス租界", "구 프랑스 조계지"), zh: "武康路 · 安福路", ticket: t4("Free", "免费", "無料", "무료"), booking: t4("No booking needed.", "无需预约。", "予約不要。", "예약 불필요."), time: t4("Half day", "半天", "半日", "반나절"), tip: t4("Walk or ride a shared bike along Wukang Road → Anfu Road for cafés and shops.", "步行或骑共享单车沿武康路 → 安福路逛咖啡馆和小店。", "武康路から安福路へ、徒歩やシェアサイクルでカフェ・セレクトショップ巡りが定番。", "우캉루에서 안푸루까지 도보나 공유자전거로 감성 카페와 편집숍을 둘러보세요.") },
      { name: t4("Shanghai Tower Observatory", "上海中心大厦观光厅", "上海タワー展望台", "상하이 타워 전망대"), zh: "上海中心大厦", ticket: t4("¥180", "¥180", "¥180", "¥180"), booking: t4("Buy online or at the gate on the day.", "当天网上或现场购票。", "当日オンラインまたは窓口で購入可。", "당일 온라인 또는 현장 구매."), time: t4("1 h", "1 小时", "約1時間", "1시간"), tip: t4("Go at sunset for day and night views.", "日落时去，日景夜景都能看到。", "夕暮れ前に登れば、昼景から夜景への移ろいを一度に満喫できます。", "일몰 무렵에 올라가면 주경과 야경을 한 번에 감상할 수 있습니다.") },
      { name: t4("Zhujiajiao Water Town", "朱家角古镇", "朱家角水郷古鎮", "주가각(주자자오) 수향마을"), zh: "朱家角古镇", ticket: t4("Free (boat ¥80)", "免费（游船 ¥80）", "入場無料（手漕ぎ船 ¥80）", "무료(나룻배 ¥80)"), booking: t4("No booking needed.", "无需预约。", "予約不要。", "예약 불필요."), time: t4("Half day", "半天", "半日", "반나절"), tip: t4("Metro Line 17, about 1 h from downtown.", "地铁 17 号线，距市中心约 1 小时。", "地下鉄17号線で市内中心部から約1時間。", "지하철 17호선으로 시내 중심에서 약 1시간 거리.") },
    ],
    food: [
      { name: t4("Soup Dumplings", "小笼包", "小籠包", "샤오룽바오"), zh: "小笼包", pinyin: "Xiǎolóngbāo", price: "¥20–50", note: t4("Bite a small hole and sip the soup first. Served with ginger and black vinegar.", "先咬一个小口喝汤。配姜丝和香醋。", "皮に小さな穴を開けて熱々スープから味わうのが通。針生姜と黒酢を添えて。", "피에 작은 구멍을 내어 육즙부터 마신 뒤 생강채와 흑식초를 곁들여 드세요.") },
      { name: t4("Pan-fried Buns", "生煎包", "焼き小籠包（生煎包）", "성젠바오(군만두)"), zh: "生煎包", pinyin: "Shēngjiānbāo", price: "¥15–25", note: t4("Crispy bottom, juicy pork filling — the soup is very hot.", "底部酥脆，猪肉馅多汁——汤汁很烫。", "底はカリッと香ばしく、中から肉汁があふれる上海名物。やけどに注意！", "바닥은 바삭하고 속은 육즙 가득한 돼지고기 만두—육즙이 매우 뜨거우니 주의하세요.") },
      { name: t4("Scallion Oil Noodles", "葱油拌面", "葱油拌麺（ネギ油和え麺）", "충유반면(파기름 비빔면)"), zh: "葱油拌面", pinyin: "Cōngyóu bànmiàn", price: "¥15–25", note: t4("A simple local classic.", "简单的本地经典。", "焦がしネギの香りがたまらない、上海っ子定番のシンプル麺。", "고소한 파기름 향이 매력적인 상하이 로컬 클래식 면 요리.") },
    ],
    gettingAround: [
      t4("The metro is the fastest way around. You can tap a foreign Visa/Mastercard at the gates, or use the Shanghai Metro code in Alipay → Transport.", "地铁是最快的出行方式。闸机可以直接拍境外 Visa/Mastercard，也可以使用支付宝 → 出行里的上海地铁乘车码。", "市内移動は地下鉄が最速。改札で海外Visa/Mastercardのタッチ決済が使えるほか、アリペイ「出行」の上海地下鉄QRも快適。", "시내 이동은 지하철이 가장 빠릅니다. 개찰구에서 해외 Visa/Mastercard 태그가 가능하며 알리페이 ‘교통’의 상하이 지하철 QR도 편리합니다."),
      t4("Suzhou (25 min) and Hangzhou (45 min) are easy day trips by high-speed train from Hongqiao.", "从虹桥坐高铁去苏州（25 分钟）和杭州（45 分钟）一日游很方便。", "虹橋駅から高速鉄道で蘇州25分、杭州45分と日帰り旅も楽々。", "훙차오역에서 고속열차로 쑤저우(25분), 항저우(45분) 당일치기가 매우 간편합니다."),
      t4("Taxis are plentiful and cheap; the starting fare is ¥16.", "出租车多且便宜，起步价 ¥16。", "タクシーは台数が多く初乗り¥16とリーズナブル。", "택시가 많고 저렴하며 기본요금은 ¥16입니다."),
      t4("Sherpa's is an English-language food delivery app that accepts foreign cards in Shanghai.", "Sherpa's（食派士）是一款全英文外卖 App，在上海可用外卡付款。", "上海では英語対応・海外カード決済OKのデリバリーアプリ「Sherpa's（食派士）」が使えます。", "상하이에서는 영어 인터페이스와 해외카드 결제를 지원하는 배달 앱 ‘Sherpa's’를 이용할 수 있습니다."),
      t4("Changing hotels? SF Intra-city or Shansong deliver your luggage between hotels in 2–4 hours (e.g. to a Disneyland hotel).", "要换酒店？顺丰同城或闪送可在 2–4 小时内把行李送到新酒店（例如送到迪士尼旁的酒店）。", "ホテル移動時は順豊同城や閃送を使えば2〜4時間で次のホテル（ディズニー周辺など）へ荷物を配送可能。", "호텔을 옮길 때는 순펑퉁청(SF Intra-city)이나 산쑹으로 2~4시간 만에 새 호텔(디즈니랜드 인근 등)로 짐을 보낼 수 있습니다."),
      t4("You can get a temporary Chinese driving license at the vehicle office window next to the foreigner service station in Pudong T1/T2.", "可在浦东机场 T1/T2 境外人员服务站旁的车管窗口办理中国临时驾驶证。", "浦東空港T1/T2の外国人サービスステーション横の窓口で中国の臨時運転免許証を取得できます。", "푸둥 공항 T1/T2 외국인 서비스 센터 옆 차량관리 창구에서 중국 임시 운전면허증을 발급받을 수 있습니다."),
    ],
    transit240: t4(
      "Shanghai: the whole of Shanghai Municipality. Entry/exit ports: Pudong (PVG), Hongqiao (SHA) and the Shanghai seaport (Wusongkou International Cruise Terminal / International Passenger Terminal). Neighboring Jiangsu (Suzhou, Nanjing) and Zhejiang (Hangzhou, Wuzhen) also allow the whole province.",
      "上海：上海市全域。适用出入境口岸：浦东（PVG）、虹桥（SHA）和上海海港口岸（吴淞口国际邮轮港/国客中心）。相邻的江苏（苏州、南京）和浙江（杭州、乌镇）也是全省可活动。",
      "上海：上海市全域が対象。出入国は浦東（PVG）・虹橋（SHA）両空港および上海海港（呉淞口国際クルーズ港・国際客運中心）。隣接する江蘇省（蘇州・南京）や浙江省（杭州・烏鎮）も全省エリアを自由に移動できます。",
      "상하이: 상하이시 전역 허용. 출입국 항만은 푸둥(PVG), 훙차오(SHA) 공항 및 상하이 항구(우쑹커우 국제크루즈터미널·국제여객터미널). 인접한 장쑤성(쑤저우·난징)과 저장성(항저우·우전)도 성 전역 이동 가능합니다."
    ),
    nearby: t4("Suzhou (25 min), Hangzhou (45 min), Nanjing (1 h)", "苏州（25 分钟）、杭州（45 分钟）、南京（1 小时）", "蘇州（25分）、杭州（45分）、南京（1時間）", "쑤저우(25분), 항저우(45분), 난징(1시간)"),
    faq: [
      { q: t4("How do I get from Pudong airport to the city?", "怎么从浦东机场进城？", "浦東空港から市内中心部への行き方は？", "푸둥 공항에서 시내로 어떻게 가나요?"), a: t4("Maglev to Longyang Road (8 min, ¥40 with a same-day air ticket, tap your foreign card) then Metro Line 2; or a taxi for about ¥160–200 (about ¥220 at night).", "坐磁悬浮到龙阳路（8 分钟，凭当天机票 ¥40，可拍外卡），再换乘地铁 2 号线；或打车约 ¥160–200（夜间约 ¥220）。", "リニアで龍陽路まで8分（当日航空券で¥40・海外カードタッチ可）→地下鉄2号線乗換が最速。タクシーなら約¥160〜200（夜間約¥220）。", "자기부상열차로 룽양루까지 8분(당일 항공권 제시 시 ¥40, 해외카드 태그 가능) 후 지하철 2호선 환승, 또는 택시 약 ¥160~200(심야 약 ¥220).") },
      { q: t4("How do I get between PVG and SHA?", "浦东和虹桥机场之间怎么走？", "浦東空港（PVG）と虹橋空港（SHA）間の移動方法は？", "푸둥(PVG)과 훙차오(SHA) 공항 간 이동은 어떻게 하나요?"), a: t4("Take the Airport Link Line: about 40 minutes. The airports are 60 km apart, so always check the three-letter code on your connecting ticket.", "坐市域机场联络线：约 40 分钟。两机场相距 60 公里，务必核对联程机票上的三字代码。", "市域空港連絡線なら約40分で直結。両空港は60km離れているため、乗継便の3レターコード（PVG/SHA）を必ず確認しましょう。", "시역 공항연락선으로 약 40분 소요됩니다. 두 공항은 60km 떨어져 있으므로 연결 항공권의 공항 코드를 꼭 확인하세요.") },
      { q: t4("Can I pay the Shanghai metro with my Visa card?", "上海地铁能用 Visa 卡付款吗？", "上海の地下鉄でVisaカードは使えますか？", "상하이 지하철에서 Visa 카드로 결제할 수 있나요?"), a: t4("Yes, you can tap a foreign Visa/Mastercard at the gates, including the Maglev. The Alipay metro code also works.", "可以，闸机（包括磁悬浮）支持直接拍境外 Visa/Mastercard。支付宝地铁乘车码也可以用。", "はい。リニアを含め改札で海外Visa/Mastercardのタッチ決済が可能です。アリペイの地下鉄QRコードも利用できます。", "네. 자기부상열차를 포함해 개찰구에서 해외 Visa/Mastercard 직접 태그가 가능하며 알리페이 지하철 QR도 사용할 수 있습니다.") },
      { q: t4("Which day is the Shanghai Museum closed?", "上海博物馆哪天闭馆？", "上海博物館の休館日は何曜日ですか？", "상하이박물관 휴관일은 언제인가요?"), a: t4("The Pudong East branch is closed on Tuesdays and the People's Square branch on Mondays. Entry is free; most visitors can now walk in with a passport (special exhibitions excepted).", "浦东东馆周二闭馆，人民广场馆周一闭馆。免费入场；现在大多数观众可凭护照直接入馆（特展除外）。", "浦東東館は火曜、人民広場館は月曜が休館です。入館無料で、特別展以外はパスポート提示で予約なし入館できるケースが増えています。", "푸둥 동관은 화요일, 인민광장관은 월요일 휴관입니다. 입장은 무료이며 특별전을 제외하면 대부분 여권 지참 시 현장 입장이 가능합니다.") },
    ],
  },

  /* ------------------------------------------------------------------ XI'AN */
  {
    id: "xian",
    name: t4("Xi'an", "西安", "西安", "시안"),
    zh: "西安",
    province: t4("Shaanxi", "陕西", "陝西省", "산시성"),
    image: "https://images.unsplash.com/photo-1523946963389-207478f6cb2e?auto=format&fit=crop&w=1400&q=80",
    summary: t4(
      "Ancient capital and start of the Silk Road: the Terracotta Army, a complete city wall you can cycle, and amazing noodles. Book the history museum 5 days ahead.",
      "古都和丝绸之路起点：兵马俑、可以骑行的完整城墙和美味的面食。历史博物馆需提前 5 天预约。",
      "シルクロードの起点となった古都・西安。兵馬俑、自転車で一周できる城壁、絶品麺料理が魅力。陝西歴史博物館は5日前の予約が必須です。",
      "실크로드의 시발점이자 천년 고도 시안: 병마용, 자전거로 달리는 성벽, 다채로운 면 요리의 천국. 산시역사박물관은 5일 전 사전 예약이 필수입니다."
    ),
    seoTitle: t4(
      "Xi'an First-Timer Survival Guide (2026): Terracotta Army Tickets, Airport & Metro",
      "西安首访生存指南（2026）：兵马俑门票、机场与地铁",
      "西安はじめての観光サバイバルガイド（2026）：兵馬俑チケット・空港アクセス・地下鉄",
      "시안 첫 방문 생존 가이드(2026): 병마용 입장권, 공항 & 지하철"
    ),
    bestTime: t4("Mar–May, Sep–Nov", "3–5 月、9–11 月", "3〜5月、9〜11月", "3~5월, 9~11월"),
    days: t4("2–3 days", "2–3 天", "2〜3日間", "2~3일"),
    budget: t4("¥400–700 / day", "每天 ¥400–700", "1日 ¥400〜700", "하루 ¥400~700"),
    difficulty: 2,
    tapCardOnMetro: false,
    airports: [
      {
        code: "XIY",
        name: t4("Xi'an Xianyang International Airport", "西安咸阳国际机场", "西安咸陽国際空港", "시안 셴양 국제공항"),
        distance: t4("About 38 km (50 min)", "约 38 公里（50 分钟）", "約38km（約50分）", "약 38km(50분)"),
        transfer: t4(
          "Metro Line 14, then change to Line 2 / Line 4 for the Bell Tower, Big Wild Goose Pagoda and Datang Everbright City. Taxi to inside the city wall about ¥100–130.",
          "地铁 14 号线换乘 2 号线/4 号线，直达钟楼、大雁塔、大唐不夜城。打车进城墙内约 ¥100–130。",
          "地下鉄14号線から2号線・4号線へ乗り換えれば鐘楼、大雁塔、大唐不夜城へ直結。城壁内までタクシーなら約¥100〜130。",
          "지하철 14호선에서 2호선·4호선 환승 시 종루, 대안탑, 대당불야성으로 바로 연결됩니다. 성벽 안쪽까지 택시는 약 ¥100~130."
        ),
        trap: t4(
          "The new T5 terminal greatly improves international arrivals (it even has a real museum of artifacts inside). If you stay inside the city wall or near the South Gate, expect traffic jams at rush hour.",
          "T5 航站楼启用后国际航班体验大幅升级（航站楼里甚至有一座真正的文物博物馆）。住西安城墙内或南门附近需留意早晚高峰堵车。",
          "新設T5ターミナルの開業で国際線の到着体験が大幅向上（館内には本物の文化財博物館まで併設）。城壁内や南門付近のホテルは朝夕の渋滞を見込んで移動を。",
          "신축 T5 터미널 개장으로 국제선 이용이 훨씬 쾌적해졌습니다(터미널 안에 실제 유물 박물관도 있음). 성벽 내부나 남문 인근 숙소는 출퇴근 시간 정체를 감안하세요."
        ),
      },
    ],
    neighborhoods: [
      { name: t4("Bell Tower / inside the City Wall", "钟楼 / 城墙内", "鐘楼・城壁内エリア", "종루 / 성벽 내부"), zh: "钟楼", goodFor: t4("First-timers: walk to the Muslim Quarter and City Wall, Metro Line 2.", "首次来访者：步行可达回民街和城墙，地铁 2 号线。", "西安ビギナー向き：回民街や城壁へ徒歩圏内、地下鉄2号線で移動もスムーズ。", "첫 방문객 추천: 회민거리·성벽 도보 이동 가능, 지하철 2호선 이용 편리.") },
      { name: t4("South Gate (Yongningmen)", "南门（永宁门）", "南門（永寧門）", "남문(영녕문)"), zh: "南门", goodFor: t4("Bike rental on the wall, Shuyuanmen calligraphy street, quieter evenings.", "城墙上租自行车、书院门书法街，夜晚更安静。", "城壁サイクリングの拠点で、書院門の書道通りもすぐ。夜は落ち着いた雰囲気。", "성벽 자전거 대여와 서원문 서예 거리가 가깝고 밤에는 한적합니다.") },
      { name: t4("Big Wild Goose Pagoda / Qujiang", "大雁塔 / 曲江", "大雁塔・曲江エリア", "대안탑 / 취장"), zh: "大雁塔", goodFor: t4("Newer hotels, Datang Everbright City night walk, Shaanxi History Museum nearby.", "较新的酒店、大唐不夜城夜游，靠近陕西历史博物馆。", "新しいホテルが多く、大唐不夜城のナイトウォークや陝西歴史博物館にも好アクセス。", "신축 호텔이 많고 대당불야성 야간 산책과 산시역사박물관 방문에 최적.") },
    ],
    attractions: [
      {
        name: t4("Terracotta Army (Emperor Qinshihuang's Mausoleum Site Museum)", "秦始皇兵马俑博物馆", "秦始皇帝陵博物院（兵馬俑）", "진시황 병마용 박물관"),
        zh: "秦始皇兵马俑博物馆",
        ticket: t4("¥120 (includes the Lishan Garden shuttle)", "¥120（已含丽山园摆渡车）", "¥120（麗山園シャトルバス込）", "¥120(리산원 셔틀버스 포함)"),
        booking: t4("Book 1–7 days ahead (in peak season at least 3 days ahead). Open all year.", "提前 1–7 天预订（旺季务必提前 3 天以上）。全年开放。", "1〜7日前に要予約（繁忙期は3日以上前が安心）。年中無休。", "1~7일 전 예약(성수기에는 최소 3일 전 필수). 연중무휴."),
        time: t4("3–4 h", "3–4 小时", "3〜4時間", "3~4시간"),
        tip: t4(
          "Bus 306 from Xi'an Railway Station. Ignore unofficial guides on the Lintong roadside who take you to fake “replica Terracotta Warrior” wax museums — go only to the official museum main gate. Hire an official guide at the entrance (~¥150).",
          "从西安火车站坐 306 路公交。别听临潼路边野导游忽悠去假的“人造兵马俑蜡像馆”——认准官方博物院正门。可在入口请官方讲解员（约 ¥150）。",
          "西安駅から306番バスでアクセス。臨潼の路上で声をかけてくる非公式ガイドは偽物の「兵馬俑レプリカ蝋人形館」へ誘導するので絶対について行かず、必ず公式博物院の正門へ。入口で公式ガイドを雇えます（約¥150）。",
          "시안 기차역에서 306번 버스를 타세요. 린퉁 길가의 비공식 호객꾼은 가짜 ‘모조 병마용 밀랍관’으로 데려가므로 무시하고 반드시 공식 박물관 정문으로 가세요. 입구에서 공식 해설사(약 ¥150)를 고용할 수 있습니다."
        ),
      },
      {
        name: t4("Shaanxi History Museum", "陕西历史博物馆", "陝西歴史博物館", "산시역사박물관"),
        zh: "陕西历史博物馆",
        ticket: t4("Free", "免费", "無料", "무료"),
        booking: t4("Opens 5 days ahead at 17:00. Main museum closed Mondays; the Qin & Han branch closed Tuesdays.", "提前 5 天 17:00 放票。本馆每周一闭馆；秦汉馆每周二闭馆。", "5日前の17:00に予約開始。本館は月曜休館、秦漢館は火曜休館。", "5일 전 17:00 예약 오픈. 본관은 월요일, 진한관은 화요일 휴관."),
        time: t4("2–3 h", "2–3 小时", "2〜3時間", "2~3시간"),
        tip: t4(
          "The main museum is the hardest museum ticket in China. If you miss it, take a taxi to the new Shaanxi History Museum Qin & Han branch — huge and much friendlier to foreign passports.",
          "本馆是中国最难抢的博物馆。抢不到本馆免费票的话，直接打车去新建的陕历博秦汉馆——空间巨大，对外国护照友好得多。",
          "本館は中国で最も予約困難な博物館。取れなかったらタクシーで新設の「秦漢館」へ向かうのが賢い選択。広大で外国パスポートでもずっと入館しやすいです。",
          "본관은 중국에서 가장 예약하기 어려운 박물관입니다. 예매에 실패했다면 택시로 신축 ‘진한관’에 가세요—규모가 방대하고 외국인 여권 입장도 훨씬 수월합니다."
        ),
      },
      { name: t4("City Wall bike ride", "城墙骑行", "西安城壁サイクリング", "시안 성벽 자전거 투어"), zh: "西安城墙", ticket: t4("¥54 + bike ¥45", "¥54 + 自行车 ¥45", "入場¥54＋レンタサイクル¥45", "¥54 + 자전거 대여 ¥45"), booking: t4("Buy at the gate or online on the day.", "当天现场或网上购票。", "当日窓口またはオンラインで購入可。", "당일 현장 또는 온라인 구매."), time: t4("2 h", "2 小时", "約2時間", "2시간"), tip: t4("Start around 4:30 PM to ride into the sunset. 13.7 km loop.", "下午 4:30 左右出发，骑进日落。一圈 13.7 公里。", "16:30頃に出発すると夕日に染まる城壁を走れます（1周13.7km）。", "오후 4시 30분경 출발해 노을을 보며 달리는 코스가 최고입니다(한 바퀴 13.7km).") },
      { name: t4("Muslim Quarter", "回民街", "回民街（イスラム街）", "회민거리(무슬림 지구)"), zh: "回民街", ticket: t4("Free", "免费", "無料", "무료"), booking: t4("No booking needed.", "无需预约。", "予約不要。", "예약 불필요."), time: t4("2 h", "2 小时", "約2時間", "2시간"), tip: t4("Sajinqiao (洒金桥) nearby is more local and cheaper.", "附近的洒金桥更地道、更便宜。", "近くの「洒金橋」エリアのほうがローカル色豊かで価格も良心的。", "인근 사금교(洒金桥) 거리가 더 현지스럽고 가격도 착합니다.") },
      { name: t4("Big Wild Goose Pagoda", "大雁塔", "大雁塔", "대안탑"), zh: "大雁塔", ticket: t4("¥40 (climb)", "¥40（登塔）", "¥40（登塔料）", "¥40(등탑)"), booking: t4("Buy at the gate on the day.", "当天现场购票。", "当日窓口で購入可。", "당일 현장 구매."), time: t4("1.5 h", "1.5 小时", "約1.5時間", "1.5시간"), tip: t4("Fountain show in the north square in the evening, then walk Datang Everbright City.", "晚上北广场有音乐喷泉，之后可逛大唐不夜城。", "夜は北広場の音楽噴水ショーを楽しんでから、そのまま大唐不夜城の散策へ。", "저녁에 북광장 음악분수 쇼를 본 뒤 대당불야성까지 이어서 산책하세요.") },
    ],
    food: [
      { name: t4("Biangbiang / Chili-oil Noodles", "油泼面", "ビャンビャン麺・油潑麺", "뱡뱡면 / 유포면"), zh: "油泼面", pinyin: "Yóupō miàn", price: "¥15–25", note: t4("Wide hand-pulled noodles with sizzling chili oil and garlic.", "宽手擀面浇上滚烫的辣椒油和蒜。", "極太のもちもち手打ち麺に、熱々のラー油とニンニクをジュッとかけた西安名物。", "넓적한 수타면에 뜨거운 고추기름과 마늘을 끼얹어 비벼 먹는 시안 대표 면 요리.") },
      { name: t4("Roujiamo (Chinese burger)", "肉夹馍", "肉夾饃（中国式ハンバーガー）", "러우자모(중국식 버거)"), zh: "肉夹馍", pinyin: "Ròujiāmó", price: "¥10–20", note: t4("Flatbread filled with braised pork or beef.", "夹着卤猪肉或牛肉的饼。", "香ばしく焼いたパンに、ホロホロに煮込んだ豚肉や牛肉をたっぷり挟んだ軽食。", "바삭한 빵 속에 부드럽게 조린 돼지고기나 소고기를 듬뿍 넣은 로컬 버거.") },
      { name: t4("Liangpi cold noodles", "凉皮", "涼皮（冷製ピリ辛麺）", "량피(중국식 냉면)"), zh: "凉皮", pinyin: "Liángpí", price: "¥10–15", note: t4("Refreshing, a bit spicy.", "清爽，微辣。", "つるもち食感の冷たい麺にピリ辛ダレが絡む、暑い日にも最高の一品。", "쫄깃하고 상큼하며 살짝 매콤한 차가운 면 요리.") },
    ],
    gettingAround: [
      t4("Metro Line 2 crosses the old city north–south. Pay with the Alipay metro QR code.", "地铁 2 号线南北穿过老城。用支付宝地铁乘车码付款。", "地下鉄2号線が旧市街を南北に貫いています。乗車はアリペイの地下鉄QRコードで。", "지하철 2호선이 구시가지를 남북으로 관통합니다. 알리페이 지하철 QR로 탑승하세요."),
      t4("High-speed trains leave from Xi'an North Station (not Xi'an Station) — check your ticket.", "高铁从西安北站（不是西安站）出发——请核对车票。", "高速鉄道は「西安駅」ではなく「西安北駅」発着。乗車券の駅名を必ず確認しましょう。", "고속열차는 시안역이 아니라 ‘시안북역’에서 출발합니다—승차권을 꼭 확인하세요."),
      t4("Didi is cheap; most rides inside the wall cost ¥10–20.", "滴滴很便宜；城墙内大多数行程 ¥10–20。", "Didiが格安で、城壁内の移動ならほとんど¥10〜20で収まります。", "디디 요금이 저렴해 성벽 안쪽 이동은 대부분 ¥10~20 수준입니다."),
      t4("In July–August Xi'an often reaches 37–41°C — plan outdoor sights for early morning.", "7–8 月西安气温常达 37–41°C——户外景点请安排在清晨。", "7〜8月は37〜41℃に達する猛暑日も多いため、屋外観光は早朝に組み込むのが鉄則。", "7~8월 시안은 37~41°C까지 치솟는 무더위가 잦으므로 야외 관광은 이른 아침에 계획하세요."),
    ],
    transit240: t4(
      "Shaanxi: the whole province (including the Terracotta Army, Mount Hua and Yan'an). Entry/exit port: Xi'an Xianyang (XIY).",
      "陕西：全省（含兵马俑、华山、延安）。适用出入境口岸：西安咸阳国际机场（XIY）。",
      "陝西省：全省が滞在可能（兵馬俑・華山・延安を含む）。出入国対象は西安咸陽国際空港（XIY）。",
      "산시성: 성 전역 허용(병마용, 화산, 옌안 포함). 출입국 공항은 시안 셴양 국제공항(XIY)."
    ),
    nearby: t4("Mount Hua (30 min by train), Chengdu (3.5 h), Beijing (4.5 h)", "华山（火车 30 分钟）、成都（3.5 小时）、北京（4.5 小时）", "華山（鉄道30分）、成都（3.5時間）、北京（4.5時間）", "화산(기차 30분), 청두(3.5시간), 베이징(4.5시간)"),
    faq: [
      { q: t4("How far ahead should I book the Terracotta Army?", "兵马俑需要提前多久订票？", "兵馬俑のチケットはどれくらい前に予約すべき？", "병마용 입장권은 얼마나 미리 예약해야 하나요?"), a: t4("Tickets can be booked 1–7 days ahead; in peak season book at least 3 days ahead. The ¥120 ticket includes the Lishan Garden shuttle.", "可提前 1–7 天预订；旺季至少提前 3 天。¥120 门票已包含丽山园摆渡车。", "1〜7日前から予約可能で、繁忙期は3日以上前が確実です。¥120のチケットには麗山園シャトルバスも含まれます。", "1~7일 전 예매 가능하며 성수기에는 최소 3일 전에 예약하세요. ¥120 입장권에 리산원 셔틀버스가 포함되어 있습니다.") },
      { q: t4("I couldn't get Shaanxi History Museum tickets. What now?", "抢不到陕西历史博物馆的票怎么办？", "陝西歴史博物館のチケットが取れなかった場合は？", "산시역사박물관 티켓을 못 구하면 어떻게 하나요?"), a: t4("Tickets open 5 days ahead at 17:00 and go fast. Go to the new Qin & Han branch instead (closed Tuesdays) — it is large and easier for foreign passports.", "门票提前 5 天 17:00 放票，很快抢光。改去新建的秦汉馆（周二闭馆）——空间大，外国护照更容易入馆。", "5日前の17:00発売で即完売します。代わりに新設の「秦漢館」（火曜休館）へ行くのがおすすめ。広大で外国パスポートでも入館しやすいです。", "5일 전 17:00에 열려 금세 매진됩니다. 대신 신축 진한관(화요일 휴관)을 방문하세요—규모가 크고 외국인 여권 입장이 훨씬 쉽습니다.") },
      { q: t4("How do I avoid the fake Terracotta museums?", "怎么避开假兵马俑馆？", "偽物の兵馬俑施設を避けるには？", "가짜 병마용 박물관을 피하려면 어떻게 해야 하나요?"), a: t4("Ignore roadside guides in Lintong and go only to the official museum main gate.", "别理会临潼路边的野导游，只认准官方博物院正门。", "臨潼の路上で客引きする非公式ガイドは無視し、必ず公式の秦始皇帝陵博物院の正門へ直接向かってください。", "린퉁 길가의 비공식 호객꾼을 무시하고 반드시 공식 박물관 정문으로만 가세요.") },
      { q: t4("Can I visit Mount Hua on 240-hour transit?", "240 小时过境免签可以去华山吗？", "240時間トランジットビザ免除で華山にも行けますか？", "240시간 무비자 경유로 화산에도 갈 수 있나요?"), a: t4("Yes. The whole of Shaanxi province is allowed, including Mount Hua and Yan'an.", "可以。陕西全省均可活动，包括华山和延安。", "はい。陝西省全域が対象のため、華山や延安へも問題なく訪問できます。", "네. 산시성 전역이 허용되므로 화산과 옌안 모두 방문 가능합니다.") },
    ],
  },

  /* ------------------------------------------------------------------ CHENGDU */
  {
    id: "chengdu",
    name: t4("Chengdu", "成都", "成都", "청두"),
    zh: "成都",
    province: t4("Sichuan", "四川", "四川省", "쓰촨성"),
    image: "https://images.unsplash.com/photo-1729862564072-a7b749321b90?auto=format&fit=crop&w=1400&q=80",
    summary: t4(
      "Giant pandas, teahouses and spicy Sichuan food. Watch the two-airport trap (TFU vs CTU) and the 240-hour rule: only 11 Sichuan cities — no Jiuzhaigou.",
      "大熊猫、茶馆和麻辣川菜。注意双机场陷阱（天府 TFU 与双流 CTU）和 240 小时规则：四川仅限 11 个市——不能去九寨沟。",
      "ジャイアントパンダ、茶館文化、痺れる四川グルメの都・成都。天府（TFU）と双流（CTU）の2空港トラップと、240時間ビザ免除は四川省11市限定（九寨溝は不可）のルールに要注意。",
      "자이언트 판다, 찻집 문화, 얼얼한 쓰촨 요리의 도시 청두. 두 공항(톈푸 TFU vs 솽류 CTU) 혼동 주의와 240시간 무비자 경유 규정(쓰촨성 11개 시 한정, 주자이거우 불가)을 꼭 확인하세요."
    ),
    seoTitle: t4(
      "Chengdu First-Timer Survival Guide (2026): TFU vs CTU Airport, Pandas & 240h Rules",
      "成都首访生存指南（2026）：天府与双流机场、大熊猫与 240 小时规则",
      "成都はじめての観光サバイバルガイド（2026）：天府vs双流空港・パンダ基地・240時間ルール",
      "청두 첫 방문 생존 가이드(2026): 톈푸 vs 솽류 공항, 판다 기지 & 240시간 규정"
    ),
    bestTime: t4("Mar–Jun, Sep–Nov", "3–6 月、9–11 月", "3〜6月、9〜11月", "봄·가을"),
    days: t4("3 days", "3 天", "3日間", "3일"),
    budget: t4("¥400–700 / day", "每天 ¥400–700", "1日 ¥400〜700", "하루 ¥400~700"),
    difficulty: 2,
    tapCardOnMetro: false,
    airports: [
      {
        code: "TFU",
        name: t4("Chengdu Tianfu International Airport", "成都天府国际机场", "成都天府国際空港", "청두 톈푸 국제공항"),
        distance: t4("Far: about 60 km (50–70 min)", "很远：约 60 公里（50–70 分钟）", "遠距離：約60km（50〜70分）", "원거리: 약 60km(50~70분)"),
        transfer: t4(
          "① Metro Line 18 Express: check the platform screen and take the “Express” (直快) train, which skips stops — 35–40 minutes to the South Railway Station, then Line 1 to Chunxi Road. ② High-speed train from under the terminal: 26 minutes to Chengdu East Station. ③ Taxi to Chunxi Road about ¥150–200 (including highway tolls).",
          "① 地铁 18 号线直快列车：看准站台屏幕选“直快车”，中间不站站停——35–40 分钟直达火车南站，换 1 号线去春熙路。② 天府机场站高铁：航站楼地下直接坐高铁 26 分钟到成都东站。③ 打车去春熙路约 ¥150–200（含高速过路费）。",
          "①地下鉄18号線「直快（急行）」：ホーム表示を確認して急行に乗れば火車南駅まで35〜40分、1号線乗換で春熙路へ。②空港地下の高速鉄道：成都東駅まで26分。③春熙路までタクシーは約¥150〜200（高速代込）。",
          "① 지하철 18호선 직쾌(급행): 승강장 전광판에서 ‘直快’ 열차를 타면 기차남역까지 35~40분, 1호선 환승해 춘시루 이동. ② 공항 지하 고속열차: 청두동역까지 26분. ③ 춘시루 택시 약 ¥150~200(통행료 포함)."
        ),
        trap: t4(
          "The biggest Chengdu trap: all international and Hong Kong/Macau/Taiwan flights land at the distant Tianfu Airport (TFU), while the old Shuangliu Airport (CTU) next to the city only serves domestic routes. The two airports are almost 70 km apart — check the three-letter code when connecting.",
          "成都双机场头号大坑：所有国际/港澳台航班全部降落在很远的天府机场（TFU），而市区边上的老双流机场（CTU）只飞国内航线。两机场相距近 70 公里——转机千万看清三字代码。",
          "成都最大の落とし穴：国際線・香港マカオ台湾便はすべて遠方の天府空港（TFU）発着で、市内至近の双流空港（CTU）は国内線専用。両空港は70km近く離れているため、乗継時は3レターコードを必ず確認を。",
          "청두 최대 함정: 모든 국제선 및 홍콩·마카오·대만 노선은 먼 톈푸 공항(TFU)에 착륙하며, 시내 가까운 솽류 공항(CTU)은 국내선 전용입니다. 두 공항은 약 70km 떨어져 있으니 환승 시 공항 코드를 꼭 확인하세요."
        ),
      },
      {
        code: "CTU",
        name: t4("Chengdu Shuangliu International Airport", "成都双流国际机场", "成都双流国際空港", "청두 솽류 국제공항"),
        distance: t4("About 25 min from downtown", "距市中心约 25 分钟", "市内中心部から約25分", "시내 중심에서 약 25분"),
        transfer: t4("Metro Line 10 (about 30 min) into the city.", "地铁 10 号线（约 30 分钟）进城。", "地下鉄10号線で市内まで約30分。", "지하철 10호선으로 시내까지 약 30분."),
        trap: t4("Domestic flights only. If you arrive from abroad you land at TFU, not here — allow about 70 km and plenty of time to change airports.", "只飞国内航线。从国外入境会降落在天府机场而不是这里——换机场请预留约 70 公里的路程和充足时间。", "国内線専用。海外からの到着はここではなくTFUになるため、空港をまたぐ乗継は約70km分の移動時間を十分に確保してください。", "국내선 전용입니다. 해외에서 입국하면 이곳이 아닌 TFU에 도착하므로 공항 간 환승 시 약 70km 이동 시간을 넉넉히 잡으세요."),
      },
    ],
    neighborhoods: [
      { name: t4("Chunxi Road / Taikoo Li", "春熙路 / 太古里", "春熙路・太古里", "춘시루 / 타이쿠리"), zh: "春熙路", goodFor: t4("First-timers: shopping, food streets, Metro Lines 2/3, instant tax refund in Taikoo Li.", "首次来访者：购物、美食街，地铁 2/3 号线，太古里可即买即退。", "成都ビギナーに最適：ショッピング・グルメ天国、地下鉄2・3号線交差、太古里は即時免税（即買即退）対応。", "첫 방문객 추천: 쇼핑·먹거리 중심, 지하철 2·3호선 환승, 타이쿠리 즉시 택스리펀 가능.") },
      { name: t4("Kuanzhai Alley / People's Park", "宽窄巷子 / 人民公园", "寛窄巷子・人民公園", "관착항자 / 인민공원"), zh: "宽窄巷子", goodFor: t4("Teahouses and old-style lanes, walkable, quieter at night.", "茶馆和老式街巷，适合步行，夜晚更安静。", "茶館や風情ある路地歩きが楽しめ、夜は落ち着いた滞在ができるエリア。", "전통 찻집과 옛 골목 산책에 좋으며 밤에는 비교적 조용합니다.") },
      { name: t4("Wenshu Monastery", "文殊院", "文殊院エリア", "문수원"), zh: "文殊院", goodFor: t4("Local atmosphere, vegetarian food, closer to the Panda Base.", "本地氛围、素食，离熊猫基地更近。", "ローカルな雰囲気と精進料理が魅力。パンダ基地にも比較的近くて便利。", "현지 분위기와 채식 요리가 매력적이며 판다 기지와도 가깝습니다.") },
    ],
    attractions: [
      {
        name: t4("Chengdu Research Base of Giant Panda Breeding", "成都大熊猫繁育研究基地", "成都ジャイアントパンダ繁育研究基地", "청두 자이언트 판다 번식 연구 기지"),
        zh: "成都大熊猫繁育研究基地",
        ticket: t4("¥55", "¥55", "¥55", "¥55"),
        booking: t4("Book up to 7 days ahead (plenty of tickets, but morning sessions get tight in peak season). Open all year.", "可提前 7 天预订（余票充足，但旺季早场紧俏）。全年开放。", "7日前から予約可能（普段は余裕あり、繁忙期の午前枠は早めの予約推奨）。年中無休。", "최대 7일 전 예약 가능(평소 여유 있으나 성수기 오전 타임은 조기 마감). 연중무휴."),
        time: t4("3 h", "3 小时", "約3時間", "3시간"),
        tip: t4(
          "Buy the morning session (07:30–12:00) and enter before 08:00 — head straight to the Moon / Star nursery houses. After 10:30, once it is above 26°C, the pandas go indoors to the air conditioning and sleep with their backs to visitors.",
          "必须买上午场（07:30–12:00），并在 08:00 前进园——直奔月亮产房/星星产房。上午 10:30 以后气温超过 26°C，大熊猫会全部回室内吹空调，背对游客睡觉。",
          "午前枠（07:30〜12:00）を買い、08:00前に入園して「月亮産房・星星産房」へ直行するのが鉄則。10:30を過ぎて26℃を超えると、パンダは冷房の効いた室内に入って背中を向けて寝てしまいます。",
          "반드시 오전 타임(07:30~12:00)을 예매해 08:00 전에 입장하고 달·별 산실로 직행하세요. 10:30 이후 기온이 26°C를 넘으면 판다들이 에어컨이 나오는 실내로 들어가 등을 돌리고 잠만 잡니다."
        ),
      },
      { name: t4("People's Park Heming Teahouse", "人民公园鹤鸣茶社", "人民公園・鶴鳴茶社", "인민공원 허밍 찻집"), zh: "人民公园鹤鸣茶社", ticket: t4("Tea ¥20–40", "茶 ¥20–40", "お茶代 ¥20〜40", "차 ¥20~40"), booking: t4("No booking needed.", "无需预约。", "予約不要。", "예약 불필요."), time: t4("1–2 h", "1–2 小时", "1〜2時間", "1~2시간"), tip: t4("Try ear cleaning — a local tradition.", "试试掏耳朵——当地传统。", "成都名物の「耳かき体験（採耳）」もぜひお試しを。", "청두 로컬 전통인 ‘귀 청소(차이얼)’ 체험도 해보세요.") },
      { name: t4("Kuanzhai Alley", "宽窄巷子", "寛窄巷子", "관착항자(콴자이샹쯔)"), zh: "宽窄巷子", ticket: t4("Free", "免费", "無料", "무료"), booking: t4("No booking needed.", "无需预约。", "予約不要。", "예약 불필요."), time: t4("1.5 h", "1.5 小时", "約1.5時間", "1.5시간"), tip: t4("Touristy but pretty; visit in the evening.", "游客多但很漂亮；傍晚去。", "観光地ながら情緒たっぷり。提灯が灯る夕方の散策がおすすめ。", "관광객이 많지만 운치가 뛰어납니다. 저녁 무렵 방문을 추천해요.") },
      { name: t4("Leshan Giant Buddha", "乐山大佛", "楽山大仏", "러산 대불"), zh: "乐山大佛", ticket: t4("¥80", "¥80", "¥80", "¥80"), booking: t4("Book online a day or more ahead in peak season.", "旺季提前一天或以上网上预订。", "繁忙期は前日までにオンライン予約推奨。", "성수기에는 최소 하루 전 온라인 예매 권장."), time: t4("Full day", "一整天", "終日", "종일"), tip: t4("About 1 h by train. Go early to avoid long queues on the stairs. Leshan is inside the 240-hour area.", "坐火车约 1 小时。早去以避开台阶上的长队。乐山在 240 小时允许区域内。", "高速鉄道で約1時間。大仏の足元へ降りる階段は大行列になるため早朝出発が吉。楽山は240時間ビザ免除の対象エリア内です。", "기차로 약 1시간 거리. 계단 대기 줄이 기므로 아침 일찍 출발하세요. 러산은 240시간 무비자 허용 구역에 포함됩니다.") },
    ],
    food: [
      { name: t4("Split hotpot (mild)", "鸳鸯火锅（微辣）", "鴛鴦火鍋（微辣・二色鍋）", "원앙 훠궈(약한 매운맛)"), zh: "鸳鸯火锅（微辣）", pinyin: "Yuānyāng huǒguō (wēi là)", price: "¥100–150", note: t4("Order the split pot: half spicy, half mild.", "点鸳鸯锅：一半辣，一半不辣。", "辛いスープと白湯のハーフ＆ハーフ「鴛鴦鍋」が初心者にも安心。", "매운 홍탕과 순한 백탕을 반반 즐기는 원앙냄비로 주문하세요.") },
      { name: t4("Mapo Tofu", "麻婆豆腐", "麻婆豆腐", "마파두부"), zh: "麻婆豆腐", pinyin: "Mápó dòufu", price: "¥20–40", note: t4("Spicy and numbing.", "麻辣。", "花椒がしっかり効いた本場のシビ辛（麻辣）を堪能。", "얼얼하고 매콤한 본고장 마라의 진수.") },
      { name: t4("Dan Dan Noodles", "担担面", "担々麺", "탄탄면(단단몐)"), zh: "担担面", pinyin: "Dàndàn miàn", price: "¥12–20", note: t4("Small bowl, sesame and chili.", "小碗，芝麻和辣椒。", "小ぶりのお椀で味わう、ごま香る本場の汁なしピリ辛麺。", "작은 그릇에 고소한 참깨와 고추기름을 비벼 먹는 원조 탄탄면.") },
    ],
    gettingAround: [
      t4("Metro reaches the Panda Base area (Line 3, Panda Avenue station + short taxi). Pay with the Alipay metro QR code.", "地铁可到熊猫基地附近（3 号线熊猫大道站 + 短途打车）。用支付宝地铁乘车码付款。", "パンダ基地へは地下鉄3号線「熊猫大道」駅＋短距離タクシーでアクセス可能。地下鉄はアリペイQRで。", "판다 기지는 지하철 3호선 판다다다오(熊猫大道)역 하차 후 짧은 택시로 이동. 지하철은 알리페이 QR 사용."),
      t4("Chongqing is only about 1 h by bullet train — a great add-on.", "坐高铁去重庆只要约 1 小时——非常适合顺路加游。", "重慶まで高速鉄道で約1時間。セットで周遊するのも大人気。", "충칭까지 고속열차로 약 1시간 거리라 연계 여행 코스로 제격입니다."),
      t4("Say “bú là” (not spicy) or “wēi là” (mild) when ordering.", "点菜时说“不辣”或“微辣”。", "注文時は「ブーラー（不辣＝辛くない）」か「ウェイラー（微辣＝ちょい辛）」と伝えましょう。", "주문할 때 ‘부라(不辣, 안 맵게)’ 또는 ‘웨이라(微辣, 덜 맵게)’라고 말하세요."),
      t4("Instant tax refund is available in Taikoo Li malls.", "太古里商场可办理即买即退。", "太古里の商業施設ではその場で還付される即時免税（即買即退）が利用可能。", "타이쿠리 쇼핑몰에서는 구매 즉시 세금을 돌려받는 즉시 환급(即买即退)이 가능합니다."),
    ],
    transit240: t4(
      "Sichuan: only 11 cities — Chengdu, Leshan (Giant Buddha / Mount Emei), Ya'an, Meishan, Deyang (Sanxingdui), Zigong, Luzhou, Suining, Neijiang, Yibin and Ziyang. Forbidden: Jiuzhaigou / Huanglong (Aba Prefecture), Daocheng Yading / Kangding (Garzê Prefecture), Xichang (Liangshan Prefecture) and Mianyang. Entry/exit ports: Tianfu (TFU) and Shuangliu (CTU).",
      "四川：仅限 11 个市——成都、乐山（乐山大佛/峨眉山）、雅安、眉山、德阳（三星堆）、自贡、泸州、遂宁、内江、宜宾、资阳。严禁前往：九寨沟/黄龙（属阿坝州）、稻城亚丁/康定（属甘孜州）、西昌（属凉山州）和绵阳。适用出入境口岸：天府（TFU）和双流（CTU）。",
      "四川省：対象は11市のみ（成都・楽山〈大仏/峨眉山〉・雅安・眉山・徳陽〈三星堆〉・自貢・瀘州・遂寧・内江・宜賓・資陽）。九寨溝・黄龍（阿壩州）、稲城亜丁・康定（甘孜州）、西昌（涼山州）、綿陽は立入禁止。出入国は天府（TFU）・双流（CTU）。",
      "쓰촨성: 11개 시만 허용(청두, 러산〈대불·어메이산〉, 야안, 메이산, 더양〈삼성퇴〉, 쯔궁, 루저우, 쑤이닝, 네이장, 이빈, 쯔양). 금지 구역: 주자이거우·황룽(아바주), 다오청 야딩·캉딩(간쯔주), 시창(량산주), 몐양. 출입국 공항: 톈푸(TFU), 솽류(CTU)."
    ),
    nearby: t4("Chongqing (1 h), Leshan (1 h), Jiuzhaigou (flight — not allowed on 240-hour transit)", "重庆（1 小时）、乐山（1 小时）、九寨沟（需坐飞机——240 小时过境免签不可前往）", "重慶（1時間）、楽山（1時間）、九寨溝（飛行機移動・240時間トランジットビザ免除では訪問不可）", "충칭(1시간), 러산(1시간), 주자이거우(항공편 이동 — 240시간 무비자 경유 불가)"),
    faq: [
      { q: t4("Will my international flight land at TFU or CTU?", "我的国际航班降落在天府还是双流？", "国際線は天府（TFU）と双流（CTU）のどちらに到着しますか？", "국제선은 톈푸(TFU)와 솽류(CTU) 중 어디에 내리나요?"), a: t4("All international and Hong Kong/Macau/Taiwan flights use Tianfu (TFU), about 60 km from downtown. Shuangliu (CTU) is domestic only, and the two are almost 70 km apart.", "所有国际和港澳台航班都使用天府机场（TFU），距市中心约 60 公里。双流机场（CTU）只飞国内，两地相距近 70 公里。", "すべての国際線と香港・マカオ・台湾便は市内から約60kmの天府空港（TFU）発着です。双流空港（CTU）は国内線専用で、両空港は70km近く離れています。", "모든 국제선과 홍콩·마카오·대만 노선은 시내에서 약 60km 떨어진 톈푸 공항(TFU)을 이용합니다. 솽류 공항(CTU)은 국내선 전용이며 두 공항은 약 70km 떨어져 있습니다.") },
      { q: t4("What is the best time to see pandas?", "什么时候看大熊猫最好？", "パンダが一番活発な時間帯はいつ？", "판다를 보기 가장 좋은 시간대는 언제인가요?"), a: t4("Buy the morning session (07:30–12:00) and enter before 08:00. After 10:30, when it gets above 26°C, the pandas go indoors and sleep.", "买上午场（07:30–12:00），08:00 前入园。10:30 以后气温超过 26°C，大熊猫会回室内睡觉。", "午前枠（07:30〜12:00）を予約し、08:00前に入園するのがベスト。10:30以降に26℃を超えると室内に入って寝てしまいます。", "오전 타임(07:30~12:00)을 예매해 08:00 전에 입장하세요. 10:30 이후 기온이 26°C를 넘으면 실내로 들어가 잠을 잡니다.") },
      { q: t4("Can I visit Jiuzhaigou on 240-hour visa-free transit?", "240 小时过境免签可以去九寨沟吗？", "240時間トランジットビザ免除で九寨溝へ行けますか？", "240시간 무비자 경유로 주자이거우에 갈 수 있나요?"), a: t4("No. Jiuzhaigou is in Aba Prefecture, outside the 11 allowed Sichuan cities. You need a regular tourist (L) visa — or swap it for Zhangjiajie, since all of Hunan is allowed.", "不可以。九寨沟属阿坝州，不在四川允许的 11 个市之内。你需要普通旅游（L）签证——或者换成张家界，因为湖南全省都可以去。", "いいえ。九寨溝は阿壩州にあり四川省の許可11市に含まれません。通常の観光（L）ビザを取得するか、全省が対象エリアの張家界（湖南省）へ変更するのがおすすめです。", "불가합니다. 주자이거우는 아바주 소속으로 쓰촨성 허용 11개 시에 포함되지 않습니다. 일반 관광(L) 비자가 필요하며, 대신 성 전역이 허용되는 장가계(후난성)로 일정을 대체할 수 있습니다.") },
      { q: t4("What is the fastest way from TFU to the city?", "从天府机场进城最快的方式是什么？", "天府空港から市内中心部へ最速で行く方法は？", "톈푸 공항에서 시내로 가는 가장 빠른 방법은?"), a: t4("Metro Line 18 Express train (35–40 min to the South Railway Station) or the high-speed train from the airport to Chengdu East (26 min).", "地铁 18 号线直快列车（35–40 分钟到火车南站），或从机场坐高铁到成都东站（26 分钟）。", "地下鉄18号線の直快（急行）で火車南駅まで35〜40分、または空港地下からの高速鉄道で成都東駅まで26分です。", "지하철 18호선 급행(기차남역까지 35~40분) 또는 공항 지하 고속열차(청두동역까지 26분)가 가장 빠릅니다.") },
    ],
  },

  /* ------------------------------------------------------------------ CHONGQING */
  {
    id: "chongqing",
    name: t4("Chongqing", "重庆", "重慶", "충칭"),
    zh: "重庆",
    province: t4("Chongqing Municipality", "重庆市", "重慶市", "충칭시"),
    image: "https://images.unsplash.com/photo-1646715658442-4026aabeaeac?auto=format&fit=crop&w=1400&q=80",
    summary: t4(
      "The “8D” mountain city: a monorail through a building, neon cliffside Hongyadong, river cableway and fiery hotpot. Cheap airport taxi; the whole city is allowed on 240h transit.",
      "“8D”山城：穿楼而过的轻轨、霓虹悬崖上的洪崖洞、长江索道和火辣的火锅。机场打车便宜；240 小时过境免签全市可去。",
      "サイバーパンクな「8D立体都市」重慶。ビルを貫通するモノレール、崖に輝く洪崖洞、長江ロープウェイ、激辛火鍋が名物。空港タクシーも安く、240時間ビザ免除で全市エリアを自由に巡れます。",
      "‘8D’ 입체 산악 도시 충칭: 건물을 관통하는 모노레일, 절벽 위 네온 야경 홍야동, 장강 케이블카와 화끈한 훠궈. 공항 택시비가 저렴하며 240시간 무비자 경유로 시 전역 여행이 가능합니다."
    ),
    seoTitle: t4(
      "Chongqing First-Timer Survival Guide (2026): Airport, Hotpot & Getting Around the Mountain City",
      "重庆首访生存指南（2026）：机场、火锅与山城出行",
      "重慶はじめての観光サバイバルガイド（2026）：空港アクセス・火鍋・立体都市の歩き方",
      "충칭 첫 방문 생존 가이드(2026): 공항 이동, 훠궈 & 산악 도시 교통"
    ),
    bestTime: t4("Mar–May, Oct–Nov", "3–5 月、10–11 月", "3〜5月、10〜11月", "3~5월, 10~11월"),
    days: t4("2–3 days", "2–3 天", "2〜3日間", "2~3일"),
    budget: t4("¥400–700 / day", "每天 ¥400–700", "1日 ¥400〜700", "하루 ¥400~700"),
    difficulty: 2,
    tapCardOnMetro: false,
    airports: [
      {
        code: "CKG",
        name: t4("Chongqing Jiangbei International Airport", "重庆江北国际机场", "重慶江北国際空港", "충칭 장베이 국제공항"),
        distance: t4("About 23 km (35–45 min)", "约 23 公里（35–45 分钟）", "約23km（35〜45分）", "약 23km(35~45분)"),
        transfer: t4(
          "Rail Line 10 (express train), then change to Line 6 / Line 1 for Jiefangbei and Hongyadong. A taxi to the Yuzhong peninsula is only ¥55–80 — very friendly.",
          "轨道交通 10 号线（快速车）转 6 号线/1 号线进解放碑、洪崖洞。打车进渝中半岛仅 ¥55–80，非常友好。",
          "軌道交通10号線（快速）から6号線・1号線乗換で解放碑や洪崖洞へ。渝中半島までタクシーでも¥55〜80とお手頃です。",
          "도시철도 10호선(급행)에서 6호선·1호선 환승 시 해방비·홍야동 이동. 위중 반도까지 택시도 ¥55~80으로 매우 합리적입니다."
        ),
        trap: t4(
          "T2 and T3A/T3B are not connected. When you set your Didi pickup point, choose the correct terminal (T3 or T2).",
          "T2 与 T3A/T3B 航站楼之间不相连。打滴滴定位上车点时必须选准自己在 T3 还是 T2。",
          "T2とT3A/T3Bは直結していません。Didiを呼ぶ際は、自分がいるターミナル（T3かT2か）の乗車位置を正確に指定しましょう。",
          "T2와 T3A/T3B 터미널은 연결되어 있지 않습니다. 디디 호출 시 본인이 있는 터미널(T3인지 T2인지) 탑승 위치를 정확히 선택하세요."
        ),
      },
    ],
    neighborhoods: [
      { name: t4("Jiefangbei", "解放碑", "解放碑エリア", "해방비(제팡베이)"), zh: "解放碑", goodFor: t4("First-timers: walk to Hongyadong and the Yangtze cableway, lots of hotpot.", "首次来访者：步行可达洪崖洞和长江索道，火锅店众多。", "重慶ビギナー向き：洪崖洞や長江ロープウェイへ徒歩圏内、火鍋の名店も密集。", "첫 방문객 추천: 홍야동과 장강 케이블카 도보 이동 가능, 훠궈 맛집 밀집.") },
      { name: t4("Chaotianmen / Raffles City", "朝天门 / 来福士", "朝天門・ラッフルズシティ", "차오톈먼 / 래플스 시티"), zh: "朝天门", goodFor: t4("River-view hotels at the meeting of the Yangtze and Jialing rivers.", "位于长江和嘉陵江交汇处的江景酒店。", "長江と嘉陵江が合流する絶景リバービューの高級ホテルが集結。", "장강과 자링강이 만나는 지점의 리버뷰 호텔이 모여 있습니다.") },
      { name: t4("Guanyinqiao (Jiangbei)", "观音桥（江北）", "観音橋（江北区）", "관인차오(장베이)"), zh: "观音桥", goodFor: t4("Shopping district, newer hotels, closer to the airport.", "商圈、较新的酒店，离机场更近。", "大型商業エリアで新しいホテルが多く、空港へのアクセスも良好。", "대형 쇼핑 상권과 신축 호텔이 많고 공항과 가깝습니다.") },
    ],
    attractions: [
      { name: t4("Hongyadong", "洪崖洞", "洪崖洞", "홍야동"), zh: "洪崖洞", ticket: t4("Free", "免费", "無料", "무료"), booking: t4("No booking needed.", "无需预约。", "予約不要。", "예약 불필요."), time: t4("1–2 h", "1–2 小时", "1〜2時間", "1~2시간"), tip: t4("Stilt-house complex on the cliff, lit up after dark. View it from the Qiansimen Bridge.", "建在悬崖上的吊脚楼群，天黑后亮灯。从千厮门大桥上看最好。", "断崖に建つ高床式建築群が夜に黄金色に輝く絶景スポット。千廝門大橋からの眺めがベスト。", "절벽 위에 세워진 전통 누각 단지로 해 진 뒤 야경이 압권입니다. 첸쓰먼 대교에서 바라보는 뷰가 최고예요.") },
      { name: t4("Liziba monorail station", "李子坝轻轨站", "李子壩モノレール駅", "리즈바 모노레일역"), zh: "李子坝轻轨站", ticket: t4("Free viewing deck (metro fare if you ride)", "观景台免费（乘车付地铁票）", "展望台無料（乗車時は運賃別途）", "전망대 무료(탑승 시 지하철 요금)"), booking: t4("No booking needed.", "无需预约。", "予約不要。", "예약 불필요."), time: t4("30 min", "30 分钟", "約30分", "30분"), tip: t4("Line 2 trains pass straight through a residential building. Watch from the viewing platform below.", "2 号线列车直接穿过一栋居民楼。在下方观景台观看。", "2号線がマンションのど真ん中を突き抜ける名物風景。駅下の専用展望台から撮影できます。", "2호선 열차가 아파트 건물 한가운데를 관통하는 명소. 아래쪽 전용 전망대에서 감상하세요.") },
      { name: t4("Yangtze River Cableway", "长江索道", "長江ロープウェイ", "장강 케이블카"), zh: "长江索道", ticket: t4("About ¥20 one way / ¥30 return", "单程约 ¥20 / 往返约 ¥30", "片道約¥20／往復約¥30", "편도 약 ¥20 / 왕복 약 ¥30"), booking: t4("Buy at the station; queues can exceed 1 h on holidays.", "在站点购票；节假日排队可能超过 1 小时。", "乗り場で乗車券購入。休日は1時間以上並ぶことも。", "역에서 발권. 연휴에는 대기 시간이 1시간을 넘길 수 있습니다."), time: t4("1 h", "1 小时", "約1時間", "1시간"), tip: t4("Go early morning or late evening to cut the queue.", "清晨或晚上去可以少排队。", "行列を避けるなら早朝か夜の遅い時間帯が狙い目。", "대기 줄을 줄이려면 이른 아침이나 늦은 밤에 방문하세요.") },
      { name: t4("Raffles City skybridge & Chaotianmen", "来福士空中连廊与朝天门", "ラッフルズシティ空中展望デッキ・朝天門", "래플스 시티 스카이브리지 & 차오톈먼"), zh: "来福士", ticket: t4("Observation deck charged separately", "观景台另行收费", "展望デッキは別途有料", "전망대 별도 유료"), booking: t4("Buy on the day.", "当天购票。", "当日購入可。", "당일 구매."), time: t4("1–2 h", "1–2 小时", "1〜2時間", "1~2시간"), tip: t4("Where the Yangtze and Jialing rivers meet.", "长江与嘉陵江在此交汇。", "長江と嘉陵江が合流する重慶のシンボルスポット。", "장강과 자링강이 합류하는 충칭의 대표 랜드마크입니다.") },
      { name: t4("Eling Park & Testbed 2 art district", "鹅岭公园与鹅岭二厂", "鵝嶺公園・鵝嶺二廠アート地区", "어링 공원 & 어링 2공장 예술지구"), zh: "鹅岭二厂", ticket: t4("Free", "免费", "無料", "무료"), booking: t4("No booking needed.", "无需预约。", "予約不要。", "예약 불필요."), time: t4("2 h", "2 小时", "約2時間", "2시간"), tip: t4("Old factory turned creative park with hillside coffee shops.", "旧厂房改造的文创园区，有山坡咖啡馆。", "旧工場をリノベしたおしゃれクリエイティブパーク。見晴らし抜群の丘カフェも充実。", "옛 공장을 개조한 문화예술 단지로 언덕 위 전망 좋은 카페들이 많습니다.") },
    ],
    food: [
      { name: t4("Chongqing hotpot (mild)", "重庆火锅（微辣）", "重慶火鍋（微辣）", "충칭 훠궈(약한 매운맛)"), zh: "重庆火锅（微辣）", pinyin: "Chóngqìng huǒguō (wēi là)", price: "¥80–150", note: t4("Beef-tallow broth, very spicy. Ask for a split pot or “wēi là”.", "牛油锅底，非常辣。可以要鸳鸯锅或“微辣”。", "牛脂ベースの濃厚激辛スープ。初心者には鴛鴦鍋か「微辣（ちょい辛）」指定が必須。", "우지 육수로 매우 매콤합니다. 원앙냄비나 ‘웨이라(微辣)’로 주문하세요.") },
      { name: t4("Chongqing small noodles", "重庆小面", "重慶小麺", "충칭 샤오몐"), zh: "重庆小面", pinyin: "Chóngqìng xiǎomiàn", price: "¥8–15", note: t4("The local breakfast: chili oil and Sichuan pepper.", "当地早餐：红油和花椒。", "ラー油と花椒が香る、重慶っ子の定番朝ごはん。", "고추기름과 화자오가 어우러진 충칭 현지인들의 국민 아침 식사.") },
      { name: t4("Grilled fish", "烤鱼", "重慶式焼き魚（烤魚）", "카오위(충칭식 생선구이)"), zh: "烤鱼", pinyin: "Kǎoyú", price: "¥100–160", note: t4("Whole fish grilled then stewed in spicy sauce.", "整条鱼先烤后在麻辣汤汁中炖煮。", "丸ごと香ばしく焼いた魚を麻辣スープで煮込むダイナミックな名物料理。", "통생선을 바삭하게 구운 뒤 매콤한 마라 소스에 자글자글 끓여 먹는 요리.") },
    ],
    gettingAround: [
      t4("Maps are tricky: buildings have entrances on several “ground” floors. Use the metro (Alipay QR code) and Didi rather than walking long distances.", "地图很难看懂：一栋楼会有好几层“地面”入口。尽量坐地铁（支付宝乘车码）和滴滴，不要长距离步行。", "立体構造ゆえに地図が難解（1階と思ったら11階だった、が日常茶飯事）。長距離徒歩は避け、地下鉄（アリペイQR）とDidiを活用しましょう。", "지형 특성상 건물마다 ‘1층’ 출입구가 여러 층에 있어 지도가 헷갈립니다. 장거리 도보 대신 지하철(알리페이 QR)과 디디를 이용하세요."),
      t4("Chengdu is about 1 h 15 min away by high-speed train.", "坐高铁去成都约 1 小时 15 分钟。", "成都までは高速鉄道で約1時間15分。", "청두까지 고속열차로 약 1시간 15분 소요됩니다."),
      t4("Summer (Jul–Aug) is often 37–41°C — go in spring or autumn.", "夏季（7–8 月）常达 37–41°C——建议春秋季去。", "真夏（7〜8月）は37〜41℃の猛暑になるため、春・秋の訪問がベスト。", "여름(7~8월)은 37~41°C에 달하는 찜통더위이므로 봄·가을 방문을 추천합니다."),
      t4("Instant tax refund is available in major malls.", "主要商场可办理即买即退。", "主要ショッピングモールで即時免税（即買即退）に対応しています。", "주요 대형 쇼핑몰에서 즉시 택스리펀(即买即退)이 가능합니다."),
    ],
    transit240: t4(
      "Chongqing: the whole of Chongqing Municipality. Entry/exit port: Chongqing Jiangbei (CKG). You can combine it with Chengdu (only 11 Sichuan cities allowed).",
      "重庆：重庆市全域。适用出入境口岸：重庆江北国际机场（CKG）。可以与成都组合游（四川只允许 11 个市）。",
      "重慶：重慶市全域が対象。出入国は重慶江北国際空港（CKG）。成都（四川省の対象11市）と組み合わせた周遊も可能です。",
      "충칭: 충칭시 전역 허용. 출입국 공항은 충칭 장베이 국제공항(CKG). 청두(쓰촨성 허용 11개 시)와 연계 여행도 가능합니다."
    ),
    nearby: t4("Chengdu (1 h 15 min), Wulong Karst (2.5 h by road), Dazu Rock Carvings (1.5 h)", "成都（1 小时 15 分钟）、武隆喀斯特（驾车 2.5 小时）、大足石刻（1.5 小时）", "成都（1時間15分）、武隆カルスト（車2.5時間）、大足石刻（1.5時間）", "청두(1시간 15분), 우룽 카르스트(차량 2.5시간), 다쭈 석각(1.5시간)"),
    faq: [
      { q: t4("How much is a taxi from CKG to downtown?", "从江北机场打车到市区多少钱？", "江北空港から市内までのタクシー料金は？", "장베이 공항에서 시내까지 택시비가 얼마인가요?"), a: t4("About ¥55–80 to the Yuzhong peninsula (Jiefangbei / Hongyadong), 35–45 minutes.", "到渝中半岛（解放碑/洪崖洞）约 ¥55–80，35–45 分钟。", "渝中半島（解放碑・洪崖洞エリア）まで35〜45分、約¥55〜80です。", "위중 반도(해방비·홍야동)까지 35~45분 소요되며 약 ¥55~80입니다.") },
      { q: t4("Is Chongqing hotpot too spicy?", "重庆火锅会不会太辣？", "重慶火鍋はかなり辛いですか？", "충칭 훠궈는 너무 맵지 않나요?"), a: t4("It can be. Order a split pot (鸳鸯锅) or ask for “wēi là” (mild).", "有可能。点鸳鸯锅或要求“微辣”。", "本場はかなり刺激的です。二色鍋の「鴛鴦鍋」や「微辣（ちょい辛）」で注文しましょう。", "꽤 매운 편입니다. 반반 냄비(원앙궈)를 시키거나 ‘웨이라(微辣, 약한 매운맛)’로 요청하세요.") },
      { q: t4("Can I go to Chongqing on 240-hour transit?", "240 小时过境免签可以去重庆吗？", "240時間トランジットビザ免除で重慶へ行けますか？", "240시간 무비자 경유로 충칭 방문이 가능한가요?"), a: t4("Yes, the whole municipality is allowed, and you can enter or leave via CKG.", "可以，重庆市全域均可活动，可经江北机场出入境。", "はい、重慶市全域が対象で、江北国際空港（CKG）からの出入国に対応しています。", "네, 충칭시 전역이 허용되며 장베이 국제공항(CKG)으로 출입국할 수 있습니다.") },
      { q: t4("What is the airport trap at CKG?", "江北机场有什么坑？", "江北空港で気をつけるポイントは？", "장베이 공항 이용 시 주의할 점은 무엇인가요?"), a: t4("T2 and T3 are not connected — choose the right terminal when booking Didi.", "T2 与 T3 不相连——叫滴滴时要选对航站楼。", "T2とT3はつながっていません。Didiを配車する際は自分のターミナルを間違えないように指定しましょう。", "T2와 T3가 연결되어 있지 않습니다. 디디를 부를 때 본인이 있는 터미널을 정확히 선택하세요.") },
    ],
  },

  /* ------------------------------------------------------------------ GUILIN */
  {
    id: "guilin",
    name: t4("Guilin & Yangshuo", "桂林 · 阳朔", "桂林・陽朔", "구이린 · 양숴"),
    zh: "桂林 · 阳朔",
    province: t4("Guangxi", "广西", "広西チワン族自治区", "광시 좡족 자치구"),
    image: "https://images.unsplash.com/photo-1537531383496-f4749b8032cf?auto=format&fit=crop&w=1400&q=80",
    summary: t4(
      "China's most famous landscapes: karst peaks, the Li River cruise, bamboo rafts and rice terraces. Carry cash — raft operators often only take personal QR codes.",
      "中国最著名的山水：喀斯特峰林、漓江游船、竹筏和梯田。请带现金——竹筏经营者往往只收个人收款码。",
      "水墨画の世界そのままの桂林・陽朔。奇岩が連なるカルスト絶景、漓江下り、竹いかだ、龍脊棚田が魅力。竹いかだなどは個人用QRのみの場合が多いため現金必携です。",
      "중국 최고의 산수화 절경: 카르스트 봉우리, 리강 유람선, 대나무 뗏목과 다랑논. 뗏목 업체는 개인 QR만 받는 경우가 많으니 현금을 꼭 챙기세요."
    ),
    seoTitle: t4(
      "Guilin & Yangshuo First-Timer Guide (2026): Li River, Bamboo Rafts & Airport Transfer",
      "桂林阳朔首访指南（2026）：漓江、竹筏与机场交通",
      "桂林・陽朔はじめての観光ガイド（2026）：漓江下り・竹いかだ・空港アクセス",
      "구이린 · 양숴 첫 방문 가이드(2026): 리강 유람선, 대나무 뗏목 & 공항 이동"
    ),
    bestTime: t4("Apr–Oct", "4–10 月", "4〜10月", "4~10월"),
    days: t4("3–4 days", "3–4 天", "3〜4日間", "3~4일"),
    budget: t4("¥350–600 / day", "每天 ¥350–600", "1日 ¥350〜600", "하루 ¥350~600"),
    difficulty: 2,
    tapCardOnMetro: false,
    airports: [
      {
        code: "KWL",
        name: t4("Guilin Liangjiang International Airport", "桂林两江国际机场", "桂林両江国際空港", "구이린 량장 국제공항"),
        distance: t4("About 28 km", "约 28 公里", "約28km", "약 28km"),
        transfer: t4("Shuttle bus to Guilin city (40 min, ¥20). Bus to Yangshuo about 90 minutes.", "机场大巴到桂林市区（40 分钟，¥20）。去阳朔的大巴约 90 分钟。", "桂林市内行きリムジンバスは約40分（¥20）。陽朔直行バスは約90分。", "구이린 시내행 공항버스 약 40분(¥20), 양숴 직통 버스는 약 90분 소요."),
        trap: t4(
          "Many direct flights from Korea and Southeast Asia. For travelers from Europe or America, connecting via Seoul or Hong Kong straight to Guilin often saves time compared with a domestic connection.",
          "韩国、东南亚有大量直飞桂林的航班。欧美游客从首尔或香港转机直飞桂林，往往比国内中转更省时间。",
          "韓国や東南アジアからの直行便が豊富。欧米からの旅行者も、中国国内乗継よりソウルや香港経由で桂林へ直行するほうが時短になることが多いです。",
          "한국(인천·부산)에서 구이린 직항 또는 광저우·상하이 환승으로 편리하게 이동할 수 있습니다."
        ),
      },
    ],
    neighborhoods: [
      { name: t4("Yangshuo West Street area", "阳朔西街一带", "陽朔・西街エリア", "양숴 서가(시제) 일대"), zh: "阳朔西街", goodFor: t4("Bars, cafés, easy transport; noisy at night.", "酒吧、咖啡馆，交通方便；夜间较吵。", "バーやカフェが集まり交通至便。夜は賑やかなので静けさ重視なら郊外へ。", "펍과 카페가 많고 교통이 편리하지만 밤에는 다소 시끌벅적합니다.") },
      { name: t4("Yulong River countryside", "遇龙河乡村", "遇龍河カントリーサイド", "위룽강 전원 지역"), zh: "遇龙河", goodFor: t4("Quiet riverside guesthouses among karst peaks, best for cycling and rafts.", "峰林间安静的河边民宿，最适合骑行和竹筏。", "奇岩に囲まれた静かなリバーサイド宿が点在。サイクリングや竹いかだの拠点に最高。", "카르스트 봉우리 사이의 한적한 강변 민박이 모여 있어 자전거 투어와 뗏목 체험에 최적.") },
      { name: t4("Guilin city center (Two Rivers & Four Lakes)", "桂林市中心（两江四湖）", "桂林市内中心部（両江四湖）", "구이린 시내 중심(량장쓰후)"), zh: "两江四湖", goodFor: t4("Close to the Li River cruise pier transfer and the train stations.", "靠近漓江游船码头接驳和火车站。", "漓江クルーズ船着場への送迎や鉄道駅へのアクセスが良く、前泊に便利。", "리강 유람선 선착장 픽업 및 기차역과 가까워 첫날 숙박에 좋습니다.") },
    ],
    attractions: [
      { name: t4("Li River cruise", "漓江游船", "漓江下りクルーズ", "리강 유람선"), zh: "漓江游船", ticket: t4("¥215–450", "¥215–450", "¥215〜450", "¥215~450"), booking: t4("Book at least a day ahead on Trip.com.", "至少提前一天在 Trip.com 预订。", "前日までにTrip.comなどで事前予約推奨。", "최소 하루 전 트립닷컴에서 예약하세요."), time: t4("4–5 h", "4–5 小时", "4〜5時間", "4~5시간"), tip: t4("Guilin → Yangshuo, downstream.", "桂林 → 阳朔，顺流而下。", "桂林から陽朔へ川を下る王道ルート。", "구이린에서 양숴 방향으로 물길을 따라 내려가는 대표 코스입니다.") },
      { name: t4("Yulong River bamboo raft", "遇龙河竹筏", "遇龍河・竹いかだ下り", "위룽강 대나무 뗏목"), zh: "遇龙河竹筏", ticket: t4("¥200 / raft", "¥200 / 筏", "1艘 ¥200", "뗏목당 ¥200"), booking: t4("Book the day before or at the pier.", "前一天预订或在码头购买。", "前日予約または当日船着場で購入。", "전날 예약하거나 선착장 현장 구매."), time: t4("1.5 h", "1.5 小时", "約1.5時間", "1.5시간"), tip: t4("Quieter than the Li River; go in the morning. Raft operators often show a personal WeChat QR code, which foreign-card Alipay/WeChat cannot pay — carry ¥300–500 cash.", "比漓江安静；上午去。竹筏经营者常出示个人微信收款码，绑定外卡的支付宝/微信无法支付——请带 ¥300–500 现金。", "漓江より静かで手漕ぎの情緒満点。午前中がおすすめ。船頭は個人WeChat QRしか持たないことが多く海外カード決済不可のため、¥300〜500の現金を携帯してください。", "리강보다 한적해 오전 방문을 추천합니다. 사공들이 개인 위챗 QR만 제시하는 경우가 많아 해외카드 연동 결제가 안 되므로 현금 ¥300~500을 꼭 챙기세요.") },
      { name: t4("Longji Rice Terraces", "龙脊梯田", "龍脊棚田", "룽지 다랑논(용척제전)"), zh: "龙脊梯田", ticket: t4("¥80", "¥80", "¥80", "¥80"), booking: t4("Buy at the gate.", "现场购票。", "当日窓口で購入。", "현장 발권."), time: t4("Full day", "一整天", "終日", "종일"), tip: t4("Best in May–June (water-filled) and Sep–Oct (golden).", "5–6 月（灌水期）和 9–10 月（金黄期）最佳。", "水を張った5〜6月と黄金色の稲穂が揺れる9〜10月が絶景シーズン。", "물이 차오르는 5~6월과 황금빛으로 물드는 9~10월이 절정입니다.") },
      { name: t4("Xianggong Hill sunrise", "相公山日出", "相公山の朝日", "상공산(샹궁산) 일출"), zh: "相公山", ticket: t4("¥40", "¥40", "¥40", "¥40"), booking: t4("Buy at the gate.", "现场购票。", "当日窓口で購入。", "현장 발권."), time: t4("2 h", "2 小时", "約2時間", "2시간"), tip: t4("The classic Li River viewpoint at sunrise.", "经典的漓江日出观景点。", "蛇行する漓江と奇岩群を朝もや越しに望む定番の絶景スポット。", "굽이치는 리강과 봉우리 위로 떠오르는 일출을 감상하는 대표 명소.") },
      { name: t4("Ten-Mile Gallery cycling", "十里画廊骑行", "十里画廊サイクリング", "십리화랑 자전거 투어"), zh: "十里画廊", ticket: t4("Free (bike rental extra)", "免费（另付租车费）", "無料（レンタサイクル別途）", "무료(자전거 대여 별도)"), booking: t4("No booking needed.", "无需预约。", "予約不要。", "예약 불필요."), time: t4("Half day", "半天", "半日", "반나절"), tip: t4("Flat road through karst scenery — rent a shared bike or e-bike.", "穿行峰林景观的平坦道路——可租共享单车或电动车。", "平坦な道で奇岩の絶景を駆け抜けられます。自転車や電動バイクのレンタルが快適。", "카르스트 절경 사이로 펼쳐진 평탄한 도로—공유자전거나 전기 스쿠터를 빌려 달려보세요.") },
    ],
    food: [
      { name: t4("Guilin rice noodles", "桂林米粉", "桂林ビーフン（桂林米粉）", "구이린 쌀국수"), zh: "桂林米粉", pinyin: "Guìlín mǐfěn", price: "¥8–15", note: t4("The local breakfast.", "当地早餐。", "地元っ子の定番朝ごはん。タレと薬味を混ぜて味わいます。", "현지인들의 대표 아침 식사.") },
      { name: t4("Beer fish", "啤酒鱼", "陽朔ビール魚（啤酒魚）", "맥주 생선찜(피주위)"), zh: "啤酒鱼", pinyin: "Píjiǔ yú", price: "¥80–150", note: t4("Yangshuo specialty.", "阳朔特色菜。", "川魚をビールとトマト・香辛料で煮込んだ陽朔の名物料理。", "강생선을 맥주와 향신료로 졸여낸 양숴 대표 향토 요리.") },
    ],
    gettingAround: [
      t4("Rent an e-bike in Yangshuo (~¥50/day) to explore villages.", "在阳朔租电动车（约 ¥50/天）探访乡村。", "陽朔の村巡りは電動バイクレンタル（1日約¥50）が一番自由で爽快。", "양숴 전원 마을 탐방은 전기 스쿠터 대여(하루 약 ¥50)가 가장 편합니다."),
      t4("Guilin North / West stations have bullet trains to Guangzhou (2.5 h) and Hong Kong (3 h).", "桂林北站/西站有高铁去广州（2.5 小时）和香港（3 小时）。", "桂林北駅・西駅から広州へ2.5時間、香港へ3時間で高速鉄道が直通。", "구이린북역·서역에서 광저우(2.5시간)와 홍콩(3시간)행 고속열차가 운행합니다."),
      t4("Carry small cash for rafts, snacks and drivers who use personal QR codes.", "为竹筏、小吃和使用个人收款码的司机准备零钱。", "竹いかだ、屋台、個人QRしか使えないドライバー向けに少額現金を用意しておきましょう。", "뗏목, 길거리 간식, 개인 QR을 쓰는 기사님들을 위해 소액 현금을 챙기세요."),
    ],
    transit240: t4(
      "Guangxi: only 12 cities — Guilin (including Yangshuo), Nanning, Beihai, Liuzhou, Wuzhou, Fangchenggang, Qinzhou, Guigang, Yulin, Hezhou, Hechi and Laibin. Forbidden: Chongzuo (the Detian cross-border waterfall is in Daxin County, Chongzuo) and Baise. Entry/exit ports: Nanning (NNG), Guilin (KWL), Beihai (BHY) and Beihai seaport.",
      "广西：仅限 12 个市——桂林（含阳朔）、南宁、北海、柳州、梧州、防城港、钦州、贵港、玉林、贺州、河池、来宾。严禁前往：崇左市（德天跨国瀑布在崇左大新县）和百色市。适用出入境口岸：南宁（NNG）、桂林（KWL）、北海（BHY）和北海海港口岸。",
      "広西：対象は12市のみ（桂林〈陽朔含む〉・南寧・北海・柳州・梧州・防城港・欽州・貴港・玉林・賀州・河池・来賓）。崇左市（徳天瀑布）と百色市は立入禁止。出入国は南寧（NNG）・桂林（KWL）・北海（BHY）空港および北海海港。",
      "광시: 12개 시만 허용(구이린〈양숴 포함〉, 난닝, 베이하이, 류저우, 우저우, 팡청강, 친저우, 구이강, 위린, 허저우, 허츠, 라이빈). 금지 구역: 충쭤시(더톈 폭포) 및 바이써시. 출입국 공항/항만: 난닝(NNG), 구이린(KWL), 베이하이(BHY) 및 베이하이 항구."
    ),
    nearby: t4("Guangzhou (2.5 h), Hong Kong (3 h), Longsheng (2 h)", "广州（2.5 小时）、香港（3 小时）、龙胜（2 小时）", "広州（2.5時間）、香港（3時間）、龍勝（2時間）", "광저우(2.5시간), 홍콩(3시간), 룽성(2시간)"),
    faq: [
      { q: t4("Can I pay the bamboo raft with Alipay?", "竹筏可以用支付宝付款吗？", "竹いかだはアリペイで支払えますか？", "대나무 뗏목은 알리페이로 결제할 수 있나요?"), a: t4("Often not: operators usually show a personal QR code, and Alipay/WeChat linked to a foreign card can only pay registered merchant codes. Carry ¥300–500 in cash.", "往往不行：经营者通常出示个人收款码，而绑定外卡的支付宝/微信只能向注册商户收款码付款。请带 ¥300–500 现金。", "使えないことが多いです。個人用QRが多く、海外カード連携のアリペイ／WeChatは店舗用QRにしか払えません。現金¥300〜500をお持ちください。", "안 되는 경우가 많습니다. 개인 QR을 제시하는 경우가 대부분이라 해외카드 연동 알리페이/위챗으로는 결제가 불가하므로 현금 ¥300~500을 준비하세요.") },
      { q: t4("Is Yangshuo allowed on 240-hour transit?", "240 小时过境免签可以去阳朔吗？", "240時間トランジットビザ免除で陽朔へ行けますか？", "240시간 무비자 경유로 양숴에 갈 수 있나요?"), a: t4("Yes. Guilin (including Yangshuo) is one of the 12 allowed Guangxi cities. Detian Waterfall (Chongzuo) and Baise are not allowed.", "可以。桂林（含阳朔）是广西允许的 12 个市之一。德天瀑布（崇左）和百色不可前往。", "はい。陽朔を含む桂林市は広西の対象12市に入っています。ただし徳天瀑布（崇左市）と百色市は不可です。", "네. 양숴가 포함된 구이린시는 광시 허용 12개 시에 속합니다. 단, 더톈 폭포(충쭤)와 바이써는 방문 불가합니다.") },
      { q: t4("How do I get from Guilin airport to Yangshuo?", "怎么从桂林机场去阳朔？", "桂林空港から陽朔への行き方は？", "구이린 공항에서 양숴로 어떻게 가나요?"), a: t4("A direct bus takes about 90 minutes. The shuttle bus to Guilin city takes 40 minutes (¥20).", "直达大巴约 90 分钟。到桂林市区的机场大巴 40 分钟（¥20）。", "陽朔行きの直行バスで約90分です。桂林市内行きの空港バスは40分（¥20）です。", "양숴행 직통 버스로 약 90분 걸립니다. 구이린 시내행 공항버스는 40분(¥20)입니다.") },
      { q: t4("Is there visa-free entry to Guilin from Hong Kong?", "从香港可以免签入境桂林吗？", "香港から桂林へビザ免除で入国できますか？", "홍콩에서 구이린으로 무비자 입국이 가능한가요?"), a: t4("Yes, for groups: citizens of countries with diplomatic ties to China joining a registered Hong Kong or Macau travel agency tour (2 people or more) can enter Guilin visa-free for 144 hours (6 days).", "可以，限团队：与中国建交国家的公民参加香港或澳门合法注册旅行社组团（2 人起），可免签进入桂林停留 144 小时（6 天）。", "はい、団体ツアー枠があります。国交のある国の国民が香港・マカオ登録旅行会社の2名以上のツアーに参加する場合、桂林へ144時間（6日間）ビザ免除で入国できます。", "네, 단체 투어에 한해 가능합니다. 중국 수교국 국민이 홍콩·마카오 정식 등록 여행사 투어(2인 이상)로 참가하면 구이린 144시간(6일) 무비자 입국이 가능합니다.") },
    ],
  },

  /* ------------------------------------------------------------------ ZHANGJIAJIE */
  {
    id: "zhangjiajie",
    name: t4("Zhangjiajie", "张家界", "張家界", "장가계"),
    zh: "张家界",
    province: t4("Hunan", "湖南", "湖南省", "후난성"),
    image: "https://images.unsplash.com/photo-1561031454-4f1331bd2a34?auto=format&fit=crop&w=1400&q=80",
    summary: t4(
      "The “Avatar” sandstone pillars of Wulingyuan and Tianmen Mountain's cliff cableway. Cable-car time slots sell out 3 days ahead; the whole of Hunan is allowed on 240h transit.",
      "武陵源的“阿凡达”砂岩峰林和天门山的悬崖索道。索道时段票提前 3 天售罄；240 小时过境免签湖南全省可去。",
      "映画『アバター』のモデルとなった武陵源の奇岩群と、天門山の断崖絶壁ロープウェイ。ロープウェイの時間帯指定券は3日前には完売するため早めの予約が必須。240時間ビザ免除で湖南省全域を旅できます。",
      "영화 <아바타>의 배경이 된 무릉원 석봉과 천문산 절벽 케이블카의 도시. 한국인은 30일 무비자 입국이 가능하며, 성수기 케이블카 시간대 티켓은 3일 전 매진되므로 사전 예매가 필수입니다."
    ),
    seoTitle: t4(
      "Zhangjiajie First-Timer Guide (2026): Tianmen Mountain Cable Car Lines, Tickets & Airport",
      "张家界首访指南（2026）：天门山索道线路、门票与机场",
      "張家界はじめての観光ガイド（2026）：天門山ロープウェイA/B線・チケット予約・空港",
      "장가계 첫 방문 가이드(2026): 천문산 케이블카 코스, 입장권 & 공항"
    ),
    bestTime: t4("Apr–Jun, Sep–Nov", "4–6 月、9–11 月", "4〜6月、9〜11月", "봄·가을"),
    days: t4("3 days", "3 天", "3日間", "3박 4일"),
    budget: t4("¥450–800 / day", "每天 ¥450–800", "1日 ¥450〜800", "하루 ¥450~800 (약 ₩86,000~154,000)"),
    difficulty: 3,
    tapCardOnMetro: false,
    airports: [
      {
        code: "DYG",
        name: t4("Zhangjiajie Hehua International Airport", "张家界荷花国际机场", "張家界荷花国際空港", "장가계 허화 국제공항"),
        distance: t4("About 6 km from the city", "距市区约 6 公里", "市内から約6km", "시내에서 약 6km"),
        transfer: t4(
          "Taxi to the Tianmen Mountain cableway lower station only 15 minutes (about ¥20). Taxi to Wulingyuan (Zhangjiajie National Forest Park) about 45 minutes (about ¥90–110).",
          "打车到天门山索道下站只要 15 分钟（约 ¥20）。打车去武陵源（张家界国家森林公园）约 45 分钟（约 ¥90–110）。",
          "天門山ロープウェイ下駅までタクシーでわずか15分（約¥20）。武陵源（張家界国家森林公園）までは約45分（約¥90〜110）。",
          "천문산 케이블카 하부 승강장까지 택시로 단 15분(약 ¥20 / ₩3,800). 무릉원(장가계 국가삼림공원)까지는 약 45분(약 ¥90~110 / ₩17,000~21,000)."
        ),
        trap: t4(
          "Many direct flights from Korea and Southeast Asia. Travelers from Europe or America often save time by connecting via Seoul or Hong Kong directly to Zhangjiajie instead of connecting domestically.",
          "韩国、东南亚有大量直飞张家界的航班。欧美游客从首尔或香港转机直飞张家界，往往比国内中转更省时间。",
          "韓国・東南アジアからの直行便が多数就航。欧米からの訪問者も中国国内乗継よりソウルや香港経由で直行するほうが効率的です。",
          "인천·부산·청주·대구 등 한국 주요 공항에서 장가계 허화 공항(DYG) 직항편이 다수 운항됩니다(비행 약 3시간 30분). 공항이 시내·천문산과 매우 가까워 도착 첫날부터 일정 소화가 편합니다."
        ),
      },
    ],
    neighborhoods: [
      { name: t4("Wulingyuan", "武陵源", "武陵源エリア", "무릉원"), zh: "武陵源", goodFor: t4("Next to the National Forest Park gates — best for 2+ days of hiking.", "紧邻国家森林公园入口——最适合 2 天以上的徒步。", "国家森林公園のゲート至近。2日以上かけてじっくり絶景ハイクするならここ。", "국가삼림공원 입구 바로 옆—2일 이상 여유롭게 트레킹할 때 최적.") },
      { name: t4("Zhangjiajie city center", "张家界市区", "張家界市街", "장가계 시내"), zh: "张家界市区", goodFor: t4("Walk to the Tianmen Mountain cableway station; close to the airport and train station.", "步行可达天门山索道站；靠近机场和火车站。", "天門山ロープウェイ乗り場へ徒歩圏内。空港・鉄道駅にも近く前泊・後泊に便利。", "천문산 케이블카역 도보 이동 가능, 공항과 기차역이 가까워 편리합니다.") },
    ],
    attractions: [
      {
        name: t4("Tianmen Mountain", "天门山", "天門山", "천문산"),
        zh: "天门山",
        ticket: t4("About ¥258–278 including cableway (varies by line)", "约 ¥258–278，含索道（因线路而异）", "約¥258〜278（ロープウェイ込・コース別）", "약 ¥258~278 (약 ₩50,000~53,000 · 케이블카 포함, 코스별 상이)"),
        booking: t4(
          "Book 3–7 days ahead and choose a cableway line and time slot (A/B/C lines). In peak season time slots sell out 3 days ahead. Open all year.",
          "提前 3–7 天预订，选择索道线路和时段（A/B/C 线）。旺季索道时段票提前 3 天就会售罄。全年开放。",
          "3〜7日前にコース（A/B/C線）と入場時間帯を指定して予約。繁忙期は3日前に完売します。年中無休。",
          "3~7일 전 코스(A/B/C선)와 시간대를 지정해 예매하세요. 성수기에는 3일 전 매진됩니다. 연중무휴."
        ),
        time: t4("Full day", "一整天", "終日", "종일"),
        tip: t4(
          "Line A: cableway up, express cableway down. Line B: express cableway up, big cableway down. Lock in your ticket early.",
          "A 线：索道上、快线索道下。B 线：快线索道上、大索道下。一定要提前锁票。",
          "A線は長距離大ロープウェイで登り快線で下山、B線は逆ルート。人気時間帯はすぐ埋まるため早期手配が必須。",
          "A코스는 대케이블카 상행·쾌속선 하행, B코스는 반대입니다. 원하는 시간대를 일찍 확보하세요."
        ),
      },
      {
        name: t4("Zhangjiajie National Forest Park (Wulingyuan)", "张家界国家森林公园（武陵源）", "張家界国家森林公園（武陵源）", "장가계 국가삼림공원(무릉원)"),
        zh: "张家界国家森林公园",
        ticket: t4("About ¥225 (multi-day pass) + Bailong Elevator / cableways extra", "约 ¥225（多日通票）+ 百龙天梯/索道另付", "約¥225（複数日有効）＋百龍エレベーター・ロープウェイ別", "약 ¥225 (약 ₩43,000 · 다일권) + 백룡 엘리베이터·케이블카 별도"),
        booking: t4("Book 3–7 days ahead and choose cableway time slots. Open all year.", "提前 3–7 天预订并选择索道时段。全年开放。", "3〜7日前に予約し、ロープウェイの時間帯を指定。年中無休。", "3~7일 전 예약 및 케이블카 시간대 선택. 연중무휴."),
        time: t4("1–2 days", "1–2 天", "1〜2日間", "1~2일"),
        tip: t4("Yuanjiajie and Tianzi Mountain are the “Avatar” pillars. Start at opening to beat tour groups.", "袁家界和天子山就是“阿凡达”峰林。开门即进园以避开旅行团。", "袁家界と天子山が『アバター』さながらの絶景エリア。団体客を避けるため開園と同時に入園しましょう。", "원가계와 천자산이 바로 <아바타> 속 석봉 절경입니다. 단체 관광객을 피하려면 개장 직후 입장하세요."),
      },
      { name: t4("Fenghuang Ancient Town", "凤凰古城", "鳳凰古城", "봉황고성(펑황고성)"), zh: "凤凰古城", ticket: t4("Free to enter town", "进古城免费", "古城入場無料", "고성 입장 무료"), booking: t4("No booking needed.", "无需预约。", "予約不要。", "예약 불필요."), time: t4("1 day", "1 天", "1日", "1일"), tip: t4("About 1 h by bullet train. Stilt houses on the Tuojiang River at twilight. Inside the 240-hour area (all of Hunan).", "坐高铁约 1 小时。黄昏时沱江边的吊脚楼。在 240 小时允许区域内（湖南全省）。", "高速鉄道で約1時間。夕暮れ時に灯る沱江沿いの高床式木造家屋が幻想的。湖南省全域が240時間ビザ免除対象なので訪問OK。", "장가계서역에서 고속열차로 약 1시간 거리. 해 질 녘 퉈강변 전통 누각 야경이 환상적입니다.") },
    ],
    food: [
      { name: t4("Tujia smoked pork", "土家腊肉", "トゥチャ族の燻製豚肉（土家臘肉）", "투자족 훈제 돼지고기(라러우)"), zh: "土家腊肉", pinyin: "Tǔjiā làròu", price: "¥40–80", note: t4("Smoked cured pork, often stir-fried with chili.", "烟熏腊肉，常与辣椒同炒。", "じっくり燻製した豚肉を唐辛子と炒めた香ばしい郷土料理。", "은은하게 훈연한 돼지고기를 고추와 함께 볶아낸 향토 요리.") },
      { name: t4("Three-pot stew", "三下锅", "三下鍋（張家界名物ピリ辛鍋）", "싼샤궈(장가계 모둠 볶음전골)"), zh: "三下锅", pinyin: "Sān xià guō", price: "¥60–120", note: t4("Local dry pot of mixed meats — spicy.", "当地干锅，多种肉类混炖——辣。", "複数の肉や具材をピリ辛に煮詰める張家界のご当地ドライ鍋。", "여러 가지 고기를 매콤하게 볶아 끓여내는 장가계 대표 로컬 전골.") },
      { name: t4("Hunan rice noodles", "湖南米粉", "湖南ビーフン（米粉）", "후난 쌀국수"), zh: "米粉", pinyin: "Mǐfěn", price: "¥10–15", note: t4("Cheap breakfast; ask for “bú là” if you don't want chili.", "便宜的早餐；不吃辣请说“不辣”。", "コスパ抜群の朝ごはん。辛さが苦手なら「ブーラー（不辣）」と伝えて。", "가성비 좋은 아침 식사. 매운맛을 원치 않으면 ‘부라(不辣)’라고 말하세요.") },
    ],
    gettingAround: [
      t4("There is no metro. Use Didi or taxis between the city, Tianmen Mountain and Wulingyuan.", "这里没有地铁。市区、天门山和武陵源之间请用滴滴或出租车。", "地下鉄はありません。市街地・天門山・武陵源の移動はDidiやタクシーを利用します。", "지하철이 없으므로 시내·천문산·무릉원 간 이동은 디디나 택시를 이용하세요."),
      t4("Don't haul a big suitcase up the mountain: have your hotel call SF Express to ship it to your next city's hotel (a 20 kg case costs ¥50–90 by land).", "别拖着大箱子上山：让酒店叫顺丰速运把箱子寄到下一座城市的酒店（20 公斤大箱子陆运 ¥50–90）。", "大きなスーツケースを持って山を移動するのはNG。ホテルから順豊速運（SF Express）で次の都市のホテルへ送れます（20kg陸送で¥50〜90）。", "큰 캐리어를 끌고 산에 가지 마세요. 호텔에서 순펑택배(SF Express)로 다음 도시 호텔까지 부칠 수 있습니다(20kg 육상 운송 ¥50~90 / 약 ₩9,600~17,300)."),
      t4("Expect many stairs and long walks — good shoes and rain gear.", "台阶多、步行距离长——请穿好鞋并带雨具。", "階段と長距離歩行が多いため、履き慣れたスニーカーと雨具は必携です。", "계단과 도보 구간이 많으므로 편한 운동화와 우비를 꼭 챙기세요."),
    ],
    transit240: t4(
      "Hunan: the whole province (including Changsha, Zhangjiajie and Fenghuang Ancient Town). Entry/exit ports: Changsha Huanghua (CSX) and Zhangjiajie Hehua (DYG).",
      "湖南：全省（含长沙、张家界、凤凰古城）。适用出入境口岸：长沙黄花国际机场（CSX）和张家界荷花国际机场（DYG）。",
      "湖南省：全省が滞在可能（長沙・張家界・鳳凰古城を含む）。出入国は長沙黄花国際空港（CSX）と張家界荷花国際空港（DYG）。",
      "대한민국 여권 소지자는 30일 무비자 입국이 가능해 장가계 공항(DYG) 직항 왕복으로 별도 비자 없이 자유롭게 여행할 수 있습니다(타 국적 240시간 경유 시에도 후난성 전역 허용)."
    ),
    nearby: t4("Fenghuang (1 h by train), Changsha (3.5 h), Chongqing (flight)", "凤凰（火车 1 小时）、长沙（3.5 小时）、重庆（坐飞机）", "鳳凰古城（鉄道1時間）、長沙（3.5時間）、重慶（飛行機）", "봉황고성(기차 1시간), 창사(3.5시간), 충칭(항공)"),
    faq: [
      { q: t4("Which Tianmen Mountain line should I choose?", "天门山应该选哪条线？", "天門山はA線とB線どちらを選ぶべき？", "천문산은 어떤 코스를 선택하는 게 좋나요?"), a: t4("Line A goes up by cableway and down by express cableway; Line B goes up by express cableway and down by the big cableway. Book 3–7 days ahead — peak slots sell out 3 days before.", "A 线索道上、快线索道下；B 线快线索道上、大索道下。提前 3–7 天预订——旺季时段提前 3 天售罄。", "A線は大ロープウェイ上り・快線下り、B線は快線上り・大ロープウェイ下りです。繁忙期は3日前に完売するため3〜7日前に予約しましょう。", "A코스는 대케이블카 상행·쾌속선 하행, B코스는 쾌속선 상행·대케이블카 하행입니다. 성수기에는 3일 전 매진되니 3~7일 전 예매하세요.") },
      { q: t4("How far is the airport from Tianmen Mountain?", "机场离天门山多远？", "空港から天門山まではどのくらいかかりますか？", "공항에서 천문산까지 얼마나 걸리나요?"), a: t4("About 15 minutes by taxi (about ¥20). Wulingyuan is about 45 minutes (¥90–110).", "打车约 15 分钟（约 ¥20）。到武陵源约 45 分钟（¥90–110）。", "タクシーで約15分（約¥20）と至近です。武陵源までは約45分（¥90〜110）。", "택시로 약 15분(약 ¥20 / ₩3,800)으로 매우 가깝습니다. 무릉원까지는 약 45분(¥90~110 / 약 ₩17,300~21,100) 걸립니다.") },
      { q: t4("Can I visit Zhangjiajie on 240-hour transit?", "240 小时过境免签可以去张家界吗？", "240時間トランジットビザ免除で張家界へ行けますか？", "한국인은 장가계 갈 때 비자가 필요한가요?"), a: t4("Yes. All of Hunan is allowed, and you can even enter or exit at Zhangjiajie airport (DYG).", "可以。湖南全省均可活动，甚至可以从张家界机场（DYG）出入境。", "はい。湖南省全域が対象で、張家界空港（DYG）からの直接の出入国も可能です。", "아니요! 대한민국 여권 소지자는 30일 무비자 입국 대상(2028년 12월 31일까지 연장)이므로 장가계 직항 왕복 시 비자 없이 여권만으로 입국할 수 있습니다.") },
      { q: t4("How many days do I need?", "需要几天？", "観光には何日必要ですか？", "며칠 정도 일정이 적당한가요?"), a: t4("Three days: one for Tianmen Mountain and two for Wulingyuan; add a day for Fenghuang.", "三天：天门山一天，武陵源两天；凤凰再加一天。", "基本は3日間（天門山1日＋武陵源2日）。鳳凰古城も巡るならさらに1日追加してください。", "3일을 추천합니다(천문산 1일 + 무릉원 2일). 봉황고성까지 다녀오려면 하루를 더하세요.") },
    ],
  },

  /* ------------------------------------------------------------------ YUNNAN */
  {
    id: "yunnan",
    name: t4("Lijiang & Dali", "丽江 · 大理", "麗江・大理", "리장 · 다리"),
    zh: "丽江 · 大理",
    province: t4("Yunnan", "云南", "雲南省", "윈난성"),
    image: "https://images.unsplash.com/photo-1677922069736-288fd584c916?auto=format&fit=crop&w=1400&q=80",
    summary: t4(
      "Old towns, snow mountains, Erhai Lake and minority cultures, with mild weather all year. On 240-hour transit Shangri-La is off-limits — only 9 Yunnan areas are allowed.",
      "古城、雪山、洱海和少数民族文化，全年气候温和。240 小时过境免签不能去香格里拉——云南只允许 9 个市州。",
      "古都の街並み、万年雪をいただく雪山、洱海、少数民族文化が調和する雲南。年間を通じて穏やかな気候が魅力ですが、240時間ビザ免除は雲南9市州限定（シャングリラは不可）なので要注意。",
      "고성, 설산, 얼하이 호수와 소수민족 문화가 어우러진 사계절 온화한 여행지. 단, 240시간 무비자 경유 시 윈난성 9개 지역만 허용되며 샹그릴라는 방문 불가하니 주의하세요."
    ),
    seoTitle: t4(
      "Lijiang & Dali First-Timer Guide (2026): Kunming Airport, Trains & 240h Transit Limits",
      "丽江大理首访指南（2026）：昆明机场、火车与 240 小时过境限制",
      "麗江・大理はじめての観光ガイド（2026）：昆明空港・高速鉄道・240時間制限エリア",
      "리장 · 다리 첫 방문 가이드(2026): 쿤밍 공항, 고속열차 & 240시간 경유 제한"
    ),
    bestTime: t4("Mar–May, Sep–Nov", "3–5 月、9–11 月", "3〜5月、9〜11月", "3~5월, 9~11월"),
    days: t4("4–5 days", "4–5 天", "4〜5日間", "4~5일"),
    budget: t4("¥350–650 / day", "每天 ¥350–650", "1日 ¥350〜650", "하루 ¥350~650"),
    difficulty: 2,
    tapCardOnMetro: false,
    airports: [
      {
        code: "KMG",
        name: t4("Kunming Changshui International Airport", "昆明长水国际机场", "昆明長水国際空港", "쿤밍 창수이 국제공항"),
        distance: t4("About 26 km (35 min)", "约 26 公里（35 分钟）", "約26km（約35分）", "약 26km(35분)"),
        transfer: t4(
          "Metro Line 6, then Line 3 into the city; or taxi to Kunming Station / Kunming South and take the high-speed train: 2 h to Dali, 3.5 h to Lijiang.",
          "地铁 6 号线转 3 号线进市区；或者打车去昆明站/昆明南站直接坐高铁：2 小时到大理，3.5 小时到丽江。",
          "地下鉄6号線→3号線で市内へ。またはタクシーで昆明駅・昆明南駅へ向かい高速鉄道に乗車（大理まで2時間、麗江まで3.5時間）。",
          "지하철 6호선에서 3호선 환승으로 시내 진입, 또는 택시로 쿤밍역·쿤밍남역 이동 후 고속열차 탑승(다리 2시간, 리장 3.5시간)."
        ),
        trap: t4(
          "The cheapest gateway into southwest China from Southeast Asia (Bangkok, Kuala Lumpur, Singapore, Vientiane). Kunming is about 1,890 m above sea level — take it easy and don't run around on the first day.",
          "东南亚（曼谷、吉隆坡、新加坡、万象）飞进中国西南最便宜的大门。昆明海拔约 1,890 米——第一天别剧烈奔跑。",
          "バンコク、クアラルンプール、シンガポール、ビエンチャンなど東南アジアから中国南西部への最安ゲートウェイ。昆明は標高約1,890mあるため、到着初日は無理に動き回らないのがコツ。",
          "방콕·쿠알라룸푸르·싱가포르·비엔티안 등 동남아에서 중국 서남부로 들어오는 가장 저렴한 관문입니다. 쿤밍은 해발 약 1,890m이므로 첫날은 무리하게 뛰어다니지 마세요."
        ),
      },
      {
        code: "LJG",
        name: t4("Lijiang Sanyi International Airport", "丽江三义国际机场", "麗江三義国際空港", "리장 싼이 국제공항"),
        distance: t4("About 30 km (40 min)", "约 30 公里（40 分钟）", "約30km（約40分）", "약 30km(40분)"),
        transfer: t4("Airport bus or taxi to Lijiang Old Town.", "机场大巴或出租车到丽江古城。", "空港バスまたはタクシーで麗江古城へ。", "공항버스 또는 택시로 리장 고성 이동."),
        trap: t4("A 240-hour transit entry/exit port. Lijiang is at about 2,400 m — nights are cold.", "240 小时过境免签适用出入境口岸。丽江海拔约 2,400 米——夜间寒冷。", "240時間ビザ免除の出入国対象空港。標高約2,400mのため夜間は冷え込みます。", "240시간 무비자 경유 출입국 공항입니다. 해발 약 2,400m로 밤에는 쌀쌀합니다."),
      },
      {
        code: "Mohan",
        name: t4("Mohan railway port (China–Laos Railway)", "磨憨铁路口岸（中老铁路）", "磨憨鉄道口岸（中国ラオス鉄道）", "모한 철도 국경(중국-라오스 철도)"),
        distance: t4("Border with Laos", "中老边境", "ラオス国境", "중국-라오스 국경"),
        transfer: t4("Cross-border China–Laos Railway trains enter and leave China here.", "中老铁路跨境列车在此入出境。", "中国ラオス鉄道の国際列車がここで出入国手続きを行います。", "중국-라오스 국제 열차가 이곳에서 출입국 수속을 진행합니다."),
        trap: t4("A 240-hour transit entry/exit port — you can arrive by train from Laos.", "240 小时过境免签适用出入境口岸——可以从老挝坐火车入境。", "240時間ビザ免除の対象口岸のため、ラオスから列車で陸路入国することも可能です。", "240시간 무비자 경유 출입국 지점으로 라오스에서 기차로 입국할 수 있습니다."),
      },
    ],
    neighborhoods: [
      { name: t4("Dali Old Town", "大理古城", "大理古城", "다리 고성"), zh: "大理古城", goodFor: t4("Cafés, guesthouses, bike rental for Erhai Lake.", "咖啡馆、民宿，可租车环洱海。", "カフェやゲストハウスが集まり、洱海サイクリングのレンタサイクル拠点に最適。", "감성 카페와 게스트하우스가 많고 얼하이 호수 자전거 대여에 편리.") },
      { name: t4("Xizhou (Dali)", "喜洲（大理）", "喜洲（大理）", "시저우(다리)"), zh: "喜洲", goodFor: t4("Bai courtyards among rice fields, quieter than the old town.", "稻田间的白族院落，比古城安静。", "田園に佇むペー族の伝統建築が美しく、古城より静かに過ごせます。", "논밭 사이 바이족 전통 가옥이 어우러져 고성보다 한적합니다.") },
      { name: t4("Lijiang Old Town / Baisha Village", "丽江古城 / 白沙古镇", "麗江古城・白沙古鎮", "리장 고성 / 바이샤 고진"), zh: "白沙古镇", goodFor: t4("Baisha is calm and faces Jade Dragon Snow Mountain; the old town is lively.", "白沙宁静，正对玉龙雪山；古城热闹。", "玉龍雪山を正面に望む白沙古鎮はのどか、麗江古城は夜まで賑やか。", "바이샤 고진은 옥룡설산을 마주한 고요한 분위기, 리장 고성은 활기찹니다.") },
    ],
    attractions: [
      { name: t4("Lijiang Old Town", "丽江古城", "麗江古城", "리장 고성"), zh: "丽江古城", ticket: t4("¥50 maintenance fee", "¥50 古城维护费", "古城維持費 ¥50", "고성 유지비 ¥50"), booking: t4("No booking needed.", "无需预约。", "予約不要。", "예약 불필요."), time: t4("Half day", "半天", "半日", "반나절"), tip: t4("Early morning is quiet and beautiful.", "清晨安静又美丽。", "人の少ない早朝の石畳散策が格別の美しさ。", "인파가 없는 이른 아침 산책이 가장 고즈넉하고 아름답습니다.") },
      { name: t4("Jade Dragon Snow Mountain", "玉龙雪山", "玉龍雪山", "옥룡설산"), zh: "玉龙雪山", ticket: t4("¥100 + cable car ¥120+", "¥100 + 索道 ¥120 起", "入場¥100＋ロープウェイ¥120〜", "¥100 + 케이블카 ¥120~"), booking: t4("Book the cable car several days ahead.", "索道需提前几天预订。", "ロープウェイは数日前の事前予約が必須。", "케이블카는 며칠 전 미리 예매하세요."), time: t4("Full day", "一整天", "終日", "종일"), tip: t4("Altitude 4,500 m at the top — go slowly.", "山顶海拔 4,500 米——慢慢走。", "山頂付近は標高4,500m。高山病予防のためゆっくり歩きましょう。", "정상 부근 해발 4,500m이므로 고산병 예방을 위해 천천히 움직이세요.") },
      { name: t4("Erhai Lake cycling", "洱海生态廊道骑行", "洱海エコロード・サイクリング", "얼하이 호수 생태도로 자전거 투어"), zh: "洱海生态廊道", ticket: t4("Free", "免费", "無料", "무료"), booking: t4("No booking needed.", "无需预约。", "予約不要。", "예약 불필요."), time: t4("Half day", "半天", "半日", "반나절"), tip: t4("Rent e-bikes in Dali Old Town or Xizhou.", "在大理古城或喜洲租电动车。", "大理古城や喜洲で電動バイク・自転車を借りて湖畔を快走。", "다리 고성이나 시저우에서 전기 자전거나 스쿠터를 빌려 호숫가를 달려보세요.") },
      { name: t4("Tiger Leaping Gorge", "虎跳峡", "虎跳峡", "호도협(후탸오샤)"), zh: "虎跳峡", ticket: t4("¥45", "¥45", "¥45", "¥45"), booking: t4("Buy at the gate.", "现场购票。", "当日窓口で購入。", "현장 발권."), time: t4("1–2 days", "1–2 天", "1〜2日間", "1~2일"), tip: t4("The 2-day High Trail is one of China's best hikes. It lies in Lijiang (allowed), but the far side and Shangri-La are in Diqing (not allowed on 240-hour transit).", "两天的高路徒步是中国最好的徒步路线之一。虎跳峡在丽江境内（允许），但对岸及香格里拉属迪庆州（240 小时过境免签不可前往）。", "1泊2日のハイトレイルは中国屈指の絶景トレッキング。麗江側（対象内）ですが、対岸やシャングリラは迪慶州のため240時間ビザ免除では立入不可。", "1박 2일 하이 트레일은 중국 최고의 트레킹 코스 중 하나. 리장 관할(허용)이지만 강 건너편과 샹그릴라는 디칭주 소속으로 240시간 무비자 경유 시 진입 불가합니다.") },
    ],
    food: [
      { name: t4("Crossing-the-Bridge Noodles", "过桥米线", "過橋米線", "과교미선(궈차오미셴)"), zh: "过桥米线", pinyin: "Guòqiáo mǐxiàn", price: "¥25–50", note: t4("Hot broth — add the ingredients yourself.", "热汤——自己把配料放进去。", "油膜で蓋をした超熱々スープに、自分で具材と米線を入れて食べる雲南名物。", "뜨거운 육수에 신선한 고명과 쌀국수를 직접 넣어 먹는 윈난 대표 요리.") },
      { name: t4("Wild mushroom hotpot", "菌子火锅", "野生キノコ鍋（菌子火鍋）", "야생 버섯 훠궈"), zh: "菌子火锅", pinyin: "Jùnzi huǒguō", price: "¥100–200", note: t4("Season: Jun–Sep. Cook fully!", "季节：6–9 月。一定要煮熟！", "旬は6〜9月。旨味爆発の絶品鍋ですが、タイマー通りに完全加熱してから食べて！", "제철은 6~9월. 깊은 감칠맛이 일품이지만 반드시 충분히 익혀 드세요!") },
      { name: t4("Xizhou Baba", "喜洲粑粑", "喜洲粑粑（パリパリおやき）", "시저우 바바(전통 납작빵)"), zh: "喜洲粑粑", pinyin: "Xǐzhōu bāba", price: "¥5–10", note: t4("Crispy flatbread, sweet or savory.", "酥脆的饼，有甜有咸。", "外はサクサクの焼きパン。甘い薔薇餡と塩味（豚肉・ネギ）の2種類が定番。", "겉이 바삭한 전통 납작빵으로 달콤한 맛과 짭짤한 맛 중 고를 수 있습니다.") },
    ],
    gettingAround: [
      t4("Bullet trains connect Kunming, Dali and Lijiang (Kunming → Dali 2 h, Kunming → Lijiang 3.5 h).", "高铁连接昆明、大理和丽江（昆明 → 大理 2 小时，昆明 → 丽江 3.5 小时）。", "昆明・大理・麗江間は高速鉄道で快適に接続（昆明→大理2時間、昆明→麗江3.5時間）。", "쿤밍·다리·리장 간 고속열차가 잘 연결되어 있습니다(쿤밍→다리 2시간, 쿤밍→리장 3.5시간)."),
      t4("Bring a warm jacket — nights are cold above 2,000 m.", "带件保暖外套——海拔 2,000 米以上夜间寒冷。", "標高2,000m超のため朝晩はぐっと冷え込みます。防寒ジャケットを必ず持参。", "해발 2,000m 이상이라 밤에는 매우 쌀쌀합니다. 따뜻한 겉옷을 챙기세요."),
      t4("Didi works in Dali and Lijiang; hire a driver for Tiger Leaping Gorge.", "大理和丽江可以用滴滴；去虎跳峡请包车。", "大理・麗江市内はDidiが便利。虎跳峡へはチャーター車の手配がおすすめです。", "다리와 리장 시내는 디디가 잘 잡히며, 호도협은 차량 대절을 추천합니다."),
    ],
    transit240: t4(
      "Yunnan: only 9 cities/prefectures — Kunming, Dali, Lijiang, Xishuangbanna, Yuxi, Chuxiong, Honghe, Wenshan and Pu'er. Forbidden: Shangri-La / Meili Snow Mountain (Diqing Tibetan Autonomous Prefecture), Tengchong (Baoshan) and Ruili (Dehong). Entry/exit ports: Kunming Changshui (KMG), Lijiang Sanyi (LJG) and the Mohan railway port (China–Laos Railway).",
      "云南：仅限 9 个市州——昆明、大理、丽江、西双版纳、玉溪、楚雄、红河、文山、普洱。严禁前往：香格里拉/梅里雪山（属迪庆藏族自治州）、腾冲（属保山市）、瑞丽（属德宏州）。适用出入境口岸：昆明长水国际机场（KMG）、丽江三义国际机场（LJG）和磨憨铁路口岸（中老铁路）。",
      "雲南省：対象は9市州のみ（昆明・大理・麗江・シーサンパンナ・玉渓・楚雄・紅河・文山・普洱）。シャングリラ・梅里雪山（迪慶州）、騰衝（保山市）、瑞麗（徳宏州）は立入禁止。出入国は昆明長水（KMG）・麗江三義（LJG）・磨憨鉄道口岸。",
      "윈난성: 9개 시·주만 허용(쿤밍, 다리, 리장, 시솽반나, 위시, 추슝, 훙허, 원산, 푸얼). 금지 구역: 샹그릴라·메이리 설산(디칭주), 텅충(바오산시), 루이리(더훙주). 출입국: 쿤밍 창수이(KMG), 리장 싼이(LJG), 모한 철도 국경."
    ),
    nearby: t4("Shangri-La (1.5 h by train — not allowed on 240-hour transit), Kunming (2–3.5 h), Xishuangbanna (train)", "香格里拉（火车 1.5 小时——240 小时过境免签不可前往）、昆明（2–3.5 小时）、西双版纳（火车）", "シャングリラ（鉄道1.5時間・240時間ビザ免除では不可）、昆明（2〜3.5時間）、シーサンパンナ（鉄道）", "샹그릴라(기차 1.5시간 — 240시간 무비자 경유 불가), 쿤밍(2~3.5시간), 시솽반나(기차)"),
    faq: [
      { q: t4("Can I go to Shangri-La on 240-hour transit?", "240 小时过境免签可以去香格里拉吗？", "240時間トランジットビザ免除でシャングリラへ行けますか？", "240시간 무비자 경유로 샹그릴라에 갈 수 있나요?"), a: t4("No. Shangri-La is in Diqing Prefecture, outside the 9 allowed Yunnan areas. Tengchong and Ruili are also not allowed. You need a 30-day visa-free entry or a tourist visa.", "不可以。香格里拉属迪庆州，不在云南允许的 9 个市州之内。腾冲和瑞丽也不允许。你需要 30 天免签入境或旅游签证。", "いいえ。シャングリラは迪慶州にあり雲南の対象9市州外です（騰衝・瑞麗も不可）。30日ビザ免除入国または観光ビザが必要です。", "불가합니다. 샹그릴라는 디칭주 소속으로 윈난 허용 9개 지역 밖이며 텅충·루이리도 불가합니다. 30일 무비자 입국이나 관광 비자가 필요합니다.") },
      { q: t4("How do I get from Kunming to Dali and Lijiang?", "怎么从昆明去大理和丽江？", "昆明から大理・麗江への行き方は？", "쿤밍에서 다리와 리장으로 어떻게 가나요?"), a: t4("Take a taxi from the airport to Kunming Station or Kunming South, then the high-speed train: about 2 h to Dali and 3.5 h to Lijiang.", "从机场打车去昆明站或昆明南站，再坐高铁：到大理约 2 小时，到丽江约 3.5 小时。", "空港からタクシーで昆明駅または昆明南駅へ移動し、高速鉄道で大理まで約2時間、麗江まで約3.5時間です。", "공항에서 택시로 쿤밍역이나 쿤밍남역으로 이동한 뒤 고속열차를 타면 다리 약 2시간, 리장 약 3.5시간 걸립니다.") },
      { q: t4("Will I get altitude sickness?", "会有高原反应吗？", "高山病の心配はありますか？", "고산병이 생길 수 있나요?"), a: t4("Kunming is about 1,890 m, Lijiang higher and Jade Dragon Snow Mountain 4,500 m. Take the first day easy and don't run.", "昆明海拔约 1,890 米，丽江更高，玉龙雪山 4,500 米。第一天放轻松，别奔跑。", "昆明は約1,890m、麗江は約2,400m、玉龍雪山は4,500mです。到着初日は無理せずゆっくり過ごしましょう。", "쿤밍은 약 1,890m, 리장은 약 2,400m, 옥룡설산은 4,500m입니다. 첫날은 무리하지 말고 천천히 적응하세요.") },
      { q: t4("Can I enter Yunnan by train from Laos?", "可以从老挝坐火车进入云南吗？", "ラオスから列車で雲南省へ入国できますか？", "라오스에서 기차를 타고 윈난성으로 입국할 수 있나요?"), a: t4("Yes. The Mohan railway port on the China–Laos Railway is a 240-hour transit entry/exit port.", "可以。中老铁路的磨憨铁路口岸是 240 小时过境免签适用出入境口岸。", "はい。中国ラオス鉄道の磨憨鉄道口岸は240時間トランジットビザ免除の出入国対象口岸です。", "네. 중국-라오스 철도의 모한 철도 국경은 240시간 무비자 경유 출입국 지점입니다.") },
    ],
  },

  /* ------------------------------------------------------------------ GUANGZHOU */
  {
    id: "guangzhou",
    name: t4("Guangzhou", "广州", "広州", "광저우"),
    zh: "广州",
    province: t4("Guangdong", "广东", "広東省", "광둥성"),
    image: "https://images.unsplash.com/photo-1568904536453-763a39512530?auto=format&fit=crop&w=1400&q=80",
    summary: t4(
      "Birthplace of Cantonese dim sum and home to the Canton Fair: Canton Tower, Shamian Island, Baiyun Airport (CAN), and tap-to-ride foreign credit cards on the metro.",
      "粤式早茶发源地与广交会主场：广州塔、沙面岛、白云机场（CAN），地铁闸机支持直接拍境外信用卡过闸。",
      "広東飲茶の本場かつ広州交易会の開催地。広州タワー、沙面島、白雲空港（CAN）、地下鉄は海外クレカのタッチ乗車に対応。",
      "광둥식 딤섬의 본고장이자 캔톤페어 개최지: 광저우 타워, 사몐섬, 바이윈 공항(CAN), 해외 신용카드 지하철 태그 탑승 지원."
    ),
    seoTitle: t4(
      "Guangzhou First-Timer Survival Guide (2026): Canton Fair, Baiyun Airport (CAN) & Metro",
      "广州首访生存指南（2026）：广交会、白云机场（CAN）、早茶与地铁",
      "広州観光・出張サバイバルガイド（2026）：広州交易会・白雲空港（CAN）・地下鉄",
      "광저우 여행·출장 가이드 (2026): 캔톤페어·바이윈 공항(CAN)·딤섬·지하철"
    ),
    bestTime: t4("Oct–Mar", "10 月–次年 3 月", "10月〜翌年3月", "10월~이듬해 3월"),
    days: t4("2–3 days", "2–3 天", "2〜3日間", "2~3일"),
    budget: t4("¥450–800 / day", "每天 ¥450–800", "1日 ¥450〜800", "하루 ¥450~800"),
    difficulty: 1,
    tapCardOnMetro: true,
    airports: [
      {
        code: "CAN",
        name: t4("Guangzhou Baiyun International Airport", "广州白云国际机场", "広州白雲国際空港", "광저우 바이윈 국제공항"),
        distance: t4("About 35 km (40–55 min)", "约 35 公里（40–55 分钟）", "約35km（40〜55分）", "약 35km(40~55분)"),
        transfer: t4(
          "Metro Line 3 direct from Airport South (T1) or Airport North (T2) to Tiyu Xilu / Zhujiang New Town (about 45 min, ¥7–8; tap a foreign Visa/Mastercard at the gate). Taxi or Didi to Zhujiang New Town costs about ¥110–150.",
          "地铁 3 号线从机场南（T1）或机场北（T2）直达体育西路/珠江新城（约 45 分钟，¥7–8；闸机可直接拍境外 Visa/Mastercard）。打车或滴滴到珠江新城约 ¥110–150。",
          "地下鉄3号線で機場南（T1）・機場北（T2）から体育西路・珠江新城へ直通（約45分・¥7〜8、海外Visa/Mastercardタッチ対応）。珠江新城までDidi・タクシーは約¥110〜150。",
          "지하철 3호선 공항남(T1)·공항북(T2)역에서 티위시루·주장신청 직통(약 45분, ¥7~8, 해외 Visa/Mastercard 태그 가능). 주장신청까지 디디/택시는 약 ¥110~150."
        ),
        trap: t4(
          "Metro Line 3 is famously packed during weekday rush hours (08:00–09:30 & 17:30–19:30)—if you have big suitcases, take Didi or book an airport pickup. During the Canton Fair (mid-April to early May & mid-October to early November), hotel prices triple—book 2+ months ahead.",
          "地铁 3 号线工作日早晚高峰（08:00–09:30、17:30–19:30）极其拥挤——带大箱子建议打滴滴或订接机。广交会期间（4 月中–5 月初、10 月中–11 月初）酒店价格暴涨两三倍，务必提前 2 个月以上预订。",
          "地下鉄3号線は平日の通勤ラッシュ（08:00〜09:30／17:30〜19:30）が超満員。大きなスーツケースがあるならDidiか送迎予約が賢明です。広州交易会期間（4月中旬〜5月初旬・10月中旬〜11月初旬）はホテル代が3倍に高騰するため2ヶ月以上前の予約が必須。",
          "지하철 3호선은 평일 출퇴근 시간(08:00~09:30, 17:30~19:30)에 극심하게 혼잡하므로 큰 캐리어가 있다면 디디나 공항 픽업을 추천합니다. 캔톤페어 기간(4월 중순~5월 초, 10월 중순~11월 초)에는 호텔 요금이 3배로 뛰니 2개월 이상 미리 예약하세요."
        ),
      },
    ],
    neighborhoods: [
      { name: t4("Zhujiang New Town / Tianhe", "珠江新城 / 天河", "珠江新城・天河区", "주장신청 / 톈허구"), zh: "珠江新城", goodFor: t4("Modern skyline, international 5-star hotels, Canton Tower views and instant tax-refund malls (IGC / K11).", "现代天际线、国际五星酒店、广州塔景观及即买即退商场（天汇 IGC / K11）。", "近代的な高層ビル群と外資系5つ星ホテルが集中。広州タワーの眺望や即時免税対応モール（IGC・K11）も魅力。", "현대적인 스카이라인과 글로벌 5성급 호텔 밀집. 광저우 타워 전망과 즉시 택스리펀 쇼핑몰(IGC·K11) 이용에 최적.") },
      { name: t4("Shamian Island / Liwan", "沙面岛 / 荔湾", "沙面島・荔湾区", "사몐섬 / 리완구"), zh: "沙面岛", goodFor: t4("Historic European-style riverside concession, traditional dim sum teahouses and Yongqing Fang.", "历史欧式江边建筑群、老字号早茶楼与永庆坊。", "レトロな洋館が並ぶ旧租界エリア。老舗の広東飲茶や永慶坊の散策拠点にぴったり。", "유럽풍 근대 건축물이 어우러진 강변 지구, 전통 딤섬 찻집과 융칭팡 산책에 좋습니다.") },
      { name: t4("Pazhou (Haizhu)", "琶洲（海珠）", "琶洲（海珠区）", "파저우(하이주구)"), zh: "琶洲", goodFor: t4("Walking distance to the Canton Fair Complex; best for trade-fair buyers.", "步行可达广交会展馆，商务采购客首选。", "広州交易会会場まで徒歩圏内。展示会バイヤー・出張者の定宿エリア。", "캔톤페어 전시장까지 도보 이동 가능—바이어 및 출장객에게 최상의 입지.") },
    ],
    attractions: [
      {
        name: t4("Canton Tower & Pearl River Night Cruise", "广州塔与珠江夜游", "広州タワー・珠江ナイトクルーズ", "광저우 타워 & 주장강 야경 유람선"),
        zh: "广州塔",
        ticket: t4("Tower ¥150–298; cruise ¥98–168", "登塔 ¥150–298；游船 ¥98–168", "展望台 ¥150〜298／クルーズ ¥98〜168", "타워 ¥150~298 / 유람선 ¥98~168"),
        booking: t4("Book a sunset time slot 1–3 days ahead on Trip.com.", "建议提前 1–3 天在 Trip.com 预订日落时段。", "夕暮れ時間帯は1〜3日前にTrip.comで予約推奨。", "일몰 시간대는 1~3일 전 트립닷컴에서 사전 예매를 추천합니다."),
        time: t4("2–3 h", "2–3 小时", "2〜3時間", "2~3시간"),
        tip: t4("The Bubble Tram at 455 m is the signature experience. For free skyline photos, walk along Haixinsha Asian Games Park or Huacheng Square across the river.", "455 米摩天轮（横球舱）是招牌体验。想免费拍全景，去江对岸的海心沙亚运公园或花城广场。", "地上455mを水平に巡る観覧車「バブルトラム」が名物。無料で全景を撮るなら対岸の海心沙亜運公園や花城広場へ。", "455m 높이의 버블 트램 관람차가 대표 체험. 무료로 야경 전경을 찍으려면 강 건너 하이신사 아시안게임 공원이나 화청광장으로 가세요."),
      },
      {
        name: t4("Shamian Island & Yongqing Fang", "沙面岛与永庆坊", "沙面島・永慶坊", "사몐섬 & 융칭팡"),
        zh: "沙面岛 · 永庆坊",
        ticket: t4("Free", "免费", "無料", "무료"),
        booking: t4("No booking needed.", "无需预约。", "予約不要。", "예약 불필요."),
        time: t4("Half day", "半天", "半日", "반나절"),
        tip: t4("Tree-lined 19th-century mansions on Shamian Island pair well with a 15-minute walk to Yongqing Fang (Cantonese opera museum & Bruce Lee's ancestral home).", "沙面岛林荫欧式老建筑逛完后，步行 15 分钟即可到永庆坊（粤剧艺术博物馆与李小龙祖居）。", "並木道と19世紀洋館が美しい沙面島を散策したら、徒歩15分の永慶坊（広東オペラ博物館・ブルース・リー旧居）へ足を延ばすのが王道ルート。", "가로수길과 19세기 유럽풍 저택이 멋진 사몐섬을 둘러본 뒤 도보 15분 거리의 융칭팡(광둥오페라 박물관·이소룡 생가)까지 함께 둘러보세요."),
      },
      {
        name: t4("Chen Clan Ancestral Hall", "陈家祠", "陳家祠", "진가사(천자츠)"),
        zh: "陈家祠",
        ticket: t4("¥10", "¥10", "¥10", "¥10"),
        booking: t4("Book 1–3 days ahead online with passport; closed Tuesdays.", "凭护照提前 1–3 天网上预约；每周二闭馆。", "パスポートで1〜3日前にオンライン予約。毎週火曜休館。", "여권으로 1~3일 전 온라인 예약. 매주 화요일 휴관."),
        time: t4("1.5 h", "1.5 小时", "約1.5時間", "1.5시간"),
        tip: t4("Guangzhou's finest Lingnan wood, brick and ceramic carvings—right outside Metro Line 1 Chen Clan Academy station.", "岭南木雕、砖雕与陶塑艺术巅峰，地铁 1 号线陈家祠站出站即达。", "精緻な嶺南建築の木彫・煉瓦彫・陶彫が圧巻。地下鉄1号線「陳家祠」駅を出てすぐ。", "화려한 영남 건축의 목조·벽돌·도자기 조각의 정수. 지하철 1호선 천자츠역 출구 바로 앞."),
      },
      {
        name: t4("Canton Fair Complex (Pazhou)", "广交会展馆（琶洲）", "広州交易会会場（琶洲）", "캔톤페어 전시장(파저우)"),
        zh: "广交会展馆",
        ticket: t4("Free pre-registered overseas buyer badge", "境外采购商提前注册免费领证", "海外バイヤー事前登録で入場証無料", "해외 바이어 사전 등록 시 출입증 무료"),
        booking: t4("Pre-register online on the official Canton Fair portal to skip the on-site badge queue.", "提前在广交会官网预注册，现场凭护照快速领证免排长队。", "公式サイトで事前登録しておけば、現地でのパスポート発券行列を大幅に短縮できます。", "공식 웹사이트에서 사전 등록하면 현장에서 긴 줄 없이 여권으로 빠르게 배지를 수령할 수 있습니다."),
        time: t4("1–3 days", "1–3 天", "1〜3日間", "1~3일"),
        tip: t4("Take Metro Line 8 to Xingangdong or Pazhou station—taxis crawl during fair closing hours (17:00–18:30).", "坐地铁 8 号线到新港东或琶洲站——闭馆高峰（17:00–18:30）打车极其拥堵。", "地下鉄8号線「新港東」または「琶洲」駅利用が鉄則。閉館時間帯（17:00〜18:30）はタクシーが全く進みません。", "지하철 8호선 신강둥역 또는 파저우역을 이용하세요. 폐장 시간(17:00~18:30)에는 택시가 극심하게 막힙니다."),
      },
    ],
    food: [
      { name: t4("Cantonese Dim Sum (Yum Cha)", "广式早茶", "広東飲茶（点心）", "광둥식 딤섬(얌차)"), zh: "广式早茶（虾饺/肠粉/红米肠）", pinyin: "Guǎngshì zǎochá", price: "¥80–150", note: t4("Try har gow (shrimp dumplings), siu mai, and red-rice crispy shrimp rolls at Tao Tao Ju (陶陶居) or Dian Dou De (点都德).", "必点虾饺、烧卖和金莎红米肠，推荐陶陶居或点都德。", "海老餃子（蝦餃）、焼売、サクサク紅米腸粉が鉄板。老舗「陶陶居」や「点都徳」が人気。", "하가우(새우 딤섬), 샤오마이, 바삭한 홍미창펀은 필수! 타오타오쥐(陶陶居)나 뎬두더(点都德)를 추천합니다.") },
      { name: t4("Cantonese Roast Goose", "广式烧鹅", "広東ローストグース（焼鵝）", "광둥식 거위 구이(사오어)"), zh: "烧鹅", pinyin: "Shāo'é", price: "¥60–120", note: t4("Crispy skin, served with sweet plum sauce.", "外皮酥脆，蘸酸梅酱解腻。", "パリパリの皮とジューシーな肉を甘酸っぱい梅ソースで味わう絶品。", "바삭한 껍질과 촉촉한 육질에 새콤달콤한 매실 소스를 곁들여 먹는 별미.") },
      { name: t4("Wonton Noodles & Double-Skin Milk", "竹升云吞面与双皮奶", "竹昇ワンタン麺・双皮奶", "대나무 완탕면 & 쌍피나이(우유 푸딩)"), zh: "云吞面 · 双皮奶", pinyin: "Yúntūn miàn · Shuāngpínǎi", price: "¥20–35", note: t4("Springy bamboo-kneaded egg noodles and warm/chilled ginger-milk custard.", "弹牙竹升面配顺德双皮奶，老西关必吃。", "コシのある極細卵麺と、濃厚とろける牛乳プリン「双皮奶」は旧市街必食。", "탱글한 대나무 반죽 에그누들과 부드러운 순덕식 우유 푸딩은 구시가지 필수 먹거리.") },
    ],
    gettingAround: [
      t4("Guangzhou Metro accepts direct contactless tap with foreign Visa, Mastercard, JCB and Amex cards at every station gate—or use the Alipay Transport QR code.", "广州地铁全线网闸机支持直接拍境外 Visa、Mastercard、JCB、Amex 实体卡过闸，也可用支付宝乘车码。", "広州地下鉄は全駅改札で海外Visa・Mastercard・JCB・Amexのタッチ決済に対応。アリペイの交通QRも快適です。", "광저우 지하철은 전 역 개찰구에서 해외 Visa·Mastercard·JCB·Amex 직접 태그 탑승이 가능하며 알리페이 교통 QR도 쓸 수 있습니다."),
      t4("High-speed trains from Guangzhou South (广州南站) or Guangzhou East (广州东站) reach Hong Kong West Kowloon in 45–60 min and Shenzhen in 30 min.", "从广州南站或广州东站坐高铁，45–60 分钟直达香港西九龙，30 分钟到深圳。", "広州南駅・広州東駅から高速鉄道で香港・西九龍へ45〜60分、深圳へ30分で直通。", "광저우남역 또는 광저우동역에서 고속열차로 홍콩 서구룡까지 45~60분, 선전까지 30분 소요됩니다."),
      t4("Summers (May–Sep) are hot, humid and rainy—carry a compact umbrella.", "夏季（5–9 月）湿热多阵雨，随身带把折叠伞。", "5〜9月は高温多湿でスコールが多いため、折りたたみ傘を常備しましょう。", "여름(5~9월)은 덥고 습하며 소나기가 잦으므로 접이식 우산을 챙기세요."),
    ],
    transit240: t4(
      "Guangdong: the whole province is allowed on 240-hour visa-free transit (combine Guangzhou, Shenzhen, Zhuhai and Foshan freely). Entry/exit ports include Guangzhou Baiyun (CAN), Shenzhen Bao'an (SZX), and major seaports/ferry terminals.",
      "广东：240 小时过境免签全省可活动（可自由串联广州、深圳、珠海、佛山）。适用口岸包含广州白云机场（CAN）、深圳宝安机场（SZX）及主要海港/客运码头。",
      "広東省：240時間トランジットビザ免除で全省滞在可能（広州・深圳・珠海・仏山を自由に周遊可）。出入国は広州白雲空港（CAN）、深圳宝安空港（SZX）および主要海港・フェリー港。",
      "광둥성: 240시간 무비자 경유로 성 전역 이동 가능(광저우·선전·주하이·포산 자유 연계). 출입국 지점은 광저우 바이윈(CAN), 선전 바오안(SZX) 공항 및 주요 항만·페리 터미널."
    ),
    nearby: t4("Shenzhen (30 min by train), Hong Kong (45–60 min), Foshan (30 min by metro), Guilin (2.5 h)", "深圳（高铁 30 分钟）、香港（45–60 分钟）、佛山（地铁 30 分钟）、桂林（2.5 小时）", "深圳（鉄道30分）、香港（45〜60分）、仏山（地下鉄30分）、桂林（2.5時間）", "선전(기차 30분), 홍콩(45~60분), 포산(지하철 30분), 구이린(2.5시간)"),
    faq: [
      { q: t4("Can I tap my foreign credit card on the Guangzhou Metro?", "广州地铁可以直接拍外国信用卡吗？", "広州の地下鉄で海外クレジットカードのタッチ乗車はできますか？", "광저우 지하철에서 해외 신용카드 태그 탑승이 되나요?"), a: t4("Yes. Tap a contactless Visa, Mastercard, JCB or Amex card directly at the metro gates, or scan with Alipay Transport.", "可以。直接用支持感应的境外 Visa、Mastercard、JCB 或 Amex 卡拍闸机，或用支付宝乘车码。", "はい。タッチ決済対応の海外Visa・Mastercard・JCB・Amexカードをそのまま改札にかざせます。アリペイの交通QRも利用可能です。", "네. 비접촉식 해외 Visa·Mastercard·JCB·Amex 카드를 개찰구에 바로 태그하거나 알리페이 교통 QR을 사용하면 됩니다.") },
      { q: t4("When is the Canton Fair held?", "广交会每年什么时候举办？", "広州交易会（カントンフェア）はいつ開催されますか？", "캔톤페어는 매년 언제 열리나요?"), a: t4("Twice a year: Spring Session (mid-April to early May) and Autumn Session (mid-October to early November), split into 3 phases. Book hotels months early.", "每年春秋两届：春季（4 月中旬至 5 月初）和秋季（10 月中旬至 11 月初），各分三期。务必提前数月订酒店。", "年2回、春期（4月中旬〜5月初旬）と秋期（10月中旬〜11月初旬）に各3期構成で開催されます。ホテルは数ヶ月前の予約が必須です。", "매년 봄(4월 중순~5월 초)과 가을(10월 중순~11월 초) 두 차례, 각 3기로 나뉘어 열립니다. 호텔은 몇 달 전에 미리 예약하세요.") },
      { q: t4("How do I get from Guangzhou to Hong Kong?", "从广州怎么去香港最方便？", "広州から香港へ行く一番便利な方法は？", "광저우에서 홍콩으로 가는 가장 편한 방법은?"), a: t4("Take the high-speed train from Guangzhou East (central city) or Guangzhou South directly to Hong Kong West Kowloon Station in 45–60 minutes, with both mainland and HK immigration completed inside West Kowloon.", "从市区广州东站或广州南站坐高铁 45–60 分钟直达香港西九龙站，在西九龙站“一地两检”完成出入境。", "市内中心部の広州東駅または広州南駅から高速鉄道で香港・西九龍駅へ45〜60分直通。西九龍駅内で中国・香港双方の出入境手続きが完結します。", "시내 광저우동역이나 광저우남역에서 고속열차로 홍콩 서구룡역까지 45~60분 직통 이동하며, 서구룡역 안에서 중국·홍콩 출입국 수속을 한 번에 마칠 수 있습니다.") },
    ],
  },

  /* ------------------------------------------------------------------ SHENZHEN */
  {
    id: "shenzhen",
    name: t4("Shenzhen", "深圳", "深圳", "선전"),
    zh: "深圳",
    province: t4("Guangdong", "广东", "広東省", "광둥성"),
    image: "https://images.unsplash.com/photo-1634647626782-f5fffa9fd9b1?auto=format&fit=crop&w=1400&q=80",
    summary: t4(
      "China's Silicon Valley right across the Hong Kong border: Huaqiangbei electronics market, Futian/Luohu/Shekou border crossings, SZX airport, drone delivery and tap-card metro.",
      "紧邻香港的中国硅谷：华强北硬核电子市场、福田/罗湖/蛇口三大口岸、宝安机场（SZX）、无人机外卖，全线地铁支持拍外卡。",
      "香港国境すぐ隣の中国のシリコンバレー。華強北（電脳街）、福田・羅湖・蛇口ボーダー、宝安空港（SZX）、海外クレカ対応地下鉄。",
      "홍콩 국경 바로 옆 중국의 실리콘밸리: 화창베이 전자상가, 푸톈·뤄후·서커우 국경, 바오안 공항(SZX), 해외카드 지하철 태그 탑승."
    ),
    seoTitle: t4(
      "Shenzhen First-Timer Survival Guide (2026): Huaqiangbei, HK Border Crossings & SZX Airport",
      "深圳首访生存指南（2026）：华强北、深港口岸过关、宝安机场（SZX）与地铁",
      "深圳サバイバルガイド（2026）：華強北・香港国境越え（福田/羅湖/蛇口）・宝安空港",
      "선전 여행·비즈니스 가이드 (2026): 화창베이·홍콩 국경(푸톈/뤄후/서커우)·공항"
    ),
    bestTime: t4("Oct–Mar", "10 月–次年 3 月", "10月〜翌年3月", "10월~이듬해 3월"),
    days: t4("2–3 days", "2–3 天", "2〜3日間", "2~3일"),
    budget: t4("¥450–850 / day", "每天 ¥450–850", "1日 ¥450〜850", "하루 ¥450~850"),
    difficulty: 1,
    tapCardOnMetro: true,
    airports: [
      {
        code: "SZX",
        name: t4("Shenzhen Bao'an International Airport", "深圳宝安国际机场", "深圳宝安国際空港", "선전 바오안 국제공항"),
        distance: t4("About 35 km (35–50 min)", "约 35 公里（35–50 分钟）", "約35km（35〜50分）", "약 35km(35~50분)"),
        transfer: t4(
          "Metro Line 11 Express reaches Futian CBD in ~30 min (¥7–10; tap a foreign Visa/Mastercard at the gate). Didi/taxi to Nanshan or Futian costs ¥90–140.",
          "地铁 11 号线快线约 30 分钟直达福田中心区（¥7–10；闸机支持拍境外 Visa/Mastercard）。打车或滴滴到南山/福田约 ¥90–140。",
          "地下鉄11号線（快速）で福田CBDまで約30分（¥7〜10、海外Visa/Mastercardタッチ決済可）。南山・福田までDidi・タクシーは約¥90〜140。",
          "지하철 11호선 급행으로 푸톈 CBD까지 약 30분(¥7~10, 해외 Visa/Mastercard 태그 가능). 난산·푸톈까지 디디/택시는 약 ¥90~140."
        ),
        trap: t4(
          "Arriving from Hong Kong International Airport (HKG)? You can take a direct 30-minute ferry from HKG SkyPier straight to Shenzhen Shekou Cruise Home Port without even entering Hong Kong immigration.",
          "如果你飞抵香港国际机场（HKG），可直接在海天中转大楼坐 30 分钟快船直达深圳蛇口邮轮母港，连香港入境手续都不用办。",
          "香港国際空港（HKG）到着なら、香港へ入国せずスカイピアから30分の高速フェリーで深圳・蛇口クルーズポートへ直行できます。",
          "홍콩 국제공항(HKG) 도착 시 홍콩 입국 수속 없이 스카이피어에서 30분 직통 페리를 타고 선전 서커우 크루즈 터미널로 바로 이동할 수 있습니다."
        ),
      },
    ],
    neighborhoods: [
      { name: t4("Futian CBD", "福田中心区", "福田CBD", "푸톈 CBD"), zh: "福田", goodFor: t4("14-minute bullet train to Hong Kong West Kowloon, Ping An Finance Centre, Coco Park and easy metro to Huaqiangbei.", "14 分钟高铁直达香港西九龙、平安金融中心、购物公园，坐地铁去华强北极近。", "香港・西九龍へ高速鉄道わずか14分。平安金融中心、COCO Park、華強北への地下鉄アクセスも抜群。", "홍콩 서구룡행 14분 고속열차, 핑안 금융센터, 코코파크 및 화창베이 지하철 접근성 최상.") },
      { name: t4("Nanshan / Shekou", "南山 / 蛇口", "南山・蛇口エリア", "난산 / 서커우"), zh: "南山 · 蛇口", goodFor: t4("Tech HQs (Tencent/DJI), Sea World dining, MixC World mall and ferries to Hong Kong & Macau.", "科技大厂总部（腾讯/大疆）、海上世界餐饮、万象天地及直达港澳的蛇口码头。", "テンセントやDJI本社が集まるテック拠点。海上世界グルメ、万象天地、香港・マカオ行きフェリー港も至近。", "텐센트·DJI 본사 밀집 테크 지구, 씨월드 다이닝, 믹스씨 월드 및 홍콩·마카오 페리 선착장 인접.") },
      { name: t4("Luohu", "罗湖", "羅湖エリア", "뤄후"), zh: "罗湖", goodFor: t4("Direct foot-crossing to Hong Kong MTR East Rail Line, tailor markets and budget hotels.", "步行直连香港港铁东铁线、老牌商业城与高性价比酒店。", "香港MTR東鉄線へ徒歩で国境越え可能。オーダーメイド商業ビルやコスパ宿が集結。", "홍콩 MTR 동철선과 도보로 연결되는 국경 지대, 맞춤 상가와 가성비 호텔이 많습니다.") },
    ],
    attractions: [
      {
        name: t4("Huaqiangbei Electronics Market", "华强北电子市场", "華強北（電脳街・電子市場）", "화창베이 전자상가"),
        zh: "华强北",
        ticket: t4("Free", "免费", "無料", "무료"),
        booking: t4("No booking needed. Best visited 11:00–18:00.", "无需预约，建议 11:00–18:00 逛。", "予約不要。11:00〜18:00の訪問がベスト。", "예약 불필요. 11:00~18:00 방문 추천."),
        time: t4("2–4 h", "2–4 小时", "2〜4時間", "2~4시간"),
        tip: t4("The world's largest hardware & gadget maze: start at SEG Plaza (赛格广场) for components and HQ-Mart for accessories/drones. Check power banks for the 3C logo before buying if you plan to fly domestically.", "全球最大电子硬件迷宫：逛赛格广场看芯片元件，逛华强电子世界看数码配件。如果还要坐中国国内航班，买充电宝务必认准 3C 认证标识。", "世界最大級の電子パーツ・ガジェット迷宮。部品なら賽格広場、周辺機器・ドローンは華強電子世界へ。中国国内線に乗る予定があるなら、モバイルバッテリーは3C認証マーク付きかを必ず確認。", "세계 최대 규모의 하드웨어·가젯 미로. 부품은 세그(SEG) 플라자, 액세서리·드론은 화창전자세계부터 둘러보세요. 중국 국내선 탑승 예정이라면 보조배터리 구매 시 3C 인증 마크를 꼭 확인하세요."),
      },
      {
        name: t4("Hong Kong Border Crossings (Futian / Luohu / Shekou)", "深港三大过关口岸（福田 / 罗湖 / 蛇口）", "香港国境越え（福田・羅湖・蛇口）", "홍콩 국경 통과(푸톈 / 뤄후 / 서커우)"),
        zh: "福田口岸 · 罗湖口岸 · 蛇口邮轮母港",
        ticket: t4("MTR / Ferry fare only", "仅需地铁或船票费用", "MTRまたはフェリー運賃のみ", "MTR 또는 페리 요금만 지불"),
        booking: t4("Check your visa/entry eligibility BEFORE crossing—240h visa-free transit does NOT apply to walk-in land borders like Futian/Luohu (only air/sea/West Kowloon rail rules apply).", "过关前务必核对签证规则——福田/罗湖等步行陆路口岸不适用 240 小时过境免签（仅支持免签护照、有效签证或口岸 5 天深圳特区旅游签证）。", "越境前に必ずビザ要件を確認。福田・羅湖の徒歩陸路国境は240時間ビザ免除の対象外です（30日免除パスポート、有効ビザ、または口岸5日特区ビザが必要）。", "통과 전 비자 요건을 반드시 확인하세요. 푸톈·뤄후 도보 육로 국경은 240시간 무비자 경유가 적용되지 않습니다(무비자 여권, 유효 비자 또는 도착 5일 선전 특구 비자 필요)."),
        time: t4("20–45 min", "20–45 分钟", "20〜45分", "20~45분"),
        tip: t4("Fastest way from HK: 14-min bullet train from HK West Kowloon to Futian. Budget way: HK MTR East Rail to Lok Ma Chau (Futian Port) or Lo Wu (Luohu Port). Most scenic: ferry to Shekou.", "从香港进深圳最快：西九龙高铁 14 分钟到福田。最省钱：港铁东铁线到落马洲（福田口岸）或罗湖口岸。最舒适：蛇口快船。", "香港から最速は西九龍→福田の高速鉄道14分。最安はMTR東鉄線で落馬洲（福田）か羅湖へ。快適さ重視なら蛇口フェリー。", "홍콩에서 가장 빠른 길은 서구룡→푸톈 14분 고속열차, 가장 저렴한 길은 MTR 동철선 록마차우(푸톈)·로우(뤄후), 가장 쾌적한 길은 서커우 페리입니다."),
      },
      {
        name: t4("Talent Park & Drone Food Delivery", "深圳人才公园与无人机外卖体验", "深圳人材公園・ドローン宅配体験", "선전 인재공원 & 드론 배달 체험"),
        zh: "深圳人才公园",
        ticket: t4("Free (order food on Meituan drone kiosk)", "免费（美团无人机点餐按餐费计）", "入場無料（美団ドローン注文は飲食代のみ）", "무료(메이투안 드론 주문 시 음식값만 지불)"),
        booking: t4("No booking needed; drone flights operate roughly 10:00–18:00 in good weather.", "无需预约；无人机通常在晴天 10:00–18:00 运行。", "予約不要。晴天の10:00〜18:00頃に稼働。", "예약 불필요. 맑은 날 대략 10:00~18:00 운영."),
        time: t4("1.5 h", "1.5 小时", "約1.5時間", "1.5시간"),
        tip: t4("Watch autonomous drones drop coffee and bubble tea into pickup lockers against the Houhai skyline—pure cyberpunk Shenzhen.", "以后海摩天大楼天际线为背景，看全自动无人机把咖啡和奶茶空投进取餐柜——最具赛博朋克感的深圳名场面。", "後海の摩天楼を背に、自律ドローンがコーヒーやタピオカを受け取りロッカーへ降下する姿は、まさに未来都市・深圳のハイライト。", "허우하이 초고층 빌딩을 배경으로 자율주행 드론이 커피와 밀크티를 픽업함에 내려놓는 모습은 사이버펑크 선전의 백미입니다."),
      },
      {
        name: t4("Ping An Finance Centre & Civic Center Light Show", "平安金融中心与市民中心灯光秀", "平安金融中心・市民中心ライトショー", "핑안 금융센터 & 시민센터 라이트쇼"),
        zh: "平安金融中心 · 市民中心",
        ticket: t4("Observation deck ¥200; light show free", "观光层 ¥200；灯光秀免费", "展望台 ¥200／ライトショー無料", "전망대 ¥200 / 라이트쇼 무료"),
        booking: t4("Light show runs Fri/Sat nights (typically 19:30 / 20:30 / 21:30)—view from Lianhuashan Park.", "灯光秀通常周五、周六晚（19:30/20:30/21:30）上演，莲花山顶视野最佳。", "ライトショーは金・土曜の夜（通常19:30／20:30／21:30）開催。蓮花山公園山頂からの眺めが絶景。", "라이트쇼는 금·토요일 밤(보통 19:30/20:30/21:30)에 열리며 롄화산 공원 정상에서 보는 뷰가 최고입니다."),
        time: t4("2 h", "2 小时", "約2時間", "2시간"),
        tip: t4("547 m Free Sky observation deck offers panoramic views all the way to Hong Kong's New Territories.", "547 米云际观光层可一眼望穿深港两地天际线。", "地上547mの展望台からは香港・新界まで見渡す圧巻のパノラマが広がります。", "547m 전망대에서는 선전 시내는 물론 홍콩 신계 지역까지 한눈에 펼쳐집니다."),
      },
    ],
    food: [
      { name: t4("Coconut Chicken Hotpot", "椰子鸡火锅", "ココナッツ鶏鍋（椰子鶏）", "코코넛 치킨 훠궈"), zh: "椰子鸡", pinyin: "Yēzi jī", price: "¥100–150", note: t4("Shenzhen's signature mild hotpot: sweet fresh coconut water broth with tender Wenchang chicken and lime-soy dip.", "深圳标志性清甜火锅：纯鲜椰青水煮文昌鸡，蘸沙姜青桔酱油，完全不辣。", "フレッシュなココナッツジュースだけで文昌鶏を炊く深圳名物。柑橘醤油ダレが絶品で辛さゼロ。", "신선한 코코넛 워터 육수에 부드러운 원창닭을 끓여 라임 간장 소스에 찍어 먹는 선전 대표 순한 훠궈.") },
      { name: t4("Chaoshan Beef Hotpot", "潮汕牛肉火锅", "潮汕牛肉しゃぶしゃぶ", "차오산 소고기 훠궈"), zh: "潮汕牛肉火锅", pinyin: "Cháoshàn niúròu huǒguō", price: "¥90–140", note: t4("Hand-sliced fresh beef cooked for 8 seconds in clear bone broth with shacha sauce.", "现切鲜牛肉在清汤里涮 8 秒蘸沙茶酱，鲜嫩无比。", "手切り新鮮牛肉を澄んだ牛骨スープに8秒くぐらせ、沙茶醤で味わうとろける旨さ。", "손으로 얇게 썬 생소고기를 맑은 육수에 8초만 데쳐 사차 소스에 찍어 먹는 극강의 부드러움.") },
      { name: t4("Cantonese Roast Meats & Dim Sum", "烧腊与早茶", "広東ロースト・飲茶", "광둥식 바비큐 & 딤섬"), zh: "烧腊 · 早茶", pinyin: "Shāolà · Zǎochá", price: "¥40–100", note: t4("Available everywhere from malls to late-night street diners.", "从商场到宵夜大排档随处可见。", "ショッピングモールから深夜食堂まで街中で気軽に楽しめます。", "쇼핑몰부터 심야 로컬 식당까지 어디서나 쉽게 맛볼 수 있습니다.") },
    ],
    gettingAround: [
      t4("Shenzhen Metro accepts direct contactless tap with foreign Visa, Mastercard, JCB and Amex cards at every gate—plus Alipay/WeChat Transport QR codes.", "深圳地铁全线网支持直接拍境外 Visa、Mastercard、JCB、Amex 实体卡进站，也支持支付宝/微信乘车码。", "深圳地下鉄は全駅改札で海外Visa・Mastercard・JCB・Amexのタッチ決済に対応。アリペイ／WeChatの交通QRも使えます。", "선전 지하철은 전 역 개찰구에서 해외 Visa·Mastercard·JCB·Amex 직접 태그가 가능하며 알리페이/위챗 교통 QR도 지원합니다."),
      t4("All Shenzhen taxis and city buses are 100% electric—quiet, clean and cheap via Didi.", "深圳出租车和公交已 100% 电动化，安静整洁，用滴滴叫车很方便。", "タクシーと市バスは100% EV化されており静かで快適。Didi配車もリーズナブル。", "선전의 택시와 시내버스는 100% 전기차로 조용하고 쾌적하며 디디 이용도 저렴합니다."),
      t4("Instant tax refund (即买即退) is available at MixC (万象城), MixC World (万象天地) and major DJI/Huawei flagships.", "深圳万象城、万象天地及大疆/华为旗舰店支持离境退税即买即退。", "万象城（MixC）、万象天地、DJIやファーウェイ旗艦店ではその場で戻る即時免税（即買即退）に対応。", "믹스씨(만상성), 믹스씨 월드(만상천지), DJI·화웨이 플래그십 스토어에서 즉시 택스리펀(即买即退)이 가능합니다."),
    ],
    transit240: t4(
      "Guangdong: the whole province is allowed on 240-hour visa-free transit when entering via an eligible port such as Shenzhen Bao'an Airport (SZX) or Shekou Cruise Home Port. Important: walk-in land crossings (Futian / Luohu) are NOT 240-hour transit entry ports (though eligible passports can apply for a 5-day Shenzhen Port Visa on arrival at Luohu/Huanggang/Shekou).",
      "广东：经深圳宝安机场（SZX）或蛇口邮轮母港等适用口岸入境，240 小时过境免签可在广东全省活动。注意：福田/罗湖步行陆路口岸不可办 240 小时过境免签（符合条件护照可在罗湖/皇岗/蛇口口岸办理 5 天深圳特区旅游签证）。",
      "広東省：深圳宝安空港（SZX）や蛇口クルーズポートなど対象口岸から入国すれば、240時間ビザ免除で全省移動可能。重要：福田・羅湖の徒歩陸路国境は対象外（該当国籍は羅湖・皇崗・蛇口で5日間深圳特区ビザ取得可）。",
      "광둥성: 선전 바오안 공항(SZX)이나 서커우 크루즈 터미널 등 지정 항만으로 입국 시 240시간 무비자 경유로 성 전역 이동 가능. 주의: 푸톈·뤄후 도보 육로 국경은 불가(해당 국적은 뤄후·황강·서커우에서 5일 선전 특구 비자 발급 가능)."
    ),
    nearby: t4("Hong Kong (14 min by bullet train), Guangzhou (30 min), Macau (1 h ferry from Shekou)", "香港（高铁 14 分钟）、广州（30 分钟）、澳门（蛇口快船 1 小时）", "香港（高速鉄道14分）、広州（30分）、マカオ（蛇口フェリー1時間）", "홍콩(고속열차 14분), 광저우(30분), 마카오(서커우 페리 1시간)"),
    faq: [
      { q: t4("Can I cross from Hong Kong to Shenzhen for a day trip?", "可以从香港去深圳一日游吗？", "香港から深圳へ日帰り旅行はできますか？", "홍콩에서 선전으로 당일치기 여행이 가능한가요?"), a: t4("Yes! If your passport has 30-day visa-free entry or a Chinese visa, take the 14-minute bullet train from West Kowloon to Futian or MTR to Lok Ma Chau/Lo Wu. Without a visa, eligible nationalities can get a 5-day Shenzhen Port Visa at Luohu, Huanggang or Shekou.", "可以！持 30 天免签护照或中国签证可直接坐 14 分钟高铁从西九龙到福田，或坐港铁到福田/罗湖口岸。无签证的符合条件国籍可在罗湖、皇岗或蛇口办 5 天深圳特区口岸签证。", "はい！30日ビザ免除対象パスポートまたは中国ビザがあれば、西九龍→福田14分の高速鉄道やMTRで気軽に日帰り可能です。ビザなしでも対象国籍なら羅湖・皇崗・蛇口で5日間深圳特区ビザを取得できます。", "네! 30일 무비자 대상 여권이나 중국 비자가 있다면 서구룡→푸톈 14분 고속열차나 MTR로 간편하게 다녀올 수 있습니다. 비자가 없어도 해당 국적은 뤄후·황강·서커우에서 5일 선전 특구 비자를 받을 수 있습니다.") },
      { q: t4("Can I tap my Visa/Mastercard on the Shenzhen Metro?", "深圳地铁可以直接刷境外 Visa/Mastercard 吗？", "深圳の地下鉄で海外Visa/Mastercardはタッチ決済できますか？", "선전 지하철에서 해외 Visa/Mastercard 태그 탑승이 되나요?"), a: t4("Yes, every Shenzhen Metro gate supports contactless foreign credit/debit cards as well as Alipay/WeChat QR codes.", "可以，深圳地铁全线闸机支持直接拍境外信用卡/借记卡，也支持支付宝/微信乘车码。", "はい、全駅の改札でタッチ決済対応の海外クレカ・デビットカードがそのまま使え、アリペイ／WeChatのQRコードにも対応しています。", "네, 선전 지하철 전 역 개찰구에서 비접촉식 해외 신용·체크카드 직접 태그와 알리페이/위챗 QR 모두 지원합니다.") },
      { q: t4("Is Huaqiangbei still worth visiting in 2026?", "2026 年华强北还值得逛吗？", "2026年でも華強北は行く価値がありますか？", "2026년에도 화창베이는 가볼 만한가요?"), a: t4("Yes—it is the epicenter of consumer gadgets, drone parts, custom keyboards, phone accessories and tech prototyping. Go between 11:00 and 18:00 when stalls are open.", "非常值得——这里依然是全球数码配件、无人机零件、客制化键盘与硬件原型中心，建议 11:00–18:00 前往。", "間違いなく価値ありです。最新ガジェット、ドローン部品、自作キーボード、スマホ周辺機器の聖地で、店舗が開く11:00〜18:00の訪問がおすすめです。", "충분히 가볼 만합니다. 최신 가젯, 드론 부품, 커스텀 키보드, 스마트폰 액세서리와 하드웨어 시제품의 중심지이며 상점이 여는 11:00~18:00 방문을 추천합니다.") },
    ],
  },

  /* ------------------------------------------------------------------ HANGZHOU */
  {
    id: "hangzhou",
    name: t4("Hangzhou", "杭州", "杭州", "항저우"),
    zh: "杭州",
    province: t4("Zhejiang", "浙江", "浙江省", "저장성"),
    image: "https://images.unsplash.com/photo-1731152603302-60bf370dd1f9?auto=format&fit=crop&w=1400&q=80",
    summary: t4(
      "Misty West Lake, emerald Longjing tea hills and ancient Lingyin Temple—just a 45-minute bullet train from Shanghai. Served by Xiaoshan Airport (HGH); use Alipay QR on the metro.",
      "烟雨西湖、龙井茶山与千年灵隐寺——距上海仅 45 分钟高铁。配套萧山机场（HGH），地铁使用支付宝乘车码最顺滑。",
      "霧に包まれた西湖・龍井茶村・霊隠寺へ、上海から新幹線わずか45分。蕭山空港（HGH）利用、地下鉄はアリペイQRが必須。",
      "안개 낀 서호(시후), 룽징 녹차 마을, 영은사—상하이에서 고속열차로 단 45분! 샤오산 공항(HGH) 이용, 지하철은 알리페이 QR 추천."
    ),
    seoTitle: t4(
      "Hangzhou First-Timer Survival Guide (2026): West Lake, Shanghai Bullet Train & HGH Airport",
      "杭州首访生存指南（2026）：西湖、龙井茶村、上海 45 分钟高铁与萧山机场（HGH）",
      "杭州観光サバイバルガイド（2026）：西湖・龍井茶村・上海から新幹線45分・蕭山空港",
      "항저우 여행 완벽 가이드 (2026): 서호·룽징 차밭·상하이 고속열차 45분·샤오산 공항"
    ),
    bestTime: t4("Mar–May, Sep–Nov", "3–5 月、9–11 月", "3〜5月、9〜11月", "3~5월, 9~11월"),
    days: t4("2–3 days", "2–3 天", "2〜3日間", "2~3일"),
    budget: t4("¥450–800 / day", "每天 ¥450–800", "1日 ¥450〜800", "하루 ¥450~800"),
    difficulty: 1,
    tapCardOnMetro: false,
    airports: [
      {
        code: "HGH",
        name: t4("Hangzhou Xiaoshan International Airport", "杭州萧山国际机场", "杭州蕭山国際空港", "항저우 샤오산 국제공항"),
        distance: t4("About 30 km (40–50 min)", "约 30 公里（40–50 分钟）", "約30km（40〜50分）", "약 30km(40~50분)"),
        transfer: t4(
          "Metro Line 19 (Airport Express) takes ~30 min to Hangzhou East Railway Station and ~40 min to downtown (¥7–9; use Alipay Transport QR code). Didi/taxi to West Lake costs about ¥90–130.",
          "地铁 19 号线（机场快线）约 30 分钟到杭州东站、40 分钟进市区（¥7–9；用支付宝出行乘车码）。打车或滴滴到西湖边约 ¥90–130。",
          "地下鉄19号線（空港快線）で杭州東駅まで約30分、市内中心部まで約40分（¥7〜9、アリペイ交通QR利用）。西湖周辺までDidi・タクシーは約¥90〜130。",
          "지하철 19호선(공항급행)으로 항저우동역까지 약 30분, 시내 중심까지 약 40분(¥7~9, 알리페이 교통 QR 사용). 서호까지 디디/택시는 약 ¥90~130."
        ),
        trap: t4(
          "Hangzhou has two major bullet-train hubs: Hangzhou East (杭州东站, fastest connections to Shanghai Hongqiao in 45 min) and Hangzhou Station (杭州站, right next to West Lake). Double-check which station is on your ticket.",
          "杭州有两个常用高铁站：杭州东站（车次最多，45 分钟直达上海虹桥）和杭州站/城站（紧邻西湖）。看清车票站名别跑错。",
          "主要新幹線駅は2つ：上海虹橋行きが最多・最速45分の「杭州東駅」と、西湖至近の「杭州駅」。乗車券の駅名を必ず確認してください。",
          "항저우에는 주요 고속열차역이 2곳 있습니다: 상하이 훙차오행이 가장 많은 ‘항저우동역(45분)’과 서호 바로 옆 ‘항저우역’. 승차권의 역명을 꼭 확인하세요."
        ),
      },
    ],
    neighborhoods: [
      { name: t4("Hubin / East Bank of West Lake", "湖滨 / 西湖东岸", "湖浜・西湖東岸", "후빈 / 서호 동쪽"), zh: "湖滨", goodFor: t4("First-timers: step straight onto West Lake promenade, Metro Line 1 (Longxiangqiao), musical fountain and restaurants.", "首次来访者：出门即西湖步道，地铁 1 号线龙翔桥站，近音乐喷泉和餐饮。", "杭州ビギナーに最適：ホテルを出ればすぐ西湖遊歩道。地下鉄1号線「龍翔橋」駅、音楽噴水、グルメも集中。", "첫 방문객 추천: 나오자마자 서호 산책로, 지하철 1호선 룽샹차오역, 음악분수와 맛집 밀집.") },
      { name: t4("Hefang Street / Southern Song Imperial Street", "河坊街 / 南宋御街", "河坊街・南宋御街", "허팡제 / 남송어가"), zh: "河坊街", goodFor: t4("Traditional timber architecture, evening snacks and boutique hotels.", "传统古建街区、夜间小吃与特色精品酒店。", "伝統木造建築が連なる歴史街区。夜の食べ歩きや雰囲気あるブティックホテルが充実。", "전통 목조 건축 거리, 야간 먹거리와 감성 부티크 호텔이 모여 있습니다.") },
      { name: t4("Manjuelong / Tea Hills", "满觉陇 / 茶山民宿区", "満覚隴・茶畑リゾートエリア", "만줴룽 / 차밭 민박 지구"), zh: "满觉陇", goodFor: t4("Quiet hillside boutique stays surrounded by osmanthus trees and Longjing tea terraces.", "桂花树与龙井茶园环绕的静谧山景民宿。", "金木犀と龍井茶畑に包まれた隠れ家ブティック宿が点在する静かな丘陵エリア。", "계화나무와 룽징 차밭에 둘러싸인 고즈넉한 산속 부티크 스테이.") },
    ],
    attractions: [
      {
        name: t4("West Lake (Xi Hu)", "西湖", "西湖", "서호(시후)"),
        zh: "西湖",
        ticket: t4("Free (boat to Three Pools Mirroring the Moon ¥55–70)", "免费（乘船登三潭印月岛 ¥55–70）", "入場無料（三潭印月島行き遊覧船 ¥55〜70）", "무료(삼담인월 유람선 ¥55~70)"),
        booking: t4("No booking needed.", "无需预约。", "予約不要。", "예약 불필요."),
        time: t4("Half to full day", "半天至一天", "半日〜1日", "반나절~종일"),
        tip: t4("Walk or cycle Su Causeway (苏堤) before 08:30 to beat tour groups. Take a hand-rowed wooden boat for the iconic view printed on China's ¥1 banknote.", "早上 8:30 前漫步或骑行苏堤避开人潮。乘摇橹船打卡 1 元人民币背面实景“三潭印月”。", "団体客が来る前の08:30までに蘇堤を散歩・サイクリングするのが極上。手漕ぎ船で1元紙幣の図柄「三潭印月」を間近に望めます。", "단체 관광객을 피해 오전 8시 30분 전에 소제(苏堤)를 산책하거나 자전거로 달려보세요. 나룻배를 타고 중국 1위안 지폐 배경인 ‘삼담인월’을 감상할 수 있습니다."),
      },
      {
        name: t4("Longjing Tea Village & Nine Creeks (Jiuxi)", "龙井村与九溪十八涧", "龍井茶村・九渓十八澗", "룽징 녹차 마을 & 주시(구계)"),
        zh: "龙井村 · 九溪烟树",
        ticket: t4("Free", "免费", "無料", "무료"),
        booking: t4("No booking needed.", "无需预约。", "予約不要。", "예약 불필요."),
        time: t4("3–4 h", "3–4 小时", "3〜4時間", "3~4시간"),
        tip: t4("Take Didi to Longjing Village, sip fresh Dragon Well green tea overlooking terraced hills, then hike 4 km downhill along the shaded streams of Nine Creeks.", "打滴滴到龙井村品一杯明前龙井茶看梯田茶山，再沿林荫溪流徒步 4 公里下山穿过九溪十八涧。", "Didiで龍井村へ上がり、茶畑を見下ろしながら淹れたての龍井茶を一服。帰りは緑豊かな渓流沿い「九渓十八澗」を4kmのんびり下山ハイク。", "디디로 룽징 마을에 올라가 계단식 차밭을 보며 신선한 룽징 녹차를 마신 뒤, 그늘진 계곡을 따라 주시(구계) 4km 내리막 트레킹을 즐겨보세요."),
      },
      {
        name: t4("Lingyin Temple & Feilai Feng", "灵隐寺与飞来峰", "霊隠寺・飛来峰", "영은사(링인쓰) & 비래봉"),
        zh: "灵隐寺",
        ticket: t4("Feilai Feng ¥45 + Lingyin Temple ¥30", "飞来峰 ¥45 + 灵隐寺 ¥30", "飛来峰 ¥45＋霊隠寺 ¥30", "비래봉 ¥45 + 영은사 ¥30"),
        booking: t4("Buy on the day or 1 day ahead online; arrive before 08:30 on weekends.", "当天或提前 1 天网上购票；周末务必 8:30 前抵达。", "当日または前日にオンライン購入可。週末は08:30前の到着が鉄則。", "당일 또는 전날 온라인 구매 가능. 주말에는 오전 8시 30분 전 도착 필수."),
        time: t4("2–3 h", "2–3 小时", "2〜3時間", "2~3시간"),
        tip: t4("Centuries-old Buddhist cliff carvings and incense-filled halls—plus a famous vegetarian noodle hall inside the temple.", "千年摩崖石刻与古刹禅意，寺内十方苑素面非常值得一试。", "千年の歴史を刻む磨崖仏と荘厳な古刹。境内の精進麺処「十方苑」のラーメンも絶品です。", "천년 불교 마애석각과 향내 가득한 고찰. 사찰 내 채식 국수 식당(십방원)도 꼭 들러보세요."),
      },
      {
        name: t4("Wuzhen Water Town (Day Trip)", "乌镇西栅（顺游一日游）", "烏鎮・西柵（水郷古鎮・日帰り）", "우전 수향마을 서책(당일치기)"),
        zh: "乌镇西栅",
        ticket: t4("¥150", "¥150", "¥150", "¥150"),
        booking: t4("Buy online or at the gate.", "网上或现场购票。", "オンラインまたは現地窓口で購入。", "온라인 또는 현장 구매."),
        time: t4("Full day", "一整天", "終日", "종일"),
        tip: t4("About 1.5 h by direct bus or train+taxi from Hangzhou—stay until sunset when lantern-lit canals glow.", "距杭州约 1.5 小时车程，务必留到日落看灯笼倒映运河的夜景。", "杭州から約1.5時間。提灯が運河に映える夕暮れ以降のライトアップは必見です。", "항저우에서 약 1시간 30분 거리. 운하에 홍등이 켜지는 일몰 야경까지 꼭 보고 오세요."),
      },
    ],
    food: [
      { name: t4("Dongpo Pork", "东坡肉", "東坡肉（トンポーロー）", "동파육"), zh: "东坡肉", pinyin: "Dōngpō ròu", price: "¥30–60", note: t4("Slow-braised glazed pork belly in Shaoxing wine—melts in the mouth.", "绍兴黄酒慢炖的酱香五花肉，入口即化。", "紹興酒でじっくり煮込んだ艶やかな豚角煮。口の中でとろけます。", "소흥주에 천천히 조려 입안에서 사르르 녹는 윤기 나는 삼겹살 요리.") },
      { name: t4("Longjing Tea Shrimp", "龙井虾仁", "龍井茶エビ炒め（龍井蝦仁）", "룽징 녹차 새우볶음"), zh: "龙井虾仁", pinyin: "Lóngjǐng xiārén", price: "¥68–120", note: t4("Delicate river shrimp stir-fried with fragrant Dragon Well green tea leaves—completely non-spicy.", "嫩滑河虾仁配清香龙井茶叶，完全不辣。", "ぷりぷりの川エビを香り高い龍井茶葉と繊細に炒めた、辛さゼロの上品な杭州名菜。", "부드러운 민물새우에 향긋한 룽징 녹찻잎을 곁들여 볶아낸 담백한 항저우 명물.") },
      { name: t4("Pian'erchuan Noodles", "片儿川", "片児川（筍と高菜の杭州麺）", "피엔얼촨(항저우식 국수)"), zh: "片儿川", pinyin: "Piàn'érchuān", price: "¥18–30", note: t4("Hangzhou's beloved noodle soup with bamboo shoots, pickled greens and sliced pork.", "杭州招牌面：冬笋、雪菜配瘦肉片，汤鲜爽口。", "筍・雪菜漬け・豚薄切り肉の旨味が溶け込んだ、地元っ子に愛されるあっさり汁麺。", "죽순, 절임 채소, 얇은 돼지고기가 어우러진 시원하고 깔끔한 항저우 대표 국수.") },
    ],
    gettingAround: [
      t4("Hangzhou is Alipay's hometown—open Alipay → Transport → Hangzhou Metro QR code to ride every metro line and bus (foreign credit cards cannot be tapped directly at gates).", "杭州是支付宝大本营——打开支付宝 → 出行 → 杭州地铁乘车码即可刷遍地铁公交（闸机暂不支持直接拍境外实体信用卡）。", "アリペイの本拠地・杭州では「アリペイ→出行→杭州地下鉄QR」で地下鉄・バス全線に乗車可能（海外クレカの改札タッチ決済は非対応）。", "알리페이의 본고장 항저우에서는 ‘알리페이 → 교통 → 항저우 지하철 QR’로 모든 지하철과 버스를 탈 수 있습니다(해외카드 개찰구 직접 태그 불가)."),
      t4("45-minute bullet trains run every 15–20 minutes between Shanghai Hongqiao and Hangzhou East—an effortless day trip or 2-night stop.", "上海虹桥 ↔ 杭州东每 15–20 分钟一班高铁，最快 45 分钟直达，一日游或住两晚都极顺滑。", "上海虹橋〜杭州東間は15〜20分おきに高速鉄道が運行し最速45分。日帰りでも2泊滞在でも抜群に組みやすいです。", "상하이 훙차오 ↔ 항저우동역 고속열차가 15~20분 간격으로 운행(최단 45분)되어 당일치기나 2박 일정 모두 매우 편리합니다."),
      t4("Weekend traffic around West Lake is heavily restricted—use the metro + shared bikes instead of taxis.", "周末西湖景区单双号限行且极堵，坐地铁配共享单车比打车快得多。", "週末の西湖周辺は交通規制と大渋滞が発生するため、タクシーより地下鉄＋シェアサイクルが圧倒的に快適。", "주말 서호 일대는 차량 통제와 극심한 정체가 있으므로 택시보다 지하철 + 공유자전거 조합이 훨씬 빠릅니다."),
    ],
    transit240: t4(
      "Zhejiang: the whole province is allowed on 240-hour visa-free transit (Hangzhou, Wuzhen, Ningbo, Yiwu), and it connects seamlessly with Shanghai and Jiangsu. Entry/exit ports include Hangzhou Xiaoshan (HGH), Ningbo (NGB) and Wenzhou (WNZ).",
      "浙江：240 小时过境免签全省可活动（含杭州、乌镇、宁波、义乌），并可与上海、江苏无缝串联。适用口岸含杭州萧山（HGH）、宁波（NGB）、温州（WNZ）。",
      "浙江省：240時間トランジットビザ免除で全省滞在可能（杭州・烏鎮・寧波・義烏）、上海や江蘇省ともシームレスに周遊できます。出入国は杭州蕭山（HGH）・寧波（NGB）・温州（WNZ）など。",
      "저장성: 240시간 무비자 경유로 성 전역 이동 가능(항저우·우전·닝보·이우)하며 상하이·장쑤성과 자유롭게 연계할 수 있습니다. 출입국 공항은 항저우 샤오산(HGH), 닝보(NGB), 원저우(WNZ) 등."
    ),
    nearby: t4("Shanghai (45 min by bullet train), Suzhou (1.5 h), Wuzhen (1.5 h), Huangshan (1.5 h by train)", "上海（高铁 45 分钟）、苏州（1.5 小时）、乌镇（1.5 小时）、黄山（高铁 1.5 小时）", "上海（高速鉄道45分）、蘇州（1.5時間）、烏鎮（1.5時間）、黄山（高速鉄道1.5時間）", "상하이(고속열차 45분), 쑤저우(1.5시간), 우전(1.5시간), 황산(고속열차 1.5시간)"),
    faq: [
      { q: t4("Can I visit Hangzhou as a day trip from Shanghai?", "可以从上海去杭州一日游吗？", "上海から杭州へ日帰り旅行は可能ですか？", "상하이에서 항저우 당일치기 여행이 가능한가요?"), a: t4("Yes! High-speed trains from Shanghai Hongqiao reach Hangzhou East in 45 minutes. Leave by 08:00 to fit West Lake, Longjing Tea Village and dinner before the evening train back.", "完全可以！上海虹桥到杭州东高铁仅 45 分钟。早上 8 点出发，一天足够逛西湖、龙井村并吃晚饭再坐高铁回上海。", "十分可能です！上海虹橋から杭州東まで高速鉄道でわずか45分。朝8時に出発すれば西湖・龍井茶村・夕食まで満喫して夜の便で戻れます。", "충분히 가능합니다! 상하이 훙차오에서 항저우동역까지 고속열차로 45분이면 도착합니다. 오전 8시쯤 출발하면 서호, 룽징 마을, 저녁 식사까지 즐기고 밤 열차로 돌아올 수 있습니다.") },
      { q: t4("Can I tap my foreign Visa/Mastercard on the Hangzhou Metro?", "杭州地铁能直接拍外国信用卡吗？", "杭州の地下鉄で海外Visa/Mastercardはタッチ決済できますか？", "항저우 지하철에서 해외 Visa/Mastercard 직접 태그가 되나요?"), a: t4("No—use the Hangzhou Metro QR code inside Alipay → Transport (takes 30 seconds to activate) or buy a single-ride token at the station machine.", "暂不支持——请在支付宝 → 出行里开通杭州地铁乘车码（30 秒搞定），或在车站售票机买单程票。", "非対応です。アリペイ「出行」内で杭州地下鉄QRコードを30秒で有効化するか、券売機で片道きっぷを購入してください。", "아직 지원하지 않습니다. 알리페이 ‘교통’에서 항저우 지하철 QR코드를 30초 만에 활성화하거나 역 발권기에서 1회권을 구매하세요.") },
      { q: t4("What is the best season to visit West Lake?", "什么季节去西湖最美？", "西湖のベストシーズンはいつですか？", "서호를 방문하기 가장 좋은 계절은 언제인가요?"), a: t4("Spring (Mar–May, willow blossoms and fresh Longjing tea harvest) and autumn (Sep–Nov, golden osmanthus scent and cool breezes). Summers (Jul–Aug) can be very hot.", "春季（3–5 月，桃红柳绿与明前龙井采摘）和秋季（9–11 月，满城桂花香且凉爽）。7–8 月较闷热。", "春（3〜5月・柳と新茶シーズン）と秋（9〜11月・金木犀香る爽やかな気候）が最高です。7〜8月はかなり蒸し暑くなります。", "봄(3~5월, 버드나무와 햇녹차 수확철)과 가을(9~11월, 은은한 계화 향기와 선선한 바람)이 가장 아름답습니다. 7~8월은 매우 덥고 습합니다.") },
    ],
  },

  /* ------------------------------------------------------------------ HARBIN */
  {
    id: "harbin",
    name: t4("Harbin", "哈尔滨", "ハルビン", "하얼빈"),
    zh: "哈尔滨",
    province: t4("Heilongjiang", "黑龙江", "黒竜江省", "헤이룽장성"),
    image: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=1400&q=80",
    summary: t4(
      "China's Ice City: giant glowing castles at Harbin Ice & Snow World, Russian-era Central Street and Saint Sophia Cathedral. Read our -25°C survival tips for phone batteries & layering.",
      "中国冰城：哈尔滨冰雪大世界巨型发光冰城堡、俄式风情中央大街与圣索菲亚教堂。必看 -25°C 极寒生存指南：防冻手机贴暖宝宝与三层穿衣法。",
      "中国の氷都ハルビン：氷雪大世界の巨大氷城、中央大街、聖ソフィア大聖堂。-25℃対策（スマホ背面のカイロ・防寒レイヤリング）も完全収録。",
      "중국의 얼음 도시 하얼빈: 빙설대세계 초대형 얼음성, 중앙대가, 성 소피아 성당. 영하 25도 스마트폰 배터리 방전 방지(핫팩) 및 방한 생존 팁 포함."
    ),
    seoTitle: t4(
      "Harbin Ice Festival Survival Guide (2026): -25°C Gear, Ice & Snow World & HRB Airport",
      "哈尔滨冰雪大世界首访生存指南（2026）：-25°C 极寒防冻装备、中央大街与机场（HRB）",
      "ハルビン氷祭りサバイバルガイド（2026）：-25℃防寒対策・氷雪大世界・ハルビン空港",
      "하얼빈 빙등제·빙설대세계 가이드 (2026): 영하 25도 방한 준비물·중앙대가·공항"
    ),
    bestTime: t4("Late Dec – mid Feb (Ice Festival peak)", "12 月下旬–2 月中旬（冰雪季盛期）", "12月下旬〜2月中旬（氷祭りピーク）", "12월 하순~2월 중순(빙등제 절정)"),
    days: t4("2–3 days", "2–3 天", "2〜3日間", "2~3일"),
    budget: t4("¥450–850 / day", "每天 ¥450–850", "1日 ¥450〜850", "하루 ¥450~850"),
    difficulty: 2,
    tapCardOnMetro: false,
    airports: [
      {
        code: "HRB",
        name: t4("Harbin Taiping International Airport", "哈尔滨太平国际机场", "ハルビン太平国際空港", "하얼빈 타이핑 국제공항"),
        distance: t4("About 38 km (45–60 min)", "约 38 公里（45–60 分钟）", "約38km（45〜60分）", "약 38km(45~60분)"),
        transfer: t4(
          "Airport Bus Line 3 goes directly to Central Street (¥20, ~55 min). Didi/taxi to Daoli / Central Street costs ¥100–140.",
          "机场大巴 3 号线直达中央大街（¥20，约 55 分钟）。打车或滴滴到道里区/中央大街约 ¥100–140。",
          "空港バス3号線で中央大街へ直通（¥20・約55分）。道里区・中央大街までDidi・タクシーは約¥100〜140。",
          "공항버스 3호선이 중앙대가까지 직통 운행(¥20, 약 55분). 다오리구·중앙대가까지 디디/택시는 약 ¥100~140."
        ),
        trap: t4(
          "There is NO metro to HRB airport yet. In winter, put your parka, beanie and gloves in your carry-on bag so you can gear up BEFORE stepping outside the terminal into -20°C air.",
          "哈尔滨机场目前尚未通地铁。冬季务必把羽绒服、帽子和手套放在随身登机包里，走出航站楼面对 -20°C 寒风前先穿戴好。",
          "ハルビン空港にはまだ地下鉄が乗り入れていません。冬はダウンジャケット・ニット帽・手袋を手荷物に入れておき、-20℃の外に出る前にターミナル内で着込んでおきましょう。",
          "하얼빈 공항은 아직 지하철이 연결되지 않았습니다. 겨울에는 패딩·모자·장갑을 기내 수하물에 챙겨 영하 20도 바깥으로 나가기 전에 터미널 안에서 미리 착용하세요."
        ),
      },
    ],
    neighborhoods: [
      { name: t4("Central Street (Zhongyang Dajie) / Daoli", "中央大街 / 道里区", "中央大街・道里区", "중앙대가 / 다오리구"), zh: "中央大街", goodFor: t4("First-timers: walk to Saint Sophia Cathedral, Songhua River and Metro Line 2 straight to Ice & Snow World.", "首次来访者：步行可达圣索菲亚教堂、松花江，坐地铁 2 号线直达冰雪大世界。", "ハルビンビギナーに最適：聖ソフィア大聖堂・松花江へ徒歩圏内、地下鉄2号線で氷雪大世界へも直通。", "첫 방문객 추천: 성 소피아 성당과 송화강 도보 이동 가능, 지하철 2호선으로 빙설대세계 직통.") },
      { name: t4("Sun Island / Songbei", "太阳岛 / 松北区", "太陽島・松北区", "태양도 / 쑹베이구"), zh: "松北区", goodFor: t4("Closest to Ice & Snow World and Snow Expo; newer resort hotels.", "紧邻冰雪大世界和雪博会，较新的度假酒店多。", "氷雪大世界や雪博覧会に最も近く、新しいリゾートホテルが多いエリア。", "빙설대세계와 눈 조각 박람회에 가장 가깝고 신축 리조트 호텔이 많습니다.") },
    ],
    attractions: [
      {
        name: t4("Harbin Ice & Snow World", "哈尔滨冰雪大世界", "ハルビン氷雪大世界", "하얼빈 빙설대세계"),
        zh: "哈尔滨冰雪大世界",
        ticket: t4("About ¥328", "约 ¥328", "約¥328", "약 ¥328"),
        booking: t4("Book 3–7 days ahead on Trip.com (passport required). Runs roughly late Dec to mid-Feb depending on weather.", "凭护照提前 3–7 天在 Trip.com 购票。通常 12 月下旬至次年 2 月中旬开放（视气温而定）。", "パスポート情報で3〜7日前にTrip.com予約。例年12月下旬〜2月中旬開催（気候により変動）。", "여권으로 3~7일 전 트립닷컴에서 예매하세요. 보통 12월 하순~2월 중순 운영(기온에 따라 변동)."),
        time: t4("3–4 h", "3–4 小时", "3〜4時間", "3~4시간"),
        tip: t4("Enter around 14:30 to see the crystal ice castles in daylight AND stay past 16:00 when every tower lights up at dusk. Take Metro Line 2 directly to Ice & Snow World station to skip freezing taxi queues.", "下午 14:30 左右入园，既能拍蓝天冰雕，又能看 16:00 亮灯的魔幻夜景。坐地铁 2 号线直达冰雪大世界站，避免寒风中苦等出租车。", "14:30頃に入園すると、青空に透ける氷城と16:00一斉点灯の幻想的な夜景の両方を堪能できます。帰りは極寒のタクシー待ちを避け、地下鉄2号線「氷雪大世界」駅直結が圧倒的に快適。", "오후 2시 30분경 입장하면 낮의 투명한 얼음성과 오후 4시 점등되는 환상적인 야경을 모두 즐길 수 있습니다. 강추위 속 택시 대기를 피하려면 지하철 2호선 빙설대세계역을 이용하세요."),
      },
      {
        name: t4("Central Street (Zhongyang Dajie)", "中央大街", "中央大街", "중앙대가"),
        zh: "中央大街",
        ticket: t4("Free", "免费", "無料", "무료"),
        booking: t4("No booking needed.", "无需预约。", "予約不要。", "예약 불필요."),
        time: t4("2 h", "2 小时", "約2時間", "2시간"),
        tip: t4("1.4 km cobblestone pedestrian street lined with 1900s Russian Baroque buildings. Eat a ¥5 Modern Popsicle (马迭尔冰棍) outdoors in -20°C—a Harbin rite of passage.", "1.4 公里百年面包石步行街，满街俄式巴洛克建筑。在 -20°C 室外啃一根 ¥5 的马迭尔冰棍是哈尔滨必做仪式。", "1900年代のロシア・バロック建築が並ぶ1.4kmの石畳歩行者天国。-20℃の屋外で¥5の老舗アイス「馬迭爾（マディエール）アイスキャンディー」を食べるのがハルビン流。", "1900년대 러시아 바로크 양식 건물이 늘어선 1.4km 석조 보행자 거리. 영하 20도 야외에서 ¥5짜리 마디얼 아이스크림을 먹는 건 하얼빈 필수 코스입니다."),
      },
      {
        name: t4("Saint Sophia Cathedral", "圣索菲亚教堂", "聖ソフィア大聖堂", "성 소피아 성당"),
        zh: "圣索菲亚教堂",
        ticket: t4("Square free; interior ¥20", "广场免费；入内参观 ¥20", "広場無料／内部入場 ¥20", "광장 무료 / 내부 입장 ¥20"),
        booking: t4("Buy on the day.", "当天购票。", "当日購入可。", "당일 구매."),
        time: t4("1 h", "1 小时", "約1時間", "1시간"),
        tip: t4("Neo-Byzantine green onion-dome cathedral—magical when lit up during snowfall at night.", "新拜占庭风格绿色洋葱头穹顶教堂，雪夜亮灯时宛如童话。", "緑の玉ネギ型ドームが印象的なネオ・ビザンチン様式の聖堂。雪降る夜のライトアップはまるでおとぎ話の世界。", "초록빛 양파 모양 돔이 인상적인 네오 비잔틴 양식 성당으로 눈 내리는 밤 조명이 켜지면 동화 같은 풍경이 펼쳐집니다."),
      },
      {
        name: t4("Siberian Tiger Park & Sun Island Snow Expo", "东北虎林园与太阳岛雪博会", "東北虎林園・太陽島国際雪彫芸術博覧会", "동북호림원 & 태양도 눈 조각 박람회"),
        zh: "东北虎林园 · 太阳岛",
        ticket: t4("Tiger Park ~¥130; Snow Expo ~¥198", "虎林园约 ¥130；雪博会约 ¥198", "虎林園 約¥130／雪博覧会 約¥198", "호림원 약 ¥130 / 눈 박람회 약 ¥198"),
        booking: t4("Buy online or at the gate.", "网上或现场购票。", "オンラインまたは現地窓口で購入。", "온라인 또는 현장 구매."),
        time: t4("Half day", "半天", "半日", "반나절"),
        tip: t4("Pair daytime giant snow sculptures at Sun Island with Ice & Snow World in the late afternoon.", "上午看太阳岛巨型雪雕，下午顺路直奔冰雪大世界。", "日中に太陽島の巨大雪像を巡り、そのまま午後に隣の氷雪大世界へ向かうのが効率的です。", "낮에 태양도 초대형 눈 조각을 구경한 뒤 오후에 바로 옆 빙설대세계로 이동하는 동선이 가장 좋습니다."),
      },
    ],
    food: [
      { name: t4("Guo Bao Rou (Crispy Sweet-and-Sour Pork)", "锅包肉", "鍋包肉（ハルビン式カリカリ酢豚）", "궈바오러우(하얼빈식 탕수육)"), zh: "锅包肉", pinyin: "Guōbāoròu", price: "¥45–68", note: t4("Harbin's iconic dish: paper-thin pork fried twice until shatteringly crisp, tossed in golden tangy-sweet sauce.", "哈尔滨头号名菜：外酥里嫩的炸猪里脊裹酸甜金黄芡汁，不辣且老少皆宜。", "薄切り豚ヒレを二度揚げして黄金色の甘酢あんを絡めたハルビン筆頭グルメ。辛さゼロで日本人にも大人気。", "얇게 썬 돼지 등심을 두 번 바삭하게 튀겨 새콤달콤한 황금빛 소스에 버무린 하얼빈 대표 명물.") },
      { name: t4("Iron-Pot Stew (Tieguo Dun)", "东北铁锅炖", "東北鉄鍋煮込み（鉄鍋燉）", "동북 철솥찜(톄궈둔)"), zh: "铁锅炖（排骨/大鹅）", pinyin: "Tiěguō dùn", price: "¥100–180", note: t4("Hearty wood-fired stew of pork ribs or goose with cornmeal flatbreads baked right on the pot rim—ultimate -25°C warmer.", "柴火大铁锅炖排骨或大鹅，锅边贴玉米饼子，-25°C 极寒最爽暖身硬菜。", "スペアリブやガチョウを大鉄鍋で煮込み、鍋肌にトウモロコシパンを貼り付けて焼き上げる-25℃最強の温活グルメ。", "갈비나 거위를 큰 철솥에 푹 끓이고 솥 가장자리에 옥수수 전병을 붙여 구워 먹는 영하 25도 최고의 보양식.") },
      { name: t4("Harbin Russian Cuisine & Modern Popsicle", "俄式西餐与马迭尔冰棍", "ロシア料理・馬迭爾アイス", "러시아 요리 & 마디얼 아이스크림"), zh: "俄式红菜汤 · 马迭尔冰棍", pinyin: "Éshì xīcān · Mǎdié'ěr bīnggùn", price: "¥5–120", note: t4("Try borscht and braised beef in bread bowls at Huamei (华梅西餐厅) or Portman.", "在华梅或波特曼尝地道俄式红菜汤和罐焖牛肉。", "老舗「華梅西餐廳」や「ポートマン」で本場のボルシチや壺焼きビーフシチューを堪能。", "노포 ‘화메이(华梅)’나 ‘포트만’에서 정통 보르시치와 항아리 소고기 스튜를 맛보세요.") },
    ],
    gettingAround: [
      t4("-25°C Winter Survival #1 — Phone Battery Rescue: iPhones and Android phones shut down in 10 minutes at -20°C. Stick a disposable adhesive heat pack (暖宝宝, ¥2 at any convenience store) directly onto the BACK of your phone case, and keep a 3C-certified power bank in your inner coat pocket.", "-25°C 极寒生存铁律 1 — 救活手机电量：零下 20 度时 iPhone/安卓手机 10 分钟就可能直接冻关机！去便利店买 2 元一片的“暖宝宝”直接贴在手机壳背面，并把带 3C 标识的充电宝揣在羽绒服内袋保温。", "【-25℃極寒サバイバル① スマホ電池対策】-20℃ではスマホが10分で電源落ちします！コンビニで買える貼るカイロ（暖宝宝・約¥2）をスマホケースの背面に直接貼り、3C認証モバイルバッテリーをダウンの内ポケットで保温しましょう。", "【영하 25도 생존 팁 ① 스마트폰 배터리 사수】 영하 20도에서는 폰이 10분 만에 꺼집니다! 편의점 붙이는 핫팩(¥2)을 휴대폰 케이스 뒷면에 직접 붙이고, 3C 인증 보조배터리는 패딩 안주머니에 넣어 보온하세요."),
      t4("-25°C Winter Survival #2 — Touchscreen Gloves & Thermal Layering: wear 3 layers (merino/Heattech thermal base + fleece mid-layer + long windproof down parka), fleece-lined windproof pants, wool socks + anti-slip snow boots, ear-covering hat, and touchscreen gloves (plus a thick mitten shell over them—never pull bare fingers out for more than 20 seconds).", "-25°C 极寒生存铁律 2 — 触屏手套与三层穿衣法：遵循三层叠穿（保暖速干内衣 + 抓绒中层 + 长款防风羽绒服）、加绒防风裤、羊毛袜配防滑雪地靴、护耳雷锋帽，以及触屏手套（外加防风滑雪并指手套——光手掏出超过 20 秒就可能冻僵）。", "【-25℃極寒サバイバル② 3層レイヤリング＆手袋】メリノウール／ヒートテック＋フリース＋防風ロングダウンの3層重ね着、裏起毛防風パンツ、ウール靴下＋防滑スノーブーツ、耳当て付き帽子、スマホ対応インナー手袋＋厚手ミトンを重ねて（素手は20秒以上出さないこと）。", "【영하 25도 생존 팁 ② 터치 장갑 & 3겹 레이어링】 발열 내의 + 플리스 + 방풍 롱패딩 3겹 착용, 기모 방풍 바지, 울 양말 + 미끄럼 방지 방한화, 귀덮개 모자, 그리고 터치 장갑 위에 두꺼운 벙어리장갑을 겹쳐 끼세요(맨손은 20초 이상 노출 금지)."),
      t4("Use Metro Line 2 (Alipay Transport QR code; foreign cards cannot be tapped directly) to reach Ice & Snow World and Sun Island—it is warm, fast, and avoids winter taxi shortages.", "坐地铁 2 号线（用支付宝出行乘车码；暂不支持直接拍境外实体卡）直达冰雪大世界和太阳岛——暖和准时，避开严寒打不到车的窘境。", "氷雪大世界や太陽島へは地下鉄2号線（アリペイ交通QR利用・海外カードタッチ非対応）が暖かくて定時運行、冬のタクシー難民も回避できます。", "빙설대세계와 태양도 이동은 지하철 2호선(알리페이 교통 QR 사용, 해외카드 직접 태그 불가)이 따뜻하고 정확해 겨울철 택시 대란을 피할 수 있습니다."),
    ],
    transit240: t4(
      "Heilongjiang: Harbin city administrative area only on 240-hour visa-free transit. Entry/exit port: Harbin Taiping International Airport (HRB). You can combine Harbin with Beijing (4.5 h bullet train) or Shanghai during your 240 hours.",
      "黑龙江：240 小时过境免签仅限哈尔滨市行政区域内活动。适用出入境口岸：哈尔滨太平国际机场（HRB）。240 小时内可乘高铁（4.5 小时）与北京或其他允许省市串联。",
      "黒竜江省：240時間トランジットビザ免除はハルビン市行政区域内のみ対象。出入国はハルビン太平国際空港（HRB）。240時間以内なら高速鉄道4.5時間の北京や上海とも組み合わせ可能です。",
      "헤이룽장성: 240시간 무비자 경유는 하얼빈시 행정구역 내로 한정됩니다. 출입국 공항은 하얼빈 타이핑 국제공항(HRB). 240시간 내 고속열차로 베이징(4.5시간)이나 상하이와 연계 여행도 가능합니다."
    ),
    nearby: t4("Beijing (4.5 h by high-speed train), Yabuli Ski Resort (1.5 h by train — check 240h boundary), Snow Town / Xuexiang (5 h by road — outside 240h zone)", "北京（高铁 4.5 小时）、亚布力滑雪场（高铁 1.5 小时）、雪乡（车程 5 小时——不在 240 小时范围内）", "北京（高速鉄道4.5時間）、亜布力スキー場（鉄道1.5時間・240時間範囲要確認）、雪郷（車5時間・240時間対象外）", "베이징(고속열차 4.5시간), 야부리 스키장(기차 1.5시간 — 240시간 구역 확인 필요), 설향(차량 5시간 — 240시간 구역 외)"),
    faq: [
      { q: t4("Why did my iPhone die at 70% battery in Harbin?", "为什么我的 iPhone 在哈尔滨 70% 电量突然关机？", "ハルビンでiPhoneの充電が70%あるのに急に電源が落ちたのはなぜ？", "하얼빈에서 아이폰 배터리가 70%인데 갑자기 꺼지는 이유는?"), a: t4("Lithium-ion batteries lose voltage rapidly below -15°C. Stick an adhesive heat pack (暖宝宝) onto the back of your phone case and keep your phone in an inner jacket pocket between photos.", "锂电池在 -15°C 以下电压会骤降。把一片暖宝宝直接贴在手机壳背面，不拍照时放进羽绒服内兜保温即可解决。", "リチウムイオン電池は-15℃以下で急激に電圧が低下するためです。スマホケースの背面に貼るカイロを貼り、撮影していない時はダウンの内ポケットで温めておけば防げます。", "리튬이온 배터리는 영하 15도 이하에서 전압이 급격히 떨어집니다. 휴대폰 케이스 뒷면에 붙이는 핫팩을 붙이고, 사진을 찍지 않을 때는 패딩 안주머니에 보관하면 해결됩니다.") },
      { q: t4("What should I wear for Harbin Ice & Snow World?", "去哈尔滨冰雪大世界该怎么穿？", "ハルビン氷雪大世界にはどんな服装で行くべき？", "하얼빈 빙설대세계에 갈 때 옷차림은 어떻게 해야 하나요?"), a: t4("Three-layer thermal system: merino/thermal base + fleece + long down parka, fleece-lined pants, wool socks with toe warmers inside anti-slip boots, ear-covering hat, scarf, and touchscreen gloves under thick mittens. Indoor restaurants and hotels are heated to 22–25°C, so wear layers you can peel off easily.", "三层穿衣法：保暖内衣 + 抓绒 + 长款羽绒服、加绒防风裤、羊毛袜配足贴与防滑靴、护耳帽、围巾和触屏手套套滑雪手套。室内暖气高达 22–25°C，穿方便穿脱的叠层最舒服。", "3層防寒（保温インナー＋フリース＋ロングダウン）、裏起毛防風パンツ、ウール靴下＋足用カイロ＋防滑ブーツ、耳当て帽、マフラー、スマホ対応手袋＋厚手ミトンが基本。室内は22〜25℃と暑いので脱ぎ着しやすい重ね着が鉄則です。", "3겹 보온(발열 내의 + 플리스 + 롱패딩), 기모 방풍 바지, 울 양말과 발 핫팩 + 미끄럼 방지 부츠, 귀덮개 모자, 목도리, 터치 장갑 + 두꺼운 벙어리장갑을 준비하세요. 실내는 난방이 강해(22~25°C) 입고 벗기 편한 겹쳐 입기가 좋습니다.") },
      { q: t4("When is Harbin Ice & Snow World open?", "哈尔滨冰雪大世界每年什么时候开放？", "ハルビン氷雪大世界は例年いつからいつまで開園していますか？", "하얼빈 빙설대세계는 매년 언제 개장하나요?"), a: t4("Usually from around December 20 to mid-February each winter, depending on temperatures. Check exact opening dates before booking flights.", "通常每年 12 月 20 日前后至次年 2 月中旬开放（视当年气温而定），订机票前请确认当季开园日期。", "例年12月20日前後から翌年2月中旬頃まで開園します（気温により変動）。航空券予約前に当シーズンの正式開園日を確認してください。", "보통 매년 12월 20일경부터 이듬해 2월 중순까지 운영됩니다(기온에 따라 변동). 항공권 예매 전 해당 시즌의 정확한 개장일을 확인하세요.") },
    ],
  },
];

export function getCity(id: string) {
  return CITIES.find((c) => c.id === id);
}
