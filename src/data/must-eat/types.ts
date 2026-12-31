import { t4, type L } from "@/lib/i18n";
import type { FaqItem } from "@/data/types";

export type FoodRegionId = "north" | "east" | "southwest" | "south" | "central" | "nwne";
export type ProvinceId =
  | "beijing" | "tianjin" | "shanxi" | "shandong"
  | "shanghai" | "jiangsu" | "zhejiang" | "anhui" | "fujian" | "jiangxi"
  | "sichuan" | "chongqing" | "yunnan" | "guizhou"
  | "guangdong" | "guangxi" | "hainan" | "hk-macau"
  | "hunan" | "hubei" | "henan"
  | "shaanxi" | "gansu" | "xinjiang" | "heilongjiang";
export type MustEatCourse = "signature-main" | "noodles-rice" | "snacks-dimsum" | "hotpot-soup-grill";
export type OrderModifierId = "no-spicy" | "mild-spicy" | "no-cilantro" | "less-oil" | "no-peanuts" | "no-pork";

export interface ProvinceFoodMeta {
  id: ProvinceId;
  region: FoodRegionId;
  name: L;
  zhShort: string;
  cuisineSchool: L;
  flavorSignature: L;
  keyCities: L;
  linkedCitySlug?: string;
}

export interface MustEatDish {
  id: string;
  provinceId: ProvinceId;
  originCity: L;
  name: L;
  zh: string;
  pinyin: string;
  course: MustEatCourse;
  portionSpec: L;
  spice: 0 | 1 | 2 | 3;
  firstTimerSafe: boolean;
  vegetarianFriendly: boolean;
  halalCertifiedCommon?: boolean;
  porkFree: boolean;
  authenticNote: L;
  whereToOrderTip: L;
  pitfallTip: L;
  defaultOrderZh: string;
}

export const FOOD_REGIONS: { id: "all" | FoodRegionId; label: L }[] = [
  { id: "all", label: t4("All 25 Provinces", "全国 25 省市区", "全25省・市・自治区", "전체 25개 성·시·자치구") },
  { id: "north", label: t4("North China", "华北", "華北", "화베이") },
  { id: "east", label: t4("East China", "华东", "華東", "화둥") },
  { id: "southwest", label: t4("Southwest", "西南", "西南", "서남") },
  { id: "south", label: t4("South & HK/Macau", "华南与港澳", "華南・香港・マカオ", "화난·홍콩·마카오") },
  { id: "central", label: t4("Central China", "华中", "華中", "화중") },
  { id: "nwne", label: t4("Northwest & Northeast", "西北与东北", "西北・東北", "서북·동북") },
];

type ProvinceSeed = [ProvinceId, FoodRegionId, L, string, L, L, L, string?];
const provinceSeeds: ProvinceSeed[] = [
  ["beijing", "north", t4("Beijing", "北京", "北京", "베이징"), "京", t4("Imperial Beijing and halal Jing cuisine", "京菜·宫廷与老北京清真风味", "宮廷料理と北京の清真料理", "궁중 요리와 베이징 할랄 음식"), t4("Roast duck, wheat snacks and copper-pot lamb define the capital.", "烤鸭、面点与铜锅涮羊肉是京城招牌。", "北京はローストダック、粉物、羊の銅鍋が名物。", "오리구이, 밀가루 간식, 구리 냄비 양고기가 대표적입니다."), t4("Beijing", "北京", "北京", "베이징"), "beijing"],
  ["tianjin", "north", t4("Tianjin", "天津", "天津", "톈진"), "津", t4("Tianjin street food and seafood", "津菜·码头小吃与海鲜", "天津の屋台料理と海鮮", "톈진 길거리 음식과 해산물"), t4("Mung-bean crepes and Bohai seafood shape this port city's tables.", "绿豆煎饼与渤海海鲜构成津门风味。", "緑豆クレープと渤海の海鮮が港町の味。", "녹두 전병과 보하이 해산물이 항구 도시의 맛입니다."), t4("Tianjin", "天津", "天津", "톈진")],
  ["shanxi", "north", t4("Shanxi", "山西", "山西", "산시 (山西)"), "晋", t4("Jin cuisine and aged vinegar", "晋菜·老陈醋与杂粮面食", "山西料理・熟成黒酢と雑穀麺", "산시 요리·숙성 식초와 잡곡 국수"), t4("Knife-cut noodles, oat flour and mature vinegar anchor inland cooking.", "刀削面、莜面和老陈醋撑起晋地家常味。", "刀削麺、オーツ麦、熟成黒酢が山西の食卓を支えます。", "칼국수, 귀리 가루, 숙성 식초가 산시 음식의 중심입니다."), t4("Taiyuan · Datong · Pingyao", "太原·大同·平遥", "太原・大同・平遥", "타이위안·다퉁·핑야오")],
  ["shandong", "north", t4("Shandong", "山东", "山東", "산둥"), "鲁", t4("Lu cuisine", "鲁菜·葱香与海味", "魯菜・葱と海の幸", "루 요리·파 향과 해산물"), t4("Precise frying, clear broths and scallion-rich seafood mark Jinan and Jiaodong.", "济南与胶东讲究火候、清汤、葱香与海鲜。", "済南と膠東は火加減、澄んだスープ、葱、海鮮が特徴。", "지난과 자오둥은 불맛, 맑은 국물, 파와 해산물이 특징입니다."), t4("Jinan · Qingdao · Yantai", "济南·青岛·烟台", "済南・青島・煙台", "지난·칭다오·옌타이")],
  ["shanghai", "east", t4("Shanghai", "上海", "上海", "상하이"), "沪", t4("Benbang and Haipai cuisine", "本帮菜·海派风味", "上海本幇料理・海派料理", "상하이 본방 요리·해파 요리"), t4("Sweet soy braises and delicate dumplings meet cosmopolitan influences.", "浓油赤酱与精巧点心交融海派风情。", "甘辛い醤油煮込みと繊細な点心に国際色が重なります。", "진한 간장 조림과 섬세한 딤섬에 국제적 감각이 더해집니다."), t4("Shanghai", "上海", "上海", "상하이"), "shanghai"],
  ["jiangsu", "east", t4("Jiangsu", "江苏", "江蘇", "장쑤"), "苏", t4("Su and Huaiyang cuisine", "苏菜·淮扬菜", "江蘇・淮揚料理", "장쑤·화이양 요리"), t4("Fine knife work, gentle broths and river fish distinguish Yangzhou and Suzhou.", "扬州、苏州以精细刀工、清鲜汤味与河鲜见长。", "揚州と蘇州は繊細な包丁技、澄んだ出汁、川魚が持ち味。", "양저우와 쑤저우는 정교한 칼질, 맑은 육수, 민물고기로 유명합니다."), t4("Suzhou · Yangzhou · Nanjing", "苏州·扬州·南京", "蘇州・揚州・南京", "쑤저우·양저우·난징")],
  ["zhejiang", "east", t4("Zhejiang", "浙江", "浙江", "저장"), "浙", t4("Zhe cuisine", "浙菜·江南清鲜", "浙江料理・江南の淡麗な味", "저장 요리·강남의 담백한 맛"), t4("Hangzhou tea, Shaoxing wine and Ningbo seafood favor freshness.", "杭州茶香、绍兴酒香与宁波海味讲究本鲜。", "杭州の茶、紹興酒、寧波の海鮮は素材の鮮度が主役。", "항저우 차, 사오싱 술, 닝보 해산물은 신선함이 핵심입니다."), t4("Hangzhou · Shaoxing · Ningbo", "杭州·绍兴·宁波", "杭州・紹興・寧波", "항저우·사오싱·닝보"), "hangzhou"],
  ["anhui", "east", t4("Anhui", "安徽", "安徽", "안후이"), "皖", t4("Hui cuisine", "徽菜·山珍与发酵", "徽州料理・山の幸と発酵", "후이저우 요리·산물과 발효"), t4("Huangshan cooks preserve bamboo, ham, tofu and lightly fermented fish.", "黄山一带善用笋、火腿、毛豆腐与臭鳜鱼。", "黄山では筍、ハム、毛豆腐、発酵魚を生かします。", "황산에서는 죽순, 햄, 발효 두부와 생선을 즐깁니다."), t4("Huangshan · Huizhou", "黄山·徽州", "黄山・徽州", "황산·후이저우")],
  ["fujian", "east", t4("Fujian", "福建", "福建", "푸젠"), "闽", t4("Min cuisine", "闽菜·清汤与海鲜", "福建料理・澄んだスープと海鮮", "푸젠 요리·맑은 국물과 해산물"), t4("Fuzhou broths and Xiamen seafood pair gentle sweetness with coastal umami.", "福州高汤与厦门海鲜兼具清甜和海味。", "福州の出汁と厦門の海鮮は穏やかな甘みと海の旨み。", "푸저우 육수와 샤먼 해산물은 은은한 단맛과 바다 감칠맛을 냅니다."), t4("Fuzhou · Xiamen · Quanzhou", "福州·厦门·泉州", "福州・厦門・泉州", "푸저우·샤먼·취안저우")],
  ["jiangxi", "east", t4("Jiangxi", "江西", "江西", "장시"), "赣", t4("Gan cuisine", "赣菜·鲜辣与瓦罐汤", "江西料理・鮮烈な辛さと壺スープ", "장시 요리·강한 매운맛과 항아리 탕"), t4("Nanchang soups and Yugan peppers bring direct chili heat without numbing pepper.", "南昌瓦罐汤与余干辣椒带来直爽鲜辣，不靠花椒麻味。", "南昌の壺スープと余干唐辛子は山椒のしびれなしに辛い。", "난창 항아리 탕과 위간 고추는 화자오 없이도 화끈합니다."), t4("Nanchang · Ningdu · Jinggangshan", "南昌·宁都·井冈山", "南昌・寧都・井岡山", "난창·닝두·징강산")],
  ["sichuan", "southwest", t4("Sichuan", "四川", "四川", "쓰촨"), "川", t4("Chuan cuisine", "川菜·麻辣与复合味", "四川料理・麻辣と重層的な味", "쓰촨 요리·마라와 복합적인 맛"), t4("Chengdu balances chili and Sichuan pepper with sweet, sour and savory notes.", "成都菜以花椒辣椒和甜酸咸味构成复合层次。", "成都では唐辛子と花椒に甘酸っぱさや旨みを重ねます。", "청두에서는 고추와 화자오에 단맛, 신맛, 감칠맛을 겹칩니다."), t4("Chengdu · Leshan", "成都·乐山", "成都・楽山", "청두·러산"), "chengdu"],
  ["chongqing", "southwest", t4("Chongqing", "重庆", "重慶", "충칭"), "渝", t4("Chongqing hotpot and Jianghu cuisine", "渝菜·火锅与江湖菜", "重慶火鍋・江湖料理", "충칭 훠궈·장후 요리"), t4("Bold beef-fat hotpot and chili-heavy river-port cooking define the city.", "牛油火锅与重辣江湖菜形成山城豪爽味。", "牛脂の火鍋と刺激的な港町料理が街の個性。", "소기름 훠궈와 강렬한 매운 요리가 도시의 특징입니다."), t4("Chongqing", "重庆", "重慶", "충칭"), "chongqing"],
  ["yunnan", "southwest", t4("Yunnan", "云南", "雲南", "윈난"), "滇", t4("Dian cuisine", "滇菜·菌菇与民族风味", "雲南料理・きのこと民族料理", "윈난 요리·버섯과 민족 음식"), t4("Wild mushrooms, rice noodles and herbs vary from Kunming to Dali.", "昆明至大理以野生菌、米线和香草见长。", "昆明から大理まで野生きのこ、米線、香草が豊富。", "쿤밍에서 다리까지 야생 버섯, 쌀국수, 허브가 풍부합니다."), t4("Kunming · Dali · Lijiang", "昆明·大理·丽江", "昆明・大理・麗江", "쿤밍·다리·리장"), "yunnan"],
  ["guizhou", "southwest", t4("Guizhou", "贵州", "貴州", "구이저우"), "黔", t4("Qian sour-spicy cuisine", "黔菜·酸辣与发酵", "貴州料理・酸辣と発酵", "구이저우 요리·새콤한 매운맛과 발효"), t4("Fermented chili and sour broths give Guiyang and Kaili their bright bite.", "贵阳、凯里以糟辣椒和酸汤形成鲜明酸辣味。", "貴陽と凱里は発酵唐辛子と酸っぱいスープが特徴。", "구이양과 카이리는 발효 고추와 새콤한 국물이 특징입니다."), t4("Guiyang · Kaili", "贵阳·凯里", "貴陽・凱里", "구이양·카이리")],
  ["guangdong", "south", t4("Guangdong", "广东", "広東", "광둥"), "粤", t4("Cantonese, Shunde and Chaoshan cuisine", "粤菜·广府顺德潮汕", "広東・順徳・潮汕料理", "광둥·순더·차오산 요리"), t4("Dim sum, seafood and clear soups prize ingredient freshness.", "点心、海鲜与老火汤突出食材本味。", "点心、海鮮、長時間煮たスープは素材の味を重視。", "딤섬, 해산물, 오래 끓인 탕은 재료 본연의 맛을 살립니다."), t4("Guangzhou · Shunde · Chaozhou · Shantou", "广州·顺德·潮州·汕头", "広州・順徳・潮州・汕頭", "광저우·순더·차오저우·산터우"), "guangzhou"],
  ["guangxi", "south", t4("Guangxi", "广西", "広西", "광시"), "桂", t4("Gui rice-noodle and sour-spicy cuisine", "桂菜·米粉与酸辣", "広西料理・米粉と酸辣", "광시 요리·쌀국수와 새콤한 매운맛"), t4("Guilin rice noodles and Liuzhou sour bamboo create lively bowls.", "桂林米粉与柳州酸笋带来爽口层次。", "桂林米粉と柳州の酸っぱい筍が鮮やかな味を作ります。", "구이린 쌀국수와 류저우의 신 죽순이 산뜻한 맛을 냅니다."), t4("Guilin · Liuzhou · Nanning", "桂林·柳州·南宁", "桂林・柳州・南寧", "구이린·류저우·난닝"), "guilin"],
  ["hainan", "south", t4("Hainan", "海南", "海南", "하이난"), "琼", t4("Hainan island cuisine", "琼菜·文昌鸡与海味", "海南料理・文昌鶏と海の幸", "하이난 요리·원창 닭과 해산물"), t4("Poached chicken, coconut and fresh seafood reflect tropical island cooking.", "白切鸡、椰香与鲜海产体现热带岛屿风味。", "茹で鶏、ココナツ、鮮魚が熱帯の島の味。", "삶은 닭, 코코넛, 신선한 해산물이 열대 섬의 맛입니다."), t4("Haikou · Wenchang · Sanya", "海口·文昌·三亚", "海口・文昌・三亜", "하이커우·원창·싼야")],
  ["hk-macau", "south", t4("Hong Kong & Macau", "香港与澳门", "香港・マカオ", "홍콩·마카오"), "港澳", t4("Cantonese and Macanese cuisine", "港式粤菜与澳门土生葡菜", "香港広東料理とマカオ料理", "홍콩 광둥 요리와 마카오 요리"), t4("Cha chaan teng comfort food meets Portuguese-influenced Macanese cooking.", "港式茶餐厅与葡式影响的澳门土生菜并存。", "香港の茶餐廳とポルトガルの影響を受けたマカオ料理。", "홍콩 차찬텡과 포르투갈 영향을 받은 마카오 요리가 공존합니다."), t4("Hong Kong · Macau", "香港·澳门", "香港・マカオ", "홍콩·마카오")],
  ["hunan", "central", t4("Hunan", "湖南", "湖南", "후난"), "湘", t4("Xiang cuisine", "湘菜·剁椒与腊味", "湖南料理・刻み唐辛子と燻製", "후난 요리·다진 고추와 훈제 음식"), t4("Fresh chili, pickled peppers and smoked pork bring sharp heat.", "鲜椒、剁椒和烟熏腊肉带来鲜辣。", "生唐辛子、漬け唐辛子、燻製肉が鋭い辛さを生みます。", "생고추, 절인 고추, 훈제 고기가 선명한 매운맛을 냅니다."), t4("Changsha · Zhangjiajie", "长沙·张家界", "長沙・張家界", "창사·장자제"), "zhangjiajie"],
  ["hubei", "central", t4("Hubei", "湖北", "湖北", "후베이"), "鄂", t4("Chu cuisine", "鄂菜·江鲜与过早", "湖北料理・川の幸と朝食", "후베이 요리·민물고기와 아침 식사"), t4("Wuhan breakfasts and lake fish celebrate sesame paste and freshwater produce.", "武汉过早与湖鲜善用芝麻酱和淡水食材。", "武漢の朝食と湖魚にはごまダレと淡水食材が活躍。", "우한 아침 음식과 호수 생선에는 참깨장과 민물 식재료가 쓰입니다."), t4("Wuhan · Jingzhou", "武汉·荆州", "武漢・荊州", "우한·징저우")],
  ["henan", "central", t4("Henan", "河南", "河南", "허난"), "豫", t4("Yu cuisine", "豫菜·烩汤与面食", "河南料理・煮込みスープと麺", "허난 요리·탕과 밀가루 음식"), t4("Luoyang water banquet and Zhengzhou stewed noodles favor hearty broths.", "洛阳水席和郑州烩面以醇厚汤底见长。", "洛陽の水席と鄭州の煮込み麺は濃厚なスープが主役。", "뤄양 수석과 정저우 후이몐은 진한 육수가 중심입니다."), t4("Zhengzhou · Luoyang · Kaifeng", "郑州·洛阳·开封", "鄭州・洛陽・開封", "정저우·뤄양·카이펑")],
  ["shaanxi", "nwne", t4("Shaanxi", "陕西", "陝西", "산시 (陕西)"), "陕", t4("Qin cuisine", "陕菜·面食与秦味", "陝西料理・麺と秦の味", "산시 요리·면과 진나라 풍미"), t4("Xi'an wheat noodles, flatbreads and lamb broths define Qin flavors.", "西安面食、馍与羊肉汤构成秦味。", "西安の麺、平焼きパン、羊のスープが秦料理の柱。", "시안의 국수, 납작빵, 양고기 국물이 진 요리의 핵심입니다."), t4("Xi'an · Baoji", "西安·宝鸡", "西安・宝鶏", "시안·바오지"), "xian"],
  ["gansu", "nwne", t4("Gansu", "甘肃", "甘粛", "간쑤"), "甘", t4("Long cuisine and halal noodles", "陇菜·清真牛肉面", "甘粛料理・清真牛肉麺", "간쑤 요리·할랄 소고기 국수"), t4("Lanzhou beef noodles and Silk Road lamb favor clear broths and spice.", "兰州牛肉面与丝路羊肉重清汤与香料。", "蘭州牛肉麺とシルクロードの羊料理は澄んだスープと香辛料。", "란저우 소고기 국수와 실크로드 양고기는 맑은 국물과 향신료가 특징입니다."), t4("Lanzhou · Zhangye · Dunhuang", "兰州·张掖·敦煌", "蘭州・張掖・敦煌", "란저우·장예·둔황")],
  ["xinjiang", "nwne", t4("Xinjiang", "新疆", "新疆", "신장"), "新", t4("Uyghur and Xinjiang cuisine", "新疆菜·烤肉与抓饭", "ウイグル・新疆料理", "위구르·신장 요리"), t4("Lamb skewers, hand-pulled noodles and pilaf carry Central Asian influence.", "烤羊肉、拉条子和抓饭融汇中亚风味。", "羊串、手延べ麺、ピラフに中央アジアの影響が見られます。", "양꼬치, 수타면, 필라프에 중앙아시아의 영향이 담겼습니다."), t4("Urumqi · Kashgar · Turpan", "乌鲁木齐·喀什·吐鲁番", "ウルムチ・カシュガル・トルファン", "우루무치·카슈가르·투루판")],
  ["heilongjiang", "nwne", t4("Heilongjiang", "黑龙江", "黒竜江", "헤이룽장"), "黑", t4("Dongbei and Harbin Russian-influenced cuisine", "东北菜·哈尔滨俄式风味", "東北料理・ハルビンのロシア風料理", "둥베이 요리·하얼빈 러시아풍 음식"), t4("Big iron-pot braises, wild mushrooms and Harbin's Russian heritage meet.", "大铁锅炖菜、野生菌与哈尔滨俄式传统相融。", "大鍋煮込み、野生きのこ、ハルビンのロシア文化が交わります。", "큰 솥 조림, 야생 버섯, 하얼빈의 러시아 유산이 만납니다."), t4("Harbin · Qiqihar", "哈尔滨·齐齐哈尔", "ハルビン・チチハル", "하얼빈·치치하얼"), "harbin"],
];
export const PROVINCE_FOOD_META: ProvinceFoodMeta[] = provinceSeeds.map(([id, region, name, zhShort, cuisineSchool, flavorSignature, keyCities, linkedCitySlug]) => ({ id, region, name, zhShort, cuisineSchool, flavorSignature, keyCities, ...(linkedCitySlug ? { linkedCitySlug } : {}) }));

export const MUST_EAT_COURSES: { id: "all" | MustEatCourse; label: L }[] = [
  { id: "all", label: t4("All courses", "全部菜类", "すべて", "전체") },
  { id: "signature-main", label: t4("Signature mains", "招牌主菜", "名物料理", "대표 요리") },
  { id: "noodles-rice", label: t4("Noodles & rice", "面食与米饭", "麺とご飯", "면과 밥") },
  { id: "snacks-dimsum", label: t4("Snacks & dim sum", "小吃与点心", "軽食と点心", "간식과 딤섬") },
  { id: "hotpot-soup-grill", label: t4("Hotpot, soup & grill", "火锅、汤与烧烤", "鍋・スープ・焼き物", "훠궈·탕·구이") },
];
export const ORDER_MODIFIERS: { id: OrderModifierId; label: L; zh: string; pinyin: string }[] = [
  { id: "no-spicy", label: t4("No chili", "不要辣", "辛くしないで", "맵지 않게"), zh: "不要辣", pinyin: "Bú yào là" },
  { id: "mild-spicy", label: t4("Mild chili", "微辣", "少し辛く", "조금 맵게"), zh: "微辣", pinyin: "Wēi là" },
  { id: "no-cilantro", label: t4("No cilantro", "不要香菜", "パクチー抜き", "고수 빼 주세요"), zh: "不要香菜", pinyin: "Bú yào xiāngcài" },
  { id: "less-oil", label: t4("Less oil", "少放油", "油少なめ", "기름 적게"), zh: "少放油", pinyin: "Shǎo fàng yóu" },
  { id: "no-peanuts", label: t4("Peanut/nut allergy", "花生坚果过敏", "ピーナッツ・ナッツ不可", "땅콩·견과류 알레르기"), zh: "我对花生坚果过敏，请勿放花生", pinyin: "Wǒ duì huāshēng jiānguǒ guòmǐn, qǐng wù fàng huāshēng" },
  { id: "no-pork", label: t4("No pork or lard", "不要猪肉和猪油", "豚肉とラード抜き", "돼지고기와 돼지기름 빼 주세요"), zh: "不要猪肉和猪油", pinyin: "Bú yào zhūròu hé zhūyóu" },
];
export const PRICE_REALITY_NOTE: { title: L; body: L } = {
  title: t4("Check the live menu", "请查看店内实时菜单", "店頭の最新メニューを確認", "매장의 최신 메뉴 확인"),
  body: t4(
    "Fixed dish prices are omitted because the same regional dish can cost very different amounts at a neighborhood noodle shop, a mall chain, or a century-old banquet restaurant. Prices also vary by city district, portion size, and season. Chinese menus must clearly display prices (明码标价). For market-price live seafood or fish sold by 500 g (斤), confirm the unit price and total weight before cooking.",
    "同一道地方菜在街坊面馆、商场连锁店和百年宴席酒楼的价格可能相差很大，城市街区、份量和季节也会影响价格，因此不列固定菜价。中国菜单须明码标价。活海鲜或鱼如按斤（500 克）时价销售，烹调前务必确认每斤单价与总重量。",
    "同じ郷土料理でも街の麺店、商業施設のチェーン、老舗宴席店では価格が大きく異なり、都市の地区、量、季節でも変わるため固定価格は載せません。中国のメニューは価格の明示が義務です（明码标价）。時価の活魚介を500g（斤）単位で買う場合、調理前に単価と総重量を確認してください。",
    "같은 지역 음식도 동네 국숫집, 쇼핑몰 체인, 오래된 연회 식당에 따라 가격 차이가 크고 도시의 동네, 양, 계절에도 달라 고정 가격을 싣지 않았습니다. 중국 메뉴에는 가격을 명확히 표시해야 합니다(明码标价). 활어와 해산물을 500g(斤) 단위 시가로 살 때는 조리 전에 단가와 총무게를 확인하세요."
  ),
};
export const FOOD_SURVIVAL_RULES: { title: L; body: L }[] = [
  { title: t4("Trust local queues", "看本地排队", "地元客の列を見る", "현지인 줄을 확인하세요"), body: t4("On Dianping, a busy local spot rated 4.2–4.6 can beat a 4.9 listing boosted by review rewards; read recent reviews.", "大众点评 4.2–4.6 分且本地人排队的店常比返评激励刷到 4.9 分的店更可靠；看近期评价。", "大衆点評で4.2～4.6点でも地元客が並ぶ店は、口コミ特典で4.9点になった店より信頼できることがあります。新しい口コミを確認。", "다중뎬핑 4.2~4.6점에 현지인이 줄 선 가게가 후기 보상으로 4.9점이 된 곳보다 나을 수 있습니다. 최근 후기를 보세요.") },
  { title: t4("Pace spice and oil", "辣油穿插清炒时蔬", "辛さの合間に青菜を", "매운 음식 사이에 채소를"), body: t4("Alternate rich or spicy dishes with simply stir-fried seasonal greens (清炒时蔬) and plain rice.", "重辣重油菜之间点一份清炒时蔬和白米饭，缓一缓味蕾。", "辛い料理や油の多い料理の合間に、青菜の塩炒め（清炒时蔬）と白米を。", "맵고 기름진 음식 사이에는 제철 채소 볶음(清炒时蔬)과 흰밥을 곁들이세요.") },
  { title: t4("Use the waiter card", "扫码翻译与点菜卡", "QR翻訳と注文カード", "QR 번역과 주문 카드"), body: t4("Scan the table QR in Alipay and translate the menu; show a full-screen Mandarin waiter card if the mini-app requires a local phone number.", "用支付宝扫桌面码并翻译菜单；小程序若要求本地手机号，就向店员展示全屏中文点菜卡。", "アリペイで卓上QRを読み翻訳。現地の電話番号を求められたら全画面の中国語注文カードを店員に見せます。", "알리페이로 테이블 QR을 스캔해 번역하세요. 현지 번호가 필요하면 전체 화면 중국어 주문 카드를 직원에게 보여 주세요.") },
];
export const FOOD_AFFILIATES_ENABLED: true | null =
  process.env.NEXT_PUBLIC_ENABLE_FOOD_AFFILIATES === "true" ? true : null;

const foodTourUrl = FOOD_AFFILIATES_ENABLED
  ? process.env.NEXT_PUBLIC_FOOD_TOUR_URL?.trim() || null
  : null;

export const FOOD_TOUR_SLOTS: { provinceId: ProvinceId; title: L; url: string }[] = foodTourUrl
  ? [{
      provinceId: "beijing",
      title: t4("Beijing food walk", "北京美食步行游", "北京グルメ散歩", "베이징 음식 투어"),
      url: foodTourUrl,
    }]
  : [];
export const MUST_EAT_FAQ: FaqItem[] = [
  { q: t4("How do I choose among 25 regional cuisines?", "25 省市区的菜从哪里开始？", "25地域の料理はどう選ぶ？", "25개 지역 음식은 어떻게 고르나요?"), a: t4("Filter by province and course, then try a signature dish near its origin city.", "先按省市区和菜类筛选，再在发源城市附近尝招牌菜。", "地域と料理区分で絞り、発祥地の近くで名物を試しましょう。", "지역과 음식 종류로 고른 뒤 발상지 근처에서 대표 요리를 맛보세요.") },
  { q: t4("Can I order without speaking Chinese?", "不会中文能点菜吗？", "中国語が話せなくても注文できる？", "중국어를 못해도 주문할 수 있나요?"), a: t4("Show the dish's Mandarin order text to staff, or scan the table QR in Alipay and translate.", "向店员出示菜品中文点单句，或用支付宝扫桌面码翻译。", "料理の中国語注文文を店員に見せるか、アリペイで卓上QRを翻訳してください。", "음식의 중국어 주문 문구를 보여 주거나 알리페이로 테이블 QR을 번역하세요.") },
  { q: t4("How do I avoid pork or find halal food?", "如何避开猪肉或找清真餐？", "豚肉抜きやハラールはどう探す？", "돼지고기를 피하거나 할랄 음식은 어떻게 찾나요?"), a: t4("Use the Pork-Free / Halal filter and look for green-sign certified 清真 shops. Always confirm broth, lard, shared equipment and certification with staff.", "使用“无猪肉 / 清真”筛选并认准绿色“清真”招牌门店；点单前向店员核实汤底、猪油、共用器具和清真认证。", "「豚肉抜き・ハラール」フィルターを使い、清真認証店を探します。出汁、ラード、共用器具、認証を店員に確認。", "‘돼지고기 없음·할랄’ 필터를 쓰고 인증된 清真 가게를 찾으세요. 육수, 돼지기름, 공용 조리도구, 인증을 확인하세요.") },
  { q: t4("Can vegetarians trust a vegetable dish?", "素菜一定没有肉吗？", "野菜料理なら菜食向け？", "채소 요리는 모두 채식인가요?"), a: t4("No. Ask whether it contains meat broth, pork fat, dried shrimp or minced meat; request a plant-oil version.", "不一定。确认是否有肉汤、猪油、虾米或肉末，并请店家用植物油。", "肉の出汁、ラード、干しエビ、ひき肉の有無を確認し、植物油での調理を頼みましょう。", "육수, 돼지기름, 말린 새우, 다진 고기가 있는지 확인하고 식물성 기름으로 요청하세요.") },
  { q: t4("How do I judge menu prices on the spot?", "现场怎么判断价格？", "店で価格をどう確認する？", "현장에서 가격은 어떻게 확인하나요?"), a: t4("Read the displayed menu price and portion unit. For seafood sold at market price by 500 g (斤), confirm unit price and total weight before cooking.", "看菜单明码标价和份量单位；活海鲜按斤（500 克）时价销售时，烹调前确认单价和总重量。", "表示価格と量の単位を確認。時価の魚介を500g（斤）単位で買う際は調理前に単価と総重量を確認。", "표시된 가격과 양의 단위를 보세요. 500g(斤) 단위 시가 해산물은 조리 전에 단가와 총무게를 확인하세요.") },
];
