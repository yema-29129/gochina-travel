import { t4, type L } from "@/lib/i18n";
import type { MustEatCourse, MustEatDish, ProvinceId } from "./types";

type Seed = {
  id: string;
  provinceId: ProvinceId;
  city: L;
  name: L;
  zh: string;
  pinyin: string;
  course: MustEatCourse;
  portion: L;
  spice?: 0 | 1 | 2 | 3;
  vegetarian?: boolean;
  porkFree: boolean;
  note: L;
  pitfall: L;
  safe?: boolean;
};
const city = {
  shanghai: t4("Shanghai", "上海", "上海", "상하이"),
  suzhou: t4("Suzhou", "苏州", "蘇州", "쑤저우"),
  yangzhou: t4("Yangzhou", "扬州", "揚州", "양저우"),
  nanjing: t4("Nanjing", "南京", "南京", "난징"),
  hangzhou: t4("Hangzhou", "杭州", "杭州", "항저우"),
  shaoxing: t4("Shaoxing", "绍兴", "紹興", "사오싱"),
  ningbo: t4("Ningbo", "宁波", "寧波", "닝보"),
  huizhou: t4("Huizhou · Huangshan", "徽州·黄山", "徽州・黄山", "후이저우·황산"),
  fuzhou: t4("Fuzhou", "福州", "福州", "푸저우"),
  xiamen: t4("Xiamen", "厦门", "厦門", "샤먼"),
  minnan: t4("Southern Fujian", "闽南", "閩南", "민난"),
  nanchang: t4("Nanchang", "南昌", "南昌", "난창"),
  ningdu: t4("Ningdu", "宁都", "寧都", "닝두"),
  yugan: t4("Yugan", "余干", "余干", "위간"),
  jinggangshan: t4("Jinggangshan", "井冈山", "井岡山", "징강산"),
};
const portion = {
  share: t4("One plate to share, usually 2–3 people", "一盘通常供 2–3 人分享", "一皿を通常2〜3人でシェア", "한 접시를 보통 2~3명이 나눠 먹어요"),
  bowl: t4("One bowl per person", "每人一碗", "一人一杯", "1인 1그릇"),
  snack: t4("One order; ask the piece count", "一份；先问个数", "一人前。個数を確認", "한 접시; 개수를 확인하세요"),
  pot: t4("One pot to share; confirm serving size", "一锅供分享；先问适合几人", "鍋をシェア。人数分を確認", "한 냄비를 나눠 먹으며 인분을 확인하세요"),
  fish: t4("One whole fish to share; confirm weight", "整鱼供分享；先问重量", "一尾をシェア。重さを確認", "통생선을 나눠 먹으며 무게를 확인하세요"),
};
const seeds: Seed[] = [
  {
    id: "sh-hongshaorou", provinceId: "shanghai", city: city.shanghai,
    name: t4("Shanghai Caramelized Soy-Braised Pork Belly", "上海本帮外婆红烧肉", "上海本幇の紅焼肉", "상하이 본방 홍사오러우"), zh: "上海本帮外婆红烧肉", pinyin: "Shànghǎi běnbāng wàipó hóngshāoròu", course: "signature-main", porkFree: false, portion: portion.share,
    note: t4("Mahogany pork belly simmers in rock sugar, Shaoxing wine and dark soy, often with tofu-skin knots and eggs: classic rich Benbang sauce.", "五花肉以冰糖、黄酒、老抽慢烧成浓油赤酱，常配百叶结和卤蛋。", "豚バラを氷砂糖、紹興酒、濃口醤油で艶やかに煮込み、豆腐皮の結びと卵を添えます。", "삼겹살을 얼음설탕, 사오싱 술, 진간장에 윤기 나게 조리고 두부피 매듭과 달걀을 곁들입니다."),
    pitfall: t4("Fatty pork; tofu skin and eggs absorb the sweet soy sauce.", "五花肉肥润，百叶结与鸡蛋会吸满甜咸酱汁。", "脂の多い豚肉で、豆腐皮と卵にも甘辛いタレが染みます。", "기름진 삼겹살이며 두부피와 달걀에도 달콤짭짤한 소스가 배어 있습니다."),
  },
  {
    id: "sh-xiangyou-shansi", provinceId: "shanghai", city: city.shanghai,
    name: t4("Sizzling Garlic-Oil Braised Eel Shreds", "本帮响油鳝丝", "上海の響油鱔糸", "상하이 뜨거운 기름 장어채"), zh: "本帮响油鳝丝", pinyin: "Běnbāng xiǎngyóu shànsī", course: "signature-main", porkFree: false, portion: portion.share,
    note: t4("Boneless freshwater eel shreds in dark soy crackle when smoking-hot oil is poured over garlic and white pepper at the table.", "去骨黄鳝丝以老抽烧浓，桌边热油浇蒜末白胡椒，滋啦作响。", "骨なし田ウナギを濃い醤油で煮て、卓上でにんにくと白胡椒に熱油を注ぎ音を立てます。", "뼈를 뺀 민물 장어채를 진간장에 조린 뒤 테이블에서 마늘과 흰후추 위로 뜨거운 기름을 부어 지글거립니다."),
    pitfall: t4("Hot oil splashes; traditional sauce or stock may contain pork or lard.", "热油会溅；传统汤汁可能用猪肉或猪油。", "熱油の飛びはねに注意。伝統的な出汁に豚肉やラードを使う場合があります。", "뜨거운 기름이 튈 수 있습니다. 전통 소스에 돼지고기나 돼지기름이 들 수 있습니다."),
  },
  {
    id: "sh-crab-xiaolongbao", provinceId: "shanghai", city: city.shanghai,
    name: t4("Shanghai Pork & Crab-Roe Soup Dumplings", "南翔蟹粉鲜肉小笼包", "南翔の蟹味噌小籠包", "난샹 게알 돼지고기 샤오룽바오"), zh: "南翔蟹粉鲜肉小笼包", pinyin: "Nánxiáng xièfěn xiānròu xiǎolóngbāo", course: "snacks-dimsum", porkFree: false, portion: t4("One steamer basket to share", "一笼供分享", "一せいろをシェア", "찜통 한 판을 나눠 먹어요"),
    note: t4("Thin pleated wrappers hold hairy-crab roe, pork and aspic that melts into hot broth.", "薄皮细褶包蟹粉、鲜猪肉与皮冻，蒸后汤汁丰盈。", "薄いひだ皮に上海蟹の蟹味噌、豚肉、煮こごりを包み、蒸すとスープになります。", "얇은 주름피에 털게 알, 돼지고기, 굳힌 육수를 넣어 찌면 뜨거운 국물이 됩니다."),
    pitfall: t4("Contains pork and crab. Bite a small hole and sip the hot broth with ginger vinegar.", "含猪肉与蟹；先咬小口吸热汤，配姜丝醋。", "豚肉と蟹入り。小さく穴を開け、熱いスープを生姜酢とともに。", "돼지고기와 게가 들어갑니다. 작은 구멍을 내 뜨거운 육수를 생강 식초와 함께 마시세요."),
  },
  {
    id: "sh-shengjian", provinceId: "shanghai", city: city.shanghai,
    name: t4("Shanghai Crisp-Bottom Pan-Fried Pork Buns", "上海老式鲜肉生煎馒头", "上海の焼き生煎", "상하이 바삭한 바닥 돼지고기 셩젠"), zh: "上海老式鲜肉生煎馒头", pinyin: "Shànghǎi lǎoshì xiānròu shēngjiān mántou", course: "snacks-dimsum", porkFree: false, portion: portion.snack,
    note: t4("Sesame-scallion buns fry to a crisp base; Da Hu Chun's older semi-leavened thick bread style differs from thin-skin soup-filled versions.", "芝麻葱花生煎底脆；大壶春老式半发面厚皮与薄皮多汁款不同。", "ごまと葱の焼きまんじゅう。大壺春の半発酵の厚皮は薄皮で汁の多い型と異なります。", "참깨와 파를 뿌린 구운 만두로, 다후춘의 반발효 두꺼운 피는 얇고 국물 많은 방식과 다릅니다."),
    pitfall: t4("Pork filling and very hot trapped broth; let it cool before biting.", "含猪肉，内馅汤汁很烫，稍凉再咬。", "豚肉と熱い肉汁入り。少し冷ましてから。", "돼지고기와 뜨거운 육즙이 있으니 식힌 뒤 드세요."),
  },
  {
    id: "sh-congyou-banmian", provinceId: "shanghai", city: city.shanghai,
    name: t4("Old Shanghai Scallion Oil Noodles", "老上海开洋葱油拌面", "上海の葱油混ぜ麺", "상하이 파기름 비빔면"), zh: "老上海开洋葱油拌面", pinyin: "Lǎo Shànghǎi kāiyáng cōngyóu bànmiàn", course: "noodles-rice", porkFree: true, portion: portion.bowl,
    note: t4("Springy alkaline noodles are tossed with slow-charred scallion oil, sweet soy and dried baby shrimp (kaiyang).", "碱水面拌慢熬焦香葱油、甜咸酱油与开洋虾米。", "コシのある鹹水麺に焦がし葱油、甘辛醤油、干し小エビを絡めます。", "쫄깃한 알칼리면을 오래 익힌 파기름, 달콤한 간장, 말린 작은 새우와 비빕니다."),
    pitfall: t4("Contains dried shrimp; omit kaiyang for a vegetarian version and confirm the oil is plant-based.", "含开洋虾米；素食者请去开洋并确认用植物油。", "干しエビ入り。菜食なら開洋を抜き、植物油か確認。", "말린 새우가 들어갑니다. 채식이라면 빼고 식물성 기름인지 확인하세요."),
  },
  {
    id: "sh-xunyu", provinceId: "shanghai", city: city.shanghai,
    name: t4("Shanghai Five-Spice Crispy Soy-Glazed Fish", "上海本帮爆鱼（熏鱼）", "上海の五香爆魚", "상하이 오향 간장 생선튀김"), zh: "上海本帮爆鱼（熏鱼）", pinyin: "Shànghǎi běnbāng bàoyú xūnyú", course: "snacks-dimsum", porkFree: true, portion: portion.snack,
    note: t4("Despite its smoked-fish name, grass-carp steaks are fried crisp and plunged hot into chilled five-spice sweet-soy marinade.", "虽叫熏鱼并不烟熏：草鱼段炸脆后趁热浸入冷五香甜酱汁。", "名は燻製魚ですが燻しません。草魚の切り身を揚げ、熱いうちに冷たい五香甘醤油へ。", "훈제 생선이라는 이름과 달리 훈제하지 않습니다. 초어를 튀겨 뜨거울 때 차가운 오향 간장 소스에 담급니다."),
    pitfall: t4("Grass carp can have fine bones; it may be served cold.", "草鱼可能有细刺，常作冷盘上桌。", "草魚には細かい骨があり、冷製で出ることも。", "초어에는 잔가시가 있을 수 있고 차갑게 나올 수 있습니다."),
  },
  {
    id: "js-squirrel-fish", provinceId: "jiangsu", city: city.suzhou,
    name: t4("Suzhou Sweet & Sour Squirrel Mandarin Fish", "苏州松鼠鳜鱼", "蘇州の松鼠桂魚", "쑤저우 다람쥐 쏘가리 탕수"), zh: "苏州松鼠鳜鱼", pinyin: "Sūzhōu sōngshǔ guìyú", course: "signature-main", porkFree: true, portion: portion.fish,
    note: t4("Diamond-scored mandarin fish fillets bloom like a squirrel tail when fried, then get tangy tomato-citrus sauce and pine nuts.", "鳜鱼剞花刀炸成松鼠尾状，淋番茄柑橘酸甜汁和松子。", "飾り包丁を入れた桂魚を尾のように開いて揚げ、トマトと柑橘の甘酢、松の実をかけます。", "쏘가리에 격자 칼집을 내 튀겨 다람쥐 꼬리처럼 펼친 뒤 토마토 감귤 소스와 잣을 뿌립니다."),
    pitfall: t4("Fillets are largely boneless but inspect near the head; contains pine nuts.", "鱼片基本去骨，但鱼头附近仍需小心；含松子。", "身はほぼ骨なしでも頭付近に注意。松の実入り。", "살은 대체로 뼈가 없지만 머리 근처는 주의하세요. 잣이 들어갑니다."),
  },
  {
    id: "js-shizitou", provinceId: "jiangsu", city: city.yangzhou,
    name: t4("Yangzhou Clear-Simmered Crab-Roe Lion's Head", "扬州清炖蟹粉狮子头", "揚州の蟹味噌獅子頭", "양저우 게알 사자머리 완자 탕"), zh: "扬州清炖蟹粉狮子头", pinyin: "Yángzhōu qīngdùn xièfěn shīzitóu", course: "hotpot-soup-grill", porkFree: false, portion: t4("One large meatball per person", "每人一只大丸子", "一人一個の大きな肉団子", "1인당 큰 완자 한 개"),
    note: t4("Huaiyang banquet icon: hand-diced pork and crab roe are gently poached with tender napa hearts until cloud-soft.", "淮扬宴席名菜，手切猪肉丁与蟹粉成丸，配白菜心清炖至松软。", "淮揚宴席の名物。手切り豚肉と蟹味噌の大団子を白菜の芯と静かに煮ます。", "화이양 연회 명물로 손으로 썬 돼지고기와 게알 완자를 배추 속대와 부드럽게 끓입니다."),
    pitfall: t4("Contains pork and crab; the large meatball may be very hot inside.", "含猪肉和蟹，大丸子内部可能很烫。", "豚肉と蟹入り。大きな団子の中は熱い場合があります。", "돼지고기와 게가 들어가며 큰 완자 속이 뜨거울 수 있습니다."),
  },
  {
    id: "js-dazhu-gansi", provinceId: "jiangsu", city: city.yangzhou,
    name: t4("Huaiyang Shredded Tofu in Chicken-Ham Consommé", "淮扬大煮干丝", "淮揚の大煮干絲", "화이양 얇은 두부채 맑은탕"), zh: "淮扬大煮干丝", pinyin: "Huáiyáng dàzhǔ gānsī", course: "hotpot-soup-grill", porkFree: false, portion: portion.share,
    note: t4("Pressed tofu is knife-cut into matchstick threads and simmered in chicken, Jinhua ham and dried-shrimp broth.", "一块豆腐干细切如火柴丝，在鸡汤、金华火腿与虾米高汤中煨煮。", "押し豆腐を極細に切り、鶏、金華ハム、干しエビの出汁で煮ます。", "단단한 두부를 성냥개비처럼 잘게 썰어 닭, 진화 햄, 말린 새우 육수에 끓입니다."),
    pitfall: t4("Not vegetarian: stock contains ham and shrimp despite the tofu centerpiece.", "豆腐主角也非素菜：高汤有火腿和虾米。", "豆腐料理でも菜食不可。出汁にハムとエビが入ります。", "두부 요리지만 채식이 아닙니다. 육수에 햄과 새우가 들어갑니다."),
  },
  {
    id: "js-salted-duck", provinceId: "jiangsu", city: city.nanjing,
    name: t4("Nanjing Osmanthus Brined Duck", "南京桂花盐水鸭", "南京の桂花塩水鴨", "난징 계화 소금물 오리"), zh: "南京桂花盐水鸭", pinyin: "Nánjīng guìhuā yánshuǐyā", course: "signature-main", porkFree: true, portion: t4("Quarter or half duck to share", "常点四分之一只或半只分享", "四分の一羽か半羽をシェア", "4분의 1마리나 반 마리를 나눠 먹어요"),
    note: t4("An old Nanjing specialty: duck is gently poached in aged spiced brine for ivory skin, tender meat and a light floral finish.", "南京老味道，鸭子在陈年香卤中低温浸熟，皮白肉嫩，桂香清雅。", "南京の伝統料理。熟成香辛料塩水で低温調理した鴨は白い皮と柔らかな肉、淡い花の香り。", "난징 전통 음식으로 숙성 향신 소금물에 낮은 온도로 익힌 오리는 흰 껍질과 부드러운 살, 은은한 꽃향이 납니다."),
    pitfall: t4("Served cool with bone-in chopped pieces; check processing if halal certification matters.", "常凉切带骨上桌；清真要求者核实加工场所。", "冷製で骨付きのぶつ切り。ハラール認証が必要なら加工も確認。", "차갑게 뼈째 잘라 나옵니다. 할랄 인증이 필요하면 가공 과정도 확인하세요."),
  },
  {
    id: "js-suzhou-noodles", provinceId: "jiangsu", city: city.suzhou,
    name: t4("Suzhou Red-Broth Aozao Fish Noodles", "苏式红汤爆鱼奥灶面", "蘇州の紅湯爆魚奥灶麺", "쑤저우 붉은 국물 생선 국수"), zh: "苏式红汤爆鱼奥灶面", pinyin: "Sūshì hóngtāng bàoyú àozào miàn", course: "noodles-rice", porkFree: false, portion: portion.bowl,
    note: t4("Comb-neat thin noodles sit in long-simmered duck, pork and carp broth with a separate crisp-fish topping plate.", "细面齐整入鸭、猪、鲤鱼熬的红汤，爆鱼浇头另盛。", "細麺を鴨、豚、鯉の煮出し汁に整え、揚げ魚の具を別皿で出します。", "가느다란 면을 오리·돼지·잉어 육수에 담고 바삭한 생선 고명을 따로 냅니다."),
    pitfall: t4("Broth contains pork and fish; fried fish may retain bones.", "汤底含猪和鱼，爆鱼可能有刺。", "出汁に豚肉と魚。揚げ魚に骨が残ることも。", "육수에 돼지고기와 생선이 들어가며 튀긴 생선에 가시가 남을 수 있습니다."),
  },
  {
    id: "zj-dongpo-pork", provinceId: "zhejiang", city: city.hangzhou,
    name: t4("Hangzhou Shaoxing-Wine Braised Dongpo Pork", "杭州古法东坡肉", "杭州の東坡肉", "항저우 둥포러우"), zh: "杭州古法东坡肉", pinyin: "Hángzhōu gǔfǎ Dōngpōròu", course: "signature-main", porkFree: false, portion: t4("One square of pork per person", "每人一方肉", "一人一切れの角煮", "1인당 네모난 고기 한 덩이"),
    note: t4("Named for poet Su Dongpo, pork belly slowly steams in Shaoxing yellow wine, soy and rock sugar until spoon-tender.", "得名于苏东坡，方块五花肉以绍兴黄酒、酱油和冰糖慢蒸至酥软。", "詩人蘇東坡にちなみ、豚バラを紹興黄酒、醤油、氷砂糖でスプーンで切れるまで蒸します。", "시인 소동파의 이름을 딴 요리로 삼겹살을 사오싱 황주, 간장, 얼음설탕에 숟가락으로 잘릴 만큼 푹 찝니다."),
    pitfall: t4("Contains fatty pork and cooking wine.", "含肥润五花肉和黄酒。", "脂の多い豚肉と料理酒を使います。", "기름진 삼겹살과 요리용 술이 들어갑니다."),
  },
  {
    id: "zj-longjing-shrimp", provinceId: "zhejiang", city: city.hangzhou,
    name: t4("Hangzhou Dragon-Well Tea River Shrimp", "西湖龙井虾仁", "杭州の龍井茶エビ", "항저우 룽징차 새우"), zh: "西湖龙井虾仁", pinyin: "Xīhú Lóngjǐng xiārén", course: "signature-main", porkFree: true, portion: portion.share,
    note: t4("Pearly river shrimp flash-toss with West Lake Longjing tea leaves and tea infusion for a delicate green aroma.", "河虾仁与西湖龙井嫩茶叶、茶汤快炒，清鲜带茶香。", "小川エビを西湖龍井茶の若葉と茶液でさっと炒め、繊細な香りを残します。", "작은 민물새우를 서호 룽징 찻잎과 찻물에 재빨리 볶아 섬세한 차향을 냅니다."),
    pitfall: t4("Crustacean allergy; shrimp may be small despite a large shared plate.", "甲壳类过敏者慎点；虾仁较小，按盘分享。", "甲殻類アレルギーに注意。小エビを一皿で取り分けます。", "갑각류 알레르기를 주의하세요. 작은 새우를 한 접시로 나눠 먹습니다."),
  },
  {
    id: "zj-pianerchuan", provinceId: "zhejiang", city: city.hangzhou,
    name: t4("Hangzhou Bamboo-Shoot & Pickled-Greens Noodles", "杭州传统片儿川", "杭州の片児川", "항저우 죽순 절임채소 국수"), zh: "杭州传统片儿川", pinyin: "Hángzhōu chuántǒng piàn'érchuān", course: "noodles-rice", porkFree: false, portion: portion.bowl,
    note: t4("Fresh bamboo shoot, aged pickled mustard greens and thin pork slices give the noodle broth Jiangnan umami.", "鲜笋、雪菜和猪肉片同煮，汤头尽是江南鲜味。", "筍、漬け高菜、薄切り豚肉を煮合わせ、江南らしい旨みの麺スープに。", "신선한 죽순, 절인 겨자잎, 얇은 돼지고기가 강남식 감칠맛 국물을 냅니다."),
    pitfall: t4("Contains pork; pickled greens can make the broth salty.", "含猪肉，雪菜可能让汤偏咸。", "豚肉入り。漬物で塩気が強くなることも。", "돼지고기가 들어가고 절인 채소 때문에 국물이 짤 수 있습니다."),
  },
  {
    id: "zj-meigancai-pork", provinceId: "zhejiang", city: city.shaoxing,
    name: t4("Shaoxing Sun-Dried Mustard Greens Braised Pork", "绍兴梅干菜焖肉", "紹興の梅干菜と豚肉煮", "사오싱 말린 갓 삼겹살 조림"), zh: "绍兴梅干菜焖肉", pinyin: "Shàoxīng méigāncài mènròu", course: "signature-main", porkFree: false, portion: portion.share,
    note: t4("Thrice-steamed and sun-dried Shaoxing mustard greens soak up every drop of pork-belly juices.", "三蒸三晒的绍兴梅干菜吸足五花肉汁，咸香浓郁。", "三度蒸して天日干しした紹興の高菜が豚バラの旨みを吸います。", "세 번 찌고 햇볕에 말린 사오싱 갓이 삼겹살 육즙을 흠뻑 머금습니다."),
    pitfall: t4("Contains pork and can be salty; pair with plain rice.", "含猪肉且偏咸，适合配白米饭。", "豚肉入りで塩気が強め。白米と一緒に。", "돼지고기가 들어가고 짤 수 있어 흰밥과 함께 드세요."),
  },
  {
    id: "zj-ningbo-tangyuan", provinceId: "zhejiang", city: city.ningbo,
    name: t4("Ningbo Black-Sesame Glutinous Rice Balls", "宁波传统黑芝麻猪油汤圆", "寧波の黒ごま湯円", "닝보 검은깨 찹쌀 경단"), zh: "宁波传统黑芝麻猪油汤圆", pinyin: "Níngbō chuántǒng hēizhīma zhūyóu tāngyuán", course: "snacks-dimsum", porkFree: false, portion: portion.bowl,
    note: t4("Water-milled sticky-rice dumplings release molten black sesame, traditionally blended with leaf lard, in sweet osmanthus soup.", "水磨糯米汤圆流出黑芝麻猪板油馅，浸在桂花甜汤中。", "水挽きもち米の団子から黒ごまあんが流れ、伝統的には豚脂を混ぜて桂花の甘い汁に入れます。", "물에 간 찹쌀 경단 속 검은깨 소에 전통적으로 돼지 지방을 넣고 계화 향 단물에 담습니다."),
    pitfall: t4("Authentic filling uses pork leaf lard; vegetarians must ask for a verified plant-oil version. Filling is hot.", "正宗馅用猪板油；素食者须确认植物油版本。内馅很烫。", "伝統の餡には豚脂入り。菜食なら植物油版を確認。中身は熱いです。", "전통 소에는 돼지 지방이 들어갑니다. 채식이라면 식물성 기름 버전을 확인하세요. 속이 뜨겁습니다."),
  },
  {
    id: "ah-chou-guiyu", provinceId: "anhui", city: city.huizhou,
    name: t4("Huizhou Lightly Fermented Mandarin Fish", "徽州红烧臭鳜鱼", "徽州の発酵桂魚煮", "후이저우 발효 쏘가리 조림"), zh: "徽州红烧臭鳜鱼", pinyin: "Huīzhōu hóngshāo chòu guìyú", course: "signature-main", porkFree: false, spice: 1, portion: portion.fish,
    note: t4("Hui cuisine's flagship fish is lightly barrel-cured until the flesh flakes like garlic cloves, then braised with pork belly and bamboo shoots.", "徽菜头牌鳜鱼木桶轻腌，肉如蒜瓣，配五花肉丁和笋红烧，闻着微臭吃着鲜。", "徽州料理の代表。木樽で軽く発酵させた桂魚を豚バラと筍で煮込み、身はにんにく片のようにほぐれます。", "후이저우 대표 요리로 나무통에 가볍게 발효한 쏘가리를 삼겹살과 죽순에 조려 살이 마늘쪽처럼 갈라집니다."),
    pitfall: t4("Fermented aroma is expected; contains pork belly and fish bones.", "发酵气味属正常；含五花肉，鱼有刺。", "発酵臭は正常。豚バラ入りで魚の骨にも注意。", "발효 냄새는 정상입니다. 삼겹살이 들어가고 생선 가시가 있습니다."),
  },
  {
    id: "ah-mao-doufu", provinceId: "anhui", city: city.huizhou,
    name: t4("Huangshan Pan-Seared Fermented Hairy Tofu", "徽州虎皮毛豆腐", "黄山の発酵毛豆腐", "황산 발효 털두부 구이"), zh: "徽州虎皮毛豆腐", pinyin: "Huīzhōu hǔpí máodòufu", course: "snacks-dimsum", porkFree: true, vegetarian: true, spice: 1, portion: portion.snack,
    note: t4("Artisanal tofu grows edible white mycelium, then fries in rapeseed oil until wrinkled-golden, with chili-bean sauce.", "手工豆腐长出可食白色菌丝，再以菜籽油煎成虎皮色，蘸辣豆瓣酱。", "白い菌糸を育てた豆腐を菜種油で虎皮色に焼き、辛い豆板醤を添えます。", "먹을 수 있는 흰 균사가 자란 두부를 유채기름에 노릇하게 지져 매운 두반장을 곁들입니다."),
    pitfall: t4("Fermentation aroma is normal; confirm sauce has no meat or lard for strict vegetarian diets.", "发酵气味正常；严格素食者核实酱料无肉和猪油。", "発酵臭は正常。厳格な菜食ならタレに肉やラードがないか確認。", "발효 향은 정상입니다. 엄격한 채식이라면 소스에 고기나 돼지기름이 없는지 확인하세요."),
  },
  {
    id: "ah-daobanxiang", provinceId: "anhui", city: city.huizhou,
    name: t4("Huizhou Cured Pork & Mountain Bamboo Shoots", "徽州问政山笋刀板香", "徽州の塩漬け豚と山筍", "후이저우 절인 돼지고기와 산죽순"), zh: "徽州问政山笋刀板香", pinyin: "Huīzhōu Wènzhèng shānsǔn dāobǎnxiāng", course: "signature-main", porkFree: false, portion: portion.share,
    note: t4("Huizhou cured pork steams above crisp Wenzheng mountain bamboo shoots on camphorwood, which absorbs fat and lends woody aroma.", "徽州咸肉铺在问政山笋上置樟木板蒸，木板吸油并添木香。", "徽州の塩漬け豚を問政山の筍に重ね樟の板で蒸し、板が脂を吸い木の香りを移します。", "후이저우 절인 돼지고기를 원정산 죽순 위에 놓고 녹나무 판에서 쪄 판이 기름을 흡수하고 나무 향을 더합니다."),
    pitfall: t4("Cured pork is salty and unmistakably pork.", "咸肉盐分高，明确含猪肉。", "塩漬け豚は塩気が強く、豚肉を使います。", "절인 돼지고기는 짜고 돼지고기 음식입니다."),
  },
  {
    id: "ah-huangshan-shaobing", provinceId: "anhui", city: city.huizhou,
    name: t4("Huangshan Flaky Preserved-Greens Pastry", "黄山蟹壳黄烧饼", "黄山の蟹殻黄焼餅", "황산 바삭한 절임채소 과자"), zh: "黄山蟹壳黄烧饼", pinyin: "Huángshān xièkéhuáng shāobǐng", course: "snacks-dimsum", porkFree: false, portion: portion.snack,
    note: t4("Small sesame flatbreads bake inside charcoal clay barrels with caramelized dried mustard greens and diced pork fat.", "芝麻小烧饼在炭火桶炉中烤脆，内馅梅干菜和猪油丁。", "ごまをまぶした小さな焼餅を炭火の甕で焼き、中に干し高菜と刻んだ豚脂。", "깨를 뿌린 작은 빵을 숯불 항아리에 구워 말린 갓과 돼지 지방 속을 넣습니다."),
    pitfall: t4("Contains hidden diced pork fat despite the vegetable filling; flaky crumbs travel well.", "菜馅里藏猪油丁；酥脆易掉渣，适合带上山。", "野菜餡にも刻んだ豚脂入り。崩れやすいですが山歩きに便利。", "채소 속에 돼지 지방이 숨어 있습니다. 부스러지기 쉽지만 산행 간식으로 좋습니다."),
  },
  {
    id: "fj-fotiaoqiang", provinceId: "fujian", city: city.fuzhou,
    name: t4("Fuzhou Buddha Jumps Over the Wall Clay-Jar Soup", "福州传统佛跳墙", "福州の仏跳牆", "푸저우 불도장 항아리 탕"), zh: "福州传统佛跳墙", pinyin: "Fúzhōu chuántǒng Fótiàoqiáng", course: "hotpot-soup-grill", porkFree: false, portion: t4("Individual jar or shared banquet pot; confirm size", "单人盅或宴席大坛；先问份量", "一人用壺か宴席用の大壺。量を確認", "개인 항아리 또는 연회용 큰 항아리; 양을 확인하세요"),
    note: t4("Abalone, sea cucumber, fish maw, scallops, mushrooms and poultry seal in a Shaoxing-wine clay jar for hours of rich consommé.", "鲍鱼、海参、花胶、干贝、菌菇与禽肉入黄酒坛密封慢煨，汤浓如金。", "アワビ、ナマコ、魚の浮き袋、干し貝柱、きのこ、鶏を紹興酒入りの壺で長時間煮ます。", "전복, 해삼, 어교, 가리비, 버섯, 가금류를 사오싱 술 항아리에 밀봉해 오래 끓입니다."),
    pitfall: t4("Contains multiple seafood allergens, cooking wine and often pork stock; check ingredients and live menu.", "含多种海鲜、黄酒，汤底常有猪肉；先核实配料和现场菜单。", "多種の魚介、料理酒、豚の出汁を含む場合があります。材料と店頭メニューを確認。", "다양한 해산물, 요리술, 돼지 육수가 들어갈 수 있습니다. 재료와 현장 메뉴를 확인하세요."),
  },
  {
    id: "fj-lizhirou", provinceId: "fujian", city: city.fuzhou,
    name: t4("Fuzhou Lychee Pork with Water Chestnuts", "福州传统荔枝肉", "福州の荔枝肉", "푸저우 리치 모양 돼지고기"), zh: "福州传统荔枝肉", pinyin: "Fúzhōu chuántǒng lìzhīròu", course: "signature-main", porkFree: false, portion: portion.share,
    note: t4("Cross-hatched pork loin curls around crunchy water chestnuts into lychee shapes under red-yeast-rice sweet-vinegar glaze.", "猪里脊花刀裹荸荠炸卷成荔枝形，淋红糟糖醋汁。", "切り込みを入れた豚ヒレがシャキッとしたクワイを包んでライチ形になり、紅麹の甘酢をまといます。", "칼집 낸 돼지 안심이 아삭한 물밤을 감싸 리치 모양으로 말리고 홍국 탕수 소스를 입힙니다."),
    pitfall: t4("The name refers to its shape, not lychee fruit; contains pork.", "荔枝指外形，不一定含荔枝果肉；含猪肉。", "ライチは形のたとえで果実は通常入りません。豚肉料理です。", "리치는 모양을 뜻하며 과일이 보통 들어가지는 않습니다. 돼지고기 음식입니다."),
  },
  {
    id: "fj-shacha-noodles", provinceId: "fujian", city: city.xiamen,
    name: t4("Xiamen Satay-Peanut Seafood Noodle Soup", "厦门闽南沙茶面", "厦門の沙茶麺", "샤먼 땅콩 해산물 사차면"), zh: "厦门闽南沙茶面", pinyin: "Xiàmén Mǐnnán shāchámiàn", course: "noodles-rice", porkFree: false, spice: 1, portion: portion.bowl,
    note: t4("Roasted peanut, dried shrimp and spices thicken satay broth around squid, fresh shrimp and fried tofu puffs.", "花生、虾米与香料熬沙茶汤，配鱿鱼、鲜虾和炸豆泡。", "焙煎ピーナッツ、干しエビ、香辛料の沙茶スープにイカ、エビ、揚げ豆腐を入れます。", "볶은 땅콩, 말린 새우, 향신료로 만든 사차 국물에 오징어, 새우, 튀긴 두부를 넣습니다."),
    pitfall: t4("Strong peanut and crustacean allergens; standard broth may include pork bone.", "花生和甲壳类过敏者勿点；常见汤底可能含猪骨。", "ピーナッツと甲殻類の強いアレルゲン。出汁に豚骨を使うことも。", "땅콩과 갑각류 알레르기 주의. 기본 육수에 돼지뼈가 들어갈 수 있습니다."),
  },
  {
    id: "fj-hailijian", provinceId: "fujian", city: city.minnan,
    name: t4("Minnan Baby Oyster Omelette", "闽南传统海蛎煎", "閩南の牡蠣オムレツ", "민난 굴 오믈렛"), zh: "闽南传统海蛎煎", pinyin: "Mǐnnán chuántǒng hǎilìjiān", course: "snacks-dimsum", porkFree: true, portion: portion.share,
    note: t4("Small oysters bind with sweet-potato starch, eggs and garlic chives into a crisp-chewy omelette, served with Xiamen sweet chili sauce.", "小海蛎配地瓜粉、鸡蛋和蒜苗煎成外脆内糯的饼，蘸厦门甜辣酱。", "小牡蠣をサツマイモ澱粉、卵、ニラと焼き、外は香ばしく中はもちもち。甘辛ダレを添えます。", "작은 굴을 고구마 전분, 달걀, 부추와 구워 겉은 바삭하고 속은 쫀득하며 달콤한 칠리 소스를 곁들입니다."),
    pitfall: t4("Contains oysters and eggs; confirm cooking oil if strict vegetarian or religious dietary rules apply.", "含牡蛎和鸡蛋；严格忌口者核实煎油。", "牡蠣と卵入り。食事制限が厳しい方は油も確認。", "굴과 달걀이 들어갑니다. 엄격한 식단 제한이 있다면 기름도 확인하세요."),
  },
  {
    id: "fj-jiangmuya", provinceId: "fujian", city: city.minnan,
    name: t4("Minnan Sesame-Oil & Old-Ginger Braised Duck", "闽南砂锅姜母鸭", "閩南の姜母鴨", "민난 생강 참기름 오리 조림"), zh: "闽南砂锅姜母鸭", pinyin: "Mǐnnán shāguō jiāngmǔyā", course: "signature-main", porkFree: true, portion: portion.pot,
    note: t4("Muscovy duck caramelizes slowly in a clay pot with many toasted aged-ginger slices, black sesame oil and rice wine.", "番鸭与大量老姜片、黑麻油和米酒在砂锅中慢焖焦香。", "バリケンを大量の古生姜、黒ごま油、米酒と土鍋でじっくり煮込みます。", "머스코비 오리를 묵은 생강, 검은 참기름, 쌀술과 뚝배기에 오래 조립니다."),
    pitfall: t4("Contains sesame and rice wine; duck may be bone-in and the clay pot stays hot.", "含芝麻与米酒，鸭肉可能带骨，砂锅持续烫手。", "ごまと米酒入り。骨付き鴨のことがあり、土鍋は熱いままです。", "참깨와 쌀술이 들어갑니다. 오리에 뼈가 있을 수 있고 뚝배기가 계속 뜨겁습니다."),
  },
  {
    id: "jx-waguan-banfen", provinceId: "jiangxi", city: city.nanchang,
    name: t4("Nanchang Clay-Urn Soup & Cold-Tossed Rice Noodles", "南昌瓦罐煨汤配南昌拌粉", "南昌の瓦罐湯と混ぜ米粉", "난창 항아리 탕과 비빔 쌀국수"), zh: "南昌瓦罐煨汤配南昌拌粉", pinyin: "Nánchāng wǎguàn wēitāng pèi bànfěn", course: "hotpot-soup-grill", porkFree: false, spice: 1, portion: t4("One small soup crock plus one noodle bowl per person", "每人一小罐汤配一碗拌粉", "一人に小壺スープと米粉一杯", "1인당 작은 탕 항아리와 쌀국수 한 그릇"),
    note: t4("Small crocks simmer for hours inside a tall charcoal urn; pork-patty or lotus-rib soup pairs with garlicky chili-tossed rice vermicelli.", "小瓦罐在高炭炉内煨数小时，肉饼汤或莲藕排骨汤配蒜辣拌粉。", "小壺を背の高い炭炉で長時間煮た肉団子や蓮根スペアリブのスープに、にんにく唐辛子の米粉を合わせます。", "작은 항아리를 높은 숯 화로에 오래 끓인 고기완자나 연근 갈비탕을 마늘 고추 비빔 쌀국수와 곁들입니다."),
    pitfall: t4("Common soups contain pork; noodles can be spicier than they look.", "常见汤品含猪肉，拌粉看似清淡却可能很辣。", "よくあるスープは豚肉入り。米粉は見た目より辛いことも。", "흔한 탕에는 돼지고기가 들어가며 쌀국수는 보기보다 매울 수 있습니다."),
  },
  {
    id: "jx-sanbeiji", provinceId: "jiangxi", city: city.ningdu,
    name: t4("Ningdu Traditional Three-Cup Chicken", "江西宁都三杯鸡", "寧都の三杯鶏", "닝두 전통 삼배계"), zh: "江西宁都三杯鸡", pinyin: "Jiāngxī Níngdū sānbēijī", course: "signature-main", porkFree: false, spice: 1, portion: portion.share,
    note: t4("Jiangxi's original three-cup chicken braises free-range bird without water, using rice wine, soy sauce and fragrant camellia or pork oil.", "宁都传统三杯鸡不用水，以米酒、酱油和茶油或猪油焖土鸡。", "江西発祥の三杯鶏は水を使わず、地鶏を米酒、醤油、椿油またはラードで煮込みます。", "장시에서 유래한 삼배계는 물 없이 토종닭을 쌀술, 간장, 동백기름 또는 돼지기름에 조립니다."),
    pitfall: t4("Traditional versions may use pork oil and contain alcohol; confirm oil if avoiding pork.", "传统做法可能用猪油并含米酒；忌猪肉者确认用油。", "伝統形はラードと米酒を使用する場合があります。豚肉を避ける方は油を確認。", "전통 방식에 돼지기름과 쌀술이 쓰일 수 있습니다. 돼지고기를 피한다면 기름을 확인하세요."),
  },
  {
    id: "jx-lajiao-chaorou", provinceId: "jiangxi", city: city.yugan,
    name: t4("Yugan Pepper Wok-Seared Farm Pork", "江西余干辣椒炒土猪肉", "余干唐辛子と豚肉炒め", "위간 고추 돼지고기 볶음"), zh: "江西余干辣椒炒土猪肉", pinyin: "Jiāngxī Yúgàn làjiāo chǎo tǔzhūròu", course: "signature-main", porkFree: false, spice: 3, portion: portion.share, safe: false,
    note: t4("Sweet-hot Yugan peppers blister with sliced pork belly in a roaring wok; Gan cuisine gives direct chili heat without Sichuan pepper numbness.", "余干椒与土猪五花肉猛火爆炒，赣菜鲜辣直冲，不靠花椒麻感。", "余干唐辛子と豚バラを強火で炒めます。江西の辛さは四川花椒のしびれなしで直接的。", "위간 고추와 삼겹살을 센 불에 볶습니다. 장시의 매운맛은 쓰촨 화자오의 얼얼함 없이 직접적입니다."),
    pitfall: t4("Very spicy even for some chili lovers; ask for fewer peppers, though the dish remains hot.", "很辣，嗜辣者也须量力；可请少放椒，但仍会辣。", "辛い物好きにもかなり刺激的。唐辛子を減らしても辛さは残ります。", "매운 음식을 좋아해도 상당히 맵습니다. 고추를 줄여도 맵습니다."),
  },
  {
    id: "jx-jinggang-bamboo", provinceId: "jiangxi", city: city.jinggangshan,
    name: t4("Jinggangshan Smoked Bamboo Shoots with Cured Bacon", "井冈山烟笋烧腊肉", "井岡山の燻製筍と塩漬け豚", "징강산 훈제 죽순과 절인 돼지고기"), zh: "井冈山烟笋烧腊肉", pinyin: "Jǐnggāngshān yānsǔn shāo làròu", course: "signature-main", porkFree: false, spice: 2, portion: portion.share,
    note: t4("Charcoal-smoked mountain bamboo shoots are rehydrated and braised with savory cured pork and local chili.", "炭熏山笋泡发后同咸香腊肉、辣椒烧制。", "炭火で燻した山筍を戻し、塩漬け豚と地元唐辛子で煮込みます。", "숯불에 훈제한 산죽순을 불려 절인 돼지고기와 고추에 조립니다."),
    pitfall: t4("Contains cured pork and noticeable chili heat; cured meat can be salty.", "含腊肉且有明显辣味，腌肉也偏咸。", "塩漬け豚入りで辛さがあります。燻製肉の塩気にも注意。", "절인 돼지고기가 들어가고 매운맛이 뚜렷하며 고기가 짤 수 있습니다."),
  },
];
const shopTip = (cityName: L): L => t4(
  `Look for a busy local specialty restaurant in ${cityName.en}; order a freshly prepared portion.`,
  `在${cityName.zh}找本地人常去的特色店，点现做的一份。`,
  `${cityName.ja}で地元客の多い専門店を選び、作りたてを注文。`,
  `${cityName.ko}에서 현지인이 많이 찾는 전문점에서 갓 만든 음식을 주문하세요.`
);
export const EAST_CHINA_DISHES: MustEatDish[] = seeds.map((dish) => ({
  id: dish.id,
  provinceId: dish.provinceId,
  originCity: dish.city,
  name: dish.name,
  zh: dish.zh,
  pinyin: dish.pinyin,
  course: dish.course,
  portionSpec: dish.portion,
  spice: dish.spice ?? 0,
  firstTimerSafe: dish.safe ?? true,
  vegetarianFriendly: dish.vegetarian ?? false,
  porkFree: dish.porkFree,
  authenticNote: dish.note,
  whereToOrderTip: shopTip(dish.city),
  pitfallTip: dish.pitfall,
  defaultOrderZh: `您好，请来一份${dish.zh}，谢谢。`,
}));
