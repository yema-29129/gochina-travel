import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "food-ordering-allergies",
  category: "food",
  icon: "food",
  title: t4(
    "Ordering Food & Food Allergies in China: Chef-Proof Chinese Cards",
    "在中国点餐与食物过敏指南：主厨级中文忌口卡",
    "中国の注文方法＆食物アレルギー対策：料理人にそのまま通じる中国語カード",
    "중국 식당 주문 & 식품 알레르기 가이드: 셰프에게 바로 통하는 중국어 카드"
  ),
  seoTitle: t4(
    "China Food Allergy Cards & Ordering Guide: Peanut, Gluten, Vegan & Spice (2026)",
    "中国食物过敏卡与点餐指南：花生、麸质酱油、纯素与免辣（2026）",
    "中国食物アレルギーカード＆注文ガイド：ピーナッツ・グルテン・ヴィーガン・辛さ抜き（2026年版）",
    "중국 식품 알레르기 카드 & 주문 가이드: 땅콩, 글루텐(간장), 비건 & 안 맵게 (2026)"
  ),
  summary: t4(
    "Why generic translation apps fail for peanut oil and gluten in soy sauce, plus 13 chef-proof Chinese allergy and diet cards and QR table ordering tips.",
    "为什么普通翻译软件对花生油和酱油麸质不管用，附 13 条主厨级中文过敏与忌口对照表、全屏闪卡及扫码点餐技巧。",
    "一般の翻訳アプリがピーナッツ油や醤油のグルテン対策で通用しない理由を解説。厨房で確実に伝わる13種の中国語アレルギー・食事制限カードとテーブルQR注文のコツを収録。",
    "일반 번역 앱이 땅콩기름이나 간장 속 글루텐 차단에 실패하는 이유와 주방에서 바로 통하는 13가지 중국어 알레르기·식단 카드, 테이블 QR 주문 요령을 정리했습니다."
  ),
  updated: "2026-12-01",
  readMin: 8,
  keyPoints: [
    t4(
      "Machine translation fails in Chinese kitchens: chefs rarely know the medical word 'gluten' (麸质) and still pour wheat-brewed soy sauce into the wok.",
      "机翻在中国后厨经常失灵：厨师很少知道“麸质”这个医学词，转头仍会把含小麦酿造的生抽酱油倒进锅里。",
      "機械翻訳は中国の厨房では危険です。「グルテン（麸质）」という専門用語が伝わらず、小麦醸造の醤油をそのまま鍋に入れられてしまうことがよくあります。",
      "기계 번역은 중국 주방에서 통하지 않는 경우가 많습니다. 요리사가 '글루텐(麸质)' 같은 의학 용어를 몰라 밀이 들어간 간장을 그대로 웍에 부어 버릴 수 있습니다."
    ),
    t4(
      "Hidden allergens are everywhere: peanut oil in stir-fries, oyster sauce in 'vegetable' dishes, pork lard in noodles and greens, and wheat in soy sauce, doubanjiang and dark vinegar.",
      "隐形过敏原无处不在：炒菜里的花生油、素菜里的蚝油、面条和青菜里的猪油，以及生抽、老抽、豆瓣酱和陈醋里的小麦。",
      "隠れアレルゲンに要注意：炒め物のピーナッツ油、野菜炒めのオイスターソース、麺や青菜のラード、醤油・豆板醤・黒酢に含まれる小麦などが見落とされがちです。",
      "숨은 알레르기 유발 성분이 곳곳에 있습니다. 볶음 요리의 땅콩기름, 채소 요리의 굴소스, 면과 나물의 돼지기름(라드), 간장·두반장·흑식초 속 밀 성분에 주의하세요."
    ),
    t4(
      "Show a chef-proof Chinese card that names the exact banned sauces and oils, not just Western medical labels.",
      "出示主厨级中文卡片，直接写明禁用的具体调料和油品，而不仅是西方医学术语。",
      "病名だけでなく、使ってはいけない調味料や油の名前を具体的に明記した「厨房向け中国語カード」を見せるのが確実です。",
      "의학 용어만 적는 대신, 주방에서 쓰면 안 되는 구체적인 소스와 기름 이름까지 명시한 중국어 카드를 보여 주세요."
    ),
    t4(
      "Most restaurants use QR codes stuck to the table—scan with Alipay or WeChat, use the built-in translator, and show your allergy card before the kitchen starts cooking.",
      "大多数餐厅采用桌面二维码点单——用支付宝或微信扫码并开启内置翻译，但在后厨下锅前务必把忌口卡给服务员看。",
      "多くの飲食店はテーブルのQR注文式です。AlipayまたはWeChatで読み取り内蔵翻訳を使いつつ、調理開始前に必ず店員へアレルギーカードを見せましょう。",
      "대부분의 식당은 테이블 QR 주문을 사용합니다. 알리페이나 위챗으로 스캔해 내장 번역을 켜고, 주방에서 조리를 시작하기 전에 반드시 직원에게 알레르기 카드를 보여 주세요."
    ),
  ],
  sections: [
    {
      id: "why-machine-translation-fails",
      heading: t4(
        "Why generic translation apps can put you in the hospital",
        "为什么普通翻译软件可能害你进医院",
        "普通の翻訳アプリだけに頼ると危険な理由",
        "일반 번역 앱만 믿었다가 위험해질 수 있는 이유"
      ),
      blocks: [
        t4b(
          "If you type 'I am allergic to gluten' into a generic translation app, it outputs '我对麸质过敏'. In a small noodle shop or neighborhood stir-fry restaurant, the wok chef has never heard the medical word 麸质 (gluten)—and promptly ladles regular light soy sauce (生抽), which is brewed with wheat, straight into your dish.",
          "如果你在普通翻译软件里输入“I am allergic to gluten”，它会翻成“我对麸质过敏”。在普通小面馆或街边炒菜馆里，掌勺师傅根本不知道“麸质”两个字是什么意思，转头就舀了一大勺含小麦酿造的生抽酱油倒进锅里。",
          "翻訳アプリで「グルテンアレルギーです」と入力すると「我对麸质过敏」と訳されますが、街の麺屋や中華食堂の料理人は「麸质」という医学用語を知らないことが多く、小麦醸造の薄口醤油（生抽）を迷わず鍋に入れてしまいます。",
          "일반 번역 앱에 '글루텐 알레르기가 있어요'라고 입력하면 '我对麸质过敏'이라고 번역됩니다. 동네 국숫집이나 볶음 요리집 주방장은 '麸质'이라는 의학 단어를 모르는 경우가 많아, 밀로 빚은 일반 간장(生抽)을 그대로 웍에 부어 버립니다."
        ),
        t4b(
          "The same trap hits peanut, shellfish, vegan and halal diners. Peanut oil (花生油) is a default cooking oil in southern China; oyster sauce (蚝油) and chicken bouillon (鸡精) are routinely added to plain stir-fried greens; pork lard (猪油) is used to make vegetables glossy and soup bases rich.",
          "花生过敏、海鲜过敏、纯素和清真游客也会踩进同样的坑。花生油在中国南方是常见炒菜油；蚝油和鸡精经常被加进看似纯素的清炒时蔬里；猪油常被用来让青菜更亮、汤底更香。",
          "ピーナッツ・甲殻類・ヴィーガン・ハラルでも同じ落とし穴があります。中国南部ではピーナッツ油（花生油）が定番の調理油ですし、一見シンプルな青菜炒めにもオイスターソース（蚝油）・鶏ガラスープの素（鸡精）・ラード（猪油）がごく普通に仕上げで使われます。",
          "땅콩·갑각류 알레르기, 비건, 할랄 식단도 마찬가지입니다. 중국 남부에서는 땅콩기름(花生油)이 기본 식용유로 쓰이며, 단순한 채소볶음에도 굴소스(蚝油)·치킨스톡(鸡精)·돼지기름(猪油)이 흔히 들어갑니다."
        ),
        {
          type: "callout",
          tone: "danger",
          title: t4("The golden rule for safe dining", "安全就餐铁律", "中国で安全に食事をする鉄則", "안전한 식사를 위한 철칙"),
          text: t4(
            "Translate Western medical or dietary labels into the exact bottles and oils sitting next to the chef's stove—and always ask for a freshly washed wok and spatula if your allergy is life-threatening.",
            "把西方医学或饮食术语，直接翻译成厨师灶台边天天摸得到的具体调料和油品禁用清单；如果过敏危及生命，务必同时要求用洗干净的炒锅和锅铲单独制作。",
            "アレルギー名や食事制限は、コンロ横に並んでいる具体的な調味料・油のNGリストに言い換えて伝えるのが鉄則です。重度アレルギーの場合は、洗浄済みの中華鍋とお玉で別に調理してもらうよう必ず明記してください。",
            "서구식 의학·식단 용어를 주방 화구 옆에 놓인 구체적인 소스·기름 금지 목록으로 바꿔 전달해야 합니다. 생명을 위협하는 중증 알레르기라면 반드시 깨끗이 씻은 웍과 국자로 따로 조리해 달라고 요청하세요."
          ),
        },
      ],
    },
    {
      id: "chef-proof-table",
      heading: t4(
        "Complete 13-row chef-proof allergy, diet & taste dictionary",
        "完整 13 项主厨级过敏、忌口与口味对照表",
        "厨房で確実に通じる13項目・アレルギー＆食事制限フレーズ集",
        "주방에서 바로 통하는 13가지 알레르기·식단·맵기 중국어 대조표"
      ),
      blocks: [
        t4b(
          "Use the table below to build your exact kitchen instructions. You can also generate a combined full-screen card in our interactive allergy card builder.",
          "使用下表找到对应你的精准后厨指令，也可以直接用我们的交互式过敏闪卡工具一键拼成全屏大字卡。",
          "下の表から該当する項目をそのまま見せるか、下部のアレルギーカード作成ツールで複数条件をまとめた全画面カードを作成できます。",
          "아래 표에서 본인에게 맞는 주방 지시 문구를 찾아 보여 주거나, 아래 인터랙티브 알레르기 카드 생성기로 여러 조건을 합친 전체화면 카드를 만들어 보세요."
        ),
        {
          type: "table",
          head: [
            t4("Need / Restriction", "过敏 / 忌口 / 口味需求", "アレルギー・食事制限・好み", "알레르기 / 식단 / 맵기 요청"),
            t4("Chef-Proof Chinese Instruction", "主厨级精准中文指令", "料理人にそのまま見せる中国語", "셰프에게 바로 보여 주는 중국어 문구"),
            t4("Polite Pinyin to Say", "礼貌拼音提示", "口頭で伝えるピンイン", "직접 말할 때 쓰는 병음"),
          ],
          rows: [
            [
              t4("Severe Peanut Allergy (incl. Oil)", "致命花生过敏（含花生油）", "重度ピーナッツアレルギー（ピーナッツ油含む）", "중증 땅콩 알레르기 (땅콩기름 포함)"),
              "致命花生过敏：严禁放【花生、花生碎、花生酱】，且绝对不能使用花生油炒菜！请务必用洗干净的炒锅和锅铲单独制作，误食一点点就会休克送医！",
              "Wǒ duì huāshēng hé huāshēngyóu yánzhòng guòmǐn!",
            ],
            [
              t4("Tree Nut Allergy", "严重坚果过敏", "重度ナッツ類アレルギー", "중증 견과류 알레르기"),
              "严重坚果过敏：严禁放任何【核桃、腰果、杏仁、巴旦木、松子、开心果、夏威夷果】及坚果碎！",
              "Bùnéng chī rènhé jiānguǒ (hétao, yāoguǒ)!",
            ],
            [
              t4("Celiac / Strict Gluten-Free", "麦麸 / 小麦严重过敏（无麸质）", "セリアック病・厳格グルテンフリー", "셀리악병 / 엄격 글루텐 프리"),
              "麦麸/小麦严重过敏：绝对不能吃【面粉、面条、饺子皮、馒头、面包糠、油条】，且炒菜严禁放普通酱油（生抽/老抽）、豆瓣酱、甜面酱、蚝油和陈醋！请仅用【盐、白糖、大米醋和纯植物油】调味，勾芡仅限纯玉米/土豆淀粉！",
              "Wǒ bùnéng chī miànfěn hé pǔtōng jiàngyóu!",
            ],
            [
              t4("Crustacean / Shellfish Allergy", "海鲜甲壳类严重过敏", "重度甲殻類・貝類アレルギー", "중증 갑각류·해산물 알레르기"),
              "海鲜甲壳类严重过敏：严禁放【虾、虾仁、虾皮、虾米、螃蟹、贝类、生蚝】，且绝对不能放蚝油、虾酱、鱼露或海鲜汤底！",
              "Wǒ duì hǎixiān, xiā hé háoyóu guòmǐn!",
            ],
            [
              t4("Sesame Allergy", "芝麻严重过敏", "重度ごまアレルギー（ごま油含む）", "중증 참깨·참기름 알레르기"),
              "芝麻严重过敏：菜里和表面严禁撒【白芝麻、黑芝麻】，出锅前绝对不能淋香油（麻油）或芝麻酱！",
              "Bùnéng fàng zhīma hé xiāngyóu (máyóu)!",
            ],
            [
              t4("Dairy / Milk Allergy", "乳制品过敏", "乳製品アレルギー", "유제품 알레르기"),
              "乳制品过敏：不能吃任何【牛奶、奶油、黄油、芝士/奶酪、炼乳、奶粉】。",
              "Bùnéng chī niúnǎi, huángyóu hé zhīshì.",
            ],
            [
              t4("Egg Allergy", "蛋类过敏", "卵アレルギー", "달걀 알레르기"),
              "蛋类过敏：不能吃【鸡蛋、鸭蛋、鹌鹑蛋、皮蛋、咸蛋黄】以及含蛋液的挂糊油炸食品和蛋黄酱。",
              "Bùnéng chī jīdàn hé yādàn.",
            ],
            [
              t4("Halal / No Pork or Lard", "清真饮食禁忌（无猪肉猪油）", "ハラル・豚肉＆ラード抜き", "할랄 / 돼지고기·돼지기름 제외"),
              "清真饮食禁忌：我不吃【猪肉、排骨、培根、火腿肠、肉松】，且炒蔬菜和煮汤绝对不能使用猪油或猪骨汤，请用纯植物油！",
              "Wǒ bù chī zhūròu hé zhūyóu, qǐng yòng zhíwùyóu.",
            ],
            [
              t4("Strict Vegan (Plant-Based)", "严格纯素食", "厳格ヴィーガン（完全菜食）", "엄격한 비건 (완전 채식)"),
              "严格纯素食：我不吃任何【猪肉、牛羊肉、鸡鸭肉（哪怕一点点肉末臊子都不行！）、鱼虾海鲜、鸡蛋、奶制品】，且炒菜不能用猪油、蚝油、鸡精或肉骨高汤！",
              "Wǒ chī chúnsù, yīdiǎn ròumò, zhūyóu, háoyóu dōu bùnéng fàng!",
            ],
            [
              t4("Zero Spicy (No Chili at All)", "完全免辣", "完全辛さ抜き（唐辛子・花椒なし）", "완전 안 맵게 (고추·마라 제외)"),
              "完全免辣：我一点辣都不能吃，请不要放任何【干辣椒、鲜辣椒、辣椒油、红油、豆瓣酱和花椒】！",
              "Qǐng zuò de wánquán bù là, yīdiǎn làjiāo dōu bùyào!",
            ],
            [
              t4("Slightly Spicy (Tourist Mild)", "广东微辣 / 少少辣", "ほんのりピリ辛（控えめ）", "살짝만 맵게 (순한 맛)"),
              "广东微辣/少少辣：只能接受一点点微辣提味，请少放辣椒。",
              "Zhǐyào yīdiǎndiǎn wēilà, xièxie!",
            ],
            [
              t4("No Cilantro / Coriander", "不要香菜", "パクチー抜き", "고수 빼주세요"),
              "不要香菜：出锅请绝对不要撒【香菜（芫荽）】！",
              "Qǐng bùyào fàng xiāngcài!",
            ],
            [
              t4("No Added MSG", "不要味精", "化学調味料（味の素）抜き", "MSG(미원) 빼주세요"),
              "请尽量不要额外放【味精】。",
              "Qǐng bùyào fàng wèijīng.",
            ],
          ],
        },
        { type: "tool", tool: "allergy-card" },
        { type: "ad" },
      ],
    },
    {
      id: "ready-to-show-cards",
      heading: t4(
        "Tap-to-enlarge cards for the 4 most urgent restrictions",
        "4 大最高频忌口一键全屏出示卡",
        "特に重要な4大制限：タップで全画面表示できる中国語カード",
        "가장 빈번한 4가지 식단 제한: 터치해 확대해서 보여 주는 카드"
      ),
      blocks: [
        t4b(
          "Tap any card below to open it full-screen and hand your phone directly to the waiter or chef.",
          "点击下方任意卡片即可全屏放大，直接递给服务员或厨师看。",
          "下のカードをタップして全画面表示し、そのまま店員または料理人にスマホを見せてください。",
          "아래 카드를 눌러 전체화면으로 띄운 뒤 직원이나 요리사에게 바로 보여 주세요."
        ),
        {
          type: "show",
          zh: "您好！我有致命花生过敏：严禁放【花生、花生碎、花生酱】，且绝对不能使用花生油炒菜！请务必用洗干净的炒锅和锅铲单独制作，误食一点点就会休克送医！谢谢！",
          pinyin: "Nín hǎo! Wǒ duì huāshēng hé huāshēngyóu yánzhòng guòmǐn!",
          meaning: t4(
            "Severe peanut allergy: strictly no peanuts, crushed peanuts, peanut butter, or peanut oil. Please use a freshly washed wok and spatula—even a trace can cause anaphylaxis.",
            "致命花生过敏：严禁花生、花生碎、花生酱及花生油，请务必洗净锅铲单独制作，误食一点点就会休克送医。",
            "重度のピーナッツアレルギーです。ピーナッツ・砕きピーナッツ・ピーナッツバター・ピーナッツ油は厳禁です。微量でもショック症状を起こすため、洗った鍋とお玉で別に調理してください。",
            "치명적인 땅콩 알레르기가 있습니다. 땅콩·땅콩가루·땅콩버터·땅콩기름은 절대 금지입니다. 극소량만 먹어도 쇼크가 오니 꼭 깨끗이 씻은 웍과 국자로 따로 조리해 주세요."
          ),
        },
        {
          type: "show",
          zh: "您好！我对麦麸/小麦严重过敏：绝对不能吃【面粉、面条、饺子皮、馒头、面包糠、油条】，且炒菜严禁放普通酱油（生抽/老抽）、豆瓣酱、甜面酱、蚝油和陈醋！请仅用【盐、白糖、大米醋和纯植物油】调味，勾芡仅限纯玉米/土豆淀粉！谢谢！",
          pinyin: "Nín hǎo! Wǒ bùnéng chī miànfěn hé pǔtōng jiàngyóu!",
          meaning: t4(
            "Strict celiac / gluten-free: no flour, noodles, dumpling wrappers, buns, breadcrumbs, or fried dough; strictly no regular soy sauce, doubanjiang, sweet bean sauce, oyster sauce, or aged vinegar. Season only with salt, sugar, rice vinegar, pure vegetable oil, and pure corn/potato starch.",
            "麦麸/小麦严重过敏：禁面粉面食，严禁普通生抽/老抽、豆瓣酱、甜面酱、蚝油和陈醋，仅用盐、糖、米醋、纯植物油及纯玉米/土豆淀粉。",
            "重度の小麦・グルテンアレルギーです。小麦粉・麺・餃子の皮・マントウ・パン粉・油条は不可。通常の醤油（生抽/老抽）・豆板醤・甜麺醤・オイスターソース・黒酢も厳禁です。塩・砂糖・米酢・純植物油・コーンスターチ／片栗粉のみで調理してください。",
            "심각한 밀·글루텐 알레르기가 있습니다. 밀가루·면·만두피·만터우·빵가루·유탸오는 물론, 일반 간장(생추/노추)·두반장·춘장·굴소스·흑식초도 절대 넣지 마세요. 소금·설탕·쌀식초·순수 식물성 기름과 순수 옥수수/감자 전분만 사용해 주세요."
          ),
        },
        {
          type: "show",
          zh: "您好！我是严格纯素食：我不吃任何【猪肉、牛羊肉、鸡鸭肉（哪怕一点点肉末臊子都不行！）、鱼虾海鲜、鸡蛋、奶制品】，且炒菜不能用猪油、蚝油、鸡精或肉骨高汤！谢谢！",
          pinyin: "Nín hǎo! Wǒ chī chúnsù, yīdiǎn ròumò, zhūyóu, háoyóu dōu bùnéng fàng!",
          meaning: t4(
            "Strict vegan: no pork, beef, lamb, poultry (not even tiny minced meat toppings), seafood, eggs, or dairy, and no pork lard, oyster sauce, chicken bouillon, or meat/bone broth.",
            "严格纯素食：不吃任何肉类（含肉末臊子）、海鲜、蛋奶，且不用猪油、蚝油、鸡精或肉骨高汤。",
            "厳格なヴィーガンです。豚・牛・羊・鶏・鴨（ひき肉のトッピングも不可）・魚介類・卵・乳製品はすべて食べられません。ラード・オイスターソース・鶏ガラスープの素・肉骨だしも使わないでください。",
            "엄격한 비건입니다. 돼지고기·소고기·양고기·닭/오리고기(소량의 다진 고기 고명도 불가), 해산물, 달걀, 유제품을 전혀 먹지 않으며 돼지기름·굴소스·치킨스톡·고기 육수도 사용하지 말아 주세요."
          ),
        },
        {
          type: "show",
          zh: "您好！请帮我做【完全免辣】：我一点辣都不能吃，请不要放任何【干辣椒、鲜辣椒、辣椒油、红油、豆瓣酱和花椒】！谢谢！",
          pinyin: "Nín hǎo! Qǐng zuò de wánquán bù là, yīdiǎn làjiāo dōu bùyào!",
          meaning: t4(
            "Zero spicy: I cannot eat any spice at all. Please do not add dried chili, fresh chili, chili oil, red oil, spicy bean paste (doubanjiang), or Sichuan peppercorn.",
            "完全免辣：一点辣都不能吃，不要放干辣椒、鲜辣椒、辣椒油、红油、豆瓣酱和花椒。",
            "完全に辛さ抜きでお願いします。辛いものが一切食べられないため、乾燥唐辛子・生唐辛子・ラー油・紅油・豆板醤・花椒は一切入れないでください。",
            "완전히 안 맵게 해 주세요. 매운 음식을 전혀 못 먹으니 건고추, 생고추, 고추기름, 홍유, 두반장, 화자오(마라 향신료)를 일절 넣지 말아 주세요."
          ),
        },
      ],
    },
    {
      id: "qr-table-ordering",
      heading: t4(
        "How QR table ordering works in Chinese restaurants",
        "中国餐厅桌面扫码点单怎么用",
        "中国の飲食店で主流の「テーブルQR注文」の使い方",
        "중국 식당 테이블 QR 주문 이용 방법"
      ),
      blocks: [
        t4b(
          "Even tiny neighborhood restaurants stick a QR code on the corner of every table. Many no longer hand out paper menus.",
          "就连街边小馆也在每张桌子角落贴了二维码，很多店已经不再提供纸质菜单。",
          "中国では街の小さな食堂でもテーブルの隅にQRコードが貼られており、紙のメニューを置かない店が多数派です。",
          "동네 작은 식당까지도 테이블 모서리에 QR 코드가 붙어 있으며, 종이 메뉴판을 아예 두지 않는 곳도 많습니다."
        ),
        {
          type: "steps",
          items: [
            t4(
              "Scan the table QR code using Alipay or WeChat (WeChat works at virtually 100% of restaurants; Alipay works at most chains and malls).",
              "用支付宝或微信扫桌面二维码（微信几乎覆盖 100% 餐厅，支付宝在绝大多数连锁店和商场也通用）。",
              "AlipayまたはWeChatでテーブルのQRコードを読み取ります（WeChatはほぼ100%の飲食店に対応、Alipayもチェーン店や商業施設の大半で利用可）。",
              "알리페이 또는 위챗으로 테이블 QR 코드를 스캔합니다(위챗은 거의 100% 식당에서 작동하며, 알리페이도 대형 체인·쇼핑몰 대부분에서 지원)."
            ),
            t4(
              "Turn on built-in translation: in Alipay tap the floating Translate button; in WeChat tap the '...' menu at the top right and choose Translate.",
              "开启内置翻译：支付宝点击悬浮“翻译”按钮；微信点击右上角“...”菜单选择“翻译”。",
              "アプリ内蔵の翻訳をオンにします：Alipayは画面上の「翻訳」ボタンをタップ、WeChatは右上の「…」メニューから「翻訳」を選択します。",
              "내장 번역을 켭니다. 알리페이는 화면에 뜨는 '번역' 버튼을 누르고, 위챗은 오른쪽 상단 '...' 메뉴에서 '번역'을 선택하세요."
            ),
            t4(
              "If you have a serious allergy, do NOT just submit a QR order silently—wave a server over and show your full-screen Chinese allergy card BEFORE paying or sending the order to the kitchen.",
              "如果你有严重过敏，切勿只顾着在手机上默默下单——务必在付款或提交到后厨之前，叫住服务员并出示你的全屏中文过敏卡。",
              "重度のアレルギーがある場合は、スマホから黙って送信せず、決済・注文確定の前に必ず店員を呼んで全画面の中国語アレルギーカードを見せて確認してください。",
              "심각한 알레르기가 있다면 휴대폰으로 조용히 주문만 넣지 말고, 결제하거나 주방으로 주문을 보내기 전에 반드시 직원을 불러 전체화면 중국어 알레르기 카드를 보여 주세요."
            ),
            t4(
              "Pay inside the mini-program or at the front counter when finished. Remember that bills over ¥200 on a foreign card incur Alipay/WeChat's 3% fee unless split or paid by card.",
              "在小程序里直接付款，或吃完去前台结账。注意绑定外卡单笔超过 200 元会收 3% 平台费。",
              "ミニプログラム内で先払いするか、食後にレジで会計します。なお海外カード紐付けで1回200元を超えるとAlipay/WeChatの3%手数料がかかる点にご注意ください。",
              "미니프로그램에서 바로 결제하거나 식사 후 카운터에서 계산합니다. 해외 카드로 1회 200위안을 초과 결제하면 알리페이·위챗 3% 수수료가 부과됩니다."
            ),
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: t4(
            "In Sichuan and Chongqing, 'mild spicy' (微辣) to locals can still feel fiery to visitors. Ask for 'zero spicy' (完全免辣) or order a split hotpot (鸳鸯锅) with one clear broth side.",
            "在四川和重庆，本地人的“微辣”对外国游客来说可能依然很辣。建议直接要“完全免辣”，或吃火锅时点一半清汤的“鸳鸯锅”。",
            "四川や重慶では、地元の「微辣（ちょい辛）」でも旅行者には激辛に感じることがあります。「完全免辣（辛さゼロ）」と頼むか、火鍋なら白湯スープと半々の「鴛鴦鍋（二色鍋）」を選びましょう。",
            "쓰촨과 충칭에서는 현지 기준 '약간 매운맛(微辣)'도 여행객에게는 상당히 맵습니다. '완전 안 맵게(完全免辣)'를 요청하거나, 훠궈는 반반 탕인 '위안양궈(鸳鸯锅)'로 주문하세요."
          ),
        },
      ],
    },
    {
      id: "real-world-dining-quirks",
      heading: t4(
        "5 Real-World Chinese Restaurant Quirks & Menu Traps (Wall Menus, Veggie Broth, Solo Dining & Sparkling Water)",
        "5 个外国游客最常碰到的中国点餐与饮食真相（手写墙面菜单、隐形肉汤、一人食与气泡水）",
        "中国グルメ現場のリアルな5つの注意点（壁の手書きメニュー・隠れ肉だし・ひとり飯・炭酸水）",
        "중국 식당에서 자주 마주치는 5가지 현실 포인트 (벽 메뉴판·숨은 고기 육수·혼밥·탄산수)"
      ),
      blocks: [
        {
          type: "list",
          items: [
            t4(
              "1. Handwritten wall menus at local hole-in-the-wall shops: many beloved noodle or dumpling joints have no QR menu or paper menu—just a faded board or handwritten characters on the wall. Fix: scan the wall with WeChat/Alipay camera translate, OR simply glance at what locals at nearby tables are eating and politely point ('这个，一份' — zhège, yī fèn).",
              "1. 苍蝇馆子的手写墙面菜单：很多超好吃的街边面馆、饺子馆没有二维码也没有纸质菜单，只在墙上挂着一块手写价目牌。破解法：用微信/支付宝拍照翻译，或者直接观察邻桌本地人吃得最香的菜，礼貌指一指说「这个，一份」。",
              "1. 地元名店の「壁の手書きメニュー」：人気の麺屋や餃子店ではQRも紙メニューもなく、壁の看板だけという店が多々あります。WeChat／Alipayのカメラ翻訳で読み取るか、隣の地元客が美味しそうに食べている料理を指差して「这个，一份（ジェーガ、イーフェン／これを1つ）」と頼めばOKです。",
              "1. 로컬 맛집의 손글씨 벽 메뉴판: 맛있는 동네 국숫집이나 만둣집은 QR도 종이 메뉴도 없이 벽에 걸린 가격표만 있는 경우가 많습니다. 위챗·알리페이 카메라 번역으로 찍거나, 옆 테이블 현지인이 맛있게 먹는 요리를 가리키며 '这个，一份(쩌거, 이펀 / 이거 하나요)'라고 말하면 됩니다."
            ),
            t4(
              "2. Hilarious literal menu translations (and WeChat vs Alipay conflicts): machine translation turns 'Rolling Donkey' (驴打滚 — sweet glutinous rice rolls with red bean & soybean flour, zero donkey!) and 'Lion's Head' (狮子头 — giant braised pork meatballs, zero lion!) into bizarre names, and often mixes up beef tendon balls (牛筋丸) vs regular beef balls (牛肉丸). Even worse, WeChat and Alipay translators sometimes translate the exact same dish completely differently! Use our Chinese Dish Decoder tool or check dish photos inside the mini-program.",
              "2. 离谱的直译菜名（且微信与支付宝翻译经常打架）：机翻会把「驴打滚（糯米红豆甜点，根本没有驴）」和「狮子头（红烧大肉丸，根本没有狮子）」翻得莫名其妙，也常分不清「牛筋丸」和「牛肉丸」，甚至微信和支付宝对同一道菜会翻出完全不同的意思！建议直接看小程序配图，或用本站「中餐菜名解码器」核对。",
              "2. 謎の直訳メニュー名に注意：「驢打滾（あんこ＆きな粉のお餅、ロバ肉ゼロ）」や「獅子頭（特大豚肉団子、ライオンゼロ）」が直訳で奇妙な名前になり、牛筋団子（牛筋丸）と牛肉団子（牛肉丸）の混同も頻発。さらにWeChatとAlipayで同じ料理が違う訳になることもあります。ミニプログラムの写真か下の「中華料理名デコーダー」で確認しましょう。",
              "2. 황당한 직역 메뉴명(위챗 vs 알리페이 번역 불일치): 기계 번역은 '뤼다군(驴打滚 — 팥·콩고물 찹쌀떡, 당나귀 없음)'이나 '사자두(狮子头 — 큰 돼지고기 완자, 사자 없음)'를 엉뚱하게 번역하고, 소힘줄 완자(牛筋丸)와 일반 소고기 완자(牛肉丸)도 자주 헷갈립니다. 미니프로그램 사진이나 아래 '중국 요리명 해독기'를 확인하세요."
            ),
            t4(
              "3. The Vegetarian 'Hidden Meat Broth' Trap: in regular Chinese restaurants, mushroom hotpot (菌汤锅), vegetable soup and stir-fried greens routinely use chicken stock (鸡汤), pork bone broth (骨汤), chicken bouillon (鸡精) or pork lard (猪油). Strict vegetarians & vegans should look for Qing Shi (轻食 — healthy grain/salad bowl cafes), Buddhist temple vegetarian restaurants (素食馆 / 斋饭), or 7-Eleven / FamilyMart / Lawson fresh salads.",
              "3. 素食者的「隐形肉汤」大坑：普通中餐馆的菌汤火锅、蔬菜汤和清炒时蔬，后厨常默认用鸡汤、猪骨高汤、鸡精甚至猪油提鲜。严格素食者建议直接搜索「轻食（Qing Shi，健康沙拉碗/谷物碗）」、「佛教素食馆/寺庙斋饭」，或去 7-Eleven/全家/罗森买现成新鲜沙拉。",
              "3. ベジタリアン泣かせの「隠れ肉だし」：一般の中華料理店ではキノコ火鍋（菌汤锅）や野菜スープにも鶏スープ・豚骨だし・鶏ガラスープの素・ラードが普通に入ります。厳格な菜食の方は「軽食（Qing Shi／サラダボウル系）」「精進料理店（素食馆／斋饭）」、またはセブン・ファミマ・ローソンのサラダを活用しましょう。",
              "3. 채식주의자의 '숨은 고기 육수' 함정: 일반 중식당의 버섯 훠궈(菌汤锅), 채소탕, 채소볶음에도 닭육수·돼지뼈 육수·치킨스톡·돼지기름이 기본으로 들어갑니다. 엄격한 채식주의자는 '칭스(轻食, 샐러드·포케 전문점)', 사찰·불교 채식당(素食馆 / 斋饭), 또는 세븐일레븐·패밀리마트·로손 샐러드를 이용하는 것이 안전합니다."
            ),
            t4(
              "4. Solo dining portions & QR-only ordering (even at coffee shops): Chinese family-style stir-fry dishes are huge—solo travelers should stick to noodle shops, malatang (weigh-your-own hotpot), dumpling houses, or mall food courts. Also note: many modern coffee/tea chains (Luckin, Cotti, Heytea) will NOT take counter orders—you must order via their WeChat/Alipay mini-program, where member coupons also slash counter prices by 30–50%.",
              "4. 一人食分量太大 & 连咖啡店都只认小程序点单：中餐炒菜默认分享大份，独行游客建议优先选面馆、麻辣烫（按克称重）、饺子馆或商场美食广场。另外，瑞幸、库迪、喜茶等连锁饮品店几乎不接受柜台人工点单，必须扫微信/支付宝小程序下单——而且小程序里的会员券往往比原价便宜 30–50%。",
              "4. ひとり旅の量問題＆カフェのQR注文限定：中華の一品料理は大人数シェア前提の大盛りです。ひとり飯には麺屋・麻辣湯（量り売り）・餃子店・商業施設のフードコートが最適。また瑞幸（Luckin）・Cotti・喜茶（Heytea）などのカフェチェーンはレジ注文不可で、WeChat/Alipayのミニプログラム注文が必須（会員クーポンで30〜50%安くなります）。",
              "4. 혼밥 양 부담 & 카페도 미니프로그램 전용 주문: 일반 중식 볶음 요리는 여럿이 나눠 먹는 양이라 혼밥 여행객은 국숫집, 마라탕(무게별 계산), 만둣집, 쇼핑몰 푸드코트가 좋습니다. 또한 루이싱(Luckin)·코티(Cotti)·헤이티(Heytea) 등 인기 카페·티 체인은 카운터 주문을 받지 않고 위챗/알리페이 미니프로그램으로만 주문해야 하며, 회원 쿠폰으로 30~50% 저렴하게 마실 수 있습니다."
            ),
            t4(
              "5. How to find Sparkling Water in China: still water is the default everywhere, and asking for 'sparkling water' in English draws blank stares. Look in convenience stores (7-Eleven, FamilyMart, Lawson) for the Chinese characters 苏打水 (sūdǎshuǐ) or 气泡水 (qìpàoshuǐ)—popular zero-sugar brands include Genki Forest (元气森林), Watson's (屈臣氏苏打水), and Paris Water / Perrier in upscale supermarkets.",
              "5. 在中国怎么找气泡水（Sparkling Water）：国内餐厅默认只提供白开水或常温矿泉水。去便利店（7-Eleven/全家/罗森）直接找瓶身写着「苏打水」或「气泡水」的饮料——最常见好买的品牌是元气森林（Genki Forest）和屈臣氏苏打水（Watson's），高端超市也能买到巴黎水。",
              "5. 中国で炭酸水を探すコツ：飲食店ではお湯か常温の無炭酸水が基本で、英語で「スパークリングウォーター」と言っても通じにくいです。コンビニで「苏打水」または「气泡水」と書かれたボトルを探しましょう。無糖の定番は元気森林（Genki Forest）やワトソンズ（屈臣氏苏打水）、高級スーパーならペリエ（巴黎水）も買えます。",
              "5. 중국에서 탄산수 찾는 법: 식당에서는 기본으로 생수나 따뜻한 물이 나오고 영어로 '스파클링 워터'라고 해도 잘 못 알아듣습니다. 편의점(세븐일레븐·패밀리마트·로손)에서 '苏打水(소다수)' 또는 '气泡水(탄산수)'라고 적힌 병을 찾으세요. 인기 무설탕 브랜드는 위안치선린(元气森林), 왓슨스 소다수(屈臣氏苏打水)이며 고급 마트에서는 페리에도 살 수 있습니다."
            ),
          ],
        },
        { type: "tool", tool: "chinese-dish-decoder" },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "Is peanut oil widely used in China?",
        "中国炒菜普遍用花生油吗？",
        "中国の中華料理ではピーナッツ油がよく使われますか？",
        "중국 요리에는 땅콩기름이 흔히 쓰이나요?"
      ),
      a: t4(
        "Yes, especially in Guangdong, southern China and many stir-fry kitchens. Always show a peanut card that specifically bans peanut oil (花生油) and asks for a clean wok.",
        "是的，尤其在广东、南方地区和很多炒菜馆非常常见。务必出示明确禁用“花生油”且要求洗净锅铲的卡片。",
        "はい。特に広東省をはじめ中国南部や多くの炒め物店の厨房で広く使われています。必ず「花生油（ピーナッツ油）禁止」と鍋洗浄を明記したカードを見せてください。",
        "네, 특히 광둥성과 중국 남부 및 많은 볶음 요리 식당에서 흔히 사용합니다. 반드시 '땅콩기름(花生油) 금지'와 웍 세척이 명시된 카드를 보여 주세요."
      ),
    },
    {
      q: t4(
        "Does regular Chinese soy sauce contain gluten?",
        "中国普通酱油含麸质吗？",
        "中国の一般的な醤油にはグルテンが含まれていますか？",
        "중국 일반 간장에도 글루텐이 들어 있나요?"
      ),
      a: t4(
        "Yes. Standard light soy sauce (生抽), dark soy sauce (老抽), doubanjiang and many oyster sauces contain wheat. Ask the chef to season only with salt, sugar, rice vinegar and pure vegetable oil.",
        "含。常见生抽、老抽、豆瓣酱以及不少蚝油都含小麦。请厨师仅用盐、白糖、大米醋和纯植物油调味。",
        "はい。一般的な薄口醤油（生抽）・濃口醤油（老抽）・豆板醤・多くのオイスターソースに小麦が含まれています。塩・砂糖・米酢・純植物油のみで味付けするよう依頼してください。",
        "네. 일반적인 생추(生抽)·노추(老抽) 간장, 두반장, 그리고 많은 굴소스에 밀이 들어 있습니다. 소금·설탕·쌀식초·순수 식물성 기름으로만 간해 달라고 요청하세요."
      ),
    },
    {
      q: t4(
        "Are 'vegetarian' dishes in regular Chinese restaurants vegan?",
        "普通中餐馆的“素菜”是纯素吗？",
        "一般の中華料理店の「野菜料理（素菜）」はヴィーガン対応ですか？",
        "일반 중식당의 '채소 요리(素菜)'는 비건인가요?"
      ),
      a: t4(
        "Often not. Stir-fried greens frequently use pork lard, oyster sauce, chicken bouillon, or a sprinkle of minced pork. Use the strict vegan card or look for Buddhist vegetarian restaurants (素食馆).",
        "往往不是。清炒时蔬常放猪油、蚝油、鸡精甚至一点肉末。请出示严格纯素卡，或寻找佛教素食馆。",
        "そうでないことが多いです。野菜炒めにもラード・オイスターソース・鶏ガラスープの素・少量の豚ひき肉が使われがちです。厳格ヴィーガンカードを提示するか、精進料理店（素食馆）を選びましょう。",
        "아닌 경우가 많습니다. 채소볶음에도 돼지기름, 굴소스, 치킨스톡, 소량의 다진 돼지고기가 자주 들어갑니다. 엄격한 비건 카드를 보여 주거나 불교 채식 전문점(素食馆)을 이용하세요."
      ),
    },
    {
      q: t4(
        "How do I find certified halal food in China?",
        "在中国怎么找正宗清真餐厅？",
        "中国でハラル（清真）レストランを探すにはどうすればいいですか？",
        "중국에서 정식 할랄(청진) 식당은 어떻게 찾나요?"
      ),
      a: t4(
        "Look for green signs reading 清真 (Halal). Lanzhou beef noodle shops (兰州拉面) and Xinjiang restaurants are everywhere in Chinese cities and are strictly pork-free.",
        "认准绿色“清真”招牌。兰州拉面馆和新疆菜馆遍布中国各大城市，严格不含猪肉。",
        "緑色の「清真」の看板が目印です。蘭州牛肉麺（兰州拉面）や新疆料理店は中国各地にあり、豚肉を一切使用していません。",
        "초록색 '청진(清真)' 간판을 찾으세요. 란저우 우육면(兰州拉面)과 신장 요리 식당은 중국 어느 도시에나 많으며 돼지고기를 일절 사용하지 않습니다."
      ),
    },
  ],
  related: ["bubble-tea-coffee", "food-delivery-luggage", "alipay-wechat-pay", "safety-health", "essential-apps"],
};

function t4b(en: string, zh: string, ja: string, ko: string) {
  return { type: "p", text: t4(en, zh, ja, ko) } as const;
}

export default guide;
