"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Printer, RotateCcw, Sparkles } from "lucide-react";
import { Lang, L, t4, tx } from "@/lib/i18n";

type PhoneOS = "ios" | "android";
type Region = "north" | "south" | "both";
type TagId = "female" | "kids" | "mobility" | "us110v";

interface CheckItem {
  id: string;
  badge?: L;
  title: L;
  detail: L;
  dynamic?: boolean;
  tone?: "default" | "warn" | "info";
}

const MONTHS: { num: number; label: L }[] = [
  { num: 1, label: t4("Jan (1)", "1 月 (Jan)", "1月", "1월") },
  { num: 2, label: t4("Feb (2)", "2 月 (Feb)", "2月", "2월") },
  { num: 3, label: t4("Mar (3)", "3 月 (Mar)", "3月", "3월") },
  { num: 4, label: t4("Apr (4)", "4 月 (Apr)", "4月", "4월") },
  { num: 5, label: t4("May (5)", "5 月 (May)", "5月", "5월") },
  { num: 6, label: t4("Jun (6)", "6 月 (Jun)", "6月", "6월") },
  { num: 7, label: t4("Jul (7)", "7 月 (Jul)", "7月", "7월") },
  { num: 8, label: t4("Aug (8)", "8 月 (Aug)", "8月", "8월") },
  { num: 9, label: t4("Sep (9)", "9 月 (Sep)", "9月", "9월") },
  { num: 10, label: t4("Oct (10)", "10 月 (Oct)", "10月", "10월") },
  { num: 11, label: t4("Nov (11)", "11 月 (Nov)", "11月", "11월") },
  { num: 12, label: t4("Dec (12)", "12 月 (Dec)", "12月", "12월") },
];

const BASE_ITEMS: CheckItem[] = [
  {
    id: "base_pay",
    title: t4(
      "Set up Alipay & WeChat Pay and link foreign cards",
      "绑定支付宝与微信支付（提前完成外卡认证）",
      "Alipay・WeChat Payにクレジットカードを登録・本人確認",
      "알리페이·위챗페이 설치 및 해외 카드 연동·본인인증",
    ),
    detail: t4(
      "Verify your passport inside Alipay & WeChat Pay at home while you can still receive SMS OTP codes from your bank.",
      "在出发前家里能正常收银行短信验证码时，完成支付宝和微信的护照实名与外卡绑定。",
      "出発前の自宅で銀行のSMS認証コードを受け取れるうちに、パスポート本人確認とカード連携を済ませておきましょう。",
      "출국 전 은행 문자 인증번호(OTP)를 정상 수신할 수 있을 때 여권 실명인증과 해외 카드 등록을 마쳐 두세요.",
    ),
  },
  {
    id: "base_esim",
    title: t4(
      "Install China roaming eSIM before boarding",
      "登机前在家安装好中国漫游 eSIM",
      "搭乗前に中国対応のローミングeSIMをインストール",
      "탑승 전 중국 로밍 eSIM 미리 설치하기",
    ),
    detail: t4(
      "HK/Singapore-routed roaming eSIMs let Google, WhatsApp & Instagram work immediately on landing with no extra network setup.",
      "香港/新加坡路由的漫游 eSIM 落地即开，无需额外网络配置，直接使用常用海外应用。",
      "香港・シンガポール経由のローミングeSIMなら、到着直後からLINE・Google・Instagramなどが追加設定なしでそのまま使えます。",
      "홍콩·싱가포르 라우팅 로밍 eSIM을 설치하면 도착 즉시 별도 설정 없이 카카오톡·구글·인스타그램을 바로 쓸 수 있습니다.",
    ),
  },
  {
    id: "base_arrival_card",
    title: t4(
      "Fill out Online Arrival Card & save hotel / onward ticket PDFs",
      "填写网上入境卡，保存酒店与离境机票/车票确认单",
      "オンライン入国カードの入力＋ホテル・帰国便控えを保存",
      "온라인 입국카드 작성 및 호텔·출국 항공권/열차표 저장",
    ),
    detail: t4(
      "Keep offline screenshots of your hotel's Chinese name/address and your confirmed onward ticket for immigration.",
      "离线保存酒店中文名与地址截图，以及确认的离境机票或高铁票，方便入境边检与打车。",
      "入国審査やタクシー乗車時に備え、ホテルの中国語名・住所と確定済みの出国航空券・列車予約画面をオフライン保存しておきましょう。",
      "입국 심사 및 택시 이용에 대비해 호텔 중국어 이름·주소와 확정된 출국 항공권/열차표 스크린샷을 오프라인 저장해 두세요.",
    ),
  },
  {
    id: "base_cash",
    title: t4(
      "Carry ~¥300 RMB in small cash",
      "准备约 ¥300 人民币小额零钱现金",
      "予備の人民元現金（約300元・小額紙幣）を用意",
      "비상용 위안화 소액 현금 약 300위안 준비",
    ),
    detail: t4(
      "Useful backup for street vendors using personal QR codes (which reject foreign cards) or small rural shops.",
      "用于偶遇只收个人收款码（外卡扫不了）的路边摊或小店应急备用。",
      "海外カード非対応の個人用QRコードのみを置く屋台や地方の小さなお店で、いざという時に役立ちます。",
      "해외 카드 결제가 막히는 개인 QR코드 노점이나 지방 소규모 상점에서 비상용으로 유용합니다.",
    ),
  },
  {
    id: "base_tissues",
    title: t4(
      "Pack pocket tissues & wet wipes",
      "随身携带抽纸/手帕纸与湿巾",
      "ポケットティッシュ＆ウェットティッシュを常備",
      "휴대용 티슈와 물티슈 챙기기",
    ),
    detail: t4(
      "Many public restrooms in parks, older restaurants, and train stations do not provide toilet paper.",
      "不少公园、老餐馆和公共卫生间不提供厕纸，随身带一包抽纸非常实用。",
      "公園や昔ながらの飲食店、駅の公衆トイレにはトイレットペーパーが置かれていないことが多いため必携です。",
      "공원, 오래된 식당, 역 공중화장실에는 휴지가 없는 경우가 많아 휴대용 티슈를 꼭 챙기세요.",
    ),
  },
];

const STORAGE_KEY = "gochina_packing_checklist_v1";

interface SavedState {
  os: PhoneOS;
  month: number;
  region: Region;
  tags: TagId[];
  checked: Record<string, boolean>;
}

export default function PackingChecklist({ lang }: { lang: Lang }) {
  const [os, setOs] = useState<PhoneOS>("ios");
  const [month, setMonth] = useState<number>(10);
  const [region, setRegion] = useState<Region>("both");
  const [tags, setTags] = useState<TagId[]>([]);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState<boolean>(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedState>;
        if (parsed.os === "ios" || parsed.os === "android") setOs(parsed.os);
        if (typeof parsed.month === "number" && parsed.month >= 1 && parsed.month <= 12) setMonth(parsed.month);
        if (parsed.region === "north" || parsed.region === "south" || parsed.region === "both") setRegion(parsed.region);
        if (Array.isArray(parsed.tags)) setTags(parsed.tags);
        if (parsed.checked && typeof parsed.checked === "object") setChecked(parsed.checked);
      }
    } catch {
      // Ignore storage read errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: SavedState = { os, month, region, tags, checked };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage write errors
    }
  }, [os, month, region, tags, checked, hydrated]);

  const toggleTag = (t: TagId) => {
    setTags((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));
  };

  const toggleItem = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const items: CheckItem[] = useMemo(() => {
    const dyn: CheckItem[] = [];

    if (os === "android") {
      dyn.push({
        id: "dyn_android",
        dynamic: true,
        tone: "info",
        badge: t4("Android Must-Have", "安卓专属必装", "Android必須", "안드로이드 필수"),
        title: t4(
          "Install AMap Global (English) + Alipay & WeChat BEFORE landing",
          "出发前装好 AMap Global（高德地图英文版）+ 支付宝与微信",
          "出発前にAMap Global（高徳地図）＋Alipay・WeChatをインストール",
          "출국 전 고덕지도(AMap Global) + 알리페이·위챗 설치하기",
        ),
        detail: t4(
          "Android phones do not have Apple Maps. Install AMap Global and update Alipay/WeChat before flying — once in China without roaming, you cannot connect to the Google Play Store!",
          "安卓手机没有 Apple Maps，出发前必须装好 AMap Global（高德地图英文版），并把支付宝和微信下载更新好（进入中国后若未开漫游将连不上 Google Play 商店！）。",
          "AndroidにはAppleマップがないため、出発前にAMap Globalを入れ、Alipay・WeChatも最新版へ更新しておきましょう（現地でローミングなしではGoogle Playに接続できません）。",
          "안드로이드에는 애플 지도가 없으므로 출국 전 고덕지도(AMap Global)를 설치하고 알리페이·위챗을 최신 버전으로 업데이트해 두세요(현지에서 로밍 없이는 구글 플레이 접속 불가).",
        ),
      });
    }

    if (tags.includes("us110v")) {
      dyn.push({
        id: "dyn_us110v",
        dynamic: true,
        tone: "warn",
        badge: t4("⚡ Burnout Warning", "⚡ 烧毁预警", "⚡ 電圧・焼損注意", "⚡ 전압·고장 주의"),
        title: t4(
          "Leave 110V single-voltage US/Japan hair tools at home!",
          "不要带美国/日本 110V 单电压卷发棒、直发夹或吹风机！",
          "日本国内専用（100V/110V単電圧）のヘアアイロン・ドライヤーはNG！",
          "100V/110V 단일 전압 고데기·드라이기는 집에 두고 가세요!",
        ),
        detail: t4(
          "China uses 220V outlets. Plugging a 110V-only curling iron, straightener, or US hair dryer into a Chinese wall socket will cause it to smoke and burn out instantly.",
          "中国电压为 220V。把美国/日本买的 110V 单电压卷发棒、直发夹或美版吹风机插上中国 220V 插座会瞬间冒烟烧毁！",
          "中国の電圧は220Vです。100V〜110V専用のコテやドライヤーをそのまま挿すと一瞬で発煙・故障します。海外対応（100-240V）表記を確認してください。",
          "중국 전압은 220V입니다. 미국·일본산 100~110V 단일 전압 고데기나 드라이기를 꽂으면 즉시 연기가 나며 고장 납니다. 프리볼트(100-240V) 여부를 꼭 확인하세요.",
        ),
      });
    }

    if (tags.includes("female")) {
      dyn.push({
        id: "dyn_female",
        dynamic: true,
        tone: "info",
        badge: t4("Female Essentials", "女性必带物资", "女性向け必携", "여성 여행자 필수"),
        title: t4(
          "Pack applicator tampons & Western stick deodorant",
          "托运行李带足导管式卫生棉条与欧美固体止汗膏",
          "アプリケーター付きタンポン＆使い慣れた制汗剤を持参",
          "어플리케이터 탐폰과 평소 쓰는 스틱형 데오드란트 챙기기",
        ),
        detail: t4(
          "Chinese convenience stores and supermarkets rarely carry applicator tampons or Western-style solid stick deodorant. Pack enough for your entire trip.",
          "中国便利店和超市几乎买不到导管式卫生棉条（Tampons）以及欧美固体止汗香体膏（Stick Deodorant），请务必在托运行李中带足全程用量！",
          "中国のコンビニやスーパーでは、アプリケーター付きタンポンやスティック型デオドラントはほとんど見かけません。滞在日数分を日本から持参しましょう。",
          "중국 편의점과 마트에서는 어플리케이터 탐폰이나 스틱형 데오드란트를 구하기 어렵습니다. 여행 기간 동안 쓸 만큼 넉넉히 챙겨 가세요.",
        ),
      });
    }

    if (tags.includes("kids")) {
      dyn.push({
        id: "dyn_kids",
        dynamic: true,
        tone: "info",
        badge: t4("Family & Kids (< 14)", "亲子高铁与婴儿车提醒", "子連れ旅行（14歳未満）", "아이 동반 여행(14세 미만)"),
        title: t4(
          "Register free kids (< 6) in 12306 & pick stroller-friendly sights",
          "12306 申报免票儿童 + 选缆车/平路景点",
          "高速鉄道の6歳未満無料登録＆ベビーカー対応スポット選び",
          "고속철 6세 미만 무료 아동 등록 + 유모차 편한 코스 선택",
        ),
        detail: t4(
          "1) For free children under 6 on high-speed rail, after buying the adult ticket you MUST tap 'Add Free Child Passenger' in 12306 and enter the child's passport. 2) The Forbidden City has many steps (use East/West moat flat paths); choose Mutianyu Great Wall (enclosed cable car) over steep Jiankou/Simatai.",
          "① 未满 6 岁免票儿童坐高铁，买完大人票后必须在 12306 订单里点「添加免费乘车儿童申报」录入孩子护照；② 故宫台阶极多但有东/西筒子河平路路线，长城推荐选有全封闭缆车的慕田峪而非陡峭的箭扣/司马台！",
          "①高速鉄道で6歳未満の無料幼児を連れる場合、大人券購入後に12306アプリで「無料乗車児童の申請」とパスポート登録が必須です。②故宮は階段が多いため東西の平坦ルートを活用し、万里の長城は密閉型ロープウェイのある慕田峪長城がおすすめです。",
          "① 만 6세 미만 무료 아동과 고속철을 탈 때는 성인 표 구매 후 12306 앱에서 반드시 '무료 승차 아동 신고'에 아이 여권을 등록해야 합니다. ② 자금성은 계단이 많아 동/서 평지 동선을 활용하고, 만리장성은 곤돌라가 있는 무톈위(慕田峪)를 추천합니다.",
        ),
      });
    }

    if (tags.includes("mobility")) {
      dyn.push({
        id: "dyn_mobility",
        dynamic: true,
        tone: "info",
        badge: t4("Mobility / Elderly", "膝盖友好提示", "シニア・足腰配慮", "효도·이동 편의 팁"),
        title: t4(
          "Use Didi spacious cars & look for Accessible / Third Restrooms",
          "打车用滴滴宽敞专车 + 认准无障碍/第三卫生间",
          "DiDi配車で移動負担を軽減＋多目的（洋式）トイレを活用",
          "디디(DiDi) 넓은 차량 호출 + 장애인/가족 화장실(양변기) 이용",
        ),
        detail: t4(
          "Older city districts often have pedestrian overpasses and underpasses with stairs — book spacious Didi cars for door-to-door hops. Look for the wheelchair sign ('Accessible / Third Restroom' 无障碍/第三卫生间) to guarantee a Western sit-down toilet and grab bars.",
          "中国老城区过街多天桥和地下通道，打车用滴滴选宽敞专车更省力；上公共厕所请认准带轮椅标志的「无障碍/第三卫生间」，确保有西式坐便马桶和扶手。",
          "旧市街は階段のみの歩道橋や地下道が多いため、短距離でもDiDiの広め車種を使うと楽です。公衆トイレでは車椅子マークの「无障碍 / 第三卫生间」を選ぶと手すり付き洋式便器が使えます。",
          "구도심은 계단만 있는 육교·지하도가 많아 짧은 이동도 디디(DiDi) 넓은 차량을 부르는 편이 안전합니다. 공중화장실은 휠체어 표시가 있는 '무장애/제3화장실(无障碍/第三卫生间)'을 찾으면 손잡이 있는 양변기를 이용할 수 있습니다.",
        ),
      });
    }

    if ((month === 12 || month === 1 || month === 2) && (region === "south" || region === "both")) {
      dyn.push({
        id: "dyn_winter_south",
        dynamic: true,
        tone: "warn",
        badge: t4("❄️ Damp Cold Alert", "❄️ 南方湿冷预警", "❄️ 華南・湿冷注意", "❄️ 남부 습한 추위 주의"),
        title: t4(
          "Pack thermal base layers — South China has NO central heating",
          "带保暖内衣与厚袜子（南方室内无集中暖气！）",
          "保温インナー＆厚手靴下を持参（中国南部は集中暖房なし！）",
          "히트텍·두꺼운 양말 챙기기(중국 남부는 중앙난방 없음!)",
        ),
        detail: t4(
          "In Dec–Feb, Shanghai, Hangzhou, Chengdu & Guilin do NOT have central indoor heating! Pack thermal base layers and thick socks, and confirm your hotel has heating air-conditioning.",
          "12 月至 2 月期间，上海、杭州、成都、桂林冬季室内没有集中暖气！请带保暖内衣（Thermal Base Layers）和厚袜子，订酒店时确认房间配有制热空调。",
          "12〜2月の上海・杭州・成都・桂林は室内に集中暖房がなく、底冷えします。ヒートテック等の保温インナーと厚手靴下を用意し、ホテルに暖房エアコンがあるか確認しておきましょう。",
          "12~2월 상하이·항저우·청두·구이린은 실내 중앙난방이 없어 뼛속까지 시립니다. 발열 내의와 두꺼운 양말을 챙기고, 호텔 객실에 난방 에어컨이 있는지 꼭 확인하세요.",
        ),
      });
    }

    if (month === 7 || month === 8) {
      dyn.push({
        id: "dyn_summer",
        dynamic: true,
        tone: "warn",
        badge: t4("☀️ Extreme Heat Alert", "☀️ 防暑装备提醒", "☀️ 猛暑対策", "☀️ 폭염 대비 필수"),
        title: t4(
          "Pack handheld fan, UV umbrella & lotion sunscreen (no >150ml spray!)",
          "带手持小风扇、晴雨伞与防晒霜乳液（喷雾超 150ml 禁上高铁！）",
          "ハンディファン・晴雨兼用傘・乳液タイプの日焼け止め（スプレー150ml超は鉄道NG！）",
          "휴대용 선풍기·양우산·로션형 선크림(150ml 초과 스프레이 고속철 반입 금지!)",
        ),
        detail: t4(
          "Yangtze River cities and Xi'an reach 38°C–40°C in July–August. Bring a mini fan and UV/rain umbrella. Note: aerosol sunscreen sprays over 150 ml are confiscated at high-speed train and subway security — pack cream/lotion instead.",
          "7–8 月长江流域与西安高达 38°C~40°C，随身带小手持风扇和晴雨两用防晒伞。注意：防晒喷雾超过 150 ml 上不了高铁和地铁安检，请带防晒霜乳液！",
          "7〜8月の長江流域や西安は38〜40℃に達します。ハンディファンと晴雨兼用傘を持参しましょう。なお150ml超のスプレー式日焼け止めは高速鉄道・地下鉄の保安検査で没収されるため、クリーム／乳液タイプが安心です。",
          "7~8월 창장 유역과 시안은 38~40℃까지 치솟습니다. 미니 선풍기와 양우산을 챙기세요. 150ml가 넘는 에어로졸 선스프레이는 고속철·지하철 보안검색에서 압수되므로 크림·로션형을 추천합니다.",
        ),
      });
    }

    return [...dyn, ...BASE_ITEMS];
  }, [os, month, region, tags]);

  const completedCount = items.filter((item) => checked[item.id]).length;
  const pct = items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Profile Selectors */}
      <div className="no-print rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="text-lg font-bold text-slate-900">
          {tx(
            t4(
              "Personalize Your 72-Hour Pre-Flight Checklist",
              "定制您的行前 72 小时专属准备清单",
              "出発72時間前・あなた専用の中国旅行チェックリスト",
              "출발 72시간 전 맞춤 준비물 체크리스트",
            ),
            lang,
          )}
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          {tx(
            t4(
              "Select your phone, travel month, region, and traveler tags to dynamically inject critical alerts.",
              "选择手机系统、旅行月份、目的地南北区域与同行人群标签，系统将动态插入专属救命提醒。",
              "お使いのスマホ・渡航月・訪問エリア・旅行スタイルを選ぶと、見落としやすい重要注意点が自動で追加されます。",
              "스마트폰 기종, 여행 시기, 방문 지역, 동행 조건을 선택하면 꼭 챙겨야 할 맞춤 주의사항이 자동 추가됩니다.",
            ),
            lang,
          )}
        </p>

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {/* OS */}
          <div>
            <label className="block text-sm font-semibold text-slate-800">
              {tx(t4("Phone System", "手机系统", "スマホのOS", "스마트폰 OS"), lang)}
            </label>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              {(
                [
                  { id: "ios", label: "iOS (iPhone)" },
                  { id: "android", label: "Android" },
                ] as const
              ).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setOs(o.id)}
                  className={`rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                    os === o.id
                      ? "border-red-600 bg-red-600 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          {/* Month */}
          <div>
            <label className="block text-sm font-semibold text-slate-800">
              {tx(t4("Travel Month", "旅行月份", "渡航月", "여행 월"), lang)}
            </label>
            <select
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
            >
              {MONTHS.map((m) => (
                <option key={m.num} value={m.num}>
                  {tx(m.label, lang)}
                </option>
              ))}
            </select>
          </div>

          {/* Region */}
          <div>
            <label className="block text-sm font-semibold text-slate-800">
              {tx(t4("Destination Region", "主要游览区域", "主な訪問エリア", "주요 방문 지역"), lang)}
            </label>
            <div className="mt-1.5 grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: "north", label: t4("North", "北方", "北部", "북부") },
                  { id: "south", label: t4("South", "南方", "南部", "남부") },
                  { id: "both", label: t4("Both", "南北都有", "両方", "북부+남부") },
                ] as const
              ).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRegion(r.id)}
                  className={`rounded-lg border px-2 py-2 text-xs font-semibold transition ${
                    region === r.id
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {tx(r.label, lang)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="mt-5 border-t border-slate-100 pt-4">
          <label className="block text-sm font-semibold text-slate-800">
            {tx(
              t4(
                "Traveler & Gear Tags (Select all that apply)",
                "同行人群与随身电器标签（可多选）",
                "旅行者・持ち物タグ（複数選択可）",
                "동행자·휴대 기기 조건 (복수 선택 가능)",
              ),
              lang,
            )}
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            {(
              [
                { id: "female", label: t4("Female Traveler", "女性游客", "女性旅行者", "여성 여행자") },
                { id: "kids", label: t4("With Kids (< 14 yrs)", "带娃亲子（< 14 岁）", "子連れ（14歳未満）", "아이 동반(14세 미만)") },
                { id: "mobility", label: t4("Mobility / Elderly", "长辈 / 膝盖不便", "シニア・足腰に不安", "어르신·거동 불편") },
                {
                  id: "us110v",
                  label: t4(
                    "US 110V Hair Tools",
                    "携带美版/日版 110V 卷发棒/吹风机",
                    "日本/米国仕様(100-110V)ヘア家電",
                    "100~110V 고데기·드라이기 지참",
                  ),
                },
              ] as const
            ).map((tag) => {
              const active = tags.includes(tag.id);
              return (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => toggleTag(tag.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? "border-red-600 bg-red-50 text-red-700"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {active ? "✓ " : "+ "}
                  {tx(tag.label, lang)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Progress Bar + Actions */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-base font-bold text-slate-900">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              {tx(t4("Your Packing Progress", "行前准备进度", "準備の進捗", "준비 진행률"), lang)}: {completedCount} / {items.length} ({pct}%)
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              {tx(
                t4(
                  "Progress is saved automatically in this browser.",
                  "勾选进度已自动保存在本浏览器中。",
                  "チェック状態はこのブラウザに自動保存されます。",
                  "체크 상태는 이 브라우저에 자동 저장됩니다.",
                ),
                lang,
              )}
            </p>
          </div>
          <div className="no-print flex items-center gap-2">
            <button
              type="button"
              onClick={() => setChecked({})}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {tx(t4("Reset Checks", "重置勾选", "チェックをリセット", "체크 초기화"), lang)}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-700"
            >
              <Printer className="h-3.5 w-3.5" />
              {tx(t4("Print Checklist", "打印清单", "リストを印刷", "리스트 인쇄"), lang)}
            </button>
          </div>
        </div>

        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-emerald-600 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Checklist Items */}
      <div className="space-y-2.5">
        {items.map((item) => {
          const isDone = Boolean(checked[item.id]);
          const cardClass = isDone
            ? "border-slate-200 bg-slate-50 opacity-75"
            : item.tone === "warn"
              ? "border-amber-300 bg-amber-50/70"
              : item.tone === "info"
                ? "border-red-200 bg-red-50/40"
                : "border-slate-200 bg-white";

          return (
            <label
              key={item.id}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${cardClass}`}
            >
              <input
                type="checkbox"
                checked={isDone}
                onChange={() => toggleItem(item.id)}
                className="mt-1 h-4 w-4 shrink-0 accent-red-600"
              />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  {item.dynamic && item.badge && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2 py-0.5 text-[11px] font-bold text-white">
                      <Sparkles className="h-3 w-3" />
                      {tx(item.badge, lang)}
                    </span>
                  )}
                  <span
                    className={`text-sm font-bold ${isDone ? "text-slate-500 line-through" : "text-slate-900"}`}
                  >
                    {tx(item.title, lang)}
                  </span>
                </div>
                <p className={`mt-1 text-xs leading-relaxed ${isDone ? "text-slate-400" : "text-slate-600"}`}>
                  {tx(item.detail, lang)}
                </p>
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
}
