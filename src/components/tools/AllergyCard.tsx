"use client";

import { useEffect, useMemo, useState } from "react";
import { Maximize2, CupSoda, Check } from "lucide-react";
import { Lang, L, t4, tx } from "@/lib/i18n";
import { ShowCard, useShowCard } from "@/components/ShowCard";
import { SaveCardButton } from "@/components/SaveCardButton";
import { JaText } from "@/components/JaText";

type Group = "allergy" | "diet" | "taste";

interface Option {
  id: string;
  group: Group;
  label: L;
  /** Chef-level Chinese instruction shown on the card */
  zh: string;
  pinyin: string;
  /** Approximate Japanese Katakana pronunciation so Japanese readers can speak it */
  katakana: string;
  /** Localized meaning of the Chinese instruction (shown to non-Chinese travellers) */
  meaning: L;
}

const OPTIONS: Option[] = [
  {
    id: "allergy_peanut",
    group: "allergy",
    label: t4(
      "Severe Peanut Allergy (incl. Oil)",
      "严重花生过敏（含花生油）",
      "重度のピーナッツアレルギー（ピーナッツ油含む）",
      "심각한 땅콩 알레르기 (땅콩기름 포함)"
    ),
    zh: "🚨 致命花生过敏：严禁放【花生、花生碎、花生酱】，且绝对不能使用花生油炒菜！请务必用洗干净的炒锅和锅铲单独制作，误食一点点就会休克送医！",
    pinyin: "Wǒ duì huāshēng hé huāshēngyóu yánzhòng guòmǐn!",
    katakana: "ウォー ドゥイ フアション ハー フアションヨウ イェンジョン グオミン！",
    meaning: t4(
      "Deadly peanut allergy: no peanuts, crushed peanuts or peanut butter, and absolutely no peanut oil for frying! Please cook my dish separately in a clean wok with a clean spatula — even a tiny amount will send me into shock and to hospital!",
      "",
      "重度のピーナッツアレルギー：ピーナッツ・砕いたピーナッツ・ピーナッツバターは一切不可、調理油にピーナッツ油も絶対に使用しないでください！きれいに洗った鍋とヘラで別調理をお願いします。少量でもショック症状で救急搬送されます！",
      "치명적인 땅콩 알레르기: 땅콩, 땅콩 분태, 땅콩버터는 절대 금지이며 조리 시 땅콩기름도 절대 사용하지 말아 주세요! 깨끗이 씻은 웍과 조리도구로 따로 조리해 주세요. 아주 소량만 먹어도 쇼크로 응급실에 가야 합니다!"
    ),
  },
  {
    id: "allergy_treenut",
    group: "allergy",
    label: t4("Tree Nut Allergy", "坚果过敏", "ナッツ類アレルギー", "견과류 알레르기"),
    zh: "🚨 严重坚果过敏：严禁放任何【核桃、腰果、杏仁、巴旦木、松子、开心果、夏威夷果】及坚果碎！",
    pinyin: "Bùnéng chī rènhé jiānguǒ (hétao, yāoguǒ)!",
    katakana: "ブーノン チー レンハー ジェングオ！",
    meaning: t4(
      "Severe tree nut allergy: no walnuts, cashews, apricot kernels, almonds, pine nuts, pistachios, macadamias or any crushed nuts at all!",
      "",
      "重度のナッツ類アレルギー：くるみ・カシューナッツ・アーモンド・杏仁・松の実・ピスタチオ・マカダミアナッツや砕いたナッツは一切入れないでください！",
      "심각한 견과류 알레르기: 호두, 캐슈너트, 아몬드, 잣, 피스타치오, 마카다미아 등 모든 견과류와 견과류 가루를 절대 넣지 말아 주세요!"
    ),
  },
  {
    id: "allergy_gluten",
    group: "allergy",
    label: t4(
      "Celiac / Strict Gluten-Free",
      "乳糜泻 / 严格无麸质",
      "セリアック病・厳格なグルテンフリー",
      "셀리악병 / 엄격한 글루텐 프리"
    ),
    zh: "🚨 麦麸/小麦严重过敏：绝对不能吃【面粉、面条、饺子皮、馒头、面包糠、油条】，且炒菜严禁放普通酱油（生抽/老抽）、豆瓣酱、甜面酱、蚝油和陈醋！请仅用【盐、白糖、大米醋和纯植物油】调味，勾芡仅限纯玉米/土豆淀粉！",
    pinyin: "Wǒ bùnéng chī miànfěn hé pǔtōng jiàngyóu!",
    katakana: "ウォー ブーノン チー ミェンフェン ハー プートン ジャンヨウ！",
    meaning: t4(
      "Severe wheat/gluten allergy: no flour, noodles, dumpling wrappers, steamed buns, breadcrumbs or fried dough sticks, and no regular soy sauce (light or dark), chili bean paste, sweet bean sauce, oyster sauce or aged vinegar! Season only with salt, white sugar, rice vinegar and pure vegetable oil; thicken only with pure corn or potato starch!",
      "",
      "重度の小麦・グルテンアレルギー：小麦粉・麺・餃子の皮・マントウ・パン粉・揚げパンは不可。さらに通常の醤油（生抽・老抽）・豆板醤・甜麺醤・オイスターソース・黒酢も厳禁です！味付けは塩・白砂糖・米酢・純植物油のみ、とろみ付けは純コーンスターチまたは片栗粉のみでお願いします！",
      "심각한 밀/글루텐 알레르기: 밀가루, 면, 만두피, 만터우, 빵가루, 유탸오는 물론 일반 간장(생추/노추), 두반장, 춘장(첨면장), 굴소스, 흑식초도 절대 금지입니다! 소금, 백설탕, 쌀식초, 순수 식물성 기름으로만 간해 주시고, 전분은 순수 옥수수/감자 전분만 사용해 주세요!"
    ),
  },
  {
    id: "allergy_shellfish",
    group: "allergy",
    label: t4(
      "Crustacean / Shellfish Allergy",
      "甲壳类 / 贝类海鲜过敏",
      "えび・かに（甲殻類・貝類アレルギー）",
      "갑각류 / 조개류 해산물 알레르기"
    ),
    zh: "🚨 海鲜甲壳类严重过敏：严禁放【虾、虾仁、虾皮、虾米、螃蟹、贝类、生蚝】，且绝对不能放蚝油、虾酱、鱼露或海鲜汤底！",
    pinyin: "Wǒ duì hǎixiān, xiā hé háoyóu guòmǐn!",
    katakana: "ウォー ドゥイ ハイシエン、シア ハー ハオヨウ グオミン！",
    meaning: t4(
      "Severe shellfish allergy: no shrimp, peeled shrimp, tiny dried shrimp, dried shrimp, crab, shellfish or oysters, and absolutely no oyster sauce, shrimp paste, fish sauce or seafood broth!",
      "",
      "重度の甲殻類・貝類アレルギー：エビ・むきエビ・干しエビ・アミエビ・カニ・貝類・牡蠣は一切不可。オイスターソース・エビペースト・魚醤・海鮮だしも絶対に入れないでください！",
      "심각한 갑각류·조개류 알레르기: 새우, 깐새우, 건새우, 게, 조개류, 굴은 물론 굴소스, 새우젓·새우장, 액젓, 해물 육수도 절대 넣지 말아 주세요!"
    ),
  },
  {
    id: "allergy_sesame",
    group: "allergy",
    label: t4("Sesame Allergy", "芝麻过敏", "ごまアレルギー", "참깨 알레르기"),
    zh: "🚨 芝麻严重过敏：菜里和表面严禁撒【白芝麻、黑芝麻】，出锅前绝对不能淋香油（麻油）或芝麻酱！",
    pinyin: "Bùnéng fàng zhīma hé xiāngyóu (máyóu)!",
    katakana: "ブーノン ファン ジーマ ハー シアンヨウ！",
    meaning: t4(
      "Severe sesame allergy: no white or black sesame seeds in or on the food, and absolutely no sesame oil or sesame paste drizzled on before serving!",
      "",
      "重度のごまアレルギー：料理の中にもトッピングにも白ごま・黒ごまは一切不可。仕上げのごま油や練りごま（芝麻醤）も絶対にかけないでください！",
      "심각한 참깨 알레르기: 음식 속이나 위에 흰깨·검은깨를 절대 뿌리지 마시고, 마무리로 참기름이나 깨소스(즈마장)도 절대 넣지 말아 주세요!"
    ),
  },
  {
    id: "allergy_dairy",
    group: "allergy",
    label: t4("Dairy / Milk Allergy", "乳制品 / 牛奶过敏", "乳製品・牛乳アレルギー", "유제품 / 우유 알레르기"),
    zh: "⚠️ 乳制品过敏：不能吃任何【牛奶、奶油、黄油、芝士/奶酪、炼乳、奶粉】。",
    pinyin: "Bùnéng chī niúnǎi, huángyóu hé zhīshì.",
    katakana: "ブーノン チー ニウナイ、ホワンヨウ ハー ジーシー。",
    meaning: t4(
      "Dairy allergy: no milk, cream, butter, cheese, condensed milk or milk powder.",
      "",
      "乳製品アレルギー：牛乳・生クリーム・バター・チーズ・練乳・粉ミルクはすべて食べられません。",
      "유제품 알레르기: 우유, 크림, 버터, 치즈, 연유, 분유는 모두 먹을 수 없습니다."
    ),
  },
  {
    id: "allergy_egg",
    group: "allergy",
    label: t4("Egg Allergy", "蛋类过敏", "卵アレルギー", "달걀 알레르기"),
    zh: "⚠️ 蛋类过敏：不能吃【鸡蛋、鸭蛋、鹌鹑蛋、皮蛋、咸蛋黄】以及含蛋液的挂糊油炸食品和蛋黄酱。",
    pinyin: "Bùnéng chī jīdàn hé yādàn.",
    katakana: "ブーノン チー ジーダン ハー ヤーダン。",
    meaning: t4(
      "Egg allergy: no chicken eggs, duck eggs, quail eggs, century eggs or salted egg yolk, and no battered fried food made with egg or mayonnaise.",
      "",
      "卵アレルギー：鶏卵・アヒルの卵・うずらの卵・ピータン・塩卵の黄身、および卵入りの衣を使った揚げ物やマヨネーズは食べられません。",
      "달걀 알레르기: 달걀, 오리알, 메추리알, 피단(송화단), 짠 달걀노른자와 달걀물이 들어간 튀김 옷, 마요네즈는 먹을 수 없습니다."
    ),
  },
  {
    id: "allergy_buckwheat",
    group: "allergy",
    label: t4("Buckwheat Allergy", "荞麦过敏", "そば（蕎麦）アレルギー", "메밀 알레르기"),
    zh: "🚨 荞麦过敏：绝对不能吃任何【荞麦面、荞麦茶、荞麦饼】及含荞麦成分的食品！",
    pinyin: "Wǒ duì qiáomài guòmǐn, bùnéng chī qiáomài!",
    katakana: "ウォー ドゥイ チャオマイ グオミン、ブーノン チー チャオマイ！",
    meaning: t4(
      "Buckwheat allergy: no buckwheat noodles, buckwheat tea or any food containing buckwheat!",
      "",
      "そばアレルギー：そば麺・そば茶・そば粉を使った食品は一切食べられません！",
      "메밀 알레르기: 메밀면, 메밀차, 메밀전병 등 메밀이 들어간 음식은 절대 먹을 수 없습니다!"
    ),
  },
  {
    id: "allergy_soy",
    group: "allergy",
    label: t4("Soy / Soybean Allergy", "大豆/豆制品过敏", "大豆アレルギー", "대두(콩) 알레르기"),
    zh: "🚨 大豆过敏：不能吃【豆腐、豆浆、豆干、豆皮、毛豆】以及普通酱油和豆瓣酱，请用盐调味！",
    pinyin: "Wǒ duì dàdòu guòmǐn, bùnéng chī dòufu hé jiàngyóu!",
    katakana: "ウォー ドゥイ ダードウ グオミン、ブーノン チー ドウフ ハー ジャンヨウ！",
    meaning: t4(
      "Soy allergy: no tofu, soy milk, edamame, soy sauce or bean paste — please season with salt only!",
      "",
      "大豆アレルギー：豆腐・豆乳・枝豆・醤油・豆板醤は不可。塩のみで味付けしてください！",
      "대두(콩) 알레르기: 두부, 두유, 콩, 간장, 두반장은 먹을 수 없습니다. 소금으로만 간해 주세요!"
    ),
  },
  {
    id: "allergy_peach",
    group: "allergy",
    label: t4("Peach / Stone Fruit Allergy", "桃子过敏", "桃（モモ）アレルギー", "복숭아 알레르기"),
    zh: "⚠️ 桃子过敏：不能吃或喝任何含【桃子、水蜜桃、黄桃、桃汁】的甜品、水果或饮品！",
    pinyin: "Wǒ duì táozi guòmǐn, bùnéng chī táozi!",
    katakana: "ウォー ドゥイ タオズ グオミン、ブーノン チー タオズ！",
    meaning: t4(
      "Peach allergy: no fresh peach, yellow peach, peach syrup or peach-flavored drinks/desserts!",
      "",
      "桃アレルギー：桃・黄桃・桃シロップ入りのフルーツやドリンク・デザートは食べられません！",
      "복숭아 알레르기: 복숭아, 황도, 복숭아 시럽이나 복숭아 향이 들어간 과일·음료·디저트는 먹을 수 없습니다!"
    ),
  },
  {
    id: "diet_halal",
    group: "diet",
    label: t4(
      "Halal / No Pork or Lard",
      "清真 / 不吃猪肉和猪油",
      "ハラル／豚肉・ラード不可",
      "할랄 / 돼지고기·라드(돼지기름) 금지"
    ),
    zh: "🌙 清真饮食禁忌：我不吃【猪肉、排骨、培根、火腿肠、肉松】，且炒蔬菜和煮汤绝对不能使用猪油或猪骨汤，请用纯植物油！",
    pinyin: "Wǒ bù chī zhūròu hé zhūyóu, qǐng yòng zhíwùyóu.",
    katakana: "ウォー ブー チー ジューロウ ハー ジューヨウ、チン ヨン ジーウーヨウ。",
    meaning: t4(
      "Halal diet: I don't eat pork, pork ribs, bacon, ham sausage or pork floss, and please never use lard or pork bone broth for vegetables or soup — use pure vegetable oil!",
      "",
      "ハラル食：豚肉・スペアリブ・ベーコン・ハムソーセージ・肉でんぶは食べられません。野菜炒めやスープにもラードや豚骨スープは使わず、純植物油で調理してください！",
      "할랄 식단: 돼지고기, 갈비, 베이컨, 햄 소시지, 육포 가루는 먹지 않으며, 채소 볶음이나 국물에도 돼지기름(라드)이나 돼지 사골 육수 대신 순수 식물성 기름을 사용해 주세요!"
    ),
  },
  {
    id: "diet_vegan",
    group: "diet",
    label: t4(
      "Strict Vegan (Plant-Based)",
      "严格纯素（植物性饮食）",
      "厳格なヴィーガン（完全菜食）",
      "엄격한 비건 (완전 채식)"
    ),
    zh: "🌱 严格纯素食：我不吃任何【猪肉、牛羊肉、鸡鸭肉（哪怕一点点肉末臊子都不行！）、鱼虾海鲜、鸡蛋、奶制品】，且炒菜不能用猪油、蚝油、鸡精或肉骨高汤！",
    pinyin: "Wǒ chī chúnsù, yīdiǎn ròumò, zhūyóu, háoyóu dōu bùnéng fàng!",
    katakana: "ウォー チー チュンスー、ロウモー・ジューヨウ・ハオヨウ ドウ ブーノン ファン！",
    meaning: t4(
      "Strict vegan: I don't eat any pork, beef, lamb, chicken or duck (not even a little minced meat topping!), fish, shrimp or seafood, eggs or dairy, and please don't cook with lard, oyster sauce, chicken bouillon powder or meat-bone stock!",
      "",
      "厳格なヴィーガン：豚・牛・羊・鶏・アヒルなどの肉類（少量のひき肉トッピングも不可！）、魚介類、卵、乳製品は一切食べられません。ラード・オイスターソース・鶏ガラスープの素・肉だしも使わないでください！",
      "엄격한 비건: 돼지고기, 소·양고기, 닭·오리고기(소량의 다진 고기 고명도 불가!), 생선·해산물, 달걀, 유제품을 전혀 먹지 않으며, 라드·굴소스·치킨스톡·고기 육수도 사용하지 말아 주세요!"
    ),
  },
  {
    id: "taste_nospicy",
    group: "taste",
    label: t4(
      "Zero Spicy (No Chili at All)",
      "完全不辣（一点辣椒都不要）",
      "辛さゼロ（唐辛子一切なし）",
      "전혀 맵지 않게 (고추 완전 제외)"
    ),
    zh: "🌶️❌ 完全免辣：我一点辣都不能吃，请不要放任何【干辣椒、鲜辣椒、辣椒油、红油、豆瓣酱和花椒】！",
    pinyin: "Qǐng zuò de wánquán bù là, yīdiǎn làjiāo dōu bùyào!",
    katakana: "チン ズオ ダ ワンチュエン ブーラー、イーディエン ラージャオ ドウ ブーヤオ！",
    meaning: t4(
      "Not spicy at all: I can't eat any heat — please add no dried chili, fresh chili, chili oil, red oil, chili bean paste or Sichuan pepper!",
      "",
      "辛味一切不可：辛いものが全く食べられません。乾燥唐辛子・生唐辛子・ラー油・豆板醤・花椒は一切入れないでください！",
      "전혀 맵지 않게: 매운 음식을 전혀 못 먹습니다. 건고추, 생고추, 고추기름, 두반장, 화자오(산초)를 전혀 넣지 말아 주세요!"
    ),
  },
  {
    id: "taste_mild",
    group: "taste",
    label: t4(
      "Slightly Spicy (Tourist Mild)",
      "微辣（游客版微辣）",
      "ほんのりピリ辛（旅行者向けの微辛）",
      "아주 약간 맵게 (순한 맛)"
    ),
    zh: "🌶️ 广东微辣/少少辣：只能接受一点点微辣提味，请少放辣椒。",
    pinyin: "Zhǐyào yīdiǎndiǎn wēilà, xièxie!",
    katakana: "ジーヤオ イーディエンディエン ウェイラー、シェシェ！",
    meaning: t4(
      "Cantonese-level mild: I can only take a tiny hint of spice — please use very little chili.",
      "",
      "ごく控えめなピリ辛（広東レベルの微辛）：ほんのり風味づけ程度の辛さしか食べられないので、唐辛子は少なめでお願いします。",
      "아주 순한 매운맛(광둥식 약한 매운맛): 향만 살짝 날 정도의 약한 매운맛만 먹을 수 있으니 고추를 아주 적게 넣어 주세요."
    ),
  },
  {
    id: "taste_nocilantro",
    group: "taste",
    label: t4("No Cilantro / Coriander", "不要香菜", "パクチー（香菜）抜き", "고수 빼주세요"),
    zh: "🌿 不要香菜：出锅请绝对不要撒【香菜（芫荽）】！",
    pinyin: "Qǐng bùyào fàng xiāngcài!",
    katakana: "チン ブーヤオ ファン シアンツァイ！",
    meaning: t4(
      "No cilantro: please never sprinkle cilantro (coriander) on the dish!",
      "",
      "パクチー抜き：仕上げにパクチー（香菜）を絶対にのせないでください！",
      "고수 빼기: 음식 위에 고수(샹차이)를 절대 뿌리지 말아 주세요!"
    ),
  },
  {
    id: "taste_nocumin",
    group: "taste",
    label: t4("No Cumin / Sichuan Pepper / Star Anise", "不要孜然/花椒/八角", "クミン・花椒・八角抜き", "향신료(쯔란·화자오·팔각) 빼주세요"),
    zh: "🫚 不要重香料：我不习惯吃【孜然、花椒、八角（大料）和桂皮】，请尽量不要放！",
    pinyin: "Qǐng bùyào fàng zīrán, huājiāo hé bājiǎo!",
    katakana: "チン ブーヤオ ファン ズーラン、ホワジャオ ハー バージャオ！",
    meaning: t4(
      "No strong spices: I'm not used to cumin, Sichuan peppercorn, star anise or cinnamon — please leave them out!",
      "",
      "香辛料抜き：クミン（孜然）・花椒・八角が苦手なので入れないでください！",
      "강한 향신료 빼기: 쯔란(큐민), 화자오(마라 향신료), 팔각을 못 먹으니 넣지 말아 주세요!"
    ),
  },
  {
    id: "taste_icedwater",
    group: "taste",
    label: t4("Cold / Iced Water (Not Hot Water)", "要冰水/常温水（不要热水）", "氷水・冷たい水ください（お湯NG）", "얼음물 / 찬물 주세요 (뜨거운 물 X)"),
    zh: "🧊 请给我【冰水或常温矿泉水】，谢谢！（不要滚烫的热开水）",
    pinyin: "Qǐng gěi wǒ bīngshuǐ huò chángwēn shuǐ, xièxie!",
    katakana: "チン ゲイ ウォー ビンシュイ フオ チャンウェン シュイ、シェシェ！",
    meaning: t4(
      "Please bring me cold/iced water or room-temperature bottled water (not boiling hot water), thank you!",
      "",
      "お湯ではなく、氷水または常温のミネラルウォーターをお願いします！",
      "뜨거운 물 말고 얼음물이나 시원한 생수로 부탁드립니다!"
    ),
  },
  {
    id: "taste_lessoil",
    group: "taste",
    label: t4("Less Oil & Less Salt", "少油少盐", "油・塩控えめ", "덜 기름지고 덜 짜게"),
    zh: "🥗 请帮忙做得清淡一点，【少油、少盐】，谢谢！",
    pinyin: "Qǐng shǎo yóu shǎo yán, xièxie!",
    katakana: "チン シャオヨウ シャオイェン、シェシェ！",
    meaning: t4(
      "Please make it lighter with less oil and less salt, thank you!",
      "",
      "油と塩を控えめにあっさりめに作ってください！",
      "기름과 소금을 적게 넣어 담백하게 만들어 주세요!"
    ),
  },
  {
    id: "taste_nomsg",
    group: "taste",
    label: t4("No Added MSG", "不额外加味精", "化学調味料（味の素）控えめ", "조미료(MSG) 추가 안 함"),
    zh: "🧂 请尽量不要额外放【味精】。",
    pinyin: "Qǐng bùyào fàng wèijīng.",
    katakana: "チン ブーヤオ ファン ウェイジン。",
    meaning: t4(
      "Please try not to add extra MSG.",
      "",
      "できれば化学調味料（味精）は追加しないでください。",
      "가능하면 조미료(미원/MSG)는 추가로 넣지 말아 주세요."
    ),
  },
  {
    id: "taste_nogarlic",
    group: "taste",
    label: t4("No Garlic or Green Onion", "不要葱蒜", "ニンニク・ネギ抜き", "마늘·파 빼주세요"),
    zh: "🧄 请不要放【大蒜、蒜末和葱花】，谢谢！",
    pinyin: "Qǐng bùyào fàng dàsuàn hé cōng, xièxie!",
    katakana: "チン ブーヤオ ファン ダースアン ハー ツォン、シェシェ！",
    meaning: t4(
      "Please leave out garlic, minced garlic and chopped scallions/green onions, thank you!",
      "",
      "ニンニク・刻みニンニク・ネギは入れないでください！",
      "마늘, 다진 마늘, 파를 넣지 말아 주세요!"
    ),
  },
  {
    id: "taste_no_offal",
    group: "taste",
    label: t4(
      "No chicken feet, offal or organs",
      "不要鸡爪、内脏或动物器官",
      "鶏の足・内臓（モツ）抜き",
      "닭발·내장 제외"
    ),
    zh: "🚫 请不要放鸡爪、内脏或动物器官，谢谢！",
    pinyin: "Qǐng bùyào fàng jīzhuǎ, nèizàng huò dòngwù qìguān, xièxie!",
    katakana: "チン ブーヤオ ファン ジージュア、ネイザン、シェシェ！",
    meaning: t4(
      "Please do not include chicken feet, offal, tripe, liver, or any animal organs, thank you!",
      "",
      "鶏の足（もみじ）やレバー・ハチノスなどの内臓（モツ）・器官類は入れないでください！",
      "닭발, 간·천엽 등 동물 내장이나 부속 부위는 넣지 말아 주세요!"
    ),
  },
  {
    id: "taste_less_oil_mild",
    group: "taste",
    label: t4(
      "Less oil & non-spicy (mild)",
      "少油 / 不辣或微辣",
      "油少なめ・辛さ控えめ",
      "기름 적게 · 안 맵게"
    ),
    zh: "🥗 请少放油，不要辣（或微辣），谢谢！",
    pinyin: "Qǐng shǎo fàng yóu, bùyào là (huò wēilà), xièxie!",
    katakana: "チン シャオ ファンヨウ、ブーヤオラー（フオ ウェイラー）、シェシェ！",
    meaning: t4(
      "Please use less oil and make it non-spicy (or very mild), thank you!",
      "",
      "油は少なめで、辛くない味（またはごく控えめの微辛）にしてください！",
      "기름은 적게 넣고, 맵지 않게(또는 아주 순한 맛으로) 조리해 주세요!"
    ),
  },
];

const GROUPS: { id: Group; title: L; tone: string }[] = [
  {
    id: "allergy",
    title: t4("Life-threatening allergies", "危及生命的过敏", "命に関わる食物アレルギー", "생명을 위협하는 알레르기"),
    tone: "text-red-700",
  },
  {
    id: "diet",
    title: t4("Religious & lifestyle diets", "宗教与生活方式饮食", "宗教・ライフスタイルによる食事制限", "종교 및 식습관 제한"),
    tone: "text-emerald-700",
  },
  {
    id: "taste",
    title: t4("Taste preferences", "口味偏好", "味の好み・抜きリクエスト", "입맛 및 기호 요청"),
    tone: "text-amber-700",
  },
];

const HEADER = t4(
  "🔴 请给厨师看 · SHOW TO WAITER & CHEF",
  "🔴 请给厨师与服务员看",
  "🔴 请给厨师看（店員・料理人に提示）",
  "🔴 请给厨师看 (직원 · 셰프에게 보여주세요)"
);
const OPENER_ALLERGY = "您好！我是外国游客，我有非常严重的食物过敏，误食会有生命危险！请厨师师傅务必帮我注意：";
const OPENER_OTHER = "您好！我是外国游客，请厨师师傅帮我注意：";
const OPENER_ALLERGY_MEANING = t4(
  "Hello! I'm a foreign tourist with a very serious food allergy — eating it could kill me! Chef, please make sure to note:",
  "",
  "こんにちは！外国人旅行者です。重度の食物アレルギーがあり、誤食すると命に関わります！料理長様、必ず以下にご注意ください：",
  "안녕하세요! 외국인 여행객입니다. 아주 심각한 음식 알레르기가 있어 잘못 먹으면 생명이 위험합니다! 셰프님, 아래 사항을 꼭 확인해 주세요:"
);
const OPENER_OTHER_MEANING = t4(
  "Hello! I'm a foreign tourist. Chef, please note:",
  "",
  "こんにちは！外国人旅行者です。料理長様、以下にご配慮をお願いします：",
  "안녕하세요! 외국인 여행객입니다. 셰프님, 아래 사항을 참고해 주세요:"
);
const THANKS = "谢谢您！";

const STORE_KEY = "gochina-allergy-card";

/* ---------------- Bubble tea builder data ---------------- */
const BASES = [
  { zh: "珍珠奶茶", label: t4("Pearl Milk Tea / Bubble Tea", "珍珠奶茶", "タピオカミルクティー", "버블티 / 펄 밀크티") },
  { zh: "伯牙绝弦 / 茉莉奶绿", label: t4("Jasmine Milk Tea (CHAGEE)", "茉莉奶绿（霸王茶姬招牌）", "ジャスミンミルクティー（覇王茶姫系）", "재스민 밀크티 (패왕차희)") },
  { zh: "芝士水果茶", label: t4("Cheese Fruit Tea (HEYTEA)", "芝士水果茶（喜茶招牌）", "チーズフルーツティー（喜茶系）", "치즈 과일티 (헤이티)") },
  { zh: "生椰拿铁", label: t4("Coconut Latte (Luckin)", "生椰拿铁（瑞幸招牌）", "ココナッツラテ（瑞幸コーヒー）", "코코넛 라떼 (루이싱)") },
  { zh: "冰美式", label: t4("Iced Americano", "冰美式咖啡", "アイスアメリカーノ", "아이스 아메리카노") },
  { zh: "手打柠檬茶", label: t4("Hand-Smashed Lemon Tea", "手打柠檬茶", "フレッシュレモンティー", "레몬티") },
];
const SIZES = [
  { zh: "中杯", label: t4("Medium (M)", "中杯", "Mサイズ", "중간 사이즈 (M)") },
  { zh: "大杯", label: t4("Large (L)", "大杯", "Lサイズ", "큰 사이즈 (L)") },
];
const ICES = [
  { zh: "少冰", label: t4("Less Ice", "少冰", "氷少なめ（冷たい）", "얼음 적게") },
  { zh: "去冰", label: t4("No Ice (Cold)", "去冰（冷饮不加冰）", "氷なし（冷たい）", "얼음 빼고 (차갑게)") },
  { zh: "常温", label: t4("Room Temp", "常温", "常温（冷やさない）", "상온 (미지근하게)") },
  { zh: "正常冰", label: t4("Regular Ice", "正常冰", "氷ふつう（日本並み）", "얼음 보통") },
  { zh: "热饮", label: t4("Hot", "热饮", "ホット（温かい）", "따뜻하게") },
];
const SUGARS = [
  { zh: "不另外加糖", label: t4("0% Added Sugar", "不另外加糖", "無糖（追加砂糖なし）", "무가당 (설탕 X)") },
  { zh: "三分糖", label: t4("30% Sugar", "三分糖", "微糖（30%）", "당도 30%") },
  { zh: "五分糖", label: t4("50% Sugar", "五分糖", "甘さ控えめ（50%）", "당도 50%") },
];
const SERVES = [
  { zh: "打包带走", label: t4("To go", "打包带走", "テイクアウト", "포장 (테이크아웃)") },
  { zh: "在这里喝", label: t4("Dine in", "堂食", "店内で飲む", "매장 이용") },
];

const U = {
  pick: t4(
    "Tick everything that applies to you:",
    "勾选所有适用于你的选项：",
    "当てはまる項目をすべてチェックしてください：",
    "해당하는 항목을 모두 선택해 주세요:"
  ),
  preview: t4("Live preview of your card", "你的卡片实时预览", "カードプレビュー", "카드 실시간 미리보기"),
  empty: t4(
    "Tick at least one option above to build your card.",
    "请在上方至少勾选一项来生成卡片。",
    "上の項目から1つ以上選ぶと、中国語カードが作成されます。",
    "위에서 하나 이상 선택하면 중국어 카드가 생성됩니다."
  ),
  full: t4("Show full screen", "全屏展示", "全画面で表示", "전체 화면으로 보기"),
  save: t4("Save as image", "保存为图片", "画像として保存", "이미지로 저장"),
  clear: t4("Clear all", "全部清除", "すべてクリア", "모두 지우기"),
  saved: t4(
    "Your selections are saved on this device.",
    "你的选择已保存在本设备上。",
    "選択内容はこの端末に自動保存されます。",
    "선택한 내용은 이 기기에 자동 저장됩니다."
  ),
  sayIt: t4("Say it yourself:", "自己读出来：", "中国語で伝えるとき：", "직접 말해 보기:"),
  teaTitle: t4(
    "Bubble Tea & Coffee Order Builder",
    "奶茶与咖啡点单拼装器",
    "中国ドリンク（ミルクティー＆コーヒー）注文カード",
    "밀크티 & 커피 중국어 주문 카드 만들기"
  ),
  teaIntro: t4(
    "Tap one option in each row. The staff will understand the big card instantly.",
    "每行点选一个选项。店员看到大字卡立刻就懂。",
    "各行から1つずつ選ぶだけで、店員さんに一目で伝わる注文カードができます。",
    "각 줄에서 하나씩 고르면 직원이 한눈에 알아보는 큰 글씨 주문 카드가 완성됩니다."
  ),
  base: t4("Drink", "饮品", "ドリンク", "음료"),
  size: t4("Cup Size", "杯型", "サイズ", "컵 사이즈"),
  ice: t4("Ice", "冰量", "氷の量", "얼음량"),
  sugar: t4("Sugar", "甜度", "甘さ", "당도"),
  serve: t4("To go or dine in", "打包或堂食", "テイクアウト／店内", "포장 / 매장"),
  customLabel: t4(
    "Other allergy or request (optional — added to card)",
    "其他过敏原或忌口要求（选填，将直接加入卡片）",
    "その他のアレルギー・要望（任意・カードに追加）",
    "기타 알레르기 / 추가 요청 (선택 입력 — 카드에 자동 추가)"
  ),
  customPh: t4(
    "e.g. kiwi / mango / garlic",
    "例如：猕猴桃 / 芒果 / 不要葱蒜",
    "例：キウイ・マンゴー・ニンニク",
    "예: 키위 / 망고 / 마늘·오이 빼주세요"
  ),
  spiceRadioHint: t4(
    "(Pick only one spice level)",
    "（辣度二选一，互斥单选）",
    "（辛さはどちらか1つのみ選択）",
    "(맵기는 둘 중 하나만 선택)"
  ),
  howTitle: t4("How it works", "使用说明", "使い方のポイント", "사용 안내"),
};

const HOW: L[] = [
  t4(
    "Normal machine translation turns \"I am allergic to gluten\" into a medical word (麸质) that many small-town cooks don't know — and they may then pour wheat-brewed soy sauce into your wok.",
    "普通机器翻译会把 \"I am allergic to gluten\" 翻成一个医学词（麸质），很多小城市的厨师并不认识——然后他们可能会把用小麦酿造的酱油倒进你的锅里。",
    "通常の翻訳アプリで「グルテンアレルギー」と訳すと「麸质」という専門用語になり、街の食堂の料理人には伝わらず、小麦入りの醤油を使われてしまうことがあります。",
    "일반 번역기로 '글루텐 알레르기'를 번역하면 '麸质'라는 생소한 의학 용어로 나와, 동네 식당 요리사가 이해하지 못하고 밀이 들어간 간장을 넣는 경우가 많습니다."
  ),
  t4(
    "This card translates medical allergy terms into the concrete ingredients, sauces and cooking oils a Chinese kitchen actually uses, and tells the chef exactly what not to add.",
    "这张卡把医学过敏术语翻译成中国厨房实际使用的具体食材、酱料和食用油，并明确告诉厨师不能放什么。",
    "このカードはアレルギー項目を、中国の厨房で実際に使われる食材・調味料・油の具体的な名称に置き換え、何を入れてはいけないかを明確に伝えます。",
    "이 카드는 알레르기 의학 용어를 중국 주방에서 실제로 쓰는 구체적인 식재료, 소스, 식용유 이름으로 바꾸어 요리사에게 넣지 말아야 할 재료를 정확히 전달합니다."
  ),
  t4(
    "Show the card before you order. Use \"Show full screen\" for the waiter, or \"Save as image\" to keep it in your photos for offline use.",
    "点菜前出示卡片。用“全屏展示”给服务员看，或用“保存为图片”存进相册以便离线使用。",
    "注文前に店員さんへ見せてください。「全画面で表示」を使うか、「画像として保存」して写真フォルダに入れておけばオフラインでも安心です。",
    "주문하기 전에 직원에게 보여주세요. '전체 화면으로 보기'를 누르거나 '이미지로 저장'해 사진첩에 담아 두면 오프라인에서도 바로 쓸 수 있습니다."
  ),
  t4(
    "A card reduces risk but cannot guarantee a kitchen is free of cross-contamination. If your allergy is severe, always carry your own emergency medication.",
    "卡片能降低风险，但不能保证厨房完全没有交叉污染。如果你的过敏很严重，请务必随身携带自己的急救药物。",
    "カードはリスクを減らすための補助ツールであり、調理場での微量の混入（コンタミネーション）を完全に防ぐ保証はできません。重度のアレルギーをお持ちの方は、必ずエピペン等の緊急薬を携帯してください。",
    "카드는 위험을 줄이는 데 도움이 되지만 주방 내 교차 오염까지 100% 막아주지는 못합니다. 심한 알레르기가 있다면 반드시 개인 응급약을 상시 휴대하세요."
  ),
];

function stripEmoji(s: string) {
  return s;
}

/** Wrap text for canvas, char by char (works for Chinese and mixed text). */
function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const ch of Array.from(text)) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = ch.trim() ? ch : "";
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

export default function AllergyCard({ lang }: { lang: Lang }) {
  const T = (l: L) => tx(l, lang);
  const [sel, setSel] = useState<string[]>([]);
  const [customNote, setCustomNote] = useState<string>("");
  const [loaded, setLoaded] = useState(false);
  const sc = useShowCard();

  const [base, setBase] = useState(0);
  const [size, setSize] = useState(0);
  const [ice, setIce] = useState(0);
  const [sugar, setSugar] = useState(0);
  const [serve, setServe] = useState(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const v = JSON.parse(raw);
        if (Array.isArray(v)) setSel(v.filter((x) => OPTIONS.some((o) => o.id === x)));
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORE_KEY, JSON.stringify(sel));
  }, [sel, loaded]);

  const chosen = useMemo(() => OPTIONS.filter((o) => sel.includes(o.id)), [sel]);
  const hasAllergy = chosen.some((o) => o.group === "allergy") || Boolean(customNote.trim());
  const opener = hasAllergy ? OPENER_ALLERGY : OPENER_OTHER;
  const openerMeaning = T(hasAllergy ? OPENER_ALLERGY_MEANING : OPENER_OTHER_MEANING);

  const SPICE_EXCLUSIVE = ["taste_nospicy", "taste_mild"];
  const toggle = (id: string) =>
    setSel((s) => {
      if (s.includes(id)) return s.filter((x) => x !== id);
      if (SPICE_EXCLUSIVE.includes(id)) {
        return [...s.filter((x) => !SPICE_EXCLUSIVE.includes(x)), id];
      }
      return [...s, id];
    });

  const customLineZh = customNote.trim() ? `⚠️ 额外忌口/过敏：请不要放【${customNote.trim()}】！` : "";
  const allItemsZh = [...chosen.map((o) => o.zh), ...(customLineZh ? [customLineZh] : [])];
  const cardText = [opener, ...allItemsZh.map((z, i) => `${i + 1}. ${z}`), THANKS].join("\n");
  const cardMeaning = [
    openerMeaning,
    ...chosen.map((o, i) => `${i + 1}. ${T(o.meaning)}`),
    ...(customNote.trim() ? [`${chosen.length + 1}. ${customNote.trim()}`] : []),
  ].join(" ");

  const cardPinyin = chosen
    .map((o) => (lang === "ja" ? `${o.pinyin}（${o.katakana}）` : o.pinyin))
    .join("  ·  ");

  const showFull = () =>
    sc.show({
      zh: cardText,
      pinyin: cardPinyin || undefined,
      meaning: lang !== "zh" ? cardMeaning : undefined,
    });

  const saveImage = () => {
    const W = 1080;
    const pad = 64;
    const maxW = W - pad * 2;
    const fontFamily = "'PingFang SC','Hiragino Sans GB','Microsoft YaHei','Noto Sans SC',sans-serif";
    const measure = document.createElement("canvas").getContext("2d");
    if (!measure) return;
    // Lay out text first so we know the canvas height
    type Row = { text: string; font: string; color: string; lh: number; gap?: number };
    const rows: Row[] = [];
    const add = (text: string, font: string, color: string, lh: number, gap = 0) => {
      measure.font = font;
      wrap(measure, text, maxW).forEach((t, i, arr) =>
        rows.push({ text: t, font, color, lh, gap: i === arr.length - 1 ? gap : 0 })
      );
    };
    add(opener, `bold 44px ${fontFamily}`, "#b91c1c", 62, 28);
    chosen.forEach((o, i) => {
      add(`${i + 1}. ${stripEmoji(o.zh)}`, `bold 40px ${fontFamily}`, "#0f172a", 58, 6);
      add(o.pinyin, `italic 28px ${fontFamily}`, "#64748b", 40, 26);
    });
    if (customLineZh) {
      add(`${chosen.length + 1}. ${customLineZh}`, `bold 40px ${fontFamily}`, "#0f172a", 58, 24);
    }
    add(THANKS, `bold 44px ${fontFamily}`, "#0f172a", 62, 0);
    const headerH = 120;
    const bodyH = rows.reduce((s, r) => s + r.lh + (r.gap || 0), 0);
    const H = headerH + pad + bodyH + pad + 50;

    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 12;
    ctx.strokeRect(6, 6, W - 12, H - 12);
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(0, 0, W, headerH);
    ctx.fillStyle = "#ffffff";
    ctx.font = `bold 46px ${fontFamily}`;
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.fillText(T(HEADER), W / 2, headerH / 2);
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    let y = headerH + pad;
    for (const r of rows) {
      ctx.font = r.font;
      ctx.fillStyle = r.color;
      ctx.fillText(r.text, pad, y);
      y += r.lh + (r.gap || 0);
    }
    ctx.font = `24px ${fontFamily}`;
    ctx.fillStyle = "#94a3b8";
    ctx.fillText("gochinadesk.com · Offline Allergy Card", pad, H - 60);
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "china-allergy-card.png";
    a.click();
  };

  const teaSentence = `您好！我要一杯【${SIZES[size].zh}】的【${BASES[base].zh}】，【${ICES[ice].zh}】、【${SUGARS[sugar].zh}】，${SERVES[serve].zh}，谢谢！`;
  const teaMeaning = tx(
    t4(
      `Hello! One ${SIZES[size].label.en} ${BASES[base].label.en}, ${ICES[ice].label.en.toLowerCase()}, ${SUGARS[sugar].label.en.toLowerCase()}, ${SERVES[serve].label.en.toLowerCase()}, thank you!`,
      "",
      `こんにちは！${SIZES[size].label.ja}の${BASES[base].label.ja}を1杯、${ICES[ice].label.ja}・${SUGARS[sugar].label.ja}、${SERVES[serve].label.ja}でお願いします！`,
      `안녕하세요! ${SIZES[size].label.ko} ${BASES[base].label.ko} 한 잔, ${ICES[ice].label.ko} · ${SUGARS[sugar].label.ko}, ${SERVES[serve].label.ko}으로 주세요. 감사합니다!`
    ),
    lang
  );

  const saveTeaImage = () => {
    const W = 1080;
    const H = 960;
    const pad = 72;
    const maxW = W - pad * 2;
    const fontFamily = "'PingFang SC','Hiragino Sans GB','Microsoft YaHei','Noto Sans SC',sans-serif";
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(0, 0, W, 24);
    ctx.fillStyle = "#94a3b8";
    ctx.font = `600 30px ${fontFamily}`;
    ctx.textAlign = "center";
    ctx.fillText("请看这里 · DRINK ORDER CARD", W / 2, 100);
    ctx.fillStyle = "#ffffff";
    ctx.font = `700 68px ${fontFamily}`;
    const lines = wrap(ctx, teaSentence, maxW);
    let y = 260;
    for (const ln of lines) {
      ctx.fillText(ln, W / 2, y);
      y += 100;
    }
    if (lang !== "zh" && teaMeaning) {
      ctx.fillStyle = "#cbd5e1";
      ctx.font = `500 32px Inter, -apple-system, "Apple SD Gothic Neo", sans-serif`;
      const mLines = wrap(ctx, teaMeaning, maxW);
      y += 40;
      for (const ln of mLines) {
        ctx.fillText(ln, W / 2, y);
        y += 48;
      }
    }
    ctx.fillStyle = "#64748b";
    ctx.font = `600 24px Inter, sans-serif`;
    ctx.fillText("gochinadesk.com · Offline Drink Order Card", W / 2, H - 56);
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "china-drink-order-card.png";
    a.click();
  };

  const chip = (active: boolean) =>
    `rounded-lg border px-3 py-2 text-left text-sm transition ${
      active ? "border-red-500 bg-red-50 font-semibold text-red-700" : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
    }`;

  return (
    <div className="space-y-8">
      {/* Selection */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <p className="mb-3 text-sm font-medium text-slate-700">{T(U.pick)}</p>
        <div className="space-y-5">
          {GROUPS.map((g) => (
            <div key={g.id}>
              <h3 className={`mb-2 text-sm font-bold ${g.tone}`}>
                {T(g.title)}
                {g.id === "taste" && (
                  <span className="ml-2 text-xs font-normal text-slate-500">{T(U.spiceRadioHint)}</span>
                )}
              </h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {OPTIONS.filter((o) => o.group === g.id).map((o) => {
                  const on = sel.includes(o.id);
                  const isSpiceRadio = SPICE_EXCLUSIVE.includes(o.id);
                  return (
                    <label
                      key={o.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm ${
                        on ? "border-red-400 bg-red-50" : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <input
                        type={isSpiceRadio ? "radio" : "checkbox"}
                        name={isSpiceRadio ? "spice-level" : undefined}
                        checked={on}
                        onClick={() => {
                          if (isSpiceRadio && on) toggle(o.id);
                        }}
                        onChange={() => {
                          if (!isSpiceRadio || !on) toggle(o.id);
                        }}
                        className="mt-0.5 h-4 w-4 accent-red-600"
                      />
                      <span className="font-medium text-slate-800">{T(o.label)}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
          {/* Custom free-text allergen / request */}
          <div className="border-t border-slate-100 pt-4">
            <label className="mb-1.5 block text-xs font-bold text-slate-700">{T(U.customLabel)}</label>
            <input
              type="text"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder={T(U.customPh)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
            />
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
          <span>{T(U.saved)}</span>
          {(sel.length > 0 || customNote.trim()) && (
            <button
              type="button"
              onClick={() => {
                setSel([]);
                setCustomNote("");
              }}
              className="shrink-0 whitespace-nowrap font-medium text-slate-600 underline"
            >
              {T(U.clear)}
            </button>
          )}
        </div>
      </section>

      {/* Preview */}
      <section>
        <h3 className="mb-2 text-sm font-bold text-slate-700">{T(U.preview)}</h3>
        {chosen.length === 0 && !customNote.trim() ? (
          <div className="rounded-xl border-2 border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
            {T(U.empty)}
          </div>
        ) : (
          <>
            <div className="overflow-hidden rounded-xl border-4 border-red-600 bg-white">
              <div className="bg-red-600 px-4 py-3 text-center text-base font-bold text-white sm:text-lg">
                <JaText text={T(HEADER)} lang={lang} />
              </div>
              <div className="space-y-3 p-4 sm:p-5">
                <p className="text-lg font-bold leading-snug text-red-700">{opener}</p>
                {lang !== "zh" && <p className="text-xs text-slate-500">{openerMeaning}</p>}
                <ol className="space-y-3">
                  {chosen.map((o, i) => (
                    <li key={o.id} className="border-t border-slate-100 pt-3">
                      <div className="text-base font-bold leading-snug text-slate-900">
                        {i + 1}. {o.zh}
                      </div>
                      <div className="mt-1 text-xs italic text-slate-500">
                        {T(U.sayIt)} {o.pinyin}
                        {lang === "ja" && (
                          <span className="ml-1.5 not-italic font-medium text-red-700">
                            （カタカナ読み：{o.katakana}）
                          </span>
                        )}
                      </div>
                      {lang !== "zh" && <div className="mt-1 text-xs text-slate-600">{T(o.meaning)}</div>}
                    </li>
                  ))}
                  {customLineZh && (
                    <li className="border-t border-slate-100 pt-3">
                      <div className="text-base font-bold leading-snug text-slate-900">
                        {chosen.length + 1}. {customLineZh}
                      </div>
                    </li>
                  )}
                </ol>
                <p className="border-t border-slate-100 pt-3 text-lg font-bold text-slate-900">{THANKS}</p>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={showFull}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700"
              >
                <Maximize2 className="h-4 w-4" /> {T(U.full)}
              </button>
              <SaveCardButton lang={lang} onSave={saveImage} />
            </div>
          </>
        )}
      </section>

      {/* Bubble tea builder */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <CupSoda className="h-5 w-5 text-red-600" /> {T(U.teaTitle)}
        </h3>
        <p className="mt-1 text-sm text-slate-600">{T(U.teaIntro)}</p>
        {lang === "ja" && (
          <div className="mt-2.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs text-sky-950">
            🧊 <strong>中国ドリンクの注意点：</strong>日本では冷たい飲み物が標準ですが、中国では指定しないと常温やホットになることがあります。冷たく飲みたい時は「少冰」または「去冰（冷たい・氷なし）」を選びましょう！
          </div>
        )}
        {(
          [
            [U.base, BASES, base, setBase],
            [U.size, SIZES, size, setSize],
            [U.ice, ICES, ice, setIce],
            [U.sugar, SUGARS, sugar, setSugar],
          ] as const
        ).map(([title, list, val, set]) => (
          <div key={title.en} className="mt-4">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{T(title)}</div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {list.map((o, i) => (
                <button key={o.zh} type="button" onClick={() => set(i)} className={chip(val === i)}>
                  <div className="flex items-center gap-1">
                    {val === i && <Check className="h-3.5 w-3.5" />} {o.zh}
                  </div>
                  {lang !== "zh" && <div className="text-xs font-normal text-slate-500">{T(o.label)}</div>}
                </button>
              ))}
            </div>
          </div>
        ))}
        <div className="mt-4">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{T(U.serve)}</div>
          <div className="grid grid-cols-2 gap-2">
            {SERVES.map((o, i) => (
              <button key={o.zh} type="button" onClick={() => setServe(i)} className={chip(serve === i)}>
                {T(o.label)}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-5 rounded-xl bg-slate-900 p-4 text-white">
          <div className="text-xl font-bold leading-snug">{teaSentence}</div>
          {lang !== "zh" && <div className="mt-2 text-sm text-slate-300">{teaMeaning}</div>}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => sc.show({ zh: teaSentence, meaning: lang !== "zh" ? teaMeaning : undefined })}
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700"
          >
            <Maximize2 className="h-4 w-4" /> {T(U.full)}
          </button>
          <SaveCardButton lang={lang} onSave={saveTeaImage} />
        </div>
      </section>

      <section className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-sm text-sky-950 sm:p-5">
        <div className="font-bold">
          📱{" "}
          {tx(
            t4(
              "QR Table Ordering Tip (Don't Wait at the Counter!)",
              "扫码点单防社死提醒：别在柜台干等！",
              "中国カフェ・食堂のQR注文ルール（レジで待たないで！）",
              "중국 식당·카페 QR 주문 꿀팁 (카운터에서 기다리지 마세요!)"
            ),
            lang
          )}
        </div>
        <p className="mt-1 text-xs leading-relaxed text-sky-900 sm:text-sm">
          {tx(
            t4(
              "Most Chinese cafes (Luckin, CHAGEE, HEYTEA) and restaurants do NOT take orders at the counter. Don't stand waiting at the register—sit down and scan the QR code on the table corner with Alipay or WeChat (both have built-in translation) to order and pay directly.",
              "中国绝大多数咖啡茶饮店（瑞幸/霸王茶姬/喜茶）和餐厅都不提供柜台人工点单。别在柜台干等，直接落座并用支付宝或微信扫描桌角二维码即可浏览菜单（支持内置翻译）并下单付款。",
              "中国の多くのカフェ（瑞幸・覇王茶姫・喜茶など）や飲食店はレジでの対面注文に対応していません。カウンターで待ち続けず、席に座ってテーブル角のQRコードをAlipayまたはWeChatでスキャンすれば、アプリ内翻訳付きでそのまま注文・決済できます。",
              "중국의 대부분 카페(루이싱·패왕차희·헤이티)와 식당은 카운터 대면 주문을 받지 않습니다. 카운터 앞에서 기다리지 말고 자리에 앉아 테이블 모서리의 QR 코드를 알리페이나 위챗으로 스캔해(내장 번역 지원) 바로 주문·결제하세요."
            ),
            lang
          )}
        </p>
      </section>

      <section className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700 sm:p-5">
        <h3 className="mb-2 font-bold text-slate-900">{T(U.howTitle)}</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          {HOW.map((h) => (
            <li key={h.en}>{T(h)}</li>
          ))}
        </ul>
      </section>

      <ShowCard content={sc.content} close={sc.close} lang={lang} />
    </div>
  );
}
