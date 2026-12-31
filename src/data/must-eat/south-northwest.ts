import { t4 } from "@/lib/i18n";
import type { MustEatDish } from "./types";

export const SOUTH_NORTHWEST_DISHES: MustEatDish[] = [
  {
    id: "gd-roast-goose",
    provinceId: "guangdong",
    originCity: t4(
      "Guangzhou / Dongguan",
      "广州／东莞",
      "広州／東莞",
      "광저우·둥관"
    ),
    name: t4(
      "Cantonese Lychee-Wood Crispy Roast Goose",
      "广式古法荔枝木烧鹅",
      "広東式ライチ薪の皮パリ焼きガチョウ",
      "광둥식 리치나무 장작 거위구이"
    ),
    zh: "广式古法荔枝木烧鹅",
    pinyin: "Guǎngshì lìzhīmù shāo'é",
    course: "signature-main",
    portionSpec: t4("One shared main, usually for two or three", "一盘主菜，通常供两三人分享", "主菜一皿、二～三人で分ける", "메인 요리 한 접시, 보통 두세 명이 나눔"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    porkFree: true,
    authenticNote: t4(
      "Amber glass-crisp goose skin covers juicy meat, served with tangy plum sauce.",
      "荔枝木烧出的琥珀脆皮裹多汁鹅肉，配酸梅酱。",
      "ライチの薪で焼いた琥珀色の皮はパリッとし、肉はジューシー。酸梅ソースを添える。",
      "리치나무 장작으로 구워 호박빛 껍질은 바삭하고 속살은 촉촉합니다. 새콤한 매실 소스를 곁들입니다."
    ),
    whereToOrderTip: t4(
      "Ask a Cantonese roast-meat shop for freshly chopped lychee-wood goose and plum sauce.",
      "到粤式烧腊店点现斩的荔枝木烧鹅，确认配酸梅酱。",
      "広東式の焼味店で、切りたてのライチ薪焼きガチョウと酸梅ソースを頼む。",
      "광둥식 구이 전문점에서 갓 썬 리치나무 거위구이와 매실 소스를 요청하세요."
    ),
    pitfallTip: t4("Fish or chicken may contain bones; eat carefully.", "鱼或鸡可能有骨刺，食用时留意。", "魚や鶏の骨に注意して食べてください。", "생선이나 닭 뼈에 주의해 드세요."),
    defaultOrderZh: "广式古法荔枝木烧鹅（一份）",
  },
  {
    id: "gd-baiqieji",
    provinceId: "guangdong",
    originCity: t4(
      "Guangzhou",
      "广州",
      "広州",
      "광저우"
    ),
    name: t4(
      "Guangzhou Poached Qingyuan Chicken",
      "广式白切清远鸡",
      "広東式・清遠鶏の白切鶏",
      "광둥식 칭위안 닭 백절계"
    ),
    zh: "广式白切清远鸡",
    pinyin: "Guǎngshì báiqiē Qīngyuǎn jī",
    course: "signature-main",
    portionSpec: t4("One shared main, usually for two or three", "一盘主菜，通常供两三人分享", "主菜一皿、二～三人で分ける", "메인 요리 한 접시, 보통 두세 명이 나눔"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    porkFree: true,
    authenticNote: t4(
      "Gently poached chicken has snappy skin and silky meat, dipped in sand-ginger and scallion oil.",
      "清远鸡轻浸至皮爽肉滑，蘸沙姜葱油。",
      "清遠鶏を低温でゆで、弾む皮となめらかな肉に仕上げる。沙姜と葱油で味わう。",
      "칭위안 닭을 은근히 데쳐 껍질은 탱탱하고 살은 부드럽습니다. 사강과 파기름에 찍어 먹습니다."
    ),
    whereToOrderTip: t4(
      "At a Cantonese chicken restaurant, ask for Qingyuan chicken and a sand-ginger scallion dip.",
      "粤菜鸡店点清远鸡白切做法，并要沙姜葱油蘸料。",
      "広東の鶏料理店で清遠鶏の白切鶏を選び、沙姜と葱油のたれを頼む。",
      "광둥식 닭 요리점에서 칭위안 닭을 골라 사강·파기름 소스를 요청하세요."
    ),
    pitfallTip: t4("Fish or chicken may contain bones; eat carefully.", "鱼或鸡可能有骨刺，食用时留意。", "魚や鶏の骨に注意して食べてください。", "생선이나 닭 뼈에 주의해 드세요."),
    defaultOrderZh: "广式白切清远鸡（一份）",
  },
  {
    id: "gd-yumcha-dimsum",
    provinceId: "guangdong",
    originCity: t4(
      "Guangzhou",
      "广州",
      "広州",
      "광저우"
    ),
    name: t4(
      "Cantonese Morning Yum Cha Quartet",
      "广州早茶点心（虾饺皇/干蒸烧卖/叉烧包/红米肠）",
      "広州の飲茶四種盛り（エビ蒸し餃子・焼売・チャーシューまん・赤米腸粉）",
      "광저우 얌차 4종(새우만두·샤오마이·차슈바오·홍미 창펀)"
    ),
    zh: "广州早茶点心（虾饺皇/干蒸烧卖/叉烧包/红米肠）",
    pinyin: "Guǎngzhōu zǎochá diǎnxīn",
    course: "snacks-dimsum",
    portionSpec: t4("One small order; share several varieties", "一份小吃，可多点几种分享", "軽食一皿、数種類を分ける", "간식 한 접시, 여러 종류를 나눔"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    porkFree: false,
    authenticNote: t4(
      "Share shrimp dumplings, siu mai, char siu buns and red rice rolls with tea.",
      "一盅两件，点虾饺、烧卖、叉烧包和红米肠搭茶分享。",
      "お茶と一緒にエビ蒸し餃子、焼売、チャーシューまん、赤米の腸粉を少しずつ分け合う。",
      "차와 함께 새우만두, 샤오마이, 차슈바오, 붉은 쌀 창펀을 여러 명이 나눠 먹습니다."
    ),
    whereToOrderTip: t4(
      "Take a numbered table at a Guangzhou tea house and order each dim sum variety by basket.",
      "广州茶楼取号入座，虾饺、烧卖、叉烧包和红米肠分别按笼点。",
      "広州の茶楼で席を取り、四種類の点心をせいろごとに注文する。",
      "광저우 찻집에서 자리를 잡고 네 가지 딤섬을 종류별 찜통 단위로 주문하세요."
    ),
    pitfallTip: t4("Contains pork; unsuitable for pork-free diets.", "含猪肉，忌猪肉者不要点。", "豚肉入り。豚肉を避ける方には不向き。", "돼지고기가 들어 있어 돼지고기를 피하면 주문하지 마세요."),
    defaultOrderZh: "虾饺、烧卖、叉烧包、红米肠（各一笼）",
  },
  {
    id: "gd-baozaifan",
    provinceId: "guangdong",
    originCity: t4(
      "Shunde / Guangzhou",
      "顺德／广州",
      "順徳／広州",
      "순더·광저우"
    ),
    name: t4(
      "Shunde Clay-Pot Cured Meat Rice",
      "顺德腊味窝蛋煲仔饭",
      "順徳式・干し肉と卵の土鍋ご飯",
      "순더식 중국식 소시지와 달걀 뚝배기밥"
    ),
    zh: "顺德腊味窝蛋煲仔饭",
    pinyin: "Shùndé làwèi bāozǎifàn",
    course: "noodles-rice",
    portionSpec: t4("One bowl per person", "每人一碗", "一人一杯", "한 사람당 한 그릇"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    porkFree: false,
    authenticNote: t4(
      "Simiao rice cooks over flame with cured sausage and egg; scrape up the crunchy crust.",
      "丝苗米与腊肠、鸡蛋在砂锅中明火煮熟，记得刮饭焦。",
      "絲苗米を干しソーセージと卵とともに土鍋で直火炊き。鍋底のおこげも楽しむ。",
      "실묘쌀을 중국식 건조 소시지와 달걀과 함께 뚝배기에 직화로 짓습니다. 바닥의 누룽지도 긁어 드세요."
    ),
    whereToOrderTip: t4(
      "Choose a clay-pot rice shop that cooks each pot to order; ask for cured sausage, egg and rice crust.",
      "煲仔饭店选现点现煲的腊味窝蛋款，记得留饭焦。",
      "注文ごとに炊く土鍋ご飯店で、干しソーセージと卵入りを頼み、おこげも味わう。",
      "주문 즉시 짓는 뚝배기밥집에서 건조 소시지와 달걀을 넣고 누룽지도 맛보세요."
    ),
    pitfallTip: t4("Contains pork; unsuitable for pork-free diets.", "含猪肉，忌猪肉者不要点。", "豚肉入り。豚肉を避ける方には不向き。", "돼지고기가 들어 있어 돼지고기를 피하면 주문하지 마세요."),
    defaultOrderZh: "顺德腊味窝蛋煲仔饭（一份）",
  },
  {
    id: "gd-chaoshan-beef-pot",
    provinceId: "guangdong",
    originCity: t4(
      "Shantou / Chaozhou",
      "汕头／潮州",
      "汕頭／潮州",
      "산터우·차오저우"
    ),
    name: t4(
      "Chaoshan Fresh-Cut Yellow Beef Hotpot",
      "潮汕八部位鲜切黄牛肉火锅",
      "潮汕式・黄牛の部位別生切り火鍋",
      "차오산식 황소 부위별 생고기 훠궈"
    ),
    zh: "潮汕八部位鲜切黄牛肉火锅",
    pinyin: "Cháoshàn xiānqiē niúròu huǒguō",
    course: "hotpot-soup-grill",
    portionSpec: t4("One pot or platter to share; ingredients may be separate", "一锅或一大盘供分享，配菜可能另点", "鍋か大皿を分け、具材は別注文の場合あり", "냄비나 큰 접시를 나누고 재료는 별도 주문할 수 있음"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    porkFree: true,
    authenticNote: t4(
      "Fresh-cut beef is briefly swished in clear broth and dipped in peanut-seafood satay sauce.",
      "吊龙、匙柄等鲜切牛肉在清汤中略涮，蘸沙茶酱。",
      "吊龍や匙柄など部位別の切りたて牛肉を澄んだ出汁でさっとゆで、沙茶だれにつける。",
      "갓 썬 황소고기의 등심 등 여러 부위를 맑은 육수에 살짝 데쳐 땅콩과 해산물이 든 사차 소스에 찍습니다."
    ),
    whereToOrderTip: t4(
      "At a Chaoshan beef hotpot specialist, order several labeled cuts and swish each only briefly.",
      "潮汕牛肉火锅专门店按部位点吊龙、匙柄等鲜切肉，逐盘短涮。",
      "潮汕牛肉火鍋の専門店で吊龍、匙柄など部位を指定し、一皿ずつ短時間でゆでる。",
      "차오산 소고기 훠궈 전문점에서 부위별 생고기를 주문해 접시마다 짧게 데쳐 드세요."
    ),
    pitfallTip: t4("Contains peanuts or peanut-based sauce; tell staff clearly about allergies.", "含花生或花生酱；过敏请明确告知店员。", "落花生またはそのたれ入り。アレルギーを店員に伝えてください。", "땅콩이나 땅콩 소스가 들어갑니다. 알레르기가 있으면 직원에게 알리세요."),
    defaultOrderZh: "潮汕八部位鲜切黄牛肉火锅（一份）",
  },
  {
    id: "gd-steamed-grouper",
    provinceId: "guangdong",
    originCity: t4(
      "Guangzhou / Shenzhen",
      "广州／深圳",
      "広州／深圳",
      "광저우·선전"
    ),
    name: t4(
      "Cantonese Whole Steamed Live Grouper",
      "粤式清蒸鲜活海石斑鱼",
      "広東式・活ハタの姿蒸し",
      "광둥식 활다금바리 통찜"
    ),
    zh: "粤式清蒸鲜活海石斑鱼",
    pinyin: "Yuèshì qīngzhēng shíbānyú",
    course: "signature-main",
    portionSpec: t4("One shared main, usually for two or three", "一盘主菜，通常供两三人分享", "主菜一皿、二～三人で分ける", "메인 요리 한 접시, 보통 두세 명이 나눔"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    porkFree: true,
    authenticNote: t4(
      "Live grouper steams just until pearly, then receives ginger, scallions and sizzling oil.",
      "鲜活石斑蒸至嫩滑，淋姜葱热油与蒸鱼豉油。",
      "活ハタを身がふっくらするまで蒸し、ショウガ、葱、熱い油、蒸し魚醤油をかける。",
      "활다금바리를 부드럽게 찐 뒤 생강, 파, 뜨거운 기름, 생선찜 간장을 끼얹습니다."
    ),
    whereToOrderTip: t4(
      "Choose a live grouper from the seafood tank and confirm its weight before asking for Cantonese steaming.",
      "海鲜池挑活石斑，称重确认后请店家用姜葱清蒸。",
      "生け簀の活ハタを選び、重さを確認してからショウガと葱の広東式蒸しを頼む。",
      "수조에서 활다금바리를 고르고 무게를 확인한 뒤 생강과 파를 넣어 쪄 달라고 하세요."
    ),
    pitfallTip: t4("Live fish is sold by weight; confirm weight and total before cooking.", "活鱼按斤称重；下锅前确认重量与总价。", "活魚は重量売り。調理前に重さと合計を確認。", "활어는 무게로 판매하니 조리 전에 무게와 총액을 확인하세요."),
    defaultOrderZh: "清蒸石斑鱼（一条，请先确认重量和总价）",
  },
  {
    id: "gx-beer-fish",
    provinceId: "guangxi",
    originCity: t4(
      "Yangshuo / Guilin",
      "阳朔／桂林",
      "陽朔／桂林",
      "양숴·구이린"
    ),
    name: t4(
      "Yangshuo Li River Beer Fish",
      "阳朔漓江啤酒剑骨鱼",
      "陽朔・漓江のナマズのビール煮",
      "양숴 리강 메기 맥주조림"
    ),
    zh: "阳朔漓江啤酒剑骨鱼",
    pinyin: "Yángshuò píjiǔ jiàngǔyú",
    course: "signature-main",
    portionSpec: t4("One shared main, usually for two or three", "一盘主菜，通常供两三人分享", "主菜一皿、二～三人で分ける", "메인 요리 한 접시, 보통 두세 명이 나눔"),
    spice: 1,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    porkFree: true,
    authenticNote: t4(
      "Low-bone river catfish is pan-crisped and braised with local beer, tomatoes and peppers.",
      "剑骨鱼煎香后与本地啤酒、番茄、甜椒同焖。",
      "小骨の少ない川ナマズを香ばしく焼き、地元のビール、トマト、ピーマンで煮込む。",
      "잔가시가 적은 강메기를 노릇하게 지진 뒤 현지 맥주, 토마토, 피망과 함께 조립니다."
    ),
    whereToOrderTip: t4(
      "In Yangshuo, specify jiangu river fish for beer fish and ask the cook to show the whole fish.",
      "阳朔点啤酒鱼时指明剑骨鱼，请店家先展示整鱼。",
      "陽朔ではビール魚に剣骨魚を指定し、調理前に一尾を見せてもらう。",
      "양숴에서 맥주 생선 요리를 주문할 때 젠구위 메기를 지정하고 조리 전 생선을 확인하세요."
    ),
    pitfallTip: t4("Fish or chicken may contain bones; eat carefully.", "鱼或鸡可能有骨刺，食用时留意。", "魚や鶏の骨に注意して食べてください。", "생선이나 닭 뼈에 주의해 드세요."),
    defaultOrderZh: "阳朔漓江啤酒剑骨鱼（一份）",
  },
  {
    id: "gx-guilin-mifen",
    provinceId: "guangxi",
    originCity: t4(
      "Guilin",
      "桂林",
      "桂林",
      "구이린"
    ),
    name: t4(
      "Guilin Dry-Tossed Brined Rice Noodles",
      "桂林正宗卤菜米粉（配锅烧脆皮）",
      "桂林の滷味あえ米粉・カリカリ豚肉添え",
      "구이린 양념 비빔 쌀국수와 바삭한 돼지고기"
    ),
    zh: "桂林正宗卤菜米粉（配锅烧脆皮）",
    pinyin: "Guìlín lǔcài mǐfěn",
    course: "noodles-rice",
    portionSpec: t4("One bowl per person", "每人一碗", "一人一杯", "한 사람당 한 그릇"),
    spice: 1,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    porkFree: false,
    authenticNote: t4(
      "Toss dry noodles with spiced brine, crispy pork, pickles and peanuts; add soup only at the end.",
      "卤菜粉先干拌卤水、锅烧、酸豆角和花生，吃完再加骨汤。",
      "米粉に香辛料入りの滷水、カリカリの豚肉、酸豆角、落花生を混ぜ、最後に骨スープを加える。",
      "쌀국수에 향신료 양념장, 바삭한 돼지고기, 절인 긴콩, 땅콩을 비벼 먹고 마지막에 뼈 육수를 붓습니다."
    ),
    whereToOrderTip: t4(
      "At a Guilin rice-noodle shop, order lu cai fen dry and add the self-service broth after eating.",
      "桂林米粉店点卤菜粉并说先干拌，吃到末尾再加店里的骨汤。",
      "桂林米粉店で滷菜粉を汁なしで頼み、食べ終わりに店の骨スープを足す。",
      "구이린 쌀국숫집에서 국물 없이 비벼 달라고 하고 다 먹을 즈음 뼈 육수를 더하세요."
    ),
    pitfallTip: t4("Contains pork; unsuitable for pork-free diets.", "含猪肉，忌猪肉者不要点。", "豚肉入り。豚肉を避ける方には不向き。", "돼지고기가 들어 있어 돼지고기를 피하면 주문하지 마세요."),
    defaultOrderZh: "桂林卤菜米粉（一碗，先干拌）",
  },
  {
    id: "gx-luosifen",
    provinceId: "guangxi",
    originCity: t4(
      "Liuzhou",
      "柳州",
      "柳州",
      "류저우"
    ),
    name: t4(
      "Liuzhou Snail-Broth Rice Noodles",
      "柳州原汤螺蛳粉",
      "柳州のタニシ出汁米粉",
      "류저우 우렁이 육수 쌀국수"
    ),
    zh: "柳州原汤螺蛳粉",
    pinyin: "Liǔzhōu luósīfěn",
    course: "noodles-rice",
    portionSpec: t4("One bowl per person", "每人一碗", "一人一杯", "한 사람당 한 그릇"),
    spice: 2,
    firstTimerSafe: false,
    vegetarianFriendly: false,
    porkFree: false,
    authenticNote: t4(
      "Snail-and-pork-bone broth carries fermented bamboo shoots, tofu skin and fried egg.",
      "螺蛳猪骨汤配酸笋、腐竹和炸蛋；螺蛳通常滤出。",
      "タニシと豚骨の出汁に酸筍、湯葉、揚げ卵を合わせる。タニシは通常こしてある。",
      "우렁이와 돼지뼈 육수에 발효 죽순, 말린 두부피, 튀긴 달걀을 넣습니다. 우렁이는 보통 걸러 냅니다."
    ),
    whereToOrderTip: t4(
      "At a Liuzhou luosifen shop, choose the original broth and adjust chili oil and sour bamboo shoots to taste.",
      "柳州螺蛳粉店点原汤款，按口味调整辣油和酸笋。",
      "柳州の螺蛳粉店で原湯を選び、ラー油と酸筍の量を好みで調整する。",
      "류저우 뤄쓰펀 가게에서 기본 육수를 고르고 고추기름과 발효 죽순의 양을 조절하세요."
    ),
    pitfallTip: t4("Contains pork; unsuitable for pork-free diets.", "含猪肉，忌猪肉者不要点。", "豚肉入り。豚肉を避ける方には不向き。", "돼지고기가 들어 있어 돼지고기를 피하면 주문하지 마세요."),
    defaultOrderZh: "柳州原汤螺蛳粉（一份）",
  },
  {
    id: "gx-lipu-taro-pork",
    provinceId: "guangxi",
    originCity: t4(
      "Guilin / Lipu",
      "桂林／荔浦",
      "桂林／荔浦",
      "구이린·리푸"
    ),
    name: t4(
      "Lipu Taro and Braised Pork Belly",
      "广西荔浦芋头扣肉",
      "荔浦タロイモと豚バラの重ね蒸し",
      "리푸 토란과 삼겹살 겹찜"
    ),
    zh: "广西荔浦芋头扣肉",
    pinyin: "Guǎngxī Lìpǔ yùtóu kòuròu",
    course: "signature-main",
    portionSpec: t4("One shared main, usually for two or three", "一盘主菜，通常供两三人分享", "主菜一皿、二～三人で分ける", "메인 요리 한 접시, 보통 두세 명이 나눔"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    porkFree: false,
    authenticNote: t4(
      "Powdery Lipu taro alternates with pork-belly slices and soaks up savory sauce.",
      "荔浦芋片与五花肉层层相间，吸足咸香肉汁。",
      "ほくほくした荔浦タロイモと豚バラを交互に重ね、蒸して肉のうま味を染み込ませる。",
      "포슬포슬한 리푸 토란과 삼겹살을 번갈아 겹쳐 쪄서 짭짤한 고기 육즙을 스며들게 합니다."
    ),
    whereToOrderTip: t4(
      "Look for Lipu taro pork in a Guangxi home-style restaurant; ask for a freshly steamed portion.",
      "到广西家常菜馆点荔浦芋头扣肉，选现蒸的一份。",
      "広西の家庭料理店で荔浦タロイモの扣肉を選び、蒸したてを頼む。",
      "광시 가정식당에서 리푸 토란 삼겹살 찜을 찾아 갓 찐 것으로 주문하세요."
    ),
    pitfallTip: t4("Contains pork; unsuitable for pork-free diets.", "含猪肉，忌猪肉者不要点。", "豚肉入り。豚肉を避ける方には不向き。", "돼지고기가 들어 있어 돼지고기를 피하면 주문하지 마세요."),
    defaultOrderZh: "广西荔浦芋头扣肉（一份）",
  },
  {
    id: "hi-coconut-chicken",
    provinceId: "hainan",
    originCity: t4(
      "Sanya / Haikou",
      "三亚／海口",
      "三亜／海口",
      "싼야·하이커우"
    ),
    name: t4(
      "Hainan Green-Coconut Wenchang Chicken Hotpot",
      "海南原只青椰子鸡火锅",
      "海南の青ココナッツと文昌鶏の鍋",
      "하이난 어린 코코넛과 원창 닭 전골"
    ),
    zh: "海南原只青椰子鸡火锅",
    pinyin: "Hǎinán qīng yēzǐ jī huǒguō",
    course: "hotpot-soup-grill",
    portionSpec: t4("One pot or platter to share; ingredients may be separate", "一锅或一大盘供分享，配菜可能另点", "鍋か大皿を分け、具材は別注文の場合あり", "냄비나 큰 접시를 나누고 재료는 별도 주문할 수 있음"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    porkFree: true,
    authenticNote: t4(
      "Fresh young-coconut water poaches Wenchang chicken, with calamansi, sand-ginger and soy dip.",
      "鲜青椰水煮文昌鸡，蘸小青桔、沙姜和酱油。",
      "若いココナッツの水で文昌鶏を煮て、小青桔、沙姜、醤油のたれにつける。",
      "어린 코코넛 물에 원창 닭을 끓여 작은 라임, 사강, 간장을 섞은 소스에 찍습니다."
    ),
    whereToOrderTip: t4(
      "Choose a coconut-chicken specialist that opens fresh green coconuts at the table and uses Wenchang chicken.",
      "鲜椰子鸡专门店选现场开青椰、用文昌鸡的锅底。",
      "席で青ココナッツを割り、文昌鶏を使う椰子鶏専門店を選ぶ。",
      "자리에서 어린 코코넛을 열고 원창 닭을 쓰는 코코넛 전골 전문점을 고르세요."
    ),
    pitfallTip: t4("Broth or filling can burn; cool before tasting.", "汤或内馅很烫，稍凉后再吃。", "スープや具は高温。少し冷ましてから食べましょう。", "국물이나 속이 뜨거우니 조금 식힌 뒤 드세요."),
    defaultOrderZh: "海南原只青椰子鸡火锅（一份）",
  },
  {
    id: "hi-wenchang-chicken",
    provinceId: "hainan",
    originCity: t4(
      "Wenchang / Haikou",
      "文昌／海口",
      "文昌／海口",
      "원창·하이커우"
    ),
    name: t4(
      "Poached Wenchang Chicken with Chicken-Oil Rice",
      "海南传统白切文昌鸡（配鸡油饭）",
      "海南の白切文昌鶏と鶏油ご飯",
      "하이난식 데친 원창 닭과 닭기름밥"
    ),
    zh: "海南传统白切文昌鸡（配鸡油饭）",
    pinyin: "Hǎinán Wénchāng jī",
    course: "signature-main",
    portionSpec: t4("One shared main, usually for two or three", "一盘主菜，通常供两三人分享", "主菜一皿、二～三人で分ける", "메인 요리 한 접시, 보통 두세 명이 나눔"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    porkFree: true,
    authenticNote: t4(
      "Poached free-range chicken comes with fragrant garlic rice cooked in chicken fat.",
      "白切文昌鸡配蒜香鸡油饭，是海南鸡饭的本土源头。",
      "ゆでた文昌鶏に、鶏油とニンニクで炊いた香りのよいご飯を添える。",
      "부드럽게 데친 원창 닭에 닭기름과 마늘로 지은 향긋한 밥을 곁들입니다."
    ),
    whereToOrderTip: t4(
      "At a Hainan chicken-rice shop, ask specifically for Wenchang chicken and chicken-fat rice together.",
      "海南鸡饭店点白切文昌鸡时，确认同时配鸡油饭。",
      "海南鶏飯店で白切文昌鶏を頼み、鶏油ご飯が付くか確認する。",
      "하이난 닭밥집에서 데친 원창 닭을 주문하며 닭기름밥도 함께 나오는지 확인하세요."
    ),
    pitfallTip: t4("Fish or chicken may contain bones; eat carefully.", "鱼或鸡可能有骨刺，食用时留意。", "魚や鶏の骨に注意して食べてください。", "생선이나 닭 뼈에 주의해 드세요."),
    defaultOrderZh: "海南传统白切文昌鸡（配鸡油饭）（一份）",
  },
  {
    id: "hi-baoluofen",
    provinceId: "hainan",
    originCity: t4(
      "Haikou / Wenchang",
      "海口／文昌",
      "海口／文昌",
      "하이커우·원창"
    ),
    name: t4(
      "Hainan Baoluo Rice Noodles",
      "海南传统抱罗粉",
      "海南の抱羅粉・タケノコだれ米粉",
      "하이난 바오뤄 쌀국수"
    ),
    zh: "海南传统抱罗粉",
    pinyin: "Hǎinán Bàoluó fěn",
    course: "noodles-rice",
    portionSpec: t4("One bowl per person", "每人一碗", "一人一杯", "한 사람당 한 그릇"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    porkFree: false,
    authenticNote: t4(
      "Thick rice noodles meet sweet-savory bamboo-shoot gravy, beef jerky, peanuts and pickles.",
      "粗米粉拌甜咸笋汁，配牛肉干、花生、芝麻和酸菜。",
      "太い米粉に甘辛いタケノコだれを絡め、干し牛肉、落花生、胡麻、漬物をのせる。",
      "굵은 쌀국수에 달고 짭짤한 죽순 소스를 비비고 소고기 육포, 땅콩, 참깨, 절임채소를 얹습니다."
    ),
    whereToOrderTip: t4(
      "At a breakfast rice-noodle stall, order Baoluo fen and specify whether you want the saucy dry version.",
      "早餐粉店点抱罗粉，说明要干拌带汁的做法。",
      "朝の米粉屋台で抱羅粉を頼み、汁なしのたれあえにするか伝える。",
      "아침 쌀국수 가판에서 바오뤄펀을 주문하고 국물 없는 양념 비빔식인지 확인하세요."
    ),
    pitfallTip: t4("Contains peanuts or peanut-based sauce; tell staff clearly about allergies.", "含花生或花生酱；过敏请明确告知店员。", "落花生またはそのたれ入り。アレルギーを店員に伝えてください。", "땅콩이나 땅콩 소스가 들어갑니다. 알레르기가 있으면 직원에게 알리세요."),
    defaultOrderZh: "海南传统抱罗粉（一份）",
  },
  {
    id: "hi-qingbuliang",
    provinceId: "hainan",
    originCity: t4(
      "Sanya / Haikou",
      "三亚／海口",
      "三亜／海口",
      "싼야·하이커우"
    ),
    name: t4(
      "Hainan Coconut-Milk Qingbuliang",
      "海南鲜榨椰奶清补凉",
      "海南の生ココナッツミルク入り清補涼",
      "하이난 생코코넛 밀크 디저트 칭부량"
    ),
    zh: "海南鲜榨椰奶清补凉",
    pinyin: "Hǎinán qīngbǔliáng",
    course: "snacks-dimsum",
    portionSpec: t4("One small order; share several varieties", "一份小吃，可多点几种分享", "軽食一皿、数種類を分ける", "간식 한 접시, 여러 종류를 나눔"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: true,
    porkFree: true,
    authenticNote: t4(
      "Cold coconut milk covers taro balls, beans, barley, tropical fruit and shaved ice.",
      "冰椰奶浇芋圆、豆类、薏米、热带水果和刨冰。",
      "冷たいココナッツミルクにタロイモ団子、豆、ハトムギ、南国果物、かき氷を合わせる。",
      "차가운 코코넛 밀크에 타로 경단, 콩, 율무, 열대 과일, 빙수를 넣습니다."
    ),
    whereToOrderTip: t4(
      "At a qingbuliang dessert stall, choose fresh coconut milk and point out the fruit and bean toppings you want.",
      "清补凉糖水铺选鲜榨椰奶底，再挑喜欢的水果、豆类配料。",
      "清補涼の甘味店で搾りたてのココナッツミルクを選び、果物や豆の具を指定する。",
      "칭부량 디저트 가게에서 갓 짠 코코넛 밀크를 고르고 원하는 과일과 콩 고명을 지정하세요."
    ),
    pitfallTip: t4("For strict vegetarian diets, confirm vegetable oil and no meat stock.", "严格素食请确认用素油、不加肉汤。", "厳格な菜食なら植物油と肉だし不使用を確認。", "엄격한 채식은 식물성 기름과 고기 육수 사용 여부를 확인하세요."),
    defaultOrderZh: "海南鲜榨椰奶清补凉（一份）",
  },
  {
    id: "hm-char-siu-siuyuk",
    provinceId: "hk-macau",
    originCity: t4(
      "Hong Kong",
      "香港",
      "香港",
      "홍콩"
    ),
    name: t4(
      "Hong Kong Char Siu and Roast Pork Duo",
      "港式蜜汁叉烧拼化皮烧肉",
      "香港の叉焼と皮パリ豚バラ焼き盛り合わせ",
      "홍콩식 차슈와 바삭한 삼겹살구이 모둠"
    ),
    zh: "港式蜜汁叉烧拼化皮烧肉",
    pinyin: "Gǎngshì chāshāo pīn shāoròu",
    course: "signature-main",
    portionSpec: t4("One shared main, usually for two or three", "一盘主菜，通常供两三人分享", "主菜一皿、二～三人で分ける", "메인 요리 한 접시, 보통 두세 명이 나눔"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    porkFree: false,
    authenticNote: t4(
      "Honey-charred pork shoulder shares a plate with crackling roast pork belly.",
      "蜜汁半肥瘦叉烧拼酥脆烧腩仔。",
      "蜂蜜だれで焼いた豚肩肉の叉焼と、皮がパリパリの豚バラ焼きを盛り合わせる。",
      "꿀 양념을 발라 구운 돼지 어깨살 차슈와 껍질이 바삭한 삼겹살구이를 한 접시에 담습니다."
    ),
    whereToOrderTip: t4(
      "At a Hong Kong roast-meat counter, ask for half-fat char siu and crisp-skinned roast pork on one plate.",
      "香港烧味店点半肥瘦叉烧拼脆皮烧肉，请师傅现斩。",
      "香港の焼味店で脂身もある叉焼と皮のパリッとした焼肉を合い盛りで頼む。",
      "홍콩 구이 전문점에서 적당히 기름진 차슈와 껍질이 바삭한 삼겹살구이를 함께 썰어 달라고 하세요."
    ),
    pitfallTip: t4("Contains pork; unsuitable for pork-free diets.", "含猪肉，忌猪肉者不要点。", "豚肉入り。豚肉を避ける方には不向き。", "돼지고기가 들어 있어 돼지고기를 피하면 주문하지 마세요."),
    defaultOrderZh: "港式蜜汁叉烧拼化皮烧肉（一份）",
  },
  {
    id: "hm-wonton-noodles",
    provinceId: "hk-macau",
    originCity: t4(
      "Hong Kong",
      "香港",
      "香港",
      "홍콩"
    ),
    name: t4(
      "Hong Kong Bamboo-Pressed Shrimp Wonton Noodles",
      "香港传统竹升鲜虾云吞面",
      "香港の竹升麺・エビワンタン入り",
      "홍콩식 대나무 압착면 새우완탕 국수"
    ),
    zh: "香港传统竹升鲜虾云吞面",
    pinyin: "Xiānggǎng zhúshēng yúntūnmiàn",
    course: "noodles-rice",
    portionSpec: t4("One bowl per person", "每人一碗", "一人一杯", "한 사람당 한 그릇"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    porkFree: false,
    authenticNote: t4(
      "Shrimp-and-pork wontons sit beneath springy duck-egg noodles in flounder broth.",
      "鲜虾猪肉云吞卧在竹升蛋面下，浸大地鱼鲜汤。",
      "エビと豚肉のワンタンを、コシのある鴨卵入り竹升麺の下に入れ、干しカレイの出汁を注ぐ。",
      "새우와 돼지고기 완탕을 쫄깃한 오리알 반죽 면 아래에 담고 말린 가자미 육수를 붓습니다."
    ),
    whereToOrderTip: t4(
      "At a wonton-noodle shop, order the small bowl with shrimp wontons under the bamboo-pressed noodles.",
      "云吞面店点竹升鲜虾云吞面小碗，留意云吞通常藏在面底。",
      "雲呑麺店で小椀を頼み、麺の下に入ったエビワンタンを味わう。",
      "완탕면 전문점에서 작은 그릇을 주문하고 면 아래에 담긴 새우완탕을 찾아 드세요."
    ),
    pitfallTip: t4("Contains pork; unsuitable for pork-free diets.", "含猪肉，忌猪肉者不要点。", "豚肉入り。豚肉を避ける方には不向き。", "돼지고기가 들어 있어 돼지고기를 피하면 주문하지 마세요."),
    defaultOrderZh: "香港传统竹升鲜虾云吞面（一份）",
  },
  {
    id: "hm-boluoyou-milktea",
    provinceId: "hk-macau",
    originCity: t4(
      "Hong Kong",
      "香港",
      "香港",
      "홍콩"
    ),
    name: t4(
      "Pineapple Bun with Butter and Milk Tea",
      "港式冰火菠萝油配丝袜奶茶",
      "香港のバター入りパイナップルパンとミルクティー",
      "홍콩식 버터 파인애플번과 밀크티"
    ),
    zh: "港式冰火菠萝油配丝袜奶茶",
    pinyin: "Gǎngshì bīnghuǒ bōluóyóu",
    course: "snacks-dimsum",
    portionSpec: t4("One small order; share several varieties", "一份小吃，可多点几种分享", "軽食一皿、数種類を分ける", "간식 한 접시, 여러 종류를 나눔"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: true,
    porkFree: true,
    authenticNote: t4(
      "A hot cookie-crust bun clamps cold salted butter; the rich milk tea uses black tea.",
      "热脆菠萝包夹冰黄油，配浓香丝袜奶茶；包内没有菠萝。",
      "熱いクッキー生地のパンに冷たい有塩バターを挟み、濃い紅茶のミルクティーと楽しむ。果物のパイナップルは入らない。",
      "바삭하게 구운 따뜻한 번에 차가운 가염버터를 끼우고 진한 홍차 밀크티와 먹습니다. 빵에 파인애플 과육은 없습니다."
    ),
    whereToOrderTip: t4(
      "At a cha chaan teng, ask for a just-baked pineapple bun with cold butter and Hong Kong milk tea.",
      "茶餐厅点刚出炉的菠萝油，配一杯丝袜奶茶。",
      "茶餐廳で焼きたての菠蘿油と香港式ミルクティーを一緒に頼む。",
      "홍콩 차찬텡에서 갓 구운 버터 파인애플번과 홍콩식 밀크티를 함께 주문하세요."
    ),
    pitfallTip: t4("Contains dairy and egg; check ingredients if allergic.", "含乳制品和鸡蛋；过敏者请核实配料。", "乳製品と卵を含むため、アレルギーに注意。", "유제품과 달걀이 들어 있으니 알레르기에 주의하세요."),
    defaultOrderZh: "港式冰火菠萝油配丝袜奶茶（一份）",
  },
  {
    id: "hm-macau-egg-tart",
    provinceId: "hk-macau",
    originCity: t4(
      "Macau",
      "澳门",
      "マカオ",
      "마카오"
    ),
    name: t4(
      "Macau Caramelized Portuguese Egg Tart",
      "澳门葡式焦糖酥皮蛋挞",
      "マカオの焦がしカスタード入りポルトガル風エッグタルト",
      "마카오식 캐러멜 포르투갈 에그타르트"
    ),
    zh: "澳门葡式焦糖酥皮蛋挞",
    pinyin: "Àomén púshì dàngtǎ",
    course: "snacks-dimsum",
    portionSpec: t4("One small order; share several varieties", "一份小吃，可多点几种分享", "軽食一皿、数種類を分ける", "간식 한 접시, 여러 종류를 나눔"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: true,
    porkFree: true,
    authenticNote: t4(
      "Blistered custard sits in flaky puff-pastry spirals, a Coloane specialty since 1989.",
      "焦斑蛋奶馅盛于酥脆千层挞皮，是路环名点。",
      "こんがり焦げ目のついたカスタードを、何層にも重なるサクサクのパイ生地に詰める路環の名物。",
      "윗면이 캐러멜처럼 구워진 커스터드를 겹겹이 바삭한 페이스트리 속에 담은 콜로안 명물입니다."
    ),
    whereToOrderTip: t4(
      "At a Coloane bakery, ask which Portuguese egg tarts have just come out of the oven.",
      "路环饼店点葡式蛋挞时问哪一炉刚出炉。",
      "路環のパン店で、焼きたてのポルトガル風エッグタルトを尋ねる。",
      "콜로안 빵집에서 방금 구운 포르투갈식 에그타르트를 골라 보세요."
    ),
    pitfallTip: t4("Contains dairy and egg; check ingredients if allergic.", "含乳制品和鸡蛋；过敏者请核实配料。", "乳製品と卵を含むため、アレルギーに注意。", "유제품과 달걀이 들어 있으니 알레르기에 주의하세요."),
    defaultOrderZh: "澳门葡式焦糖酥皮蛋挞（一份）",
  },
  {
    id: "hm-crab-congee",
    provinceId: "hk-macau",
    originCity: t4(
      "Macau",
      "澳门",
      "マカオ",
      "마카오"
    ),
    name: t4(
      "Macau Whole Mud-Crab and Roe Congee",
      "澳门氹仔生滚水蟹膏蟹粥",
      "マカオ・タイパの蟹みそ入り水蟹粥",
      "마카오 타이파 게 내장죽"
    ),
    zh: "澳门氹仔生滚水蟹膏蟹粥",
    pinyin: "Àomén shuǐxiè zhōu",
    course: "hotpot-soup-grill",
    portionSpec: t4("One pot or platter to share; ingredients may be separate", "一锅或一大盘供分享，配菜可能另点", "鍋か大皿を分け、具材は別注文の場合あり", "냄비나 큰 접시를 나누고 재료는 별도 주문할 수 있음"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    porkFree: true,
    authenticNote: t4(
      "Broken rice turns velvety in sweet crab broth with orange roe.",
      "碎米煮成绵滑粥，吸收水蟹鲜汤与橙色蟹膏。",
      "砕いた米を蟹の甘い出汁でとろとろに煮込み、オレンジ色の蟹みそを加える。",
      "잘게 부순 쌀을 게의 달큰한 육수에 부드럽게 끓이고 주황빛 게 내장을 더합니다."
    ),
    whereToOrderTip: t4(
      "At a Taipa congee restaurant, ask whether the crab congee uses whole water crab and includes roe.",
      "氹仔粥店点水蟹粥时，确认用整只水蟹并有蟹膏。",
      "タイパの粥店で、水蟹を丸ごと使い蟹みそが入るか確かめる。",
      "타이파 죽집에서 게 한 마리를 통째로 쓰고 게 내장이 들어가는지 확인하세요."
    ),
    pitfallTip: t4("Contains crab; unsuitable for shellfish allergies.", "含螃蟹；甲壳类过敏者不要点。", "カニ入り。甲殻類アレルギーの方は避けてください。", "게가 들어 있으니 갑각류 알레르기가 있으면 피하세요."),
    defaultOrderZh: "澳门氹仔生滚水蟹膏蟹粥（一份）",
  },
  {
    id: "sn-huluji",
    provinceId: "shaanxi",
    originCity: t4(
      "Xi'an",
      "西安",
      "西安",
      "시안"
    ),
    name: t4(
      "Xi'an Tang-Style Crispy Whole Gourd Chicken",
      "长安传统香酥葫芦鸡",
      "西安・長安式の丸鶏揚げ「葫芦鶏」",
      "시안 장안식 통닭 튀김 후루지"
    ),
    zh: "长安传统香酥葫芦鸡",
    pinyin: "Cháng'ān húlújī",
    course: "signature-main",
    portionSpec: t4("One shared main, usually for two or three", "一盘主菜，通常供两三人分享", "主菜一皿、二～三人で分ける", "메인 요리 한 접시, 보통 두세 명이 나눔"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    porkFree: true,
    authenticNote: t4(
      "Whole chicken is simmered, steamed and fried for shattering skin and tender meat.",
      "整鸡经煮、蒸、炸三道工序，皮酥肉嫩，蘸椒盐。",
      "丸鶏をゆで、蒸し、最後に揚げる三段階で、皮は砕けるほど軽く、肉は柔らかい。椒塩を添える。",
      "통닭을 삶고 찐 뒤 튀겨 껍질은 바삭하고 살은 부드럽습니다. 화자오 소금을 곁들입니다."
    ),
    whereToOrderTip: t4(
      "At a Shaanxi restaurant, order a whole huluji and ask for pepper salt on the side.",
      "陕菜馆点整只葫芦鸡，请店家配椒盐。",
      "陝西料理店で丸ごとの葫芦鶏を頼み、椒塩を添えてもらう。",
      "산시 요릿집에서 통째로 튀긴 후루지를 주문하고 화자오 소금을 곁들이세요."
    ),
    pitfallTip: t4("Fish or chicken may contain bones; eat carefully.", "鱼或鸡可能有骨刺，食用时留意。", "魚や鶏の骨に注意して食べてください。", "생선이나 닭 뼈에 주의해 드세요."),
    defaultOrderZh: "长安传统香酥葫芦鸡（一份）",
  },
  {
    id: "sn-roujiamo",
    provinceId: "shaanxi",
    originCity: t4(
      "Xi'an",
      "西安",
      "西安",
      "시안"
    ),
    name: t4(
      "Xi'an Pork or Halal Beef Roujiamo",
      "西安腊汁肉夹馍 / 回坊清真腊牛肉夹馍",
      "西安の豚肉夾饃／回坊のハラール牛肉夾饃",
      "시안 돼지고기 러우자모·무슬림 거리 할랄 소고기 러우자모"
    ),
    zh: "西安腊汁肉夹馍 / 回坊清真腊牛肉夹馍",
    pinyin: "Xī'ān ròujiāmó",
    course: "snacks-dimsum",
    portionSpec: t4("One small order; share several varieties", "一份小吃，可多点几种分享", "軽食一皿、数種類を分ける", "간식 한 접시, 여러 종류를 나눔"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    halalCertifiedCommon: true,
    porkFree: true,
    authenticNote: t4(
      "Regular baijimo holds pork; Muslim Quarter shops sell halal cured-beef versions.",
      "普通腊汁肉夹馍是猪肉；回坊清真店供应腊牛肉夹馍。",
      "一般的な白吉饃には煮豚が入る。回坊の清真店では味付け牛肉入りを選べる。",
      "일반 바이지만 빵에는 양념 돼지고기가 들어가고 무슬림 거리의 할랄 가게에서는 양념 소고기 속을 고를 수 있습니다."
    ),
    whereToOrderTip: t4(
      "For the beef version, order la niurou jiamo at a Muslim Quarter shop displaying 清真 signage.",
      "牛肉版到回坊有“清真”标识的店点腊牛肉夹馍，别误点普通猪肉版。",
      "牛肉版なら回坊の「清真」表示がある店で腊牛肉夾饃を指定する。",
      "소고기 버전은 무슬림 거리에서 ‘清真’ 간판이 있는 가게의 양념 소고기 러우자모를 지정하세요."
    ),
    pitfallTip: t4("Only the cured-beef version from a certified 清真 shop is pork-free.", "只有清真店的腊牛肉版不含猪肉；普通版是猪肉。", "豚肉不使用なのは「清真」店の牛肉版のみ。通常版は豚肉。", "‘清真’ 식당의 소고기 버전만 돼지고기가 없습니다. 일반 버전은 돼지고기입니다."),
    defaultOrderZh: "清真腊牛肉夹馍（一个）",
  },
  {
    id: "sn-yangrou-paomo",
    provinceId: "shaanxi",
    originCity: t4(
      "Xi'an",
      "西安",
      "西安",
      "시안"
    ),
    name: t4(
      "Xi'an Halal Lamb-Broth Crumbled Flatbread",
      "西安清真牛羊肉泡馍",
      "西安のハラール羊・牛肉入りちぎりパンのスープ",
      "시안 할랄 양고기·소고기 빵 수프"
    ),
    zh: "西安清真牛羊肉泡馍",
    pinyin: "Xī'ān yángròu pàomó",
    course: "hotpot-soup-grill",
    portionSpec: t4("One pot or platter to share; ingredients may be separate", "一锅或一大盘供分享，配菜可能另点", "鍋か大皿を分け、具材は別注文の場合あり", "냄비나 큰 접시를 나누고 재료는 별도 주문할 수 있음"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    halalCertifiedCommon: true,
    porkFree: true,
    authenticNote: t4(
      "Tear bread into tiny pieces before it is braised in lamb broth; eat with sweet pickled garlic.",
      "饼掰成黄豆大小再入羊汤烩煮，配糖蒜；也可选机器切。",
      "パンを大豆ほどの大きさにちぎって羊の出汁で煮込み、甘酢漬けのニンニクを添える。機械切りも選べる。",
      "납작빵을 콩알만 하게 찢어 양고기 육수에 끓인 뒤 달콤한 절임 마늘을 곁들입니다. 기계로 썬 빵도 고를 수 있습니다."
    ),
    whereToOrderTip: t4(
      "At a Xi'an paomo shop, choose hand-torn bread and give the bowl back for lamb-broth cooking.",
      "西安泡馍店选自己掰馍，掰成黄豆大小后交回店员入羊汤烩煮。",
      "西安の泡饃店でパンを自分で小さくちぎり、店員に渡して羊の出汁で煮てもらう。",
      "시안 파오모 전문점에서 빵을 콩알만 하게 직접 찢어 직원에게 건네 육수에 끓여 달라고 하세요."
    ),
    pitfallTip: t4("Choose a restaurant displaying 清真 certification for halal compliance.", "需要清真饮食请选有“清真”标识的店。", "ハラールが必要なら「清真」表示のある店を選択。", "할랄 식단이면 ‘清真’ 표시가 있는 식당을 선택하세요."),
    defaultOrderZh: "清真羊肉泡馍（一碗，自己掰馍）",
  },
  {
    id: "sn-biangbiang",
    provinceId: "shaanxi",
    originCity: t4(
      "Xi'an",
      "西安",
      "西安",
      "시안"
    ),
    name: t4(
      "Shaanxi Garlic-Chili Oil Belt Noodles",
      "陕西关中油泼扯面（Biangbiang面）",
      "陝西・関中の油かけ幅広手延べ麺（ビャンビャン麺）",
      "산시 관중식 뜨거운 기름을 끼얹은 넓은 비앙비앙면"
    ),
    zh: "陕西关中油泼扯面（Biangbiang面）",
    pinyin: "Shǎnxī yóupō chěmiàn",
    course: "noodles-rice",
    portionSpec: t4("One bowl per person", "每人一碗", "一人一杯", "한 사람당 한 그릇"),
    spice: 1,
    firstTimerSafe: true,
    vegetarianFriendly: true,
    porkFree: true,
    authenticNote: t4(
      "Wide hand-pulled noodles receive garlic, scallions and chili, then sizzling rapeseed oil.",
      "宽扯面覆蒜末、葱和秦椒面，淋热菜籽油激香。",
      "幅広の手延べ麺にニンニク、葱、秦椒の粉をのせ、熱した菜種油を注いで香りを立たせる。",
      "손으로 늘인 넓은 면에 다진 마늘, 파, 고춧가루를 얹고 뜨거운 유채씨기름을 부어 향을 냅니다."
    ),
    whereToOrderTip: t4(
      "At a hand-pulled noodle shop, request freshly pulled belt noodles and watch for the hot-oil finish.",
      "现扯面馆点油泼扯面，请店家现扯宽面、热油现泼。",
      "手延べ麺の店で幅広麺を注文し、仕上げに熱い油をかけてもらう。",
      "수타 면집에서 넓은 면을 갓 뽑아 뜨거운 기름을 바로 끼얹어 달라고 하세요."
    ),
    pitfallTip: t4("For strict vegetarian diets, confirm vegetable oil and no meat stock.", "严格素食请确认用素油、不加肉汤。", "厳格な菜食なら植物油と肉だし不使用を確認。", "엄격한 채식은 식물성 기름과 고기 육수 사용 여부를 확인하세요."),
    defaultOrderZh: "陕西关中油泼扯面（Biangbiang面）（一份）",
  },
  {
    id: "sn-liangpi",
    provinceId: "shaanxi",
    originCity: t4(
      "Xi'an",
      "西安",
      "西安",
      "시안"
    ),
    name: t4(
      "Shaanxi Chilled Rice Ribbons and Wheat Gluten",
      "陕西秦镇米皮 / 麻酱酿皮",
      "陝西の秦鎮米皮／胡麻だれ酿皮",
      "산시 친전 쌀피·참깨 소스 밀피"
    ),
    zh: "陕西秦镇米皮 / 麻酱酿皮",
    pinyin: "Shǎnxī liángpí",
    course: "snacks-dimsum",
    portionSpec: t4("One small order; share several varieties", "一份小吃，可多点几种分享", "軽食一皿、数種類を分ける", "간식 한 접시, 여러 종류를 나눔"),
    spice: 1,
    firstTimerSafe: true,
    vegetarianFriendly: true,
    halalCertifiedCommon: true,
    porkFree: true,
    authenticNote: t4(
      "Cool rice or wheat ribbons with gluten take vinegar-chili oil or halal sesame sauce.",
      "凉米皮或酿皮配面筋、醋辣油，回坊可选清真麻酱味。",
      "冷たい米皮または小麦の酿皮に麺筋を添え、酢とラー油で和える。回坊では清真の胡麻だれも選べる。",
      "차가운 쌀피나 밀피에 밀글루텐을 얹고 식초와 고추기름으로 버무립니다. 무슬림 거리에서는 할랄 참깨 소스도 고를 수 있습니다."
    ),
    whereToOrderTip: t4(
      "Choose Qin Zhen rice sheets for vinegar-chili flavor, or order sesame-sauce niangpi in the Muslim Quarter.",
      "想吃醋辣味选秦镇米皮；想吃麻酱味到回坊点酿皮。",
      "酢とラー油なら秦鎮米皮、胡麻だれなら回坊の酿皮を選ぶ。",
      "식초·고추기름 맛은 친전 쌀피를, 참깨 소스 맛은 무슬림 거리의 밀피를 고르세요."
    ),
    pitfallTip: t4("Contains sesame; tell staff if you have a sesame allergy.", "含芝麻；芝麻过敏请告知店员。", "胡麻入り。アレルギーは店員に伝えてください。", "참깨가 들어 있으니 알레르기가 있으면 직원에게 알리세요."),
    defaultOrderZh: "陕西秦镇米皮 / 麻酱酿皮（一份）",
  },
  {
    id: "gs-lanzhou-beef-noodles",
    provinceId: "gansu",
    originCity: t4(
      "Lanzhou",
      "兰州",
      "蘭州",
      "란저우"
    ),
    name: t4(
      "Lanzhou Halal Hand-Pulled Beef Noodles",
      "兰州正宗清真牛肉面（二细/毛细）",
      "蘭州のハラール手延べ牛肉麺（二細／毛細）",
      "란저우 할랄 수타 소고기국수(중간 가는 면·아주 가는 면)"
    ),
    zh: "兰州正宗清真牛肉面（二细/毛细）",
    pinyin: "Lánzhōu niúròu miàn",
    course: "noodles-rice",
    portionSpec: t4("One bowl per person", "每人一碗", "一人一杯", "한 사람당 한 그릇"),
    spice: 1,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    halalCertifiedCommon: true,
    porkFree: true,
    authenticNote: t4(
      "Clear beef broth, white radish, red oil, green herbs and yellow hand-pulled noodles.",
      "清汤、白萝卜、红油、绿香菜蒜苗和黄面；可选二细或宽面。",
      "澄んだ牛肉出汁に白い大根、赤いラー油、緑の香菜とニンニクの芽、黄色い手延べ麺がそろう。",
      "맑은 소고기 육수에 흰 무, 붉은 고추기름, 푸른 고수와 마늘종, 노란 수타 면이 어우러집니다."
    ),
    whereToOrderTip: t4(
      "At a Lanzhou beef-noodle shop, specify erxi or maoxi noodle thickness before the cook pulls it.",
      "兰州牛肉面馆先选二细或毛细面型，再请师傅现拉。",
      "蘭州牛肉麺店で二細か毛細の太さを先に指定し、麺を打ってもらう。",
      "란저우 소고기국숫집에서 중간 가는 면이나 아주 가는 면을 먼저 골라 주문하세요."
    ),
    pitfallTip: t4("Choose a restaurant displaying 清真 certification for halal compliance.", "需要清真饮食请选有“清真”标识的店。", "ハラールが必要なら「清真」表示のある店を選択。", "할랄 식단이면 ‘清真’ 표시가 있는 식당을 선택하세요."),
    defaultOrderZh: "清真牛肉面（二细，一碗）",
  },
  {
    id: "gs-shouzhuayangrou",
    provinceId: "gansu",
    originCity: t4(
      "Lanzhou / Linxia",
      "兰州／临夏",
      "蘭州／臨夏",
      "란저우·린샤"
    ),
    name: t4(
      "Northwest Halal Poached Lamb Ribs",
      "甘肃清真手抓白条羔羊肉",
      "甘粛のハラールゆで子羊肉",
      "간쑤 할랄 삶은 어린 양고기"
    ),
    zh: "甘肃清真手抓白条羔羊肉",
    pinyin: "Gānsù shǒuzhuā yángròu",
    course: "signature-main",
    portionSpec: t4("One shared main, usually for two or three", "一盘主菜，通常供两三人分享", "主菜一皿、二～三人で分ける", "메인 요리 한 접시, 보통 두세 명이 나눔"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    halalCertifiedCommon: true,
    porkFree: true,
    authenticNote: t4(
      "Tender pasture lamb simmers simply and is eaten with raw garlic and pepper salt.",
      "牧场羔羊清煮，配生蒜和花椒盐，突出肉香。",
      "牧草で育った子羊をシンプルにゆで、香りを生かす。生ニンニクと花椒塩で食べる。",
      "초원에서 자란 어린 양을 담백하게 삶아 생마늘과 화자오 소금을 곁들여 고기 향을 즐깁니다."
    ),
    whereToOrderTip: t4(
      "At a halal lamb restaurant in Linxia or Lanzhou, request plain poached lamb and garlic-pepper salt.",
      "临夏或兰州清真羊肉馆点清煮白条羔羊，另要生蒜和花椒盐。",
      "臨夏か蘭州の清真羊肉店で、味付けを抑えたゆで子羊と生ニンニク、花椒塩を頼む。",
      "린샤나 란저우의 할랄 양고기집에서 담백하게 삶은 어린 양과 생마늘, 화자오 소금을 요청하세요."
    ),
    pitfallTip: t4("Choose a restaurant displaying 清真 certification for halal compliance.", "需要清真饮食请选有“清真”标识的店。", "ハラールが必要なら「清真」表示のある店を選択。", "할랄 식단이면 ‘清真’ 표시가 있는 식당을 선택하세요."),
    defaultOrderZh: "甘肃清真手抓白条羔羊肉（一份）",
  },
  {
    id: "gs-niangpizi",
    provinceId: "gansu",
    originCity: t4(
      "Dunhuang / Lanzhou",
      "敦煌／兰州",
      "敦煌／蘭州",
      "둔황·란저우"
    ),
    name: t4(
      "Dunhuang and Lanzhou Sesame Wheat-Starch Sheets",
      "敦煌/兰州高担酿皮子",
      "敦煌・蘭州の胡麻だれ酿皮子",
      "둔황·란저우식 참깨 소스 밀전분 피"
    ),
    zh: "敦煌/兰州高担酿皮子",
    pinyin: "Gāosǎo niàngpízi",
    course: "snacks-dimsum",
    portionSpec: t4("One small order; share several varieties", "一份小吃，可多点几种分享", "軽食一皿、数種類を分ける", "간식 한 접시, 여러 종류를 나눔"),
    spice: 1,
    firstTimerSafe: true,
    vegetarianFriendly: true,
    halalCertifiedCommon: true,
    porkFree: true,
    authenticNote: t4(
      "Thick steamed wheat-starch ribbons dress in sesame paste, garlic, vinegar and chili oil.",
      "蒸熟的厚麦淀粉酿皮拌芝麻酱、蒜汁、醋和辣油。",
      "厚めに蒸した小麦でんぷんの皮を、胡麻ペースト、ニンニク汁、酢、ラー油で和える。",
      "두툼하게 찐 밀전분 피를 참깨 소스, 마늘즙, 식초, 고추기름에 버무립니다."
    ),
    whereToOrderTip: t4(
      "At a niangpizi stall, ask for thick steamed sheets and have the sesame, vinegar and chili mixed to order.",
      "酿皮摊点厚切现拌款，芝麻酱、醋和辣油按口味加。",
      "酿皮子の屋台で厚切りを頼み、胡麻だれ、酢、ラー油を好みの量で和えてもらう。",
      "밀피 노점에서 두툼하게 썬 피를 고르고 참깨 소스, 식초, 고추기름을 취향껏 넣어 달라고 하세요."
    ),
    pitfallTip: t4("Contains sesame; tell staff if you have a sesame allergy.", "含芝麻；芝麻过敏请告知店员。", "胡麻入り。アレルギーは店員に伝えてください。", "참깨가 들어 있으니 알레르기가 있으면 직원에게 알리세요."),
    defaultOrderZh: "敦煌/兰州高担酿皮子（一份）",
  },
  {
    id: "gs-milk-egg-laozao",
    provinceId: "gansu",
    originCity: t4(
      "Lanzhou",
      "兰州",
      "蘭州",
      "란저우"
    ),
    name: t4(
      "Lanzhou Milk, Egg and Sweet Rice Brew",
      "兰州正宁路牛奶鸡蛋醪糟",
      "蘭州・正寧路の牛乳卵入り甘酒粥",
      "란저우 정닝루 우유 달걀 단술 디저트"
    ),
    zh: "兰州正宁路牛奶鸡蛋醪糟",
    pinyin: "Lánzhōu niúnǎi jīdàn láozāo",
    course: "snacks-dimsum",
    portionSpec: t4("One small order; share several varieties", "一份小吃，可多点几种分享", "軽食一皿、数種類を分ける", "간식 한 접시, 여러 종류를 나눔"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: true,
    halalCertifiedCommon: true,
    porkFree: true,
    authenticNote: t4(
      "Warm milk and egg hold fermented sweet rice, sesame, raisins, peanuts and walnuts.",
      "热牛奶蛋花配甜醪糟、芝麻、葡萄干、花生和核桃。",
      "温かい牛乳と卵に甘い発酵米、胡麻、干しブドウ、落花生、クルミを合わせる。",
      "따뜻한 우유와 달걀에 달콤한 발효 쌀, 참깨, 건포도, 땅콩, 호두를 넣습니다."
    ),
    whereToOrderTip: t4(
      "On Lanzhou's Zhengning Road, order it freshly cooked and check the sesame and nut toppings.",
      "兰州正宁路点现煮牛奶鸡蛋醪糟，确认芝麻、花生和核桃配料。",
      "蘭州の正寧路で作りたてを頼み、胡麻、落花生、クルミの具を確認する。",
      "란저우 정닝루에서 갓 끓인 것을 주문하고 참깨, 땅콩, 호두 고명을 확인하세요."
    ),
    pitfallTip: t4("Fermented rice may retain trace alcohol; strict abstainers should verify. Also contains nuts.", "醪糟可能残留微量酒精；严格禁酒者请核实。另含坚果。", "発酵米に微量のアルコールが残る場合あり。禁酒の方は確認。ナッツ入り。", "발효 쌀에 미량의 알코올이 남을 수 있습니다. 금주 중이면 확인하세요. 견과류도 들어 있습니다."),
    defaultOrderZh: "兰州正宁路牛奶鸡蛋醪糟（一份）",
  },
  {
    id: "xj-red-willow-lamb",
    provinceId: "xinjiang",
    originCity: t4(
      "Urumqi / Kashgar",
      "乌鲁木齐／喀什",
      "ウルムチ／カシュガル",
      "우루무치·카슈가르"
    ),
    name: t4(
      "Xinjiang Red-Willow Charcoal Lamb Skewers",
      "新疆红柳枝炭烤羊肉串",
      "新疆の紅柳枝炭火焼き羊肉串",
      "신장식 홍류나무 가지 숯불 양꼬치"
    ),
    zh: "新疆红柳枝炭烤羊肉串",
    pinyin: "Xīnjiāng hóngliǔ yángròu chuàn",
    course: "hotpot-soup-grill",
    portionSpec: t4("One pot or platter to share; ingredients may be separate", "一锅或一大盘供分享，配菜可能另点", "鍋か大皿を分け、具材は別注文の場合あり", "냄비나 큰 접시를 나누고 재료는 별도 주문할 수 있음"),
    spice: 1,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    halalCertifiedCommon: true,
    porkFree: true,
    authenticNote: t4(
      "Lamb and tail fat roast on fresh red-willow twigs beneath cumin and chili.",
      "羊肉与羊尾油相间串红柳枝炭烤，撒孜然辣椒。",
      "羊肉と羊の尾脂を紅柳の枝に交互に刺し、炭火で焼いてクミンと唐辛子を振る。",
      "양고기와 양 꼬리 기름을 홍류나무 가지에 번갈아 꿰어 숯불에 굽고 커민과 고춧가루를 뿌립니다."
    ),
    whereToOrderTip: t4(
      "At a charcoal-grill stall, specify red-willow lamb skewers and request cumin and chili to taste.",
      "炭烤摊点红柳枝羊肉串，孜然和辣椒按口味撒。",
      "炭火屋台で紅柳枝の羊肉串を指定し、クミンと唐辛子の量を伝える。",
      "숯불 꼬치 노점에서 홍류나무 가지 양꼬치를 지정하고 커민과 고춧가루 양을 조절하세요."
    ),
    pitfallTip: t4("Choose a restaurant displaying 清真 certification for halal compliance.", "需要清真饮食请选有“清真”标识的店。", "ハラールが必要なら「清真」表示のある店を選択。", "할랄 식단이면 ‘清真’ 표시가 있는 식당을 선택하세요."),
    defaultOrderZh: "新疆红柳枝炭烤羊肉串（一份）",
  },
  {
    id: "xj-dapanji",
    provinceId: "xinjiang",
    originCity: t4(
      "Urumqi / Shawan",
      "乌鲁木齐／沙湾",
      "ウルムチ／沙湾",
      "우루무치·사완"
    ),
    name: t4(
      "Xinjiang Big-Plate Chicken with Belt Noodles",
      "新疆沙湾大盘鸡（配皮带面）",
      "新疆・沙湾の大皿鶏と幅広麺",
      "신장 사완식 큰 접시 닭조림과 넓은 면"
    ),
    zh: "新疆沙湾大盘鸡（配皮带面）",
    pinyin: "Xīnjiāng dàpánjī",
    course: "signature-main",
    portionSpec: t4("One shared main, usually for two or three", "一盘主菜，通常供两三人分享", "主菜一皿、二～三人で分ける", "메인 요리 한 접시, 보통 두세 명이 나눔"),
    spice: 2,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    halalCertifiedCommon: true,
    porkFree: true,
    authenticNote: t4(
      "Bone-in chicken, potatoes and peppers make rich gravy for wide belt noodles.",
      "带骨鸡块、土豆和甜椒炖出浓汁，最后拌入皮带面。",
      "骨付き鶏、ジャガイモ、ピーマンを煮た濃い煮汁に、幅広の皮帯麺を最後に絡める。",
      "뼈 있는 닭고기, 감자, 피망을 조린 진한 국물에 넓은 띠면을 마지막에 비벼 먹습니다."
    ),
    whereToOrderTip: t4(
      "At a Xinjiang restaurant, order dapanji with separate belt noodles to soak up the sauce.",
      "新疆菜馆点大盘鸡时加点皮带面，等鸡汁炖好再拌入。",
      "新疆料理店で大盤鶏と皮帯麺を頼み、煮汁ができてから麺を混ぜる。",
      "신장 요릿집에서 다판지와 넓은 띠면을 함께 주문해 조림 국물이 완성된 뒤 비벼 드세요."
    ),
    pitfallTip: t4("Fish or chicken may contain bones; eat carefully.", "鱼或鸡可能有骨刺，食用时留意。", "魚や鶏の骨に注意して食べてください。", "생선이나 닭 뼈에 주의해 드세요."),
    defaultOrderZh: "新疆沙湾大盘鸡（配皮带面）（一份）",
  },
  {
    id: "xj-kaobaozi",
    provinceId: "xinjiang",
    originCity: t4(
      "Kashgar / Urumqi",
      "喀什／乌鲁木齐",
      "カシュガル／ウルムチ",
      "카슈가르·우루무치"
    ),
    name: t4(
      "Kashgar Tandoor-Baked Lamb Samsa",
      "新疆喀什馕坑羊肉烤包子",
      "カシュガルの窯焼き羊肉サムサ",
      "카슈가르 화덕 양고기 삼사"
    ),
    zh: "新疆喀什馕坑羊肉烤包子",
    pinyin: "Kāshí kǎo bāozi",
    course: "snacks-dimsum",
    portionSpec: t4("One small order; share several varieties", "一份小吃，可多点几种分享", "軽食一皿、数種類を分ける", "간식 한 접시, 여러 종류를 나눔"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    halalCertifiedCommon: true,
    porkFree: true,
    authenticNote: t4(
      "Thin pastry filled with lamb, onion and pepper bakes against hot tandoor walls.",
      "薄皮包鲜羊肉、白洋葱和胡椒，贴馕坑壁烤至金黄。",
      "薄い生地で羊肉、白玉ネギ、コショウを包み、ナン窯の内壁に貼ってきつね色に焼く。",
      "얇은 반죽에 양고기, 흰 양파, 후추를 넣고 난 화덕 벽에 붙여 노릇하게 굽습니다."
    ),
    whereToOrderTip: t4(
      "At a nang-oven bakery, ask for lamb samsa straight from the oven.",
      "馕坑铺点羊肉烤包子，挑刚从坑壁取出的热包子。",
      "ナン窯の店で、窯から出したばかりの羊肉サムサを頼む。",
      "난 화덕 빵집에서 막 화덕에서 꺼낸 양고기 삼사를 골라 보세요."
    ),
    pitfallTip: t4("Choose a restaurant displaying 清真 certification for halal compliance.", "需要清真饮食请选有“清真”标识的店。", "ハラールが必要なら「清真」表示のある店を選択。", "할랄 식단이면 ‘清真’ 표시가 있는 식당을 선택하세요."),
    defaultOrderZh: "新疆喀什馕坑羊肉烤包子（一份）",
  },
  {
    id: "xj-zhuafan",
    provinceId: "xinjiang",
    originCity: t4(
      "Urumqi / Kashgar",
      "乌鲁木齐／喀什",
      "ウルムチ／カシュガル",
      "우루무치·카슈가르"
    ),
    name: t4(
      "Xinjiang Lamb, Carrot and Raisin Pilaf",
      "新疆清真羊排手抓饭",
      "新疆の羊あばら肉・ニンジン・干しブドウの炊き込みご飯",
      "신장식 양갈비·당근·건포도 필라프"
    ),
    zh: "新疆清真羊排手抓饭",
    pinyin: "Xīnjiāng shǒuzhuā fàn",
    course: "noodles-rice",
    portionSpec: t4("One bowl per person", "每人一碗", "一人一杯", "한 사람당 한 그릇"),
    spice: 0,
    firstTimerSafe: true,
    vegetarianFriendly: false,
    halalCertifiedCommon: true,
    porkFree: true,
    authenticNote: t4(
      "Rice braises in lamb broth with yellow and orange carrots and raisins.",
      "米饭以羊汤焖熟，配黄胡萝卜、红胡萝卜和葡萄干。",
      "米を羊の出汁で炊き、黄色とオレンジ色のニンジン、干しブドウ、羊あばら肉を合わせる。",
      "쌀을 양고기 육수로 지으며 노란 당근과 주황 당근, 건포도, 양갈비를 함께 넣습니다."
    ),
    whereToOrderTip: t4(
      "At a Xinjiang pilaf shop, request the lamb-rib version and ask for a fresh batch from the cauldron.",
      "新疆抓饭店点羊排抓饭，选大锅刚焖好的米饭。",
      "新疆の抓飯店で羊あばら肉入りを指定し、大鍋で炊きたてのものを頼む。",
      "신장 필라프 전문점에서 양갈비가 들어간 갓 지은 큰 솥밥을 주문하세요."
    ),
    pitfallTip: t4("Choose a restaurant displaying 清真 certification for halal compliance.", "需要清真饮食请选有“清真”标识的店。", "ハラールが必要なら「清真」表示のある店を選択。", "할랄 식단이면 ‘清真’ 표시가 있는 식당을 선택하세요."),
    defaultOrderZh: "新疆清真羊排手抓饭（一份）",
  },
];
