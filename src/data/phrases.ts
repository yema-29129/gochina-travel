import { L, t4 } from "@/lib/i18n";

export type PhraseCategory = "food" | "transport" | "shopping" | "hotel" | "emergency";

export interface Phrase {
  id: string;
  category: PhraseCategory;
  meaning: L;
  zh: string;
  pinyin: string;
}

export const PHRASE_CATEGORIES: { id: "all" | PhraseCategory; label: L }[] = [
  { id: "all", label: t4("All", "全部", "すべて", "전체") },
  { id: "food", label: t4("Food & Dining", "餐饮点菜", "食事・注文", "식당·주문") },
  { id: "transport", label: t4("Transport", "交通出行", "交通・移動", "교통·이동") },
  { id: "shopping", label: t4("Shopping & Pay", "购物与支付", "買い物・決済", "쇼핑·결제") },
  { id: "hotel", label: t4("Hotel", "酒店住宿", "ホテル", "호텔·숙소") },
  { id: "emergency", label: t4("Emergencies", "紧急求助", "緊急・トラブル", "긴급 상황") },
];

export const PHRASES: Phrase[] = [
  /* ---------------- FOOD & DINING (8) ---------------- */
  {
    id: "food-menu",
    category: "food",
    meaning: t4(
      "Do you have a menu with pictures or English?",
      "请问有带图片或英文的菜单吗？",
      "写真付きか英語のメニューはありますか？",
      "사진이나 영어가 있는 메뉴판이 있나요?",
    ),
    zh: "请问有带图片或英文的菜单吗？",
    pinyin: "Qǐngwèn yǒu dài túpiàn huò Yīngwén de càidān ma?",
  },
  {
    id: "food-not-spicy",
    category: "food",
    meaning: t4(
      "Not spicy at all, please.",
      "请做完全不辣的，谢谢。",
      "まったく辛くないようにしてください。",
      "전혀 맵지 않게 해 주세요.",
    ),
    zh: "请做完全不辣的，一点辣椒都不要，谢谢！",
    pinyin: "Qǐng zuò wánquán bù là de, yīdiǎn làjiāo dōu bùyào, xièxie!",
  },
  {
    id: "food-mild",
    category: "food",
    meaning: t4(
      "Just a little spicy, please.",
      "请做微辣就可以了。",
      "少しだけ辛く（微辛に）してください。",
      "살짝만 맵게 해 주세요.",
    ),
    zh: "请做微辣就可以了，少放辣椒。",
    pinyin: "Qǐng zuò wēilà jiù kěyǐ le, shǎo fàng làjiāo.",
  },
  {
    id: "food-no-cilantro",
    category: "food",
    meaning: t4(
      "No cilantro / coriander, please.",
      "不要香菜，谢谢。",
      "パクチー抜きでお願いします。",
      "고수는 빼 주세요.",
    ),
    zh: "不要放香菜，谢谢！",
    pinyin: "Bùyào fàng xiāngcài, xièxie!",
  },
  {
    id: "food-vegetarian",
    category: "food",
    meaning: t4(
      "I am vegetarian (no meat, no fish, no lard).",
      "我是素食者（不吃肉、鱼和猪油）。",
      "ベジタリアンです（肉・魚介・ラード不可）。",
      "채식주의자입니다(고기, 생선·해산물, 돼지기름 제외).",
    ),
    zh: "我吃素，不吃任何肉和鱼虾，也不要用猪油炒菜。",
    pinyin: "Wǒ chīsù, bù chī rènhé ròu hé yúxiā, yě bùyào yòng zhūyóu.",
  },
  {
    id: "food-cold-water",
    category: "food",
    meaning: t4(
      "Could I have cold water / ice water, please?",
      "请给我一杯冰水或冷水。",
      "お冷や（氷水）をいただけますか？",
      "찬물이나 얼음물 한 잔 주시겠어요?",
    ),
    zh: "请问可以给我一杯冷水（或加冰的水）吗？",
    pinyin: "Qǐngwèn kěyǐ gěi wǒ yībēi lěngshuǐ huò jiābīng de shuǐ ma?",
  },
  {
    id: "food-no-spices",
    category: "food",
    meaning: t4(
      "No Sichuan pepper, star anise, or cumin, please.",
      "不要花椒、八角和孜然，谢谢。",
      "花椒・八角・クミン（香辛料）抜きでお願いします。",
      "화자오·팔각·쯔란(향신료) 빼 주세요.",
    ),
    zh: "请不要放花椒、八角和孜然，谢谢！",
    pinyin: "Qǐng bùyào fàng huājiāo, bājiǎo hé zīrán, xièxie!",
  },
  {
    id: "food-less-salt",
    category: "food",
    meaning: t4(
      "Less salt and less oil, please.",
      "请少放盐、少放油，清淡一点。",
      "塩と油を控えめにしてください。",
      "덜 짜고 덜 기름지게 해 주세요.",
    ),
    zh: "请少放盐、少放油，做得清淡一点，谢谢！",
    pinyin: "Qǐng shǎo fàng yán, shǎo fàng yóu, zuò de qīngdàn yīdiǎn, xièxie!",
  },
  {
    id: "food-takeout",
    category: "food",
    meaning: t4(
      "Could you pack the leftovers to go, please?",
      "请问可以帮我打包带走吗？",
      "残りをテイクアウト用に包んでもらえますか？",
      "남은 음식 포장해 주실 수 있나요?",
    ),
    zh: "服务员，请问可以帮我打包带走吗？谢谢！",
    pinyin: "Fúwùyuán, qǐngwèn kěyǐ bāng wǒ dǎbāo dàizǒu ma? Xièxie!",
  },
  {
    id: "food-bill",
    category: "food",
    meaning: t4(
      "Check / bill, please!",
      "服务员，买单！",
      "お会計をお願いします！",
      "계산해 주세요!",
    ),
    zh: "服务员，买单！谢谢。",
    pinyin: "Fúwùyuán, mǎidān! Xièxie.",
  },
  {
    id: "food-restroom",
    category: "food",
    meaning: t4(
      "Where is the restroom / toilet?",
      "请问洗手间在哪里？",
      "お手洗いはどこですか？",
      "화장실이 어디에 있나요?",
    ),
    zh: "请问洗手间在哪里？",
    pinyin: "Qǐngwèn xǐshǒujiān zài nǎlǐ?",
  },

  /* ---------------- TRANSPORT (7) ---------------- */
  {
    id: "tr-meter",
    category: "transport",
    meaning: t4(
      "Please use the taxi meter.",
      "师傅请打表（按计价器收费）。",
      "メーターを使ってください。",
      "미터기를 켜 주세요.",
    ),
    zh: "师傅您好，请打表，谢谢！",
    pinyin: "Shīfu nínhǎo, qǐng dǎbiǎo, xièxie!",
  },
  {
    id: "tr-stop-here",
    category: "transport",
    meaning: t4(
      "Please stop right here.",
      "前面方便的地方停一下就可以。",
      "このあたりで降ろしてください。",
      "앞에 세우기 편한 곳에서 내려 주세요.",
    ),
    zh: "师傅，前面方便的地方停一下就可以了，谢谢！",
    pinyin: "Shīfu, qiánmiàn fāngbiàn de dìfang tíng yīxià jiù kěyǐ le, xièxie!",
  },
  {
    id: "tr-airport",
    category: "transport",
    meaning: t4(
      "Please take me to the airport (International Departures).",
      "请送我去机场（国际出发）。",
      "空港の国際線出発ロビーまでお願いします。",
      "공항 국제선 출발 터미널로 가 주세요.",
    ),
    zh: "请送我去机场的【国际出发】航站楼，谢谢！",
    pinyin: "Qǐng sòng wǒ qù jīchǎng de Guójì Chūfā, xièxie!",
  },
  {
    id: "tr-manual-gate",
    category: "transport",
    meaning: t4(
      "Where is the manual passport gate for the train?",
      "请问外国护照人工检票口在哪里？",
      "外国パスポート用の有人改札はどこですか？",
      "외국인 여권용 유인 개찰구가 어디인가요?",
    ),
    zh: "请问持外国护照的人工检票通道在哪里？",
    pinyin: "Qǐngwèn chí wàiguó hùzhào de réngōng jiǎnpiào tōngdào zài nǎlǐ?",
  },
  {
    id: "tr-metro",
    category: "transport",
    meaning: t4(
      "Where is the nearest subway / metro station?",
      "请问最近的地铁站在哪里？",
      "一番近い地下鉄の駅はどこですか？",
      "가장 가까운 지하철역이 어디인가요?",
    ),
    zh: "请问最近的地铁站在哪里？",
    pinyin: "Qǐngwèn zuìjìn de dìtiězhàn zài nǎlǐ?",
  },
  {
    id: "tr-right-train",
    category: "transport",
    meaning: t4(
      "Does this train / bus go to this place?",
      "请问这趟车去这个地方吗？",
      "この電車・バスはこの場所に行きますか？",
      "이 열차/버스가 이 곳으로 가나요?",
    ),
    zh: "请问这趟车到这个地方吗？",
    pinyin: "Qǐngwèn zhè tàng chē dào zhège dìfang ma?",
  },
  {
    id: "tr-luggage-storage",
    category: "transport",
    meaning: t4(
      "Where can I store my luggage?",
      "请问哪里可以寄存行李？",
      "荷物を預けられる場所はどこですか？",
      "짐을 맡길 수 있는 곳이 어디인가요?",
    ),
    zh: "请问这里哪里可以寄存行李？",
    pinyin: "Qǐngwèn zhèlǐ nǎlǐ kěyǐ jìcún xíngli?",
  },

  /* ---------------- SHOPPING & PAYMENTS (7) ---------------- */
  {
    id: "sh-how-much",
    category: "shopping",
    meaning: t4(
      "How much is this?",
      "请问这个多少钱？",
      "これはいくらですか？",
      "이거 얼마인가요?",
    ),
    zh: "请问这个多少钱？",
    pinyin: "Qǐngwèn zhège duōshǎo qián?",
  },
  {
    id: "sh-alipay",
    category: "shopping",
    meaning: t4(
      "Can I pay with Alipay or WeChat Pay?",
      "可以用支付宝或微信支付吗？",
      "AlipayかWeChat Payで支払えますか？",
      "알리페이나 위챗페이로 결제할 수 있나요?",
    ),
    zh: "请问可以用支付宝或微信扫码付款吗？",
    pinyin: "Qǐngwèn kěyǐ yòng Zhīfùbǎo huò Wēixìn fùkuǎn ma?",
  },
  {
    id: "sh-split-bill",
    category: "shopping",
    meaning: t4(
      "Can I pay in two separate transactions under ¥200?",
      "可以拆成两笔 200 元以内付款吗？",
      "200元以下になるよう2回に分けて決済できますか？",
      "200위안 이하로 두 번 나누어 결제해도 될까요?",
    ),
    zh: "您好，外卡单笔超过 200 元有手续费，请问可以拆成两笔分开扫码吗？谢谢！",
    pinyin: "Nínhǎo, wàikǎ dānbǐ chāoguò èrbǎi yuán yǒu shǒuxùfèi, qǐngwèn kěyǐ chāichéng liǎng bǐ fēnkāi sǎomǎ ma? Xièxie!",
  },
  {
    id: "sh-cash",
    category: "shopping",
    meaning: t4(
      "Can I pay in RMB cash?",
      "请问可以付人民币现金吗？",
      "人民元の現金で支払えますか？",
      "위안화 현금으로 결제할 수 있나요?",
    ),
    zh: "请问可以付人民币现金吗？",
    pinyin: "Qǐngwèn kěyǐ fù Rénmínbì xiànjīn ma?",
  },
  {
    id: "sh-tax-refund",
    category: "shopping",
    meaning: t4(
      "Do you offer tourist tax refund (Tax-Free)?",
      "请问这里可以办离境退税吗？",
      "免税手続き（タックスリファンド）はできますか？",
      "외국인 택스 리펀(사후면세)이 가능한가요?",
    ),
    zh: "您好，我是外国游客，请问这家店可以办理【离境退税 / 即买即退】吗？",
    pinyin: "Qǐngwèn zhè jiā diàn kěyǐ bànlǐ líjìng tuìshuì ma?",
  },
  {
    id: "sh-cheaper",
    category: "shopping",
    meaning: t4(
      "Too expensive — can you give a better price?",
      "太贵了，能便宜一点吗？",
      "少し高いので、もう少し安くなりますか？",
      "너무 비싼데 조금만 깎아 주실 수 있나요?",
    ),
    zh: "太贵了，可以便宜一点吗？",
    pinyin: "Tài guì le, kěyǐ piányi yīdiǎn ma?",
  },

  /* ---------------- HOTEL (6) ---------------- */
  {
    id: "ht-checkin",
    category: "hotel",
    meaning: t4(
      "I have a reservation. Here is my passport.",
      "我有预订，这是我的护照。",
      "予約しています。パスポートはこちらです。",
      "예약했습니다. 여기 여권입니다.",
    ),
    zh: "您好，我预订了房间，来办理入住，这是我的护照。",
    pinyin: "Nínhǎo, wǒ yùdìng le fángjiān, lái bànlǐ rùzhù, zhè shì wǒ de hùzhào.",
  },
  {
    id: "ht-store-bags",
    category: "hotel",
    meaning: t4(
      "Can I leave my luggage here after check-out / before check-in?",
      "请问可以免费寄存行李吗？",
      "チェックイン前／アウト後に荷物を預かってもらえますか？",
      "체크인 전·체크아웃 후에 짐을 맡길 수 있나요?",
    ),
    zh: "请问可以先把行李寄存在前台吗？我晚点回来取。",
    pinyin: "Qǐngwèn kěyǐ xiān bǎ xíngli jìcún zài qiántái ma?",
  },
  {
    id: "ht-wifi",
    category: "hotel",
    meaning: t4(
      "What is the Wi-Fi name and password?",
      "请问房间 Wi-Fi 名称和密码是什么？",
      "Wi-Fiのネットワーク名とパスワードを教えてください。",
      "객실 와이파이 이름과 비밀번호가 어떻게 되나요?",
    ),
    zh: "请问 Wi-Fi 名称和密码是什么？",
    pinyin: "Qǐngwèn Wi-Fi míngchēng hé mìmǎ shì shénme?",
  },
  {
    id: "ht-address-card",
    category: "hotel",
    meaning: t4(
      "Could you write down the hotel's Chinese address for taxis?",
      "请问能给我一张写有酒店中文地址的名片吗？",
      "タクシー用に、ホテルの中国語住所が書かれたカードをいただけますか？",
      "택시 탈 때 쓸 수 있게 호텔 중국어 주소가 적힌 명함을 주시겠어요?",
    ),
    zh: "请问能给我一张写有酒店中文地址的卡片吗？打车用，谢谢！",
    pinyin: "Qǐngwèn néng gěi wǒ yī zhāng jiǔdiàn Zhōngwén dìzhǐ kǎpiàn ma?",
  },
  {
    id: "ht-delivery",
    category: "hotel",
    meaning: t4(
      "I ordered food delivery / a package. Can I pick it up here?",
      "我点了外卖/快递，请问放在哪里取？",
      "デリバリー／荷物を頼んだのですが、どこで受け取れますか？",
      "배달 음식/택배를 시켰는데 어디서 받으면 되나요?",
    ),
    zh: "您好，我点了外卖/快递，请问会送到房间还是放在大堂外卖柜？",
    pinyin: "Nínhǎo, wǒ diǎn le wàimài, qǐngwèn zài nǎlǐ qǔ?",
  },
  {
    id: "ht-checkout",
    category: "hotel",
    meaning: t4(
      "I'd like to check out, please.",
      "您好，我要办理退房。",
      "チェックアウトをお願いします。",
      "체크아웃하려고 합니다.",
    ),
    zh: "您好，我要办理退房，这是房卡，谢谢！",
    pinyin: "Nínhǎo, wǒ yào bànlǐ tuìfáng, zhè shì fángkǎ, xièxie!",
  },

  /* ---------------- EMERGENCIES (6) ---------------- */
  {
    id: "em-help",
    category: "emergency",
    meaning: t4(
      "Please help me! I don't speak Chinese.",
      "请帮帮我！我不会说中文。",
      "助けてください！中国語が話せません。",
      "도와주세요! 저는 중국어를 못합니다.",
    ),
    zh: "您好，请帮帮我！我是外国游客，不会说中文。",
    pinyin: "Nínhǎo, qǐng bāngbang wǒ! Wǒ bù huì shuō Zhōngwén.",
  },
  {
    id: "em-police",
    category: "emergency",
    meaning: t4(
      "Please call the police (110).",
      "请帮我报警（110）。",
      "警察（110番）を呼んでください。",
      "경찰(110)을 불러 주세요.",
    ),
    zh: "紧急情况！请帮我拨打 110 报警，谢谢！",
    pinyin: "Jǐnjí qíngkuàng! Qǐng bāng wǒ bōdǎ yāo-yāo-líng bàojǐng!",
  },
  {
    id: "em-ambulance",
    category: "emergency",
    meaning: t4(
      "Please call an ambulance (120)!",
      "请帮我叫救护车（120）！",
      "救急車（120番）を呼んでください！",
      "구급차(120)를 불러 주세요!",
    ),
    zh: "紧急求助！请帮我拨打 120 叫救护车！",
    pinyin: "Jǐnjí qiúzhù! Qǐng bāng wǒ bōdǎ yāo-èr-líng jiào jiùhùchē!",
  },
  {
    id: "em-lost-passport",
    category: "emergency",
    meaning: t4(
      "I lost my passport. Where is the nearest police station?",
      "我的护照丢了，最近的派出所在哪里？",
      "パスポートをなくしました。最寄りの警察署（派出所）はどこですか？",
      "여권을 분실했습니다. 가장 가까운 파출소가 어디인가요?",
    ),
    zh: "我的护照丢了！请问最近的派出所在哪里？我需要开具《护照报失证明》。",
    pinyin: "Wǒ de hùzhào diū le! Qǐngwèn zuìjìn de pàichūsuǒ zài nǎlǐ?",
  },
  {
    id: "em-lost-phone",
    category: "emergency",
    meaning: t4(
      "I left my phone / bag in the taxi.",
      "我把手机/包落在出租车上了。",
      "タクシーにスマホ／バッグを忘れました。",
      "택시에 휴대폰/가방을 두고 내렸어요.",
    ),
    zh: "我把手机/包落在刚才的出租车上了，请问能帮我联系出租车公司或打 12345 吗？",
    pinyin: "Wǒ bǎ shǒujī là zài chūzūchē shàng le, qǐng bāngbang wǒ!",
  },
  {
    id: "em-pharmacy",
    category: "emergency",
    meaning: t4(
      "Where is the nearest pharmacy?",
      "请问最近的药店在哪里？",
      "一番近い薬局はどこですか？",
      "가장 가까운 약국이 어디인가요?",
    ),
    zh: "请问最近的药店（大药房）在哪里？",
    pinyin: "Qǐngwèn zuìjìn de yàodiàn zài nǎlǐ?",
  },
];
