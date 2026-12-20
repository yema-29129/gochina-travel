"use client";

import { useEffect, useState } from "react";
import {
  Maximize2,
  Phone,
  Pill,
  ShieldAlert,
  Car,
  Building2,
  TrainFront,
  Banknote,
  Hospital,
  UserRound,
  ShoppingBag,
  Bath,
  Leaf,
  MessageSquareText,
  Copy,
  Check,
} from "lucide-react";
import { Lang, L, t4, tx } from "@/lib/i18n";
import { downloadShowCardPng, ShowCard, useShowCard } from "@/components/ShowCard";
import { SaveCardButton } from "@/components/SaveCardButton";
import { AffiliateBox } from "@/components/AffiliateBox";

interface PharmacyRow {
  id: string;
  symptom: L;
  familiar: L;
  zh: string;
  pinyin: string;
  safety: L;
}

const PHARMACY_ROWS: PharmacyRow[] = [
  {
    id: "ibuprofen",
    symptom: t4(
      "Fever / Headache / Pain",
      "发烧 / 头痛 / 止痛",
      "発熱・頭痛・鎮痛",
      "발열 · 두통 · 진통",
    ),
    familiar: t4("Advil / Motrin", "布洛芬（芬必得/Advil）", "イブ・バファリン（イブプロフェン）", "부루펜 / 이지엔6 (이부프로펜)"),
    zh: "💊 药师您好，我想买非处方退烧止痛药：【布洛芬缓释胶囊（如芬必得）】或【布洛芬片】",
    pinyin: "Yàoshī nínhǎo, wǒ xiǎng mǎi Bùluòfēn (Ibuprofen).",
    safety: t4(
      "Active ingredient: Ibuprofen (0.2 g or 0.3 g). Ask the pharmacist for the exact dosage per tablet.",
      "有效成分：布洛芬（0.2g 或 0.3g）。请向药师确认每粒/每片的具体服用剂量。",
      "有効成分：イブプロフェン（0.2g または 0.3g）。1回の服用量は必ず薬剤師に確認してください。",
      "유효 성분: 이부프로펜(0.2g 또는 0.3g). 1회 복용량은 약사에게 꼭 확인하세요.",
    ),
  },
  {
    id: "acetaminophen",
    symptom: t4(
      "Cold, Fever & Pain Relief (Stomach-gentle)",
      "发烧 / 感冒疼痛（不伤胃）",
      "発熱・風邪の痛み（胃に優しい）",
      "발열 · 감기 몸살 (위에 부담 적음)",
    ),
    familiar: t4("Tylenol / Panadol", "泰诺林 / 扑热息痛", "カロナール・タイレノール", "타이레놀 (아세트아미노펜)"),
    zh: "💊 药师您好，我想买纯【对乙酰氨基酚片（如泰诺林）】（注：仅需单一成分，不要含伪麻黄碱的复方感冒药）",
    pinyin: "Yàoshī nínhǎo, wǒ xiǎng mǎi chún Duìyǐxiān ānjīfēn piàn (Tàinuòlín).",
    safety: t4(
      "Active ingredient: Acetaminophen / Paracetamol. Note: Compound cold medicines containing pseudoephedrine require passport registration; plain acetaminophen does not.",
      "有效成分：对乙酰氨基酚（扑热息痛）。注意：购买含伪麻黄碱的复方感冒药需要登记护照；纯对乙酰氨基酚不需要。",
      "有効成分：アセトアミノフェン。プソイドエフェドリン配合の総合感冒薬はパスポート提示が必要ですが、単剤なら不要です。",
      "유효 성분: 아세트아미노펜. 슈도에페드린 함유 복합 감기약은 여권 등록이 필요하지만, 단일 성분 제품은 필요 없습니다.",
    ),
  },
  {
    id: "diarrhea",
    symptom: t4(
      "Traveler's Diarrhea (Upset Stomach)",
      "水土不服 / 腹泻拉肚子",
      "お腹の調子・下痢・食あたり",
      "물갈이 · 설사 · 배탈",
    ),
    familiar: t4("Smecta / Imodium", "思密达 / 蒙脱石散", "スメクタ・下痢止め", "스멕타 / 포타겔 (지사제)"),
    zh: "💊 药师您好，我吃坏肚子腹泻了，想买：【蒙脱石散（思密达）】和【口服补液盐 III（防脱水电解质）】",
    pinyin: "Wǒ fùxiè le, xiǎng mǎi Méngtuōshísǎn hé Kǒufú bǔyèyán sān.",
    safety: t4(
      "Active ingredients: Montmorillonite Powder (mix 1 sachet in 50 ml warm water) + Oral Rehydration Salts III.",
      "有效成分：蒙脱石散（1 袋用 50 毫升微温水冲服）+ 口服补液盐 III（防脱水电解质）。",
      "有効成分：モンモリロナイト散（1包を50mlのぬるま湯に溶かして服用）＋経口補水塩III（脱水予防）。",
      "유효 성분: 몬모릴로나이트 산제(1포를 미지근한 물 50ml에 타서 복용) + 경구수액염 III(탈수 방지).",
    ),
  },
  {
    id: "heartburn",
    symptom: t4(
      "Heartburn / Acid Reflux / Spicy Stomach",
      "胃酸 / 烧心 / 吃辣胃痛",
      "胃もたれ・胸やけ・辛い料理での胃痛",
      "속쓰림 · 위산 역류 · 매운 음식 복통",
    ),
    familiar: t4("Tums / Prilosec", "达喜 / 奥美拉唑", "ガスター・胃薬", "겔포스 / 알마겔 / 개비스콘"),
    zh: "💊 药师您好，吃辣后胃酸烧心胃痛，想买：【铝碳酸镁咀嚼片（达喜）】或【奥美拉唑肠溶胶囊】",
    pinyin: "Wǒ wèisuān wèitòng, xiǎng mǎi Dáxǐ huò Àoměilāzuò.",
    safety: t4(
      "Active ingredients: Hydrotalcite chewable tablets (fast antacid relief) or Omeprazole enteric capsules.",
      "有效成分：铝碳酸镁咀嚼片（快速抗酸缓解）或奥美拉唑肠溶胶囊。",
      "有効成分：ハイドロタルサイトチュアブル錠（速効制酸）またはオメプラゾール腸溶カプセル。",
      "유효 성분: 히드로탈시트 츄어블정(빠른 제산 효과) 또는 오메프라졸 장용 캡슐.",
    ),
  },
  {
    id: "allergy",
    symptom: t4(
      "Skin Rash / Hay Fever / Hives",
      "皮肤起疹子 / 过敏 / 花粉症",
      "発疹・アレルギー・花粉症・じんましん",
      "피부 발진 · 알레르기 · 꽃가루 · 두드러기",
    ),
    familiar: t4("Claritin / Zyrtec", "开瑞坦 / 西替利嗪", "クラリチン・アレジオン", "지르텍 / 클라리틴 (항히스타민제)"),
    zh: "💊 药师您好，我过敏起疹子/打喷嚏，想买抗过敏药：【氯雷他定片（开瑞坦）】或【盐酸西替利嗪片】",
    pinyin: "Wǒ guòmǐn le, xiǎng mǎi Lǜléitādìng piàn huò Xītìlìqín piàn.",
    safety: t4(
      "Active ingredients: Loratadine (10 mg, non-drowsy) or Cetirizine hydrochloride.",
      "有效成分：氯雷他定（10mg，不易嗜睡）或盐酸西替利嗪。",
      "有効成分：ロラタジン（10mg・眠くなりにくい）またはセチリジン塩酸塩。",
      "유효 성분: 로라타딘(10mg, 졸음 적음) 또는 세티리진 염산염.",
    ),
  },
  {
    id: "motion",
    symptom: t4(
      "Motion Sickness (Bus / Boat)",
      "晕车 / 晕船",
      "乗り物酔い（バス・船）",
      "멀미 (버스 · 배)",
    ),
    familiar: t4("Dramamine", "晕车药 / 晕车贴", "アネロン・酔い止め", "키미테 / 멀미약 (드라마민)"),
    zh: "💊 药师您好，我晕车/晕船，想买：【茶苯海明片（乘晕宁）】或晕车贴",
    pinyin: "Wǒ yūnchē, xiǎng mǎi Cháběnhǎimíng piàn huò yūnchētiē.",
    safety: t4(
      "Active ingredient: Dimenhydrinate. Take 30 minutes before winding mountain bus rides (e.g. Zhangjiajie or Sichuan).",
      "有效成分：茶苯海明。在乘坐张家界、四川等山路大巴前 30 分钟服用。",
      "有効成分：ジメンヒドリナート。張家界や四川省などの山道バスに乗る30分前に服用してください。",
      "유효 성분: 디멘히드리네이트. 장가계·쓰촨 등 굽이진 산길 버스를 타기 30분 전에 복용하세요.",
    ),
  },
  {
    id: "wound",
    symptom: t4(
      "Blisters / Cuts / Sprained Ankle",
      "水泡 / 割伤 / 扭伤脚踝",
      "靴擦れ・切り傷・足首のねんざ",
      "물집 · 베인 상처 · 발목 삠",
    ),
    familiar: t4("Band-Aids / Iodine / Patch", "创可贴 / 碘伏 / 贴膏", "絆創膏・消毒・湿布", "대일밴드 / 습윤밴드 · 빨간약 · 파스"),
    zh: "🩹 药师您好，我想买：【防水创可贴】、【碘伏消毒棉签】和扭伤消肿贴膏",
    pinyin: "Wǒ xiǎng mǎi fángshuǐ chuāngkětiē, diǎnfú miánqiān hé xiāozhǒng tiēgāo.",
    safety: t4(
      "Waterproof bandages + Povidone-iodine swabs (twist/snap the colored ring tip so iodine flows down to the opposite cotton head) + anti-swelling patch.",
      "防水创可贴 + 碘伏棉签（掰断带色环的一端，让碘伏流向另一端棉头）+ 扭伤消肿贴膏。",
      "防水絆創膏＋ヨード消毒綿棒（色リング側を折ると反対側の綿先に消毒液が染み出します）＋湿布薬。",
      "방수 밴드 + 포비돈 요오드 면봉(색깔 띠 부분을 꺾으면 반대쪽 솜으로 소독약이 흘러내립니다) + 파스.",
    ),
  },
];

const EMERGENCY_NUMBERS: { num: string; name: L; note: L; cls: string }[] = [
  {
    num: "110",
    name: t4("Police", "报警电话", "警察", "경찰 신고"),
    note: t4(
      "24/7. Say “English” in major cities for translation.",
      "24 小时。大城市说 “English” 可转英文协助。",
      "24時間対応。主要都市では「Japanese / English」と伝えると通訳に繋がります。",
      "24시간 운영. 대도시에서는 “Korean(한국어)” 또는 “English”라고 말하면 통역 지원을 시도할 수 있습니다.",
    ),
    cls: "border-blue-200 bg-blue-50 text-blue-900",
  },
  {
    num: "120",
    name: t4("Ambulance", "急救电话", "救急車", "구급차"),
    note: t4(
      "Medical emergency. Ask a local or hotel staff to give your exact Chinese address.",
      "医疗急救。请当地人或酒店员工帮忙报出准确中文地址。",
      "急病・ケガの際に。正確な中国語住所を伝えるため、周囲の人やホテルスタッフに協力を仰ぎましょう。",
      "응급 의료 상황. 정확한 중국어 주소를 전달할 수 있도록 주변 현지인이나 호텔 직원에게 도움을 요청하세요.",
    ),
    cls: "border-red-200 bg-red-50 text-red-900",
  },
  {
    num: "119",
    name: t4("Fire", "火警电话", "消防・火災", "화재 신고"),
    note: t4(
      "Fire & rescue services.",
      "火灾与应急救援。",
      "火災・レスキュー対応。",
      "화재 및 긴급 구조 신고.",
    ),
    cls: "border-orange-200 bg-orange-50 text-orange-900",
  },
  {
    num: "12345",
    name: t4("City Service Hotline", "政务便民热线", "市民サービス窓口", "시정 민원·관광 핫라인"),
    note: t4(
      "English tourist support, lost items, taxi & hotel complaints.",
      "提供英语旅游协助、失物求助、出租车与酒店投诉。",
      "多言語での観光相談、忘れ物、タクシーやホテルのトラブル相談に対応。",
      "대도시 기준 한국어(Korean) 또는 영어 관광 안내, 분실물, 택시·호텔 불편 신고 지원.",
    ),
    cls: "border-emerald-200 bg-emerald-50 text-emerald-900",
  },
  {
    num: "12367",
    name: t4("Immigration (NIA)", "国家移民管理局热线", "出入国管理局（NIA）", "국가이민관리국 핫라인"),
    note: t4(
      "24/7 multilingual. Visa-free, 240h transit & hotel registration help.",
      "24 小时多语种。免签、240 小时过境及酒店登记政策协助。",
      "24時間多言語対応。ビザ免除・240時間トランジット・ホテル宿泊登録の相談に。",
      "24시간 다국어 지원(한국어·영어 선택 가능). 30일 무비자 및 호텔 투숙 등록 공식 안내.",
    ),
    cls: "border-violet-200 bg-violet-50 text-violet-900",
  },
];

const TAXI_STORAGE_KEY = "gochina-taxi-address";
const TRAIN_STORAGE_KEY = "gochina-rescue-train";

const U = {
  pharmTitle: t4(
    "Pharmacy Symptom-to-Chinese-Drug Lookup",
    "药店“症状查中文通用药名”查询器",
    "薬局でそのまま見せられる「症状別・中国語薬名」リスト",
    "약국에서 바로 보여주는 '증상별 중국어 약 이름' 찾기",
  ),
  pharmIntro: t4(
    "Walk into any street pharmacy with a green cross sign (大药房). Tap your symptom to show the pharmacist the standard Chinese OTC generic drug name full screen.",
    "走进街边亮着绿十字灯的大药房。点击你的症状，向药师全屏展示中国标准非处方药（OTC）中文通用名。",
    "緑の十字マークが目印の街の薬局（大药房）で、症状をタップして薬剤師に市販薬の中国語一般名を全画面提示できます。",
    "초록 십자가 간판의 동네 약국(大药房)에서 증상을 탭하면 약사에게 중국 표준 일반의약품 이름을 전체 화면으로 보여줄 수 있습니다.",
  ),
  tapShow: t4("Tap to show full screen", "点击全屏展示", "タップして全画面表示", "탭하여 전체 화면 보기"),
  cardsTitle: t4(
    "10 Street Rescue Full-Screen Cards",
    "10 张高频街头救场全屏卡",
    "10枚の街中レスキュー全画面カード",
    "10가지 거리 생존 전체화면 카드",
  ),
  cardsIntro: t4(
    "Screen stays awake while a card is open. Fill in your hotel address or train number below, or one-tap copy Mandarin chat messages.",
    "卡片打开时屏幕会保持常亮。在下方填入酒店地址或车次，点击全屏展示或一键复制中文。",
    "カード表示中は画面が常時点灯します。ホテル住所や列車番号を入力して全画面表示またはワンタップコピー。",
    "카드가 열려 있는 동안 화면이 꺼지지 않습니다. 호텔 주소·열차 번호를 입력하거나 중국어 문구를 원탭 복사하세요.",
  ),
  hotelPh: t4(
    "Paste hotel Chinese name & address (e.g. 北京王府井希尔顿酒店，王府井东街8号)",
    "粘贴酒店中文名和地址（例如：北京王府井希尔顿酒店，王府井东街8号）",
    "ホテルの中国語名・住所を貼り付け（例：北京王府井希尔顿酒店，王府井东街8号）",
    "호텔 중국어 이름과 주소를 붙여넣으세요 (예: 北京王府井希尔顿酒店，王府井东街8号)",
  ),
  trainPh: t4("Train number (e.g. G123)", "车次（例如：G123）", "列車番号（例：G123）", "열차 번호 (예: G123)"),
  showFull: t4("Show full screen", "全屏展示", "全画面表示", "전체 화면"),
  copyText: t4("Copy Chinese", "一键复制中文", "中国語コピー", "중국어 복사"),
  copiedText: t4("Copied!", "已复制！", "コピー済！", "복사됨!"),
  emergTitle: t4(
    "Emergency & Official Hotlines (Tap to Call)",
    "紧急与官方求助电话（点击拨打）",
    "緊急・公式ホットライン（タップで発信）",
    "긴급 및 공식 핫라인 (탭하여 전화 걸기)",
  ),
};

export default function RescueCards({ lang }: { lang: Lang }) {
  const T = (l: L) => tx(l, lang);
  const sc = useShowCard();
  const [hotelAddr, setHotelAddr] = useState("");
  const [trainNo, setTrainNo] = useState("G123");
  const [loaded, setLoaded] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard
      ?.writeText(text)
      .then(() => {
        setCopiedId(id);
        setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
      })
      .catch(() => {});
  };

  useEffect(() => {
    try {
      const savedTaxi = localStorage.getItem(TAXI_STORAGE_KEY);
      if (savedTaxi) {
        try {
          const parsed = JSON.parse(savedTaxi);
          if (parsed && (parsed.name || parsed.address)) {
            setHotelAddr([parsed.name, parsed.address].filter(Boolean).join("，"));
          } else if (typeof parsed === "string") {
            setHotelAddr(parsed);
          }
        } catch {
          setHotelAddr(savedTaxi);
        }
      }
      const savedTrain = localStorage.getItem(TRAIN_STORAGE_KEY);
      if (savedTrain) setTrainNo(savedTrain);
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(TRAIN_STORAGE_KEY, trainNo);
    } catch {}
  }, [trainNo, loaded]);

  const trimmedHotel = hotelAddr.trim();
  const addrDisplay = trimmedHotel || "（请在此输入或粘贴酒店中文地址）";
  const addrMeaningEn = trimmedHotel || "(enter or paste your hotel's Chinese address above)";
  const addrMeaningJa = trimmedHotel || "（上にホテルの中国語住所を入力）";
  const addrMeaningKo = trimmedHotel || "(위에 호텔 중국어 주소를 입력하세요)";
  const trainDisplay = trainNo.trim().toUpperCase() || "G123";

  const rescueCards = [
    {
      id: "taxi",
      Icon: Car,
      accent: "bg-amber-50 border-amber-300 text-amber-900",
      title: t4(
        "1. Taxi Meter & Hotel Address Card",
        "1. 出租车防宰打表地址卡",
        "1. タクシー「メーター使用＆ホテル住所」カード",
        "1. 택시 미터기 요청 및 호텔 주소 카드",
      ),
      desc: t4(
        "Paste your hotel's Chinese name and address from Trip.com. Tells the driver clearly to use the meter.",
        "从 Trip.com 复制酒店中文名和地址粘贴进去，明确请司机按计价器打表收费。",
        "Trip.com等からホテルの中国語住所を貼り付けて提示。メーター利用をはっきり伝えられます。",
        "트립닷컴 등에서 호텔 중국어 이름과 주소를 복사해 붙여넣으세요. 기사님께 미터기 사용을 명확히 요청합니다.",
      ),
      zh: `师傅您好！请打表（按计价器收费）送我去这个地址：\n【${addrDisplay}】\n谢谢！`,
      pinyin: "Shīfu nínhǎo! Qǐng dǎbiǎo sòng wǒ qù zhège dìzhǐ, xièxie!",
      meaning: t4(
        `Hello driver! Please use the meter and take me to this address: ${addrMeaningEn}. Thank you!`,
        `师傅您好！请打表送我去这个地址：${addrDisplay}。谢谢！`,
        `運転手さんこんにちは！メーターを使ってこの住所までお願いします：${addrMeaningJa}。ありがとうございます！`,
        `기사님 안녕하세요! 미터기를 켜고 이 주소로 가 주세요: ${addrMeaningKo}. 감사합니다!`,
      ),
      hasInput: "hotel" as const,
    },
    {
      id: "hotel",
      Icon: Building2,
      accent: "bg-indigo-50 border-indigo-200 text-indigo-900",
      title: t4(
        "2. Hotel Visa-Free Check-in & 12367 Card",
        "2. 酒店前台免签入住与 12367 协助卡",
        "2. ホテルフロント「ビザ免除チェックイン＆12367案内」カード",
        "2. 호텔 프런트 무비자 체크인 및 12367 안내 카드",
      ),
      desc: t4(
        "For small-city front desks that look for a paper visa sticker and don't know how to register visa-free entry.",
        "用于小城市酒店前台找不到纸质签证贴纸、不知道如何录入免签入境信息时。",
        "地方ホテルで紙のビザを探され、ビザ免除入国の登録方法が分からないスタッフにそのまま見せて解決。",
        "지방 호텔 프런트에서 종이 비자 스티커를 찾으며 무비자 입국 등록 방법을 모를 때 보여주세요.",
      ),
      zh: "前台您好！我持外国护照享受中国【免签政策 / 240小时过境免签】合法入境，因此护照上没有纸质签证页，只有【椭圆形入境验讫章】或临时入境许可贴纸。\n如系统录入不清楚类型，请免费拨打国家移民管理局热线【12367】，由官方人员直接指导录入，谢谢配合！",
      pinyin: "Wǒ shì miǎnqiān héfǎ rùjìng, qǐng chá kàn rùjìngzhāng huò bōdǎ 12367.",
      meaning: t4(
        "Hello reception! I entered China legally under visa-free / 240-hour transit policy, so there is no paper visa page — only the oval entry stamp or temporary entry permit sticker. If your system needs help with the visa type, please call the free NIA hotline 12367 for official guidance. Thank you!",
        "前台您好！我是免签/240 小时过境免签合法入境，护照上只有椭圆入境章或临时入境许可。如录入有疑问请拨打 12367 咨询。",
        "フロントの方へ：私は中国のビザ免除／240時間トランジット免除で正規に入国しているため、紙のビザはなく楕円形の入国スタンプ（または一時入国許可シール）のみです。登録区分が不明な場合は無料の国家移民管理局ホットライン「12367」にお問い合わせください。",
        "프런트 직원분께: 저는 중국 무비자 / 240시간 경유 무비자로 합법 입국하여 여권에 종이 비자가 없고 타원형 입국 도장(또는 임시 입국 허가 스티커)만 있습니다. 시스템 입력 구분이 불확실할 경우 국가이민관리국 무료 핫라인 12367로 문의해 주세요.",
      ),
    },
    {
      id: "hsr",
      Icon: TrainFront,
      accent: "bg-emerald-50 border-emerald-200 text-emerald-900",
      title: t4(
        "3. High-Speed Rail Manual Gate Card",
        "3. 高铁站人工检票口问路卡",
        "3. 高速鉄道「有人改札＆乗場」確認カード",
        "3. 고속철도 유인 개찰구 및 탑승구 문의 카드",
      ),
      desc: t4(
        "Enter your train number to ask staff which gate to go to and where the manual passport lane is.",
        "输入你的车次，直接向工作人员询问检票口编号和外国护照人工通道位置。",
        "列車番号を入力して駅員に見せるだけで、搭乗ゲート番号と外国パスポート用の有人改札を案内してもらえます。",
        "열차 번호를 입력해 역무원에게 보여주면 탑승구 번호와 외국인 여권용 유인 개찰구 위치를 바로 안내받을 수 있습니다.",
      ),
      zh: `工作人员您好！我持外国护照已买好电子客票，请问我的车次【${trainDisplay}】在几号检票口？人工通道在哪里？谢谢！`,
      pinyin: `Gōngzuò rényuán nínhǎo! Qǐngwèn ${trainDisplay} zài jǐ hào jiǎnpiàokǒu? Réngōng tōngdào zài nǎlǐ?`,
      meaning: t4(
        `Hello staff! I hold a foreign passport with an e-ticket. Which check-in gate is train ${trainDisplay}, and where is the manual passport lane? Thank you!`,
        `工作人员您好！我持外国护照已买电子票，请问 ${trainDisplay} 在几号检票口？人工通道在哪里？`,
        `係員さんこんにちは！外国パスポートで電子チケットを購入済みです。列車「${trainDisplay}」は何番改札ですか？有人レーンはどこでしょうか？`,
        `직원분 안녕하세요! 외국인 여권으로 전자 승차권을 예매했습니다. ${trainDisplay} 열차는 몇 번 개찰구인가요? 유인 통로는 어디에 있나요?`,
      ),
      hasInput: "train" as const,
    },
    {
      id: "cash",
      Icon: Banknote,
      accent: "bg-sky-50 border-sky-200 text-sky-900",
      title: t4(
        "4. Personal QR Code / Cash Help Card",
        "4. 个人收款码换现金帮忙卡",
        "4. 個人QRコード非対応時の「現金払い・立替お願い」カード",
        "4. 개인 QR코드 결제 불가 시 현금 결제·대납 요청 카드",
      ),
      desc: t4(
        "Foreign cards in Alipay/WeChat cannot pay personal QR codes at small street stalls. Ask to pay cash or trade cash.",
        "外卡绑支付宝/微信无法扫小摊的个人收款码。请摊主收现金，或请旁人收现金帮忙代付。",
        "屋台などの個人用QRコードは海外カード紐づけのAlipay/WeChatで決済できません。現金払いや周囲の方への立替相談に使えます。",
        "노점의 개인 QR코드는 해외 카드를 연동한 알리페이/위챗페이로 결제할 수 없습니다. 현금 결제나 주변 분께 대납을 정중히 요청할 때 보여주세요.",
      ),
      zh: "您好！外国银行卡绑支付宝无法扫“个人收款码”，但我有人民币现金，或者我把现金给您、请您帮我代付一下可以吗？万分感谢！",
      pinyin: "Nínhǎo! Wàikǎ wúfǎ sǎo gèrén shōukuǎnmǎ, wǒ gěi nín xiànjīn, qǐng bāng wǒ dàifù kěyǐ ma? Xièxie!",
      meaning: t4(
        "Hello! Foreign cards linked to Alipay cannot scan personal QR codes, but I have RMB cash — could I pay in cash, or give you cash if you help me pay by QR? Thank you so much!",
        "您好！外卡绑支付宝扫不了个人码，我有人民币现金，可以付现金或给您现金请您帮忙代付吗？非常感谢！",
        "こんにちは！海外カード連携のAlipayでは個人用QRコードを読み取れません。人民元の現金がありますので、現金でお支払いするか、現金をお渡しして代理決済をお願いできますか？本当にありがとうございます！",
        "안녕하세요! 해외 카드가 연동된 알리페이로는 개인 QR코드를 결제할 수 없습니다. 위안화 현금이 있는데, 현금으로 결제하거나 현금을 드리고 대신 결제해 주실 수 있을까요? 정말 감사합니다!",
      ),
    },
    {
      id: "hospital",
      Icon: Hospital,
      accent: "bg-rose-50 border-rose-300 text-rose-900",
      title: t4(
        "5. Emergency Hospital International Dept Card",
        "5. 紧急送医三甲医院国际部卡",
        "5. 緊急受診「総合病院・国際医療部」搬送カード",
        "5. 응급 병원(3갑 병원 국제진료부) 이송 요청 카드",
      ),
      desc: t4(
        "Show to a passerby, hotel staff or taxi driver if you suddenly feel very unwell and need an English-speaking doctor.",
        "突发身体不适需要英语医生时，出示给路人、酒店员工或出租车司机。",
        "急な体調不良で外国語対応の病院へ行きたいとき、通行人・ホテルスタッフ・タクシー運転手に提示してください。",
        "갑자기 몸이 많이 아파 외국어 진료가 가능한 병원에 가야 할 때 주변인, 호텔 직원, 택시 기사에게 보여주세요.",
      ),
      zh: "🚨 紧急求助！我是外国游客身体突发不适，请帮我打车送往最近公立三甲医院的【国际医疗部 / 特需门诊】或拨打 120，谢谢！",
      pinyin: "Jǐnjí qiúzhù! Qǐng sòng wǒ qù sānjiǎ yīyuàn guójì yīliáobù huò bōdǎ 120, xièxie!",
      meaning: t4(
        "EMERGENCY! I am a foreign tourist feeling suddenly unwell. Please help me get a taxi to the International Medical Department of the nearest Grade-A public hospital, or call 120. Thank you!",
        "紧急求助！我是外国游客身体突发不适，请帮我打车送往最近公立三甲医院国际医疗部/特需门诊，或拨打 120，谢谢！",
        "緊急のお願いです！外国人旅行者ですが急に体調が悪くなりました。最寄りの公立総合病院（三甲医院）の国際医療部へタクシーを呼んでいただくか、120番へ通報をお願いします！",
        "긴급 도움 요청! 외국인 여행자인데 갑자기 몸이 매우 안 좋습니다. 가장 가까운 공립 3갑 병원의 국제진료부로 택시를 불러 주시거나 120에 신고해 주세요. 감사합니다!",
      ),
    },
    {
      id: "asian-no-chinese",
      Icon: UserRound,
      accent: "bg-violet-50 border-violet-300 text-violet-900",
      title: t4(
        "6. Ethnic Chinese / Asian — Don't Speak Chinese Card",
        "6. 华裔/亚裔不会说中文说明卡",
        "6. 日本人・中国語が話せない説明カード",
        "6. 한국인·중국어 불가 안내 카드",
      ),
      desc: t4(
        "Prevents awkward misunderstandings when locals assume you speak Mandarin fluently.",
        "避免当地人误以为你会流利中文而产生沟通尴尬，礼貌引导使用翻译软件。",
        "中国語が話せると誤解されたときに、翻訳アプリでの会話を丁寧にお願いできます。",
        "현지인이 중국어를 할 줄 안다고 오해할 때 한국인임을 밝히고 번역기 소통을 요청합니다.",
      ),
      zh:
        lang === "ko"
          ? "我是韩国人，不会说中文，请用翻译软件沟通，谢谢！"
          : lang === "ja"
            ? "我是日本人，不会说中文，请用翻译软件沟通，谢谢！"
            : "我是华裔/亚裔，但不会说中文，请用翻译软件沟通，谢谢！",
      pinyin:
        lang === "ko"
          ? "Wǒ shì Hánguórén, bù huì shuō Zhōngwén, qǐng yòng fānyì ruǎnjiàn gōutōng, xièxie!"
          : lang === "ja"
            ? "Wǒ shì Rìběnrén, bù huì shuō Zhōngwén, qǐng yòng fānyì ruǎnjiàn gōutōng, xièxie!"
            : "Wǒ shì Huáyì / Yàyì, dàn bù huì shuō Zhōngwén, qǐng yòng fānyì ruǎnjiàn gōutōng, xièxie!",
      meaning: t4(
        "I am ethnic Chinese / Asian, but I don't speak Chinese. Please communicate using a translation app. Thank you!",
        "我是华裔/亚裔，但不会说中文，请用翻译软件沟通，谢谢！",
        "日本人ですが中国語が話せません。翻訳アプリで会話しましょう、ありがとう！",
        "저는 한국인입니다. 중국어를 못하니 번역기로 소통 부탁드립니다. 감사합니다!",
      ),
      copyable: true,
    },
    {
      id: "no-thanks-browsing",
      Icon: ShoppingBag,
      accent: "bg-slate-100 border-slate-300 text-slate-800",
      title: t4(
        "7. Polite 'No Thanks / Just Browsing' Card",
        "7. 礼貌婉拒 / 随便看看卡",
        "7. 丁寧なお断り・見ているだけカード",
        "7. 정중한 거절 / 그냥 구경 중 카드",
      ),
      desc: t4(
        "Politely decline persistent market vendors, street touts, or over-eager shop staff.",
        "在市场、景区或商店礼貌婉拒热情推销，轻松脱身。",
        "市場や観光地の客引き・店員に丁寧に断りたいときに。",
        "시장이나 상점에서 적극적인 호객 행위를 정중하게 거절할 때 사용하세요.",
      ),
      zh: "不用了，谢谢！我自己看看就好。",
      pinyin: "Bù yòng le, xiè xie! Wǒ zìjǐ kànkan jiù hǎo.",
      meaning: t4(
        "No thanks! I'm just browsing on my own.",
        "不用了，谢谢！我自己看看就好。",
        "結構です、ありがとう！自分で見ているだけです。",
        "괜찮습니다, 감사합니다! 혼자 둘러볼게요.",
      ),
      copyable: true,
    },
    {
      id: "western-toilet",
      Icon: Bath,
      accent: "bg-cyan-50 border-cyan-300 text-cyan-900",
      title: t4(
        "8. Western Seated Toilet Finder Card",
        "8. 寻找坐便器（马桶）卫生间卡",
        "8. 洋式トイレ（座るタイプ）探しカード",
        "8. 양변기(좌변기) 화장실 찾기 카드",
      ),
      desc: t4(
        "Many public restrooms have squat stalls plus one accessible/Western seated stall. Show this to staff to find it fast.",
        "许多公共卫生间以蹲便为主，但通常配有无障碍坐便间，出示此卡快速找到。",
        "和式（しゃがみ式）が多い公衆トイレで、洋式・多目的トイレを素早く見つけるためのカード。",
        "푸세식(좌식) 칸이 많은 공중화장실에서 양변기/장애인용 칸을 빠르게 찾을 때 보여주세요.",
      ),
      zh: "请问哪里有坐便器（马桶）卫生间？谢谢！",
      pinyin: "Qǐngwèn nǎlǐ yǒu zuòbiànqì (mǎtǒng) wèishēngjiān? Xièxie!",
      meaning: t4(
        "Excuse me, where is a Western seated toilet? Thank you!",
        "请问哪里有坐便器（马桶）卫生间？谢谢！",
        "すみません、洋式トイレ（座る便器）はどこですか？ありがとう！",
        "실례지만 양변기(좌변기) 화장실이 어디에 있나요? 감사합니다!",
      ),
      copyable: true,
    },
    {
      id: "strict-vegan",
      Icon: Leaf,
      accent: "bg-emerald-50 border-emerald-300 text-emerald-900",
      title: t4(
        "9. Strict Vegetarian / Vegan (No Hidden Broth or Lard) Card",
        "9. 严格纯素（无骨汤/鸡精/猪油）餐厅卡",
        "9. 厳格ベジタリアン・ビーガン（隠し出汁・ラード不可）カード",
        "9. 엄격한 채식/비건 (육수·치킨파우더·라드 금지) 카드",
      ),
      desc: t4(
        "Vegetable dishes in China are frequently stir-fried with lard or seasoned with chicken bouillon / bone broth. Show this before ordering!",
        "中餐素菜常隐含猪油、鸡精或骨头高汤，点餐前直接全屏展示给服务员和厨师看。",
        "中華の野菜料理にはラードや鶏ガラスープがよく使われます。注文前に必ず見せましょう。",
        "중국 채소 요리에는 라드·치킨파우더·사골육수가 자주 들어갑니다. 주문 전 꼭 보여주세요!",
      ),
      zh: "我吃纯素：不要任何肉、骨头汤、鸡精或猪油，谢谢！",
      pinyin: "Wǒ chī chúnsù: bùyào rènhé ròu, gǔtou tāng, jījīng huò zhūyóu, xièxie!",
      meaning: t4(
        "I am strict vegan/vegetarian: no meat, no bone broth, no chicken bouillon, and no lard. Thank you!",
        "我吃纯素：不要任何肉、骨头汤、鸡精或猪油，谢谢！",
        "完全菜食です：肉・骨スープ・鶏ガラ・ラードは一切入れないでください。ありがとう！",
        "저는 엄격한 채식(비건)입니다: 고기, 사골 육수, 치킨파우더, 돼지기름을 일절 넣지 말아 주세요. 감사합니다!",
      ),
      copyable: true,
    },
    {
      id: "didi-chat",
      Icon: MessageSquareText,
      accent: "bg-orange-50 border-orange-300 text-orange-900",
      title: t4(
        "10. DiDi Driver One-Tap Copy-Paste Mandarin Chat",
        "10. 滴滴司机一键复制中文沟通话术",
        "10. DiDi運転手へのワンタップコピー中国語チャット",
        "10. DiDi 기사님 원탭 복사 중국어 채팅 문구",
      ),
      desc: t4(
        "DiDi drivers often call to confirm pickup. Tap Copy below and paste straight into the DiDi in-app chat!",
        "滴滴司机接单后常打电话确认位置。点击下方一键复制，直接粘贴进滴滴内置聊天框即可！",
        "DiDi運転手から電話が来たら、下をワンタップコピーしてアプリ内チャットに貼り付けましょう！",
        "DiDi 기사님이 전화할 때 아래 버튼을 눌러 복사한 뒤 DiDi 앱 채팅창에 바로 붙여넣으세요!",
      ),
      zh: "对不起我是外国人，中文不好，请直接按定位来接，我站在大门口",
      pinyin: "Duìbuqǐ wǒ shì wàiguórén, Zhōngwén bù hǎo, qǐng zhíjiē àn dìngwèi lái jiē, wǒ zhàn zài dàménkǒu.",
      meaning: t4(
        "Sorry, I'm a foreigner and my Chinese isn't good. Please come directly to the GPS pickup pin — I am standing at the main gate.",
        "对不起我是外国人，中文不好，请直接按定位来接，我站在大门口",
        "すみません、外国人で中国語が苦手です。GPSピンの場所へ直接来てください、正面入口に立っています。",
        "죄송합니다, 외국인이라 중국어가 서툽니다. GPS 핀 위치로 바로 와주세요. 정문 앞에 서 있습니다.",
      ),
      copyable: true,
    },
  ];

  return (
    <div className="space-y-10">
      {/* Sticky Quick-Jump Anchor Bar so distressed travelers reach any card in 1 tap */}
      <nav
        aria-label={tx(t4("Quick jump to rescue sections", "紧急卡片快速跳转", "緊急カードへジャンプ", "긴급 카드 바로가기"), lang)}
        className="no-print sticky top-[68px] z-20 -mx-2 flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white/95 p-2 shadow-xs backdrop-blur sm:mx-0"
      >
        {[
          { id: "rescue-emergency", label: t4("Emergency Numbers", "紧急电话", "緊急番号", "긴급번호") },
          { id: "rescue-pharmacy", label: t4("Pharmacy", "药店买药", "薬局", "약국") },
          { id: "card-hospital", label: t4("Medical", "医院急诊", "病院・医療", "병원·응급") },
          { id: "card-hotel", label: t4("Hotel & Police Reg", "酒店与报备", "ホテル・警察", "호텔·등록") },
          { id: "card-taxi", label: t4("Transport & Trains", "交通与高铁", "交通・新幹線", "교통·기차") },
          { id: "card-cash", label: t4("Payment / Cash", "支付与现金", "決済・現金", "결제·현금") },
          { id: "card-didi-chat", label: t4("DiDi & Street Cards", "滴滴与街头卡", "DiDi・街中", "디디·생활") },
        ].map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="inline-flex min-h-[36px] items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700"
          >
            {T(item.label)}
          </a>
        ))}
      </nav>

      {/* Emergency Hotlines */}
      <section id="rescue-emergency" className="scroll-mt-36">
        <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-slate-900">
          <Phone className="h-5 w-5 text-red-600" /> {T(U.emergTitle)}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {EMERGENCY_NUMBERS.map((e) => (
            <a
              key={e.num}
              href={`tel:${e.num}`}
              className={`flex flex-col rounded-xl border p-4 transition hover:shadow-md ${e.cls}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-extrabold tracking-tight">{e.num}</span>
                <Phone className="h-4 w-4 opacity-70" />
              </div>
              <div className="mt-1 text-sm font-bold">{T(e.name)}</div>
              <p className="mt-1 text-xs opacity-85">{T(e.note)}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Pharmacy Symptom Lookup */}
      <section id="rescue-pharmacy" className="scroll-mt-36">
        <div className="mb-4">
          <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
            <Pill className="h-5 w-5 text-red-600" /> {T(U.pharmTitle)}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{T(U.pharmIntro)}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {PHARMACY_ROWS.map((row) => (
            <div
              key={row.id}
              onClick={() =>
                sc.show({
                  zh: row.zh,
                  pinyin: row.pinyin,
                  meaning: `${T(row.symptom)} (${T(row.familiar)}) — ${T(row.safety)}`,
                })
              }
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  sc.show({
                    zh: row.zh,
                    pinyin: row.pinyin,
                    meaning: `${T(row.symptom)} (${T(row.familiar)}) — ${T(row.safety)}`,
                  });
                }
              }}
              className="group flex cursor-pointer flex-col rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:border-red-300 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-bold text-slate-900 group-hover:text-red-600">{T(row.symptom)}</div>
                  <div className="text-xs font-medium text-slate-500">{T(row.familiar)}</div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-600">
                  <Maximize2 className="h-3 w-3" /> {T(U.showFull)}
                </span>
              </div>
              <div className="mt-3 rounded-lg bg-slate-50 p-3 text-sm font-semibold leading-snug text-slate-900">
                {row.zh}
              </div>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">{T(row.safety)}</p>
              <div className="mt-3 flex justify-end">
                <SaveCardButton
                  lang={lang}
                  variant="pill"
                  onSave={() =>
                    downloadShowCardPng(
                      {
                        zh: row.zh,
                        pinyin: row.pinyin,
                        meaning: `${T(row.symptom)} (${T(row.familiar)})`,
                      },
                      `china-pharmacy-${row.id}.png`
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10 Street Rescue Cards */}
      <section id="rescue-cards" className="scroll-mt-36">
        <div className="mb-4">
          <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
            <ShieldAlert className="h-5 w-5 text-red-600" /> {T(U.cardsTitle)}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{T(U.cardsIntro)}</p>
        </div>

        <div className="space-y-4">
          {rescueCards.map((c) => {
            const Icon = c.Icon;
            return (
              <div key={c.id} id={`card-${c.id}`} className="scroll-mt-36 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${c.accent}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-bold text-slate-900">{T(c.title)}</h3>
                      <p className="mt-0.5 text-sm text-slate-600">{T(c.desc)}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {"copyable" in c && c.copyable && (
                      <button
                        type="button"
                        onClick={() => handleCopy(c.id, c.zh)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:border-red-300 hover:text-red-600"
                      >
                        {copiedId === c.id ? (
                          <>
                            <Check className="h-4 w-4 text-emerald-600" />
                            <span className="text-emerald-700">{T(U.copiedText)}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            <span>{T(U.copyText)}</span>
                          </>
                        )}
                      </button>
                    )}
                    <SaveCardButton
                      lang={lang}
                      variant="outline"
                      className="!py-2 !px-3"
                      onSave={() =>
                        downloadShowCardPng(
                          { zh: c.zh, pinyin: c.pinyin, meaning: T(c.meaning) },
                          `china-rescue-${c.id}.png`
                        )
                      }
                    />
                    <button
                      type="button"
                      onClick={() => sc.show({ zh: c.zh, pinyin: c.pinyin, meaning: T(c.meaning) })}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-red-700"
                    >
                      <Maximize2 className="h-4 w-4" /> {T(U.showFull)}
                    </button>
                  </div>
                </div>

                {c.hasInput === "hotel" && (
                  <div className="mt-3">
                    <input
                      type="text"
                      value={hotelAddr}
                      onChange={(e) => setHotelAddr(e.target.value)}
                      placeholder={T(U.hotelPh)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
                    />
                  </div>
                )}

                {c.hasInput === "train" && (
                  <div className="mt-3 max-w-xs">
                    <input
                      type="text"
                      value={trainNo}
                      onChange={(e) => setTrainNo(e.target.value)}
                      placeholder={T(U.trainPh)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold uppercase text-slate-900 focus:border-red-500 focus:outline-none"
                    />
                  </div>
                )}

                <div
                  onClick={() => sc.show({ zh: c.zh, pinyin: c.pinyin, meaning: T(c.meaning) })}
                  className="mt-3 cursor-pointer whitespace-pre-line rounded-lg bg-slate-900 p-4 text-base font-bold leading-snug text-amber-300 transition hover:bg-slate-800"
                >
                  {c.zh}
                </div>
                {lang !== "zh" && <p className="mt-2 text-xs text-slate-500">{T(c.meaning)}</p>}
              </div>
            );
          })}
        </div>
      </section>

      <AffiliateBox id="insurance" lang={lang} />

      <ShowCard content={sc.content} close={sc.close} lang={lang} />
    </div>
  );
}
