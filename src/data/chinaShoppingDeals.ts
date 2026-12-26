import { t4, type L, type Lang } from "@/lib/i18n";
import { SHOPPING_AFFILIATE_URLS } from "@/config/affiliates";

export interface ChinaShoppingDeal {
  id: string;
  badge: L;
  category: L;
  representativeItem: L;
  painPoint: L;
  /** China domestic retail reference price in CNY */
  chinaPriceCny: number;
  /** Overseas retail reference price in USD */
  overseasPriceUsd: number;
  /** Estimated savings range label */
  savingsPct: L;
  /** Where to buy & tax-refund pitfall tip */
  buyingTip: L;
  /** Optional internal tool/guide path (without lang prefix) */
  internalPath?: string;
  internalCta?: L;
  /** Optional overseas pre-flight Amazon resolver */
  getOverseasUrl?: (lang: Lang) => string | null;
  overseasCta?: L;
  /** Secondary external China shopping / guide URL */
  secondaryExternalUrl?: string;
  secondaryExternalCta?: L;
}

export const CHINA_SHOPPING_DEALS: ChinaShoppingDeal[] = [
  {
    id: "ccc-powerbank",
    badge: t4("Airport Safety Must-Buy", "国内航班刚需", "国内線必携・3C認証", "중국 국내선 필수품"),
    category: t4(
      "CCC-Certified Power Bank",
      "CCC 认证充电宝（Anker / 酷态科）",
      "CCC認証モバイルバッテリー",
      "CCC 인증 보조배터리"
    ),
    representativeItem: t4(
      "Anker / Cuktech 10,000–20,000mAh (3C Mark)",
      "Anker / 酷态科 10,000–20,000mAh（带 3C 标）",
      "Anker / Cuktech 10,000〜20,000mAh（CCC刻印付）",
      "Anker / Cuktech 10,000~20,000mAh (CCC 각인)"
    ),
    painPoint: t4(
      "CAAC domestic flight security strictly enforces the CCC logo — overseas power banks without CCC are confiscated. Buying a compliant Anker or Cuktech in China passes security effortlessly and costs 20–30% less.",
      "中国民航局（CAAC）对国内航班严查登机充电宝 3C（CCC）认证，海外自带无标充电宝极易被当场没收；在国内买合规 Anker / 酷态科不仅秒过安检，价格也更便宜。",
      "中国民航局（CAAC）は国内線の保安検査でCCCマークを厳格確認するため、日本で買ったPSEのみのバッテリーは没収リスク大。中国現地でCCC付きのAnkerやCuktechを買えば安く安全に通過できます。",
      "중국 민항국(CAAC) 국내선 보안검색은 CCC 마크를 엄격히 검사해 해외 구매 배터리는 압수될 수 있습니다. 중국 현지에서 CCC 인증 Anker·Cuktech 제품을 사면 보안검색 통과는 물론 가격도 더 저렴합니다."
    ),
    chinaPriceCny: 229,
    overseasPriceUsd: 45,
    savingsPct: t4("Save ~30–35%", "约省 30%–35%", "約30〜35%お得", "약 30~35% 절약"),
    buyingTip: t4(
      "Check the physical CCC oval logo on the casing (not just the box) and keep under 100Wh. Spend ¥200+ at a Tax Free electronics store with your passport.",
      "务必确认充电宝机身外壳清晰印有 CCC 标志（非仅外包装），单块不超过 100Wh；在支持退税的数码门店满 ¥200 即可凭护照退税。",
      "外箱ではなく本体に「CCC」マークが鮮明に印字され、100Wh以下であることを確認。免税対応家電店なら200元以上で即時還付対象です。",
      "포장 박스가 아닌 배터리 본체에 CCC 마크가 선명하게 각인되어 있는지와 100Wh 이하 여부를 확인하세요. 면세 매장에서 200위안 이상 구매 시 환급 가능합니다."
    ),
    internalPath: "/tools/powerbank-airport",
    internalCta: t4("Check Power Bank Rules", "自测充电宝能否登机", "機内持込チェッカーへ", "보조배터리 반입 확인기"),
    getOverseasUrl: SHOPPING_AFFILIATE_URLS.amazonPowerbank,
    overseasCta: t4("Compare on Amazon", "对比海外亚马逊价", "Amazonで価格比較", "아마존 가격 비교"),
  },
  {
    id: "dji-camera",
    badge: t4("Top Tax-Refund Pick", "退税人气王", "免税人気No.1", "택스리펀 인기 1위"),
    category: t4(
      "DJI Cameras & Mini Drones",
      "大疆（DJI Osmo Pocket 3 / 迷你无人机）",
      "DJI（Osmo Pocket 3・ミニドローン）",
      "DJI (Osmo Pocket 3 / 미니 드론)"
    ),
    representativeItem: t4(
      "DJI Osmo Pocket 3 Standard / Creator Combo",
      "DJI Osmo Pocket 3 标准版 / 全能套装",
      "DJI Osmo Pocket 3 本体／クリエイターコンボ",
      "DJI Osmo Pocket 3 스탠다드 / 크리에이터 콤보"
    ),
    painPoint: t4(
      "China domestic MSRP plus ~9% net departure tax refund makes DJI gear dramatically cheaper than US, EU, Japan, or Korea retail — with ample stock at official flagship stores.",
      "中国本土定价叠加离境退税（实拿约 9%），比欧美日韩零售价便宜一大截，且上海/北京/深圳官方旗舰店现货充足。",
      "中国本土の定価＋約9%の離境免税（実質）により、日本や欧米の店頭価格より大幅に安く購入可能。公式旗艦店なら在庫も豊富です。",
      "중국 내수 정가에 실수령 약 9% 택스리펀까지 더하면 한국·미국·일본 정가 대비 훨씬 저렴하며, 공식 플래그십 스토어 재고도 넉넉합니다."
    ),
    chinaPriceCny: 3499,
    overseasPriceUsd: 519,
    savingsPct: t4("Save ~15–22%", "约省 15%–22%", "約15〜22%お得", "약 15~22% 절약"),
    buyingTip: t4(
      "Bring your physical passport to an official DJI Tax Free store, keep the box sealed until airport customs inspection, and note DJI warranty is typically region-bound (check DJI Care Refresh coverage).",
      "携带护照原件去支持退税的大疆旗舰店购买，离境查验前保持未拆封；注意大疆保修多为区域保修，购买前确认海外联保/DJI Care 政策，锂电池需随身登机。",
      "パスポート原本を持参し免税対応のDJI直営店で購入。空港税関確認まで未開封を保ち、保証の地域制限とリチウム電池の機内持込ルールにご注意ください。",
      "여권 원본을 지참해 면세 가능 DJI 공식 매장에서 구매하고 공항 세관 확인 전까지 미개봉 상태를 유지하세요. 해외 A/S 정책 및 배터리 기내 수하물 규정을 미리 확인하세요."
    ),
    getOverseasUrl: SHOPPING_AFFILIATE_URLS.amazonDji,
    overseasCta: t4("Check Overseas Price", "对比海外参考价", "海外価格を比較", "해외 정가 비교"),
    secondaryExternalUrl: SHOPPING_AFFILIATE_URLS.tripShoppingTours,
    secondaryExternalCta: t4("City Mall & Tour Passes", "查看市区购物/游玩通票", "都市ガイド・割引パス", "도시 쇼핑·투어 패스"),
  },
  {
    id: "insta360",
    badge: t4("Vlog Essential", "旅行 Vlog 神器", "Vlog撮影に最適", "여행 브이로그 필수"),
    category: t4(
      "Insta360 Action & 360 Cameras",
      "Insta360 影石运动/全景相机",
      "Insta360 アクション・360度カメラ",
      "Insta360 액션캠 · 360 카메라"
    ),
    representativeItem: t4(
      "Insta360 X4 / Ace Pro 2",
      "Insta360 X4 全景相机 / Ace Pro 2",
      "Insta360 X4／Ace Pro 2",
      "Insta360 X4 / Ace Pro 2"
    ),
    painPoint: t4(
      "Built in Shenzhen, Insta360 cameras carry lower Chinese retail pricing and immediately qualify for ¥200+ Instant Tax Refund at major flagship malls.",
      "深圳本土品牌，国内门店定价有优势，在核心商场官方授权店可叠加满 ¥200 即买即退，实省一笔预算。",
      "深圳発ブランドのため中国国内価格が割安。主要モールの直営・正規店なら200元以上の即時免税もそのまま適用できます。",
      "선전 본사 브랜드로 중국 현지 가격이 합리적이며, 주요 쇼핑몰 공식 매장에서 200위안 이상 즉시 환급까지 함께 받을 수 있습니다."
    ),
    chinaPriceCny: 3199,
    overseasPriceUsd: 499,
    savingsPct: t4("Save ~18–25%", "约省 18%–25%", "約18〜25%お得", "약 18~25% 절약"),
    buyingTip: t4(
      "Buy from official shopping mall counters displaying the blue TAX FREE sign, request the VAT invoice + Tax Refund Form, and pack spare batteries in carry-on.",
      "认准商场蓝色 TAX FREE 退税标识专柜，开具增值税发票与退税申请单，备用锂电池务必放随身行李登机。",
      "青い「TAX FREE」表示のある正規店舗で購入し、発票と免税申請書を受け取りましょう。予備バッテリーは必ず機内持ち込みに。",
      "파란색 TAX FREE 표시가 있는 공식 매장에서 구매해 영수증과 환급 신청서를 받으세요. 여분 배터리는 반드시 기내 수하물로 휴대해야 합니다."
    ),
    getOverseasUrl: SHOPPING_AFFILIATE_URLS.amazonInsta360,
    overseasCta: t4("Check Overseas Price", "对比海外参考价", "海外価格を比較", "해외 정가 비교"),
    secondaryExternalUrl: SHOPPING_AFFILIATE_URLS.klookShoppingPass,
    secondaryExternalCta: t4("China Travel & Shopping Deals", "查看 Klook 中国优惠", "Klook中国お得パス", "Klook 중국 여행 혜택"),
  },
  {
    id: "anker-gan",
    badge: t4("20–35% Cheaper", "比海外低 20–35%", "日米より20〜35%安", "해외 대비 20~35% 저렴"),
    category: t4(
      "Anker GaN Chargers & Cables",
      "Anker 氮化镓快充头 / 磁吸充 / 数据线",
      "Anker GaN急速充電器・ケーブル類",
      "Anker GaN 고속 충전기 · 케이블"
    ),
    representativeItem: t4(
      "Anker Prime 67W–100W GaN Charger + USB-C Cable",
      "Anker 67W–100W 氮化镓多口快充头 + 快充线套装",
      "Anker Prime 67W〜100W GaN充電器＋ケーブル",
      "Anker Prime 67W~100W GaN 충전기 + 케이블"
    ),
    painPoint: t4(
      "Anker's official China retail pricing is routinely 20%–35% lower than Amazon US/JP, and multi-port GaN chargers work worldwide (100–240V).",
      "欧美日热销品牌，中国官方渠道定价常比美亚/日亚低 20%–35%，且 100–240V 宽电压全球通用，满 ¥200 还能退税。",
      "日本・米国で定番のAnkerも、中国公式価格はAmazon日米より20〜35%安いことが多く、100〜240V対応で帰国後もそのまま使えます。",
      "한국·미국에서 인기 있는 Anker 충전기도 중국 공식 판매가가 20~35% 저렴한 경우가 많으며, 100~240V 프리볼트라 귀국 후에도 그대로 사용 가능합니다."
    ),
    chinaPriceCny: 269,
    overseasPriceUsd: 55,
    savingsPct: t4("Save ~30–40%", "约省 30%–40%", "約30〜40%お得", "약 30~40% 절약"),
    buyingTip: t4(
      "Combine a GaN charger and braided USB-C cable on one receipt at a Tax Free mall electronics store to easily clear the ¥200 refund minimum.",
      "在支持退税的商场数码店将快充头与数据线合并开在一张小票上，轻松凑满 ¥200 起退门槛。",
      "免税対応の家電量販店で充電器とケーブルを同一レシートにまとめれば、簡単に200元の免税基準をクリアできます。",
      "면세 지원 전자 매장에서 충전기와 케이블을 한 영수증으로 합산 결제하면 200위안 최소 기준을 쉽게 넘길 수 있습니다."
    ),
    getOverseasUrl: SHOPPING_AFFILIATE_URLS.amazonAnkerGan,
    overseasCta: t4("Buy Before Flight", "行前亚马逊备货", "出発前にAmazonで購入", "출국 전 아마존 구매"),
    secondaryExternalUrl: SHOPPING_AFFILIATE_URLS.tripShoppingTours,
    secondaryExternalCta: t4("Explore Mall Guides", "查看商圈与行程推荐", "ショッピングエリアを見る", "쇼핑 명소 둘러보기"),
  },
  {
    id: "pop-mart",
    badge: t4("30–50% Below Overseas", "比海外低 30–50%", "海外店舗より30〜50%安", "해외 매장 대비 30~50% 저렴"),
    category: t4(
      "Pop Mart Blind Boxes & Limited Figures",
      "泡泡玛特（Pop Mart 盲盒 / 限定手办）",
      "POP MART（ブラインドボックス・限定フィギュア）",
      "팝마트 (Pop Mart 블라인드 박스 · 한정판)"
    ),
    representativeItem: t4(
      "LABUBU / Molly / Dimoo Box Set (4–6 Boxes)",
      "LABUBU / Molly / Dimoo 系列盲盒（4–6 盒组合）",
      "LABUBU・Molly・Dimoo 4〜6箱セット",
      "라부부(LABUBU)·몰리·디무 4~6개 세트"
    ),
    painPoint: t4(
      "Huge craze across Korea, Japan, and the West: China flagship stores price boxes 30%–50% below overseas retail and stock China-exclusive launches first.",
      "日韩及欧美年轻人极度追捧，中国门店单盒定价远低于海外门店（便宜约 30%–50%）且首发/限定款最全，满 ¥200 即可在指定退税门店办即买即退。",
      "日本・韓国・欧米で大人気のPOP MARTは、中国本国の直営店が海外より30〜50%安く、中国限定・先行発売アイテムも最も充実しています。",
      "한국·일본·서구권에서 폭발적 인기인 팝마트는 중국 본토 매장이 해외보다 30~50% 저렴하고 신상·한정판 라인업이 가장 풍부합니다."
    ),
    chinaPriceCny: 276,
    overseasPriceUsd: 68,
    savingsPct: t4("Save ~45–52%", "约省 45%–52%", "約45〜52%お得", "약 45~52% 절약"),
    buyingTip: t4(
      "4 regular boxes (~¥69 each) already exceed ¥200! Ask staff at flagship stores (e.g., Shanghai Nanjing East Rd / Beijing Wangfujing) for a Tax Free receipt and keep boxes sealed until departure.",
      "买 4 个常规盲盒（约 ¥69/个）即满 ¥200 起退额！在南京东路/王府井等旗舰店结账时凭护照开退税单，离境前切勿拆封。",
      "通常ボックス4個（1個約69元）で200元超え！上海南京東路や北京王府井などの旗艦店でパスポートを提示し、出国まで未開封を保ってください。",
      "일반 박스 4개(개당 약 69위안)만 사도 200위안을 넘습니다! 상하이 난징동루·베이징 왕푸징 등 대형 매장에서 여권 제시 후 환급 서류를 받고 출국 전까지 개봉하지 마세요."
    ),
    secondaryExternalUrl: SHOPPING_AFFILIATE_URLS.klookShoppingPass,
    secondaryExternalCta: t4("Shanghai & Beijing Attractions", "查看上海/北京玩乐", "上海・北京のスポット", "상하이·베이징 명소 보기"),
  },
  {
    id: "chinese-tea",
    badge: t4("50%+ Gift Savings", "高溢价伴手礼首选", "高級土産が半額以下", "프리미엄 선물 반값 이하"),
    category: t4(
      "Premium Chinese Tea Gift Sets",
      "精品中国茶（龙井 / 普洱 / 乌龙礼盒）",
      "高級中国茶ギフト（龍井・プーアル・烏龍茶）",
      "프리미엄 중국차 선물세트 (용정·보이·우롱차)"
    ),
    representativeItem: t4(
      "West Lake Longjing / Aged Pu-erh / Tieguanyin Tin",
      "西湖龙井 / 云南普洱 / 安溪铁观音正规品牌礼盒",
      "西湖龍井茶・雲南プーアル茶・鉄観音 缶入りギフト",
      "서호 용정차 · 윈난 보이차 · 철관음 정품 선물세트"
    ),
    painPoint: t4(
      "Specialty Chinese tea costs 2–3× more in overseas tea boutiques. Reputable domestic chains (Bama, Zhuyeqing, Wuyutai) offer transparent grading, tasting, and official tax-refund invoices.",
      "海外精品茶行溢价极高，国内正规连锁品牌店（如八马、竹叶青、吴裕泰等支持退税门店）明码标价、可先试喝，比海外便宜 50% 以上。",
      "海外の高級茶専門店では2〜3倍の価格になる銘茶も、中国の大手正規店（八馬茶業・竹葉青・呉裕泰など）なら明朗会計で試飲でき、半額以下で購入可能です。",
      "해외 고급 티 부티크 대비 50% 이상 저렴합니다. 바마(八马)·주예칭(竹叶青)·우위타이(吴裕泰) 등 정찰제 브랜드 매장에서 시음 후 투명하게 구매할 수 있습니다."
    ),
    chinaPriceCny: 420,
    overseasPriceUsd: 115,
    savingsPct: t4("Save ~50–58%", "约省 50%–58%", "約50〜58%お得", "약 50~58% 절약"),
    buyingTip: t4(
      "Avoid unsolicited street 'tea ceremony' invitations. Buy factory-sealed tins at established brands and check your home country's customs limit for plant/tea products (US/AU/NZ require declaration).",
      "切勿轻信景区陌生人搭讪“喝茶体验”；认准正规品牌密封包装，并留意归国海关对茶叶携带限额与申报要求（澳/新/美入境请按规申报）。",
      "観光地での客引き「お茶体験」には注意。大手正規店の密封缶を選び、帰国時の税関申告ルール（豪州・NZ・米国などは要申告）をご確認ください。",
      "관광지 호객 '다도 체험' 사기에 주의하세요. 정품 브랜드 밀봉 캔 제품을 구매하고 귀국 시 세관 식물·차류 반입 한도(한국 5kg 이내 등)를 확인하세요."
    ),
    secondaryExternalUrl: SHOPPING_AFFILIATE_URLS.tripShoppingTours,
    secondaryExternalCta: t4("Hangzhou & Tea Valley Tours", "查看杭州/茶园体验", "杭州・茶畑ツアーを見る", "항저우·차밭 투어 보기"),
  },
  {
    id: "cashmere-silk",
    badge: t4("Origin Price Advantage", "原产地极致性价比", "産地価格で圧倒的お得", "원산지 직구급 가성비"),
    category: t4(
      "Inner Mongolia Cashmere & Hangzhou Silk",
      "内蒙古羊绒围巾 & 杭州/苏州真丝",
      "内モンゴル産カシミヤ＆杭州・蘇州シルク",
      "내몽골 캐시미어 머플러 & 항저우·쑤저우 실크"
    ),
    representativeItem: t4(
      "100% Cashmere Scarf (Erdos) / 100% Mulberry Silk",
      "100% 纯山羊绒围巾（鄂尔多斯等）/ 100% 桑蚕丝丝巾",
      "100%カシミヤストール（オルドス等）／桑蚕シルク",
      "100% 캐시미어 머플러(어얼둬쓰 등) / 100% 천연 실크"
    ),
    painPoint: t4(
      "China produces the majority of the world's raw cashmere and mulberry silk. Comparable heavyweight scarves selling for $200–$500 in Western/Japanese department stores cost a fraction at Chinese counters plus ~9% tax refund.",
      "原产地价格优势极大，欧美日百货同克重羊绒/真丝单品动辄 $200–$500，国内正规品牌专柜叠加即买即退后性价比极高。",
      "世界最大のカシミヤ・シルク産地のため、欧米や日本の百貨店で3万〜7万円する同品質のストールも中国正規百貨店＋約9%免税で圧倒的に割安です。",
      "세계 최대 캐시미어·실크 원산지답게 해외 백화점에서 25만~60만 원대에 팔리는 동일 중량 제품도 중국 정품 백화점 매장과 9% 환급을 더하면 가성비가 압도적입니다."
    ),
    chinaPriceCny: 880,
    overseasPriceUsd: 260,
    savingsPct: t4("Save ~55–62%", "约省 55%–62%", "約55〜62%お得", "약 55~62% 절약"),
    buyingTip: t4(
      "Buy from major department stores or heritage brands (e.g. ERDOS, Wensli) with 100% fiber composition tags and TAX FREE eligibility — avoid unlabelled tourist-market stalls.",
      "选择大型百货或鄂尔多斯、万事利等正规品牌专柜，核对水洗标 100% 羊绒/桑蚕丝成分并开具退税单，避开无标旅游摊点。",
      "オルドス（ERDOS）や万事利（Wensli）など百貨店の正規ブランドを選び、品質表示タグ（100%羊絨／桑蚕絲）と免税対応を確認しましょう。",
      "어얼둬쓰(ERDOS)·원슬리(Wensli) 등 대형 백화점 정품 매장에서 100% 성분 라벨과 TAX FREE 여부를 확인하고 구매하세요."
    ),
    secondaryExternalUrl: SHOPPING_AFFILIATE_URLS.tripShoppingTours,
    secondaryExternalCta: t4("Suzhou & Hangzhou Guides", "查看苏杭行程与门票", "蘇州・杭州ツアーを見る", "쑤저우·항저우 투어 보기"),
  },
];
