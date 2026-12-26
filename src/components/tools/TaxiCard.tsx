"use client";

import { useEffect, useState } from "react";
import { BookmarkPlus, Car, Hash, MapPin, Maximize2, Sparkles, Trash2 } from "lucide-react";
import { Lang, L, t4, tx } from "@/lib/i18n";
import { ShowCard, useShowCard } from "@/components/ShowCard";
import { SaveCardButton } from "@/components/SaveCardButton";

const STORE_KEY = "gochina-taxi-address";
const SAVED_LIST_KEY = "gochina-taxi-saved-cards";

/** Mandarin phone-number digit reading (note: 1 is always pronounced "yāo" on Chinese phone numbers / DiDi verification). */
const DIDI_DIGITS: Record<string, { zh: string; pinyin: string; katakana: string; ko: string }> = {
  "0": { zh: "零", pinyin: "líng", katakana: "リン", ko: "링" },
  "1": { zh: "幺", pinyin: "yāo", katakana: "ヤオ", ko: "야오" },
  "2": { zh: "二", pinyin: "èr", katakana: "アー", ko: "얼" },
  "3": { zh: "三", pinyin: "sān", katakana: "サン", ko: "산" },
  "4": { zh: "四", pinyin: "sì", katakana: "スー", ko: "쓰" },
  "5": { zh: "五", pinyin: "wǔ", katakana: "ウー", ko: "우" },
  "6": { zh: "六", pinyin: "liù", katakana: "リウ", ko: "류" },
  "7": { zh: "七", pinyin: "qī", katakana: "チー", ko: "치" },
  "8": { zh: "八", pinyin: "bā", katakana: "バー", ko: "바" },
  "9": { zh: "九", pinyin: "jiǔ", katakana: "ジウ", ko: "지우" },
};

type PlaceCategory = "hotel" | "train" | "airport" | "custom";

interface SavedPlace {
  id: string;
  category?: PlaceCategory;
  name: string;
  address: string;
}

const PLACE_CATS: { id: PlaceCategory; label: L }[] = [
  { id: "hotel", label: t4("Hotel", "酒店", "ホテル", "호텔") },
  { id: "train", label: t4("Train Station", "高铁站", "新幹線駅", "기차역") },
  { id: "airport", label: t4("Airport", "机场", "空港", "공항") },
  { id: "custom", label: t4("Custom", "自定义", "その他", "직접 지정") },
];

const JP_TO_CN_MAP: [RegExp, string][] = [
  [/国際空港/g, "国际机场"],
  [/空港/g, "机场"],
  [/ホテル/g, "酒店"],
  [/広州/g, "广州"],
  [/広東/g, "广东"],
  [/外灘/g, "外滩"],
  [/駅/g, "站"],
  [/東/g, "东"],
  [/鉄/g, "铁"],
  [/橋/g, "桥"],
  [/園/g, "园"],
  [/館/g, "馆"],
  [/門/g, "门"],
  [/関/g, "关"],
  [/県/g, "县"],
  [/区/g, "区"],
  [/広/g, "广"],
  [/国/g, "国"],
  [/際/g, "际"],
  [/車/g, "车"],
  [/場/g, "场"],
  [/機/g, "机"],
  [/飛/g, "飞"],
  [/龍/g, "龙"],
  [/桜/g, "樱"],
  [/楽/g, "乐"],
  [/浜/g, "滨"],
  [/漢/g, "汉"],
  [/島/g, "岛"],
  [/湾/g, "湾"],
  [/荘/g, "庄"],
  [/楼/g, "楼"],
  [/號/g, "号"],
  [/路/g, "路"],
];

function convertJpToSimplifiedZh(input: string): string {
  let out = input;
  for (const [re, rep] of JP_TO_CN_MAP) {
    out = out.replace(re, rep);
  }
  return out;
}

const PRESET_PLACES: { label: L; name: string; address: string }[] = [
  {
    label: t4("Shanghai Pudong Airport (PVG)", "上海浦东机场 (PVG)", "上海浦東国際空港 (PVG)", "상하이 푸동공항 (PVG)"),
    name: "上海浦东国际机场",
    address: "上海市浦东新区迎宾高速（国际出发航站楼）",
  },
  {
    label: t4("Shanghai Hongqiao Airport/Rail (SHA)", "上海虹桥机场/高铁站 (SHA)", "上海虹橋空港・駅 (SHA)", "상하이 훙차오공항·기차역 (SHA)"),
    name: "上海虹桥国际机场 / 虹桥火车站",
    address: "上海市闵行区申虹路（虹桥枢纽）",
  },
  {
    label: t4("The Bund / Nanjing East Rd", "上海外滩 / 南京东路", "上海外灘・南京東路", "상하이 와이탄 · 난징동루"),
    name: "上海外滩（南京东路步行街）",
    address: "上海市黄浦区中山东一路（外滩）",
  },
  {
    label: t4("Yu Garden (Shanghai)", "上海豫园", "上海豫園（よえん）", "상하이 예원"),
    name: "上海豫园",
    address: "上海市黄浦区福佑路168号",
  },
  {
    label: t4("Shanghai Disneyland", "上海迪士尼乐园", "上海ディズニーランド", "상하이 디즈니랜드"),
    name: "上海迪士尼度假区",
    address: "上海市浦东新区川沙新镇黄赵路310号",
  },
  {
    label: t4("Beijing Capital Airport (PEK)", "北京首都机场 (PEK)", "北京首都国際空港 (PEK)", "베이징 서우두공항 (PEK)"),
    name: "北京首都国际机场",
    address: "北京市顺义区首都机场路（国际出发）",
  },
  {
    label: t4("Beijing Daxing Airport (PKX)", "北京大兴机场 (PKX)", "北京大興国際空港 (PKX)", "베이징 다싱공항 (PKX)"),
    name: "北京大兴国际机场",
    address: "北京市大兴区榆垡镇（国际出发层）",
  },
  {
    label: t4("Tiananmen / Forbidden City", "北京天安门 / 故宫", "北京天安門・故宮博物院", "베이징 천안문 · 자금성"),
    name: "北京天安门广场 / 故宫午门",
    address: "北京市东城区东长安街（天安门）",
  },
  {
    label: t4("Zhangjiajie Airport (DYG)", "张家界荷花机场 (DYG)", "張家界荷花国際空港 (DYG)", "장가계 허화공항 (DYG)"),
    name: "张家界荷花国际机场",
    address: "湖南省张家界市永定区荷花路",
  },
  {
    label: t4("Qingdao Airport (TAO)", "青岛胶东国际机场 (TAO)", "青島膠東国際空港 (TAO)", "칭다오 자오둥공항 (TAO)"),
    name: "青岛胶东国际机场",
    address: "山东省青岛市胶州市胶东街道航安南路8号",
  },
];

const U = {
  presetsTitle: t4(
    "Quick Presets (Airports & Landmarks)",
    "常用机场与地标一键填入",
    "定番スポット・空港ワンタップ入力",
    "자주 가는 공항 · 명소 원탭 입력"
  ),
  hotelName: t4("Hotel / Place Chinese Name", "酒店或目的地中文名称", "ホテル・目的地の中国語名", "호텔 / 목적지 중국어 이름"),
  hotelNamePh: t4(
    "e.g. 上海外滩华尔道夫酒店",
    "例如：上海外滩华尔道夫酒店",
    "例：上海外滩华尔道夫酒店",
    "예: 上海外滩华尔道夫酒店"
  ),
  hotelAddr: t4("Chinese Street Address", "中文详细地址", "中国語住所", "중국어 상세 주소"),
  hotelAddrPh: t4(
    "e.g. 上海市黄浦区中山东一路2号",
    "例如：上海市黄浦区中山东一路2号",
    "例：上海市黄浦区中山东一路2号",
    "예: 上海市黄浦区中山东一路2号"
  ),
  savedHint: t4(
    "Saved automatically on this device for offline use.",
    "自动保存在本设备上，离线也能打开。",
    "この端末に自動保存されるため、オフラインでも表示できます。",
    "이 기기에 자동 저장되어 오프라인에서도 바로 열 수 있어요."
  ),
  saveToList: t4("Save to my cards", "收藏此地址卡", "マイカードに保存", "내 카드 목록에 저장"),
  savedListTitle: t4("My Saved Address Cards", "我保存的常用地址卡", "保存済みの住所カード", "저장한 내 주소 카드"),
  clear: t4("Clear", "清空", "クリア", "지우기"),
  preview: t4(
    "Card preview (tap to open full screen)",
    "卡片预览（点击全屏展示）",
    "カードプレビュー（タップで全画面表示）",
    "카드 미리보기 (탭하여 전체 화면으로 보기)"
  ),
  previewEmpty: t4(
    "Card preview — enter an address to enable full screen",
    "卡片预览（输入地址后即可全屏展示）",
    "カードプレビュー（住所を入力すると全画面表示できます）",
    "카드 미리보기 (주소를 입력하면 전체 화면으로 볼 수 있어요)"
  ),
  emptyPreview: t4(
    "Enter your hotel's Chinese name & address above (or tap a preset) to generate a driver-ready card.",
    "请在上方输入酒店中文名和地址（或点击上方常用地标）即可生成司机展示卡。",
    "上にホテルの中国語名・住所を入力するか、定番スポットを選ぶと運転手提示カードが作成されます。",
    "호텔 중국어 이름과 주소를 입력하거나 위 추천 장소를 누르면 기사님께 보여줄 카드가 생성됩니다."
  ),
  showFull: t4(
    "Show full screen to driver",
    "全屏展示给司机",
    "運転手に全画面で見せる",
    "기사님께 전체 화면으로 보여주기"
  ),
  savePng: t4("Save as Image (PNG)", "保存为图片 (PNG)", "画像として保存 (PNG)", "이미지로 저장 (PNG)"),
  tipsTitle: t4(
    "Taxi & Airport Pickup Tips",
    "打车与防宰贴士",
    "タクシー＆空港送迎のコツ",
    "택시 이용 및 바가지 예방 팁"
  ),
  didiDigitsTitle: t4(
    "DiDi Boarding: Last 4 Phone Digits Quick Card (Optional)",
    "滴滴上车必问：手机尾号 4 位报号速查（选填）",
    "DiDi乗車時の確認用：電話番号の下4桁カード（任意）",
    "디디(DiDi) 탑승 확인용: 휴대폰 번호 뒷자리 4자리 (선택)"
  ),
  didiDigitsSub: t4(
    "DiDi drivers ALWAYS ask for your last 4 phone digits before starting the ride. Enter them below for giant Chinese numerals + Mandarin pronunciation (note: '1' is spoken 'yāo' in China).",
    "中国滴滴司机接上你后一定会问“手机尾号后四位”。输入后自动生成超大号中文数字与报号拼音（注意：手机号里的 1 读作 yāo），可随打车卡一键全屏给司机看。",
    "中国のDiDi運転手は乗車直後に必ず「電話番号の下4桁」を聞いてきます。入力すると中国語の大文字と発音（電話の1は「yāo」と読みます）を自動生成し、全画面カードにも同時表示します。",
    "중국 디디 기사님은 탑승 직후 반드시 휴대폰 뒷자리 4자리를 물어봅니다. 숫자를 입력하면 큰 중국어 숫자와 발음(전화번호 1은 '야오 yāo'로 읽음)을 자동 생성해 전체화면 카드에 함께 띄워줍니다."
  ),
  didiDigitsPh: t4("e.g. 1389", "例如：1389", "例：1389", "예: 1389"),
  didiPitfallsTitle: t4(
    "DiDi 2026 Real-World Pitfalls (3 Field-Tested Tips)",
    "滴滴打车 2026 实测避坑（3 条）",
    "DiDi配車 2026年実測・失敗回避の3ポイント",
    "디디(DiDi) 2026 실전 주의사항 3가지"
  ),
};

const DIDI_PITFALLS: L[] = [
  t4(
    "No auto-charge after drop-off: DiDi does NOT automatically charge your card when you exit. Always open the app and tap 'Pay' manually—an unpaid fare blocks your next ride.",
    "下车不会自动扣款：到达目的地后务必在滴滴/支付宝内手动点击「支付」，未支付订单会导致下次无法叫车。",
    "降車後に自動決済されません：到着後、必ずアプリを開いて手動で「支払う（Pay）」をタップしてください。未払いが残ると次の配車ができません。",
    "하차 시 자동 결제되지 않습니다: 목적지 도착 후 반드시 앱에서 직접 '결제하기'를 눌러야 합니다. 미납 상태면 다음 호출이 막힙니다."
  ),
  t4(
    "Sensitive to smoke or odors? Choose 'Premier (专车)' instead of Express—cars are strictly smoke-free, newer, and drivers provide bottled water.",
    "担心车内烟味或异味？选「专车（Premier）」替代快车——车辆更干净且严格禁烟。",
    "タバコ臭や車内のにおいが気になる方は「Premier（専車）」がおすすめ。通常車より清潔で禁煙徹底、快適度が段違いです。",
    "차량 내 담배 냄새가 걱정된다면 일반 쾌차(Express) 대신 '프리미어(专车)'를 선택하세요. 훨씬 쾌적하고 금연 관리가 철저합니다."
  ),
  t4(
    "4 travelers + 4 large suitcases won't fit a standard 4-seater (especially in Zhangjiajie & scenic areas): book a 6-seater MPV upfront. For remote scenic spots where return cars are scarce, add your driver's WeChat to arrange pickup.",
    "4 人带 4 个大行李箱打普通 4 座车装不下（尤其张家界等景区），请直接选「6 座商务车」；偏远景区担心返程难打车时，下车前可加司机微信约好返程。",
    "4人＋大型スーツケース4個は通常の4人乗りに入りません（特に張家界などの観光地）。必ず「6人乗り（6座商务车）」を指定しましょう。郊外観光地で帰りの配車が不安な時は、行きに運転手のWeChatを交換しておくと確実です。",
    "4인 + 대형 캐리어 4개는 일반 4인승에 절대 안 들어갑니다(특히 장가계 등 관광지). 처음부터 '6인승(6座商务车)'을 부르세요. 외곽 관광지에서 돌아올 차가 걱정되면 갈 때 기사님 위챗을 추가해 두는 것이 가장 안전합니다."
  ),
];

const TIPS: L[] = [
  t4(
    "Always copy the Chinese hotel name and address from your booking confirmation (Trip.com / Booking.com / Agoda) before you land — most drivers cannot read English street names.",
    "落地前务必从预订确认单（Trip.com / Booking.com）复制好酒店的中文名和中文地址——绝大多数司机看不懂英文路名。",
    "到着前に、Trip.com・Booking.com・Agodaなどの予約確認書からホテルの中国語名・住所をコピーしておきましょう。ほとんどの運転手は日本語や英語の住所表記は読めません。",
    "중국 도착 전 예약 확인서(트립닷컴, 야놀자, 여기어때, 아고다 등)에서 호텔의 중국어 이름과 주소를 미리 복사해 두세요. 대부분의 기사님은 영문·한글 주소를 읽지 못합니다."
  ),
  t4(
    "At airports and train stations, ignore anyone who walks up offering a ride. Follow the official “Taxi” (出租车) signs or order Didi inside Alipay.",
    "在机场和火车站，不要理会主动搭讪拉客的人。请沿官方“出租车（Taxi）”指示牌排队，或直接在支付宝内用滴滴叫车。",
    "空港や駅で声をかけてくる白タクの客引きは無視してください。公式の「Taxi（出租车）」乗り場に並ぶか、Alipay内の配車アプリ「DiDi（滴滴）」を使うのが安心です。",
    "공항이나 기차역에서 먼저 다가와 호객하는 사람은 무시하세요. 공식 'Taxi(出租车)' 승강장 표지판을 따라 줄을 서거나, 알리페이 안의 디디(DiDi)로 호출하는 것이 안전합니다."
  ),
  t4(
    "The card explicitly says “请打表” (please use the meter) so there is no confusion about fixed-price overcharging.",
    "卡片中明确写有“请打表（按计价器收费）”，避免口头议价被宰。",
    "カードには「请打表（メーターを使ってください）」と明記しているため、言い値によるぼったくりを防げます。",
    "카드에 '请打表(미터기를 켜주세요)'라고 명확히 적혀 있어 흥정이나 바가지요금을 예방할 수 있습니다."
  ),
];

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const out: string[] = [];
  for (const para of text.split("\n")) {
    let line = "";
    for (const ch of Array.from(para)) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxW && line) {
        out.push(line);
        line = ch;
      } else {
        line = test;
      }
    }
    if (line) out.push(line);
  }
  return out;
}

export default function TaxiCard({ lang }: { lang: Lang }) {
  const T = (l: L) => tx(l, lang);
  const sc = useShowCard();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [last4, setLast4] = useState("");
  const [placeCat, setPlaceCat] = useState<PlaceCategory>("hotel");
  const [savedList, setSavedList] = useState<SavedPlace[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          if (typeof parsed.name === "string") setName(parsed.name);
          if (typeof parsed.address === "string") setAddress(parsed.address);
          if (typeof parsed.last4 === "string") setLast4(parsed.last4.replace(/\D/g, "").slice(0, 4));
        }
      }
      const listRaw = localStorage.getItem(SAVED_LIST_KEY);
      if (listRaw) {
        const parsedList = JSON.parse(listRaw);
        if (Array.isArray(parsedList)) setSavedList(parsedList);
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ name, address, last4 }));
    } catch {}
  }, [name, address, last4, loaded]);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(SAVED_LIST_KEY, JSON.stringify(savedList));
    } catch {}
  }, [savedList, loaded]);

  const lines = [name.trim(), address.trim()].filter(Boolean);
  const cleanLast4 = last4.replace(/\D/g, "").slice(0, 4);
  const digitParts = Array.from(cleanLast4).map((d) => ({ d, ...DIDI_DIGITS[d] }));
  const hasAddress = lines.length > 0;
  const hasInput = hasAddress || cleanLast4.length > 0;
  const convertedName = convertJpToSimplifiedZh(name);
  const convertedAddr = convertJpToSimplifiedZh(address);
  const hasJpKanjiToConvert = convertedName !== name || convertedAddr !== address;
  const didiZhLine =
    cleanLast4.length > 0
      ? `滴滴手机尾号：${cleanLast4}（${digitParts.map((x) => x.zh).join(" ")}）`
      : "";
  const didiPinyinLine =
    cleanLast4.length > 0
      ? digitParts
          .map((x) => (lang === "ja" ? `${x.pinyin}(${x.katakana})` : lang === "ko" ? `${x.pinyin}(${x.ko})` : x.pinyin))
          .join(" · ")
      : undefined;
  const cardZh = hasAddress
    ? `师傅您好！请打表（按计价器收费）送我去这个地址：\n${lines.join("\n")}${didiZhLine ? `\n${didiZhLine}` : ""}\n谢谢！`
    : `师傅您好！我的滴滴手机尾号是：\n${cleanLast4}\n（${digitParts.map((x) => x.zh).join(" · ")}）\n谢谢！`;
  const cleanEnAddr = lines
    .join(", ")
    .replace(/（/g, " (")
    .replace(/）/g, ")")
    .replace(/\s+\)/g, ")")
    .replace(/\s+/g, " ")
    .trim();
  const cardMeaning =
    lang === "zh"
      ? undefined
      : hasAddress
        ? tx(
            t4(
              `Hello driver! Please use the meter and take me to: ${cleanEnAddr}.${cleanLast4 ? ` DiDi last 4 digits: ${cleanLast4}.` : ""} Thank you!`,
              "",
              `運転手さん、こんにちは！メーターを使ってこちらまでお願いします：${lines.join(" / ")}。${cleanLast4 ? `DiDi下4桁：${cleanLast4}。` : ""}ありがとうございます！`,
              `기사님 안녕하세요! 미터기를 켜고 이 주소로 가 주세요: ${lines.join(", ")}.${cleanLast4 ? ` 디디 뒷자리: ${cleanLast4}.` : ""} 감사합니다!`
            ),
            lang
          )
        : tx(
            t4(
              `Hello driver! My DiDi phone last 4 digits are ${cleanLast4}. Thank you!`,
              "",
              `運転手さん、こんにちは！DiDiの電話番号下4桁は ${cleanLast4} です。ありがとうございます！`,
              `기사님 안녕하세요! 제 디디 휴대폰 뒷자리는 ${cleanLast4}입니다. 감사합니다!`
            ),
            lang
          );

  const saveCurrentToList = () => {
    if (!hasInput) return;
    const item: SavedPlace = {
      id: `${Date.now()}`,
      category: placeCat,
      name: name.trim() || address.trim().slice(0, 20),
      address: address.trim(),
    };
    setSavedList((prev) => [item, ...prev.filter((x) => x.name !== item.name || x.address !== item.address)].slice(0, 10));
  };

  const fillExampleHotel = () => {
    setName("上海外滩华尔道夫酒店");
    setAddress("上海市黄浦区中山东一路2号");
    setPlaceCat("hotel");
  };

  const downloadPng = () => {
    if (!hasInput) return;
    const W = 1080;
    const H = 960;
    const pad = 72;
    const maxW = W - pad * 2;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 16;
    ctx.strokeRect(8, 8, W - 16, H - 16);
    ctx.fillStyle = "#94a3b8";
    ctx.font = `600 30px Inter, "PingFang SC", sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText("请打表 · TAXI ADDRESS CARD", W / 2, 92);
    ctx.fillStyle = "#fde047";
    ctx.font = `700 62px "PingFang SC", "Hiragino Sans", "Microsoft YaHei", sans-serif`;
    const wrapped = wrapText(ctx, cardZh, maxW);
    let y = 220;
    for (const ln of wrapped) {
      ctx.fillText(ln, W / 2, y);
      y += 92;
    }
    ctx.fillStyle = "#94a3b8";
    ctx.font = `600 24px Inter, sans-serif`;
    ctx.fillText("gochinadesk.com · Offline Taxi Card", W / 2, H - 52);
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "china-taxi-address-card.png";
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Quick Presets */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500">
          <MapPin className="h-3.5 w-3.5 text-red-600" />
          {T(U.presetsTitle)}
        </div>
        <div className="mb-5 flex flex-wrap gap-2">
          {PRESET_PLACES.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => {
                setName(p.name);
                setAddress(p.address);
              }}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                name === p.name
                  ? "border-red-600 bg-red-50 text-red-700"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 hover:bg-white"
              }`}
            >
              {T(p.label)}
            </button>
          ))}
        </div>

        <div className="grid gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-800">{T(U.hotelName)}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={T(U.hotelNamePh)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-slate-900 focus:border-red-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-800">{T(U.hotelAddr)}</label>
            <textarea
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder={T(U.hotelAddrPh)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-slate-900 focus:border-red-500 focus:outline-none"
            />
          </div>

          {/* DiDi Last 4 Phone Digits Helper */}
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
            <div className="flex items-center gap-1.5 text-sm font-bold text-amber-950">
              <Hash className="h-4 w-4 text-amber-700" />
              <span>{T(U.didiDigitsTitle)}</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-amber-900">{T(U.didiDigitsSub)}</p>
            <div className="mt-2.5 flex flex-wrap items-center gap-3">
              <input
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={last4}
                onChange={(e) => setLast4(e.target.value.replace(/\D/g, "").slice(0, 4))}
                placeholder={T(U.didiDigitsPh)}
                aria-label={T(U.didiDigitsTitle)}
                className="min-h-[44px] w-36 rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-center font-mono text-xl font-bold tracking-[0.25em] text-slate-900 focus:border-red-500 focus:outline-none"
              />
              {digitParts.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {digitParts.map((item, idx) => (
                    <div
                      key={`${item.d}-${idx}`}
                      className="flex min-w-[58px] flex-col items-center rounded-lg border border-amber-300 bg-slate-900 px-2.5 py-1.5 text-center"
                    >
                      <span className="text-lg font-extrabold leading-none text-amber-300">
                        {item.d} · {item.zh}
                      </span>
                      <span className="mt-1 text-[11px] font-semibold text-slate-200">{item.pinyin}</span>
                      {lang === "ja" && <span className="text-[10px] text-amber-200">{item.katakana}</span>}
                      {lang === "ko" && <span className="text-[10px] text-amber-200">{item.ko}</span>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Auto-detect Japanese Kanji / Shinjitai and offer 1-click Simplified Chinese conversion */}
        {hasJpKanjiToConvert && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-2.5 text-xs text-sky-950">
            <div className="flex items-start gap-2">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
              <div>
                <div className="font-bold">
                  {tx(
                    t4(
                      "Japanese / Traditional Kanji detected — convert to Simplified Chinese?",
                      "检测到日文汉字/繁体字，是否一键转为简体中文？",
                      "日本の漢字（駅・広州・東・外灘・空港など）を検出しました",
                      "일본어 한자/번체자가 감지되었습니다 — 중국어 간체로 변환할까요?"
                    ),
                    lang
                  )}
                </div>
                <div className="mt-0.5 text-sky-800">
                  {convertedName} {convertedAddr ? ` / ${convertedAddr}` : ""}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setName(convertedName);
                setAddress(convertedAddr);
              }}
              className="shrink-0 rounded-lg bg-sky-700 px-3 py-1.5 font-semibold text-white hover:bg-sky-800"
            >
              {tx(t4("Convert to Simplified Chinese", "一键转简体", "簡体字に変換する", "간체자로 변환"), lang)}
            </button>
          </div>
        )}

        {/* Quick Copy Guide from Booking / Trip.com / Agoda */}
        <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
          <div className="font-bold text-slate-800">
            📋{" "}
            {tx(
              t4(
                "How to copy your hotel's Chinese address (Trip.com / Booking.com / Agoda):",
                "如何从预订软件一键复制酒店中文地址：",
                "Trip.com・Booking.com・Agodaから中国語住所をコピーする方法：",
                "트립닷컴 · 부킹닷컴 · 아고다에서 호텔 중국어 주소 복사하는 법:"
              ),
              lang
            )}
          </div>
          <ol className="mt-1 list-decimal space-y-0.5 pl-4">
            <li>
              {tx(
                t4(
                  "Trip.com: Open My Bookings → tap the hotel → tap 'Show to Driver' or copy the Chinese address directly.",
                  "Trip.com：打开订单详情 → 直接复制酒店中文名与地址。",
                  "Trip.com：予約詳細を開く → ホテル名の横にある「現地の住所／運転手に見せる」から中国語住所をコピー。",
                  "트립닷컴: 예약 상세 → '기사님께 보여주기' 또는 중국어 주소 복사 버튼 클릭."
                ),
                lang
              )}
            </li>
            <li>
              {tx(
                t4(
                  "Booking.com / Agoda: Open Booking Confirmation → tap 'Show address in local language' → copy & paste above.",
                  "Booking.com / Agoda：打开预订确认页 → 点击「以当地语言显示地址」→ 复制粘贴到上方。",
                  "Booking.com・Agoda：予約確認画面で「現地語で住所を表示」をタップ → 中国語をそのまま上に貼り付け（日本の漢字が混ざっても自動で簡体字に変換できます）。",
                  "부킹닷컴·아고다: 예약 확인서에서 '현지 언어로 주소 보기' 선택 → 위 입력창에 붙여넣기."
                ),
                lang
              )}
            </li>
          </ol>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>{T(U.savedHint)}</span>
          <div className="flex flex-wrap items-center gap-2">
            {hasInput && (
              <>
                <select
                  value={placeCat}
                  onChange={(e) => setPlaceCat(e.target.value as PlaceCategory)}
                  aria-label="Category"
                  className="min-h-[36px] rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-700"
                >
                  {PLACE_CATS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {T(c.label)}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={saveCurrentToList}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700 hover:bg-emerald-100"
                >
                  <BookmarkPlus className="h-3.5 w-3.5" /> {T(U.saveToList)}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setName("");
                    setAddress("");
                  }}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2 py-1 font-semibold text-slate-600 hover:bg-slate-100 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" /> {T(U.clear)}
                </button>
              </>
            )}
          </div>
        </div>

        {savedList.length > 0 && (
          <div className="mt-4 border-t border-slate-100 pt-4">
            <div className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">{T(U.savedListTitle)}</div>
            <div className="flex flex-wrap gap-2">
              {savedList.map((item) => {
                const catObj = PLACE_CATS.find((c) => c.id === item.category) ?? PLACE_CATS[0];
                return (
                  <div
                    key={item.id}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs"
                  >
                    <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-bold text-slate-700">
                      {T(catObj.label)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setName(item.name);
                        setAddress(item.address);
                        if (item.category) setPlaceCat(item.category);
                      }}
                      className="font-semibold text-slate-800 hover:text-red-600"
                    >
                      {item.name}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSavedList((prev) => prev.filter((x) => x.id !== item.id))}
                      aria-label="Remove saved place"
                      className="flex h-6 w-6 items-center justify-center rounded text-slate-400 hover:bg-slate-200 hover:text-red-600"
                    >
                      ×
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Live Preview */}
      <section>
        <div className="mb-2 text-sm font-bold text-slate-700">{T(hasInput ? U.preview : U.previewEmpty)}</div>
        {!hasInput ? (
          <div className="space-y-3">
            <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-600">
              <p>{T(U.emptyPreview)}</p>
              <button
                type="button"
                onClick={fillExampleHotel}
                className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-red-400 hover:text-red-700"
              >
                <Sparkles className="h-3.5 w-3.5 text-red-600" />
                {tx(
                  t4(
                    "Try example hotel (Waldorf Astoria Shanghai)",
                    "填入示例酒店（上海外滩华尔道夫酒店）",
                    "サンプルホテルで試す（ウォルドーフ上海）",
                    "예시 호텔로 테스트 (상하이 월도프 아스토리아)"
                  ),
                  lang
                )}
              </button>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                disabled
                className="inline-flex min-h-[44px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-slate-200 px-5 py-3 text-sm font-semibold text-slate-500"
              >
                <Maximize2 className="h-5 w-5" /> {T(U.showFull)}
              </button>
              <SaveCardButton lang={lang} onSave={downloadPng} disabled className="w-full !min-h-[44px]" />
            </div>
          </div>
        ) : (
          <>
            <div
              onClick={() => sc.show({ zh: cardZh, pinyin: didiPinyinLine, meaning: cardMeaning, theme: "dark" })}
              className="cursor-pointer whitespace-pre-line rounded-xl border-4 border-amber-400 bg-slate-900 p-6 text-2xl font-bold leading-snug text-amber-300 transition hover:bg-slate-800 sm:text-3xl"
            >
              {cardZh}
              {didiPinyinLine && (
                <div className="mt-3 text-sm font-semibold tracking-wide text-slate-300">
                  🔊 {didiPinyinLine}
                </div>
              )}
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => sc.show({ zh: cardZh, pinyin: didiPinyinLine, meaning: cardMeaning, theme: "dark" })}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-3.5 text-base font-semibold text-white hover:bg-red-700"
              >
                <Maximize2 className="h-5 w-5" /> {T(U.showFull)}
              </button>
              <SaveCardButton lang={lang} onSave={downloadPng} className="w-full !min-h-[48px] !py-3.5 !text-base" />
            </div>
          </>
        )}
      </section>

      {/* DiDi 2026 Real-World Pitfalls */}
      <section className="rounded-xl border border-amber-200 bg-amber-50/70 p-5 text-sm text-amber-950">
        <h3 className="mb-2.5 flex items-center gap-2 font-bold text-amber-950">
          <Car className="h-4 w-4 text-amber-700" />
          <span>{T(U.didiPitfallsTitle)}</span>
        </h3>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed">
          {DIDI_PITFALLS.map((tip) => (
            <li key={tip.en}>{T(tip)}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl bg-slate-50 p-5 text-sm text-slate-700">
        <h3 className="mb-2 font-bold text-slate-900">{T(U.tipsTitle)}</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          {TIPS.map((tip) => (
            <li key={tip.en}>{T(tip)}</li>
          ))}
        </ul>
      </section>

      <ShowCard content={sc.content} close={sc.close} lang={lang} />
    </div>
  );
}
