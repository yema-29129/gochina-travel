import { L, t4 } from "@/lib/i18n";

export type Duration = 3 | 4 | 5 | 8 | 12 | 14;
export type TravelStyle = "classics" | "food" | "nature" | "modern";

export interface ItineraryDay {
  day: number;
  city: L;
  cityId?: string;
  title: L;
  activities: L;
  transport: L;
  tip: L;
}

export interface ItineraryPlan {
  duration: Duration;
  style: TravelStyle;
  title: L;
  route: L;
  summary: L;
  budget: L;
  transitNote: L;
  days: ItineraryDay[];
}

export const DURATIONS: { value: Duration; label: L }[] = [
  { value: 3, label: t4("3 Days (Weekend Blitz)", "3 天（周末快闪）", "3日間（2泊3日）", "2박 3일 (3일)") },
  { value: 4, label: t4("4 Days (Long Weekend)", "4 天（小长假精华）", "4日間（3泊4日）", "3박 4일 (4일)") },
  { value: 5, label: t4("5 Days (Short Trip)", "5 天（短途精华）", "5日間（短期定番）", "5일 (단기 핵심)") },
  { value: 8, label: t4("8 Days (240h Transit Sweet Spot)", "8 天（240 小时过境黄金期）", "8日間（王道周遊）", "8일 (핵심 일주)") },
  { value: 12, label: t4("12 Days (Deep First Trip)", "12 天（首次深度游）", "12日間（じっくり旅）", "12일 (심층 여행)") },
  { value: 14, label: t4("14 Days (Grand Tour)", "14 天（全景大环线）", "14日間（大周遊）", "14일 (전국 대순환)") },
];

export const STYLES: { id: TravelStyle; label: L; desc: L }[] = [
  {
    id: "classics",
    label: t4("Classics & History", "经典历史线", "王道・歴史コース", "핵심 명소 · 역사"),
    desc: t4(
      "Great Wall, Forbidden City, Terracotta Army & Shanghai",
      "长城、故宫、兵马俑与上海外滩",
      "万里の長城・故宮・兵馬俑・上海外灘を巡る鉄板ルート",
      "만리장성·자금성·병마용·상하이 와이탄 정복"
    ),
  },
  {
    id: "food",
    label: t4("Food & Nightlife", "美食烟火线", "グルメ・夜市コース", "미식 · 야시장 투어"),
    desc: t4(
      "Chengdu hotpot, Chongqing street food, Xi'an Muslim Quarter & Shanghai",
      "成都火锅、重庆江湖菜、西安回民街与上海本帮菜",
      "成都火鍋・重慶屋台・西安イスラム街・上海グルメを食べ尽くす",
      "청두 훠궈·충칭 길거리 음식·시안 회민거리·상하이 미식"
    ),
  },
  {
    id: "nature",
    label: t4("Nature & Mountains", "自然山水线", "絶景・大自然コース", "대자연 · 절경 힐링"),
    desc: t4(
      "Zhangjiajie Avatar peaks, Guilin Li River & Yunnan highlands",
      "张家界阿凡达奇峰、桂林漓江与云南高原",
      "張家界の奇岩群・桂林漓江・雲南の高原絶景を巡る",
      "장가계 기암절벽·구이린 리강·윈난 고원 풍경"
    ),
  },
  {
    id: "modern",
    label: t4("Cyberpunk & Modern", "现代赛博线", "近未来・サイバー都市", "사이버펑크 · 미래 도시"),
    desc: t4(
      "Shanghai skyline, Chongqing 8D city, high-speed rail & Beijing",
      "上海天际线、重庆 8D 魔幻城市、高铁与北京",
      "上海の摩天楼・重慶8D立体都市・高速鉄道＆北京アート",
      "상하이 스카이라인·충칭 8D 입체 도시·고속철 & 베이징"
    ),
  },
];

/* Reusable day blocks for clean, realistic route assembly */
const D = {
  bjArrive: {
    city: t4("Beijing", "北京", "北京", "베이징"),
    cityId: "beijing",
    title: t4("Arrive in Beijing & Hutong Evening", "抵达北京与胡同初体验", "北京到着＆胡同（フートン）夕暮れ散策", "베이징 도착 & 후퉁 저녁 산책"),
    activities: t4(
      "Settle in near Wangfujing or Qianmen. Walk Nanluoguxiang / Drum Tower hutongs and enjoy Peking Roast Duck.",
      "入住王府井或前门附近。逛南锣鼓巷/鼓楼胡同，晚餐吃北京烤鸭。",
      "王府井または前門エリアにチェックイン。南鑼鼓巷や鼓楼の胡同を散策し、夕食は本場の北京ダックを堪能しましょう。",
      "왕푸징 또는 전문(첸먼) 인근 숙소에 체크인하세요. 난뤄구샹·고루 후퉁을 거닐고 저녁으로 정통 베이징덕을 즐깁니다."
    ),
    transport: t4(
      "Airport Express (¥25 PEK / ¥35 PKX, tap foreign card)",
      "机场线地铁（PEK ¥25 / PKX ¥35，可拍外卡）",
      "空港エクスプレス（首都空港25元 / 大興空港35元・海外カードタッチ決済可）",
      "공항철도 (수도공항 ¥25 / 다싱공항 ¥35 · 해외카드 탭 결제 가능)"
    ),
    tip: t4(
      "Buy a CCC power bank at a Xiaomi Store (¥79–129) if you have domestic flights later.",
      "如果后续有国内航班，先在小米之家买一块带 CCC 标志的充电宝（¥79–129）。",
      "中国国内線に乗る予定がある方は、XiaomiショップでCCC認証マーク付きモバイルバッテリー（79〜129元）を買っておくと安心です。",
      "이후 중국 국내선 탑승 예정이라면 샤오미 매장에서 CCC 인증 보조배터리(¥79~129)를 미리 구매해 두세요."
    ),
  },
  bjImperial: {
    city: t4("Beijing", "北京", "北京", "베이징"),
    cityId: "beijing",
    title: t4("Tiananmen Square, Forbidden City & Jingshan Park", "天安门广场、故宫与景山公园", "天安門広場・故宮博物院＆景山公園", "천안문 광장 · 자금성 · 경산공원"),
    activities: t4(
      "Morning entry to Tiananmen Square, then enter the Forbidden City via Meridian Gate (3–4 h). Climb Jingshan Park for sunset views over the palace roofs.",
      "上午过安检参观天安门广场，从午门进入故宫（3–4 小时），傍晚登景山公园俯瞰故宫全景。",
      "午前中に天安門広場から午門を経て故宮博物院へ（所要3〜4時間）。夕方は景山公園に登り、黄金色に染まる故宮の屋根を一望しましょう。",
      "오전에 천안문 광장을 거쳐 오문으로 자금성에 입장합니다(3~4시간 소요). 해 질 무렵 경산공원에 올라 자금성 전경을 감상하세요."
    ),
    transport: t4("Metro Line 1 + walking", "地铁 1 号线 + 步行", "地下鉄1号線＋徒歩", "지하철 1호선 + 도보"),
    tip: t4(
      "Book Forbidden City 7 days ahead at 20:00 Beijing time (closed Mondays). Bring your passport!",
      "故宫提前 7 天 20:00 抢票（周一闭馆），务必带护照！",
      "故宮は7日前の中国時間20:00にチケット発売（月曜休館）。当日は必ずパスポート原本を持参してください。",
      "자금성은 7일 전 중국시간 20:00에 예매가 열립니다(월요일 휴관). 당일 여권 원본을 꼭 챙기세요!"
    ),
  },
  bjWall: {
    city: t4("Beijing", "北京", "北京", "베이징"),
    cityId: "beijing",
    title: t4("Mutianyu Great Wall & Temple of Heaven", "慕田峪长城与天坛公园", "慕田峪長城＆天壇公園", "무톈위 만리장성 & 천단공원"),
    activities: t4(
      "Early morning trip to Mutianyu Great Wall (cable car up, toboggan slide down). Late afternoon visit to Temple of Heaven.",
      "早起出发慕田峪长城（缆车上山、旱地雪橇滑道下山）。下午返回市区游览天坛公园。",
      "早朝に慕田峪長城へ出発（ロープウェイで登り、スライダーで爽快に下山）。夕方前に市内へ戻り天壇公園を見学します。",
      "이른 아침 무톈위 만리장성으로 출발합니다(케이블카 등반, 토보건 슬라이드 하산 추천). 늦은 오후 시내로 돌아와 천단공원을 둘러보세요."
    ),
    transport: t4(
      "Direct shuttle bus or Didi / private driver (1.5 h each way)",
      "直通大巴或滴滴/包车（单程约 1.5 小时）",
      "直通シャトルバスまたはDiDi・チャーター車（片道約1.5時間）",
      "직통 셔틀버스 또는 디디·전용 차량 (편도 약 1.5시간)"
    ),
    tip: t4(
      "Mutianyu is far less crowded than Badaling and easier to navigate.",
      "慕田峪比八达岭人少得多，体验更舒适。",
      "慕田峪は八達嶺より混雑が少なく、景色も美しいため外国人旅行者に大人気です。",
      "무톈위는 팔달령보다 훨씬 덜 붐비고 동선도 쾌적해 만족도가 높습니다."
    ),
  },
  bjSummer: {
    city: t4("Beijing", "北京", "北京", "베이징"),
    cityId: "beijing",
    title: t4("Summer Palace & 798 Art District", "颐和园与 798 艺术区", "頤和園＆798芸術区", "이화원 & 798 예술구"),
    activities: t4(
      "Boat ride across Kunming Lake at the Summer Palace, followed by modern galleries and cafés in 798 Art District or Sanlitun.",
      "游览颐和园并乘船横渡昆明湖，下午逛 798 艺术区或三里屯咖啡馆与画廊。",
      "世界遺産の頤和園で昆明湖の遊覧船に乗船。午後は798芸術区や三里屯で現代アートやおしゃれなカフェ巡りを楽しみましょう。",
      "이화원 쿤밍호에서 유람선을 탄 뒤, 오후에는 798 예술구 갤러리나 싼리툰 감성 카페 거리를 여유롭게 즐겨보세요."
    ),
    transport: t4("Metro Line 4 + Didi", "地铁 4 号线 + 滴滴", "地下鉄4号線＋DiDi", "지하철 4호선 + 디디"),
    tip: t4(
      "Use Alipay → Transport for the Beijing metro QR code.",
      "在支付宝“出行”里开通北京地铁乘车码。",
      "アリペイの「Transport（出行）」から北京地下鉄のQRコード乗車券をすぐ発行できます。",
      "알리페이 ‘교통(Transport)’ 메뉴에서 베이징 지하철 QR 승차권을 바로 발급받을 수 있습니다."
    ),
  },
  xaArrive: {
    city: t4("Xi'an", "西安", "西安", "시안"),
    cityId: "xian",
    title: t4("High-Speed Rail to Xi'an & Muslim Quarter", "高铁赴西安与回民街夜市", "高速鉄道で西安へ＆イスラム街食べ歩き", "고속철로 시안 이동 & 회민거리 야시장"),
    activities: t4(
      "Ride the 4.5-hour bullet train from Beijing West to Xi'an North. Evening walk around the Bell Tower and Muslim Quarter street snacks.",
      "从北京西站乘 4.5 小时高铁至西安北站。傍晚逛钟楼与回民街品尝肉夹馍、羊肉泡馍。",
      "北京西駅から高速鉄道で約4.5時間、西安北駅へ。夕方はライトアップされた鐘楼と回民街（イスラム街）で肉夾饃や羊串を食べ歩き。",
      "베이징서역에서 고속철로 약 4시간 30분 이동해 시안북역에 도착합니다. 저녁에는 종루와 회민거리에서 로우자모·양꼬치를 맛보세요."
    ),
    transport: t4(
      "High-speed train (Beijing West → Xi'an North, ~4.5 h)",
      "高铁（北京西 → 西安北，约 4.5 小时）",
      "高速鉄道（北京西 → 西安北・約4.5時間）",
      "고속철 (베이징서 → 시안북, 약 4.5시간)"
    ),
    tip: t4(
      "Use the manual passport lane at train stations; arrive 45 min early.",
      "高铁站请走外国护照人工通道，提前 45 分钟到站。",
      "高速鉄道駅ではパスポート対応レーンを利用。保安検査があるため発車45分前には駅に到着しましょう。",
      "기차역에서는 여권 전용/유인 통로를 이용하고, 보안검색을 감안해 출발 45분 전까지 도착하세요."
    ),
  },
  xaWarriors: {
    city: t4("Xi'an", "西安", "西安", "시안"),
    cityId: "xian",
    title: t4("Terracotta Army & Ancient City Wall", "兵马俑与西安古城墙骑行", "兵馬俑＆西安城壁サイクリング", "병마용 & 시안 고성벽 라이딩"),
    activities: t4(
      "Morning visit to the Terracotta Warriors (Pits 1–3). Late afternoon cycle atop the Ming-dynasty City Wall and see the Giant Wild Goose Pagoda night show.",
      "上午参观兵马俑 1–3 号坑，傍晚在明代古城墙骑行，夜游大唐不夜城与大雁塔。",
      "午前中は圧巻の兵馬俑（1〜3号坑）を見学。夕方は明代の西安城壁の上をサイクリングし、夜は大雁塔と大唐不夜城の華やかな夜景へ。",
      "오전에 병마용 1~3호갱을 관람한 뒤, 해 질 무렵 명나라 성벽 위에서 자전거를 타고 밤에는 대안탑·대당불야성 야경을 즐기세요."
    ),
    transport: t4(
      "Metro Line 9 + bus/Didi to Lintong (~1 h)",
      "地铁 9 号线转公交/滴滴至临潼（约 1 小时）",
      "地下鉄9号線＋バスまたはDiDiで臨潼へ（約1時間）",
      "지하철 9호선 + 버스/디디로 린퉁 이동 (약 1시간)"
    ),
    tip: t4(
      "Carry small RMB cash for street snacks in the Muslim Quarter (personal QR codes).",
      "回民街部分小摊用个人收款码，备些零钱现金。",
      "回民街の小さな屋台は個人QRコード決済の場合があるため、少額の人民元現金も持っておくと便利です。",
      "회민거리 일부 노점은 개인 QR코드만 받는 경우가 있어 소액 위안화 현금을 조금 챙기면 좋습니다."
    ),
  },
  cdArrive: {
    city: t4("Chengdu", "成都", "成都", "청두"),
    cityId: "chengdu",
    title: t4("Train to Chengdu, Tea House & Sichuan Hotpot", "高铁赴成都、人民公园喝茶与火锅", "高速鉄道で成都へ・茶館＆本場四川火鍋", "청두 이동 · 인민공원 찻집 & 쓰촨 훠궈"),
    activities: t4(
      "High-speed train from Xi'an (3.5 h). Relax with jasmine tea at People's Park (Heming Teahouse), then enjoy mild/split-pot Sichuan hotpot.",
      "从西安乘 3.5 小时高铁至成都。下午在人民公园鹤鸣茶社喝盖碗茶，晚上吃鸳鸯锅四川火锅。",
      "西安から高速鉄道で約3.5時間。人民公園の老舗・鶴鳴茶社で蓋碗茶を味わったあと、夜は二色鍋の本場四川火鍋を楽しみましょう。",
      "시안에서 고속철로 약 3시간 30분 이동합니다. 인민공원 허밍찻집에서 차 한잔으로 여유를 즐기고, 저녁에는 반반 쓰촨 훠궈를 맛보세요."
    ),
    transport: t4(
      "High-speed train (Xi'an North → Chengdu East, ~3.5 h)",
      "高铁（西安北 → 成都东，约 3.5 小时）",
      "高速鉄道（西安北 → 成都東・約3.5時間）",
      "고속철 (시안북 → 청두동, 약 3.5시간)"
    ),
    tip: t4(
      "Order a split pot (鸳鸯锅) if you want both spicy broth and mild tomato/mushroom broth.",
      "不太能吃辣就点“鸳鸯锅”，一半麻辣一半番茄/菌汤。",
      "辛いものが苦手な方は、麻辣とトマト/きのこスープを半分ずつ楽しめる「鴛鴦鍋（ユエンヤングオ）」がおすすめです。",
      "매운 음식이 부담스럽다면 홍탕과 토마토/버섯 백탕이 반반 나오는 ‘원앙궈(鸳鸯锅)’를 주문하세요."
    ),
  },
  cdPanda: {
    city: t4("Chengdu", "成都", "成都", "청두"),
    cityId: "chengdu",
    title: t4("Giant Panda Base & Kuanzhai Alleys", "大熊猫基地与宽窄巷子", "ジャイアントパンダ繁育研究基地＆寛窄巷子", "자이언트 판다 기지 & 콴자이샹즈"),
    activities: t4(
      "Arrive at the Chengdu Research Base of Giant Panda Breeding at 7:30 AM when pandas are active. Afternoon in Kuanzhai Alleys and Jinli Street.",
      "早上 7:30 抵达大熊猫繁育研究基地看最活跃的熊猫，下午逛宽窄巷子和锦里古街。",
      "パンダが最も活発な朝7:30に成都ジャイアントパンダ繁育研究基地へ。午後は風情ある寛窄巷子と錦里古街をそぞろ歩き。",
      "판다가 가장 활발한 오전 7시 30분에 청두 판다 기지에 입장하세요. 오후에는 콴자이샹즈와 진리 거리를 구경합니다."
    ),
    transport: t4("Metro Line 3 + shuttle / Didi", "地铁 3 号线转摆渡车或滴滴", "地下鉄3号線＋シャトルバスまたはDiDi", "지하철 3호선 + 셔틀버스 또는 디디"),
    tip: t4(
      "Book timed Panda Base tickets online in advance; go early before the afternoon nap.",
      "大熊猫基地需提前预约时段票，趁早去避免下午熊猫午睡。",
      "パンダ基地は事前予約制。午後はお昼寝タイムになるため午前中の入場がベストです。",
      "판다 기지는 사전 시간대 예약이 필수이며, 오후엔 판다가 낮잠을 자니 오전에 방문하세요."
    ),
  },
  cdFood: {
    city: t4("Chengdu", "成都", "成都", "청두"),
    cityId: "chengdu",
    title: t4("Leshan Giant Buddha or Chengdu Food Walk", "乐山大佛一日游或成都美食扫街", "楽山大仏日帰り または 成都グルメ食べ歩き", "러산 대불 당일치기 또는 청두 미식 투어"),
    activities: t4(
      "Option A: 50-min train to Leshan Giant Buddha + Leshan sweet-skin duck. Option B: Wenshu Monastery, Taikoo Li and a guided night food tour.",
      "方案 A：50 分钟高铁去乐山看大佛吃甜皮鸭；方案 B：文殊院、太古里加夜间美食扫街。",
      "プランA：高速鉄道50分で世界遺産・楽山大仏と名物・甜皮鴨へ。プランB：文殊院・太古里を巡り、夜はローカル屋台グルメツアー。",
      "플랜 A: 고속철 50분 거리 러산 대불 관람 + 러산 오리구이. 플랜 B: 문수원·타이구리 산책 후 야간 로컬 미식 투어."
    ),
    transport: t4("High-speed train (50 min) or Metro", "高铁（50 分钟）或市内地铁", "高速鉄道（50分）または市内地下鉄", "고속철 (50분) 또는 시내 지하철"),
    tip: t4(
      "Show the Allergy / Spice Card if you need zero chili or no peanut oil.",
      "不吃辣或花生过敏请出示过敏/免辣卡。",
      "唐辛子抜きやピーナッツ油NGを伝えたいときは、サイト内の「アレルギー・辛さ調整カード」を見せると確実です。",
      "매운맛 빼기나 땅콩기름 알레르기가 있다면 알레르기·식단 카드를 직원에게 보여주세요."
    ),
  },
  cqArrive: {
    city: t4("Chongqing", "重庆", "重慶", "충칭"),
    cityId: "chongqing",
    title: t4("Train to Chongqing, Liziba Monorail & Hongyadong", "高铁赴重庆、李子坝轻轨与洪崖洞", "重慶へ移動・李子壩モノレール＆洪崖洞夜景", "충칭 이동 · 리즈바 모노레일 & 홍야동 야경"),
    activities: t4(
      "1.5-hour bullet train from Chengdu. Watch Metro Line 2 pass through the residential building at Liziba, ride the Yangtze cableway, and see Hongyadong lit up at night.",
      "从成都乘 1.5 小时高铁至重庆。打卡李子坝轻轨穿楼、长江索道，夜晚欣赏洪崖洞赛博夜景。",
      "成都から高速鉄道で1.5時間。マンションを貫通する李子壩モノレールと長江ロープウェイを体験し、夜は千と千尋のような洪崖洞の夜景へ。",
      "청두에서 고속철로 1시간 30분 이동합니다. 아파트를 관통하는 리즈바 모노레일과 양쯔강 케이블카를 탄 뒤, 밤에는 환상적인 홍야동 야경을 감상하세요."
    ),
    transport: t4(
      "High-speed train (Chengdu East → Chongqing West/North, ~1.5 h)",
      "高铁（成都东 → 重庆西/北，约 1.5 小时）",
      "高速鉄道（成都東 → 重慶西/北・約1.5時間）",
      "고속철 (청두동 → 충칭서/북, 약 1.5시간)"
    ),
    tip: t4(
      "Use AMap (高德地图) — Google Maps gets confused by Chongqing's multi-level hills.",
      "重庆是 8D 立体山城，务必使用高德地图（AMap）导航。",
      "重慶は超立体構造の坂の街。Googleマップは迷いやすいため、高徳地図（AMap）のナビが必須です。",
      "충칭은 복잡한 입체 지형이라 구글맵보다 고덕지도(AMap)를 사용하는 것이 훨씬 정확합니다."
    ),
  },
  cqExplore: {
    city: t4("Chongqing", "重庆", "重慶", "충칭"),
    cityId: "chongqing",
    title: t4("Ciqikou Old Town, Kuixinglou & Raffles City", "磁器口、魁星楼与来福士夜景", "磁器口古鎮・魁星楼＆ラッフルズシティ夜景", "츠치커우 고진 · 퀘이싱러우 & 래플스 시티"),
    activities: t4(
      "Explore Ciqikou alleys and Chongqing Xiaomian noodles, stand on Kuixinglou's 22nd-floor ground-level plaza, and view the river confluence at Raffles City.",
      "逛磁器口古镇吃重庆小面，体验魁星楼“1 楼即 22 楼”的魔幻广场，傍晚去来福士看两江交汇。",
      "磁器口古鎮で名物の重慶小面を味わい、「1階のはずが実は22階」の魁星楼で不思議な立体感を体感。夕方はラッフルズシティで二江合流の絶景を。",
      "츠치커우 고진에서 충칭 샤오몐을 맛보고, ‘1층인 줄 알았는데 22층’인 퀘이싱러우 광장을 체험한 뒤 래플스 시티에서 두 강이 만나는 야경을 감상하세요."
    ),
    transport: t4("Chongqing Rail Transit + Didi", "重庆轨道交通 + 滴滴", "重慶軌道交通＋DiDi", "충칭 도시철도 + 디디"),
    tip: t4(
      "Wear comfortable walking shoes — expect plenty of stairs and steep slopes.",
      "务必穿舒适的运动鞋，全程台阶和坡道极多。",
      "階段と急坂が非常に多い街なので、必ず履き慣れたスニーカーで行動してください。",
      "계단과 가파른 오르막이 매우 많으므로 꼭 편한 운동화를 신으세요."
    ),
  },
  shArrive: {
    city: t4("Shanghai", "上海", "上海", "상하이"),
    cityId: "shanghai",
    title: t4("Arrive in Shanghai & The Bund Night Skyline", "抵达上海与外滩夜景", "上海到着＆外灘（バンド）の夜景散策", "상하이 도착 & 와이탄 야경 산책"),
    activities: t4(
      "Stroll Nanjing Road to the Bund at dusk as Pudong's skyscrapers light up across the Huangpu River.",
      "傍晚沿南京路步行至外滩，欣赏黄浦江对岸陆家嘴摩天大楼亮灯。",
      "夕暮れ時に南京東路から外灘へ歩き、黄浦江の対岸にそびえる浦東・陸家嘴の摩天楼が点灯する圧巻の瞬間を楽しみましょう。",
      "해 질 무렵 난징동루를 따라 와이탄까지 걸으며 황푸강 건너 루자쭈이 마천루에 불이 켜지는 순간을 감상하세요."
    ),
    transport: t4(
      "Metro Line 2 / Maglev (tap foreign Visa/Mastercard on metro!)",
      "地铁 2 号线 / 磁悬浮（上海地铁支持拍外卡！）",
      "地下鉄2号線 / リニアモーターカー（地下鉄は海外Visa/Mastercardタッチ決済対応！）",
      "지하철 2호선 / 자기부상열차 (상하이 지하철 해외 비자·마스터카드 탭 결제 가능!)"
    ),
    tip: t4(
      "Shanghai is the easiest entry/exit hub with tap-to-ride metro and English signs everywhere.",
      "上海地铁支持拍外卡且英文标识完善，是最省心的出入境门户。",
      "上海は英語案内とタッチ決済対応が最も充実しており、初めての中国旅行の出入国拠点に最適です。",
      "상하이는 영문 안내와 해외카드 탭 결제가 가장 잘 갖춰져 있어 입출국 거점으로 가장 편리합니다."
    ),
  },
  shClassic: {
    city: t4("Shanghai", "上海", "上海", "상하이"),
    cityId: "shanghai",
    title: t4("Yu Garden, French Concession & Lujiazui", "豫园、法租界与陆家嘴云端", "豫園・旧フランス租界＆陸家嘴展望台", "예원 · 프랑스 조계지 & 루자쭈이 전망대"),
    activities: t4(
      "Morning at Yu Garden and Xiaolongbao soup dumplings. Afternoon café walk in the Former French Concession (Wukang Rd / Anfu Rd). Sunset from Shanghai Tower.",
      "上午逛豫园吃南翔小笼包，下午漫步原法租界（武康路/安福路），日落登上海中心大厦。",
      "午前は豫園散策と本場小籠包。午後は武康路・安福路の並木道でカフェ巡りを楽しみ、日没は上海タワー展望台から大パノラマを一望。",
      "오전에는 예원 구경과 샤오롱바오를 즐기고, 오후에는 우캉루·안푸루 카페 거리를 산책한 뒤 상하이 타워 전망대에서 일몰을 감상하세요."
    ),
    transport: t4("Metro + walking", "地铁 + 步行", "地下鉄＋徒歩", "지하철 + 도보"),
    tip: t4(
      "Buy instant tax-refund souvenirs (≥ ¥200 in one store) at major Nanjing Rd / Huaihai Rd malls.",
      "在南京路/淮海路大商场单店满 ¥200 可办离境退税（即买即退）。",
      "南京路・淮海路の大型商業施設では1店舗200元以上の購入で即時免税手続き（即買即退）が利用できます。",
      "난징루·화이하이루 대형 쇼핑몰에서는 한 매장에서 ¥200 이상 구매 시 즉시 택스리펀을 받을 수 있습니다."
    ),
  },
  shWaterTown: {
    city: t4("Shanghai / Suzhou", "上海 / 苏州", "上海 / 蘇州", "상하이 / 쑤저우"),
    cityId: "shanghai",
    title: t4("Day Trip to Suzhou Gardens or Zhujiajiao Water Town", "苏州园林或朱家角水乡一日游", "蘇州古典庭園 または 朱家角水郷日帰り旅", "쑤저우 정원 또는 주가각 (주자자오) 수향마을 당일치기"),
    activities: t4(
      "Take a 25-minute bullet train to Suzhou for the Humble Administrator's Garden and Pingjiang Road canals, or Metro Line 17 to Zhujiajiao.",
      "乘 25 分钟高铁去苏州逛拙政园和平江路，或乘地铁 17 号线去朱家角古镇。",
      "高速鉄道25分で蘇州へ出かけ、世界遺産の拙政園と平江路の運河を散策。手軽に楽しむなら地下鉄17号線で朱家角水郷古鎮へ。",
      "고속철 25분 거리 쑤저우에서 졸정원과 평강로 운하를 거닐거나, 지하철 17호선으로 주가각 (주자자오) 수향마을을 가볍게 다녀오세요."
    ),
    transport: t4("High-speed train (Shanghai → Suzhou, 25 min)", "高铁（上海 → 苏州，25 分钟）", "高速鉄道（上海 → 蘇州・25分）", "고속철 (상하이 → 쑤저우, 25분)"),
    tip: t4(
      "Book Suzhou's Humble Administrator's Garden 1–3 days ahead.",
      "苏州拙政园建议提前 1–3 天预约。",
      "蘇州・拙政園は人気が高いため1〜3日前の事前予約をおすすめします。",
      "쑤저우 졸정원은 1~3일 전 미리 예약해 두는 것이 안전합니다."
    ),
  },
  zjjArrive: {
    city: t4("Zhangjiajie", "张家界", "張家界", "장가계"),
    cityId: "zhangjiajie",
    title: t4("Arrive in Zhangjiajie & Tianmen Mountain", "抵达张家界与天门山", "張家界到着＆天門山絶景ロープウェイ", "장가계 도착 & 천문산 케이블카"),
    activities: t4(
      "Ride the 7.5 km Tianmen Mountain cable car up to the Glass Skywalk and the 999 steps to Heaven's Gate.",
      "乘 7.5 公里天门山索道上山，走玻璃栈道并打卡 999 级天门洞台阶。",
      "全長7.5kmの天門山ロープウェイで一気に山頂へ。スリル満点のガラス桟道と天門洞へ続く999段の階段を体感しましょう。",
      "길이 7.5km 천문산 케이블카를 타고 정상에 올라 아찔한 유리 잔도와 천문동 999계단을 직접 걸어보세요."
    ),
    transport: t4(
      "Domestic flight or high-speed train to Zhangjiajie West",
      "国内航班或高铁至张家界西站",
      "中国国内線または高速鉄道で張家界西駅へ",
      "국내선 항공 또는 고속철로 장가계서역 이동"
    ),
    tip: t4(
      "Book Tianmen Mountain Route A/B timed tickets 3–5 days ahead; remember CCC power bank for flights.",
      "天门山 A/B 线需提前 3–5 天预约；坐国内航班注意充电宝需带 CCC 标志。",
      "天門山のA/Bコースは3〜5日前に時間帯予約を。国内線利用時はCCC認証モバイルバッテリーをお忘れなく。",
      "천문산 A/B 코스는 3~5일 전 사전 예약하세요. 국내선 탑승 시 CCC 인증 보조배터리 규정을 꼭 확인하세요."
    ),
  },
  zjjPark: {
    city: t4("Zhangjiajie", "张家界", "張家界", "장가계"),
    cityId: "zhangjiajie",
    title: t4("Avatar Mountains (Zhangjiajie National Forest Park)", "阿凡达奇峰（张家界国家森林公园）", "『アバター』の絶景（張家界国家森林公園）", "아바타 절경 (장가계 국가삼림공원)"),
    activities: t4(
      "Enter at Wulingyuan East Gate: Bailong Elevator, Yuanjiajie (Hallelujah Mountain), Tianzi Mountain and Golden Whip Stream.",
      "从武陵源东门入园：百龙天梯、袁家界（哈利路亚山）、天子山与金鞭溪。",
      "武陵源東門から入園し、断崖の百龍エレベーター・袁家界（ハレルヤ山）・天子山・金鞭渓の圧巻ルートを巡ります。",
      "우링위안 동문으로 입장해 백룡 엘리베이터, 원가계(할렐루야산), 천자산, 금편계곡 핵심 코스를 둘러보세요."
    ),
    transport: t4("Free park eco-buses inside the scenic area", "景区内免费环保大巴接驳", "園内無料シャトルバスで移動", "공원 내 무료 셔틀버스 이용"),
    tip: t4(
      "Stay in Wulingyuan town (not downtown) for 10-minute access to the park gate.",
      "建议住在武陵源镇而非市区，步行即可到标志门入园。",
      "市内中心部ではなく武陵源エリアに宿泊すると、翌朝ゲートまで徒歩10分でアクセスできます。",
      "시내보다 우링위안(무릉원) 인근에 숙소를 잡으면 공원 입구까지 도보 10분이면 이동할 수 있습니다."
    ),
  },
  glArrive: {
    city: t4("Guilin & Yangshuo", "桂林与阳朔", "桂林・陽朔", "구이린 & 양숴"),
    cityId: "guilin",
    title: t4("Li River Cruise from Guilin to Yangshuo", "漓江游船从桂林至阳朔", "桂林から陽朔へ・漓江（りこう）川下り", "구이린에서 양숴까지 리강 유람선"),
    activities: t4(
      "Morning 4-hour Li River boat cruise past the ¥20 banknote karst peaks, arriving in Yangshuo. Evening stroll on West Street.",
      "上午乘 4 小时漓江游船穿过 20 元人民币背景喀斯特群峰抵达阳朔，晚上逛西街。",
      "午前中は20元札のモデルとなった奇峰を眺めながら約4時間の漓江クルーズで陽朔へ。夜はにぎやかな西街を散策しましょう。",
      "오전에 20위안 지폐 배경인 카르스트 봉우리를 지나 4시간 리강 유람선을 타고 양숴에 도착합니다. 저녁에는 서가(시제)를 거닐어 보세요."
    ),
    transport: t4(
      "High-speed train to Guilin + Li River cruise (4 h)",
      "高铁至桂林 + 漓江游船（4 小时）",
      "高速鉄道で桂林へ＋漓江クルーズ（4時間）",
      "고속철로 구이린 이동 + 리강 유람선 (4시간)"
    ),
    tip: t4(
      "Book 4-star cruise tickets in advance; luggage can be transferred to your Yangshuo hotel.",
      "提前预订四星游船，行李可托运直达阳朔酒店。",
      "快適な4つ星クルーズ船は事前予約が安心。大きなスーツケースは陽朔のホテルへ配送手配も可能です。",
      "쾌적한 4성급 유람선은 사전 예약을 추천하며, 큰 캐리어는 양숴 호텔로 바로 배송을 맡길 수 있습니다."
    ),
  },
  glCycle: {
    city: t4("Yangshuo", "阳朔", "陽朔", "양숴"),
    cityId: "guilin",
    title: t4("Yulong River Cycling & Bamboo Rafting", "遇龙河骑行与竹筏漂流", "遇龍河サイクリング＆竹いかだ下り", "위룽강 자전거 라이딩 & 대나무 뗏목"),
    activities: t4(
      "Rent an e-bike or bicycle along the Yulong River rice paddies, take a calm bamboo raft ride, and hike Xianggong Hill for sunset.",
      "沿遇龙河稻田骑行电动车或单车，体验人工竹筏漂流，傍晚登相公山看日落。",
      "遇龍河沿いの田園風景を電動バイクや自転車で爽快にサイクリング。穏やかな手漕ぎ竹いかだ下りの後は相公山から夕景を堪能。",
      "위룽강 논밭 사이를 전기자전거나 자전거로 달리고, 잔잔한 대나무 뗏목 체험 후 상공산에 올라 황홀한 일몰을 감상하세요."
    ),
    transport: t4("E-bike / bicycle rental + Didi", "租电动车/单车 + 滴滴", "電動バイク・レンタサイクル＋DiDi", "전기자전거·자전거 대여 + 디디"),
    tip: t4(
      "Bring motion-sickness tablets if taking winding mountain transfers.",
      "走盘山公路建议提前备晕车药。",
      "山道を通る送迎車を使う場合は、酔い止め薬を用意しておくと安心です。",
      "구불구불한 산길 이동 시 멀미약을 미리 챙겨두면 좋습니다."
    ),
  },
  ynDali: {
    city: t4("Dali (Yunnan)", "大理（云南）", "大理（雲南省）", "다리 (윈난성)"),
    cityId: "yunnan",
    title: t4("Fly/Train to Kunming → Dali Erhai Lake", "飞/高铁至昆明转大理洱海", "昆明経由で大理へ・洱海サイクリング", "쿤밍 경유 다리 이동 · 얼하이 호수"),
    activities: t4(
      "2-hour bullet train from Kunming to Dali. Cycle along Erhai Lake ecological corridor and explore Dali Ancient Town.",
      "从昆明乘 2 小时高铁至大理，沿洱海生态廊道骑行并逛大理古城。",
      "昆明から高速鉄道2時間で大理へ。透明度の高い洱海（じかい）湖畔のサイクリングロードを走り、白族の街並みが残る大理古城を散策。",
      "쿤밍에서 고속철 2시간이면 다리에 도착합니다. 얼하이 호수 생태 산책로를 따라 자전거를 타고 다리 고성을 둘러보세요."
    ),
    transport: t4("High-speed train (Kunming → Dali, 2 h)", "高铁（昆明 → 大理，2 小时）", "高速鉄道（昆明 → 大理・2時間）", "고속철 (쿤밍 → 다리, 2시간)"),
    tip: t4(
      "Dali is ~2,000 m altitude — drink water, wear sunscreen and pack a warm jacket for evenings.",
      "大理海拔约 2,000 米，注意防晒补水，夜间备保暖外套。",
      "大理は標高約2,000m。こまめな水分補給と紫外線対策、朝晩の冷え込みに備えた上着を用意しましょう。",
      "다리는 해발 약 2,000m 고지대입니다. 수분 섭취와 자외선 차단에 신경 쓰고, 저녁용 겉옷을 챙기세요."
    ),
  },
  ynLijiang: {
    city: t4("Lijiang (Yunnan)", "丽江（云南）", "麗江（雲南省）", "리장 (윈난성)"),
    cityId: "yunnan",
    title: t4("Lijiang Old Town & Jade Dragon Snow Mountain", "丽江古城与玉龙雪山", "麗江古城＆玉龍雪山・藍月谷", "리장 고성 & 옥룡설산 · 남월곡"),
    activities: t4(
      "2-hour train from Dali to Lijiang. Visit Jade Dragon Snow Mountain / Blue Moon Valley, then wander Shuhe & Lijiang Old Towns.",
      "从大理乘 2 小时火车至丽江，游览玉龙雪山与蓝月谷，傍晚逛束河与丽江古城。",
      "大理から列車で2時間、麗江へ。雪を頂く玉龍雪山とターコイズブルーの藍月谷を巡り、夕方は束河古鎮と世界遺産・麗江古城を散策。",
      "다리에서 기차로 2시간 이동해 리장에 도착합니다. 옥룡설산과 에메랄드빛 남월곡을 본 뒤, 수허 고진과 리장 고성의 밤거리를 거닐어 보세요."
    ),
    transport: t4(
      "Train (Dali → Lijiang, 2 h) + park shuttle",
      "火车（大理 → 丽江，2 小时）+ 景区大巴",
      "列車（大理 → 麗江・2時間）＋園内シャトルバス",
      "기차 (다리 → 리장, 2시간) + 관광지 셔틀버스"
    ),
    tip: t4(
      "240h transit covers Kunming, Dali & Lijiang — do NOT enter Shangri-La (Diqing) on 240h transit.",
      "240 小时过境覆盖昆明/大理/丽江，但严禁前往香格里拉（迪庆州）。",
      "240時間トランジット免除の対象は昆明・大理・麗江まで。シャングリラ（迪慶州）は対象外なのでご注意ください。",
      "240시간 경유 무비자는 쿤밍·다리·리장까지만 허용됩니다. 샹그릴라(디칭주)는 진입 금지 구역이니 유의하세요."
    ),
  },
  depart: {
    city: t4("Departure Hub", "离境城市", "出発都市", "출국 도시"),
    title: t4("Souvenirs, Tax Refund & Departure", "伴手礼采购、退税核销与返程", "お土産購入・免税手続き＆帰国", "기념품 쇼핑 · 택스리펀 & 귀국"),
    activities: t4(
      "Last-minute tea or souvenir shopping. Arrive at the international airport 3 hours early to clear Customs tax-refund verification before checking luggage.",
      "最后采购茶叶或伴手礼。提前 3 小时抵达国际机场，托运行李前先去海关退税柜台完成核销。",
      "中国茶やお土産の買い足しを済ませたら、出発3時間前に国際空港へ。スーツケースを預ける前に税関で免税品の確認を受けましょう。",
      "중국 차나 기념품을 마무리 쇼핑한 뒤, 출발 3시간 전까지 국제공항에 도착하세요. 위탁수하물을 부치기 전에 세관 택스리펀 확인을 받아야 합니다."
    ),
    transport: t4(
      "Airport Express or pre-booked airport pickup",
      "机场快线或提前预订送机",
      "空港エクスプレスまたは事前予約の送迎車",
      "공항철도 또는 사전 예약 공항 샌딩 차량"
    ),
    tip: t4(
      "Keep tax-refund items unused in carry-on/accessible luggage for Customs inspection.",
      "离境退税商品须保持未拆封使用，以便海关查验。",
      "免税手続き対象品は未使用・未開封のまま、税関で見せやすい場所に入れておきましょう。",
      "택스리펀 대상 물품은 미개봉·미사용 상태로 세관 검사가 편한 가방에 보관하세요."
    ),
  },
  shTrendy: {
    city: t4("Shanghai", "上海", "上海", "상하이"),
    cityId: "shanghai",
    title: t4("Xintiandi, Wukang Road & Cafe Hopping", "新天地、武康路与潮店咖啡打卡", "新天地・武康路おしゃれカフェ巡り＆ショッピング", "신천지 · 우캉루 핫플 카페 & 쇼핑"),
    activities: t4(
      "Morning coffee and photo walk along Wukang Road and Anfu Road in the Former French Concession, lunch near Xintiandi (Korean Provisional Government site nearby), then Tianzifang souvenir shopping before heading to the airport.",
      "上午漫步武康路与安福路洋房街区喝咖啡拍照，中午在新天地用餐（附近可顺访大韩民国临时政府旧址），下午逛田子坊买伴手礼后返程。",
      "午前は旧フランス租界の武康路・安福路でおしゃれカフェ巡り＆街歩き。新天地でランチを楽しんだ後、田子坊でお土産を買って空港へ。",
      "오전에는 우캉루와 안푸루 유럽풍 거리에서 감성 카페 투어를 즐기고, 신천지(대한민국 임시정부 청사 인근)에서 점심 식사 후 티엔즈팡 쇼핑을 마치고 공항으로 이동합니다."
    ),
    transport: t4("Metro Line 10 / 11 + walking", "地铁 10 / 11 号线 + 步行", "地下鉄10・11号線＋徒歩", "지하철 10·11호선 + 도보"),
    tip: t4(
      "If flying out of Pudong (PVG), leave central Shanghai at least 3.5 hours before departure (Maglev from Longyang Rd takes just 8 min!).",
      "若从浦东机场（PVG）返程，至少提前 3.5 小时从市区出发（龙阳路乘磁悬浮仅需 8 分钟）。",
      "浦東空港（PVG）発の場合、出発3.5時間前には市内を出ましょう（龍陽路駅からリニアなら8分）。",
      "푸둥공항(PVG) 귀국편은 출발 최소 3시간 30분 전에 시내에서 출발하세요(룽양루역 자기부상열차 8분 소요)."
    ),
  },
  qdArrive: {
    city: t4("Qingdao", "青岛", "青島（チンタオ）", "칭다오"),
    title: t4("Arrive in Qingdao, Zhanqiao Pier & May Fourth Square", "抵达青岛、栈桥海滨与五四广场夜景", "青島到着・桟橋＆五四広場ライトアップ", "칭다오 도착 · 잔교 · 5·4 광장 야경"),
    activities: t4(
      "Fly direct (only 1.5h from Seoul Incheon!) into Qingdao Jiaodong Airport (TAO). Drop bags near May Fourth Square, stroll Zhanqiao Pier and St. Michael's Cathedral in the historic German quarter, and catch the waterfront light show.",
      "直飞抵达青岛胶东机场（TAO），入住五四广场或市南区。下午逛栈桥、天主教堂与中山路老城区，晚上在五四广场看海滨灯光秀吃海鲜。",
      "青島膠東空港（TAO）到着後、五四広場エリアにチェックイン。桟橋や旧ドイツ租界のカトリック教会を散策し、夜は海辺のライトアップと海鮮グルメを堪能。",
      "인천에서 단 1시간 30분 직항으로 칭다오 자오둥공항(TAO) 도착! 5·4 광장 인근에 체크인 후 잔교, 천주교당 독일풍 구시가지를 산책하고 해변 라이트쇼를 감상합니다."
    ),
    transport: t4("Qingdao Metro Line 8 from TAO Airport (~55 min) or DiDi (~¥100)", "青岛地铁 8 号线直达市区（约 55 分钟）或滴滴（约 ¥100）", "地下鉄8号線で市内へ（約55分）またはDiDi（約100元）", "칭다오 지하철 8호선(약 55분) 또는 디디 택시(약 ¥100 / ₩19,000)"),
    tip: t4(
      "Download AMap (Gaode) before landing — Qingdao's seaside streets are hilly and DiDi taxis are cheap (¥15–25 per ride).",
      "青岛老城多坡道，市内短途用滴滴打车仅 ¥15–25，非常划算。",
      "青島旧市街は坂道が多いため、市内移動は安価なDiDi（15〜25元）の活用が便利です。",
      "칭다오 구시가지는 언덕이 많아 디디 택시(회당 ¥15~25 / 약 ₩3,000~4,800)를 적극 활용하면 체력을 크게 아낄 수 있습니다."
    ),
  },
  qdBeer: {
    city: t4("Qingdao", "青岛", "青島（チンタオ）", "칭다오"),
    title: t4("Tsingtao Beer Museum, Badaguan & Taidong Night Market", "青岛啤酒博物馆、八大关与台东夜市撸串", "青島ビール博物館・八大関＆台東夜市グルメ", "칭다오 맥주박물관 · 팔대관 · 타이둥 야시장"),
    activities: t4(
      "Tour the original 1903 Tsingtao Beer Museum and drink fresh unfiltered raw beer straight off the line. Stroll leafy Badaguan villas in the afternoon, then feast on spicy clams, grilled lamb skewers and bagged draft beer at Taidong Night Market.",
      "上午参观 1903 青岛啤酒博物馆，畅饮刚下线的原浆生啤；下午逛八大关欧式洋房与第二海水浴场；晚上去台东夜市吃辣炒蛤蜊、羊肉串配塑料袋扎啤。",
      "1903年創業の青島ビール博物館で工場直送の無濾過生ビールを試飲！午後は緑豊かな八大関を散歩し、夜は台東夜市でピリ辛アサリ炒めと羊串を満喫。",
      "1903년 칭다오 맥주박물관에서 갓 뽑은 원장(무여과) 생맥주를 맛보세요! 오후엔 유럽풍 팔대관을 산책하고, 저녁엔 타이둥 야시장과 피차이위안에서 바지락볶음·양꼬치에 비닐봉지 생맥주를 즐깁니다."
    ),
    transport: t4("Metro Line 2 + DiDi", "地铁 2 号线 + 滴滴", "地下鉄2号線＋DiDi", "지하철 2호선 + 디디 택시"),
    tip: t4(
      "Book the Beer Museum A+B ticket online 1–2 days early on weekends; order Tsingtao Unfiltered (原浆) and IPA at the tasting bar.",
      "周末建议提前 1–2 天预约啤酒博物馆，现场必点刚打出的「原浆」和黑啤。",
      "週末はビール博物館の事前予約が安心。試飲バーでは「原漿（生ビール）」をぜひ味わってください。",
      "주말에는 맥주박물관 입장권을 1~2일 전 미리 예매하세요. 현장 시음 바에서 '위안장(原浆)' 원장 생맥주는 필수입니다!"
    ),
  },
  qdLaoshan: {
    city: t4("Qingdao", "青岛", "青島（チンタオ）", "칭다오"),
    title: t4("Signal Hill Panorama, MixC Shopping & Coastal Coffee", "信号山俯瞰红瓦绿树、万象城与海边咖啡", "信号山展望台・万象城ショッピング＆海辺カフェ", "신호산 전망대 · 완샹청 쇼핑 & 해변 카페"),
    activities: t4(
      "Climb Signal Hill Park (Xiaoyushan / Xinhaoshan) for Qingdao's iconic red-roof-and-blue-sea view, visit MixC Mall for Haidilao or Holiland souvenirs, and relax at a seaside cafe along Xiaomaidao Island before heading to the airport.",
      "登信号山或小鱼山俯瞰“红瓦绿树、碧海蓝天”全景，中午去万象城吃海底捞并采买好利来/啤酒伴手礼，下午在小麦岛看海喝咖啡后返程。",
      "信号山展望台から赤い屋根と青い海の絶景を一望。万象城で海底撈やホーリーランドのお土産を購入し、小麦島の海辺カフェでくつろいでから空港へ。",
      "신호산 공원 회전 전망대에서 '붉은 지붕과 푸른 바다' 절경을 감상하고, 완샹청(MixC)에서 하이디라오 식사와 호리랜드·칭다오 맥주 기념품을 쇼핑한 뒤 샤오마이섬 산책 후 공항으로 이동합니다."
    ),
    transport: t4("DiDi + Metro Line 8 to TAO Airport", "滴滴 + 地铁 8 号线返程胶东机场", "DiDi＋地下鉄8号線で空港へ", "디디 + 지하철 8호선 자오둥공항 이동"),
    tip: t4(
      "Pack canned/bottled Tsingtao specialty beers in checked luggage (liquids >100 ml cannot go in carry-on).",
      "特色瓶装/罐装青岛啤酒务必办理托运，切勿随身登机。",
      "お土産の缶・瓶ビールは必ず預け入れ荷物に入れてください。",
      "선물용 캔·병맥주와 맥주 젤리(액체류)는 반드시 위탁 수하물로 부치세요."
    ),
  },
  zjjFenghuang: {
    city: t4("Zhangjiajie", "张家界", "張家界", "장가계"),
    cityId: "zhangjiajie",
    title: t4("Tianmen Mountain Glass Walkway & 999 Steps", "天门山玻璃栈道、天门洞与 999 级天梯", "天門山ガラスの桟道・天門洞＆999段の階段", "천문산 유리잔도 · 천문동 999계단 & 귀국"),
    activities: t4(
      "Ride the world's longest mountain cableway right from downtown Zhangjiajie up Tianmen Mountain, walk the cliffside glass skywalk, descend through Heaven's Gate (999 steps or cliff escalators), then head to DYG Airport or high-speed train to Fenghuang.",
      "从张家界市区乘坐亚洲最长高山索道直上天门山，体验悬崖玻璃栈道、穿山扶梯与天门洞 999 级台阶，下午前往荷花机场（DYG）返程或乘高铁去凤凰古城看夜景。",
      "市内から世界最長クラスのロープウェイで天門山山頂へ。スリル満点のガラス桟道と天門洞（穿山エスカレーター利用可）を巡り、荷花空港（DYG）または高速鉄道で鳳凰古城へ。",
      "장가계 시내에서 세계 최장급 케이블카를 타고 천문산 정상에 올라 절벽 유리잔도와 천문동(에스컬레이터 이용 가능)을 관람합니다. 부모님 동반 효도여행에도 걷기 부담이 적습니다."
    ),
    transport: t4("Tianmen Cableway (downtown) + 15 min taxi to DYG Airport", "市区天门山索道 + 打车 15 分钟直达荷花机场（DYG）", "天門山ロープウェイ＋空港までタクシー15分", "시내 천문산 케이블카 + 장가계 허화공항(DYG) 택시 15분"),
    tip: t4(
      "Book Tianmen Mountain Route A (cableway up, bus down) 3–7 days ahead; use the indoor cliff escalator instead of climbing 999 stairs if traveling with parents.",
      "天门山强烈建议提前 3–7 天抢 A 线（索道上、环保车下）；带父母出行可坐穿山扶梯免爬 999 级台阶。",
      "天門山は3〜7日前にAコース（ロープウェイ上り）を予約推奨。ご年配の方連れなら穿山エスカレーターを使えば999段を歩かずに済みます。",
      "천문산은 3~7일 전 A코스(케이블카 상행) 예약이 정석입니다. 부모님 동반 시 999계단 대신 산속 에스컬레이터를 이용하면 무릎 부담이 없습니다."
    ),
  },
};

function makeDays(list: Omit<ItineraryDay, "day">[]): ItineraryDay[] {
  return list.map((item, idx) => ({ ...item, day: idx + 1 }));
}

export const ITINERARIES: ItineraryPlan[] = [
  /* ============================== SHORT 3-DAY & 4-DAY WEEKEND PLANS ============================== */
  {
    duration: 3,
    style: "classics",
    title: t4("3-Day Shanghai Weekend Classics (2N3D)", "3 天上海周末精华游（2 晚 3 天）", "上海 2泊3日 週末王道ハイライト", "상하이 2박 3일 주말 핵심 정복"),
    route: t4("Shanghai (3d): The Bund · Yu Garden · Wukang Rd · Xintiandi", "上海（3 天）：外滩 · 豫园 · 武康路 · 新天地", "上海（3日）：外灘・豫園・武康路・新天地", "상하이 (2박 3일): 와이탄 · 예원 · 신천지 · 우캉루"),
    summary: t4(
      "Built for a Friday-evening to Sunday-night weekend getaway: The Bund skyline, Yu Garden, Former French Concession cafes and Xintiandi with zero wasted transit.",
      "专为周五晚出发、周日晚返程的 2 晚 3 天短途打造：外滩夜景、豫园、武康路咖啡与新天地高效串联。",
      "東京・大阪から直行便で約3時間！金曜夜発・日曜夜帰国の2泊3日に最適。外灘の夜景、豫園、旧フランス租界カフェ、新天地を無駄なく巡ります。",
      "금요일 퇴근 후 출발해 일요일 밤 돌아오는 한국인 최애 2박 3일 상하이 주말 코스! 와이탄 야경, 예원, 임시정부 청사, 우캉루 감성 카페까지 알차게 담았습니다."
    ),
    budget: t4(
      "¥1,800–3,000 (excl. international flights)",
      "¥1,800–3,000（不含国际机票）",
      "1,800〜3,000元（国際線航空券別）",
      "¥1,800–3,000 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Fits 30-day visa-free entry (50 countries incl. Korea/Japan/EU) or 240-hour transit (A → PVG/SHA → C).",
      "适用 50 国 30 天免签或 240 小时过境免签。",
      "日本人30日間ビザ免除でそのまま入国可能（往復直行便OK）。",
      "30일 무비자 입국 적용 (대한민국 여권 · 인천↔상하이 왕복 직항 OK)."
    ),
    days: makeDays([D.shArrive, D.shClassic, D.shTrendy]),
  },
  {
    duration: 4,
    style: "classics",
    title: t4("4-Day Shanghai & Suzhou Water Town (3N4D)", "4 天上海与苏州水乡精华游（3 晚 4 天）", "上海＆蘇州水郷 3泊4日 クラシック旅", "상하이 & 쑤저우 수향마을 3박 4일 클래식"),
    route: t4("Shanghai (3d) → Suzhou / Zhujiajiao Water Town (1d)", "上海（3 天）→ 苏州/朱家角古镇（1 天）", "上海（3日）→ 蘇州・朱家角水郷（1日）", "상하이 (3일) → 쑤저우·주가각 (주자자오) 수향마을 (1일)"),
    summary: t4(
      "The sweet spot for a 3-night/4-day short break: pair Shanghai's skyline and French Concession with a 25-minute bullet train escape to Suzhou's classical gardens.",
      "3 晚 4 天黄金节奏：上海外滩摩天楼 + 法租界街拍 + 高铁 25 分钟打卡苏州园林与江南水乡。",
      "東京・大阪発の3連休＋有給1日に最適な3泊4日。上海の摩天楼とカフェ街に加え、高速鉄道25分で蘇州の古典庭園・水郷も楽しめます。",
      "연차 하루만 쓰면 딱 좋은 3박 4일 상하이 완벽 일정! 와이탄·예원·신천지에 더해 고속철 25분 거리의 주가각 (주자자오)·쑤저우 수향마을까지 여유롭게 다녀옵니다."
    ),
    budget: t4(
      "¥2,500–4,200 (excl. international flights)",
      "¥2,500–4,200（不含国际机票）",
      "2,500〜4,200元（国際線航空券別）",
      "¥2,500–4,200 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Fits 30-day visa-free entry (50 countries) or 240-hour transit (Shanghai + Jiangsu allowed).",
      "适用 30 天免签或 240 小时过境免签（上海+江苏联通）。",
      "日本人30日間ビザ免除でそのまま入国可能。",
      "30일 무비자 입국 적용 (대한민국 여권 · 별도 비자 불필요)."
    ),
    days: makeDays([D.shArrive, D.shClassic, D.shWaterTown, D.shTrendy]),
  },
  {
    duration: 3,
    style: "food",
    title: t4("3-Day Qingdao Beer & Seafood Weekend (2N3D)", "3 天青岛原浆啤酒与海鲜周末游（2 晚 3 天）", "青島 2泊3日 ビール＆海鮮グルメ週末旅", "칭다오 2박 3일 맥주·양꼬치 주말 미식 특급"),
    route: t4("Qingdao (3d): Zhanqiao Pier · Beer Museum · Taidong Night Market", "青岛（3 天）：栈桥 · 啤酒博物馆 · 台东夜市", "青島（3日）：桟橋・ビール博物館・台東夜市", "칭다오 (2박 3일): 잔교 · 맥주박물관 · 타이둥 야시장"),
    summary: t4(
      "Just 1.5 hours direct from Seoul: drink unfiltered Tsingtao raw beer at the 1903 brewery, eat spicy clams and lamb skewers at Taidong Night Market, and enjoy coastal views.",
      "距离韩国仅 1.5 小时直飞：在 1903 啤酒博物馆喝刚下线原浆生啤，去台东夜市吃辣炒蛤蜊和羊肉串，轻松海滨度假。",
      "日本・韓国から至近の海辺の街で、工場直送の無濾過青島ビールと海鮮・羊串を食べ尽くす2泊3日。",
      "인천에서 비행 1시간 30분! 1903 칭다오 맥주박물관 원장 생맥주, 타이둥 야시장 양꼬치·바지락볶음, 독일풍 해변 산책까지 가성비 끝판왕 주말 미식 여행입니다."
    ),
    budget: t4(
      "¥1,500–2,500 (excl. international flights)",
      "¥1,500–2,500（不含国际机票）",
      "1,500〜2,500元（国際線航空券別）",
      "¥1,500–2,500 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Fits 30-day visa-free entry (50 countries) or 240-hour transit via Qingdao TAO Airport.",
      "适用 30 天免签或青岛胶东机场 240 小时过境免签。",
      "日本人30日間ビザ免除でそのまま入国可能。",
      "30일 무비자 입국 적용 (대한민국 여권 · 인천/부산↔칭다오 직항)."
    ),
    days: makeDays([D.qdArrive, D.qdBeer, D.qdLaoshan]),
  },
  {
    duration: 4,
    style: "food",
    title: t4("4-Day Qingdao Beer, Coast & Nightlife (3N4D)", "4 天青岛啤酒、海岸与美食深度游（3 晚 4 天）", "青島 3泊4日 ビール・海岸＆グルメ満喫", "칭다오 3박 4일 맥주·해변·야시장 완전정복"),
    route: t4("Qingdao (4d): Old Town · Beer Museum · Badaguan · MixC & Coast", "青岛（4 天）：老城栈桥 · 啤酒博物馆 · 八大关 · 海滨万象城", "青島（4日）：旧市街・ビール博物館・八大関・万象城", "칭다오 (3박 4일): 구시가지 · 맥주박물관 · 팔대관 · 완샹청"),
    summary: t4(
      "An unhurried 3-night/4-day foodie escape in Qingdao with time for fresh seafood markets, craft Tsingtao raw beer, Badaguan villas, Signal Hill and coastal cafes.",
      "3 晚 4 天慢节奏吃喝玩乐青岛：原浆啤酒博物馆、海鲜市场现加工、八大关漫步、信号山海景与万象城购物。",
      "青島ビール博物館、海鮮市場、八大関の洋館街、信号山展望台まで余裕を持って楽しむ3泊4日グルメ旅。",
      "서두르지 않고 즐기는 칭다오 3박 4일 미식·힐링 코스! 원장 생맥주, 바지락볶음, 팔대관 산책, 신호산 전망대와 완샹청 하이디라오 쇼핑까지 완벽하게 챙겼습니다."
    ),
    budget: t4(
      "¥2,000–3,300 (excl. international flights)",
      "¥2,000–3,300（不含国际机票）",
      "2,000〜3,300元（国際線航空券別）",
      "¥2,000–3,300 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Fits 30-day visa-free entry (50 countries) or 240-hour transit via Qingdao TAO Airport.",
      "适用 30 天免签或青岛胶东机场 240 小时过境免签。",
      "日本人30日間ビザ免除でそのまま入国可能。",
      "30일 무비자 입국 적용 (대한민국 여권 · 별도 비자 불필요)."
    ),
    days: makeDays([D.qdArrive, D.qdBeer, D.qdLaoshan, D.depart]),
  },
  {
    duration: 3,
    style: "nature",
    title: t4("3-Day Zhangjiajie Avatar Peaks & Tianmen (2N3D)", "3 天张家界阿凡达奇峰与天门山快线（2 晚 3 天）", "張家界 2泊3日 アバター奇岩＆天門山ハイライト", "장가계 2박 3일 천문산·아바타 절경 핵심 코스"),
    route: t4("Zhangjiajie (3d): Wulingyuan Avatar Peaks · Bailong Elevator · Tianmen Mountain", "张家界（3 天）：武陵源阿凡达峰林 · 百龙天梯 · 天门山", "張家界（3日）：武陵源アバター奇岩・百龍エレベーター・天門山", "장가계 (2박 3일): 무릉원 아바타 봉우리 · 백룡엘리베이터 · 천문산"),
    summary: t4(
      "Direct flights into Zhangjiajie (DYG) make a punchy 2-night/3-day mountain getaway possible: Avatar Hallelujah Mountain, Bailong cliff elevator and Tianmen glass skywalk.",
      "直飞张家界荷花机场（DYG），2 晚 3 天高效打卡武陵源阿凡达奇峰、百龙天梯与天门山玻璃栈道。",
      "荷花空港（DYG）利用で2泊3日で巡る張家界ハイライト。アバター奇岩群と天門山ガラス桟道を凝縮。",
      "인천·부산·청주 직항으로 떠나는 2박 3일 장가계 핵심 코스! 무릉원 아바타 절벽, 백룡엘리베이터, 천문산 유리잔도를 케이블카와 에스컬레이터로 편안하게 관람합니다."
    ),
    budget: t4(
      "¥2,000–3,400 (excl. international flights)",
      "¥2,000–3,400（不含国际机票）",
      "2,000〜3,400元（国際線航空券別）",
      "¥2,000–3,400 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Fits 30-day visa-free entry (50 countries) or 240-hour transit via Zhangjiajie DYG Airport.",
      "适用 30 天免签或张家界荷花机场 240 小时过境免签。",
      "日本人30日間ビザ免除でそのまま入国可能。",
      "30일 무비자 입국 적용 (대한민국 여권 · 장가계 허화공항 DYG 직항)."
    ),
    days: makeDays([D.zjjArrive, D.zjjPark, D.zjjFenghuang]),
  },
  {
    duration: 4,
    style: "nature",
    title: t4("4-Day Zhangjiajie Grand Nature & Filial Tour (3N4D)", "4 天张家界孝亲山水全览（3 晚 4 天）", "張家界 3泊4日 絶景＆親孝行ゆったり旅", "장가계 3박 4일 효도여행 · 천문산·무릉원 완전정복"),
    route: t4("Zhangjiajie (4d): Wulingyuan (2d) · Tianmen Mountain (1d) · Return (1d)", "张家界（4 天）：武陵源（2 天）· 天门山（1 天）· 悠闲返程（1 天）", "張家界（4日）：武陵源（2日）・天門山（1日）・帰国（1日）", "장가계 (3박 4일): 무릉원(2일) · 천문산(1일) · 여유로운 귀국(1일)"),
    summary: t4(
      "The #1 comfortable pace for parents and families: two unhurried days in Wulingyuan plus Tianmen Mountain via cableway and indoor escalators, minimizing stair climbing.",
      "最适合带父母的 3 晚 4 天舒适节奏：武陵源两日慢游 + 天门山全程索道扶梯，告别暴走疲惫。",
      "ご両親との親孝行旅行に最適な3泊4日ゆったりプラン。ロープウェイとエスカレーターを駆使し、歩行負担を最小限に。",
      "부모님 모시고 가기 가장 좋은 3박 4일 장가계 효도여행 정석 코스! 케이블카와 산속 에스컬레이터를 활용해 무릎 부담을 줄이고 아바타 절경과 천문산을 여유롭게 즐깁니다."
    ),
    budget: t4(
      "¥2,600–4,200 (excl. international flights)",
      "¥2,600–4,200（不含国际机票）",
      "2,600〜4,200元（国際線航空券別）",
      "¥2,600–4,200 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Fits 30-day visa-free entry (50 countries) or 240-hour transit via Zhangjiajie DYG Airport.",
      "适用 30 天免签或张家界荷花机场 240 小时过境免签。",
      "日本人30日間ビザ免除でそのまま入国可能。",
      "30일 무비자 입국 적용 (대한민국 여권 · 별도 비자 불필요)."
    ),
    days: makeDays([D.zjjArrive, D.zjjPark, D.zjjFenghuang, D.depart]),
  },
  {
    duration: 3,
    style: "modern",
    title: t4("3-Day Shanghai Skyline & Cyberpunk Cafes (2N3D)", "3 天上海摩天夜景与潮流打卡（2 晚 3 天）", "上海 2泊3日 摩天楼＆最新トレンド旅", "상하이 2박 3일 스카이라인 · 감성 핫플 주말"),
    route: t4("Shanghai (3d): Lujiazui · The Bund · Anfu Rd · Xintiandi", "上海（3 天）：陆家嘴 · 外滩 · 安福路 · 新天地", "上海（3日）：陸家嘴・外灘・安福路・新天地", "상하이 (2박 3일): 루자쭈이 · 와이탄 · 안푸루 · 신천지"),
    summary: t4(
      "A sleek urban weekend focused on Shanghai's futuristic Lujiazui skyline, Maglev 300 km/h airport express, trendy Anfu Road concept stores and rooftop night views.",
      "聚焦上海摩天都市美学：磁悬浮进城、陆家嘴三件套夜景、安福路买手店与外滩天际线。",
      "リニアモーターカー、陸家嘴の超高層夜景、安福路の最新ショップ＆カフェを巡る都会派2泊3日。",
      "자기부상열차, 루자쭈이 초고층 전망대, 안푸루·우캉루 핫플 편집숍과 와이탄 루프탑 야경까지 세련된 상하이 도시 주말 코스입니다."
    ),
    budget: t4(
      "¥2,000–3,400 (excl. international flights)",
      "¥2,000–3,400（不含国际机票）",
      "2,000〜3,400元（国際線航空券別）",
      "¥2,000–3,400 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Fits 30-day visa-free entry (50 countries) or 240-hour transit via Shanghai PVG/SHA.",
      "适用 30 天免签或上海口岸 240 小时过境免签。",
      "日本人30日間ビザ免除でそのまま入国可能。",
      "30일 무비자 입국 적용 (대한민국 여권 · 인천/김포↔상하이 직항)."
    ),
    days: makeDays([D.shArrive, D.shTrendy, D.shClassic]),
  },
  {
    duration: 4,
    style: "modern",
    title: t4("4-Day Shanghai & Chongqing 8D Blitz (3N4D)", "4 天上海与重庆 8D 赛博快闪（3 晚 4 天）", "上海＆重慶 3泊4日 サイバー都市特攻旅", "상하이 & 충칭 3박 4일 사이버 미래도시 특급"),
    route: t4("Shanghai (2d) → Chongqing (2d)", "上海（2 天）→ 重庆（2 天）", "上海（2日）→ 重慶（2日）", "상하이 (2일) → 충칭 (2일)"),
    summary: t4(
      "High-energy 3-night/4-day contrast: Pudong's futuristic towers followed by a short flight to Chongqing's 8D mountain monorail and neon Hongyadong skyline.",
      "高能量 3 晚 4 天双城赛博线：上海陆家嘴摩天群 + 飞赴重庆打卡李子坝穿楼轻轨与洪崖洞魔幻夜景。",
      "上海・浦東の摩天楼と重慶のビル貫通モノレール＆洪崖洞のネオン夜景を3泊4日で制覇する弾丸ルート。",
      "상하이 푸둥 스카이라인과 충칭 8D 건물 관통 모노레일·홍야동 야경을 3박 4일 만에 정복하는 강렬한 미래도시 특급 코스입니다."
    ),
    budget: t4(
      "¥2,800–4,500 (excl. international flights)",
      "¥2,800–4,500（不含国际机票）",
      "2,800〜4,500元（国際線航空券別）",
      "¥2,800–4,500 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Fits 30-day visa-free entry (50 countries) or 240-hour transit (enter Shanghai, exit Chongqing).",
      "适用 30 天免签或 240 小时过境免签（上海入境、重庆出境）。",
      "日本人30日間ビザ免除または240時間トランジット免除に対応。",
      "30일 무비자 입국 적용 (대한민국 여권 · 국내선 탑승 시 CCC 보조배터리 필수)."
    ),
    days: makeDays([D.shArrive, D.shClassic, D.cqArrive, D.cqExplore]),
  },

  /* ============================== CLASSICS ============================== */
  {
    duration: 5,
    style: "classics",
    title: t4("5-Day Beijing & Shanghai Express", "5 天京沪双城精华线", "北京＆上海 5日間ハイライト", "베이징 & 상하이 5일 핵심 코스"),
    route: t4("Beijing (3d) → Shanghai (2d)", "北京（3 天）→ 上海（2 天）", "北京（3日）→ 上海（2日）", "베이징 (3일) → 상하이 (2일)"),
    summary: t4(
      "The fastest way to see imperial China and modern China on one trip, linked by a 4.5-hour bullet train.",
      "用最短时间一次看遍古都与魔都，中间由 4.5 小时京沪高铁无缝衔接。",
      "歴史の都・北京と近未来都市・上海を、4.5時間の高速鉄道で一気に体感できる最短ベストコース。",
      "고도 베이징과 현대 도시 상하이를 4시간 30분 고속철로 연결해 단기간에 중국의 과거와 현재를 모두 만나는 코스입니다."
    ),
    budget: t4(
      "¥3,200–5,200 (excl. international flights)",
      "¥3,200–5,200（不含国际机票）",
      "3,200〜5,200元（国際線航空券別）",
      "¥3,200–5,200 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Fits easily inside 240-hour visa-free transit (enter PEK/PKX, exit PVG/SHA to a 3rd country/region).",
      "完美适配 240 小时过境免签（从北京入境、上海出境飞往第三国/地区）。",
      "240時間トランジットビザ免除に余裕で収まります（北京入国→上海から第三国・地域へ出国）。",
      "240시간 경유 무비자에 여유롭게 맞습니다 (베이징 입국 → 상하이에서 제3국/지역 출국)."
    ),
    days: makeDays([D.bjArrive, D.bjImperial, D.bjWall, D.shArrive, D.shClassic]),
  },
  {
    duration: 8,
    style: "classics",
    title: t4(
      "8-Day Golden Triangle (Beijing · Xi'an · Shanghai)",
      "8 天中国黄金三角（北京 · 西安 · 上海）",
      "8日間 王道ゴールデントライアングル（北京・西安・上海）",
      "8일 중국 골든 트라이앵글 (베이징 · 시안 · 상하이)"
    ),
    route: t4(
      "Beijing (3d) → Xi'an (2d) → Shanghai (3d)",
      "北京（3 天）→ 西安（2 天）→ 上海（3 天）",
      "北京（3日）→ 西安（2日）→ 上海（3日）",
      "베이징 (3일) → 시안 (2일) → 상하이 (3일)"
    ),
    summary: t4(
      "China's #1 first-timer route: Great Wall, Forbidden City, Terracotta Army, and the Bund — all by high-speed rail.",
      "首次赴华最经典的黄金三角路线：长城、故宫、兵马俑与上海外滩，全程高铁串联。",
      "初めての中国旅行で不動の人気No.1。万里の長城・故宮・兵馬俑・外灘を高速鉄道でスマートに巡ります。",
      "첫 중국 여행 부동의 1위 코스! 만리장성·자금성·병마용·상하이 와이탄을 고속철로 깔끔하게 연결합니다."
    ),
    budget: t4(
      "¥4,800–7,800 (excl. international flights)",
      "¥4,800–7,800（不含国际机票）",
      "4,800〜7,800元（国際線航空券別）",
      "¥4,800–7,800 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Ideal for 240-hour (10-day) visa-free transit! Beijing, Xi'an and Shanghai are all allowed.",
      "240 小时（10 天）过境免签的绝配！北京、西安、上海均在允许范围内。",
      "240時間（10日間）トランジット免除にぴったり！北京・西安・上海はいずれも対象エリアです。",
      "240시간(10일) 경유 무비자에 가장 이상적인 일정입니다! 베이징·시안·상하이 모두 허용 구역입니다."
    ),
    days: makeDays([D.bjArrive, D.bjImperial, D.bjWall, D.xaArrive, D.xaWarriors, D.shArrive, D.shClassic, D.depart]),
  },
  {
    duration: 12,
    style: "classics",
    title: t4(
      "12-Day Classic China + Pandas & Water Town",
      "12 天经典中国 + 熊猫与江南水乡",
      "12日間 王道中国＋パンダ＆江南水郷",
      "12일 클래식 중국 + 판다 & 강남 수향마을"
    ),
    route: t4(
      "Beijing (4d) → Xi'an (2d) → Chengdu (2d) → Shanghai & Suzhou (4d)",
      "北京（4 天）→ 西安（2 天）→ 成都（2 天）→ 上海与苏州（4 天）",
      "北京（4日）→ 西安（2日）→ 成都（2日）→ 上海・蘇州（4日）",
      "베이징 (4일) → 시안 (2일) → 청두 (2일) → 상하이·쑤저우 (4일)"
    ),
    summary: t4(
      "Adds Chengdu's Giant Pandas and a Suzhou garden day trip to the Golden Triangle for a balanced, unhurried pace.",
      "在黄金三角基础上加入成都大熊猫和苏州园林一日游，节奏从容不赶路。",
      "ゴールデントライアングルに成都のパンダと蘇州庭園を加えた、ゆとりある王道12日間プラン。",
      "골든 트라이앵글에 청두 판다와 쑤저우 정원 당일치기를 더해 여유롭고 균형 잡힌 12일 일정입니다."
    ),
    budget: t4(
      "¥7,200–11,500 (excl. international flights)",
      "¥7,200–11,500（不含国际机票）",
      "7,200〜11,500元（国際線航空券別）",
      "¥7,200–11,500 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Requires 30-day visa-free entry (50 countries) or a tourist L visa (exceeds 240 hours).",
      "超过 240 小时，需使用 30 天免签（50 国）或办理中国旅游签证。",
      "240時間を超えるため、30日間ビザ免除（日本・韓国など対象国）または観光ビザ（L）が必要です。",
      "240시간을 초과하므로 30일 무비자 입국(한국·일본 등 대상국) 또는 관광비자(L)가 필요합니다."
    ),
    days: makeDays([D.bjArrive, D.bjImperial, D.bjWall, D.bjSummer, D.xaArrive, D.xaWarriors, D.cdArrive, D.cdPanda, D.shArrive, D.shClassic, D.shWaterTown, D.depart]),
  },
  {
    duration: 14,
    style: "classics",
    title: t4("14-Day Grand China Classics", "14 天中国全景经典大环线", "14日間 中国グランドクラシック周遊", "14일 중국 그랜드 클래식 일주"),
    route: t4(
      "Beijing (4d) → Xi'an (2d) → Chengdu (2d) → Guilin/Yangshuo (2d) → Shanghai (4d)",
      "北京（4 天）→ 西安（2 天）→ 成都（2 天）→ 桂林阳朔（2 天）→ 上海（4 天）",
      "北京（4日）→ 西安（2日）→ 成都（2日）→ 桂林・陽朔（2日）→ 上海（4日）",
      "베이징 (4일) → 시안 (2일) → 청두 (2일) → 구이린·양숴 (2일) → 상하이 (4일)"
    ),
    summary: t4(
      "Imperial capitals, Terracotta Warriors, Giant Pandas, karst river scenery, and Shanghai's skyline in two unforgettable weeks.",
      "两周一次打卡皇城古迹、兵马俑、大熊猫、桂林山水与上海都市。",
      "古都・兵馬俑・パンダ・桂林の山水画のような絶景・上海の摩天楼まで、2週間で中国の魅力を完全制覇。",
      "황실 유적, 병마용, 자이언트 판다, 구이린 산수, 상하이 스카이라인까지 2주 만에 중국의 진수를 모두 경험합니다."
    ),
    budget: t4(
      "¥8,500–13,500 (excl. international flights)",
      "¥8,500–13,500（不含国际机票）",
      "8,500〜13,500元（国際線航空券別）",
      "¥8,500–13,500 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Requires 30-day visa-free entry or a tourist L visa.",
      "需使用 30 天免签或办理中国旅游签证。",
      "30日間ビザ免除または観光ビザ（L）が必要です。",
      "30일 무비자 입국 또는 관광비자(L)가 필요합니다."
    ),
    days: makeDays([D.bjArrive, D.bjImperial, D.bjWall, D.bjSummer, D.xaArrive, D.xaWarriors, D.cdArrive, D.cdPanda, D.glArrive, D.glCycle, D.shArrive, D.shClassic, D.shWaterTown, D.depart]),
  },

  /* ============================== FOOD ============================== */
  {
    duration: 5,
    style: "food",
    title: t4("5-Day Sichuan & Chongqing Spice Trail", "5 天川渝麻辣美食寻味线", "成都＆重慶 5日間 麻辣グルメ旅", "청두 & 충칭 5일 마라 미식 투어"),
    route: t4("Chengdu (3d) → Chongqing (2d)", "成都（3 天）→ 重庆（2 天）", "成都（3日）→ 重慶（2日）", "청두 (3일) → 충칭 (2일)"),
    summary: t4(
      "Two UNESCO-level food capitals 90 minutes apart by bullet train: hotpot, mapo tofu, street noodles and tea houses.",
      "相距仅 90 分钟高铁的两大美食之都：火锅、麻婆豆腐、重庆小面与老茶馆。",
      "高速鉄道90分で結ばれる二大美食都市へ。本場火鍋・麻婆豆腐・重慶小面・老舗茶館を思いきり満喫。",
      "고속철로 90분 거리인 두 미식 도시를 연결합니다. 정통 훠궈, 마파두부, 충칭 샤오몐, 찻집 문화를 마음껏 즐겨보세요."
    ),
    budget: t4(
      "¥2,400–4,000 (excl. international flights)",
      "¥2,400–4,000（不含国际机票）",
      "2,400〜4,000元（国際線航空券別）",
      "¥2,400–4,000 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Fits 240-hour visa-free transit (enter Chengdu TFU/CTU, exit Chongqing CKG).",
      "适配 240 小时过境免签（成都入境、重庆出境）。",
      "240時間トランジットビザ免除に対応（成都入国→重慶出国）。",
      "240시간 경유 무비자에 적합합니다 (청두 입국 → 충칭 출국)."
    ),
    days: makeDays([D.cdArrive, D.cdPanda, D.cdFood, D.cqArrive, D.cqExplore]),
  },
  {
    duration: 8,
    style: "food",
    title: t4("8-Day China Street Food & Hotpot Route", "8 天中国夜市与火锅美食线", "8日間 夜市グルメ＆火鍋満喫ルート", "8일 중국 야시장 & 훠궈 미식 루트"),
    route: t4(
      "Xi'an (2d) → Chengdu (3d) → Chongqing (2d) → Departure (1d)",
      "西安（2 天）→ 成都（3 天）→ 重庆（2 天）→ 返程（1 天）",
      "西安（2日）→ 成都（3日）→ 重慶（2日）→ 帰国（1日）",
      "시안 (2일) → 청두 (3일) → 충칭 (2일) → 귀국 (1일)"
    ),
    summary: t4(
      "From Xi'an's Silk Road lamb skewers and hand-pulled biangbiang noodles to Chengdu tea houses and Chongqing night markets.",
      "从西安丝路烤串和 Biangbiang 面，一路吃到成都茶馆和重庆江湖菜。",
      "西安のシルクロード屋台やビャンビャン麺から、成都の茶館・火鍋、重慶の激ウマ夜市まで食べ歩く8日間。",
      "시안의 양꼬치와 뱡뱡면에서 시작해 청두 찻집과 충칭 야시장까지 중국 서부 미식을 완벽하게 정복하는 8일 코스입니다."
    ),
    budget: t4(
      "¥3,800–6,200 (excl. international flights)",
      "¥3,800–6,200（不含国际机票）",
      "3,800〜6,200元（国際線航空券別）",
      "¥3,800–6,200 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Fits 240-hour visa-free transit across Xi'an, Chengdu and Chongqing.",
      "240 小时过境免签可畅游西安、成都与重庆。",
      "240時間トランジット免除で西安・成都・重慶の3都市をスムーズに周遊できます。",
      "240시간 경유 무비자로 시안·청두·충칭 3개 도시를 자유롭게 이동할 수 있습니다."
    ),
    days: makeDays([D.xaArrive, D.xaWarriors, D.cdArrive, D.cdPanda, D.cdFood, D.cqArrive, D.cqExplore, D.depart]),
  },
  {
    duration: 12,
    style: "food",
    title: t4("12-Day Ultimate China Foodie Loop", "12 天中国终极美食环线", "12日間 究極の中国グルメ周遊", "12일 중국 궁극의 미식 일주"),
    route: t4(
      "Beijing (2d) → Xi'an (2d) → Chengdu (3d) → Chongqing (2d) → Shanghai (3d)",
      "北京（2 天）→ 西安（2 天）→ 成都（3 天）→ 重庆（2 天）→ 上海（3 天）",
      "北京（2日）→ 西安（2日）→ 成都（3日）→ 重慶（2日）→ 上海（3日）",
      "베이징 (2일) → 시안 (2일) → 청두 (3일) → 충칭 (2일) → 상하이 (3일)"
    ),
    summary: t4(
      "Peking duck, Xi'an noodles, Sichuan hotpot, Chongqing street food, and Shanghai xiaolongbao — China's five greatest culinary regions.",
      "北京烤鸭、西安面食、成都川菜、重庆火锅与上海小笼包——一次尝遍中国五大美食高地。",
      "北京ダック・西安麺料理・四川火鍋・重慶屋台・上海小籠包。中国を代表する5大グルメエリアを制覇します。",
      "베이징덕, 시안 면 요리, 쓰촨 훠궈, 충칭 로컬 푸드, 상하이 샤오롱바오까지 중국 5대 미식 도시를 한 번에 맛봅니다."
    ),
    budget: t4(
      "¥6,500–10,500 (excl. international flights)",
      "¥6,500–10,500（不含国际机票）",
      "6,500〜10,500元（国際線航空券別）",
      "¥6,500–10,500 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Requires 30-day visa-free entry or a tourist L visa.",
      "需使用 30 天免签或办理中国旅游签证。",
      "30日間ビザ免除または観光ビザ（L）が必要です。",
      "30일 무비자 입국 또는 관광비자(L)가 필요합니다."
    ),
    days: makeDays([D.bjArrive, D.bjImperial, D.xaArrive, D.xaWarriors, D.cdArrive, D.cdPanda, D.cdFood, D.cqArrive, D.cqExplore, D.shArrive, D.shClassic, D.depart]),
  },
  {
    duration: 14,
    style: "food",
    title: t4("14-Day Culinary & Culture Feast", "14 天舌尖与文化深度盛宴", "14日間 グルメ＆文化の贅沢周遊", "14일 미식 & 문화 심층 투어"),
    route: t4(
      "Beijing (3d) → Xi'an (2d) → Chengdu (3d) → Chongqing (2d) → Shanghai & Suzhou (4d)",
      "北京（3 天）→ 西安（2 天）→ 成都（3 天）→ 重庆（2 天）→ 上海与苏州（4 天）",
      "北京（3日）→ 西安（2日）→ 成都（3日）→ 重慶（2日）→ 上海・蘇州（4日）",
      "베이징 (3일) → 시안 (2일) → 청두 (3일) → 충칭 (2일) → 상하이·쑤저우 (4일)"
    ),
    summary: t4(
      "Two full weeks pairing China's best regional cuisines with iconic landmarks, night markets and tea culture.",
      "两周时间将各地招牌美食与标志性古迹、夜市和茶文化完美结合。",
      "各地の名物グルメと世界遺産・夜市・茶文化を2週間かけてじっくり味わい尽くす充実プラン。",
      "2주 동안 각 지역 대표 요리와 랜드마크, 야시장, 차 문화를 깊이 있게 즐기는 풍성한 일정입니다."
    ),
    budget: t4(
      "¥7,800–12,500 (excl. international flights)",
      "¥7,800–12,500（不含国际机票）",
      "7,800〜12,500元（国際線航空券別）",
      "¥7,800–12,500 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Requires 30-day visa-free entry or a tourist L visa.",
      "需使用 30 天免签或办理中国旅游签证。",
      "30日間ビザ免除または観光ビザ（L）が必要です。",
      "30일 무비자 입국 또는 관광비자(L)가 필요합니다."
    ),
    days: makeDays([D.bjArrive, D.bjImperial, D.bjWall, D.xaArrive, D.xaWarriors, D.cdArrive, D.cdPanda, D.cdFood, D.cqArrive, D.cqExplore, D.shArrive, D.shClassic, D.shWaterTown, D.depart]),
  },

  /* ============================== NATURE ============================== */
  {
    duration: 5,
    style: "nature",
    title: t4("5-Day Avatar Peaks & Karst Rivers", "5 天阿凡达奇峰与漓江山水线", "5日間 張家界アバター絶景＆漓江山水", "5일 장가계 아바타 절벽 & 리강 산수"),
    route: t4("Zhangjiajie (2d) → Guilin & Yangshuo (3d)", "张家界（2 天）→ 桂林与阳朔（3 天）", "張家界（2日）→ 桂林・陽朔（3日）", "장가계 (2일) → 구이린·양숴 (3일)"),
    summary: t4(
      "China's two most surreal landscapes linked by bullet train: sandstone spires in Zhangjiajie and karst peaks on the Li River.",
      "高铁串联中国最震撼的两大自然奇观：张家界石英砂岩峰林与桂林漓江喀斯特山水。",
      "張家界の奇岩群と桂林・陽朔のカルスト山水画——中国屈指の二大絶景を高速鉄道で巡る5日間。",
      "장가계의 기암절벽과 구이린 리강의 카르스트 풍경, 중국 최고의 두 대자연 절경을 고속철로 잇는 5일 코스입니다."
    ),
    budget: t4(
      "¥2,800–4,600 (excl. international flights)",
      "¥2,800–4,600（不含国际机票）",
      "2,800〜4,600元（国際線航空券別）",
      "¥2,800–4,600 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Fits 240-hour visa-free transit (enter Zhangjiajie DYG / Changsha CSX, exit Guilin KWL).",
      "适配 240 小时过境免签（张家界/长沙入境，桂林出境）。",
      "240時間トランジット免除に対応（張家界または長沙入国→桂林出国）。",
      "240시간 경유 무비자에 적합합니다 (장가계/창사 입국 → 구이린 출국)."
    ),
    days: makeDays([D.zjjArrive, D.zjjPark, D.glArrive, D.glCycle, D.depart]),
  },
  {
    duration: 8,
    style: "nature",
    title: t4("8-Day Mountains, Rivers & Pandas", "8 天山水奇峰与大熊猫线", "8日間 絶景山水＆パンダ満喫ルート", "8일 대자연 산수 & 판다 코스"),
    route: t4(
      "Chengdu (2d) → Chongqing (1d) → Zhangjiajie (2d) → Guilin/Yangshuo (3d)",
      "成都（2 天）→ 重庆（1 天）→ 张家界（2 天）→ 桂林阳朔（3 天）",
      "成都（2日）→ 重慶（1日）→ 張家界（2日）→ 桂林・陽朔（3日）",
      "청두 (2일) → 충칭 (1일) → 장가계 (2일) → 구이린·양숴 (3일)"
    ),
    summary: t4(
      "Combine Chengdu's pandas with Zhangjiajie's floating peaks and Yangshuo's cycling paths.",
      "将成都大熊猫、张家界奇峰与阳朔遇龙河骑行融为一体。",
      "成都のジャイアントパンダ、張家界の奇岩絶景、陽朔の田園サイクリングを効率よく組み合わせた自然派コース。",
      "청두의 판다, 장가계의 기암절벽, 양숴의 자전거 트레일까지 자연과 힐링을 모두 담은 알찬 코스입니다."
    ),
    budget: t4(
      "¥4,600–7,400 (excl. international flights)",
      "¥4,600–7,400（不含国际机票）",
      "4,600〜7,400元（国際線航空券別）",
      "¥4,600–7,400 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Fits 240-hour visa-free transit across Sichuan, Chongqing, Hunan and Guangxi.",
      "240 小时过境免签可畅游四川、重庆、湖南与广西。",
      "240時間トランジット免除で四川・重慶・湖南・広西の4省市を横断できます。",
      "240시간 경유 무비자로 쓰촨·충칭·후난·광시를 모두 여행할 수 있습니다."
    ),
    days: makeDays([D.cdArrive, D.cdPanda, D.cqArrive, D.zjjArrive, D.zjjPark, D.glArrive, D.glCycle, D.depart]),
  },
  {
    duration: 12,
    style: "nature",
    title: t4(
      "12-Day Southwest China Landscapes & Yunnan",
      "12 天西南山水与云南高原线",
      "12日間 中国西南部＆雲南高原の絶景旅",
      "12일 중국 서남부 대자연 & 윈난 고원 코스"
    ),
    route: t4(
      "Chengdu (2d) → Yunnan Dali & Lijiang (3d) → Guilin/Yangshuo (2d) → Zhangjiajie (2d) → Shanghai (3d)",
      "成都（2 天）→ 云南大理丽江（3 天）→ 桂林阳朔（2 天）→ 张家界（2 天）→ 上海（3 天）",
      "成都（2日）→ 雲南・大理＆麗江（3日）→ 桂林・陽朔（2日）→ 張家界（2日）→ 上海（3日）",
      "청두 (2일) → 윈난 다리·리장 (3일) → 구이린·양숴 (2일) → 장가계 (2일) → 상하이 (3일)"
    ),
    summary: t4(
      "Snow mountains in Yunnan, karst rivers in Yangshuo, and Avatar spires in Zhangjiajie, finishing in Shanghai.",
      "云南雪山、阳朔漓江、张家界峰林，最后从上海轻松返程。",
      "雲南の雪山と古鎮、陽朔の漓江、張家界の奇岩群を巡り、最後は国際線アクセス抜群の上海から帰国。",
      "윈난의 설산, 양숴의 리강, 장가계의 기암절벽을 차례로 누비고 국제선 연결이 편한 상하이에서 마무리하는 일정입니다."
    ),
    budget: t4(
      "¥7,200–11,800 (excl. international flights)",
      "¥7,200–11,800（不含国际机票）",
      "7,200〜11,800元（国際線航空券別）",
      "¥7,200–11,800 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Requires 30-day visa-free entry or a tourist L visa. Watch Yunnan's 9-city boundary if using transit.",
      "需使用 30 天免签或旅游签证。若用过境免签请留意云南 9 市州边界。",
      "30日間ビザ免除または観光ビザ（L）が必要です。トランジット免除利用時は雲南省の対象9市州の範囲にご注意ください。",
      "30일 무비자 입국 또는 관광비자(L)가 필요합니다. 경유 무비자 이용 시 윈난 9개 시·주 허용 경계를 확인하세요."
    ),
    days: makeDays([D.cdArrive, D.cdPanda, D.ynDali, D.ynLijiang, D.glArrive, D.glCycle, D.zjjArrive, D.zjjPark, D.cqArrive, D.shArrive, D.shClassic, D.depart]),
  },
  {
    duration: 14,
    style: "nature",
    title: t4("14-Day Epic Nature & Heritage Tour", "14 天史诗自然与古迹全景线", "14日間 壮大な自然＆世界遺産フルツアー", "14일 대자연 & 세계유산 풀코스"),
    route: t4(
      "Beijing (2d) → Zhangjiajie (2d) → Guilin/Yangshuo (2d) → Yunnan (3d) → Chengdu (2d) → Shanghai (3d)",
      "北京（2 天）→ 张家界（2 天）→ 桂林阳朔（2 天）→ 云南（3 天）→ 成都（2 天）→ 上海（3 天）",
      "北京（2日）→ 張家界（2日）→ 桂林・陽朔（2日）→ 雲南（3日）→ 成都（2日）→ 上海（3日）",
      "베이징 (2일) → 장가계 (2일) → 구이린·양숴 (2일) → 윈난 (3일) → 청두 (2일) → 상하이 (3일)"
    ),
    summary: t4(
      "Great Wall, Zhangjiajie, Li River, Dali & Lijiang highlands, Pandas and Shanghai — maximum scenic variety.",
      "长城、张家界、漓江、大理丽江高原、大熊猫与上海，囊括中国最多元的地貌与风光。",
      "万里の長城・張家界・漓江・大理＆麗江の高原・パンダ・上海まで、中国の多彩な絶景を余すことなく堪能。",
      "만리장성, 장가계, 리강, 다리·리장 고원, 판다, 상하이까지 중국의 가장 다채로운 풍경을 한 번에 담았습니다."
    ),
    budget: t4(
      "¥8,800–14,000 (excl. international flights)",
      "¥8,800–14,000（不含国际机票）",
      "8,800〜14,000元（国際線航空券別）",
      "¥8,800–14,000 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Requires 30-day visa-free entry or a tourist L visa.",
      "需使用 30 天免签或办理中国旅游签证。",
      "30日間ビザ免除または観光ビザ（L）が必要です。",
      "30일 무비자 입국 또는 관광비자(L)가 필요합니다."
    ),
    days: makeDays([D.bjArrive, D.bjWall, D.zjjArrive, D.zjjPark, D.glArrive, D.glCycle, D.ynDali, D.ynLijiang, D.cdArrive, D.cdPanda, D.cqArrive, D.shArrive, D.shClassic, D.depart]),
  },

  /* ============================== MODERN ============================== */
  {
    duration: 5,
    style: "modern",
    title: t4("5-Day Shanghai & Chongqing Cyberpunk Express", "5 天上海与重庆赛博都市线", "上海＆重慶 5日間 サイバー都市エクスプレス", "상하이 & 충칭 5일 사이버 도시 특급"),
    route: t4("Shanghai (3d) → Chongqing (2d)", "上海（3 天）→ 重庆（2 天）", "上海（3日）→ 重慶（2日）", "상하이 (3일) → 충칭 (2일)"),
    summary: t4(
      "Two of the most futuristic skylines on Earth: Pudong's supertall towers and Chongqing's 8D mountain rail network.",
      "地球上最具未来感的两大天际线：浦东摩天群与重庆 8D 魔幻立体轨交。",
      "上海・浦東の超高層ビル群と重慶の8D立体モノレール。世界で最も近未来的な二大都市の夜景を巡る5日間。",
      "상하이 푸둥의 초고층 빌딩군과 충칭의 8D 입체 도시철도, 지구상에서 가장 미래적인 두 도시를 5일 만에 경험합니다."
    ),
    budget: t4(
      "¥3,000–4,800 (excl. international flights)",
      "¥3,000–4,800（不含国际机票）",
      "3,000〜4,800元（国際線航空券別）",
      "¥3,000–4,800 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Fits 240-hour visa-free transit (enter Shanghai PVG/SHA, exit Chongqing CKG).",
      "适配 240 小时过境免签（上海入境、重庆出境）。",
      "240時間トランジット免除に対応（上海入国→重慶出国）。",
      "240시간 경유 무비자에 적합합니다 (상하이 입국 → 충칭 출국)."
    ),
    days: makeDays([D.shArrive, D.shClassic, D.shWaterTown, D.cqArrive, D.cqExplore]),
  },
  {
    duration: 8,
    style: "modern",
    title: t4("8-Day Modern China High-Speed Rail Loop", "8 天现代中国高铁都市线", "8日間 モダン中国・高速鉄道ループ", "8일 모던 중국 고속철 도시 일주"),
    route: t4(
      "Shanghai (3d) → Chongqing (2d) → Chengdu (2d) → Departure (1d)",
      "上海（3 天）→ 重庆（2 天）→ 成都（2 天）→ 返程（1 天）",
      "上海（3日）→ 重慶（2日）→ 成都（2日）→ 帰国（1日）",
      "상하이 (3일) → 충칭 (2일) → 청두 (2일) → 귀국 (1일)"
    ),
    summary: t4(
      "Experience 350 km/h bullet trains, cashless QR payments, drone-style skylines, and Chengdu's trendy Taikoo Li.",
      "深度体验时速 350 公里高铁、无现金扫码支付、赛博夜景与成都太古里潮流街区。",
      "時速350kmの高速鉄道、完全キャッシュレス体験、SF映画のような夜景、成都・太古里のトレンド街区を満喫。",
      "시속 350km 고속철, 현금 없는 QR 결제, 사이버펑크 야경, 청두 타이구리 핫플레이스까지 현대 중국을 온몸으로 체험합니다."
    ),
    budget: t4(
      "¥4,600–7,400 (excl. international flights)",
      "¥4,600–7,400（不含国际机票）",
      "4,600〜7,400元（国際線航空券別）",
      "¥4,600–7,400 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Fits 240-hour visa-free transit across Shanghai, Chongqing and Chengdu.",
      "240 小时过境免签可畅游上海、重庆与成都。",
      "240時間トランジット免除で上海・重慶・成都の3都市を自由に巡れます。",
      "240시간 경유 무비자로 상하이·충칭·청두를 자유롭게 이동할 수 있습니다."
    ),
    days: makeDays([D.shArrive, D.shClassic, D.shWaterTown, D.cqArrive, D.cqExplore, D.cdArrive, D.cdPanda, D.depart]),
  },
  {
    duration: 12,
    style: "modern",
    title: t4("12-Day Mega-Cities & Tech China", "12 天超级都市与科技中国线", "12日間 メガシティ＆テック中国", "12일 메가시티 & 테크 중국"),
    route: t4(
      "Beijing (3d) → Chongqing (2d) → Chengdu (2d) → Zhangjiajie (2d) → Shanghai (3d)",
      "北京（3 天）→ 重庆（2 天）→ 成都（2 天）→ 张家界（2 天）→ 上海（3 天）",
      "北京（3日）→ 重慶（2日）→ 成都（2日）→ 張家界（2日）→ 上海（3日）",
      "베이징 (3일) → 충칭 (2일) → 청두 (2일) → 장가계 (2일) → 상하이 (3일)"
    ),
    summary: t4(
      "Contrast Beijing's 798 Art District and Great Wall with Chongqing's 8D architecture, Bailong cliff elevator and Shanghai's skyline.",
      "把北京 798 与长城、重庆 8D 建筑、百龙崖壁天梯和上海天际线一次串联。",
      "北京798芸術区と万里の長城、重慶の8D建築、張家界の断崖エレベーター、上海摩天楼を巡る刺激的な12日間。",
      "베이징 798 예술구와 만리장성, 충칭 8D 건축물, 장가계 절벽 엘리베이터, 상하이 스카이라인까지 극적인 대비를 만끽하세요."
    ),
    budget: t4(
      "¥7,000–11,200 (excl. international flights)",
      "¥7,000–11,200（不含国际机票）",
      "7,000〜11,200元（国際線航空券別）",
      "¥7,000–11,200 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Requires 30-day visa-free entry or a tourist L visa.",
      "需使用 30 天免签或办理中国旅游签证。",
      "30日間ビザ免除または観光ビザ（L）が必要です。",
      "30일 무비자 입국 또는 관광비자(L)가 필요합니다."
    ),
    days: makeDays([D.bjArrive, D.bjImperial, D.bjSummer, D.cqArrive, D.cqExplore, D.cdArrive, D.cdPanda, D.zjjArrive, D.zjjPark, D.shArrive, D.shClassic, D.depart]),
  },
  {
    duration: 14,
    style: "modern",
    title: t4("14-Day Complete Modern & Ancient Contrast", "14 天古今碰撞超级大环线", "14日間 古都×近未来コントラスト完全周遊", "14일 고대 × 미래 완전 정복 대순환"),
    route: t4(
      "Beijing (3d) → Xi'an (2d) → Chengdu (2d) → Chongqing (2d) → Zhangjiajie (2d) → Shanghai (3d)",
      "北京（3 天）→ 西安（2 天）→ 成都（2 天）→ 重庆（2 天）→ 张家界（2 天）→ 上海（3 天）",
      "北京（3日）→ 西安（2日）→ 成都（2日）→ 重慶（2日）→ 張家界（2日）→ 上海（3日）",
      "베이징 (3일) → 시안 (2일) → 청두 (2일) → 충칭 (2일) → 장가계 (2일) → 상하이 (3일)"
    ),
    summary: t4(
      "The full spectrum of China: 3,000 years of dynasties alongside the world's largest high-speed rail network and cyberpunk megacities.",
      "全方位体验中国：三千年古都遗址与全球最大高铁网、赛博超级都市同框。",
      "3,000年の王朝遺跡から世界最大級の高速鉄道網・サイバー巨大都市まで、中国のすべてを体感する集大成ルート。",
      "3,000년 왕조 유적부터 세계 최대 고속철도망, 사이버펑크 메가시티까지 중국의 모든 스펙트럼을 경험하는 완성형 코스입니다."
    ),
    budget: t4(
      "¥8,500–13,500 (excl. international flights)",
      "¥8,500–13,500（不含国际机票）",
      "8,500〜13,500元（国際線航空券別）",
      "¥8,500–13,500 (국제선 항공권 제외)"
    ),
    transitNote: t4(
      "Requires 30-day visa-free entry or a tourist L visa.",
      "需使用 30 天免签或办理中国旅游签证。",
      "30日間ビザ免除または観光ビザ（L）が必要です。",
      "30일 무비자 입국 또는 관광비자(L)가 필요합니다."
    ),
    days: makeDays([D.bjArrive, D.bjImperial, D.bjWall, D.xaArrive, D.xaWarriors, D.cdArrive, D.cdPanda, D.cqArrive, D.cqExplore, D.zjjArrive, D.zjjPark, D.shArrive, D.shClassic, D.depart]),
  },
];

export function getItinerary(duration: Duration, style: TravelStyle): ItineraryPlan {
  return ITINERARIES.find((p) => p.duration === duration && p.style === style) ?? ITINERARIES[1];
}
