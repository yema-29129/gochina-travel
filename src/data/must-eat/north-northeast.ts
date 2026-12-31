import { t4, type L } from "@/lib/i18n";
import type { MustEatCourse, MustEatDish, ProvinceId } from "./types";

type DishSeed = {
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
  halal?: boolean;
  porkFree: boolean;
  note: L;
  tip: L;
  pitfall: L;
  safe?: boolean;
};
const place = {
  beijing: t4("Beijing", "北京", "北京", "베이징"),
  tianjin: t4("Tianjin", "天津", "天津", "톈진"),
  taiyuan: t4("Taiyuan", "太原", "太原", "타이위안"),
  datong: t4("Datong", "大同", "大同", "다퉁"),
  pingyao: t4("Pingyao", "平遥", "平遥", "핑야오"),
  jinan: t4("Jinan", "济南", "済南", "지난"),
  jiaodong: t4("Jiaodong · Qingdao", "胶东·青岛", "膠東・青島", "자오둥·칭다오"),
  harbin: t4("Harbin", "哈尔滨", "ハルビン", "하얼빈"),
  dongbei: t4("Heilongjiang · Dongbei", "黑龙江·东北", "黒竜江・東北", "헤이룽장·둥베이"),
};
const portion = {
  share: t4("One shared plate, usually for 2–3", "一盘通常供 2–3 人分享", "一皿を通常2〜3人でシェア", "한 접시를 보통 2~3명이 나눠 먹어요"),
  bowl: t4("One bowl per person", "每人一碗", "一人一杯", "1인 1그릇"),
  snack: t4("One order; ask how many pieces", "一份；先问有几只", "一人前。個数を確認", "한 접시; 개수를 확인하세요"),
  pot: t4("One pot to share; ask its serving size", "一锅供分享；先问适合几人", "鍋をシェア。人数分を確認", "한 냄비를 나눠 먹으며 인분을 확인하세요"),
};
const seeds: DishSeed[] = [
  {
    id: "bj-peking-duck", provinceId: "beijing", city: place.beijing,
    name: t4("Fruitwood-Roasted Peking Duck", "北京果木烤鸭", "果樹薪の北京ダック", "과일나무 장작 베이징 오리구이"), zh: "北京果木烤鸭", pinyin: "Běijīng guǒmù kǎoyā", course: "signature-main", porkFree: true,
    portion: t4("Half or whole duck; great for 2–4 to share", "常按半只或整只点，适合 2–4 人分享", "半羽か一羽。2〜4人でシェア", "반 마리 또는 한 마리; 2~4인 공유"),
    note: t4("Jujube-wood roast gives crisp skin for sugar dipping; wrap tender meat with scallion, cucumber and sweet bean sauce in lotus pancakes.", "枣木烤出脆皮蘸白糖，鸭肉配葱丝、黄瓜、甜面酱卷荷叶饼。", "ナツメの薪で焼いた皮は砂糖につけ、肉は葱、きゅうり、甜麺醤と薄餅で包みます。", "대추나무 장작에 구운 바삭한 껍질은 설탕에 찍고, 살코기는 파·오이·장과 밀전병에 싸 먹습니다."),
    tip: t4("Choose a roast-duck shop that carves the bird at your table.", "找桌边片鸭的烤鸭店。", "卓上で鴨を切り分ける専門店へ。", "테이블에서 오리를 썰어 주는 전문점으로 가세요."),
    pitfall: t4("Confirm pancake and sauce are included; duck alone does not mean halal-certified preparation.", "先问荷叶饼和酱是否包含；鸭肉无猪肉不代表清真认证。", "薄餅とタレが付くか確認。鴨料理でもハラール認証とは限りません。", "전병과 소스가 포함되는지 확인하세요. 오리고기라도 할랄 인증과는 별개입니다."),
  },
  {
    id: "bj-shuan-yangrou", provinceId: "beijing", city: place.beijing,
    name: t4("Old Beijing Charcoal Copper-Pot Lamb Hotpot", "老北京清真铜锅涮羊肉", "北京の清真炭火銅鍋羊しゃぶ", "베이징 할랄 숯불 구리 냄비 양고기 훠궈"), zh: "老北京清真铜锅涮羊肉", pinyin: "Lǎo Běijīng qīngzhēn tóngguō shuàn yángròu", course: "hotpot-soup-grill", porkFree: true, halal: true, portion: portion.pot,
    note: t4("Hand-sliced lamb cooks in a chimney copper pot of clear water; dip it in sesame-peanut paste, chive flower sauce and sweet pickled garlic.", "清水铜锅涮手切羊肉，蘸麻酱、韭菜花，配糖蒜。", "煙突付き銅鍋の清湯で羊肉をさっと茹で、ごま・ピーナッツだれとニラの花、甘酢にんにくを添えます。", "굴뚝 구리 냄비의 맑은 물에 손으로 썬 양고기를 데쳐 참깨·땅콩장, 부추꽃장, 절인 마늘과 먹습니다."),
    tip: t4("Look for a certified halal copper-pot lamb shop.", "找有清真标识的铜锅涮肉店。", "清真認証の銅鍋羊肉店へ。", "할랄 인증 구리 냄비 양고기집을 찾으세요."),
    pitfall: t4("Standard dipping paste contains peanuts and sesame; ask before ordering if allergic.", "常见麻酱蘸料含花生和芝麻，过敏者先问。", "つけだれにはピーナッツとごまが一般的。アレルギーは事前確認を。", "기본 소스에 땅콩과 참깨가 흔히 들어갑니다. 알레르기가 있으면 먼저 확인하세요."),
  },
  {
    id: "bj-zhajiangmian", provinceId: "beijing", city: place.beijing,
    name: t4("Old Beijing Fried Fermented Bean Sauce Noodles", "老北京小碗干炸酱面", "北京の炸醤麺", "베이징 작장면"), zh: "老北京小碗干炸酱面", pinyin: "Lǎo Běijīng xiǎowǎn gān zhájiàngmiàn", course: "noodles-rice", porkFree: false, portion: portion.bowl,
    note: t4("Chewy wheat noodles carry diced pork belly simmered in yellow soybean paste and eight finely cut seasonal vegetables.", "劲道面条拌黄酱慢熬五花肉丁，配八样时令菜码。", "コシのある麺に黄豆味噌で煮た豚バラと細切りの旬野菜八種を混ぜます。", "쫄깃한 밀면에 황두장으로 끓인 삼겹살과 여덟 가지 채소를 비벼 먹습니다."),
    tip: t4("Order at an old Beijing noodle shop; mix the small sauce bowl yourself.", "找老北京面馆，小碗炸酱自己拌入。", "北京の麺専門店で小鉢のタレを自分で混ぜます。", "베이징 국숫집에서 작은 소스 그릇을 직접 비벼 드세요."),
    pitfall: t4("The sauce uses pork belly and can be quite salty.", "炸酱含五花肉，口味偏咸。", "タレには豚バラが入り、塩気が強めです。", "소스에 삼겹살이 들어가고 짠맛이 강할 수 있습니다."),
  },
  {
    id: "bj-jingjiang-rousi", provinceId: "beijing", city: place.beijing,
    name: t4("Shredded Pork in Sweet Bean Sauce with Tofu Skin", "京酱肉丝（配豆腐皮）", "京醤肉絲と豆腐皮", "경장육사와 두부피"), zh: "京酱肉丝（配豆腐皮）", pinyin: "Jīngjiàng ròusī pèi dòufupí", course: "signature-main", porkFree: false, portion: portion.share,
    note: t4("Tender pork strips glazed in sweet bean sauce are wrapped with leek whites in thin pressed tofu sheets.", "嫩猪里脊裹甜面酱，与葱白一起卷入薄豆腐皮。", "柔らかな豚細切りを甜麺醤で絡め、葱の白い部分と豆腐皮で包みます。", "부드러운 돼지고기채를 달콤한 된장에 볶아 대파 흰 부분과 두부피에 싸 먹습니다."),
    tip: t4("Order as a shared main at a Beijing home-style restaurant.", "在京味家常菜馆点作合吃主菜。", "北京の家庭料理店でシェアする主菜に。", "베이징 가정식 식당에서 나눠 먹는 메인으로 주문하세요."),
    pitfall: t4("Contains pork; ask for extra tofu sheets if sharing widely.", "含猪肉；多人分享可加点豆腐皮。", "豚肉入り。大人数なら豆腐皮の追加を。", "돼지고기가 들어갑니다. 여러 명이면 두부피를 추가하세요."),
  },
  {
    id: "bj-mending-roubing", provinceId: "beijing", city: place.beijing,
    name: t4("Halal Juicy Beef Door-Stud Meat Pie", "老北京清真门钉肉饼", "北京清真の門釘牛肉餅", "베이징 할랄 문징 소고기 파이"), zh: "老北京清真门钉肉饼", pinyin: "Lǎo Běijīng qīngzhēn méndīng ròubǐng", course: "snacks-dimsum", porkFree: true, halal: true, portion: portion.snack,
    note: t4("A thick pan-seared cylinder like a palace gate stud holds beef, scallions and broth.", "厚厚的圆柱形肉饼仿宫门门钉，内馅牛肉、葱和肉汁。", "宮門の鋲に似た厚い円柱形の焼き餅に牛肉、葱、肉汁が詰まります。", "궁문 장식 못 모양의 두툼한 구운 파이 속에 소고기, 파, 육즙이 가득합니다."),
    tip: t4("Find it at a certified halal old Beijing snack counter.", "到有清真标识的老北京小吃店找。", "清真認証の北京軽食店で探しましょう。", "할랄 인증 베이징 간식 가게에서 찾으세요."),
    pitfall: t4("The trapped beef juice can spurt and burn; take a small first bite.", "内馅牛肉汁很烫，先咬小口，避免烫伤。", "熱い肉汁が飛ぶので最初は小さくかじってください。", "뜨거운 육즙이 튈 수 있으니 처음에는 작게 베어 무세요."),
  },
  {
    id: "bj-imperial-pastry", provinceId: "beijing", city: place.beijing,
    name: t4("Imperial Pea-Flour Cake & Glutinous Red-Bean Roll", "宫廷豌豆黄与驴打滚", "宮廷のえんどう豆菓子とあんこ餅", "궁중 완두 케이크와 팥 찹쌀말이"), zh: "宫廷豌豆黄与驴打滚", pinyin: "Gōngtíng wāndòuhuáng yǔ lǘdǎgǔn", course: "snacks-dimsum", porkFree: true, vegetarian: true, portion: t4("A small mixed plate for sharing", "一小拼盘供分享", "小皿の盛り合わせをシェア", "작은 모둠 접시를 나눠 먹어요"),
    note: t4("Chilled yellow split-pea squares once favored by Cixi pair with soybean-dusted sticky-rice red-bean rolls; no donkey is involved.", "慈禧喜爱的冰凉豌豆黄配黄豆粉裹的糯米豆沙驴打滚，并无驴肉。", "西太后ゆかりの冷たいえんどう豆菓子と、きな粉をまぶしたあんこ餅。ロバ肉は入りません。", "서태후가 즐겼다는 차가운 완두 과자와 콩가루를 묻힌 찹쌀 팥말이입니다. 당나귀는 안 들어갑니다."),
    tip: t4("Look for fresh batches at a traditional Beijing pastry shop.", "在老北京糕点铺选当天现做的。", "北京の伝統菓子店で当日作りを。", "베이징 전통 과자점에서 당일 만든 것을 고르세요."),
    pitfall: t4("Contains soy and sticky rice; check added dairy if strictly vegan.", "含黄豆和糯米；严格纯素者可问有无奶制品。", "大豆ともち米入り。厳格なヴィーガンは乳製品も確認。", "콩과 찹쌀이 들어갑니다. 비건이라면 유제품도 확인하세요."),
  },
  {
    id: "tj-bazhen-doufu", provinceId: "tianjin", city: place.tianjin,
    name: t4("Tianjin Eight-Treasure Seafood & Crispy Tofu Braise", "天津八珍豆腐", "天津の八珍豆腐", "톈진 팔진 두부 해산물 조림"), zh: "天津八珍豆腐", pinyin: "Tiānjīn bāzhēn dòufu", course: "signature-main", porkFree: false, portion: portion.share,
    note: t4("Golden-seared soft tofu meets shrimp, sea cucumber, squid, scallops and mushrooms in glossy gravy.", "金黄煎豆腐与虾、海参、鱿鱼、扇贝、菌菇同烩，芡汁浓亮。", "焼いた柔らかい豆腐にエビ、ナマコ、イカ、ホタテ、きのこを艶やかな餡で絡めます。", "노릇하게 지진 두부에 새우, 해삼, 오징어, 가리비, 버섯을 윤기 나는 소스로 조립니다."),
    tip: t4("Order as a family-style centerpiece in a Tianjin restaurant.", "在津菜馆点作家庭合吃主菜。", "天津料理店で取り分ける主菜として。", "톈진 요리 식당에서 가족과 나눠 먹는 메인으로 주문하세요."),
    pitfall: t4("Contains shellfish; traditional gravy may include pork stock or lard.", "含贝类海鲜，传统芡汁可能用猪骨汤或猪油。", "貝類入り。伝統的な餡に豚の出汁やラードを使うことがあります。", "조개류가 들어가고 전통 소스에 돼지 육수나 기름이 쓰일 수 있습니다."),
  },
  {
    id: "tj-jianbing-guozi", provinceId: "tianjin", city: place.tianjin,
    name: t4("Mung-Bean Jianbing Crepe with Crispy Fritter", "天津纯绿豆面煎饼果子（夹果篦儿）", "天津の緑豆煎餅果子", "톈진 녹두 젠빙궈쯔"), zh: "天津纯绿豆面煎饼果子（夹果篦儿）", pinyin: "Tiānjīn chún lǜdòumiàn jiānbǐng guǒzi", course: "snacks-dimsum", porkFree: true, vegetarian: true, portion: t4("One filled crepe per person", "每人一个", "一人一枚", "1인 1개"),
    note: t4("Stone-milled mung-bean batter holds eggs, fermented bean sauce and a twice-fried crispy dough sheet.", "石磨绿豆面摊饼，加鸡蛋、面酱和复炸酥脆果篦儿。", "石臼挽き緑豆の生地に卵、発酵味噌、二度揚げした薄い揚げ生地を包みます。", "맷돌 녹두 반죽에 달걀, 발효장, 두 번 튀긴 바삭한 과자를 넣습니다."),
    tip: t4("Buy from a busy morning jianbing stall and ask for the crispy sheet.", "早晨找排队的煎饼摊，指定夹果篦儿。", "朝の行列のある屋台で揚げ薄皮入りを頼みます。", "아침에 줄 선 노점에서 바삭한 과자 속재료를 요청하세요."),
    pitfall: t4("Locals generally reject sausage or lettuce additions; check sauce for animal additives if strict vegetarian.", "天津人通常不加香肠和生菜；严格素食者需核实酱料配方。", "ソーセージやレタスを足すのは地元流ではありません。厳格な菜食ならタレも確認。", "소시지나 상추 추가는 현지식이 아닙니다. 엄격한 채식이라면 소스도 확인하세요."),
  },
  {
    id: "tj-gabacai", provinceId: "tianjin", city: place.tianjin,
    name: t4("Tianjin Mung-Bean Pancake Strips in Gravy", "天津锅巴菜（嘎巴菜）", "天津の鍋巴菜", "톈진 가바차이 녹두 전병 국물"), zh: "天津锅巴菜（嘎巴菜）", pinyin: "Tiānjīn guōbācài", course: "snacks-dimsum", porkFree: true, vegetarian: true, portion: portion.bowl,
    note: t4("Sliced mung-bean crepes soak up star-anise and coriander-spiced starch gravy with sesame paste and cilantro.", "绿豆煎饼切条，浇八角香菜素卤与麻酱。", "緑豆クレープの細切りに八角と香菜香るとろみ餡、ごまダレをかけます。", "녹두 전병채에 팔각과 고수 향이 나는 걸쭉한 채식 국물과 참깨장을 얹습니다."),
    tip: t4("Seek a breakfast-only Tianjin neighborhood shop.", "到天津早点铺趁早吃。", "天津の朝食専門店で早めに。", "톈진 동네 아침 식사 가게에서 이른 시간에 드세요."),
    pitfall: t4("Sesame and cilantro are standard; request omission if needed.", "通常有芝麻酱和香菜，忌口请提前说。", "ごまダレと香菜が定番。苦手なら先に伝えましょう。", "참깨장과 고수가 기본이므로 필요하면 빼 달라고 하세요."),
  },
  {
    id: "tj-laobaosan", provinceId: "tianjin", city: place.tianjin,
    name: t4("Tianjin Halal Garlic-Blasted Triple Stir-Fry", "津味清真老爆三（牛里脊/牛肝/牛腰）", "天津清真の老爆三", "톈진 할랄 마늘 소고기 삼종 볶음"), zh: "津味清真老爆三（牛里脊/牛肝/牛腰）", pinyin: "Jīnwèi qīngzhēn lǎobàosān", course: "signature-main", porkFree: true, halal: true, portion: portion.share,
    note: t4("Beef tenderloin, liver and kidney meet crushed garlic in a roaring wok for seconds; the halal version is a Tianjin favorite.", "牛里脊、牛肝、牛腰与拍蒜猛火速爆，是津门清真名菜。", "牛ヒレ、レバー、腎臓を潰したにんにくと強火で一気に炒める天津の清真名物。", "소안심, 간, 콩팥을 으깬 마늘과 센 불에 순식간에 볶는 톈진 할랄 명물입니다."),
    tip: t4("Specify the beef version at a certified halal Tianjin restaurant.", "到清真津菜馆明确点牛肉版。", "清真認証の天津料理店で牛肉版を指定。", "할랄 인증 톈진 식당에서 소고기 버전을 지정하세요."),
    pitfall: t4("Non-halal versions use pork; liver and kidney have strong textures. Ask for all tenderloin (全肉片) if preferred.", "普通版也有猪肉；牛肝牛腰口感特殊，怕内脏可点全肉片。", "一般店には豚肉版も。内臓が苦手なら全肉片（ヒレのみ）を。", "일반형에는 돼지고기도 있습니다. 내장이 부담스러우면 안심만 넣는 全肉片을 요청하세요."),
  },
  {
    id: "sx-guoyourou", provinceId: "shanxi", city: place.taiyuan,
    name: t4("Shanxi Vinegar-Glazed Velvety Pork", "山西传统过油肉", "山西の過油肉", "산시 식초 돼지고기 볶음"), zh: "山西传统过油肉", pinyin: "Shānxī chuántǒng guòyóuròu", course: "signature-main", porkFree: false, portion: portion.share,
    note: t4("Jin cuisine's crown jewel: egg-starch-velveted pork loin, wood-ear mushrooms and bamboo shoots finished with aged black vinegar at the wok rim.", "晋菜头牌：蛋淀粉浆过的里脊配木耳笋片快炒，锅边烹老陈醋。", "山西料理の看板。卵と片栗粉をまとった豚ヒレをきくらげ、筍と炒め、鍋肌に熟成黒酢を回します。", "진 요리의 대표. 달걀 전분을 입힌 돼지 안심을 목이버섯·죽순과 볶고 냄비 가장자리에 숙성 흑식초를 두릅니다."),
    tip: t4("Order at a traditional Jin cuisine restaurant in Taiyuan.", "在太原传统晋菜馆点。", "太原の伝統的な山西料理店で。", "타이위안 전통 산시 요리 식당에서 주문하세요."),
    pitfall: t4("Contains pork; its vinegar aroma is intentional, not spoilage.", "含猪肉，醋香是特色，并非变质。", "豚肉入り。酢の香りは特徴で、傷みではありません。", "돼지고기가 들어갑니다. 식초 향은 특징이지 상한 것이 아닙니다."),
  },
  {
    id: "sx-daoxiaomian", provinceId: "shanxi", city: place.datong,
    name: t4("Datong Knife-Shaved Noodles", "大同传统刀削面", "大同の刀削麺", "다퉁 도삭면"), zh: "大同传统刀削面", pinyin: "Dàtóng chuántǒng dāoxiāomiàn", course: "noodles-rice", porkFree: false, portion: portion.bowl,
    note: t4("Cooks shave willow-leaf ribbons directly into boiling water; chewy centers and silky edges carry pork ragù, braised egg and spiced tofu.", "师傅将面团削成柳叶片入沸水，厚芯滑边配猪肉臊子、卤蛋和豆腐。", "職人が麺塊を柳葉形に削り湯へ。弾む中心と滑らかな縁に豚そぼろ、煮卵、豆腐をのせます。", "요리사가 반죽을 버들잎 모양으로 끓는 물에 깎아 넣고 돼지고기 소스, 조림 달걀, 두부를 얹습니다."),
    tip: t4("Watch noodles shaved fresh at a Datong noodle counter.", "找现场削面的店，现煮现吃。", "大同で目の前で削る麺店へ。", "다퉁에서 눈앞에서 면을 깎는 국숫집을 찾으세요."),
    pitfall: t4("Standard topping is pork; ask about broth and egg if restricted.", "常见浇头含猪肉，忌口者问清汤底和卤蛋。", "定番の具は豚肉。制限があれば出汁と卵も確認。", "기본 고명에 돼지고기가 들어갑니다. 식단 제한이 있으면 육수와 달걀도 확인하세요."),
  },
  {
    id: "sx-pingyao-beef", provinceId: "shanxi", city: place.pingyao,
    name: t4("Pingyao Heritage Braised Spiced Beef", "平遥冠云酱牛肉", "平遥の伝統醤牛肉", "핑야오 전통 장조림 소고기"), zh: "平遥冠云酱牛肉", pinyin: "Píngyáo Guànyún jiàng niúròu", course: "signature-main", porkFree: true, portion: t4("A sliced cold plate to share", "一盘冷切片供分享", "冷製の薄切り一皿をシェア", "차가운 얇은 고기 한 접시를 나눠 먹어요"),
    note: t4("Heritage-style gently simmered beef shank is rosy, tender and deeply savory without heavy spice.", "传统慢卤牛腱切片，肉色红润柔嫩，香而不重。", "伝統製法でじっくり煮た牛すね肉は柔らかく、香辛料は控えめです。", "전통 방식으로 천천히 조린 소 사태는 붉고 부드러우며 향신료가 과하지 않습니다."),
    tip: t4("Buy sliced to order in Pingyao or at a Jin cuisine restaurant.", "在平遥熟食铺现切，或在晋菜馆点冷盘。", "平遥の惣菜店でその場で切ってもらうか、山西料理店で。", "핑야오 반찬 가게에서 즉석으로 썰거나 산시 식당에서 냉채로 주문하세요."),
    pitfall: t4("Pork-free recipe does not imply halal-certified processing.", "牛肉配方无猪肉，但不代表加工过程有清真认证。", "豚肉不使用でもハラール認証加工とは限りません。", "돼지고기 없는 조리법이지만 할랄 인증 가공은 별개입니다."),
  },
  {
    id: "sx-kaolaolao", provinceId: "shanxi", city: place.taiyuan,
    name: t4("Steamed Oat-Flour Honeycomb Rolls", "山西莜面栲栳栳", "山西の燕麦蒸し筒", "산시 귀리 찜통면"), zh: "山西莜面栲栳栳", pinyin: "Shānxī yóumiàn kǎolǎolao", course: "noodles-rice", porkFree: true, vegetarian: true, portion: portion.share,
    note: t4("Hand-rolled naked-oat tubes stand in a honeycomb cluster and are dipped in tomato-egg sauce or mushroom gravy.", "手搓莜面筒排成蜂窝蒸熟，蘸番茄鸡蛋汁或菌菇汁。", "手巻きのオーツ麦の筒を蜂の巣状に並べて蒸し、トマト卵かきのこダレにつけます。", "손으로 만 귀리 반죽 통을 벌집처럼 세워 찐 뒤 토마토 달걀 소스나 버섯 소스에 찍습니다."),
    tip: t4("Find a Jin cuisine shop that steams the oat rolls fresh.", "找现蒸莜面的晋菜馆。", "蒸したての山西料理店へ。", "갓 찐 귀리면을 내는 산시 식당을 찾으세요."),
    pitfall: t4("Choose tomato-egg or mushroom dip; mutton gravy is not vegetarian and mushroom sauce may use meat stock.", "选番茄鸡蛋汁；羊肉卤不素，菌菇汁也要问有无肉汤。", "羊肉ダレは菜食不可。きのこダレも肉の出汁を確認。", "양고기 소스는 채식이 아닙니다. 버섯 소스도 육수 사용 여부를 확인하세요."),
  },
  {
    id: "sx-tangcu-wanzi", provinceId: "shanxi", city: place.taiyuan,
    name: t4("Taiyuan Aged-Vinegar Sweet & Sour Meatballs", "太原老陈醋糖醋丸子", "太原の熟成黒酢肉団子", "타이위안 숙성 식초 미트볼"), zh: "太原老陈醋糖醋丸子", pinyin: "Tàiyuán lǎochéncù tángcù wánzi", course: "signature-main", porkFree: false, portion: portion.share,
    note: t4("Crisp-fried meatballs wear smoky-tangy aged Shanxi vinegar glaze instead of a cloyingly sweet sauce.", "炸脆肉丸裹多年老陈醋酸甜汁，醋香醇厚不过甜。", "揚げた肉団子に熟成山西黒酢の香ばしく酸味のあるタレを絡めます。", "바삭한 미트볼에 오래 숙성한 산시 식초의 새콤한 소스를 입혀 과하게 달지 않습니다."),
    tip: t4("Order at a Taiyuan home-style Jin restaurant.", "在太原晋菜家常馆点。", "太原の家庭的な山西料理店で。", "타이위안 가정식 산시 식당에서 주문하세요."),
    pitfall: t4("Usually pork meatballs; confirm meat if avoiding pork.", "通常是猪肉丸子，忌猪肉者先问。", "通常は豚肉団子です。豚肉を避ける方は確認を。", "대개 돼지고기 미트볼입니다. 돼지고기를 피한다면 확인하세요."),
  },
  {
    id: "sd-congshao-haishen", provinceId: "shandong", city: place.jinan,
    name: t4("Braised Sea Cucumber with Shandong Scallions", "鲁菜葱烧海参", "山東葱焼きナマコ", "산둥 파 해삼 조림"), zh: "鲁菜葱烧海参", pinyin: "Lǔcài cōngshāo hǎishēn", course: "signature-main", porkFree: false, portion: portion.share,
    note: t4("Lu cuisine banquet icon: tender Bohai sea cucumber braised with golden-fried giant Zhangqiu scallions.", "鲁菜宴席名作，渤海海参配炸香章丘大葱慢烧。", "魯菜の宴席名物。渤海産ナマコを香ばしく揚げた章丘の太葱と煮込みます。", "루 요리 연회 명물로 보하이 해삼을 노릇하게 볶은 장추 대파와 조립니다."),
    tip: t4("Order at a Lu cuisine banquet restaurant; confirm portion before cooking.", "在鲁菜酒楼点，先问份量。", "魯菜の宴席店で量を確認して注文。", "루 요리 연회 식당에서 양을 확인하고 주문하세요."),
    pitfall: t4("Some traditional stocks contain pork or pork fat; sea cucumber has a slippery texture.", "传统汤汁可能含猪骨或猪油；海参口感滑弹。", "伝統的な出汁には豚骨やラードを使う場合があり、ナマコは独特の食感です。", "전통 육수에 돼지뼈나 기름이 들 수 있고 해삼은 미끄러운 식감입니다."),
  },
  {
    id: "sd-sweet-sour-carp", provinceId: "shandong", city: place.jinan,
    name: t4("Jinan Crispy Sweet & Sour Yellow River Carp", "济南糖醋黄河鲤鱼", "済南の黄河鯉甘酢揚げ", "지난 황허 잉어 탕수"), zh: "济南糖醋黄河鲤鱼", pinyin: "Jǐnán tángcù Huánghé lǐyú", course: "signature-main", porkFree: true, portion: t4("One whole fish to share; confirm size", "一整条供分享；先问鱼重", "一尾をシェア。重さを確認", "한 마리를 나눠 먹으며 무게를 확인하세요"),
    note: t4("A scored whole river carp is fried into a leaping crescent with crisp fins and amber sweet-vinegar glaze.", "整条黄河鲤鱼改刀炸成跃起弧形，浇琥珀色糖醋汁。", "切り込みを入れた黄河の鯉を跳ねる形に揚げ、琥珀色の甘酢をかけます。", "칼집 낸 황허 잉어를 뛰는 모양으로 튀겨 호박색 탕수 소스를 끼얹습니다."),
    tip: t4("Find a traditional Jinan Lu cuisine restaurant with whole-fish service.", "找做整鱼的济南传统鲁菜馆。", "一尾料理を出す済南の伝統魯菜店へ。", "통생선을 내는 지난 전통 루 요리 식당을 찾으세요."),
    pitfall: t4("River carp has many fine bones; confirm fish weight and live-menu price first.", "河鱼细刺多；先确认鱼重和菜单价格。", "川魚には細い骨が多く、重さとメニュー価格の事前確認を。", "민물고기는 잔가시가 많습니다. 무게와 메뉴 가격을 먼저 확인하세요."),
  },
  {
    id: "sd-bayu-dumplings", provinceId: "shandong", city: place.jiaodong,
    name: t4("Qingdao Giant Spanish Mackerel Dumplings", "胶东鲅鱼水饺", "膠東のサワラ水餃子", "자오둥 삼치 물만두"), zh: "胶东鲅鱼水饺", pinyin: "Jiāodōng bàyú shuǐjiǎo", course: "noodles-rice", porkFree: false, portion: t4("A plate of large dumplings; ask piece count", "一盘大饺子；先问个数", "大きな餃子一皿。個数を確認", "큰 만두 한 접시; 개수를 확인하세요"),
    note: t4("Palm-sized coastal dumplings pack whipped fresh mackerel and chives, often enriched with a little pork fat.", "手掌大的胶东水饺包鲜鲅鱼茸与韭菜，常打入少量猪肥膘增润。", "手のひら大の餃子にサワラのすり身とニラ。ジューシーにするため豚脂を加えることも。", "손바닥만 한 만두에 신선한 삼치살과 부추를 넣고 촉촉함을 위해 돼지 지방을 섞기도 합니다."),
    tip: t4("Choose a Jiaodong seafood dumpling shop that makes them fresh.", "找现包现煮的胶东海鲜水饺店。", "作りたてを出す膠東の海鮮餃子店へ。", "즉석에서 빚어 삶는 자오둥 해산물 만둣집을 찾으세요."),
    pitfall: t4("Traditional filling often contains pork fat; fish and wheat allergens apply.", "传统馅常加猪肥膘；含鱼和小麦。", "伝統的な具には豚脂が入りがち。魚と小麦にも注意。", "전통 속에는 돼지 지방이 흔히 들어갑니다. 생선과 밀 알레르기도 주의하세요."),
  },
  {
    id: "sd-youmen-prawns", provinceId: "shandong", city: place.jiaodong,
    name: t4("Shandong Wok-Braised Jumbo Bohai Prawns", "鲁式油焖大虾", "山東の大エビ油燜", "산둥 대하 기름 조림"), zh: "鲁式油焖大虾", pinyin: "Lǔshì yóumèn dàxiā", course: "signature-main", porkFree: true, portion: portion.share,
    note: t4("Shell-on prawns simmer in prawn-head oil, ginger, Shaoxing wine and light caramel soy until the shells crisp.", "带壳渤海大虾在虾头油、姜、黄酒和酱汁中焖至壳酥。", "殻付き大エビをエビ味噌の油、生姜、紹興酒、醤油で殻が香ばしくなるまで煮ます。", "껍질째인 대하를 새우 머리 기름, 생강, 사오싱 술, 간장에 졸여 껍질까지 바삭하게 만듭니다."),
    tip: t4("Order at a Lu seafood restaurant and ask for the prawn count.", "在鲁菜海鲜馆点，先问虾的只数。", "魯菜の海鮮店で尾数を確認。", "루 요리 해산물집에서 새우 마릿수를 확인하세요."),
    pitfall: t4("Shellfish allergy; heads and shells remain on the prawns.", "甲壳类过敏者慎点；虾头与虾壳保留。", "甲殻類アレルギーに注意。頭と殻付きです。", "갑각류 알레르기를 주의하세요. 머리와 껍질이 붙어 있습니다."),
  },
  {
    id: "sd-bazirou", provinceId: "shandong", city: place.jinan,
    name: t4("Jinan Clay-Pot Braised Pork Belly Slab", "济南老坛把子肉", "済南の把子肉", "지난 항아리 삼겹살 조림"), zh: "济南老坛把子肉", pinyin: "Jǐnán lǎotán bǎziròu", course: "signature-main", porkFree: false, portion: t4("One pork slab with rice per person", "每人一块肉配米饭", "一人一枚をご飯と", "1인당 고기 한 덩이와 밥"),
    note: t4("Thick straw-tied pork belly simmers in soy sauce without added sugar, served over rice with tofu skin and green chili.", "草绳扎五花肉厚片，纯酱油慢炖不加糖，配米饭、豆皮和青椒。", "藁で結んだ厚切り豚バラを砂糖なしの醤油で煮込み、ご飯、豆腐皮、青唐辛子と。", "짚으로 묶은 두꺼운 삼겹살을 설탕 없이 간장에 조려 밥, 두부피, 풋고추와 먹습니다."),
    tip: t4("Try a busy Jinan rice-and-braised-meat counter.", "在济南排队的把子肉配饭店吃。", "済南の行列がある把子肉飯店へ。", "지난에서 줄 서는 바쯔러우 밥집을 찾으세요."),
    pitfall: t4("Fatty pork; green chili on the side can be hot.", "五花肉肥润，旁边青椒可能辣。", "脂の多い豚肉です。添えた青唐辛子は辛い場合があります。", "기름진 삼겹살이며 곁들인 풋고추가 매울 수 있습니다."),
  },
  {
    id: "hlj-guobaorou", provinceId: "heilongjiang", city: place.harbin,
    name: t4("Harbin Crispy Sweet & Sour Pork", "哈尔滨老式糖醋锅包肉", "ハルビンの伝統鍋包肉", "하얼빈 전통 궈바오러우"), zh: "哈尔滨老式糖醋锅包肉", pinyin: "Hā'ěrbīn lǎoshì tángcù guōbāoròu", course: "signature-main", porkFree: false, portion: portion.share,
    note: t4("Created in Harbin around 1907 for foreign guests: thin pork loin is double-fried in potato starch and tossed with vinegar-sugar, ginger and scallion, never ketchup.", "约 1907 年为外宾创制，里脊薄片裹土豆淀粉复炸，拌糖醋、姜丝和葱丝，不用番茄酱。", "1907年ごろ外国客向けに考案。豚ヒレを片栗粉で二度揚げし、甘酢と生姜、葱で和えます。ケチャップは使いません。", "1907년 무렵 외국 손님을 위해 탄생했습니다. 돼지 안심을 감자전분으로 두 번 튀겨 식초·설탕·생강·파에 버무리며 케첩은 쓰지 않습니다."),
    tip: t4("Ask for old-style vinegar guobaorou in a Harbin Dongbei restaurant.", "在哈尔滨东北菜馆点老式糖醋锅包肉。", "ハルビンの東北料理店で伝統的な甘酢味を指定。", "하얼빈 둥베이 식당에서 전통 식초맛 궈바오러우를 요청하세요."),
    pitfall: t4("Contains pork; modern ketchup versions taste different.", "含猪肉；新式番茄酱版风味不同。", "豚肉入り。現代のケチャップ版は別の味です。", "돼지고기가 들어갑니다. 현대식 케첩 버전은 맛이 다릅니다."),
  },
  {
    id: "hlj-disanxian", provinceId: "heilongjiang", city: place.dongbei,
    name: t4("Dongbei Eggplant, Potato & Green Pepper", "东北家常地三鲜", "東北の地三鮮", "둥베이 디싼셴"), zh: "东北家常地三鲜", pinyin: "Dōngběi jiācháng dìsānxiān", course: "signature-main", porkFree: true, vegetarian: true, portion: portion.share,
    note: t4("Crisp-edged potatoes, creamy eggplant and green pepper are bound in savory garlic-soy glaze.", "土豆炸出脆边，茄子软糯、青椒清甜，蒜香酱油汁裹匀。", "縁が香ばしいじゃがいも、とろりとしたなす、ピーマンをにんにく醤油で絡めます。", "가장자리가 바삭한 감자, 부드러운 가지, 피망을 마늘 간장 소스로 볶습니다."),
    tip: t4("Order at a Dongbei home-style restaurant with rice.", "在东北家常菜馆配米饭吃。", "東北の家庭料理店でご飯と一緒に。", "둥베이 가정식 식당에서 밥과 함께 주문하세요."),
    pitfall: t4("Often oil-heavy; strict vegetarians should confirm no lard or meat stock.", "可能偏油；严格素食者确认不用猪油和肉汤。", "油が多めの場合があります。厳格な菜食ならラードと肉の出汁を確認。", "기름이 많을 수 있습니다. 엄격한 채식이라면 돼지기름과 육수 사용을 확인하세요."),
  },
  {
    id: "hlj-chicken-mushroom", provinceId: "heilongjiang", city: place.dongbei,
    name: t4("Cast-Iron Chicken with Wild Hazel Mushrooms", "东北小鸡炖野生榛蘑粉条", "東北の鶏と野生キノコ煮込み", "둥베이 닭과 야생 버섯 당면 조림"), zh: "东北小鸡炖野生榛蘑粉条", pinyin: "Dōngběi xiǎojī dùn yěshēng zhēnmó fěntiáo", course: "hotpot-soup-grill", porkFree: true, portion: portion.pot,
    note: t4("Forest hazel mushrooms from the Daxing'anling area and slippery potato noodles simmer with bone-in chicken.", "大兴安岭榛蘑与滑润土豆粉条同带骨土鸡慢炖。", "大興安嶺の野生ナラタケとつるりとした春雨を骨付き鶏と煮込みます。", "다싱안링의 야생 느타리류 버섯과 감자 당면을 뼈 있는 닭과 푹 끓입니다."),
    tip: t4("Share a fresh pot at a Dongbei iron-pot restaurant.", "在东北铁锅炖店点现炖一锅分享。", "東北の鉄鍋煮込み店で一鍋をシェア。", "둥베이 철솥 조림집에서 한 냄비를 나눠 드세요."),
    pitfall: t4("Chicken is served bone-in; confirm broth if strict about pork.", "鸡肉带骨；严格忌猪肉者再核实汤底。", "鶏は骨付き。豚肉を厳しく避ける方は出汁も確認。", "닭고기에 뼈가 있습니다. 돼지고기를 엄격히 피한다면 육수도 확인하세요."),
  },
  {
    id: "hlj-iron-pot-ribs", provinceId: "heilongjiang", city: place.dongbei,
    name: t4("Dongbei Iron-Pot Ribs & Green Beans with Cornbread", "东北铁锅排骨炖豆角（贴玉米饼子）", "東北の豚スペアリブと豆の鉄鍋", "둥베이 돼지갈비와 콩 철솥 조림"), zh: "东北铁锅排骨炖豆角（贴玉米饼子）", pinyin: "Dōngběi tiěguō páigǔ dùn dòujiǎo", course: "hotpot-soup-grill", porkFree: false, portion: portion.pot,
    note: t4("Pork ribs and broad green beans bubble in a table-center iron cauldron while cornmeal patties bake on its hot rim.", "桌心大铁锅炖排骨和宽豆角，锅沿贴玉米饼子烤出金黄脆底。", "卓上の鉄鍋で豚スペアリブと豆を煮込み、鍋の縁でとうもろこし餅を焼きます。", "테이블 중앙 철솥에 돼지갈비와 넓은 콩을 끓이고 가장자리에서 옥수수빵을 굽습니다."),
    tip: t4("Book an iron-pot restaurant; allow time for the pot to simmer.", "去铁锅炖馆，预留慢炖时间。", "鉄鍋煮込み店で。煮込み時間に余裕を。", "철솥 조림집에서 주문하고 끓이는 시간을 넉넉히 잡으세요."),
    pitfall: t4("Contains pork ribs and bones; do not eat green beans before thoroughly cooked.", "含猪排骨和骨头；豆角务必炖熟再吃。", "豚骨付き。豆は十分火が通ってから食べてください。", "뼈 있는 돼지갈비가 들어갑니다. 콩은 완전히 익힌 뒤 드세요."),
  },
  {
    id: "hlj-russian-beef-pot", provinceId: "heilongjiang", city: place.harbin,
    name: t4("Harbin Russian-Style Clay-Pot Braised Beef", "哈尔滨俄式罐焖牛肉", "ハルビンのロシア風牛肉壺煮", "하얼빈 러시아풍 소고기 항아리 조림"), zh: "哈尔滨俄式罐焖牛肉", pinyin: "Hā'ěrbīn Éshì guànmèn niúròu", course: "signature-main", porkFree: true, portion: t4("One pastry-sealed crock per person", "每人一只酥皮封口陶罐", "一人一個のパイ包み壺", "1인당 페이스트리로 덮은 항아리 하나"),
    note: t4("Zhongyang Street's Sino-Russian heritage appears in beef, tomato, carrot and potato slow-baked in a pastry-sealed crock.", "中央大街俄式传承：牛肉、番茄、胡萝卜、土豆在酥皮封口陶罐中慢焖。", "中央大街の中露文化を映し、牛肉、トマト、人参、じゃがいもをパイ皮で蓋した壺で焼き煮します。", "중앙대가의 중러 음식 유산으로 소고기, 토마토, 당근, 감자를 페이스트리로 덮은 항아리에 천천히 익힙니다."),
    tip: t4("Try a long-running Russian-style restaurant near Harbin's Zhongyang Street.", "在哈尔滨中央大街附近老牌俄式餐厅找。", "ハルビン中央大街近くの老舗ロシア風レストランで。", "하얼빈 중앙대가 근처 오래된 러시아풍 식당에서 찾으세요."),
    pitfall: t4("Crock and filling are very hot; pastry usually contains wheat and may contain dairy.", "陶罐和内馅很烫；酥皮含小麦，可能含奶。", "壺と中身は熱々。パイ皮には小麦、場合により乳製品が入ります。", "항아리와 속이 매우 뜨겁습니다. 페이스트리에는 밀과 유제품이 들어갈 수 있습니다."),
  },
];
export const NORTH_NORTHEAST_DISHES: MustEatDish[] = seeds.map((dish) => ({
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
  ...(dish.halal ? { halalCertifiedCommon: true } : {}),
  porkFree: dish.porkFree,
  authenticNote: dish.note,
  whereToOrderTip: dish.tip,
  pitfallTip: dish.pitfall,
  defaultOrderZh: `您好，请来一份${dish.zh}，谢谢。`,
}));
