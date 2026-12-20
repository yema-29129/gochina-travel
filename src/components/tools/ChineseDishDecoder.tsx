"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Flame,
  Leaf,
  Maximize2,
  Search,
  Sparkles,
  ThumbsUp,
} from "lucide-react";
import { L, Lang, t4, tx } from "@/lib/i18n";
import { downloadShowCardPng, ShowCard, useShowCard } from "@/components/ShowCard";
import { SaveCardButton } from "@/components/SaveCardButton";

interface DishEntry {
  id: string;
  zh: string;
  pinyin: string;
  /** Funny/literal menu translation if misleading */
  literal?: L;
  /** Real dish name & ingredients */
  real: L;
  /** 0 = Not spicy, 1 = Mild, 2 = Medium, 3 = Very Spicy */
  spice: 0 | 1 | 2 | 3;
  /** True if strictly safe for vegetarians (no meat, no meat broth/chicken bouillon/lard by default) */
  strictVeg: boolean;
  /** True if often cooked with hidden meat broth, minced pork, chicken bouillon, or lard */
  hiddenMeatBroth?: boolean;
  /** True if contains offal, blood, feet, or unusual cuts */
  hasOffal?: boolean;
  /** True if widely loved by first-time Western visitors */
  westernFriendly: boolean;
  note?: L;
}

const DISHES: DishEntry[] = [
  // --- Funny / Misleading Reddit Favorites ---
  {
    id: "lu-da-gun",
    zh: "驴打滚",
    pinyin: "Lǘ dǎ gǔn",
    literal: t4("Rolling Donkey", "直译：驴子打滚", "直訳：ロバの寝返り", "직역: 구르는 당나귀"),
    real: t4(
      "Sweet glutinous rice rolls filled with red bean paste & dusted in roasted soybean flour (ZERO donkey!)",
      "老北京传统甜点：糯米卷红豆沙外裹黄豆面（不含任何驴肉！）",
      "あんこ入りもち米ロールのきな粉まぶし（ロバ肉は一切なし！）",
      "팥소를 넣은 찹쌀떡에 콩가루를 묻힌 베이징 전통 디저트 (당나귀 고기 0%!)"
    ),
    spice: 0,
    strictVeg: true,
    westernFriendly: true,
  },
  {
    id: "shi-zi-tou",
    zh: "狮子头",
    pinyin: "Shīzi tóu",
    literal: t4("Lion's Head", "直译：狮子头", "直訳：ライオンの頭", "직역: 사자 머리"),
    real: t4(
      "Giant, melt-in-your-mouth braised pork meatball simmered with napa cabbage (ZERO lion!)",
      "淮扬名菜：超大号软嫩红烧/清炖猪肉丸配白菜（不含狮子！）",
      "白菜と煮込んだ巨大なふわふわ豚肉団子（ライオンではありません！）",
      "배추와 함께 푹 끓인 큼직하고 부드러운 돼지고기 완자 (사자 고기 아님!)"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "fu-qi-fei-pian",
    zh: "夫妻肺片",
    pinyin: "Fūqī fèipiàn",
    literal: t4("Husband & Wife Lung Slices", "直译：夫妻的肺片", "直訳：夫婦の肺スライス", "직역: 부부 폐 조각"),
    real: t4(
      "Chilled Sichuan spicy sliced beef, beef tripe & ox tongue in chili-numbing oil & peanuts",
      "四川名凉菜：麻辣红油拌牛肉、牛肚、牛舌切片配花生碎",
      "牛肉・牛ハチノス・牛タンの四川麻辣冷菜（ピーナッツ添え）",
      "소고기·소 양·우설 슬라이스에 마라 고추기름과 땅콩을 버무린 사천 냉채"
    ),
    spice: 3,
    strictVeg: false,
    hasOffal: true,
    westernFriendly: false,
  },
  {
    id: "ma-yi-shang-shu",
    zh: "蚂蚁上树",
    pinyin: "Mǎyǐ shàng shù",
    literal: t4("Ants Climbing a Tree", "直译：蚂蚁爬树", "直訳：木に登るアリ", "직역: 나무에 오르는 개미"),
    real: t4(
      "Savory glass vermicelli noodles stir-fried with minced pork & scallions (ZERO ants!)",
      "肉末炒粉丝：粉丝挂满咸香微辣的猪肉末（不含蚂蚁！）",
      "豚ひき肉と春雨のピリ辛炒め（アリは入っていません！）",
      "다진 돼지고기와 당면을 짭조름하게 볶은 요리 (개미 0%!)"
    ),
    spice: 1,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "yu-xiang-rou-si",
    zh: "鱼香肉丝",
    pinyin: "Yúxiāng ròusī",
    literal: t4("Fish-Fragrant Shredded Pork", "直译：有鱼味的肉丝", "直訳：魚香りの細切り豚肉", "직역: 생선 향 돼지고기 채볶음"),
    real: t4(
      "Sweet, tangy & garlicky shredded pork with wood-ear mushrooms & bamboo shoots (ZERO fish!)",
      "酸甜微辣蒜香炒猪瘦肉丝配木耳笋丝（完全不含鱼肉！）",
      "甘酸っぱくピリ辛な豚細切りとキクラゲの炒め物（魚不使用！）",
      "새콤달콤 마늘향 소스에 돼지고기 채·목이버섯을 볶은 요리 (생선 0%!)"
    ),
    spice: 1,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "fo-tiao-qiang",
    zh: "佛跳墙",
    pinyin: "Fó tiào qiáng",
    literal: t4("Buddha Jumps Over the Wall", "直译：佛跳墙", "直訳：仏も塀を飛び越える", "직역: 부처가 담을 넘다"),
    real: t4(
      "Luxury Fujian slow-simmered soup packed with abalone, sea cucumber, scallop & pork (NOT vegetarian!)",
      "福建顶级高汤：鲍鱼、海参、干贝、蹄筋慢炖（纯荤菜，非素食！）",
      "アワビ・ナマコ・貝柱・豚肉を煮込んだ高級スープ（精進料理ではない！）",
      "전복·해삼·관자·돼지고기를 푹 고은 최고급 보양탕 (채식 아님!)"
    ),
    spice: 0,
    strictVeg: false,
    hiddenMeatBroth: true,
    westernFriendly: false,
  },
  {
    id: "song-shu-gui-yu",
    zh: "松鼠桂鱼",
    pinyin: "Sōngshǔ guìyú",
    literal: t4("Squirrel Mandarin Fish", "直译：松鼠和桂鱼", "直訳：リス型ケツギョ", "직역: 다람쥐 쏘가리"),
    real: t4(
      "Crispy deep-fried deboned mandarin fish carved like a fluffy tail in sweet-and-sour sauce (ZERO squirrel!)",
      "苏帮名菜：去骨炸至酥脆的桂鱼淋酸甜茄汁，形似松鼠（不含松鼠！）",
      "骨抜き白身魚の唐揚げに甘酢あんをかけた蘇州名物（リス不使用！）",
      "뼈를 발라 바삭하게 튀긴 생선에 새콤달콤 소스를 부은 쑤저우 명물 (다람쥐 0%!)"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "lao-po-bing",
    zh: "老婆饼",
    pinyin: "Lǎopó bǐng",
    literal: t4("Wife Cake", "直译：老婆做的/老婆饼", "直訳：妻ケーキ", "직역: 아내 빵"),
    real: t4(
      "Flaky Cantonese pastry with a chewy, lightly sweet winter-melon & sesame filling",
      "广式酥皮甜饼：冬瓜蓉软糯微甜夹心（常含猪油起酥）",
      "サクサク生地に冬瓜あんが入った広東の甘い焼き菓子",
      "바삭한 페이스트리 속에 달콤쫀득한 동과 앙금이 든 광둥식 과자"
    ),
    spice: 0,
    strictVeg: false,
    hiddenMeatBroth: true,
    westernFriendly: true,
    note: t4("Traditional crust often uses lard.", "传统酥皮常使用猪油起酥。", "伝統的な生地はラード使用が多い。", "전통 반죽에 라드(돼지기름)가 들어갈 수 있음."),
  },
  {
    id: "sa-niao-niu-wan",
    zh: "撒尿牛丸",
    pinyin: "Sāniào niúwán",
    literal: t4("Peeing Beef Balls", "直译：会撒尿的牛肉丸", "直訳：おしっこ牛肉団子", "직역: 오줌 싸는 소고기 완자"),
    real: t4(
      "Super-bouncy beef meatballs stuffed with hot savory broth that squirts when you bite in!",
      "港式/潮汕爆汁牛肉丸：内藏热肉汁，咬开会爆浆，小心烫嘴！",
      "噛むと熱々スープが飛び出す弾力抜群の牛肉団子！",
      "한 입 베어 물면 뜨거운 육즙이 톡 터지는 탱글탱글한 소고기 완자!"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "niu-jin-wan",
    zh: "牛筋丸",
    pinyin: "Niújīn wán",
    literal: t4("Beef Tendon Balls (vs 牛肉丸)", "潮汕牛筋丸（对比：牛肉丸）", "牛すじ団子（牛肉丸との違い）", "소 힘줄 완자 (牛肉丸과 비교)"),
    real: t4(
      "Extra-chewy Chaoshan beef meatballs mixed with diced beef tendon — crunchier & bouncier than smooth 牛肉丸",
      "潮汕牛肉丸中加入颗粒牛筋，比纯牛肉丸更有嚼劲、更弹牙爆汁",
      "牛すじを混ぜた潮州名物団子。滑らかな牛肉丸より歯ごたえ強め",
      "소 힘줄을 섞어 일반 소고기 완자(牛肉丸)보다 훨씬 쫄깃하고 탱탱한 완자"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "niu-rou-wan",
    zh: "牛肉丸",
    pinyin: "Niúròu wán",
    literal: t4("Pure Beef Balls (vs 牛筋丸)", "潮汕纯牛肉丸（更细腻嫩滑）", "牛肉団子（滑らかタイプ）", "순수 소고기 완자 (부드러운 식감)"),
    real: t4(
      "Smooth, tender, springy hand-pounded Chaoshan pure beef meatballs (no chewy tendon bits)",
      "手打纯牛肉丸，口感细腻弹嫩，不含粗牛筋颗粒",
      "手打ちの滑らかでジューシーな純牛肉団子（牛すじなし）",
      "힘줄 없이 부드럽고 탄력 있게 빚은 순수 소고기 완자"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "hu-pi-qing-jiao",
    zh: "虎皮青椒",
    pinyin: "Hǔpí qīngjiāo",
    literal: t4("Tiger-Skin Green Peppers", "直译：老虎皮青椒", "直訳：トラ皮ピーマン", "직역: 호랑이 가죽 고추"),
    real: t4(
      "Pan-blistered mild green peppers seared until spotted like tiger skin, glazed in garlic-soy vinegar",
      "微辣青椒干煸出虎皮焦斑，淋蒜蓉糖醋酱汁，极度下饭",
      "焼き目を付けた甘長唐辛子のニンニク甘酢醤油炒め",
      "겉을 노릇하게 구운 풋고추에 마늘·간장·식초 소스를 입힌 요리"
    ),
    spice: 1,
    strictVeg: true,
    westernFriendly: true,
  },
  {
    id: "jiao-hua-ji",
    zh: "叫花鸡",
    pinyin: "Jiàohuā jī",
    literal: t4("Beggar's Chicken", "直译：乞丐鸡", "直訳：乞食鶏", "직역: 거지 닭"),
    real: t4(
      "Hangzhou specialty: whole spiced chicken wrapped in fragrant lotus leaves & slow-baked until fall-off-the-bone",
      "杭州名菜：整鸡裹荷叶与泥壳慢烤，肉质酥烂鲜香",
      "ハスの葉で包んで蒸し焼きにした杭州名物のほろほろ丸鶏",
      "연잎에 싸서 푹 구워 살이 부드럽게 발라지는 항저우 명물 통닭"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "long-jing-xia-ren",
    zh: "龙井虾仁",
    pinyin: "Lóngjǐng xiārén",
    literal: t4("Dragon Well Shrimp", "直译：龙井茶炒虾仁", "直訳：龍井茶エビ炒め", "직역: 용정차 새우볶음"),
    real: t4(
      "Delicate, silky river shrimp stir-fried with fragrant Hangzhou Longjing green tea leaves",
      "杭州名菜：嫩滑河虾仁配清香龙井新茶清炒，鲜美清淡",
      "ぷりぷりの川エビと龍井緑茶の爽やかな杭州炒め",
      "부드러운 민물새우를 향긋한 항저우 용정 녹차 잎과 가볍게 볶은 요리"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "guo-qiao-mi-xian",
    zh: "过桥米线",
    pinyin: "Guòqiáo mǐxiàn",
    literal: t4("Crossing-the-Bridge Noodles", "直译：过桥米线", "直訳：橋渡りビーフン", "직역: 다리 건너는 쌀국수"),
    real: t4(
      "Yunnan steaming chicken/pork broth served with separate plates of rice noodles, sliced meat & veggies to dunk in",
      "云南名小吃：滚烫高汤配生肉片、蔬菜与米线，现烫现吃",
      "熱々スープに別皿の米麺・肉・野菜を入れて食べる雲南名物",
      "뜨거운 육수에 쌀국수·고기·채소를 직접 넣어 익혀 먹는 윈난 명물"
    ),
    spice: 0,
    strictVeg: false,
    hiddenMeatBroth: true,
    westernFriendly: true,
  },

  // --- Classic Safe Crowd-Pleasers ---
  {
    id: "gong-bao-ji-ding",
    zh: "宫保鸡丁",
    pinyin: "Gōngbǎo jīdīng",
    real: t4(
      "Kung Pao Chicken: diced chicken, crunchy peanuts & scallions in sweet-tangy mild chili sauce",
      "经典川菜：鸡丁、酥脆花生米与大葱段，微辣酸甜",
      "鶏肉とピーナッツの甘辛ピリ辛炒め（宮保鶏丁）",
      "닭고기·바삭한 땅콩·대파를 새콤매콤하게 볶은 궁바오지딩"
    ),
    spice: 1,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "ma-po-dou-fu",
    zh: "麻婆豆腐",
    pinyin: "Mápó dòufu",
    real: t4(
      "Silky tofu in numbing Sichuan peppercorn & chili bean sauce — CAUTION: almost always contains minced pork/beef!",
      "嫩豆腐配麻辣豆瓣酱，注意：传统做法几乎都含猪肉/牛肉末！",
      "痺れる辛さの四川麻婆豆腐（注意：通常は豚/牛ひき肉入り！）",
      "얼얼한 사천 마파두부 — 주의: 대부분 다진 돼지고기/소고기가 들어감!"
    ),
    spice: 3,
    strictVeg: false,
    hiddenMeatBroth: true,
    westernFriendly: true,
  },
  {
    id: "fan-qie-chao-dan",
    zh: "番茄炒蛋",
    pinyin: "Fānqié chǎodàn",
    real: t4(
      "Tomato & Scrambled Eggs: China's #1 comfort dish, slightly sweet & savory, great over white rice",
      "国民第一家常菜：软嫩炒蛋配酸甜番茄汁，拌米饭绝配",
      "トマトとふわふわ卵の炒め物。中国の定番家庭料理",
      "토마토와 부드러운 스크램블 에그 볶음. 중국 대표 집밥 메뉴"
    ),
    spice: 0,
    strictVeg: true,
    westernFriendly: true,
    note: t4("Contains egg; vegetarian-friendly.", "含鸡蛋，蛋素友好。", "卵使用・ベジタリアンOK。", "계란 포함, 채식주의자 OK."),
  },
  {
    id: "xiao-long-bao",
    zh: "小笼包",
    pinyin: "Xiǎolóngbāo",
    real: t4(
      "Shanghai Steamed Soup Dumplings: delicate wrappers filled with pork & hot savory broth (nibble a tiny hole first!)",
      "江南名点：薄皮鲜肉灌汤小笼包，先咬小口喝汤防烫嘴",
      "熱々スープが詰まった上海名物の小籠包",
      "육즙이 가득한 상하이 대표 딤섬 샤오롱바오 (먼저 구멍을 내어 국물부터!)"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "sheng-jian-bao",
    zh: "生煎包",
    pinyin: "Shēngjiānbāo",
    real: t4(
      "Shanghai Pan-Fried Pork Buns: crispy golden sesame bottom, fluffy top, juicy soup inside",
      "上海生煎馒头：底焦脆、皮松软、内藏滚烫肉汁与葱花芝麻",
      "底がカリカリ、中から肉汁あふれる上海焼き小籠包",
      "바닥은 바삭하고 속은 육즙 가득한 상하이식 군만두 셩젠바오"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "guo-bao-rou",
    zh: "锅包肉",
    pinyin: "Guōbāoròu",
    real: t4(
      "Northeast China Crispy Sweet & Sour Pork: thin pork slices fried shatteringly crisp in tangy amber glaze",
      "东北招牌名菜：薄猪里脊炸至极酥脆，裹琥珀色酸甜汁",
      "薄切り豚肉のカリカリ揚げ甘酢ソース（東北名物）",
      "얇게 썬 돼지고기를 바삭하게 튀겨 새콤달콤 소스를 입힌 꿔바로우"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "yang-zhou-chao-fan",
    zh: "扬州炒饭",
    pinyin: "Yángzhōu chǎofàn",
    real: t4(
      "Yangzhou Fried Rice: fluffy wok-fried rice with egg, shrimp, diced ham/pork, peas & carrots",
      "经典炒饭：蛋花、虾仁、火腿丁、青豆与胡萝卜粒炒至粒粒分明",
      "卵・エビ・ハム・野菜入りの定番五目チャーハン",
      "계란·새우·햄·완두콩을 고슬고슬하게 볶은 양저우 볶음밥"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "tang-cu-li-ji",
    zh: "糖醋里脊",
    pinyin: "Tángcù lǐjǐ",
    real: t4(
      "Sweet & Sour Pork Tenderloin: crispy bite-sized pork strips glazed in bright sweet-and-sour sauce",
      "外酥里嫩的炸猪里脊条，裹浓郁酸甜糖醋汁，零踩雷",
      "豚ヒレ肉のサクサク甘酢あんかけ（万人受け）",
      "바삭하게 튀긴 돼지 안심에 새콤달콤 탕수 소스를 버무린 요리"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "suan-la-tu-dou-si",
    zh: "酸辣土豆丝",
    pinyin: "Suānlà tǔdòusī",
    real: t4(
      "Crunchy Hot & Sour Shredded Potatoes: julienned potatoes stir-fried with vinegar & dried chili",
      "爽脆开胃素菜：细切土豆丝配陈醋与干辣椒快炒",
      "シャキシャキ細切りじゃがいもの酸辣炒め",
      "아삭하게 채 썬 감자를 식초와 고추로 새콤매콤하게 볶은 요리"
    ),
    spice: 1,
    strictVeg: true,
    westernFriendly: true,
  },
  {
    id: "di-san-xian",
    zh: "地三鲜",
    pinyin: "Dì sān xiān",
    real: t4(
      "Three Earth Treasures: tender flash-fried potato, eggplant & green bell pepper in rich savory garlic glaze",
      "东北经典素菜：土豆、茄子、青椒过油后蒜香红烧，超级下饭",
      "じゃがいも・ナス・ピーマンのとろみニンニク醤油炒め",
      "감자·가지·피망을 튀긴 뒤 짭조름한 마늘 간장 소스에 볶은 지삼선"
    ),
    spice: 0,
    strictVeg: true,
    westernFriendly: true,
  },
  {
    id: "jun-tang-huo-guo",
    zh: "菌汤火锅",
    pinyin: "Jùntāng huǒguō",
    real: t4(
      "Wild Mushroom Broth Hotpot: fragrant non-spicy mushroom soup — NOTE: many shops add chicken bouillon/pork bone base, ask if strict veg!",
      "鲜美不辣的菌菇火锅汤底——注意：部分火锅店菌汤含鸡精/骨汤，纯素需确认",
      "辛くないキノコ出汁火鍋（注意：鶏ガラスープ入りの店もあるため厳格な菜食は要確認）",
      "맵지 않고 깊은 맛의 버섯 육수 훠궈 — 주의: 닭육수 베이스를 쓰는 곳이 있어 엄격한 채식은 확인 필요"
    ),
    spice: 0,
    strictVeg: false,
    hiddenMeatBroth: true,
    westernFriendly: true,
  },
  {
    id: "bei-jing-kao-ya",
    zh: "北京烤鸭",
    pinyin: "Běijīng kǎoyā",
    real: t4(
      "Peking Roast Duck: crispy lacquered duck skin & tender meat rolled in thin pancakes with sweet bean sauce & cucumber",
      "北京头牌名菜：酥脆鸭皮与片鸭卷荷叶饼、甜面酱、葱丝黄瓜",
      "パリパリ皮の北京ダック。薄餅・甜麺醤・ネギと巻いて食べる",
      "바삭한 껍질의 베이징덕을 밀전병·춘장·오이와 함께 싸 먹는 요리"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "zha-jiang-mian",
    zh: "炸酱面",
    pinyin: "Zhàjiàngmiàn",
    real: t4(
      "Beijing Soybean Paste Noodles: chewy wheat noodles topped with savory fermented-bean pork sauce & fresh crunchy veggies",
      "老北京炸酱面：手工面条拌咸香猪肉炸酱与多色鲜菜码",
      "豚肉味噌ダレと彩り野菜を混ぜて食べる北京ジャージャー麺",
      "구수한 춘장 돼지고기 소스와 아삭한 채소를 비벼 먹는 베이징 자장면"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "lan-zhou-niu-rou-mian",
    zh: "兰州牛肉面",
    pinyin: "Lánzhōu niúròumiàn",
    real: t4(
      "Lanzhou Hand-Pulled Beef Noodles: halal clear beef broth with radish, cilantro, beef slices & optional chili oil",
      "清真国民面食：现拉筋道面条配清香牛骨汤、白萝卜与牛肉片（可不放辣）",
      "手打ち麺の清澄牛スープラーメン（ハラル・辛さ調整可）",
      "즉석에서 뽑은 쫄깃한 면과 맑은 소고기 육수의 할랄 란저우 우육면"
    ),
    spice: 1,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "rou-jia-mo",
    zh: "肉夹馍",
    pinyin: "Ròujiāmó",
    real: t4(
      "Xi'an 'Chinese Hamburger': flaky crispy flatbread stuffed with juicy chopped slow-braised pork (or halal beef)",
      "西安招牌小吃：酥脆白吉馍夹入烂炖腊汁猪肉（清真版为牛肉）",
      "カリカリ丸パンにホロホロ煮込み豚肉を挟んだ西安バーガー",
      "바삭한 화덕빵 속에 푹 삶은 돼지고기를 듬뿍 넣은 시안식 햄버거 러우지아모"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "liang-pi",
    zh: "凉皮",
    pinyin: "Liángpí",
    real: t4(
      "Xi'an Cold Skin Noodles: bouncy chilled wheat-starch ribbons tossed with sesame paste, vinegar, cucumber & chili oil",
      "爽滑劲道凉面皮，配麻酱、香醋、黄瓜丝与油泼辣子（可免辣，天然纯素！）",
      "もちもち冷製麺にゴマダレ・黒酢・きゅうり（辛味抜きで完全ビーガン可）",
      "쫄깃한 차가운 면에 참깨소스·식초·오이·고추기름을 비빈 량피 (비건 가능!)"
    ),
    spice: 1,
    strictVeg: true,
    westernFriendly: true,
  },
  {
    id: "yang-rou-pao-mo",
    zh: "羊肉泡馍",
    pinyin: "Yángròu pàomó",
    real: t4(
      "Xi'an Lamb Soup with Crumbled Bread: tear dense flatbread into pea-sized bits, then chefs simmer it in rich halal lamb broth",
      "西安清真名吃：亲手掰碎死面馍，厨师用浓郁羊肉汤煮熟配糖蒜",
      "ちぎったパンを濃厚な羊スープで煮込む西安の伝統料理",
      "직접 작게 뜯은 빵을 진한 양고기 육수에 끓여 먹는 시안 전통 요리"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "hong-shao-rou",
    zh: "红烧肉",
    pinyin: "Hóngshāoròu",
    real: t4(
      "Shanghai Braised Pork Belly: glossy caramelized cubes of pork belly slow-cooked in soy sauce, rock sugar & Shaoxing wine",
      "浓油赤酱本帮名菜：五花肉慢炖至入口即化，甜咸香糯",
      "醤油と氷砂糖でとろとろに煮込んだ豚角煮",
      "간장·설탕·소흥주에 부드럽게 졸인 상하이식 돼지고기 동파육 스타일 찜"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "dong-po-rou",
    zh: "东坡肉",
    pinyin: "Dōngpōròu",
    real: t4(
      "Hangzhou Dongpo Pork: iconic square block of tender braised pork belly tied with string, rich & slightly sweet",
      "杭州传统名菜：整块方正五花肉小火慢焖，肥而不腻、入口即化",
      "杭州名物のとろける大判豚角煮（甘辛仕立て）",
      "항저우 대표 요리: 큼직한 삼겹살을 푹 쪄내 입에서 녹는 동파육"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "shui-zhu-niu-rou",
    zh: "水煮牛肉",
    pinyin: "Shuǐzhǔ niúròu",
    real: t4(
      "Sichuan 'Water-Boiled' Beef: NOT plain boiled! Tender beef slices swimming in fiery red chili oil & numbing peppercorns",
      "并非白水煮！嫩滑牛肉片浸泡在滚烫麻辣红油与干辣椒花椒中",
      "「水煮」という名前だが実際は激辛麻辣オイル煮込みの牛肉！",
      "이름은 '물삶기'지만 실제로는 얼얼한 마라 고추기름에 푹 익힌 매운 소고기 요리!"
    ),
    spice: 3,
    strictVeg: false,
    westernFriendly: false,
  },
  {
    id: "la-zi-ji",
    zh: "辣子鸡",
    pinyin: "Làzǐjī",
    real: t4(
      "Chongqing Chili Chicken: crispy golden bite-sized chicken nuggets buried in a mountain of fragrant dried red chilies",
      "重庆招牌菜：外酥里嫩的炸鸡丁藏在满盘香辣干辣椒与花椒中",
      "大量の唐辛子の中からカリカリ鶏唐揚げを探して食べる重慶名物",
      "수북한 건고추 속에서 바삭하게 튀긴 닭고기 조각을 찾아 먹는 충칭 라즈지"
    ),
    spice: 3,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "hui-guo-rou",
    zh: "回锅肉",
    pinyin: "Huíguōròu",
    real: t4(
      "Twice-Cooked Pork: simmered then wok-seared fatty pork belly slices with garlic sprouts & savory Sichuan bean paste",
      "川菜之王：煮后切片爆炒的五花肉配蒜苗与郫县豆瓣酱",
      "茹でてから豆板醤・葉ニンニクと炒めた本場四川の回鍋肉",
      "삶은 삼겹살을 두반장·마늘종과 센 불에 볶아낸 정통 사천 회과육"
    ),
    spice: 2,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "dan-dan-mian",
    zh: "担担面",
    pinyin: "Dàndànmiàn",
    real: t4(
      "Sichuan Dan Dan Noodles: thin wheat noodles in nutty sesame-chili sauce topped with crispy minced pork",
      "成都经典面食：细面配麻辣红油、芝麻花生酱与酥脆肉臊",
      "濃厚ゴマダレ・辣油・肉みその本場四川担々麺（汁なし）",
      "고소한 참깨소스·고추기름·다진 고기를 비벼 먹는 정통 사천 탄탄면"
    ),
    spice: 2,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "zhong-shui-jiao",
    zh: "钟水饺",
    pinyin: "Zhōng shuǐjiǎo",
    real: t4(
      "Chengdu Sweet-Spicy Pork Dumplings: boiled pure-pork dumplings drenched in garlicky sweet soy & fragrant red chili oil",
      "成都非遗小吃：纯猪肉水饺淋秘制蒜香甜红油，微辣回甜",
      "甘辛ニンニク辣油ダレで食べる成都名物の豚肉水餃子",
      "달콤짭짤 마늘 간장과 향긋한 고추기름을 얹은 청두식 물만두"
    ),
    spice: 2,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "kou-shui-ji",
    zh: "口水鸡",
    pinyin: "Kǒushuǐjī",
    literal: t4("Saliva / Mouth-Watering Chicken", "直译：口水鸡", "直訳：よだれ鶏", "직역: 침 고이는 닭"),
    real: t4(
      "Chilled tender poached chicken drenched in aromatic chili oil, Sichuan peppercorn, sesame & crushed peanuts",
      "经典川式凉菜：嫩滑白切鸡淋满麻辣红油、芝麻与花生碎（零口水，只是香到流口水！）",
      "しっとり茹で鶏に香ばしい麻辣ダレをかけた定番冷菜（よだれが出るほど美味しいという意味）",
      "부드러운 삶은 닭에 향긋한 마라 고추기름과 땅콩을 뿌린 사천 냉채"
    ),
    spice: 2,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "bai-qie-ji",
    zh: "白切鸡",
    pinyin: "Báiqiējī",
    real: t4(
      "Cantonese Poached Chicken: silky, bone-in poached chicken served chilled with fragrant ginger-scallion oil dip",
      "粤菜经典：皮爽肉滑的带骨白切鸡，蘸姜葱蓉油碟，原汁原味",
      "生姜ネギダレで食べるしっとり広東風蒸し鶏（骨付き）",
      "부드럽게 삶은 광둥식 닭고기에 생강·파 기름 소스를 찍어 먹는 요리"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "cha-shao",
    zh: "叉烧",
    pinyin: "Chāshāo",
    real: t4(
      "Cantonese BBQ Pork (Char Siu): sweet-savory honey-glazed roasted pork slices with caramelized edges",
      "广式烧腊招牌：蜜汁炭烤猪梅头肉，微甜焦香",
      "蜂蜜風味で香ばしく焼き上げた広東式チャーシュー",
      "꿀 소스를 발라 달콤하고 향긋하게 구운 광둥식 바비큐 돼지고기 차슈"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "xia-jiao",
    zh: "虾饺",
    pinyin: "Xiājiǎo",
    real: t4(
      "Crystal Shrimp Dumplings (Har Gow): translucent chewy dim sum wrappers stuffed with plump whole shrimp",
      "早茶点心之王：晶莹剔透澄面皮包裹整颗弹牙鲜虾仁",
      "ぷりぷりエビが丸ごと入った半透明皮の点心（ハーガウ）",
      "쫄깃하고 투명한 피 속에 통새우가 가득 든 대표 딤섬 하가우"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "shao-mai",
    zh: "烧麦",
    pinyin: "Shāomài",
    real: t4(
      "Siu Mai Dim Sum: open-topped steamed dumplings filled with juicy pork, shrimp & mushroom",
      "广式早茶经典：薄皮开口蒸饺，内馅为鲜虾猪肉香菇（江南版为糯米馅）",
      "豚肉とエビがぎっしり詰まった広東式シュウマイ",
      "돼지고기와 새우가 꽉 찬 광둥식 정통 딤섬 샤오마이"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "chang-fen",
    zh: "肠粉",
    pinyin: "Chángfěn",
    literal: t4("Intestine Noodles", "直译：肠子粉", "直訳：腸の麺", "직역: 창자 국수"),
    real: t4(
      "Silky Steamed Rice Noodle Rolls filled with shrimp, beef or egg & drizzled with sweet soy (ZERO intestines!)",
      "广式滑嫩拉肠：米浆蒸成薄皮卷虾仁/牛肉/鸡蛋淋甜豉油（不含任何动物肠子！）",
      "エビや卵を包んだつるつる米粉クレープ（モツは一切不使用！）",
      "새우·소고기·계란을 말아 달콤한 간장을 뿌린 부드러운 쌀국수 롤 창펀 (곱창 0%!)"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "bo-luo-gu-lu-rou",
    zh: "菠萝咕噜肉",
    pinyin: "Bōluó gūlūròu",
    real: t4(
      "Cantonese Sweet & Sour Pork with Pineapple: crispy pork bites tossed with juicy pineapple & bell peppers",
      "粤式经典酸甜菜：炸猪颈肉配酸甜菠萝与彩椒，外国人最爱之一",
      "パイナップルと彩り野菜の広東式酢豚",
      "파인애플·피망과 함께 볶아낸 광둥식 새콤달콤 탕수육"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "suan-rong-xi-lan-hua",
    zh: "蒜蓉西兰花",
    pinyin: "Suànróng xīlánhuā",
    real: t4(
      "Garlic Stir-Fried Broccoli: crisp-tender broccoli florets wok-tossed with fresh minced garlic",
      "清淡百搭素菜：脆嫩西兰花配新鲜蒜蓉快炒（纯素安全）",
      "ブロッコリーのシンプルニンニク炒め（菜食安心）",
      "아삭한 브로콜리를 신선한 다진 마늘과 볶아낸 깔끔한 채소 요리"
    ),
    spice: 0,
    strictVeg: true,
    westernFriendly: true,
  },
  {
    id: "qing-chao-shi-shu",
    zh: "清炒时蔬",
    pinyin: "Qīngchǎo shíshū",
    real: t4(
      "Stir-Fried Seasonal Greens (bok choy/choi sum) — NOTE: some kitchens stir-fry in lard; show the No-Lard card if strict vegan!",
      "清炒当季绿叶青菜——注意：部分中餐馆会用猪油提香，纯素请提前说明不要猪油",
      "季節の青菜炒め（注意：ラードを使う店もあるため完全菜食は要確認）",
      "제철 청경채 등 푸른 채소 볶음 — 주의: 일부 식당은 돼지기름(라드)을 쓰므로 비건은 확인 필요"
    ),
    spice: 0,
    strictVeg: false,
    hiddenMeatBroth: true,
    westernFriendly: true,
  },
  {
    id: "gan-bian-si-ji-dou",
    zh: "干煸四季豆",
    pinyin: "Gānbiān sìjìdòu",
    real: t4(
      "Dry-Fried Blistered Green Beans with garlic & preserved mustard — CAUTION: often includes small bits of minced pork!",
      "焦香干煸四季豆配芽菜蒜末——注意：多数餐馆默认加少量肉末，吃素请注明免肉末",
      "インゲンのカリッと炒め（注意：豚ひき肉入りが多いので菜食は要確認）",
      "바삭하게 볶은 껍질콩 요리 — 주의: 다진 돼지고기가 들어가는 경우가 많아 채식 시 제외 요청 필요"
    ),
    spice: 1,
    strictVeg: false,
    hiddenMeatBroth: true,
    westernFriendly: true,
  },
  {
    id: "cong-you-ban-mian",
    zh: "葱油拌面",
    pinyin: "Cōngyóu bànmiàn",
    real: t4(
      "Shanghai Scallion Oil Noodles: springy noodles tossed in deeply caramelized scallion oil & sweet-savory soy sauce",
      "上海经典素面：焦香炸葱油配甜咸酱油拌面，香气扑鼻（纯素）",
      "香ばしい焦がしネギ油と甘醤油の上海混ぜ麺",
      "바삭하게 튀긴 파기름과 달콤짭짤 간장 소스에 비벼 먹는 상하이 파기름 비빔면"
    ),
    spice: 0,
    strictVeg: true,
    westernFriendly: true,
  },
  {
    id: "jian-bing-guo-zi",
    zh: "煎饼果子",
    pinyin: "Jiānbing guǒzi",
    real: t4(
      "Savory Street Crepe: sizzling mung-bean crepe with egg, crispy cracker, lettuce, scallions & sweet-savory bean paste",
      "国民早餐神作：绿豆面煎饼摊鸡蛋、夹酥脆薄脆与甜面酱（可免辣/免香菜）",
      "卵とパリパリ揚げ菓子を包んだ中華クレープ（朝食の定番）",
      "녹두전병에 계란·바삭한 크래커·소스를 싸 먹는 중국 국민 길거리 아침 메뉴 젠빙궈즈"
    ),
    spice: 0,
    strictVeg: true,
    westernFriendly: true,
    note: t4("Contains egg; ask for no sausage (不要火腿肠) if vegetarian.", "含鸡蛋，吃素可说「不要火腿肠」。", "卵入り。菜食はソーセージ抜きを依頼。", "계란 포함, 채식 시 소시지 제외 요청."),
  },
  {
    id: "ji-dan-guan-bing",
    zh: "鸡蛋灌饼",
    pinyin: "Jīdàn guànbǐng",
    real: t4(
      "Egg-Stuffed Flaky Street Flatbread: crispy puffed pancake with egg poured right inside, wrapped with lettuce & sauce",
      "街头热卖酥饼：把鸡蛋液灌进鼓起的热饼中煎脆，夹生菜刷酱",
      "膨らんだパイ生地の中に卵を流し込んで焼いた屋台クレープ",
      "부풀어 오른 바삭한 전병 속에 계란을 부어 구운 길거리 간식"
    ),
    spice: 0,
    strictVeg: true,
    westernFriendly: true,
  },
  {
    id: "cong-you-bing",
    zh: "葱油饼",
    pinyin: "Cōngyóubǐng",
    real: t4(
      "Flaky Scallion Pancake: golden pan-fried layered dough studded with fresh green onions (naturally vegan in most stalls)",
      "外酥里层叠的香脆葱油饼，街头早餐与小吃必点（通常纯素）",
      "外はサクサク、ネギ香る中華お焼き（多くは植物油）",
      "겉은 바삭하고 파 향이 가득한 겹겹이 파전병 총유빙"
    ),
    spice: 0,
    strictVeg: true,
    westernFriendly: true,
  },
  {
    id: "yang-rou-chuan",
    zh: "羊肉串",
    pinyin: "Yángròuchuàn",
    real: t4(
      "Xinjiang Cumin Lamb Skewers: charcoal-grilled juicy lamb chunks dusted with cumin & optional chili flakes",
      "炭火现烤新疆羊肉串，撒满孜然与辣椒粉（可免辣），夜宵必吃",
      "クミン香る炭火焼きラム串（辛さ調整可・屋台の王道）",
      "숯불에 구워 쯔란(큐민)을 듬뿍 뿌린 신장식 양꼬치"
    ),
    spice: 1,
    strictVeg: false,
    westernFriendly: true,
  },
  {
    id: "su-bao-zi",
    zh: "素包子",
    pinyin: "Sù bāozi",
    real: t4(
      "Steamed Vegetable & Mushroom Buns: pillowy white steamed buns filled with bok choy, shiitake mushrooms & tofu",
      "松软发面素菜包：青菜香菇豆腐馅，早餐店随处可见",
      "青菜・椎茸・豆腐あん入りのふわふわ蒸し中華まん",
      "청경채·표고버섯·두부 소를 넣은 폭신한 채소 찐빵"
    ),
    spice: 0,
    strictVeg: true,
    westernFriendly: true,
  },

  // --- Adventurous / Offal Warning Dishes ---
  {
    id: "mao-xue-wang",
    zh: "毛血旺",
    pinyin: "Máoxuèwàng",
    real: t4(
      "Chongqing Spicy Duck Blood & Tripe Stew: fiery red soup loaded with duck blood curd, beef tripe, spam & bean sprouts",
      "重庆重口味名菜：麻辣红汤煮鸭血、毛肚、黄喉与午餐肉（含动物血与内脏）",
      "鴨の血豆腐・牛センマイ・モツの激辛重慶煮込み（内臓あり）",
      "오리 선지·소 천엽·내장 등을 얼얼한 마라 육수에 끓인 충칭 마오쉐왕 (내장 포함)"
    ),
    spice: 3,
    strictVeg: false,
    hasOffal: true,
    westernFriendly: false,
  },
  {
    id: "bao-du",
    zh: "爆肚",
    pinyin: "Bàodǔ",
    real: t4(
      "Beijing Quick-Blanched Tripe: crunchy sheep or beef stomach strips dipped in rich sesame-paste sauce",
      "老北京风味小吃：鲜羊肚/牛百叶沸水快烫，蘸浓郁麻酱汁（含内脏）",
      "羊・牛の胃袋をさっと湯通ししゴマダレで食べる北京名物（内臓）",
      "양·소 위(양)를 살짝 데쳐 참깨 소스에 찍어 먹는 베이징 전통 내장 요리"
    ),
    spice: 0,
    strictVeg: false,
    hasOffal: true,
    westernFriendly: false,
  },
  {
    id: "feng-zhua",
    zh: "凤爪",
    pinyin: "Fèngzhuǎ",
    literal: t4("Phoenix Claws", "直译：凤凰的爪子", "直訳：鳳凰の爪", "직역: 봉황의 발톱"),
    real: t4(
      "Dim Sum Braised Chicken Feet: gelatinous, tender steamed chicken feet in sweet black-bean sauce",
      "广式早茶名点：豉汁蒸鸡爪，软糯脱骨富含胶质",
      "黒豆ソースで柔らかく蒸した鶏の足（もみじ・点心定番）",
      "검은콩 소스에 푹 쪄낸 광둥식 닭발 딤섬 (봉황 발톱이 아닌 닭발!)"
    ),
    spice: 1,
    strictVeg: false,
    hasOffal: true,
    westernFriendly: false,
  },
  {
    id: "pi-dan-shou-rou-zhou",
    zh: "皮蛋瘦肉粥",
    pinyin: "Pídàn shòuròu zhōu",
    real: t4(
      "Century Egg & Pork Congee: creamy Cantonese rice porridge with shredded pork & dark translucent preserved egg",
      "广式经典咸粥：绵密白粥配腌制松花皮蛋与嫩瘦肉丝",
      "ピータンと細切り豚肉の濃厚広東おかゆ",
      "부드러운 광둥식 흰죽에 삭힌 오리알(피단)과 돼지고기를 넣은 죽"
    ),
    spice: 0,
    strictVeg: false,
    westernFriendly: false,
  },
  {
    id: "fei-chang-mian",
    zh: "肥肠面",
    pinyin: "Féicháng miàn",
    real: t4(
      "Braised Pork Intestine Noodles: spicy or savory wheat noodles topped with chewy slow-stewed pork intestines",
      "川渝人气面食：红烧卤猪大肠浇头面（含猪内脏）",
      "煮込み豚モツ乗せラーメン（内臓あり）",
      "푹 조린 돼지 곱창 고명을 얹은 사천식 국수 (내장 포함)"
    ),
    spice: 2,
    strictVeg: false,
    hasOffal: true,
    westernFriendly: false,
  },
  {
    id: "ya-xue-fen-si-tang",
    zh: "鸭血粉丝汤",
    pinyin: "Yāxuè fěnsī tāng",
    real: t4(
      "Nanjing Duck Blood & Vermicelli Soup: savory duck broth with glass noodles, silky duck blood cubes & duck gizzards",
      "南京头牌小吃：老鸭汤煮粉丝、嫩鸭血、鸭胗与油豆腐（含鸭血与内脏）",
      "鴨の血豆腐・砂肝・春雨が入った南京名物スープ（内臓あり）",
      "오리 육수에 당면·오리 선지·근위 등을 넣은 난징 대표 국수 (내장 포함)"
    ),
    spice: 0,
    strictVeg: false,
    hasOffal: true,
    westernFriendly: false,
  },

  // --- Sweet Treats & Street Snacks ---
  {
    id: "dan-ta",
    zh: "蛋挞",
    pinyin: "Dàntǎ",
    real: t4(
      "Cantonese / Portuguese Egg Tart: warm flaky puff pastry filled with silky caramelized egg custard",
      "热乎酥皮蛋挞：奶香嫩滑蛋液配层层酥脆挞皮",
      "サクサク生地にとろけるカスタードの香港・マカオ風エッグタルト",
      "바삭한 페이스트리 속에 부드러운 커스터드가 가득한 에그타르트"
    ),
    spice: 0,
    strictVeg: true,
    westernFriendly: true,
  },
  {
    id: "mang-guo-ban-ji",
    zh: "芒果班戟",
    pinyin: "Mángguǒ bānjǐ",
    real: t4(
      "Mango Cream Pancake: thin yellow crepe pillow wrapped around fresh sweet mango chunks & chilled whipped cream",
      "港式甜品经典：薄蛋皮包裹新鲜大块甜芒果与清甜奶油",
      "フレッシュマンゴーと生クリームを包んだ香港風クレープ",
      "얇은 크레이프 속에 생망고와 시원한 생크림을 감싼 홍콩식 디저트"
    ),
    spice: 0,
    strictVeg: true,
    westernFriendly: true,
  },
  {
    id: "bing-tang-hu-lu",
    zh: "冰糖葫芦",
    pinyin: "Bīngtáng húlu",
    real: t4(
      "Candied Hawthorn / Strawberry Skewers: tart berries coated in a shatteringly crisp glassy sugar shell (vegan!)",
      "北方冬季街头经典：山楂或草莓裹脆亮冰糖壳，酸甜嘎嘣脆（纯素）",
      "サンザシやイチゴをパリパリ飴で包んだ中華フルーツ飴（ビーガン）",
      "산사나무 열매나 딸기에 바삭한 설탕 코팅을 입힌 전통 탕후루 (비건!)"
    ),
    spice: 0,
    strictVeg: true,
    westernFriendly: true,
  },
];

const U = {
  searchPh: t4(
    "Search by Chinese, Pinyin, or English (e.g. donkey, lion, tofu, dumpling, beef)…",
    "搜索中文菜名、拼音或英文（如：驴打滚、狮子头、豆腐、小笼包）…",
    "料理名・ピンインで検索（例：小籠包）",
    "중국어·병음·한국어 검색 (예: 당나귀, 사자, 두부, 샤오롱바오)…"
  ),
  fVeg: t4("Strict Veg (No Hidden Broth)", "纯素友好（无隐形肉汤）", "厳格菜食（隠し出汁なし）", "순수 채식 (숨은 육수 없음)"),
  fNoOffal: t4("No Offal", "不含内脏/血", "内臓・血なし", "내장·선지 제외"),
  fWestern: t4("Western-Friendly", "新手零踩雷", "初心者安心", "입문자 안심"),
  fNonSpicy: t4("Non-Spicy (0)", "完全不辣", "辛くない(0)", "안 매움(0)"),
  fFunny: t4("Funny / Misleading Names", "搞笑直译菜名", "面白い直訳メニュー", "재미있는 직역 메뉴"),
  showCardBtn: t4("Order Card", "点菜全屏卡", "注文カード", "주문 카드"),
  literalTag: t4("Literal:", "字面直译：", "直訳：", "직역:"),
  hiddenBrothWarn: t4("Hidden Meat/Broth/Lard", "含隐形肉末/骨汤/猪油", "隠し肉・出汁・ラード注意", "숨은 고기·육수·라드 주의"),
  offalWarn: t4("Contains Offal / Unusual Cut", "含动物内脏/特殊部位", "内臓・特殊部位あり", "내장·특수부위 포함"),
  vegSafe: t4("Safe Veg", "纯素安心", "菜食安心", "채식 안심"),
  westernTag: t4("Crowd-Pleaser", "零踩雷推荐", "万人受け", "호불호 없음"),
  spiceNone: t4("Not Spicy", "不辣", "辛さ0", "안 매움"),
  spiceMild: t4("Mild", "微辣", "ピリ辛", "약간 매움"),
  spiceMed: t4("Medium", "中辣", "中辛", "보통 매움"),
  spiceHot: t4("Very Spicy", "重辣/麻辣", "激辛・麻辣", "아주 매움"),
  count: t4("dishes", "道高频中国菜", "品の料理", "개 요리"),
  empty: t4("No dishes match all active filters. Try clearing one filter.", "没有同时满足所有筛选条件的菜品，试试取消一个筛选项。", "条件に合う料理がありません。フィルターを緩めてください。", "모든 필터에 맞는 요리가 없습니다. 필터를 하나 해제해 보세요."),
  orderPrefix: t4("Point to order:", "点菜展示：", "指差し注文：", "손가락 주문:"),
};

export default function ChineseDishDecoder({ lang }: { lang: Lang }) {
  const T = (l: L) => tx(l, lang);
  const sc = useShowCard();

  const [query, setQuery] = useState("");
  const [onlyVeg, setOnlyVeg] = useState(false);
  const [noOffal, setNoOffal] = useState(false);
  const [onlyWestern, setOnlyWestern] = useState(false);
  const [onlyNonSpicy, setOnlyNonSpicy] = useState(false);
  const [onlyFunny, setOnlyFunny] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DISHES.filter((d) => {
      if (onlyVeg && !d.strictVeg) return false;
      if (noOffal && d.hasOffal) return false;
      if (onlyWestern && !d.westernFriendly) return false;
      if (onlyNonSpicy && d.spice > 0) return false;
      if (onlyFunny && !d.literal) return false;
      if (!q) return true;
      return (
        d.zh.toLowerCase().includes(q) ||
        d.pinyin.toLowerCase().includes(q) ||
        T(d.real).toLowerCase().includes(q) ||
        d.real.en.toLowerCase().includes(q) ||
        (d.literal && (T(d.literal).toLowerCase().includes(q) || d.literal.en.toLowerCase().includes(q)))
      );
    });
  }, [query, onlyVeg, noOffal, onlyWestern, onlyNonSpicy, onlyFunny, lang]);

  const spiceLabel = (s: 0 | 1 | 2 | 3) => {
    if (s === 0) return T(U.spiceNone);
    if (s === 1) return T(U.spiceMild);
    if (s === 2) return T(U.spiceMed);
    return T(U.spiceHot);
  };

  return (
    <div className="space-y-5">
      {/* Search + Multi-Filter Bar */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={T(U.searchPh)}
            className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setOnlyVeg((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              onlyVeg
                ? "border-emerald-600 bg-emerald-600 text-white"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
            }`}
          >
            <Leaf className="h-3.5 w-3.5" />
            {T(U.fVeg)}
          </button>

          <button
            type="button"
            onClick={() => setNoOffal((v) => !v)}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              noOffal
                ? "border-red-600 bg-red-600 text-white"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
            }`}
          >
            {T(U.fNoOffal)}
          </button>

          <button
            type="button"
            onClick={() => setOnlyWestern((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              onlyWestern
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
            }`}
          >
            <ThumbsUp className="h-3.5 w-3.5" />
            {T(U.fWestern)}
          </button>

          <button
            type="button"
            onClick={() => setOnlyNonSpicy((v) => !v)}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              onlyNonSpicy
                ? "border-sky-600 bg-sky-600 text-white"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
            }`}
          >
            {T(U.fNonSpicy)}
          </button>

          <button
            type="button"
            onClick={() => setOnlyFunny((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              onlyFunny
                ? "border-amber-600 bg-amber-600 text-white"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {T(U.fFunny)}
          </button>
        </div>

        <div className="mt-3 text-right text-xs font-medium text-slate-500">
          {filtered.length} / {DISHES.length} {T(U.count)}
        </div>
      </div>

      {/* Dish Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border-2 border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
          {T(U.empty)}
        </div>
      ) : (
        <div className="grid gap-3.5 sm:grid-cols-2">
          {filtered.map((dish) => (
            <div
              key={dish.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:border-red-300 hover:shadow-sm"
            >
              <div>
                {/* Top Row: Chinese + Pinyin + 1-click Show Card */}
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xl font-extrabold text-slate-900">{dish.zh}</div>
                    <div className="text-xs italic text-slate-500">{dish.pinyin}</div>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <SaveCardButton
                      lang={lang}
                      variant="pill"
                      onSave={() =>
                        downloadShowCardPng(
                          {
                            zh: `您好，我想点一份：\n【${dish.zh}】\n谢谢！`,
                            pinyin: `Nínhǎo, wǒ xiǎng diǎn yī fèn ${dish.pinyin}, xièxie!`,
                            meaning: `${T(U.orderPrefix)} ${dish.zh} — ${T(dish.real)}`,
                          },
                          `china-dish-${dish.id}.png`
                        )
                      }
                    />
                    <button
                      type="button"
                      onClick={() =>
                        sc.show({
                          zh: `您好，我想点一份：\n【${dish.zh}】\n谢谢！`,
                          pinyin: `Nínhǎo, wǒ xiǎng diǎn yī fèn ${dish.pinyin}, xièxie!`,
                          meaning: `${T(U.orderPrefix)} ${dish.zh} — ${T(dish.real)}`,
                        })
                      }
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-red-600 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-red-700"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      {T(U.showCardBtn)}
                    </button>
                  </div>
                </div>

                {/* Literal Funny Name Banner */}
                {dish.literal && (
                  <div className="mt-2 inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-900 border border-amber-200">
                    <Sparkles className="h-3 w-3 shrink-0 text-amber-600" />
                    <span>{T(U.literalTag)}</span>
                    <span>
                      {T(dish.literal).replace(
                        /^(Literal:\s*|字面直译[：:]\s*|直译[：:]\s*|直訳[：:]\s*|직역[：:]\s*)/i,
                        ""
                      )}
                    </span>
                  </div>
                )}

                {/* Real description */}
                <p className="mt-2 text-xs leading-relaxed text-slate-700">{T(dish.real)}</p>
                {dish.note && (
                  <p className="mt-1 text-[11px] text-slate-500">{T(dish.note)}</p>
                )}
              </div>

              {/* Bottom Badges */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2.5">
                {/* Spice indicator */}
                <span
                  className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    dish.spice === 0
                      ? "bg-slate-100 text-slate-600"
                      : dish.spice === 1
                        ? "bg-orange-50 text-orange-700"
                        : dish.spice === 2
                          ? "bg-orange-100 text-orange-800"
                          : "bg-rose-100 text-rose-800"
                  }`}
                >
                  {dish.spice > 0 &&
                    Array.from({ length: dish.spice }).map((_, idx) => (
                      <Flame key={idx} className="h-3 w-3 fill-current" />
                    ))}
                  <span>{spiceLabel(dish.spice)}</span>
                </span>

                {dish.strictVeg && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                    <Leaf className="h-3 w-3" />
                    {T(U.vegSafe)}
                  </span>
                )}

                {dish.westernFriendly && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-700">
                    <ThumbsUp className="h-3 w-3" />
                    {T(U.westernTag)}
                  </span>
                )}

                {dish.hiddenMeatBroth && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                    <AlertTriangle className="h-3 w-3" />
                    {T(U.hiddenBrothWarn)}
                  </span>
                )}

                {dish.hasOffal && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-bold text-rose-800">
                    <AlertTriangle className="h-3 w-3" />
                    {T(U.offalWarn)}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <ShowCard content={sc.content} close={sc.close} lang={lang} />
    </div>
  );
}
