import type { L } from "@/lib/i18n";

/**
 * Chinese names: Ministry of Culture and Tourism public tourism service atlas,
 * https://lyfw.mct.gov.cn/site/special/home
 * Fetched from /api/marker/list with type_id=1,2,3 and province IDs from
 * /json/marker/province/list.json on 2026-12-31.
 * English, Japanese and Korean names are automated translations for discovery;
 * the Chinese originals are authoritative. Hotels have English only; tx()
 * falls back to English for Japanese and Korean.
 * Provincial 5A entries total 359 because Hukou Waterfall appears in two provinces;
 * the source's national unique total is 358.
 */
export const mctProvinceLists: Record<string, Record<"a5" | "resorts" | "hotels", L[]>> = {
  "北京": {
    "a5": [
      {
        "zh": "故宫博物院",
        "en": "National Palace Museum",
        "ja": "国立故宮博物院",
        "ko": "국립고궁박물원"
      },
      {
        "zh": "北京（通州）大运河文化旅游景区",
        "en": "Beijing (Tongzhou) Grand Canal Cultural Tourism Scenic Area",
        "ja": "北京（通州）大運河文化観光風景区",
        "ko": "베이징(퉁저우) 대운하 문화 관광 풍경명승구"
      },
      {
        "zh": "天坛公园",
        "en": "Temple of Heaven Park",
        "ja": "天壇公園",
        "ko": "천단 공원"
      },
      {
        "zh": "颐和园",
        "en": "summer palace",
        "ja": "夏の宮殿",
        "ko": "여름 궁전"
      },
      {
        "zh": "八达岭—慕田峪长城旅游区",
        "en": "Badaling-Mutianyu Great Wall Tourist Area",
        "ja": "八達嶺・慕田峪長城観光区",
        "ko": "팔달령-무티엔위 만리장성 관광지"
      },
      {
        "zh": "明十三陵景区",
        "en": "Ming Tombs Scenic Area",
        "ja": "明の十三陵風景区",
        "ko": "명나라 무덤 풍경구"
      },
      {
        "zh": "恭王府景区",
        "en": "Prince Gong's Mansion Scenic Area",
        "ja": "恭王邸景勝地",
        "ko": "공왕저택 풍경구"
      },
      {
        "zh": "北京奥林匹克公园",
        "en": "Beijing Olympic Park",
        "ja": "北京オリンピック公園",
        "ko": "베이징 올림픽 공원"
      },
      {
        "zh": "圆明园遗址公园景区",
        "en": "Yuanmingyuan Ruins Park Scenic Area",
        "ja": "円明園遺跡公園風景区",
        "ko": "원명원 유적지 공원 풍경구"
      }
    ],
    "resorts": [
      {
        "zh": "密云古北水镇国际休闲旅游度假区 ",
        "en": "Miyun Gubei Water Town International Leisure Tourism Resort",
        "ja": "密雲古北水鎮国際レジャー観光リゾート",
        "ko": "미운고북수진 국제레저관광리조트"
      }
    ],
    "hotels": [
      {
        "zh": "北京厦航嘉年华酒店",
        "en": "Beijing Xiamen Airlines Carnival Hotel"
      },
      {
        "zh": "北京延庆万豪酒店",
        "en": "Beijing Marriott Hotel Yanqing"
      },
      {
        "zh": "北京金隅八达岭皇冠假日酒店",
        "en": "Crowne Plaza Beijing Jinyu Badaling"
      },
      {
        "zh": "北京国贸大酒店",
        "en": "Beijing Guomao Hotel"
      },
      {
        "zh": "北京东方君悦大酒店",
        "en": "Grand Hyatt Beijing"
      },
      {
        "zh": "鹏润国际大酒店",
        "en": "Pengrun International Hotel"
      },
      {
        "zh": "首都大酒店",
        "en": "Capital Hotel"
      },
      {
        "zh": "西苑饭店",
        "en": "Xiyuan Hotel"
      },
      {
        "zh": "西国贸大酒店",
        "en": "West China World Hotel"
      },
      {
        "zh": "王府饭店",
        "en": "Wangfu Hotel"
      },
      {
        "zh": "昆仑饭店",
        "en": "Kunlun Hotel"
      },
      {
        "zh": "新云南皇冠假日酒店",
        "en": "New Yunnan Crowne Plaza Hotel"
      },
      {
        "zh": "北大博雅国际酒店",
        "en": "Beida Boya International Hotel"
      },
      {
        "zh": "北京香格里拉饭店",
        "en": "Shangri-La Hotel, Beijing"
      },
      {
        "zh": "北京饭店",
        "en": "Beijing Hotel"
      },
      {
        "zh": "北京长富宫饭店",
        "en": "Beijing Changfu Palace Hotel"
      },
      {
        "zh": "北京金隅喜来登酒店",
        "en": "Sheraton Beijing Jinyu Hotel"
      },
      {
        "zh": "北京金融街丽思卡尔顿酒店",
        "en": "The Ritz-Carlton, Beijing Financial Street"
      },
      {
        "zh": "北京威斯汀酒店",
        "en": "The Westin Beijing"
      },
      {
        "zh": "地中海·邻境北京延庆度假村",
        "en": "Mediterranean·Neighborhood Beijing Yanqing Resort"
      },
      {
        "zh": "北京贵宾楼饭店",
        "en": "Beijing VIP Building Hotel"
      },
      {
        "zh": "北京瑞吉酒店",
        "en": "The St. Regis Beijing"
      },
      {
        "zh": "北京燕莎中心有限公司凯宾斯基饭店",
        "en": "Kempinski Hotel Beijing Lufthansa Center Co., Ltd."
      },
      {
        "zh": "北京泰富酒店",
        "en": "Beijing Taifu Hotel"
      },
      {
        "zh": "北京昆泰嘉华酒店",
        "en": "Beijing Kuntai Realm Hotel"
      },
      {
        "zh": "北京日坛宾馆",
        "en": "Beijing Ritan Hotel"
      },
      {
        "zh": "北京新世纪饭店",
        "en": "Beijing New Century Hotel"
      },
      {
        "zh": "北京希尔顿酒店",
        "en": "Beijing Hilton Hotel"
      },
      {
        "zh": "北京富力万丽酒店",
        "en": "Renaissance Beijing R&F Hotel"
      },
      {
        "zh": "北京天伦王朝饭店",
        "en": "Beijing Tianlun Dynasty Hotel"
      },
      {
        "zh": "北京国际饭店",
        "en": "Beijing International Hotel"
      },
      {
        "zh": "北京国宾酒店",
        "en": "Beijing Guobin Hotel"
      },
      {
        "zh": "北京嘉里大酒店",
        "en": "Kerry Hotel Beijing"
      },
      {
        "zh": "北京名人国际大酒店",
        "en": "Beijing Celebrity International Hotel"
      },
      {
        "zh": "北京友谊宾馆贵宾楼",
        "en": "Beijing Friendship Hotel VIP Building"
      },
      {
        "zh": "北京华侨大厦",
        "en": "Beijing Overseas Chinese Building"
      },
      {
        "zh": "北京千禧大酒店",
        "en": "Millennium Hotel Beijing"
      },
      {
        "zh": "北京北辰洲际酒店",
        "en": "InterContinental Beijing Beichen"
      },
      {
        "zh": "北京伯豪瑞廷酒店",
        "en": "Beijing Bohao Ruiting Hotel"
      },
      {
        "zh": "北京京都信苑饭店",
        "en": "Beijing Kyoto Xinyuan Hotel"
      },
      {
        "zh": "北京五洲皇冠国际酒店",
        "en": "Beijing Wuzhou Crown International Hotel"
      },
      {
        "zh": "北京丰大国际大酒店",
        "en": "Beijing Fengda International Hotel"
      },
      {
        "zh": "北京中航泊悦酒店",
        "en": "Beijing AVIC Boyue Hotel"
      },
      {
        "zh": "北京中奥马哥孛罗大酒店",
        "en": "Marco Polo Hotel Beijing"
      },
      {
        "zh": "北京中关村皇冠假日酒店",
        "en": "Crowne Plaza Beijing Zhongguancun"
      },
      {
        "zh": "北京世纪金源大饭店",
        "en": "Beijing Century Jinyuan Hotel"
      },
      {
        "zh": "北京世园凯悦酒店",
        "en": "Hyatt Regency Beijing Expo"
      },
      {
        "zh": "北京万达文华酒店",
        "en": "Wanda Vista Beijing"
      },
      {
        "zh": "人卫酒店",
        "en": "Human Guard Hotel"
      },
      {
        "zh": "丽晶酒店",
        "en": "Regency Hotel"
      },
      {
        "zh": "中国妇女活动中心好苑建国酒店",
        "en": "China Women's Activity Center Haoyuan Jianguo Hotel"
      },
      {
        "zh": "中国大饭店",
        "en": "China World Hotel"
      }
    ]
  },
  "天津": {
    "a5": [
      {
        "zh": "天津古文化街旅游区（津门故里）",
        "en": "Tianjin Ancient Culture Street Tourist Area (Jinmen Hometown)",
        "ja": "天津古文化街観光区（金門故郷）",
        "ko": "천진고문화거리 관광지(진먼 고향)"
      },
      {
        "zh": "盘山风景名胜区",
        "en": "Panshan Scenic Area",
        "ja": "盤山風景区",
        "ko": "판산 풍경구"
      }
    ],
    "resorts": [],
    "hotels": [
      {
        "zh": "丽思卡尔顿酒店",
        "en": "The Ritz-Carlton"
      },
      {
        "zh": "海航天津中心唐拉雅秀酒店",
        "en": "Tangla Hotel Haitianjin Center"
      },
      {
        "zh": "万丽天津宾馆",
        "en": "Renaissance Tianjin Hotel"
      },
      {
        "zh": "天津亿豪山水郡国际度假酒店",
        "en": "Tianjin Yihao Shanshuijun International Resort Hotel"
      },
      {
        "zh": "天津万丽泰达酒店",
        "en": "Renaissance Tianjin TEDA Hotel"
      },
      {
        "zh": "天津金皇大酒店",
        "en": "Tianjin Golden Emperor Hotel"
      },
      {
        "zh": "天津泰达精选酒店",
        "en": "Tianjin Teda Select Hotel"
      }
    ]
  },
  "河北": {
    "a5": [
      {
        "zh": "衡水市衡水湖旅游景区",
        "en": "Hengshui Lake tourist attraction in Hengshui City",
        "ja": "衡水市の衡水湖観光名所",
        "ko": "헝수이시 헝수이호 관광명소"
      },
      {
        "zh": "唐山市南湖·开滦旅游景区",
        "en": "Tangshan City Nanhu Kailuan Tourist Area",
        "ja": "唐山市南湖開崙観光区",
        "ko": "탕산시 난후 카일루안 관광 지역"
      },
      {
        "zh": "保定市白洋淀景区",
        "en": "Baoding Baiyangdian Scenic Area",
        "ja": "保定市白陽店風景区",
        "ko": "바오딩 바이양뎬 풍경명승구"
      },
      {
        "zh": "承德市承德避暑山庄及周围寺庙景区",
        "en": "Chengde Summer Resort and surrounding temple scenic spots in Chengde City",
        "ja": "承徳市の承徳避暑地とその周辺の寺院景勝地",
        "ko": "청더 피서지 및 청더시 주변 사찰 명승지"
      },
      {
        "zh": "保定市野三坡景区",
        "en": "Yesanpo Scenic Area, Baoding City",
        "ja": "保定市礼山浦風景区",
        "ko": "예산포 풍경명승구, 바오딩시"
      },
      {
        "zh": "石家庄市西柏坡景区",
        "en": "Xibaipo Scenic Area, Shijiazhuang City",
        "ja": "石家荘市西白埔風景区",
        "ko": "스자좡시 시바이포 풍경명승구"
      },
      {
        "zh": "唐山市清东陵景区",
        "en": "Qing Dong Tomb Scenic Area in Tangshan City",
        "ja": "唐山市青東陵風景区",
        "ko": "탕산시 청동릉 풍경구"
      },
      {
        "zh": "邯郸市娲皇宫景区",
        "en": "Handan City Wa Palace Scenic Area",
        "ja": "邯鄲市倭宮風景区",
        "ko": "한단시 와궁 풍경구"
      },
      {
        "zh": "邯郸市广府古城景区",
        "en": "Guangfu Ancient City Scenic Area, Handan City",
        "ja": "邯鄲市光復古城風景区",
        "ko": "한단시 광푸 고대 도시 풍경구"
      },
      {
        "zh": "保定市白石山景区",
        "en": "Baoding Baishi Mountain Scenic Area",
        "ja": "保定白石山風景区",
        "ko": "보정백석산풍경구"
      },
      {
        "zh": "秦皇岛市山海关景区",
        "en": "Qinhuangdao City Shanhaiguan Scenic Area",
        "ja": "秦皇島市山海関風景区",
        "ko": "친황다오시 산하이관 풍경구"
      },
      {
        "zh": "保定市清西陵景区",
        "en": "Qingxiling Scenic Area in Baoding City",
        "ja": "保定市の清西嶺風景区",
        "ko": "바오딩시 칭시링 풍경명승구"
      },
      {
        "zh": "承德市金山岭长城景区",
        "en": "Chengde City Jinshanling Great Wall Scenic Area",
        "ja": "承徳市金山嶺万里の長城風景区",
        "ko": "청더시 금산령 만리장성 풍경명승구"
      }
    ],
    "resorts": [
      {
        "zh": "秦皇岛市北戴河度假区",
        "en": "Qinhuangdao Beidaihe Resort",
        "ja": "秦皇島北戴河リゾート",
        "ko": "친황다오 베이다이허 리조트"
      },
      {
        "zh": "崇礼冰雪旅游度假区",
        "en": "Chongli Ice and Snow Tourism Resort",
        "ja": "崇礼氷雪観光リゾート",
        "ko": "충리 빙설관광리조트"
      }
    ],
    "hotels": [
      {
        "zh": "崇礼山麓酒店",
        "en": "Chongli Mountain Hotel"
      },
      {
        "zh": "涞源华中假日酒店",
        "en": "Laiyuan Huazhong Holiday Hotel"
      },
      {
        "zh": "崇礼翠云山皇冠假日度假酒店",
        "en": "Crowne Plaza Resort Chongli Cuiyunshan"
      },
      {
        "zh": "河北野生原酒店",
        "en": "Hebei Yeyeyuan Hotel"
      },
      {
        "zh": "滦平庄普酒店有限公司",
        "en": "Luanping Zhuangpu Hotel Co., Ltd."
      },
      {
        "zh": "崇礼云瑧金陵翠云山酒店",
        "en": "Chongli Yunzhen Jinling Cuiyunshan Hotel"
      },
      {
        "zh": "敬业酒店有限公司",
        "en": "Jingye Hotel Co., Ltd."
      },
      {
        "zh": "张家口蓝鲸瑞海酒店",
        "en": "Zhangjiakou Blue Whale Ruihai Hotel"
      },
      {
        "zh": "富龙度假酒店",
        "en": "Fulong Resort Hotel"
      },
      {
        "zh": "张家口云顶大酒店",
        "en": "Zhangjiakou Yunding Hotel"
      },
      {
        "zh": "承德嘉和国际饭店",
        "en": "Chengde Jiahe International Hotel"
      },
      {
        "zh": "辛集市皮都大酒店",
        "en": "Xinji Pidu Hotel"
      },
      {
        "zh": "石家庄万达洲际酒店",
        "en": "Wanda Intercontinental Hotel Shijiazhuang"
      },
      {
        "zh": "邢台万峰大酒店",
        "en": "Xingtai Wanfeng Hotel"
      },
      {
        "zh": "武安财富国际酒店",
        "en": "Wu'an Fortune International Hotel"
      },
      {
        "zh": "廊坊阿尔卡迪亚国际酒店",
        "en": "Langfang Arcadia International Hotel"
      },
      {
        "zh": "秦皇国际大酒店",
        "en": "Qinhuang International Hotel"
      },
      {
        "zh": "沧州阿尔卡迪亚国际酒店",
        "en": "Cangzhou Arcadia International Hotel"
      },
      {
        "zh": "金狮国际酒店",
        "en": "Golden Lion International Hotel"
      },
      {
        "zh": "秀兰饭店",
        "en": "Xiulan Hotel"
      },
      {
        "zh": "保定电谷酒店",
        "en": "Baoding Electric Valley Hotel"
      },
      {
        "zh": "福成国际大酒店",
        "en": "Fucheng International Hotel"
      },
      {
        "zh": "河北卓正国际酒店",
        "en": "Hebei Zhuozheng International Hotel"
      },
      {
        "zh": "保定星光国际商务酒店",
        "en": "Baoding Starlight International Business Hotel"
      },
      {
        "zh": "石家庄云瑧金陵世贸广场酒店",
        "en": "Shijiazhuang Yunzhen Jinling World Trade Plaza Hotel"
      },
      {
        "zh": "河北云臻世纪大饭店有限公司",
        "en": "Hebei Yunzhen Century Hotel Co., Ltd."
      }
    ]
  },
  "山西": {
    "a5": [
      {
        "zh": "太原市晋祠天龙山景区",
        "en": "Jinci Tianlong Mountain Scenic Area, Taiyuan City",
        "ja": "太原市金慈天龍山風景区",
        "ko": "타이위안시 금치천룡산 풍경명승구"
      },
      {
        "zh": "晋中市乔家大院景区",
        "en": "Jinzhong City Qiao Family Courtyard Scenic Area",
        "ja": "晋中市橋家中庭風景区",
        "ko": "Jinzhong City Qiao Family Courtyard Scenic Area"
      },
      {
        "zh": "黄河壶口瀑布旅游区(陕西省延安市·山西省临汾市)",
        "en": "Yellow River Hukou Waterfall Tourist Area (Yan'an City, Shaanxi Province, Linfen City, Shanxi Province)",
        "ja": "黄河湖口瀑布観光区（陝西省延安市、山西省臨汾市）",
        "ko": "황하후커우폭포 관광지(산시성 옌안시, 산시성 린펀시)"
      },
      {
        "zh": "长治市太行山大峡谷八泉峡景区",
        "en": "Changzhi City Taihang Mountain Grand Canyon Baquan Gorge Scenic Area",
        "ja": "長治市太行山グランドキャニオン八泉峡風景区",
        "ko": "창즈시 태항산 대협곡 팔천협 풍경명승구"
      },
      {
        "zh": "大同市云冈石窟景区",
        "en": "Yungang Grottoes Scenic Area in Datong City",
        "ja": "大同市雲崗石窟景勝地",
        "ko": "대동시 운강석굴 관광지"
      },
      {
        "zh": "忻州市五台山风景名胜区",
        "en": "Xinzhou City Wutai Mountain Scenic Area",
        "ja": "新州市五台山風景区",
        "ko": "신저우시 우타이산 풍경명승구"
      },
      {
        "zh": "晋城市皇城相府生态文化旅游区",
        "en": "Jincheng Imperial City Xiangfu Ecological Cultural Tourism Zone",
        "ja": "金城帝城香府生態文化観光区",
        "ko": "진청 황성 샹푸 생태문화관광구"
      },
      {
        "zh": "晋中市绵山风景区",
        "en": "Jinzhong City Mianshan Scenic Area",
        "ja": "晋中市綿山風景区",
        "ko": "진중시 면산 풍경구"
      },
      {
        "zh": "晋中市平遥古城景区",
        "en": "Jinzhong City Pingyao Ancient City Scenic Area",
        "ja": "晋中市平遥古城風景区",
        "ko": "진중시 핑야오 고대 도시 풍경명승구"
      },
      {
        "zh": "忻州市雁门关景区",
        "en": "Yanmenguan Scenic Area, Xinzhou City",
        "ja": "忻州市塩門関風景区",
        "ko": "옌먼관 풍경구, 신저우시"
      },
      {
        "zh": "临汾市洪洞大槐树寻根祭祖园旅游景区",
        "en": "Linfen City Hongdong Big Locust Tree Root-seeking Ancestral Worship Garden Tourist Scenic Area",
        "ja": "臨汾市紅東大イナゴの木根を求める先祖崇拝園観光風景区",
        "ko": "린펀시 홍동대메뚜기나무뿌리찾기 조상숭배원 관광풍경구"
      },
      {
        "zh": "临汾市云丘山景区",
        "en": "Linfen City Yunqiu Mountain Scenic Area",
        "ja": "臨汾市雲丘山風景区",
        "ko": "Linfen City Yunqiu Mountain Scenic Area"
      }
    ],
    "resorts": [
      {
        "zh": "晋城太行锡崖沟旅游度假区 ",
        "en": "Jincheng Taihang Xiyagou Tourist Resort",
        "ja": "金城太行西雅溝観光リゾート",
        "ko": "진청 타이항 시아거우 투어리스트 리조트"
      }
    ],
    "hotels": [
      {
        "zh": "山西潇河新城万达锦华酒店",
        "en": "Shanxi Xiaohe New Town Wanda Jinhua Hotel"
      },
      {
        "zh": "阳城县美韵花园大酒店",
        "en": "Yangcheng County Meiyun Garden Hotel"
      },
      {
        "zh": "大同市金地豪生大酒店",
        "en": "Datong Gemdale Howard Johnson Hotel"
      },
      {
        "zh": "环城凯斯顿酒店",
        "en": "Keston Hotel Ring City"
      },
      {
        "zh": "山西万豪美悦国际酒店",
        "en": "Shanxi Marriott Meiyue International Hotel"
      },
      {
        "zh": "宏源国际饭店",
        "en": "Hongyuan International Hotel"
      },
      {
        "zh": "朔州万通源大酒店",
        "en": "Shuozhou Wantongyuan Hotel"
      },
      {
        "zh": "东明国际大酒店",
        "en": "Dongming International Hotel"
      },
      {
        "zh": "长治益东国际酒店",
        "en": "Changzhi Yidong International Hotel"
      },
      {
        "zh": "丽华大酒店",
        "en": "Lihua Hotel"
      },
      {
        "zh": "山西晋祠宾馆",
        "en": "Shanxi Jinci Hotel"
      },
      {
        "zh": "山西国贸大饭店",
        "en": "Shanxi International Trade Hotel"
      }
    ]
  },
  "内蒙古": {
    "a5": [
      {
        "zh": "呼和浩特市老牛湾黄河大峡谷旅游区",
        "en": "Laoniuwan Yellow River Grand Canyon Tourist Area, Hohhot City",
        "ja": "フフホト市老牛湾黄河大峡谷観光地",
        "ko": "Laoniuwan Yellow River Grand Canyon Tourist Area, 후허하오터시"
      },
      {
        "zh": "呼伦贝尔市呼伦贝尔大草原·莫尔格勒河景区",
        "en": "Hulunbuir City Hulunbuir Prairie Morgele River Scenic Area",
        "ja": "呼倫貝爾市 呼倫貝爾草原モルゲレ川景勝地",
        "ko": "후룬베이얼시 후룬베이얼 초원 모르겔레 강 풍경명승구"
      },
      {
        "zh": "鄂尔多斯市响沙湾旅游景区",
        "en": "Ordos City Xiangshawan Tourist Area",
        "ja": "オルドス市香沙湾観光区",
        "ko": "오르도스 시티 샹샤완 관광 지역"
      },
      {
        "zh": "呼伦贝尔市中俄边境旅游区",
        "en": "Hulunbuir City Sino-Russian Border Tourist Area",
        "ja": "呼倫貝爾市中露国境観光地",
        "ko": "후룬베이얼시 중러 국경 관광 지역"
      },
      {
        "zh": "鄂尔多斯市成吉思汗陵旅游区",
        "en": "Ordos City Genghis Khan Mausoleum Tourist Area",
        "ja": "オルドス市チンギスハーン廟観光地",
        "ko": "오르도스 시티 징기스칸 묘소 관광지"
      },
      {
        "zh": "兴安盟阿尔山-柴河旅游景区",
        "en": "Xing'an League Aershan-Chaihe Tourist Area",
        "ja": "興安連盟阿爾山・柴河観光区",
        "ko": "싱안 리그 Aershan-Chaihe 관광 지역"
      },
      {
        "zh": "赤峰市阿斯哈图石林景区",
        "en": "Chifeng City Ashatu Stone Forest Scenic Area",
        "ja": "赤峰市阿沙頭石林風景区",
        "ko": "츠펑시 아샤투 석림 풍경명승구"
      },
      {
        "zh": "阿拉善盟胡杨林旅游区",
        "en": "Alxa League Populus euphratica tourist area",
        "ja": "アルクサ リーグ ポプルス ユーフラティカ観光エリア",
        "ko": "Alxa 리그 Populus euphratica 관광 지역"
      }
    ],
    "resorts": [
      {
        "zh": "兴安盟阿尔山旅游度假区 ",
        "en": "Xing'an League Aershan Tourist Resort",
        "ja": "星安連盟阿爾山観光リゾート",
        "ko": "싱안리그 아얼산 관광리조트"
      }
    ],
    "hotels": [
      {
        "zh": "乌兰察布博源大酒店",
        "en": "Ulanqab Boyuan Hotel"
      },
      {
        "zh": "呼和浩特巨华国际大酒店",
        "en": "Hohhot Juhua International Hotel"
      },
      {
        "zh": "满洲里市友谊宾馆",
        "en": "Manzhouli Friendship Hotel"
      },
      {
        "zh": "兴安盟博源大酒店",
        "en": "Xing'an League Boyuan Hotel"
      },
      {
        "zh": "呼和浩特中心皇冠假日酒店",
        "en": "Crowne Plaza Hohhot City Center"
      },
      {
        "zh": "鄂尔多斯博源豪生大酒店",
        "en": "Ordos Boyuan Howard Johnson Hotel"
      },
      {
        "zh": "内蒙古源源国际酒店",
        "en": "Inner Mongolia Yuanyuan International Hotel"
      },
      {
        "zh": "锡林郭勒元和建国饭店",
        "en": "Xilingol Yuanhe Jianguo Hotel"
      },
      {
        "zh": "香格里拉大酒店（满洲里）",
        "en": "Shangri-La Hotel (Manzhouli)"
      },
      {
        "zh": "喜来登呼和浩特酒店",
        "en": "Sheraton Hohhot Hotel"
      },
      {
        "zh": "包头香格里拉大酒店",
        "en": "Shangri-La Hotel Baotou"
      },
      {
        "zh": "香格里拉大酒店（呼和浩特）",
        "en": "Shangri-La Hotel (Hohhot)"
      },
      {
        "zh": "鄂尔多斯皇冠假日酒店",
        "en": "Crowne Plaza Ordos"
      },
      {
        "zh": "内蒙古饭店",
        "en": "Inner Mongolia Hotel"
      },
      {
        "zh": "内蒙古新城宾馆",
        "en": "Inner Mongolia Xincheng Hotel"
      }
    ]
  },
  "辽宁": {
    "a5": [
      {
        "zh": "本溪市五女山景区",
        "en": "Benxi City Wunv Mountain Scenic Area",
        "ja": "本渓市文武山風景区",
        "ko": "번시시 Wunv Mountain Scenic Area"
      },
      {
        "zh": "沈阳市沈阳植物园",
        "en": "Shenyang Botanical Garden",
        "ja": "瀋陽植物園",
        "ko": "선양 식물원"
      },
      {
        "zh": "大连市老虎滩海洋公园—老虎滩极地馆",
        "en": "Dalian Laohutan Ocean Park—Laohutan Polar Museum",
        "ja": "大連老虎潭海洋公園—老虎潭北極圏博物館",
        "ko": "다롄 라오후탄 해양공원—라오후탄 북극박물관"
      },
      {
        "zh": "大连市金石滩景区",
        "en": "Dalian Jinshitan Scenic Area",
        "ja": "大連金石灘風景区",
        "ko": "다롄 진스탄 풍경구"
      },
      {
        "zh": "本溪市本溪水洞景区",
        "en": "Benxi Water Cave Scenic Area, Benxi City",
        "ja": "本渓市本渓水洞風景区",
        "ko": "번시시 번시수동 풍경명승구"
      },
      {
        "zh": "鞍山市千山景区",
        "en": "Anshan Qianshan Scenic Area",
        "ja": "鞍山前山風景区",
        "ko": "안산 첸산 풍경구"
      },
      {
        "zh": "盘锦市红海滩风景廊道景区",
        "en": "Panjin Red Beach Scenic Corridor Scenic Area",
        "ja": "盤錦紅浜風景回廊風景区",
        "ko": "반진홍해안 풍경명승구"
      }
    ],
    "resorts": [
      {
        "zh": "大连长山群岛旅游度假区 ",
        "en": "Dalian Changshan Islands Tourist Resort",
        "ja": "大連常山諸島観光リゾート",
        "ko": "대련 창산도 관광리조트"
      }
    ],
    "hotels": [
      {
        "zh": "鞍山五环大酒店",
        "en": "Anshan Wuhuan Hotel"
      },
      {
        "zh": "大连日航饭店",
        "en": "Hotel Nikko Dalian"
      },
      {
        "zh": "大连香格里拉酒店",
        "en": "Shangri-La Hotel Dalian"
      },
      {
        "zh": "东戴河佳兆业铂域酒店",
        "en": "Dongdaihe Kaisa Platinum Hotel"
      },
      {
        "zh": "大连万达希尔顿酒店",
        "en": "Dalian Wanda Hilton Hotel"
      },
      {
        "zh": "沈阳北约客维景大酒店",
        "en": "Shenyang Beike Metropark Hotel"
      },
      {
        "zh": "大连新世界酒店",
        "en": "Dalian New World Hotel"
      },
      {
        "zh": "抚顺友谊宾馆",
        "en": "Fushun Friendship Hotel"
      },
      {
        "zh": "本溪富虹国际饭店",
        "en": "Benxi Fuhong International Hotel"
      },
      {
        "zh": "营口金泰珑悦海景大酒店",
        "en": "Yingkou Jintai Longyue Seaview Hotel"
      },
      {
        "zh": "大连中远海运洲际酒店",
        "en": "Dalian COSCO Shipping InterContinental Hotel"
      },
      {
        "zh": "大连酒店投资有限公司泰达柏爵酒店",
        "en": "Dalian Hotel Investment Co., Ltd. TEDA Barge Hotel"
      },
      {
        "zh": "大连凯宾斯基饭店",
        "en": "Kempinski Hotel Dalian"
      },
      {
        "zh": "大连银帆宾馆",
        "en": "Dalian Yinfan Hotel"
      },
      {
        "zh": "辽阳富虹国际饭店",
        "en": "Liaoyang Fuhong International Hotel"
      },
      {
        "zh": "大连富丽华大酒店",
        "en": "Furama Hotel Dalian"
      },
      {
        "zh": "沈阳皇朝万豪酒店",
        "en": "Shenyang Marriott Hotel"
      }
    ]
  },
  "吉林": {
    "a5": [
      {
        "zh": "白城市大安嫩江湾旅游区",
        "en": "Da'Annen River Bay Tourist Area in Baicheng City",
        "ja": "白城市大安江湾観光区",
        "ko": "바이청시 대안강 만 관광구"
      },
      {
        "zh": "松原市前郭查干湖景区",
        "en": "Songyuan City Qianguo Chagan Lake Scenic Area",
        "ja": "松原市乾国茶干湖風景区",
        "ko": "송원시 Qianguo Chagan Lake 풍경명승구"
      },
      {
        "zh": "长春市伪满皇宫博物馆",
        "en": "Changchun Puppet Manchukuo Palace Museum",
        "ja": "長春人形満州国故宮博物館",
        "ko": "장춘 인형극 만주국 고궁 박물관"
      },
      {
        "zh": "延边朝鲜族自治州长白山景区",
        "en": "Yanbian Korean Autonomous Changbai Mountain Scenic Area",
        "ja": "延辺朝鮮族自治区長白山風景区",
        "ko": "연변조선족자치 장백산풍경구"
      },
      {
        "zh": "长春市净月潭景区",
        "en": "Changchun Jingyuetan Scenic Area",
        "ja": "長春浄岳潭風景区",
        "ko": "장춘 징위에탄 풍경구"
      },
      {
        "zh": "长春市长影世纪城景区",
        "en": "Changchun Changchun Film Century City Scenic Area",
        "ja": "長春 長春電影世紀都市風景区",
        "ko": "창춘 창춘 영화 세기 도시 풍경명승구"
      },
      {
        "zh": "延边州六鼎山文化旅游区",
        "en": "Yanbian Prefecture Liuding Mountain Cultural Tourism Area",
        "ja": "延辺県六頭山文化観光区",
        "ko": "연변주 유정산 문화관광지구"
      },
      {
        "zh": "长春市世界雕塑公园景区",
        "en": "Changchun World Sculpture Park Scenic Area",
        "ja": "長春世界彫刻公園風景区",
        "ko": "장춘세계조각공원 풍경명승구"
      },
      {
        "zh": "通化市高句丽文物古迹旅游景区",
        "en": "Tonghua City Goguryeo Cultural Relics and Historic Sites Tourist Area",
        "ja": "通化市高句麗文化財史跡観光地",
        "ko": "통화시 고구려 문화유적 및 유적지 관광지"
      }
    ],
    "resorts": [
      {
        "zh": "长白山华美胜地旅游度假区 ",
        "en": "Changbai Mountain Huamei Resort Tourist Resort",
        "ja": "長白山華美リゾート ツーリスト リゾート",
        "ko": "장백산 화미리조트 관광리조트"
      },
      {
        "zh": "长白山旅游度假区",
        "en": "Changbai Mountain Tourist Resort",
        "ja": "長白山観光リゾート",
        "ko": "장백산관광리조트"
      }
    ],
    "hotels": [
      {
        "zh": "长白山万达锦华度假酒店",
        "en": "Changbaishan Wanda Jinhua Resort Hotel"
      },
      {
        "zh": "长春开元名都大酒店",
        "en": "Changchun Kaiyuan Mingdu Hotel"
      },
      {
        "zh": "长春香格里拉大酒店",
        "en": "Shangri-La Hotel, Changchun"
      }
    ]
  },
  "黑龙江": {
    "a5": [
      {
        "zh": "齐齐哈尔市扎龙生态旅游区",
        "en": "Zhalong Ecological Tourism Zone, Qiqihar City",
        "ja": "チチハル市Zhalong生態観光区",
        "ko": "치치하르시 자롱 생태관광구"
      },
      {
        "zh": "哈尔滨市太阳岛景区",
        "en": "Harbin Sun Island Scenic Area",
        "ja": "ハルビン太陽島風景区",
        "ko": "하얼빈 태양섬 풍경구"
      },
      {
        "zh": "黑河市五大连池景区",
        "en": "Heihe City Wudalianchi Scenic Area",
        "ja": "黒河市五大連池風景区",
        "ko": "헤이허시 오대련지 풍경명승구"
      },
      {
        "zh": "牡丹江市镜泊湖景区",
        "en": "Mudanjiang City Jingbo Lake Scenic Area",
        "ja": "牡丹江市金波湖風景区",
        "ko": "목단강시 징보호 풍경명승구"
      },
      {
        "zh": "伊春市林海奇石景区",
        "en": "Yichun City Linhai Stone Scenic Area",
        "ja": "宜春市臨海石景区",
        "ko": "이춘시 린하이석 풍경구"
      },
      {
        "zh": "大兴安岭地区北极村旅游景区",
        "en": "Arctic Village tourist attraction in Daxinganling area",
        "ja": "大興安嶺エリアの北極村観光名所",
        "ko": "Daxinganling 지역의 북극 마을 관광 명소"
      },
      {
        "zh": "鸡西市虎头旅游景区",
        "en": "Jixi City Hutou Tourist Area",
        "ja": "鶏西市湖頭観光区",
        "ko": "지시시 후터우 관광 지역"
      }
    ],
    "resorts": [
      {
        "zh": "亚布力滑雪旅游度假区",
        "en": "Yabuli Ski Resort",
        "ja": "ヤブリ スキー リゾート",
        "ko": "야부리 스키 리조트"
      }
    ],
    "hotels": [
      {
        "zh": "鹤岗龙运大酒店",
        "en": "Hegang Longyun Hotel"
      },
      {
        "zh": "鸡西龙城花园饭店",
        "en": "Jixi Longcheng Garden Hotel"
      },
      {
        "zh": "牡丹江市夏威夷国际大酒店",
        "en": "Mudanjiang Hawaii International Hotel"
      },
      {
        "zh": "大庆富力喜来登酒店",
        "en": "Sheraton Daqing Hotel"
      },
      {
        "zh": "哈尔滨香格里拉大酒店",
        "en": "Shangri-La Hotel Harbin"
      },
      {
        "zh": "哈尔滨索菲特大酒店",
        "en": "Sofitel Harbin"
      }
    ]
  },
  "上海": {
    "a5": [
      {
        "zh": "西沙明珠湖景区",
        "en": "Xisha Pearl Lake Scenic Area",
        "ja": "西沙珠湖風景区",
        "ko": "시사주호풍경구"
      },
      {
        "zh": "上海野生动物园",
        "en": "Shanghai Wildlife Park",
        "ja": "上海野生動物園",
        "ko": "상하이 야생동물 공원"
      },
      {
        "zh": "东方明珠广播电视塔",
        "en": "Oriental Pearl TV Tower",
        "ja": "東方明珠テレビ塔",
        "ko": "동방명주 TV타워"
      },
      {
        "zh": "上海科技馆",
        "en": "Shanghai Science and Technology Museum",
        "ja": "上海科学技術館",
        "ko": "상하이 과학 기술 박물관"
      },
      {
        "zh": "中国共产党一大•二大•四大纪念馆景区",
        "en": "The First, Second and Fourth National Congress of the Communist Party of China Memorial Hall Scenic Area",
        "ja": "中国共産党第一回、第二回、第四回全国代表記念館風景区",
        "ko": "중국공산당 제1차, 제2차, 제4차 전국대표대회 기념관 풍경구"
      }
    ],
    "resorts": [
      {
        "zh": "上海国际旅游度假区",
        "en": "Shanghai International Tourism and Resorts Zone",
        "ja": "上海国際観光リゾート区",
        "ko": "상하이 국제 관광 리조트 지역"
      },
      {
        "zh": "上海佘山国家旅游度假区",
        "en": "Shanghai Sheshan National Tourism Resort",
        "ja": "上海佘山国家観光リゾート",
        "ko": "상하이 서산 국립 관광 리조트"
      }
    ],
    "hotels": [
      {
        "zh": "中谷小南国花园酒店",
        "en": "Zhonggu Xiaonanguo Garden Hotel"
      },
      {
        "zh": "上海绿瘦酒店",
        "en": "Shanghai Green Slim Hotel"
      },
      {
        "zh": "上海康莱德酒店",
        "en": "Conrad Shanghai"
      },
      {
        "zh": "上海南新雅皇冠假日酒店",
        "en": "Crowne Plaza Shanghai Nanxinya"
      },
      {
        "zh": "上海东锦江希尔顿逸林酒店",
        "en": "DoubleTree by Hilton Hotel Shanghai East Jinjiang"
      },
      {
        "zh": "上海波特曼丽思卡尔顿酒店",
        "en": "The Portman Ritz-Carlton, Shanghai"
      },
      {
        "zh": "上海瑞金洲际酒店",
        "en": "InterContinental Shanghai Ruijin Hotel"
      },
      {
        "zh": "上海金陵紫金山大酒店",
        "en": "Shanghai Jinling Purple Mountain Hotel"
      },
      {
        "zh": "上海静安洲际酒店",
        "en": "InterContinental Shanghai Jing'an Hotel"
      },
      {
        "zh": "上海大厦",
        "en": "Shanghai Tower"
      },
      {
        "zh": "上海静安昆仑大酒店",
        "en": "Shanghai Jing'an Kunlun Hotel"
      },
      {
        "zh": "上海新华联索菲特大酒店",
        "en": "Sofitel Shanghai Xinhualian Hotel"
      },
      {
        "zh": "上海皇廷世际酒店",
        "en": "Shanghai Royal Palace Hotel"
      },
      {
        "zh": "上海浦东文华东方酒店",
        "en": "Mandarin Oriental Pudong, Shanghai"
      },
      {
        "zh": "上海柏悦大酒店",
        "en": "Park Hyatt Shanghai"
      },
      {
        "zh": "上海皇廷国际大酒店",
        "en": "Shanghai Huangting International Hotel"
      },
      {
        "zh": "上海朱家角皇家郁金香花园酒店",
        "en": "Shanghai Zhujiajiao Royal Tulip Garden Hotel"
      },
      {
        "zh": "上海喜来登由由酒店",
        "en": "Shanghai Sheraton Youyou Hotel"
      },
      {
        "zh": "上海外滩半岛酒店",
        "en": "The Peninsula Shanghai on the Bund"
      },
      {
        "zh": "上海浦东星河湾酒店",
        "en": "Shanghai Pudong Galaxy Hotel"
      },
      {
        "zh": "上海浦东丽思卡尔顿酒店",
        "en": "The Ritz-Carlton, Pudong, Shanghai"
      },
      {
        "zh": "宏安瑞士大酒店",
        "en": "Swissotel Hong An"
      },
      {
        "zh": "上海大酒店",
        "en": "Shanghai Grand Hotel"
      },
      {
        "zh": "上海龙之梦万丽酒店",
        "en": "Renaissance Shanghai Longemont Hotel"
      },
      {
        "zh": "上海南郊宾馆",
        "en": "Shanghai Nanjiao Hotel"
      },
      {
        "zh": "上海豫园万丽酒店",
        "en": "Renaissance Shanghai Yuyuan Hotel"
      },
      {
        "zh": "上海银星皇冠假日酒店",
        "en": "Crowne Plaza Shanghai Silver Star"
      },
      {
        "zh": "千禧海鸥大酒店",
        "en": "Millennium Seagull Hotel"
      },
      {
        "zh": "上海龙之梦大酒店",
        "en": "Shanghai Longemont Hotel"
      },
      {
        "zh": "上海松江开元名都大酒店",
        "en": "Shanghai Songjiang New Century Grand Hotel"
      },
      {
        "zh": "上海淳大万丽酒店",
        "en": "Renaissance Shanghai Pudong Hotel"
      },
      {
        "zh": "上海新世界丽笙大酒店",
        "en": "Radisson Hotel Shanghai New World"
      },
      {
        "zh": "上海明天广场金威万豪酒店",
        "en": "Shanghai Marriott Hotel Tomorrow Square"
      },
      {
        "zh": "威斯汀大饭店",
        "en": "Westin Grand Hotel"
      },
      {
        "zh": "上海扬子江丽笙精选酒店",
        "en": "Radisson Collection Hotel, Yangtze River, Shanghai"
      },
      {
        "zh": "上海兴国宾馆丽笙精选",
        "en": "Shanghai Xingguo Hotel Radisson Collection"
      },
      {
        "zh": "上海虹桥迎宾馆",
        "en": "Shanghai Hongqiao Guest House"
      },
      {
        "zh": "上海红塔豪华精选酒店",
        "en": "The Hongta Hotel, a Luxury Collection Hotel, Shanghai"
      },
      {
        "zh": "上海虹桥万丽酒店",
        "en": "Renaissance Shanghai Hongqiao Hotel"
      },
      {
        "zh": "上海金茂君悦大酒店",
        "en": "Shanghai Jinmao Grand Hyatt Hotel"
      },
      {
        "zh": "和平饭店",
        "en": "peace hotel"
      },
      {
        "zh": "上海锦江饭店有限公司 ",
        "en": "Shanghai Jin Jiang Hotel Co., Ltd."
      },
      {
        "zh": "上海浦东香格里拉",
        "en": "Shanghai Pudong Shangri-La"
      },
      {
        "zh": "上海锦江汤臣洲际大酒店",
        "en": "Shanghai Jinjiang Tomson InterContinental Hotel"
      },
      {
        "zh": "虹桥锦江大酒店",
        "en": "Hongqiao Jinjiang Hotel"
      },
      {
        "zh": "上海新锦江大酒店",
        "en": "Shanghai New Jinjiang Hotel"
      },
      {
        "zh": "上海华亭宾馆 ",
        "en": "Shanghai Huating Hotel"
      },
      {
        "zh": "花园饭店",
        "en": "Garden Hotel"
      },
      {
        "zh": "上海中油阳光大酒店",
        "en": "Shanghai Zhongyou Sunshine Hotel"
      },
      {
        "zh": "上海东方佘山翰悦阁酒店",
        "en": "Shanghai Oriental Sheshan Hanyuege Hotel"
      },
      {
        "zh": "上海世博洲际酒店",
        "en": "Shanghai World Expo InterContinental Hotel"
      }
    ]
  },
  "江苏": {
    "a5": [
      {
        "zh": "连云港市连岛景区",
        "en": "Liandao Scenic Area, Lianyungang City",
        "ja": "連雲港市連島風景区",
        "ko": "연운항시 연도풍경구"
      },
      {
        "zh": "苏州市金鸡湖旅游区",
        "en": "Suzhou Jinji Lake Tourist Area",
        "ja": "蘇州金鶏湖観光区",
        "ko": "쑤저우 진지호 관광 지역"
      },
      {
        "zh": "南通市濠河风景区",
        "en": "Haohe Scenic Area, Nantong City",
        "ja": "河河風景区、南通市",
        "ko": "난퉁시 하오허 풍경구"
      },
      {
        "zh": "镇江市金山•焦山•北固山风景区",
        "en": "Zhenjiang City Jinshan·Jiaoshan·Beigushan Scenic Area",
        "ja": "鎮江市金山・焦山・北鼓山風景区",
        "ko": "전장시 금산·자오산·베이구산 풍경명승구"
      },
      {
        "zh": "无锡市鼋头渚旅游风景区",
        "en": "Wuxi Yuantouzhu Tourist Scenic Area",
        "ja": "無錫源頭竹観光風景区",
        "ko": "우시 위안터우주 관광풍경구"
      },
      {
        "zh": "苏州市太湖旅游区",
        "en": "Suzhou Taihu Tourist Area",
        "ja": "蘇州太湖観光区",
        "ko": "쑤저우 태호 관광구"
      },
      {
        "zh": "常州市天目湖景区",
        "en": "Changzhou Tianmu Lake Scenic Area",
        "ja": "常州天目湖風景区",
        "ko": "창저우 천무호 풍경명승구"
      },
      {
        "zh": "苏州市沙家浜-虞山尚湖旅游区",
        "en": "Shajiabang-Yushan Shanghu Tourist Area, Suzhou City",
        "ja": "蘇州市沙家邦・玉山上湖観光区",
        "ko": "Shajiabang-Yushan Shanghu Tourist Area, 쑤저우시"
      },
      {
        "zh": "镇江市茅山景区",
        "en": "Maoshan Scenic Area, Zhenjiang City",
        "ja": "鎮江市茂山風景区",
        "ko": "마오산 풍경구, 전장시"
      },
      {
        "zh": "淮安市周恩来故里景区",
        "en": "Zhou Enlai’s Hometown Scenic Area in Huai’an City",
        "ja": "淮安市の周恩来の故郷風景区",
        "ko": "화이안시 저우언라이 고향 풍경명승구"
      },
      {
        "zh": "盐城市中华麋鹿园景区",
        "en": "Yancheng City Chinese Elk Park Scenic Area",
        "ja": "塩城市ヘラジカ公園風景区",
        "ko": "옌청시 중국 엘크 공원 풍경구"
      },
      {
        "zh": "徐州市云龙湖景区",
        "en": "Xuzhou Yunlong Lake Scenic Area",
        "ja": "徐州雲龍湖風景区",
        "ko": "쉬저우 운룡호 풍경명승구"
      },
      {
        "zh": "连云港市花果山景区",
        "en": "Lianyungang Huaguoshan Scenic Area",
        "ja": "連雲港華国山風景区",
        "ko": "연운항 화과산 풍경명승구"
      },
      {
        "zh": "常州市春秋淹城旅游区",
        "en": "Changzhou Chunqiu Yancheng Tourist Area",
        "ja": "常州春秋塩城観光区",
        "ko": "창저우 춘추 옌청 관광 지역"
      },
      {
        "zh": "无锡市惠山古镇景区",
        "en": "Wuxi Huishan Ancient Town Scenic Area",
        "ja": "無錫恵山古鎮風景区",
        "ko": "우시 후이산 고대 마을 풍경구"
      },
      {
        "zh": "宿迁市洪泽湖湿地景区",
        "en": "Hongze Lake Wetland Scenic Area in Suqian City",
        "ja": "宿遷市紅沢湖湿地風景区",
        "ko": "쑤첸시 홍택호 습지 풍경구"
      },
      {
        "zh": "南京市钟山风景名胜区-中山陵园风景区",
        "en": "Nanjing Zhongshan Scenic Area-Zhongshan Cemetery Scenic Area",
        "ja": "南京中山風景区 - 中山墓地風景区",
        "ko": "난징 중산 풍경구-중산 묘지 풍경구"
      },
      {
        "zh": "无锡市中央电视台无锡影视基地三国水浒城景区",
        "en": "Wuxi CCTV Wuxi Film and Television Base Three Kingdoms Water Margin Scenic Area",
        "ja": "無錫CCTV 無錫映画テレビ基地 三国水滸伝風景区",
        "ko": "우시 CCTV 우시 영화 및 텔레비전 기지 삼국지 수호 풍경구"
      },
      {
        "zh": "苏州市苏州园林（拙政园-留园-虎丘）",
        "en": "Suzhou Gardens in Suzhou City (Humble Administrator's Garden-The Lingering Garden-Tiger Hill)",
        "ja": "蘇州市の蘇州園（謙虚な管理者の庭-留園-虎丘）",
        "ko": "쑤저우시 쑤저우 정원(겸손한 관리자 정원-유원-호봉)"
      },
      {
        "zh": "苏州市周庄古镇景区",
        "en": "Zhouzhuang Ancient Town Scenic Area, Suzhou City",
        "ja": "蘇州市周庄古鎮風景区",
        "ko": "쑤저우시 저우좡 고대 마을 풍경구"
      },
      {
        "zh": "无锡市灵山大佛景区",
        "en": "Wuxi Lingshan Giant Buddha Scenic Area",
        "ja": "無錫霊山大仏風景区",
        "ko": "우시 영산 대불 풍경구"
      },
      {
        "zh": "南京市夫子庙-秦淮风光带",
        "en": "Nanjing Confucius Temple-Qinhuai Scenic Belt",
        "ja": "南京孔子廟-秦淮風景区",
        "ko": "난징 공자묘-친화이 관광대"
      },
      {
        "zh": "扬州市瘦西湖风景区",
        "en": "Yangzhou Slender West Lake Scenic Area",
        "ja": "揚州細長い西湖風景区",
        "ko": "양저우 슬림 서호 풍경명승구"
      },
      {
        "zh": "苏州市同里古镇景区",
        "en": "Suzhou Tongli Ancient Town Scenic Area",
        "ja": "蘇州同里古城風景区",
        "ko": "쑤저우 퉁리 고대 마을 풍경구"
      },
      {
        "zh": "常州市环球恐龙城休闲旅游区",
        "en": "Changzhou Universal Dinosaur City Leisure and Tourism Zone",
        "ja": "常州ユニバーサル恐竜都市レジャー観光ゾーン",
        "ko": "창저우 유니버설 공룡 도시 레저 및 관광 지역"
      },
      {
        "zh": "泰州市溱湖旅游景区",
        "en": "Taizhou City Qinhu Tourist Attraction",
        "ja": "台州市秦湖観光名所",
        "ko": "타이저우시 친후 관광명소"
      }
    ],
    "resorts": [
      {
        "zh": "苏州吴江东太湖生态旅游度假区 ",
        "en": "Suzhou Wujiang East Taihu Lake Ecological Tourism Resort",
        "ja": "蘇州呉江東太湖生態観光リゾート",
        "ko": "쑤저우 우장 태호동부 생태관광리조트"
      },
      {
        "zh": "常熟虞山文化旅游度假区 ",
        "en": "Changshu Yushan Cultural Tourism Resort",
        "ja": "常熟玉山文化観光リゾート",
        "ko": "창수 위산 문화 관광 리조트"
      },
      {
        "zh": "宿迁骆马湖旅游度假区",
        "en": "Suqian Luoma Lake Tourist Resort",
        "ja": "宿遷羅馬湖観光リゾート",
        "ko": "쑤첸 루오마 레이크 투어리스트 리조트"
      },
      {
        "zh": "常州太湖湾旅游度假区",
        "en": "Changzhou Taihu Bay Tourist Resort",
        "ja": "常州太湖湾観光リゾート",
        "ko": "창저우 타이후완 관광리조트"
      },
      {
        "zh": "阳澄湖半岛旅游度假区",
        "en": "Yangcheng Lake Peninsula Tourist Resort",
        "ja": "陽澄湖半島観光リゾート",
        "ko": "양청호 반도 관광리조트"
      },
      {
        "zh": "天目湖旅游度假区",
        "en": "Tianmu Lake Tourist Resort",
        "ja": "天目湖観光リゾート",
        "ko": "천무호 관광리조트"
      },
      {
        "zh": "无锡市宜兴阳羡国家旅游度假区",
        "en": "Wuxi Yixing Yangxian National Tourism Resort",
        "ja": "無錫宜興陽県国家観光リゾート",
        "ko": "우시 이싱 양셴 국립 관광 리조트"
      },
      {
        "zh": "汤山温泉旅游度假区",
        "en": "Tangshan Hot Spring Tourist Resort",
        "ja": "唐山温泉観光リゾート",
        "ko": "탕산 온천 관광리조트"
      }
    ],
    "hotels": [
      {
        "zh": "连云港花果山酒店",
        "en": "Lianyungang Huaguoshan Hotel"
      },
      {
        "zh": "南通维景国际大酒店",
        "en": "Nantong Metropark International Hotel"
      },
      {
        "zh": "启东皇冠假日酒店",
        "en": "Crowne Plaza Qidong"
      },
      {
        "zh": "常州市江南明都国际酒店",
        "en": "Changzhou Jiangnan Mingdu International Hotel"
      },
      {
        "zh": "淮安开元名都大酒店",
        "en": "Kaiyuan Mingdu Hotel, Huai'an"
      },
      {
        "zh": "高淳金陵大酒店",
        "en": "Gaochun Jinling Hotel"
      },
      {
        "zh": "启东银洲希尔顿逸林酒店",
        "en": "DoubleTree by Hilton Hotel Qidong Yinzhou"
      },
      {
        "zh": "江苏千鹤湖酒店",
        "en": "Jiangsu Qianhe Lake Hotel"
      },
      {
        "zh": "南京景枫万豪酒店",
        "en": "Nanjing Marriott Hotel Jingfeng"
      },
      {
        "zh": "无锡凯燕置业有限公司城中皇冠假日酒店",
        "en": "Wuxi Kaiyan Real Estate Co., Ltd. City Crowne Plaza Hotel"
      },
      {
        "zh": "南京苏宁钟山高尔夫国际酒店",
        "en": "Nanjing Suning Zhongshan Golf International Hotel"
      },
      {
        "zh": "南京金陵状元楼大酒店",
        "en": "Nanjing Jinling Zhuangyuanlou Hotel"
      },
      {
        "zh": "溧阳宾馆",
        "en": "Liyang Hotel"
      },
      {
        "zh": "江苏国泰南园宾馆",
        "en": "Jiangsu Cathay Nanyuan Hotel"
      },
      {
        "zh": "泓昇苑大酒店",
        "en": "Hongshengyuan Hotel"
      },
      {
        "zh": "扬州西园饭店",
        "en": "Yangzhou Xiyuan Hotel"
      },
      {
        "zh": "无锡富力喜来登酒店",
        "en": "Sheraton Wuxi Hotel"
      },
      {
        "zh": "南京香格里拉大酒店",
        "en": "Shangri-La Hotel, Nanjing"
      },
      {
        "zh": "江苏水中仙东雅国际酒店",
        "en": "Jiangsu Shuixian Dongya International Hotel"
      },
      {
        "zh": "南京阿尔卡迪亚国际酒店",
        "en": "Nanjing Arcadia International Hotel"
      },
      {
        "zh": "无锡日航饭店",
        "en": "Hotel Nikko Wuxi"
      },
      {
        "zh": "海门东恒盛国际大酒店",
        "en": "Haimen East Hengsheng International Hotel"
      },
      {
        "zh": "南京洲际酒店",
        "en": "Intercontinental Hotel Nanjing"
      },
      {
        "zh": "江阴黄嘉喜来登酒店",
        "en": "Sheraton Jiangyin Huangjia Hotel"
      },
      {
        "zh": "江阴桃园山庄大酒店",
        "en": "Jiangyin Taoyuan Villa Hotel"
      },
      {
        "zh": "淮安鼎立国际大酒店",
        "en": "Huai'an Dingli International Hotel"
      },
      {
        "zh": "南京威斯汀大酒店",
        "en": "The Westin Nanjing"
      },
      {
        "zh": "天目湖御水温泉·度假酒店",
        "en": "Tianmu Lake Yushui Hot Spring Resort Hotel"
      },
      {
        "zh": "扬州云鹤金陵大酒店",
        "en": "Yangzhou Yunhe Jinling Hotel"
      },
      {
        "zh": "武进九洲喜来登酒店",
        "en": "Sheraton Wujin Jiuzhou Hotel"
      },
      {
        "zh": "盐城大丰半岛温泉酒店",
        "en": "Yancheng Dafeng Peninsula Hot Spring Hotel"
      },
      {
        "zh": "欧堡利亚大酒店",
        "en": "Obolia Grand Hotel"
      },
      {
        "zh": "常熟裕坤国贸酒店",
        "en": "Changshu Yukun Guomao Hotel"
      },
      {
        "zh": "江苏福如东海温泉大酒店",
        "en": "Jiangsu Fulu Donghai Hot Spring Hotel"
      },
      {
        "zh": "南京明发珍珠泉大酒店",
        "en": "Nanjing Mingfa Pearl Spring Hotel"
      },
      {
        "zh": "苏州金鸡湖凯宾斯基大酒店",
        "en": "Kempinski Hotel Suzhou Jinji Lake"
      },
      {
        "zh": "吴江东恒盛国际大酒店",
        "en": "Wujiangdong Hengsheng International Hotel"
      },
      {
        "zh": "南京中心大酒店",
        "en": "Nanjing Central Hotel"
      },
      {
        "zh": "南京国际会议大酒店",
        "en": "Nanjing International Conference Hotel"
      },
      {
        "zh": "扬州迎宾馆",
        "en": "Yangzhou Guest House"
      },
      {
        "zh": "苏州阳澄湖澜廷度假酒店",
        "en": "Suzhou Yangcheng Lake Landing Resort Hotel"
      },
      {
        "zh": "苏州新城花园酒店",
        "en": "Suzhou Xincheng Garden Hotel"
      },
      {
        "zh": "江苏天目湖宾馆",
        "en": "Jiangsu Tianmu Lake Hotel"
      },
      {
        "zh": "太仓锦江国际酒店",
        "en": "Taicang Jinjiang International Hotel"
      },
      {
        "zh": "江苏驿都金陵大酒店",
        "en": "Jiangsu Yidu Jinling Hotel"
      },
      {
        "zh": "宜兴宾馆",
        "en": "Yixing Hotel"
      },
      {
        "zh": "苏州香格里拉大酒店",
        "en": "Shangri-La Hotel Suzhou"
      },
      {
        "zh": "苏州工业园区金鸡湖大酒店",
        "en": "Suzhou Industrial Park Jinji Lake Hotel"
      },
      {
        "zh": "金陵云台宾馆",
        "en": "Jinling Yuntai Hotel"
      },
      {
        "zh": "南京索菲特银河大酒店",
        "en": "Sofitel Nanjing Galaxy Hotel"
      },
      {
        "zh": "昆山瑞士大酒店",
        "en": "Swissotel Kunshan"
      },
      {
        "zh": "徐州开元名都大酒店",
        "en": "Xuzhou Kaiyuan Mingdu Hotel"
      },
      {
        "zh": "太仓花园酒店",
        "en": "Taicang Garden Hotel"
      },
      {
        "zh": "常州富都VOCO酒店",
        "en": "Changzhou Fudu VOCO Hotel"
      },
      {
        "zh": "苏州同里湖大饭店",
        "en": "Suzhou Tongli Lake Hotel"
      },
      {
        "zh": "张家港华芳金陵国际酒店",
        "en": "Zhangjiagang Huafang Jinling International Hotel"
      },
      {
        "zh": "张家港市馨苑度假村",
        "en": "Zhangjiagang Xinyuan Resort"
      },
      {
        "zh": "无锡湖滨饭店",
        "en": "Wuxi Hubin Hotel"
      },
      {
        "zh": "江苏苏宁环球套房饭店",
        "en": "Jiangsu Suning Universal Suites Hotel"
      },
      {
        "zh": "泰州宾馆",
        "en": "Taizhou Hotel"
      },
      {
        "zh": "张家港国贸酒店",
        "en": "Zhangjiagang Guomao Hotel"
      },
      {
        "zh": "南京玄武饭店",
        "en": "Nanjing Xuanwu Hotel"
      },
      {
        "zh": "古南都饭店",
        "en": "Gunandu Hotel"
      },
      {
        "zh": "南京维景国际大酒店",
        "en": "Nanjing Metropark International Hotel"
      },
      {
        "zh": "无锡太湖饭店",
        "en": "Wuxi Taihu Hotel"
      },
      {
        "zh": "苏州中茵皇冠假日酒店",
        "en": "Crowne Plaza Suzhou Zhongyin"
      },
      {
        "zh": "南京金丝利喜来登酒店",
        "en": "Sheraton Nanjing Kingsley Hotel"
      },
      {
        "zh": "金陵饭店",
        "en": "Jinling Hotel"
      }
    ]
  },
  "浙江": {
    "a5": [
      {
        "zh": "金华市双龙风景旅游区",
        "en": "Jinhua Shuanglong Scenic Tourist Area",
        "ja": "金華双龍風景観光区",
        "ko": "금화쌍용풍경관광지"
      },
      {
        "zh": "丽水市云和梯田景区",
        "en": "Lishui City Yunhe Terraces Scenic Area",
        "ja": "麗水市雲和棚田風景区",
        "ko": "리수이시 운허 테라스 풍경구"
      },
      {
        "zh": "台州市台州府城文化旅游区",
        "en": "Taizhou Fucheng Cultural Tourism Zone",
        "ja": "台州府城文化観光区",
        "ko": "타이저우 푸청 문화관광지구"
      },
      {
        "zh": "宁波市溪口-滕头旅游景区",
        "en": "Ningbo Xikou-Tengtou Tourist Area",
        "ja": "寧波渓口滕頭観光区",
        "ko": "닝보 시커우-텅터우 관광 지역"
      },
      {
        "zh": "嘉兴市乌镇古镇旅游区",
        "en": "Wuzhen Ancient Town Tourist Area, Jiaxing City",
        "ja": "嘉興市烏鎮古鎮観光区",
        "ko": "우진 고대 마을 관광 지역, 자싱시"
      },
      {
        "zh": "金华市横店影视城景区",
        "en": "Jinhua Hengdian Film and Television City Scenic Area",
        "ja": "金華横店映画テレビ城風景区",
        "ko": "진화형전영화도시풍경구"
      },
      {
        "zh": "嘉兴市南湖旅游区",
        "en": "Jiaxing City Nanhu Tourist Area",
        "ja": "嘉興市南湖観光区",
        "ko": "자싱시 난후 관광 지역"
      },
      {
        "zh": "杭州市西溪湿地旅游区",
        "en": "Hangzhou Xixi Wetland Tourism Area",
        "ja": "杭州西渓湿地観光区",
        "ko": "항저우 시시습지 관광지역"
      },
      {
        "zh": "绍兴市鲁迅故里•沈园景区",
        "en": "Shaoxing Lu Xun’s Hometown·Shenyuan Scenic Area",
        "ja": "紹興魯迅の故郷・神源風景区",
        "ko": "소흥루쉰의 고향·선원풍경구"
      },
      {
        "zh": "衢州市根宫佛国文化旅游区",
        "en": "Quzhou City Gengong Buddhist Cultural Tourism Zone",
        "ja": "衢州市玄公仏教文化観光区",
        "ko": "취저우시 근궁불교문화관광지구"
      },
      {
        "zh": "湖州市南浔古镇景区",
        "en": "Nanxun Ancient Town Scenic Area, Huzhou City",
        "ja": "湖州市南浔古鎮風景区",
        "ko": "후저우시 난순고성 풍경명승구"
      },
      {
        "zh": "台州市天台山景区",
        "en": "Taizhou Tiantai Mountain Scenic Area",
        "ja": "台州天台山風景区",
        "ko": "타이저우 톈타이산 풍경명승구"
      },
      {
        "zh": "台州市神仙居景区",
        "en": "Taizhou Shenxianju Scenic Area",
        "ja": "台州神仙居風景区",
        "ko": "타이저우 선셴거 풍경명승구"
      },
      {
        "zh": "嘉兴市西塘古镇旅游景区",
        "en": "Jiaxing City Xitang Ancient Town Tourist Attraction",
        "ja": "嘉興市西塘古鎮観光名所",
        "ko": "가흥시 시탕 고대 마을 관광 명소"
      },
      {
        "zh": "衢州市江郎山•廿八都旅游区",
        "en": "Quzhou City Jianglangshan·Nianbadu Tourist Area",
        "ja": "衢州市江郎山・年八都観光区",
        "ko": "취저우시 장랑산·니엔바도 관광구"
      },
      {
        "zh": "宁波市天一阁•月湖景区",
        "en": "Ningbo Tianyige·Yuehu Scenic Area",
        "ja": "寧波天一閣・岳湖風景区",
        "ko": "닝보 천일거·웨후 관광지"
      },
      {
        "zh": "丽水市缙云仙都景区",
        "en": "Jinyun Xiandu Scenic Area, Lishui City",
        "ja": "麗水市金雲仙都風景区",
        "ko": "리수이시 진윈 셴두 풍경구"
      },
      {
        "zh": "温州市刘伯温故里景区",
        "en": "Liu Bowen's hometown scenic spot in Wenzhou City",
        "ja": "温州市の劉伯文の故郷の景勝地",
        "ko": "원저우시에 있는 Liu Bowen의 고향 명승지"
      },
      {
        "zh": "杭州市杭州西湖风景区",
        "en": "Hangzhou West Lake Scenic Area, Hangzhou City",
        "ja": "杭州西湖風景区、杭州市",
        "ko": "항저우 서호 풍경명승구, 항저우시"
      },
      {
        "zh": "温州市雁荡山风景区",
        "en": "Wenzhou Yandang Mountain Scenic Area",
        "ja": "温州雁蕩山風景区",
        "ko": "원저우 옌당산 풍경명승구"
      },
      {
        "zh": "舟山市普陀山风景区",
        "en": "Putuo Mountain Scenic Area, Zhoushan City",
        "ja": "舟山市普陀山風景区",
        "ko": "푸퉈산 풍경명승구, 저우산시"
      },
      {
        "zh": "杭州市千岛湖风景区",
        "en": "Hangzhou Qiandao Lake Scenic Area",
        "ja": "杭州千島湖風景区",
        "ko": "항저우 첸다오호 풍경명승구"
      }
    ],
    "resorts": [
      {
        "zh": "湖州吴兴西塞山旅游度假区 ",
        "en": "Huzhou Wuxing Xisai Mountain Tourist Resort",
        "ja": "湖州五興西西山観光リゾート",
        "ko": "후저우 우싱 시사이 마운틴 투어리스트 리조트"
      },
      {
        "zh": "泰顺廊桥-氡泉旅游度假区",
        "en": "Taishun Covered Bridge-Radon Spring Tourist Resort",
        "ja": "泰春屋根付き橋-ラドン泉観光地",
        "ko": "태순 덮교-라돈천 관광리조트"
      },
      {
        "zh": "鉴湖旅游度假区 ",
        "en": "Jianhu Tourist Resort",
        "ja": "建湖観光リゾート",
        "ko": "젠후 관광리조트"
      },
      {
        "zh": "淳安千岛湖旅游度假区",
        "en": "Chun'an Qiandao Lake Tourist Resort",
        "ja": "淳安千島湖観光リゾート",
        "ko": "춘안 첸다오호 관광리조트"
      },
      {
        "zh": "德清莫干山国际旅游度假区",
        "en": "Deqing Moganshan International Tourism Resort",
        "ja": "徳清莫干山国際観光リゾート",
        "ko": "더칭 모간산 국제 관광 리조트"
      },
      {
        "zh": "湖州市安吉灵峰旅游度假区",
        "en": "Anji Lingfeng Tourist Resort, Huzhou City",
        "ja": "安吉霊峰観光リゾート (湖州市)",
        "ko": "안지 링펑 관광리조트, 후저우시"
      },
      {
        "zh": "浙江湘湖旅游度假区",
        "en": "Zhejiang Xianghu Tourist Resort",
        "ja": "浙江香湖観光リゾート",
        "ko": "저장 샹후 관광리조트"
      },
      {
        "zh": "太湖旅游度假区",
        "en": "Taihu Tourist Resort",
        "ja": "太湖観光リゾート",
        "ko": "태호 관광리조트"
      },
      {
        "zh": "东钱湖旅游度假区",
        "en": "Dongqian Lake Tourist Resort",
        "ja": "東銭湖観光リゾート",
        "ko": "동천호 관광리조트"
      }
    ],
    "hotels": [
      {
        "zh": "江山东方文岚饭店",
        "en": "Jiangshan Oriental Wenlan Hotel"
      },
      {
        "zh": "衢州温德姆酒店",
        "en": "Wyndham Quzhou"
      },
      {
        "zh": "丽水银泰万豪酒店",
        "en": "Lishui Yintai Marriott Hotel"
      },
      {
        "zh": "国际博览中心酒店",
        "en": "International Expo Center Hotel"
      },
      {
        "zh": "杭州富阳喜来登酒店",
        "en": "Sheraton Hangzhou Fuyang Hotel"
      },
      {
        "zh": "宁波杭州湾凯悦酒店",
        "en": "Hyatt Regency Ningbo Hangzhou Bay"
      },
      {
        "zh": "兰溪万固开元名都大酒店",
        "en": "Lanxi Wangu New Century Hotel"
      },
      {
        "zh": "西娜君澜大饭店",
        "en": "Xina Narada Hotel"
      },
      {
        "zh": "诸暨大酒店",
        "en": "Zhuji Hotel"
      },
      {
        "zh": "嘉善云澜湾泓璟四季酒店",
        "en": "Jiashan Yunlan Bay Hongjing Four Seasons Hotel"
      },
      {
        "zh": "景宁畲乡鸿宾大酒店",
        "en": "Jingning Shexiang Hongbin Hotel"
      },
      {
        "zh": "缙云宝廷酒店",
        "en": "Jinyun Baoting Hotel"
      },
      {
        "zh": "开化东方文岚饭店",
        "en": "Kaihua Oriental Wenlan Hotel"
      },
      {
        "zh": "宁波港城华邑酒店",
        "en": "HUALUXE Hotel Ningbo Harbor City"
      },
      {
        "zh": "平湖卓越铂尔曼酒店",
        "en": "Pullman Pinghu Excellence"
      },
      {
        "zh": "浙江龙游东方文岚饭店",
        "en": "Zhejiang Longyou Oriental Wenlan Hotel"
      },
      {
        "zh": "方远台州大饭店",
        "en": "Fangyuan Taizhou Hotel"
      },
      {
        "zh": "丽水万地温德姆至尊酒店",
        "en": "Wyndham Grand Yeosu"
      },
      {
        "zh": "遂昌汤公雷迪森广场酒店",
        "en": "Suichang Tanggong Radisson Plaza Hotel"
      },
      {
        "zh": "江山海外海皇冠大酒店",
        "en": "Jiangshan Haihaihai Crown Hotel"
      },
      {
        "zh": "杭州千岛湖明豪国际会议中心",
        "en": "Hangzhou Qiandao Lake Minghao International Conference Center"
      },
      {
        "zh": "温州开元名都大酒店",
        "en": "Wenzhou Kaiyuan Mingdu Hotel"
      },
      {
        "zh": "缙云锦江国际大酒店",
        "en": "Jinyun Jinjiang International Hotel"
      },
      {
        "zh": "景宁天元名悦大酒店",
        "en": "Jingning Tianyuan Mingyue Hotel"
      },
      {
        "zh": "遂昌凯兴开元名都大酒店",
        "en": "Suichang Kaixing Kaiyuan Mingdu Hotel"
      },
      {
        "zh": "开化国际大酒店",
        "en": "Kaihua International Hotel"
      },
      {
        "zh": "杭州英冠温德姆酒店",
        "en": "Wyndham Hangzhou Yingguan Hotel"
      },
      {
        "zh": "长兴开元名都大酒店有限公司",
        "en": "Changxing Kaiyuan Mingdu Hotel Co., Ltd."
      },
      {
        "zh": "江山国际大酒店",
        "en": "Jiangshan International Hotel"
      },
      {
        "zh": "温岭耀达国际大酒店",
        "en": "Wenling Yaoda International Hotel"
      },
      {
        "zh": "江山金陵大酒店有限公司",
        "en": "Jiangshan Jinling Hotel Co., Ltd."
      },
      {
        "zh": "乐淸新聚丰圆大酒店",
        "en": "Leqing Xinju Fengyuan Hotel"
      },
      {
        "zh": "绍兴饭店",
        "en": "Shaoxing Hotel"
      },
      {
        "zh": "丽水东方文廷酒店",
        "en": "Lishui Oriental Wenting Hotel"
      },
      {
        "zh": "台州黄岩耀达酒店有限公司",
        "en": "Taizhou Huangyan Yaoda Hotel Co., Ltd."
      },
      {
        "zh": "温岭国际大酒店",
        "en": "Wenling International Hotel"
      },
      {
        "zh": "湖州南浔花园名都大酒店",
        "en": "Huzhou Nanxun Garden Mingdu Hotel"
      },
      {
        "zh": "杭州千岛湖绿城实业有限公司喜来登度假酒店",
        "en": "Hangzhou Qiandao Lake Greentown Industrial Co., Ltd. Sheraton Resort Hotel"
      },
      {
        "zh": "杭州西溪喜来登度假酒店",
        "en": "Sheraton Hangzhou Xixi Resort"
      },
      {
        "zh": "浙江世贸君澜大饭店",
        "en": "Zhejiang World Trade Grand Hotel"
      },
      {
        "zh": "杭州天元大厦",
        "en": "Hangzhou Tianyuan Building"
      },
      {
        "zh": "余姚阳明温泉山庄",
        "en": "Yuyao Yangming Hot Spring Resort"
      },
      {
        "zh": "诸暨同方豪生大酒店",
        "en": "Zhuji Tongfang Howard Johnson Hotel"
      },
      {
        "zh": "乐清市金鼎大酒店",
        "en": "Yueqing Jinding Hotel"
      },
      {
        "zh": "宁海金海开元名都大酒店",
        "en": "Ninghai Jinhai New Century Grand Hotel"
      },
      {
        "zh": "金银岛国际大酒店",
        "en": "Treasure Island International Hotel"
      },
      {
        "zh": "平湖圣雷克大酒店",
        "en": "Pinghu Sunlake Hotel"
      },
      {
        "zh": "振石大酒店",
        "en": "Zhenshi Hotel"
      },
      {
        "zh": "杭州温德姆至尊豪廷酒店",
        "en": "Wyndham Grand Plaza Royale Hangzhou"
      },
      {
        "zh": "上虞宾馆",
        "en": "Shangyu Hotel"
      },
      {
        "zh": "绍兴咸亨酒店",
        "en": "Shaoxing Xianheng Hotel"
      },
      {
        "zh": "杭州海外海宾馆大酒店",
        "en": "Hangzhou Haiwaihai Hotel"
      },
      {
        "zh": "温州香格里拉大酒店",
        "en": "Shangri-La Hotel Wenzhou"
      },
      {
        "zh": "温州温德姆酒店",
        "en": "Wyndham Hotel Wenzhou"
      },
      {
        "zh": "温州天豪君澜大酒店",
        "en": "Wenzhou Tianhao Narada Hotel"
      },
      {
        "zh": "宁波南苑环球酒店",
        "en": "Ningbo Nanyuan Universal Hotel"
      },
      {
        "zh": "海宁皮都锦江大酒店",
        "en": "Haining Pidu Jinjiang Hotel"
      },
      {
        "zh": "海宁海州大饭店",
        "en": "Haining Haizhou Hotel"
      },
      {
        "zh": "慈溪达蓬山大酒店",
        "en": "Cixi Dapengshan Hotel"
      },
      {
        "zh": "开元宁波九龙湖度假村",
        "en": "Kaiyuan Ningbo Jiulong Lake Resort"
      },
      {
        "zh": "舟山喜来登绿城酒店",
        "en": "Sheraton Zhoushan Greentown Hotel"
      },
      {
        "zh": "绍兴鉴湖大酒店",
        "en": "Shaoxing Jianhu Hotel"
      },
      {
        "zh": "杭州黄龙饭店",
        "en": "Hangzhou Huanglong Hotel"
      },
      {
        "zh": "前湾海悦·首旅南苑酒店",
        "en": "Qianwan Haiyatt·BTG Nanyuan Hotel"
      },
      {
        "zh": "嘉兴阳光雷迪森广场酒店",
        "en": "Jiaxing Sunshine Landison Plaza Hotel"
      },
      {
        "zh": "杭州中都青山湖畔大酒店",
        "en": "Hangzhou Zhongdu Qingshan Lakeside Hotel"
      },
      {
        "zh": "诸暨耀江开元名都大酒店",
        "en": "Zhuji Yaojiang New Century Grand Hotel"
      },
      {
        "zh": "杭州第一大世界酒店",
        "en": "The largest world hotel in Hangzhou"
      },
      {
        "zh": "宁波万豪酒店",
        "en": "Ningbo Marriott Hotel"
      },
      {
        "zh": "宁波象山港国际大酒店",
        "en": "Ningbo Xiangshan Port International Hotel"
      },
      {
        "zh": "宁波石浦半岛酒店",
        "en": "Ningbo Shipu Peninsula Hotel"
      },
      {
        "zh": "良渚君澜度假酒店",
        "en": "Liangzhu Narada Resort Hotel"
      },
      {
        "zh": "义乌锦都酒店",
        "en": "Yiwu Jindu Hotel"
      },
      {
        "zh": "宁波开元名都大酒店",
        "en": "Ningbo New Century Grand Hotel"
      },
      {
        "zh": "富阳国际贸易中心大酒店",
        "en": "Fuyang International Trade Center Hotel"
      },
      {
        "zh": "绍兴开元名都大酒店",
        "en": "Shaoxing Kaiyuan Mingdu Hotel"
      },
      {
        "zh": "杭州中维歌德大酒店有限公司",
        "en": "Hangzhou Zhongwei Goethe Hotel Co., Ltd."
      },
      {
        "zh": "宁波凯洲皇冠假日酒店",
        "en": "Crowne Plaza Ningbo Kaizhou"
      },
      {
        "zh": "宁波东港喜来登酒店",
        "en": "Sheraton Ningbo Donggang Hotel"
      },
      {
        "zh": "宁波大榭国际大酒店",
        "en": "Ningbo Daxie International Hotel"
      },
      {
        "zh": "宁波华侨温德姆至尊豪廷大酒店",
        "en": "Ningbo Overseas Chinese Wyndham Grand Plaza Royale"
      },
      {
        "zh": "余姚宾馆",
        "en": "Yuyao Hotel"
      },
      {
        "zh": "杭州开元名都大酒店",
        "en": "Hangzhou Kaiyuan Mingdu Hotel"
      },
      {
        "zh": "浙江南国大酒店",
        "en": "Zhejiang Nanguo Hotel"
      },
      {
        "zh": "溪口银凤度假村",
        "en": "Xikou Yinfeng Resort"
      },
      {
        "zh": "温州华侨饭店",
        "en": "Wenzhou Overseas Chinese Hotel"
      },
      {
        "zh": "杭州千岛湖开元度假村",
        "en": "Hangzhou Qiandao Lake Kaiyuan Resort"
      },
      {
        "zh": "杭州索菲特西湖大酒店",
        "en": "Sofitel Hangzhou Westlake"
      },
      {
        "zh": "萧山金马饭店",
        "en": "Xiaoshan Golden Horse Hotel"
      },
      {
        "zh": "浙江国际大酒店",
        "en": "Zhejiang International Hotel"
      },
      {
        "zh": "浙江慈溪杭州湾大酒店",
        "en": "Zhejiang Cixi Hangzhou Bay Hotel"
      },
      {
        "zh": "绍兴国际大酒店",
        "en": "Shaoxing International Hotel"
      },
      {
        "zh": "绍兴咸亨大酒店",
        "en": "Shaoxing Xianheng Hotel"
      },
      {
        "zh": "宁波太平洋大酒店",
        "en": "Ningbo Pacific Hotel"
      },
      {
        "zh": "中信宁波国际大酒店",
        "en": "CITIC Ningbo International Hotel"
      },
      {
        "zh": "宁波南苑饭店",
        "en": "Ningbo Nanyuan Hotel"
      },
      {
        "zh": "杭州维景国际大酒店",
        "en": "Hangzhou Metropark International Hotel"
      },
      {
        "zh": "台州耀达国际酒店",
        "en": "Taizhou Yaoda International Hotel"
      },
      {
        "zh": "台州皇冠假日酒店",
        "en": "Crowne Plaza Taizhou"
      }
    ]
  },
  "安徽": {
    "a5": [
      {
        "zh": "滁州市琅琊山景区",
        "en": "Langya Mountain Scenic Area in Chuzhou City",
        "ja": "竹州市萊雅山風景区",
        "ko": "추저우시 랑야산 풍경명승구"
      },
      {
        "zh": "黄山市黄山风景区",
        "en": "Huangshan Scenic Area, Huangshan City",
        "ja": "黄山市の黄山風景区",
        "ko": "황산 풍경구, 황산시"
      },
      {
        "zh": "池州市九华山风景区",
        "en": "Jiuhua Mountain Scenic Area, Chizhou City",
        "ja": "池州市九華山風景区",
        "ko": "Jiuhua Mountain Scenic Area, 츠저우시"
      },
      {
        "zh": "黄山市皖南古村落-西递宏村",
        "en": "Huangshan City Wannan Ancient Village-Xidi Hongcun",
        "ja": "黄山市万南古村-西帝紅村",
        "ko": "황산시 완난 고대 마을-시디홍춘"
      },
      {
        "zh": "安庆市天柱山风景区",
        "en": "Anqing Tianzhu Mountain Scenic Area",
        "ja": "安慶天珠山風景区",
        "ko": "안칭 천주산 풍경명승구"
      },
      {
        "zh": "六安市天堂寨旅游景区",
        "en": "Lu'an Tiantangzhai Tourist Attraction",
        "ja": "魯安天塘寨観光名所",
        "ko": "루안티엔탕자이 관광명소"
      },
      {
        "zh": "宣城市龙川景区",
        "en": "Xuancheng Longchuan Scenic Area",
        "ja": "宣城龍川風景区",
        "ko": "쉬안청 룽촨 풍경구"
      },
      {
        "zh": "阜阳市八里河风景区",
        "en": "Balihe Scenic Area, Fuyang City",
        "ja": "富陽市八里河風景区",
        "ko": "푸양시 발리허 풍경구"
      },
      {
        "zh": "黄山市古徽州文化旅游区",
        "en": "Huangshan Ancient Huizhou Cultural Tourism Zone",
        "ja": "黄山古恵州文化観光区",
        "ko": "황산 고대 후이저우 문화 관광 지역"
      },
      {
        "zh": "合肥市三河古镇景区",
        "en": "Hefei Sanhe Ancient Town Scenic Area",
        "ja": "合肥三河古城風景区",
        "ko": "허페이 산허 고대 마을 풍경구"
      },
      {
        "zh": "芜湖市方特旅游区",
        "en": "Wuhu Fangte Tourist Area",
        "ja": "蕪湖方特観光区",
        "ko": "우후팡테 관광구"
      },
      {
        "zh": "六安市万佛湖风景区",
        "en": "Lu'an City Wanfo Lake Scenic Area",
        "ja": "魯安市万佛湖風景区",
        "ko": "루안시 완포호 풍경구"
      },
      {
        "zh": "马鞍山市长江采石矶文化生态旅游区",
        "en": "Maanshan Changjiang Caishiji Cultural and Ecological Tourism Zone",
        "ja": "馬鞍山長江蔡石寺文化生態観光区",
        "ko": "Maanshan Changjiang Caishiji 문화 및 생태 관광 지역"
      }
    ],
    "resorts": [
      {
        "zh": "黄山黟县国际乡村旅游度假区 ",
        "en": "Huangshan Yi County International Rural Tourism Resort",
        "ja": "黄山イ県国際農村観光リゾート",
        "ko": "황산 이현 국제 농촌 관광 리조트"
      },
      {
        "zh": "合肥市巢湖半汤温泉养生度假区",
        "en": "Hefei Chaohu Bantang Hot Spring Health Resort",
        "ja": "合肥巣湖バンタン温泉健康リゾート",
        "ko": "허페이 차오후 반탕 온천 헬스 리조트"
      }
    ],
    "hotels": [
      {
        "zh": "广德开元名都酒店",
        "en": "Guangde New Century Hotel"
      },
      {
        "zh": "马鞍山富力万达嘉华酒店",
        "en": "Ma'anshan Wanda Realm Hotel"
      },
      {
        "zh": "天长荣誉国际酒店",
        "en": "Tianchang Honor International Hotel"
      },
      {
        "zh": "青阳四季永逸大酒店",
        "en": "Qingyang Four Seasons Yongyi Hotel"
      },
      {
        "zh": "合肥泓瑞金陵大酒店 ",
        "en": "Hefei Hongrui Jinling Hotel"
      },
      {
        "zh": "芜湖金鹰尚美酒店",
        "en": "Wuhu Golden Eagle Summit Hotel"
      },
      {
        "zh": "安徽建工新时代大酒店（蚌埠店）",
        "en": "Anhui Jiangong New Era Hotel (Bengbu Branch)"
      },
      {
        "zh": "宿州国际大酒店",
        "en": "Suzhou International Hotel"
      },
      {
        "zh": "阜阳天筑豪生大酒店",
        "en": "Fuyang Tianzhu Howard Johnson Hotel"
      },
      {
        "zh": "黄山新华联豪生大酒店",
        "en": "Huangshan Xinhualian Howard Johnson Hotel"
      },
      {
        "zh": "高速安高开元国际大酒店",
        "en": "High-speed Angao Kaiyuan International Hotel"
      },
      {
        "zh": "合肥新站利港喜来登酒店",
        "en": "Sheraton Hefei Xinzhan Hotel"
      },
      {
        "zh": "亳州宾馆",
        "en": "Bozhou Hotel"
      },
      {
        "zh": "合肥威斯汀酒店",
        "en": "The Westin Hefei"
      },
      {
        "zh": "安徽世纪金源大饭店",
        "en": "Anhui Century Jinyuan Hotel"
      },
      {
        "zh": "安徽长江国际酒店",
        "en": "Anhui Yangtze International Hotel"
      },
      {
        "zh": "马鞍山海外海大酒店",
        "en": "Ma'anshan Overseas Hotel"
      },
      {
        "zh": "合肥两淮天鹅湖大酒店",
        "en": "Hefei Lianghuai Swan Lake Hotel"
      },
      {
        "zh": "安徽皖西宾馆",
        "en": "Anhui Wanxi Hotel"
      },
      {
        "zh": "黄山香茗披云酒店",
        "en": "Huangshan Xiangming Piyun Hotel"
      },
      {
        "zh": "淮北口子国际大酒店",
        "en": "Huaibei Kouzi International Hotel"
      },
      {
        "zh": "黄山国际大酒店",
        "en": "Huangshan International Hotel"
      },
      {
        "zh": "合肥元一希尔顿酒店",
        "en": "Hilton Hefei Yuanyi Hotel"
      },
      {
        "zh": "天鹅湖大酒店",
        "en": "Swan Lake Hotel"
      },
      {
        "zh": "黄山松柏高尔夫乡村俱乐部",
        "en": "Huangshan Songbai Golf and Country Club"
      },
      {
        "zh": "外商国际俱乐部酒店",
        "en": "Foreign Business International Club Hotel"
      },
      {
        "zh": "合肥古井假日酒店",
        "en": "Holiday Inn Hefei Gujing"
      }
    ]
  },
  "福建": {
    "a5": [
      {
        "zh": "龙岩市冠豸山景区",
        "en": "Longyan City Guanzhishan Scenic Area",
        "ja": "龍岩市関芝山風景区",
        "ko": "룽옌시 관지산 풍경구"
      },
      {
        "zh": "厦门市厦门园林植物园景区",
        "en": "Xiamen Garden and Botanical Garden Scenic Area, Xiamen City",
        "ja": "廈門市花园および植物園風景区",
        "ko": "샤먼 정원 및 식물원 풍경구, 샤먼시"
      },
      {
        "zh": "厦门市鼓浪屿风景名胜区",
        "en": "Xiamen Gulangyu Scenic Area",
        "ja": "廈門鼓浪嶼風景区",
        "ko": "샤먼 구랑위 풍경구"
      },
      {
        "zh": "南平市武夷山风景名胜区",
        "en": "Nanping Wuyishan Scenic Area",
        "ja": "南平武夷山風景区",
        "ko": "난핑 무이산 풍경구"
      },
      {
        "zh": "三明市泰宁风景旅游区",
        "en": "Taining Scenic Tourist Area, Sanming City",
        "ja": "三明市泰寧風景観光地",
        "ko": "싼밍시 태녕풍경관광구"
      },
      {
        "zh": "福建土楼（永定•南靖）旅游景区",
        "en": "Fujian Tulou (Yongding·Nanjing) tourist attractions",
        "ja": "福建土楼（永定・南京）の観光スポット",
        "ko": "복건 토루(용딩·난징) 관광명소"
      },
      {
        "zh": "宁德市（白水洋•鸳鸯溪）旅游景区",
        "en": "Ningde City (Baishuiyang·Yuanyang River) tourist attractions",
        "ja": "寧徳市（白水陽・元陽江）の観光スポット",
        "ko": "닝더시(백수양·원양강) 관광명소"
      },
      {
        "zh": "泉州市清源山风景名胜区",
        "en": "Quanzhou Qingyuan Mountain Scenic Area",
        "ja": "泉州清源山風景区",
        "ko": "취안저우 칭위안산 풍경명승구"
      },
      {
        "zh": "宁德市太姥山旅游区",
        "en": "Ningde Taimu Mountain Tourist Area",
        "ja": "寧徳太目山観光区",
        "ko": "닝더 타이무산 관광지역"
      },
      {
        "zh": "福州市三坊七巷景区",
        "en": "Fuzhou City Three Lanes and Seven Alleys Scenic Area",
        "ja": "福州市三車七路風景区",
        "ko": "푸저우시 3차선 및 7개 골목 풍경구"
      },
      {
        "zh": "龙岩市古田旅游区",
        "en": "Gutian Tourist Area, Longyan City",
        "ja": "龍岩市古田観光区",
        "ko": "룽옌시 구텐 관광구"
      },
      {
        "zh": "莆田市湄洲岛妈祖文化旅游区",
        "en": "Putian City Meizhou Island Mazu Cultural Tourism Area",
        "ja": "莆田市梅州島媽祖文化観光区",
        "ko": "푸텐시 메이저우다오 마조 문화 관광 지역"
      }
    ],
    "resorts": [
      {
        "zh": "福州市鼓岭旅游度假区",
        "en": "Fuzhou Guling Tourist Resort",
        "ja": "福州古陵観光リゾート",
        "ko": "푸저우 고링 투어리스트 리조트"
      }
    ],
    "hotels": [
      {
        "zh": "龙岩冠豸君澜度假酒店",
        "en": "Longyan Guanzhi Narada Resort Hotel"
      },
      {
        "zh": "福州聚春园会展酒店",
        "en": "Fuzhou Juchunyuan Exhibition Hotel"
      },
      {
        "zh": "平潭温德姆酒店",
        "en": "Wyndham Pingtan"
      },
      {
        "zh": "厦门集美海景皇冠假日酒店",
        "en": "Crowne Plaza Xiamen Jimei Seaview"
      },
      {
        "zh": "晋江市金玛国际酒店",
        "en": "Jinjiang Jinma International Hotel"
      },
      {
        "zh": "三明宾馆",
        "en": "Sanming Hotel"
      },
      {
        "zh": "连城清水天一温泉度假村",
        "en": "Liancheng Qingshui Tianyi Hot Spring Resort"
      },
      {
        "zh": " 福建融信（厦门）房地产开发有限公司华邑酒店分公司",
        "en": " Fujian Rongxin (Xiamen) Real Estate Development Co., Ltd. Hualup Hotel Branch"
      },
      {
        "zh": "莆田三迪希尔顿逸林酒店",
        "en": "DoubleTree by Hilton Putian Sandi"
      },
      {
        "zh": "漳浦金仕顿大酒店",
        "en": "Zhangpu Kingston Hotel"
      },
      {
        "zh": "厦门海沧正元希尔顿逸林酒店",
        "en": "DoubleTree by Hilton Hotel Xiamen Haicang Zhengyuan"
      },
      {
        "zh": "福州香格里拉酒店",
        "en": "Shangri-La Hotel Fuzhou"
      },
      {
        "zh": "福州西湖大酒店",
        "en": "Fuzhou West Lake Hotel"
      },
      {
        "zh": "石狮绿岛国际酒店",
        "en": "Shishi Green Island International Hotel"
      },
      {
        "zh": "漳州宾馆",
        "en": "Zhangzhou Hotel"
      },
      {
        "zh": "泉州宾馆",
        "en": "Quanzhou Hotel"
      },
      {
        "zh": "泉州迎宾馆",
        "en": "Quanzhou Guest House"
      },
      {
        "zh": "泉州悦华酒店",
        "en": "Quanzhou Yuehua Hotel"
      },
      {
        "zh": "泉州崇武西沙湾假日酒店",
        "en": "Quanzhou Chongwu Xishawan Holiday Hotel"
      },
      {
        "zh": "永安燕江国际大酒店",
        "en": "Yongan Yanjiang International Hotel"
      },
      {
        "zh": "厦门雷迪森酒店有限公司喜来登酒店",
        "en": "Xiamen Radisson Hotel Co., Ltd. Sheraton Hotel"
      },
      {
        "zh": "晋江鸿福酒店",
        "en": "Jinjiang Hongfu Hotel"
      },
      {
        "zh": "晋江市荣誉国际酒店",
        "en": "Jinjiang Honor International Hotel"
      },
      {
        "zh": "晋江宝龙大酒店",
        "en": "Jinjiang Baolong Hotel"
      },
      {
        "zh": "惠安县达利世纪酒店",
        "en": "Dali Century Hotel, Hui'an County"
      },
      {
        "zh": "厦门艾美酒店",
        "en": "Le Méridien Xiamen"
      },
      {
        "zh": "厦门磐基大酒店",
        "en": "Xiamen Panji Hotel"
      },
      {
        "zh": "厦门牡丹国际大酒店",
        "en": "Xiamen Peony International Hotel"
      },
      {
        "zh": "厦门源昌酒店",
        "en": "Xiamen Yuanchang Hotel"
      },
      {
        "zh": "厦门海景大酒店",
        "en": "Xiamen Seaview Hotel"
      },
      {
        "zh": "厦门海悦山庄酒店",
        "en": "Xiamen Haiyue Villa Hotel"
      },
      {
        "zh": "厦门日月谷温泉渡假村",
        "en": "Xiamen Riyuegu Hot Spring Resort"
      },
      {
        "zh": "厦门惠龙北海湾万达嘉华酒店",
        "en": "Xiamen Huilong North Bay Wanda Realm Hotel"
      },
      {
        "zh": "厦门悦华酒店",
        "en": "Xiamen Yuehua Hotel"
      },
      {
        "zh": "厦门华林国际大酒店",
        "en": "Xiamen Hualin International Hotel"
      },
      {
        "zh": "厦门佰翔澜悦酒店",
        "en": "Xiamen Fliport Lanyue Hotel"
      },
      {
        "zh": "厦门京闽中心酒店",
        "en": "Xiamen Jingmin Center Hotel"
      },
      {
        "zh": "厦门东方酒店",
        "en": "Xiamen Oriental Hotel"
      },
      {
        "zh": "华业（厦门）酒店有限公司泛太平洋大酒店",
        "en": "Huaye (Xiamen) Hotel Co., Ltd. Pan Pacific Hotel"
      },
      {
        "zh": "仙游大地京闽酒店",
        "en": "Xianyou Dadi Jingmin Hotel"
      },
      {
        "zh": "三明梅园国际大酒店",
        "en": "Sanming Meiyuan International Hotel"
      }
    ]
  },
  "江西": {
    "a5": [
      {
        "zh": "上饶市篁岭景区",
        "en": "Huangling Scenic Area, Shangrao City",
        "ja": "上饒市黄陵風景区",
        "ko": "황링풍경구, 상라오시"
      },
      {
        "zh": "赣州市三百山景区",
        "en": "Ganzhou Sanbaishan Scenic Area",
        "ja": "贛州三白山風景区",
        "ko": "간저우 삼백산 풍경구"
      },
      {
        "zh": "宜春市袁州区明月山旅游区",
        "en": "Mingyue Mountain Tourist Area, Yuanzhou District, Yichun City",
        "ja": "宜春市源州区明岳山観光区",
        "ko": "이춘시 원저우구 명월산 관광구"
      },
      {
        "zh": "赣州市瑞金市共和国摇篮景区",
        "en": "Cradle of the Republic Scenic Area, Ruijin City, Ganzhou City",
        "ja": "共和国発祥の地風景区、瑞金市、贛州市",
        "ko": "간저우시 루이진시 공화국 풍경구의 요람"
      },
      {
        "zh": "景德镇市昌江区古窑民俗博览区",
        "en": "Jingdezhen City Changjiang District Ancient Kiln Folklore Expo Area",
        "ja": "景徳鎮市長江区古窯民俗博覧区",
        "ko": "징더전시 창장구 고대 가마 민속 엑스포 지역"
      },
      {
        "zh": "抚州市资溪县大觉山景区",
        "en": "Dajue Mountain Scenic Area, Zixi County, Fuzhou City",
        "ja": "福州市紫渓県大覚山風景区",
        "ko": "푸저우시 자계현 대각산 풍경명승구"
      },
      {
        "zh": "上饶市婺源县江湾景区",
        "en": "Jiangwan Scenic Area in Wuyuan County, Shangrao City",
        "ja": "上饒市婺源県の江湾風景区",
        "ko": "상라오시 우위안현 장완 풍경구"
      },
      {
        "zh": "上饶市弋阳县龟峰景区",
        "en": "Guifeng Scenic Area, Yiyang County, Shangrao City",
        "ja": "上饒市宜陽県亀峰風景区",
        "ko": "상라오시 이양현 구이펑 풍경구"
      },
      {
        "zh": "南昌市东湖区滕王阁旅游区",
        "en": "Tengwangge Tourist Area, Donghu District, Nanchang City",
        "ja": "南昌市東湖区滕王閣観光区",
        "ko": "난창시 동후구 등왕거 관광구"
      },
      {
        "zh": "鹰潭市贵溪市龙虎山风景名胜区",
        "en": "Longhu Mountain Scenic Area, Guixi City, Yingtan City",
        "ja": "龍湖山風景区、桂西市、鷹潭市",
        "ko": "용호산 풍경구, 구이시시, 잉탄시"
      },
      {
        "zh": "萍乡市芦溪县萍乡武功山景区",
        "en": "Pingxiang Wugong Mountain Scenic Area, Luxi County, Pingxiang City",
        "ja": "平郷市廬西県平郷五公山風景区",
        "ko": "핑샹시 루시현 핑샹 우공산 풍경명승구"
      },
      {
        "zh": "上饶市玉山县三清山风景区",
        "en": "Sanqingshan Scenic Area, Yushan County, Shangrao City",
        "ja": "上饒市玉山県三清山風景区",
        "ko": "상라오시 위산 현 싼칭산 풍경구"
      },
      {
        "zh": "九江市永修县庐山西海景区",
        "en": "Lushan West Sea Scenic Area, Yongxiu County, Jiujiang City",
        "ja": "九江市永秀県廬山西海風景区",
        "ko": "주장시 융슈현 루산 서해 풍경구"
      },
      {
        "zh": "吉安市井冈山市井冈山风景旅游区",
        "en": "Jinggangshan Scenic Tourist Area, Jinggangshan City, Ji'an City",
        "ja": "吉安市静崗山市景崗山風景観光区",
        "ko": "지안시 징강산시 징강산 풍경구"
      },
      {
        "zh": "九江市庐山市庐山风景名胜区",
        "en": "Lushan Scenic Area, Lushan City, Jiujiang City",
        "ja": "廬山風景区、廬山市、九江市",
        "ko": "루산 풍경구, 루산시, 주장시"
      }
    ],
    "resorts": [
      {
        "zh": "南昌梅岭生态旅游度假区",
        "en": "Nanchang Meiling Ecological Tourism Resort",
        "ja": "南昌美嶺生態観光リゾート",
        "ko": "난창 메이링 생태 관광 리조트"
      },
      {
        "zh": "新余市仙女湖七夕文化旅游度假区",
        "en": "Xinyu City Fairy Lake Qixi Cultural Tourism Resort",
        "ja": "新余市仙湖七渓文化観光リゾート",
        "ko": "Xinyu City Fairy Lake Qixi 문화 관광 리조트"
      },
      {
        "zh": "赣州市大余县丫山旅游度假区 ",
        "en": "Yashan Tourist Resort, Dayu County, Ganzhou City",
        "ja": "雅山観光リゾート、贛州市大裕県",
        "ko": "간저우시 다위현 야산 관광 휴양지"
      },
      {
        "zh": "宜春市明月山温汤旅游度假区",
        "en": "Yichun Mingyue Mountain Wentang Tourist Resort",
        "ja": "宜春明月山文塘観光リゾート",
        "ko": "이춘 명월산 원탕 관광리조트"
      },
      {
        "zh": "上饶市三清山金沙旅游度假区",
        "en": "Sanqingshan Jinsha Tourist Resort, Shangrao City",
        "ja": "三清山金沙観光リゾート、上饒市",
        "ko": "Sanqingshan Jinsha Tourist Resort, 상라오시"
      }
    ],
    "hotels": [
      {
        "zh": "定南格兰云天国际酒店",
        "en": "Grand Skylight International Hotel Dingnan"
      },
      {
        "zh": "寻乌沃尔顿皇家花园酒店",
        "en": "Xunwu Walton Royal Garden Hotel"
      },
      {
        "zh": "德兴华云大酒店",
        "en": "Dexing Huayun Hotel"
      },
      {
        "zh": "德安远洲酒店",
        "en": "De'an Yuanzhou Hotel"
      },
      {
        "zh": "镜花湾酒店",
        "en": "Mirror Bay Hotel"
      },
      {
        "zh": "老屋下酒店",
        "en": "Laowuxia Hotel"
      },
      {
        "zh": "上饶鑫邦大酒店",
        "en": "Shangrao Xinbang Hotel"
      },
      {
        "zh": "南昌香格里拉大酒店",
        "en": "Shangri-La Hotel Nanchang"
      },
      {
        "zh": "婺源鑫邦大酒店",
        "en": "Wuyuan Xinbang Hotel"
      },
      {
        "zh": "赣州沃尔顿皇家花园酒店",
        "en": "Ganzhou Walton Royal Garden Hotel"
      },
      {
        "zh": "瑞昌荣誉国际酒店",
        "en": "Ruichang Honor International Hotel"
      },
      {
        "zh": "吉安恺蒂国际大酒店",
        "en": "Ji'an Kedi International Hotel"
      },
      {
        "zh": "上饶国际大酒店",
        "en": "Shangrao International Hotel"
      },
      {
        "zh": "瑞金市荣誉国际酒店",
        "en": "Ruijin Honor International Hotel"
      },
      {
        "zh": "江西伯爵文山酒店",
        "en": "Jiangxi Earl Wenshan Hotel"
      },
      {
        "zh": "婺源宝婺大酒店",
        "en": "Wuyuan Baowu Hotel"
      },
      {
        "zh": "长旅沁庐大酒店",
        "en": "Changlv Qinlu Hotel"
      },
      {
        "zh": "明月山维景国际温泉度假酒店",
        "en": "Mingyue Mountain Metropark International Hot Spring Resort Hotel"
      },
      {
        "zh": "新余市融城大饭店",
        "en": "Xinyu Rongcheng Hotel"
      },
      {
        "zh": "宜春迎宾馆",
        "en": "Yichun Guest House"
      },
      {
        "zh": "南康大酒店",
        "en": "Nankang Hotel"
      },
      {
        "zh": "抚州荣誉国际酒店",
        "en": "Fuzhou Honor International Hotel"
      },
      {
        "zh": "九江信华建国酒店",
        "en": "Jiujiang Xinhua Jianguo Hotel"
      },
      {
        "zh": "赣州锦江国际酒店",
        "en": "Ganzhou Jinjiang International Hotel"
      },
      {
        "zh": "景德镇市紫晶宾馆",
        "en": "Jingdezhen Zijing Hotel"
      },
      {
        "zh": "江西嘉莱特和平国际酒店",
        "en": "Jiangxi Galactic Peace International Hotel"
      },
      {
        "zh": "江西锦峰大酒店",
        "en": "Jiangxi Jinfeng Hotel"
      },
      {
        "zh": " 九江远洲国际大酒店",
        "en": " Jiujiang Yuanzhou International Hotel"
      },
      {
        "zh": "江西宾馆",
        "en": "Jiangxi Hotel"
      }
    ]
  },
  "山东": {
    "a5": [
      {
        "zh": "淄博市周村古商城景区",
        "en": "Zhoucun Ancient Mall Scenic Area, Zibo City",
        "ja": "淄博市周村古城風景区",
        "ko": "Zhoucun Ancient Mall 풍경구, Zibo City"
      },
      {
        "zh": "青岛市奥帆海洋文化旅游区",
        "en": "Qingdao Olympic Sailing Ocean Cultural Tourism Zone",
        "ja": "青島オリンピックセーリング海洋文化観光区",
        "ko": "칭다오 올림픽 항해 해양문화관광구"
      },
      {
        "zh": "济宁市微山湖旅游区",
        "en": "Jining Weishan Lake Tourist Area",
        "ja": "済寧威山湖観光区",
        "ko": "지닝 웨이산 호수 관광 지역"
      },
      {
        "zh": "烟台市蓬莱阁-三仙山-八仙过海旅游区",
        "en": "Yantai City Penglai Pavilion-Sanxian Mountain-Eight Immortals Crossing the Sea Tourist Area",
        "ja": "煙台市蓬莱閣-三仙山-海を渡る八仙観光地",
        "ko": "옌타이시 봉래각-삼현산-팔선도해 관광지"
      },
      {
        "zh": "济宁市明故城三孔旅游区",
        "en": "Sankong Tourist Area of Ming Dynasty City, Jining City",
        "ja": "済寧市明代市三孔観光区",
        "ko": "진닝시 명나라시 삼공관광구"
      },
      {
        "zh": "泰安市泰山景区",
        "en": "Tai'an City Taishan Scenic Area",
        "ja": "泰安市泰山風景区",
        "ko": "타이안시 태산 풍경구"
      },
      {
        "zh": "青岛市崂山景区",
        "en": "Qingdao Laoshan Scenic Area",
        "ja": "青島老山風景区",
        "ko": "칭다오 라오산 풍경구"
      },
      {
        "zh": "烟台市南山景区",
        "en": "Yantai Nanshan Scenic Area",
        "ja": "煙台南山風景区",
        "ko": "옌타이 난산 풍경구"
      },
      {
        "zh": "威海市刘公岛景区",
        "en": "Liugong Island Scenic Area in Weihai City",
        "ja": "威海市六公島風景区",
        "ko": "위해시 유공도 풍경명승구"
      },
      {
        "zh": "枣庄市台儿庄古城景区",
        "en": "Zaozhuang City Taierzhuang Ancient City Scenic Area",
        "ja": "棗荘市泰爾荘古城風景区",
        "ko": "Zaozhuang City Taierzhuang Ancient City Scenic Area"
      },
      {
        "zh": "济南市天下第一泉景区",
        "en": "Jinan City's No. 1 Spring Scenic Area",
        "ja": "済南市第一の春の景勝地",
        "ko": "지난시 제1봄풍경구"
      },
      {
        "zh": "沂蒙山旅游区",
        "en": "Yimeng Mountain Tourist Area",
        "ja": "沂蒙山観光区",
        "ko": "이몽산 관광지"
      },
      {
        "zh": "潍坊市青州古城景区",
        "en": "Weifang City Qingzhou Ancient City Scenic Area",
        "ja": "濰坊市青州古城風景区",
        "ko": "웨이팡시 칭저우 고대 도시 풍경구"
      },
      {
        "zh": "威海市威海华夏城景区",
        "en": "Weihai Huaxia City Scenic Area, Weihai City",
        "ja": "威海華夏城風景区、威海市",
        "ko": "웨이하이 화샤시 풍경명승구, 웨이하이시"
      },
      {
        "zh": "东营市黄河口生态旅游区",
        "en": "Dongying City Yellow River Estuary Ecological Tourism Zone",
        "ja": "東営市黄河河口生態観光区",
        "ko": "동영시 황하하구 생태관광구"
      },
      {
        "zh": "临沂市萤火虫水洞•地下大峡谷旅游区",
        "en": "Linyi Firefly Water Cave·Underground Grand Canyon Tourist Area",
        "ja": "臨沂ホタル水洞・地下グランドキャニオン観光エリア",
        "ko": "린이 반딧불이 물동굴·지하 그랜드캐년 관광지"
      }
    ],
    "resorts": [
      {
        "zh": "德州齐河黄河国际生态城旅游度假区 ",
        "en": "Dezhou Qihe Yellow River International Eco-City Tourist Resort",
        "ja": "徳州七河黄河国際生態都市観光リゾート",
        "ko": "더저우 치허 황하 국제 생태 도시 관광 리조트"
      },
      {
        "zh": "烟台金沙滩旅游度假区",
        "en": "Yantai Golden Beach Tourist Resort",
        "ja": "煙台ゴールデン ビーチ ツーリスト リゾート",
        "ko": "옌타이 골든 비치 투어리스트 리조트"
      },
      {
        "zh": "荣成好运角旅游度假区",
        "en": "Rongcheng Good Luck Corner Tourist Resort",
        "ja": "栄城グッド ラック コーナー ツーリスト リゾート",
        "ko": "룽청 굿 럭 코너 투어리스트 리조트"
      },
      {
        "zh": "烟台市蓬莱旅游度假区",
        "en": "Yantai Penglai Tourist Resort",
        "ja": "煙台蓬莱観光リゾート",
        "ko": "옌타이 봉래 관광리조트"
      },
      {
        "zh": "海阳旅游度假区",
        "en": "Haiyang Tourist Resort",
        "ja": "海陽観光リゾート",
        "ko": "하이양 관광리조트"
      },
      {
        "zh": "凤凰岛旅游度假区",
        "en": "Phoenix Island Tourist Resort",
        "ja": "フェニックス アイランド ツーリスト リゾート",
        "ko": "휘닉스아일랜드 관광리조트"
      },
      {
        "zh": "日照山海天旅游度假区",
        "en": "Rizhao Mountain and Haitian Tourist Resort",
        "ja": "日照山とハイチ観光リゾート",
        "ko": "일조산과 아이티 관광리조트"
      }
    ],
    "hotels": [
      {
        "zh": "青岛李沧华邑酒店",
        "en": "Hualuxe Hotel Qingdao Licang"
      },
      {
        "zh": "青岛金茂万丽酒店",
        "en": "Renaissance Qingdao Hotel"
      },
      {
        "zh": "汉斯威士国际酒店",
        "en": "Hans Weiss International Hotel"
      },
      {
        "zh": "烟台威斯汀酒店",
        "en": "The Westin Yantai"
      },
      {
        "zh": "烟台金沙滩英迪格酒店",
        "en": "Hotel Indigo Yantai Golden Beach"
      },
      {
        "zh": "青岛上合建国饭店",
        "en": "Qingdao He Jianguo Hotel"
      },
      {
        "zh": "青岛胶州万豪酒店",
        "en": "Qingdao Jiaozhou Marriott Hotel"
      },
      {
        "zh": "潍坊富力铂尔曼酒店",
        "en": "Pullman Weifang"
      },
      {
        "zh": "知味斋大饭店",
        "en": "Zhiweizhai Hotel"
      },
      {
        "zh": "日照东湖开元名都大酒店",
        "en": "Rizhao East Lake New Century Grand Hotel"
      },
      {
        "zh": "青岛瑞吉酒店",
        "en": "The St. Regis Qingdao"
      },
      {
        "zh": "青岛蓝谷国际酒店",
        "en": "Qingdao Blue Valley International Hotel"
      },
      {
        "zh": "青岛海天大酒店",
        "en": "Qingdao Haitian Hotel"
      },
      {
        "zh": "日照喜来登酒店",
        "en": "Sheraton Rizhao Hotel"
      },
      {
        "zh": "济南鸿腾国际大酒店",
        "en": "Jinan Hongteng International Hotel"
      },
      {
        "zh": "济南香格里拉大酒店",
        "en": "Jinan Shangri-La Hotel"
      },
      {
        "zh": "泰安一滕松峪酒店",
        "en": "Tai'an Yiteng Songyu Hotel"
      },
      {
        "zh": "青岛西海岸隆和艾美度假酒店",
        "en": "Qingdao West Coast Le Meridien Resort"
      },
      {
        "zh": "青岛星河湾酒店",
        "en": "Qingdao Galaxy Hotel"
      },
      {
        "zh": "青岛东方影都富都万达文华酒店",
        "en": "Qingdao Oriental Movie Capital Fudu Wanda Vista Hotel"
      },
      {
        "zh": "临沂城发锦江国际饭店",
        "en": "Linyi Chengfa Jinjiang International Hotel"
      },
      {
        "zh": "济南喜来登酒店",
        "en": "Jinan Sheraton Hotel"
      },
      {
        "zh": "济南绿发贵和洲际酒店",
        "en": "Jinan Lvfa Guihe Intercontinental Hotel"
      },
      {
        "zh": "怡豪大饭店",
        "en": "Yihao Hotel"
      },
      {
        "zh": "龙口南山国际会议中心",
        "en": "Longkou Nanshan International Conference Center"
      },
      {
        "zh": "青岛山港凯悦酒店",
        "en": "Hyatt Regency Qingdao Shangang"
      },
      {
        "zh": "青岛香格里拉大酒店",
        "en": "Shangri-La Hotel Qingdao"
      },
      {
        "zh": "青岛鑫江温德姆酒店",
        "en": "Wyndham Qingdao Xinjiang"
      },
      {
        "zh": "青岛海景花园大酒店",
        "en": "Qingdao Seaview Garden Hotel"
      },
      {
        "zh": "青岛海尔洲际酒店",
        "en": "Qingdao Haier InterContinental Hotel"
      },
      {
        "zh": "青岛汇泉王朝大饭店",
        "en": "Qingdao Huiquan Dynasty Hotel"
      },
      {
        "zh": "青岛丽晶大酒店",
        "en": "Qingdao Regent Hotel"
      },
      {
        "zh": "青岛富力艾美酒店",
        "en": "Le Méridien Qingdao"
      },
      {
        "zh": "聊城阿尔卡迪亚国际酒店",
        "en": "Liaocheng Arcadia International Hotel"
      },
      {
        "zh": "烟台金海湾酒店",
        "en": "Yantai Golden Bay Hotel"
      },
      {
        "zh": "烟台金海岸希尔顿酒店",
        "en": "Hilton Yantai Golden Coast Hotel"
      },
      {
        "zh": "烟台金沙滩喜来登度假酒店",
        "en": "Sheraton Yantai Golden Beach Resort"
      },
      {
        "zh": "烟台南山皇冠假日酒店",
        "en": "Crowne Plaza Yantai Nanshan"
      },
      {
        "zh": "孚利泰国际大酒店",
        "en": "Fulitai International Hotel"
      },
      {
        "zh": "潍坊金庆国际大酒店",
        "en": "Weifang Jinqing International Hotel"
      },
      {
        "zh": "潍坊富华大酒店",
        "en": "Weifang Fuhua Hotel"
      },
      {
        "zh": "泰安东尊华美达大酒店",
        "en": "Ramada Plaza Tai'an"
      },
      {
        "zh": "新富佳悦大酒店",
        "en": "Xinfu Jiayue Hotel"
      },
      {
        "zh": "山东禧悦东方酒店",
        "en": "Shandong Xiyue Oriental Hotel"
      },
      {
        "zh": "山东烟台鑫广万豪酒店",
        "en": "Shandong Yantai Xinguang Marriott Hotel"
      },
      {
        "zh": "山东大厦",
        "en": "Shandong Building"
      },
      {
        "zh": "山东圣德国际酒店",
        "en": "Shandong Shengde International Hotel"
      },
      {
        "zh": "山东健康金海湾国际饭店",
        "en": "Shandong Health Golden Bay International Hotel"
      },
      {
        "zh": "威海海悦建国饭店",
        "en": "Weihai Haiyue Jianguo Hotel"
      },
      {
        "zh": "临沂华盛江泉城大酒店",
        "en": "Linyi Huasheng Jiangquancheng Hotel"
      },
      {
        "zh": "临沂鲁商铂尔曼大酒店",
        "en": "Pullman Linyi Lushang Hotel"
      },
      {
        "zh": "东营东胜大厦",
        "en": "Dongying Dongsheng Building"
      }
    ]
  },
  "河南": {
    "a5": [
      {
        "zh": "新乡市宝泉旅游区",
        "en": "Baoquan Tourist Area, Xinxiang City",
        "ja": "新郷市宝泉観光区",
        "ko": "바오취안 관광구, 신샹시"
      },
      {
        "zh": "周口市太昊伏羲陵文化旅游区",
        "en": "Taihao Fuxiling Cultural Tourism Zone in Zhoukou City",
        "ja": "周口市太豪復興文化観光区",
        "ko": "저우커우시 타이하오푸시링 문화관광지구"
      },
      {
        "zh": "信阳市鸡公山景区",
        "en": "Xinyang City Jigong Mountain Scenic Area",
        "ja": "信陽市地公山風景区",
        "ko": "신양시 지공산 풍경명승구"
      },
      {
        "zh": "郑州市嵩山少林景区",
        "en": "Zhengzhou Songshan Shaolin Scenic Area",
        "ja": "鄭州松山少林風景区",
        "ko": "정저우 송산 소림 풍경명승구"
      },
      {
        "zh": "洛阳市龙门石窟景区",
        "en": "Luoyang Longmen Grottoes Scenic Area",
        "ja": "洛陽龍門石窟風景区",
        "ko": "낙양 용문 석굴 관광지"
      },
      {
        "zh": "焦作市云台山-神农山-青天河风景区",
        "en": "Jiaozuo City Yuntai Mountain-Shennong Mountain-Qingtian River Scenic Area",
        "ja": "焦作市雲台山・神農山・青天河風景区",
        "ko": "자오쭤시 운태산-신농산-칭천강 풍경명승구"
      },
      {
        "zh": "开封市清明上河园景区",
        "en": "Qingming Shanghe Garden Scenic Area in Kaifeng City",
        "ja": "開封市清明上河園風景区",
        "ko": "Kaifeng City의 Qingming Shanghe Garden Scenic Area"
      },
      {
        "zh": "洛阳市白云山景区",
        "en": "Luoyang Baiyun Mountain Scenic Area",
        "ja": "洛陽白雲山風景区",
        "ko": "낙양 백운산 풍경명승구"
      },
      {
        "zh": "安阳市殷墟景区",
        "en": "Anyang City Yinxu Scenic Area",
        "ja": "安陽市銀渓風景区",
        "ko": "안양시 인허풍경구"
      },
      {
        "zh": "平顶山市尧山-中原大佛景区",
        "en": "Pingdingshan City Yaoshan-Zhongyuan Giant Buddha Scenic Area",
        "ja": "平頂山市堯山・中原大仏風景区",
        "ko": "핑딩산시 야오산-중위안 대불 풍경구"
      },
      {
        "zh": "洛阳市老君山-鸡冠洞旅游区",
        "en": "Laojun Mountain-Jiguandong Tourist Area, Luoyang City",
        "ja": "洛陽市老君山・九官東観光区",
        "ko": "노군산-지관동 관광구, 뤄양시"
      },
      {
        "zh": "洛阳市龙潭大峡谷景区",
        "en": "Longtan Grand Canyon Scenic Area in Luoyang City",
        "ja": "洛陽市龍潭大峡谷風景区",
        "ko": "낙양시 롱탄대협곡 풍경구"
      },
      {
        "zh": "南阳市西峡恐龙遗迹园-伏牛山-老界岭旅游区",
        "en": "Nanyang Xixia Dinosaur Relics Park-Funiu Mountain-Laojieling Tourist Area",
        "ja": "南陽西霞恐竜遺物公園-布牛山-老鶏嶺観光区",
        "ko": "난양 서하 공룡 유적 공원-푸니우산-라오지에링 관광 지역"
      },
      {
        "zh": "驻马店市嵖岈山旅游景区",
        "en": "Zhumadian City Chaya Mountain Tourist Area",
        "ja": "駐馬店市茶屋山観光区",
        "ko": "주마뎬시 차야산 관광 지역"
      },
      {
        "zh": "安阳市红旗渠-太行大峡谷旅游景区",
        "en": "Anyang Hongqi Canal-Taihang Grand Canyon Tourist Attraction",
        "ja": "安陽紅旗運河-太行大峡谷観光名所",
        "ko": "안양 홍치운하-태항대협곡 관광명소"
      },
      {
        "zh": "商丘市芒砀山汉文化旅游景区",
        "en": "Mangdang Mountain Han Cultural Tourism Scenic Spot in Shangqiu City",
        "ja": "商丘市望堂山漢文化観光景勝地",
        "ko": "상추시 망당산 한문화관광명승지"
      },
      {
        "zh": "新乡市八里沟景区",
        "en": "Baligou Scenic Area, Xinxiang City",
        "ja": "新郷市八里溝風景区",
        "ko": "신샹시 발리거우 풍경구"
      }
    ],
    "resorts": [
      {
        "zh": "郑州银基国际旅游度假区 ",
        "en": "Zhengzhou Yinji International Tourism Resort",
        "ja": "鄭州銀吉国際観光リゾート",
        "ko": "정저우 인지 국제 관광 리조트"
      },
      {
        "zh": "三门峡市天鹅湖旅游度假区 ",
        "en": "Sanmenxia City Swan Lake Tourist Resort",
        "ja": "三門峡市白鳥湖観光リゾート",
        "ko": "싼먼샤 시티 백조의 호수 관광리조트"
      },
      {
        "zh": "尧山温泉旅游度假区",
        "en": "Yaoshan Hot Spring Tourist Resort",
        "ja": "堯山温泉観光リゾート",
        "ko": "야오산 온천 관광리조트"
      }
    ],
    "hotels": [
      {
        "zh": "河南郑地奥体建国饭店",
        "en": "Henan Zhengdi Olympic Sports Jianguo Hotel"
      },
      {
        "zh": "商丘信华建国酒店管理有限公司",
        "en": "Shangqiu Xinhua Jianguo Hotel Management Co., Ltd."
      },
      {
        "zh": "登封中州华鼎饭店",
        "en": "Dengfeng Zhongzhou Huading Hotel"
      },
      {
        "zh": "信阳温德姆酒店",
        "en": "Wyndham Xinyang"
      },
      {
        "zh": "郑州绿地金威万豪酒店",
        "en": "Zhengzhou Greenland Marriott Hotel"
      },
      {
        "zh": "南阳中泰豪生大酒店",
        "en": "Nanyang Zhongtai Howard Johnson Hotel"
      },
      {
        "zh": "郑州锦鹏酒店",
        "en": "Zhengzhou Jinpeng Hotel"
      },
      {
        "zh": "永和伯爵国际酒店",
        "en": "Yonghe Earl International Hotel"
      },
      {
        "zh": "新乡市开元名都大酒店",
        "en": "Xinxiang Kaiyuan Mingdu Hotel"
      },
      {
        "zh": "许昌三鼎华悦大酒店",
        "en": "Xuchang Sanding Huayue Hotel"
      },
      {
        "zh": "平顶山市蕴海锦园大酒店",
        "en": "Pingdingshan Yunhai Jinyuan Hotel"
      },
      {
        "zh": "郑州承誉德大酒店",
        "en": "Zhengzhou Chengyude Hotel"
      },
      {
        "zh": "洛阳钼都国际饭店",
        "en": "Luoyang Modu International Hotel"
      },
      {
        "zh": "开封开元名都大酒店",
        "en": "Kaiyuan Mingdu Hotel, Kaifeng"
      },
      {
        "zh": "开封中州国际饭店",
        "en": "Kaifeng Zhongzhou International Hotel"
      },
      {
        "zh": "洛阳东山宾馆",
        "en": "Luoyang Dongshan Hotel"
      },
      {
        "zh": "鹤壁迎宾馆",
        "en": "Hebi Guest House"
      },
      {
        "zh": "河南郑州建国饭店",
        "en": "Jianguo Hotel, Zhengzhou, Henan"
      },
      {
        "zh": "郑州亚欧国际大酒店",
        "en": "Zhengzhou Asia Europe International Hotel"
      },
      {
        "zh": "索菲特国际饭店（郑州）",
        "en": "Sofitel International Hotel (Zhengzhou)"
      },
      {
        "zh": "河南中州皇冠假日宾馆",
        "en": "Crowne Plaza Hotel Zhongzhou, Henan"
      }
    ]
  },
  "湖北": {
    "a5": [
      {
        "zh": "黄冈市麻城龟峰山景区",
        "en": "Guifeng Mountain Scenic Area in Macheng, Huanggang City",
        "ja": "黄崗市馬城の亀峰山風景区",
        "ko": "황강시 마청 구이펑산 풍경명승구"
      },
      {
        "zh": "荆门市明显陵文化旅游景区",
        "en": "Jingmen City Mingming Tomb Cultural Tourism Scenic Spot",
        "ja": "荊門市明明陵文化観光景勝地",
        "ko": "징먼시 명명릉 문화관광 관광지"
      },
      {
        "zh": "宜昌市三峡大瀑布景区",
        "en": "Yichang Three Gorges Waterfall Scenic Area",
        "ja": "宜昌三峡滝風景区",
        "ko": "이창 삼협폭포 관광지"
      },
      {
        "zh": "武汉市黄鹤楼公园",
        "en": "Wuhan Yellow Crane Tower Park",
        "ja": "武漢黄鶴楼公園",
        "ko": "우한 황학루 공원"
      },
      {
        "zh": "宜昌市三峡大坝-屈原故里文化旅游区",
        "en": "Yichang Three Gorges Dam-Qu Yuan’s Hometown Cultural Tourism Area",
        "ja": "宜昌三峡ダム屈原の故郷文化観光区",
        "ko": "이창 삼협 담곡원의 고향 문화 관광 지역"
      },
      {
        "zh": "十堰市武当山风景区 ",
        "en": "Wudang Mountain Scenic Area, Shiyan City",
        "ja": "十堰市武当山風景区",
        "ko": "스옌시 무당산 풍경구"
      },
      {
        "zh": "宜昌市三峡人家风景区",
        "en": "Yichang City Three Gorges Scenic Area",
        "ja": "宜昌市三峡風景区",
        "ko": "이창시 삼협풍경구"
      },
      {
        "zh": "恩施州神农溪纤夫文化旅游区",
        "en": "Enshi Prefecture Shennong River Tracker Cultural Tourism Area",
        "ja": "恩施県神農河追跡文化観光区",
        "ko": "엔시현 신농강 추적 문화 관광 지역"
      },
      {
        "zh": "神农架生态旅游区",
        "en": "Shennongjia Ecological Tourism Zone",
        "ja": "神農甲生態観光区",
        "ko": "신농자 생태관광구"
      },
      {
        "zh": "宜昌市清江画廊景区",
        "en": "Yichang Qingjiang Gallery Scenic Area",
        "ja": "宜昌清江ギャラリー風景区",
        "ko": "이창 칭장 갤러리 풍경구"
      },
      {
        "zh": "湖北省武汉市东湖景区",
        "en": "East Lake Scenic Area, Wuhan City, Hubei Province",
        "ja": "湖北省武漢市東湖景勝地",
        "ko": "호북성 우한시 동호풍경구"
      },
      {
        "zh": "武汉市木兰文化生态旅游区",
        "en": "Wuhan Mulan Cultural Ecological Tourism Zone",
        "ja": "武漢木蘭文化生態観光区",
        "ko": "우한 뮬란 문화생태관광지구"
      },
      {
        "zh": "恩施州恩施大峡谷景区",
        "en": "Enshi Grand Canyon Scenic Area in Enshi Prefecture",
        "ja": "恩施県恩施大峡谷風景区",
        "ko": "엔시현 엔시 그랜드 캐년 풍경구"
      },
      {
        "zh": "咸宁市三国赤壁古战场景区",
        "en": "Xianning City Chibi Ancient Battle Scene Area of the Three Kingdoms",
        "ja": "咸寧市赤壁三国古戦場エリア",
        "ko": "삼국지 셴닝시 적벽 고대 전투 현장 지역"
      },
      {
        "zh": "襄阳市古隆中景区",
        "en": "Gulongzhong Scenic Area, Xiangyang City",
        "ja": "襄陽市古竜中景勝地",
        "ko": "샹양시 고룽중 풍경구"
      },
      {
        "zh": "恩施州腾龙洞景区",
        "en": "Enshi Prefecture Tenglong Cave Scenic Area",
        "ja": "恩施県騰龍洞風景区",
        "ko": "엔시현 텅롱 동굴 풍경구"
      }
    ],
    "resorts": [
      {
        "zh": "武汉黄陂区木兰湖旅游度假区 ",
        "en": "Mulan Lake Tourist Resort, Huangpi District, Wuhan",
        "ja": "木蘭湖観光リゾート、武漢市黄皮区",
        "ko": "목란호 관광리조트, 우한 황피구"
      },
      {
        "zh": "神农架木鱼旅游度假区",
        "en": "Shennongjia Muyu Tourist Resort",
        "ja": "神農佳木嶼観光リゾート",
        "ko": "선농자 무위 투어리스트 리조트"
      },
      {
        "zh": "武当山太极湖旅游度假区",
        "en": "Wudang Mountain Taiji Lake Tourist Resort",
        "ja": "武当山太地湖観光リゾート",
        "ko": "무당산 태극호 관광리조트"
      }
    ],
    "hotels": [
      {
        "zh": "恩施金铂瑞国际酒店",
        "en": "Enshi Jinpri International Hotel"
      },
      {
        "zh": "宜昌温德姆至尊酒店",
        "en": "Wyndham Grand Yichang"
      },
      {
        "zh": "当阳东方国际大酒店",
        "en": "Dangyang Oriental International Hotel"
      },
      {
        "zh": "荆州富力万达嘉华酒店",
        "en": "Wanda Realm Jingzhou"
      },
      {
        "zh": "武汉联投丽笙酒店",
        "en": "Radisson Hotel Wuhan Liantou"
      },
      {
        "zh": "武汉保和皇冠假日酒店",
        "en": "Crowne Plaza Wuhan Bohe"
      },
      {
        "zh": "保利大酒店",
        "en": "Poly Hotel"
      },
      {
        "zh": "武汉泛海费尔蒙酒店",
        "en": "Fairmont Wuhan Oceanwide"
      },
      {
        "zh": "武汉车都金盾大酒店",
        "en": "Wuhan Chedu Golden Shield Hotel"
      },
      {
        "zh": "武汉汉阳威斯汀酒店",
        "en": "The Westin Wuhan Hanyang"
      },
      {
        "zh": "襄阳华侨城云海酒店",
        "en": "Xiangyang Overseas Chinese Town Yunhai Hotel"
      },
      {
        "zh": "武汉富力万达嘉华酒店",
        "en": "Wanda Realm Wuhan R&F Hotel"
      },
      {
        "zh": "武汉光谷皇冠假日酒店",
        "en": "Crowne Plaza Wuhan Optics Valley"
      },
      {
        "zh": "恩施瑞享国际酒店",
        "en": "Movenpick International Hotel Enshi"
      },
      {
        "zh": "武汉万达瑞华酒店",
        "en": "Wanda Reign Hotel Wuhan"
      },
      {
        "zh": "武汉光谷凯悦酒店",
        "en": "Hyatt Regency Wuhan Optics Valley"
      },
      {
        "zh": "武汉晟云酒店",
        "en": "Wuhan Shengyun Hotel"
      },
      {
        "zh": "武汉光谷希尔顿酒店",
        "en": "Hilton Wuhan Optics Valley"
      },
      {
        "zh": "武汉汉口喜来登大酒店",
        "en": "Wuhan Hankou Sheraton Hotel"
      },
      {
        "zh": "武汉富力威斯汀酒店",
        "en": "The Westin Wuhan"
      },
      {
        "zh": "襄阳富力皇冠假日酒店",
        "en": "Crowne Plaza Xiangyang"
      },
      {
        "zh": "宜昌富力皇冠假日酒店",
        "en": "Crowne Plaza Yichang"
      },
      {
        "zh": "湖北洪山宾馆",
        "en": "Hubei Hongshan Hotel"
      },
      {
        "zh": "武汉光谷金盾大酒店",
        "en": "Wuhan Optics Valley Golden Shield Hotel"
      },
      {
        "zh": "宜昌均瑶国际酒店",
        "en": "Yichang Junyao International Hotel"
      },
      {
        "zh": "咸宁碧桂园凤凰温泉酒店",
        "en": "Xianning Country Garden Phoenix Hot Spring Hotel"
      },
      {
        "zh": "武汉马哥孛罗酒店",
        "en": "Marco Polo Hotel Wuhan"
      },
      {
        "zh": "武汉新世界酒店",
        "en": "Wuhan New World Hotel"
      },
      {
        "zh": "百强国际大酒店",
        "en": "Baiqiang International Hotel"
      },
      {
        "zh": "武汉锦江国际大酒店",
        "en": "Wuhan Jinjiang International Hotel"
      },
      {
        "zh": "江城明珠豪生大酒店",
        "en": "Jiangcheng Pearl Howard Johnson Hotel"
      },
      {
        "zh": "荆州晶崴国际大酒店",
        "en": "Jingzhou Jingwei International Hotel"
      },
      {
        "zh": "武汉五月花大酒店",
        "en": "Wuhan Mayflower Hotel"
      },
      {
        "zh": "武汉香格里拉大饭店",
        "en": "Shangri-La Hotel Wuhan"
      }
    ]
  },
  "湖南": {
    "a5": [
      {
        "zh": "湘西州凤凰古城旅游区",
        "en": "Xiangxi Prefecture Fenghuang Ancient Town Tourist Area",
        "ja": "翔西県鳳凰古鎮観光区",
        "ko": "샹시현 펑황 고대 마을 관광 지역"
      },
      {
        "zh": "衡阳市衡山旅游区",
        "en": "Hengshan Tourist Area, Hengyang City",
        "ja": "衡陽市衡山観光区",
        "ko": "헝산 관광구, 헝양시"
      },
      {
        "zh": "张家界市武陵源-天门山旅游区",
        "en": "Zhangjiajie City Wulingyuan-Tianmen Mountain Tourist Area",
        "ja": "張家界市武陵源・天門山観光区",
        "ko": "장가계시 무릉원-천문산 관광지역"
      },
      {
        "zh": "岳阳市岳阳楼-君山岛景区",
        "en": "Yueyang Tower in Yueyang City-Junshan Island Scenic Area",
        "ja": "岳陽市岳陽塔-君山島風景区",
        "ko": "웨양시-준산도 풍경명승구의 웨양 타워"
      },
      {
        "zh": "湘潭市韶山旅游区",
        "en": "Shaoshan Tourist Area, Xiangtan City",
        "ja": "翔潭市韶山観光区",
        "ko": "샤오산 관광구, 샹탄시"
      },
      {
        "zh": "长沙市岳麓山-橘子洲旅游区",
        "en": "Changsha Yuelu Mountain-Juzizhou Tourist Area",
        "ja": "長沙岳麓山・居子州観光区",
        "ko": "창사 악록산-쥐저우 관광구"
      },
      {
        "zh": "长沙市花明楼景区",
        "en": "Changsha Huaminglou Scenic Area",
        "ja": "長沙華名楼風景区",
        "ko": "창사 화밍러우 풍경구"
      },
      {
        "zh": "郴州市东江湖旅游区",
        "en": "Chenzhou City Dongjiang Lake Tourist Area",
        "ja": "郴州市東江湖観光区",
        "ko": "천저우시 동강호 관광지역"
      },
      {
        "zh": "邵阳市崀山景区",
        "en": "Shaoyang City Langshan Scenic Area",
        "ja": "邵陽市廊山風景区",
        "ko": "소양시 랑산 풍경구"
      },
      {
        "zh": "株洲市炎帝陵景区",
        "en": "Zhuzhou Yandi Mausoleum Scenic Area",
        "ja": "株州炎帝廟風景区",
        "ko": "주저우 옌디 묘 관광지(Zhuzhou Yandi Mausoleum Scenic Area)"
      },
      {
        "zh": "常德市桃花源旅游区",
        "en": "Changde Taohuayuan Tourist Area",
        "ja": "常徳桃花園観光区",
        "ko": "창더 타오화위안 관광 지역"
      },
      {
        "zh": "湘西州吉首市矮寨•十八洞•德夯大峡谷景区",
        "en": "Aizhai·Shibadong·Dehang Grand Canyon Scenic Area in Jishou City, Xiangxi Prefecture",
        "ja": "祥西県吉首市愛寨・芝洞・徳行大峡谷風景区",
        "ko": "샹시현 지서우시 아이자이·스바동·더항 대협곡 풍경구"
      }
    ],
    "resorts": [
      {
        "zh": "长沙铜官窑文化旅游度假区 ",
        "en": "Changsha Tongguanyao Cultural Tourism Resort",
        "ja": "長沙東関要文化観光リゾート",
        "ko": "창사 통관야오 문화 관광 리조트"
      },
      {
        "zh": "岳阳洞庭湖旅游度假区",
        "en": "Yueyang Dongting Lake Tourist Resort",
        "ja": "岳陽洞庭湖観光リゾート",
        "ko": "웨양 동팅호 관광리조트"
      },
      {
        "zh": "灰汤温泉旅游度假区",
        "en": "Huitang Hot Spring Tourist Resort",
        "ja": "恵桞温泉観光リゾート",
        "ko": "회탕 온천 관광 휴양지"
      },
      {
        "zh": "常德柳叶湖旅游度假区",
        "en": "Changde Liuye Lake Tourist Resort",
        "ja": "常徳六野湖観光リゾート",
        "ko": "창더 류예호 관광리조트"
      }
    ],
    "hotels": [
      {
        "zh": "南岳传奇温德姆至尊豪廷度假酒店",
        "en": "Nanyue Legend Wyndham Grand Plaza Resorts"
      },
      {
        "zh": "祁阳源福温德姆酒店",
        "en": "Wyndham Qiyang Yuanfu"
      },
      {
        "zh": "长沙融通长城宾馆",
        "en": "Changsha Rongtong Great Wall Hotel"
      },
      {
        "zh": "怀化润樾温德姆酒店",
        "en": "Wyndham Huaihua Runyue"
      },
      {
        "zh": "华泰凤凰国际酒店",
        "en": "Huatai Phoenix International Hotel"
      },
      {
        "zh": "岳阳铂尔曼酒店",
        "en": "Pullman Yueyang Hotel"
      },
      {
        "zh": "衡阳林隐假日酒店",
        "en": "Hengyang Linyin Holiday Hotel"
      },
      {
        "zh": "衡阳南岳逸山逸水酒店",
        "en": "Hengyang Nanyue Yishan Yishui Hotel"
      },
      {
        "zh": "长沙大汉金桥华美达广场酒店",
        "en": "Ramada Plaza Changsha Dahan Jinqiao"
      },
      {
        "zh": "长沙温德姆酒店",
        "en": "Wyndham Changsha"
      },
      {
        "zh": "郴州奥米茄大酒店",
        "en": "Chenzhou Omega Hotel"
      },
      {
        "zh": "郴州温德姆至尊豪廷大酒店",
        "en": "Wyndham Grand Plaza Royale Chenzhou"
      },
      {
        "zh": "铜官窑新华联丽景酒店",
        "en": "Tongguanyao Xinhualian Lijing Hotel"
      },
      {
        "zh": "郴州瑞际酒店",
        "en": "Chenzhou Ruiji Hotel"
      },
      {
        "zh": "长沙神农大酒店",
        "en": "Changsha Shennong Hotel"
      },
      {
        "zh": "湖南岳阳大酒店",
        "en": "Hunan Yueyang Hotel"
      },
      {
        "zh": "湘潭鑫田国际大酒店",
        "en": "Xiangtan Xintian International Hotel"
      },
      {
        "zh": "张家界湘投阳光酒店",
        "en": "Zhangjiajie Xiangtou Sunshine Hotel"
      },
      {
        "zh": "澧县瑞高酒店",
        "en": "Lixian Ruigao Hotel"
      },
      {
        "zh": "长沙芙蓉国温德姆至尊豪廷大酒店",
        "en": "Wyndham Grand Plaza Royale Furongguo Changsha"
      },
      {
        "zh": "青和锦江国际酒店",
        "en": "Qinghe Jinjiang International Hotel"
      },
      {
        "zh": "浏阳银天大酒店",
        "en": "Liuyang Yintian Hotel"
      },
      {
        "zh": "湖南国际金融大厦有限公司潇湘华天大酒店",
        "en": "Hunan International Financial Building Co., Ltd. Xiaoxiang Huatian Hotel"
      },
      {
        "zh": "长沙明城国际大酒店",
        "en": "Changsha Mingcheng International Hotel"
      },
      {
        "zh": "张家界京武铂尔曼酒店",
        "en": "Pullman Zhangjiajie Jingwu"
      },
      {
        "zh": "长沙运达喜来登酒店",
        "en": "Changsha Yunda Sheraton Hotel"
      },
      {
        "zh": "株洲华天大酒店",
        "en": "Zhuzhou Huatian Hotel"
      },
      {
        "zh": "湘潭盘龙山庄大酒店",
        "en": "Xiangtan Panlong Villa Hotel"
      },
      {
        "zh": "湖南圣爵菲斯大酒店",
        "en": "Hunan Shengjue Feisi Hotel"
      },
      {
        "zh": "长沙通程国际大酒店",
        "en": "Changsha Tongcheng International Hotel"
      },
      {
        "zh": "湖南华天大酒店",
        "en": "Hunan Huatian Hotel"
      }
    ]
  },
  "广东": {
    "a5": [
      {
        "zh": "河源市万绿湖风景区",
        "en": "Wanlv Lake Scenic Area, Heyuan City",
        "ja": "河源市万緑湖風景区",
        "ko": "허위안시 만여호 풍경명승구"
      },
      {
        "zh": "阳江市江城区海陵岛大角湾海上丝路旅游区",
        "en": "Dajiao Bay Maritime Silk Road Tourist Area, Hailing Island, Jiangcheng District, Yangjiang City",
        "ja": "陽江市江城区海陵島大角湾海上シルクロード観光区",
        "ko": "양장시 장청구 하이링다자오만 해상 실크로드 관광구"
      },
      {
        "zh": "广州市番禺区长隆旅游度假区",
        "en": "Changlong Tourist Resort, Panyu District, Guangzhou City",
        "ja": "長隆観光リゾート、広州市番禺区",
        "ko": "광저우시 판위구 창롱 관광리조트"
      },
      {
        "zh": "深圳市南山区华侨城旅游度假区",
        "en": "Overseas Chinese Town Tourist Resort, Nanshan District, Shenzhen",
        "ja": "深セン市南山区オーバーシーズ チャイニーズ タウン ツーリスト リゾート",
        "ko": "화교 타운 관광 휴양지, 심천 난산 구"
      },
      {
        "zh": "深圳市龙华区观澜湖休闲旅游区",
        "en": "Mission Hills Leisure and Tourism Area, Longhua District, Shenzhen City",
        "ja": "深セン市龍華区ミッションヒルズレジャー観光エリア",
        "ko": "미션 힐스 레저 및 관광 지역, 심천시 룽화구"
      },
      {
        "zh": "梅州市梅县区雁南飞茶田景区",
        "en": "Yannanfei Tea Field Scenic Area, Meixian District, Meizhou City",
        "ja": "梅州市梅県区延南飛茶園風景区",
        "ko": "메이저우시 메이현구 옌난페이 차밭 풍경구"
      },
      {
        "zh": "广州市白云区白云山景区",
        "en": "Baiyun Mountain Scenic Area, Baiyun District, Guangzhou City",
        "ja": "広州市白雲区白雲山風景区",
        "ko": "광저우시 백운구 백운산 풍경구"
      },
      {
        "zh": "清远市连州市地下河旅游景区",
        "en": "Qingyuan City Lianzhou City Underground River Tourist Area",
        "ja": "清遠市 林州市地下河川観光区",
        "ko": "Qingyuan City Lianzhou City 지하 하천 관광 지역"
      },
      {
        "zh": "韶关市仁化县丹霞山景区",
        "en": "Danxia Mountain Scenic Area, Renhua County, Shaoguan City",
        "ja": "韶関市仁化県丹霞山風景区",
        "ko": "소관시 런화현 단샤산 풍경구"
      },
      {
        "zh": "佛山市南海区西樵山景区",
        "en": "Xiqiao Mountain Scenic Area, Nanhai District, Foshan City",
        "ja": "佛山市南海区西橋山風景区",
        "ko": "포산시 난하이구 서교산 풍경구"
      },
      {
        "zh": "佛山市顺德区长鹿旅游休博园",
        "en": "Changlu Tourism and Leisure Expo Park, Shunde District, Foshan City",
        "ja": "佛山市順徳区長鹿観光レジャー博覧園",
        "ko": "포산시 순더구 창루 관광레저 엑스포 공원"
      },
      {
        "zh": "惠州市博罗县罗浮山景区",
        "en": "Luofu Mountain Scenic Area, Boluo County, Huizhou City",
        "ja": "恵州市博羅県羅浮山風景区",
        "ko": "뤄푸산 풍경구, 후이저우시 볼뤄현"
      },
      {
        "zh": "中山市孙中山故里旅游区",
        "en": "Sun Yat-sen's Hometown Tourist Area, Zhongshan City",
        "ja": "孫文の故郷観光地、中山市",
        "ko": "쑨원의 고향 관광지, 중산시"
      },
      {
        "zh": "惠州市惠城区惠州西湖旅游景区",
        "en": "Huizhou West Lake Tourist Area, Huicheng District, Huizhou City",
        "ja": "恵州市恵城区恵州西湖観光区",
        "ko": "후이저우시 후이청구 후이저우 서호 관광 지역"
      },
      {
        "zh": "肇庆市端州区星湖旅游景区",
        "en": "Xinghu Tourist Area, Duanzhou District, Zhaoqing City",
        "ja": "肇慶市端州区興湖観光区",
        "ko": "자오칭시 단저우구 싱후 관광구"
      },
      {
        "zh": "江门市开平市开平碉楼文化旅游区",
        "en": "Kaiping Diaolou Cultural Tourism Zone, Kaiping City, Jiangmen City",
        "ja": "江門市開平市開平釣楼文化観光区",
        "ko": "장먼시 카이핑시 카이핑 디아오러우 문화관광지구"
      }
    ],
    "resorts": [
      {
        "zh": "珠海横琴长隆国际海洋度假区 ",
        "en": "Zhuhai Hengqin Chimelong International Ocean Resort",
        "ja": "珠海横琴長隆インターナショナル オーシャン リゾート",
        "ko": "주하이 헝친 창롱 인터내셔널 오션 리조트"
      },
      {
        "zh": "东部华侨城旅游度假区",
        "en": "Eastern Overseas Chinese Town Tourist Resort",
        "ja": "東部華僑城観光地",
        "ko": "동부화교마을 관광리조트"
      },
      {
        "zh": "河源巴伐利亚庄园",
        "en": "Heyuan Bavarian Manor",
        "ja": "河源バイエルン マナー",
        "ko": "허위안 바이에른 매너"
      }
    ],
    "hotels": [
      {
        "zh": "深圳光明温德姆至尊酒店",
        "en": "Shenzhen Guangming Wyndham Grand Hotel"
      },
      {
        "zh": "广州白水寨嘉华温泉酒店",
        "en": "Guangzhou Baishuizhai Jiahua Hot Spring Hotel"
      },
      {
        "zh": "广东迎宾馆",
        "en": "Guangdong Guest House"
      },
      {
        "zh": "深圳光明美爵酒店",
        "en": "Grand Mercure Shenzhen Guangming Hotel"
      },
      {
        "zh": "深圳康莱德酒店",
        "en": "Conrad Shenzhen"
      },
      {
        "zh": "深圳深铁皇冠假日酒店",
        "en": "Crowne Plaza Shenzhen Shenzhen"
      },
      {
        "zh": "深圳前海华侨城JW万豪酒店",
        "en": "JW Marriott Hotel Shenzhen Qianhai OCT"
      },
      {
        "zh": "广州卓美亚酒店",
        "en": "Jumeirah Hotel Guangzhou"
      },
      {
        "zh": "广州黄埔君澜酒店",
        "en": "Guangzhou Huangpu Narada Hotel"
      },
      {
        "zh": "台山市君海悦凤凰酒店有限公司",
        "en": "Taishan Junhaiyue Phoenix Hotel Co., Ltd."
      },
      {
        "zh": "广州W酒店",
        "en": "Guangzhou W Hotel"
      },
      {
        "zh": "广州南丰朗豪酒店",
        "en": "Langham Place Hotel Guangzhou Nanfeng"
      },
      {
        "zh": "佛山南海利泰皇冠假日酒店",
        "en": "Crowne Plaza Foshan Nanhai Litai"
      },
      {
        "zh": "佛山顺德铂尔曼酒店",
        "en": "Pullman Foshan Shunde"
      },
      {
        "zh": "深圳好日子皇冠假日酒店",
        "en": "Crowne Plaza Shenzhen"
      },
      {
        "zh": "大梅沙京基洲际度假酒店",
        "en": "InterContinental Dameisha Resort"
      },
      {
        "zh": "深圳市宝亨达国际大酒店",
        "en": "Shenzhen Baohengda International Hotel"
      },
      {
        "zh": "高明碧桂园凤凰酒店",
        "en": "Country Garden Phoenix Hotel Gaoming"
      },
      {
        "zh": "金沙湾国际大酒店",
        "en": "Golden Bay International Hotel"
      },
      {
        "zh": "佛山保利洲际酒店",
        "en": "Foshan Poly InterContinental Hotel"
      },
      {
        "zh": "梅州客天下国际大酒店",
        "en": "Meizhou Ketianxia International Hotel"
      },
      {
        "zh": "广州市圣丰索菲特大酒店",
        "en": "Sofitel Guangzhou Sunrich"
      },
      {
        "zh": "广州金叶子温泉度假酒店",
        "en": "Guangzhou Golden Leaf Hot Spring Resort Hotel"
      },
      {
        "zh": "巴黎半岛酒店",
        "en": "The Peninsula Paris"
      },
      {
        "zh": "珠海庆华国际酒店",
        "en": "Zhuhai Qinghua International Hotel"
      },
      {
        "zh": "东莞市厚街国际大酒店",
        "en": "Dongguan Houjie International Hotel"
      },
      {
        "zh": "珠海来魅力假日酒店",
        "en": "Zhuhai Charming Holiday Hotel"
      },
      {
        "zh": "惠州金海湾喜来登度假酒店",
        "en": "Sheraton Huizhou Golden Bay Resort"
      },
      {
        "zh": "广州市海怡星河湾酒店",
        "en": "Guangzhou Haiyi Galaxy Hotel"
      },
      {
        "zh": "深圳市东方银座美爵酒店",
        "en": "Grand Mercure Oriental Ginza Hotel Shenzhen"
      },
      {
        "zh": "惠州家路国际大酒店",
        "en": "Huizhou Jialu International Hotel"
      },
      {
        "zh": "广州九龙湖公主酒店",
        "en": "Guangzhou Jiulong Lake Princess Hotel"
      },
      {
        "zh": "广州富力君悦大酒店",
        "en": "Grand Hyatt Guangzhou"
      },
      {
        "zh": "广州科尔海悦酒店",
        "en": "Guangzhou Keer Haiyue Hotel"
      },
      {
        "zh": "深圳星河丽思卡尔顿酒店",
        "en": "Shenzhen Galaxy Ritz-Carlton Hotel"
      },
      {
        "zh": "深圳大中华喜来登酒店",
        "en": "Sheraton Shenzhen Futian Hotel"
      },
      {
        "zh": "广州富力丽思卡尔顿酒店",
        "en": "The Ritz-Carlton, Guangzhou"
      },
      {
        "zh": "广州星河湾酒店",
        "en": "Guangzhou Galaxy Hotel"
      },
      {
        "zh": "深圳宝利来国际大酒店",
        "en": "Shenzhen Baolilai International Hotel"
      },
      {
        "zh": "中山名座假日酒店",
        "en": "Zhongshan Mingzuo Holiday Hotel"
      },
      {
        "zh": "东莞华尔登国际酒店",
        "en": "Dongguan Walton International Hotel"
      },
      {
        "zh": "阳春东湖国际大酒店",
        "en": "Yangchun East Lake International Hotel"
      },
      {
        "zh": "海陵岛保利皇冠假日酒店",
        "en": "Crowne Plaza Hailing Island"
      },
      {
        "zh": "广州南沙大酒店",
        "en": "Guangzhou Nansha Hotel"
      },
      {
        "zh": "东莞观澜湖酒店",
        "en": "Dongguan Mission Hills Hotel"
      },
      {
        "zh": "深航国际酒店",
        "en": "Shenzhen Airlines International Hotel"
      },
      {
        "zh": "深圳华侨城大酒店",
        "en": "Shenzhen Overseas Chinese Town Hotel"
      },
      {
        "zh": "深圳龙岗珠江皇冠假日酒店",
        "en": "Crowne Plaza Shenzhen Longgang Pearl River"
      },
      {
        "zh": "佛山市恒安瑞士酒店",
        "en": "Swissotel Foshan Hengan"
      },
      {
        "zh": "深圳观澜格兰云天国际酒店",
        "en": "Grand Skylight International Hotel Guanlan Shenzhen"
      },
      {
        "zh": "深圳友和唐拉雅秀酒店",
        "en": "Shenzhen Youhetangla Hotel"
      },
      {
        "zh": "湛江市君豪酒店",
        "en": "Zhanjiang Junhao Hotel"
      },
      {
        "zh": "深圳市中海凯骊酒店",
        "en": "Shenzhen Zhonghai Kaili Hotel"
      },
      {
        "zh": "香格里拉大酒店（广州琶洲）",
        "en": "Shangri-La Hotel (Pazhou, Guangzhou)"
      },
      {
        "zh": "白云宾馆",
        "en": "Baiyun Hotel"
      },
      {
        "zh": "东莞市丰泰花园酒店",
        "en": "Dongguan Fengtai Garden Hotel"
      },
      {
        "zh": "珠海粤财假日酒店",
        "en": "Zhuhai Yuecai Holiday Hotel"
      },
      {
        "zh": "茂名市国际大酒店",
        "en": "Maoming International Hotel"
      },
      {
        "zh": "湛江康益广场皇冠假日酒店",
        "en": "Crowne Plaza Zhanjiang Kangyi Plaza"
      },
      {
        "zh": "广州市嘉逸国际酒店",
        "en": "Guangzhou Jiayi International Hotel"
      },
      {
        "zh": "揭阳市榕江大酒店",
        "en": "Jieyang Rongjiang Hotel"
      },
      {
        "zh": "广州首旅建国酒店",
        "en": "Guangzhou BTG Jianguo Hotel"
      },
      {
        "zh": "惠州康帝国际酒店",
        "en": "Huizhou Kande International Hotel"
      },
      {
        "zh": "罗浮山宝田国际度假会议酒店",
        "en": "Luofu Mountain Baotian International Resort and Conference Hotel"
      },
      {
        "zh": "东莞市塘厦三正半山酒店",
        "en": "Dongguan Tangxia Sanzheng Banshan Hotel"
      },
      {
        "zh": "河源市翔丰国际酒店",
        "en": "Heyuan Xiangfeng International Hotel"
      },
      {
        "zh": "汕头君华海逸酒店",
        "en": "Shantou Junhua Haiyi Hotel"
      },
      {
        "zh": "广州增城市碧桂园凤凰城酒店",
        "en": "Country Garden Phoenix Hotel Guangzhou Zengcheng"
      },
      {
        "zh": "东莞喜来登酒店",
        "en": "Sheraton Dongguan Hotel"
      },
      {
        "zh": "广东亚洲国际大酒店",
        "en": "Guangdong Asia International Hotel"
      },
      {
        "zh": "深圳观澜湖酒店",
        "en": "Shenzhen Mission Hills Hotel"
      },
      {
        "zh": "富苑皇冠假日套房酒店",
        "en": "Crowne Plaza Hotel & Suites Landmark"
      },
      {
        "zh": "深圳香格里拉大酒店",
        "en": "Shangri-La Hotel Shenzhen"
      },
      {
        "zh": "深圳阳光酒店",
        "en": "Shenzhen Sunshine Hotel"
      },
      {
        "zh": "广州东方宾馆",
        "en": "Guangzhou Dongfang Hotel"
      },
      {
        "zh": "花园酒店",
        "en": "Garden Hotel"
      },
      {
        "zh": "中国大酒店",
        "en": "China Hotel"
      },
      {
        "zh": "白天鹅宾馆",
        "en": "White Swan Hotel"
      },
      {
        "zh": "彭年万丽酒店",
        "en": "Renaissance Hotel Pengnian"
      },
      {
        "zh": "佛山宾馆",
        "en": "Foshan Hotel"
      },
      {
        "zh": "深圳威尼斯酒店",
        "en": "Shenzhen Venice Hotel"
      },
      {
        "zh": "广东嘉华酒店",
        "en": "Guangdong Jiahua Hotel"
      },
      {
        "zh": "开平潭江半岛酒店",
        "en": "Kaiping Tanjiang Peninsula Hotel"
      },
      {
        "zh": "汕头帝豪酒店",
        "en": "Shantou Royal Hotel"
      },
      {
        "zh": "珠海度假村酒店",
        "en": "Zhuhai Resort Hotel"
      }
    ]
  },
  "广西": {
    "a5": [
      {
        "zh": "崇左市花山岩画景区",
        "en": "Chongzuo City Huashan Rock Painting Scenic Area",
        "ja": "崇左市華山岩画風景区",
        "ko": "충쭤시 화산암벽화 풍경구"
      },
      {
        "zh": "柳州市程阳八寨景区",
        "en": "Liuzhou City Chengyang Bazhai Scenic Area",
        "ja": "柳州市城陽八寨風景区",
        "ko": "류저우시 청양 바자이 풍경구"
      },
      {
        "zh": "贺州市黄姚古镇景区",
        "en": "Huangyao Ancient Town Scenic Area, Hezhou City",
        "ja": "賀州市黄姚古鎮風景区",
        "ko": "황요고성 풍경명승구, 허저우시"
      },
      {
        "zh": "崇左市德天跨国瀑布景区",
        "en": "Chongzuo City Detian Transnational Waterfall Scenic Area",
        "ja": "崇左市德天国境瀑布風景区",
        "ko": "충쭤시 덕전국경폭포 관광지"
      },
      {
        "zh": "百色市百色起义纪念园景区",
        "en": "Baise Uprising Memorial Park Scenic Area, Baise City",
        "ja": "百色市百色蜂起記念公園風景区",
        "ko": "바이써시 바이써봉기기념공원 풍경명승구"
      },
      {
        "zh": "北海市涠洲岛南湾鳄鱼山景区",
        "en": "Crocodile Mountain Scenic Area, Nanwan, Weizhou Island, Beihai City",
        "ja": "北海市濰州島南湾鰐山風景区",
        "ko": "악어산 풍경명승구, 북해시 웨이저우다오 난완"
      },
      {
        "zh": "桂林市漓江风景区",
        "en": "Guilin Lijiang Scenic Area",
        "ja": "桂林麗江風景区",
        "ko": "구이린 리장 풍경구"
      },
      {
        "zh": "桂林市独秀峰•靖江王城景区",
        "en": "Guilin Duxiu Peak·Jingjiang Royal City Scenic Area",
        "ja": "桂林独秀峰・京江王都風景区",
        "ko": "계림 두수봉·징장왕성 풍경명승구"
      },
      {
        "zh": "南宁市青秀山风景名胜旅游区",
        "en": "Nanning Qingxiu Mountain Scenic Tourist Area",
        "ja": "南寧青秀山風景観光区",
        "ko": "난닝 칭수산 풍경구(Nanning Qingxiu Mountain Scenic Tourist Area)"
      },
      {
        "zh": "桂林市两江四湖•象山景区",
        "en": "Guilin Two Rivers and Four Lakes·Xiangshan Scenic Area",
        "ja": "桂林二河四湖・象山風景区",
        "ko": "계림 양강 4호·향산 풍경구"
      }
    ],
    "resorts": [
      {
        "zh": "桂林雁山旅游度假区 ",
        "en": "Guilin Yanshan Tourist Resort",
        "ja": "桂林燕山観光リゾート",
        "ko": "구이린 옌산 투어리스트 리조트"
      },
      {
        "zh": "大新明仕旅游度假区",
        "en": "Daxin Mingshi Tourist Resort",
        "ja": "大新名市観光リゾート",
        "ko": "다신 밍스 투어리스트 리조트"
      },
      {
        "zh": "北海银滩国家旅游度假区",
        "en": "Beihai Silver Beach National Tourism Resort",
        "ja": "北海シルバービーチ国家観光リゾート",
        "ko": "베이하이 실버 비치 국립 관광 리조트"
      },
      {
        "zh": "桂林阳朔遇龙河旅游度假区",
        "en": "Guilin Yangshuo Yulong River Tourist Resort",
        "ja": "桂林陽朔ユーロンリバー観光リゾート",
        "ko": "계림 양숴 위롱 리버 관광 리조트"
      }
    ],
    "hotels": [
      {
        "zh": "金紫荆星际大酒店",
        "en": "Golden Bauhinia Star Hotel"
      },
      {
        "zh": "玉林璟象酒店",
        "en": "Yulin Jingxiang Hotel"
      },
      {
        "zh": "柳州东城华美达广场酒店",
        "en": "Ramada Plaza Liuzhou Dongcheng"
      },
      {
        "zh": "北海银滩皇冠假日酒店",
        "en": "Crowne Plaza Beihai Silver Beach"
      },
      {
        "zh": "北海富丽华大酒店",
        "en": "Furama Hotel Beihai"
      },
      {
        "zh": "南宁荔园维景国际大酒店",
        "en": "Nanning Liyuan Metropark International Hotel"
      },
      {
        "zh": "崇左凯玄国际大酒店",
        "en": "Chongzuo Kaixuan International Hotel"
      },
      {
        "zh": "桂林香格里拉大酒店",
        "en": "Guilin Shangri-La Hotel"
      },
      {
        "zh": "金秀瑶族自治县盘王谷深航假日酒店",
        "en": "Shenzhen Airlines Holiday Inn Panwang Valley, Jinxiu Yao Autonomous County"
      },
      {
        "zh": "柳州丽笙酒店",
        "en": "Radisson Hotel Liuzhou"
      },
      {
        "zh": "桂林阳朔碧莲江景大酒店",
        "en": "Guilin Yangshuo Green Lotus River View Hotel"
      },
      {
        "zh": "广西白海豚酒店",
        "en": "Guangxi White Dolphin Hotel"
      },
      {
        "zh": "广西沃顿国际大酒店",
        "en": "Guangxi Wharton International Hotel"
      },
      {
        "zh": "柳州饭店",
        "en": "Liuzhou Hotel"
      },
      {
        "zh": "桂林漓江大瀑布饭店",
        "en": "Guilin Lijiang Waterfall Hotel"
      },
      {
        "zh": "北海香格里拉大饭店",
        "en": "Shangri-La Hotel, Beihai"
      },
      {
        "zh": "桂林喜来登饭店",
        "en": "Guilin Sheraton Hotel"
      }
    ]
  },
  "海南": {
    "a5": [
      {
        "zh": "三亚市天涯海角游览区",
        "en": "Sanya Tianya Haijiao Tourist Area",
        "ja": "三亜天亜海角観光区",
        "ko": "싼야 톈야 하이자오 관광 지역"
      },
      {
        "zh": "三亚市南山文化旅游区",
        "en": "Sanya Nanshan Cultural Tourism Zone",
        "ja": "三亜南山文化観光区",
        "ko": "싼야 난산 문화관광지구"
      },
      {
        "zh": "三亚市南山大小洞天旅游区",
        "en": "Sanya City Nanshan Big and Small Cave Tourist Area",
        "ja": "三亜市南山大小洞窟観光区",
        "ko": "싼야시 난산 크고 작은 동굴 관광 지역"
      },
      {
        "zh": "保亭县呀诺达雨林文化旅游区",
        "en": "Baoting County Yanoda Rainforest Cultural Tourism Area",
        "ja": "保亭県矢野田熱帯雨林文化観光区",
        "ko": "바오팅 현 야노다 열대우림 문화 관광 지역"
      },
      {
        "zh": "陵水县分界洲岛旅游区",
        "en": "Lingshui County Boundary Island Tourist Area",
        "ja": "陵水県境島観光区",
        "ko": "링수이현 분계도 관광지역"
      },
      {
        "zh": "保亭县海南槟榔谷黎苗文化旅游区",
        "en": "Baoting County Hainan Betel Valley Limiao Cultural Tourism Area",
        "ja": "海南保亭県ビンロウ谷立廟文化観光区",
        "ko": "바오팅 현 하이난 빈랑 계곡 리먀오 문화 관광 지역"
      },
      {
        "zh": "三亚市蜈支洲岛旅游区",
        "en": "Sanya Wuzhizhou Island Tourist Area",
        "ja": "三亜蜈支洲島観光区",
        "ko": "싼야 우즈저우다오 관광구"
      }
    ],
    "resorts": [
      {
        "zh": "万宁石梅湾旅游度假区",
        "en": "Wanning Shimei Bay Tourist Resort",
        "ja": "万寧石美湾観光リゾート",
        "ko": "완닝 쉬메이 베이 투어리스트 리조트"
      },
      {
        "zh": "琼海博鳌东屿岛旅游度假区",
        "en": "Qionghai Boao Dongyu Island Tourist Resort",
        "ja": "瓊海博鰲東裕島観光リゾート",
        "ko": "충하이 보아오 동위도 관광리조트"
      },
      {
        "zh": "三亚市亚龙湾旅游度假区",
        "en": "Sanya Yalong Bay Tourist Resort",
        "ja": "三亜亜龍湾観光リゾート",
        "ko": "싼야 야롱 베이 투어리스트 리조트"
      }
    ],
    "hotels": [
      {
        "zh": "华丰视家酒店",
        "en": "Huafeng Shijia Hotel"
      },
      {
        "zh": "三亚亚龙湾万豪度假酒店",
        "en": "Sanya Marriott Yalong Bay Resort"
      },
      {
        "zh": "三亚天通国际酒店",
        "en": "Sanya Tiantong International Hotel"
      },
      {
        "zh": "三亚湾皇冠假日度假酒店",
        "en": "Crowne Plaza Resort Sanya Bay"
      },
      {
        "zh": "三亚国光豪生度假酒店",
        "en": "Howard Johnson Guoguang Resort Sanya"
      },
      {
        "zh": "海口观澜湖酒店",
        "en": "Haikou Mission Hills Hotel"
      },
      {
        "zh": "三亚维景国际度假酒店",
        "en": "Sanya Metropark International Resort Hotel"
      },
      {
        "zh": "石梅湾艾美度假酒店",
        "en": "Le Méridien Shimei Bay Resort"
      },
      {
        "zh": "金茂三亚丽思卡尔顿酒店",
        "en": "The Ritz-Carlton, Sanya"
      },
      {
        "zh": "三亚阳光大酒店",
        "en": "Sanya Sunshine Hotel"
      },
      {
        "zh": "博鳌亚洲论坛大酒店",
        "en": "Boao Forum for Asia Hotel"
      },
      {
        "zh": "海口天佑大酒店",
        "en": "Haikou Tianyou Hotel"
      },
      {
        "zh": "三亚天域度假酒店",
        "en": "Sanya Tianyu Resort Hotel"
      },
      {
        "zh": "亚龙湾红树林度假酒店",
        "en": "Yalong Bay Mangrove Resort Hotel"
      },
      {
        "zh": "三亚亚龙湾希尔顿酒店",
        "en": "Hilton Sanya Yalong Bay Hotel"
      },
      {
        "zh": "博螯金海岸温泉大酒店",
        "en": "Bochao Golden Coast Hot Spring Hotel"
      },
      {
        "zh": "三亚银泰阳光度假酒店",
        "en": "Sanya Yintai Sunshine Resort Hotel"
      },
      {
        "zh": "三亚喜来登度假酒店",
        "en": "Sheraton Sanya Resort"
      },
      {
        "zh": "三亚绿发山海天金威万豪酒店",
        "en": "Sanya Lvfashan Haitian Marriott Hotel"
      }
    ]
  },
  "重庆": {
    "a5": [
      {
        "zh": "武陵山大裂谷景区",
        "en": "Wuling Mountain Great Rift Valley Scenic Area",
        "ja": "武陵山大地溝帯風景区",
        "ko": "무릉산 대지구대 풍경구"
      },
      {
        "zh": "白帝城•瞿塘峡景区",
        "en": "Baidicheng·Qutang Gorge Scenic Area",
        "ja": "白地城・曲塘渓谷風景区",
        "ko": "백제성·취당협 관광지"
      },
      {
        "zh": "大足石刻景区",
        "en": "Dazu Rock Carvings Scenic Area",
        "ja": "大足石刻風景区",
        "ko": "대족석각 풍경명승구"
      },
      {
        "zh": "小三峡-小小三峡旅游区",
        "en": "Little Three Gorges-Little Three Gorges Tourist Area",
        "ja": "小三峡-小三峡観光区",
        "ko": "소삼협-소삼협관광지구"
      },
      {
        "zh": "喀斯特旅游区",
        "en": "Karst tourist area",
        "ja": "カルスト観光地",
        "ko": "카르스트 관광지"
      },
      {
        "zh": "桃花源旅游景区",
        "en": "Peach Blossom Spring Tourist Attraction",
        "ja": "桃の花の春の観光名所",
        "ko": "복숭아꽃 봄 관광지"
      },
      {
        "zh": "万盛黑山谷-龙鳞石海风景区",
        "en": "Wansheng Black Valley-Longlin Stone Sea Scenic Area",
        "ja": "万生黒谷・龍林石海景区",
        "ko": "만성검은곡-용림석해풍경구"
      },
      {
        "zh": "金佛山景区",
        "en": "Jinfo Mountain Scenic Area",
        "ja": "金情報山風景区",
        "ko": "진포산 풍경구"
      },
      {
        "zh": "四面山景区",
        "en": "Simian Mountain Scenic Area",
        "ja": "四面山風景区",
        "ko": "유인산 풍경명승구"
      },
      {
        "zh": "龙缸景区",
        "en": "Longgang Scenic Area",
        "ja": "龍崗風景区",
        "ko": "롱강 풍경구"
      },
      {
        "zh": "阿依河景区",
        "en": "Ayi River Scenic Area",
        "ja": "阿儀川景勝地",
        "ko": "아이강 풍경구"
      },
      {
        "zh": "濯水景区",
        "en": "Zhuoshui Scenic Area",
        "ja": "卓水風景区",
        "ko": "Zhuoshui 풍경구"
      }
    ],
    "resorts": [
      {
        "zh": "石柱黄水旅游度假区",
        "en": "Shizhuhuangshui Tourist Resort",
        "ja": "石珠皇水観光リゾート",
        "ko": "스주황수이 투어리스트 리조트"
      },
      {
        "zh": "仙女山旅游度假区",
        "en": "Fairy Mountain Tourist Resort",
        "ja": "フェアリー マウンテン ツーリスト リゾート",
        "ko": "선녀산관광리조트"
      },
      {
        "zh": "重庆丰都南天湖旅游度假区",
        "en": "Chongqing Fengdu Nantian Lake Tourist Resort",
        "ja": "重慶豊都南天湖観光リゾート",
        "ko": "충칭 펑두 난티엔 레이크 투어리스트 리조트"
      }
    ],
    "hotels": [
      {
        "zh": "重庆金陵大饭店",
        "en": "Chongqing Jinling Hotel"
      },
      {
        "zh": "重庆两江假日酒店",
        "en": "Holiday Inn Chongqing Liangjiang"
      },
      {
        "zh": "诗城皇廷大酒店",
        "en": "Shicheng Royal Palace Hotel"
      },
      {
        "zh": "重庆市碧桂园凤城酒店有限公司",
        "en": "Chongqing Country Garden Fengcheng Hotel Co., Ltd."
      },
      {
        "zh": "重庆欧瑞大酒店",
        "en": "Chongqing Orui Hotel"
      },
      {
        "zh": "重庆华辰国际大酒店",
        "en": "Chongqing Huachen International Hotel"
      },
      {
        "zh": "重庆喜来登大酒店",
        "en": "Sheraton Chongqing Hotel"
      },
      {
        "zh": "悦来温德姆酒店",
        "en": "Yuelai Wyndham Hotel"
      },
      {
        "zh": "重庆润丽文旅产业有限公司华美达广场酒店",
        "en": "Chongqing Runli Cultural Tourism Industry Co., Ltd. Ramada Plaza Hotel"
      },
      {
        "zh": "重庆合川华地王朝大酒店",
        "en": "Chongqing Hechuan Huadi Dynasty Hotel"
      },
      {
        "zh": "重庆隆鑫玫瑰酒店",
        "en": "Chongqing Loncin Rose Hotel"
      },
      {
        "zh": "重庆市乐和乐都两江酒店",
        "en": "Chongqing Lehe Ledu Liangjiang Hotel"
      },
      {
        "zh": "云阳两江假日酒店",
        "en": "Yunyang Liangjiang Holiday Hotel"
      },
      {
        "zh": "重庆上邦温泉度假酒店",
        "en": "Chongqing Shangbang Hot Spring Resort Hotel"
      },
      {
        "zh": "重庆富力艾美酒店",
        "en": "Le Méridien Chongqing"
      },
      {
        "zh": "重庆维景国际大酒店",
        "en": "Chongqing Metropark International Hotel"
      },
      {
        "zh": "重庆贝迪颐园温泉度假酒店",
        "en": "Chongqing Beidi Summer Palace Hot Spring Resort Hotel"
      },
      {
        "zh": "重庆江鸿国际大饭店",
        "en": "Chongqing Jianghong International Hotel"
      },
      {
        "zh": "重庆国贸格兰维大酒店",
        "en": "Chongqing Guomao Granview Hotel"
      },
      {
        "zh": "天来酒店",
        "en": "Tianlai Hotel"
      },
      {
        "zh": "渝商国际大酒店",
        "en": "Yushang International Hotel"
      },
      {
        "zh": "重庆君豪大饭店",
        "en": "Chongqing Junhao Hotel"
      },
      {
        "zh": "重庆南方君临酒店",
        "en": "Chongqing Southern Junlin Hotel"
      },
      {
        "zh": "重庆世纪金源时代大饭店",
        "en": "Chongqing Century Jinyuan Times Hotel"
      }
    ]
  },
  "四川": {
    "a5": [
      {
        "zh": "成都市天台山景区",
        "en": "Chengdu Tiantai Mountain Scenic Area",
        "ja": "成都天台山風景区",
        "ko": "청두 천태산 풍경명승구"
      },
      {
        "zh": "阿坝州四姑娘山景区",
        "en": "Siguniang Mountain Scenic Area in Aba Prefecture",
        "ja": "アバ県四姑娘山風景区",
        "ko": "아바현 쓰구냥산 풍경구"
      },
      {
        "zh": "成都市安仁古镇景区",
        "en": "Anren Ancient Town Scenic Area in Chengdu",
        "ja": "成都の安仁古城風景区",
        "ko": "청두 안런 고대 마을 풍경구"
      },
      {
        "zh": "成都市青城山-都江堰旅游景区",
        "en": "Chengdu Qingcheng Mountain-Dujiangyan Tourist Attraction",
        "ja": "成都青城山-都江堰観光名所",
        "ko": "청두 청성산-두장옌 관광명소"
      },
      {
        "zh": "乐山市峨眉山景区",
        "en": "Leshan City Emeishan Scenic Area",
        "ja": "楽山市峨眉山風景区",
        "ko": "러산시 어메이산 풍경구"
      },
      {
        "zh": "阿坝州九寨沟景区",
        "en": "Jiuzhaigou Scenic Area in Aba Prefecture",
        "ja": "アバ県九寨溝風景区",
        "ko": "아바현 주자이거우 풍경구"
      },
      {
        "zh": "乐山市乐山大佛景区",
        "en": "Leshan Giant Buddha Scenic Area",
        "ja": "楽山大仏風景区",
        "ko": "러산 대불 풍경구"
      },
      {
        "zh": "阿坝州黄龙风景名胜区",
        "en": "Huanglong Scenic Area in Aba Prefecture",
        "ja": "アバ県黄龍風景区",
        "ko": "아바현 황룡풍경구"
      },
      {
        "zh": "广安市邓小平故里旅游区",
        "en": "Deng Xiaoping’s Hometown Tourist Area in Guang’an City",
        "ja": "広安市の鄧小平の故郷観光地",
        "ko": "덩샤오핑의 고향 광안시 관광지"
      },
      {
        "zh": "南充市阆中古城旅游景区",
        "en": "Langzhong Ancient City Tourist Attraction in Nanchong City",
        "ja": "南充市の朗中古城観光名所",
        "ko": "난충시 랑중고성 관광명소"
      },
      {
        "zh": "绵阳市羌城旅游区",
        "en": "Mianyang Qiangcheng Tourist Area",
        "ja": "綿陽強城観光区",
        "ko": "면양강성 관광구"
      },
      {
        "zh": "阿坝州汶川特别旅游区",
        "en": "Aba Prefecture Wenchuan Special Tourist Area",
        "ja": "アバ県汶川特別観光区",
        "ko": "아바현 원촨 특별 관광 지역"
      },
      {
        "zh": "广元市剑门蜀道剑门关旅游景区",
        "en": "Jianmenguan Tourist Scenic Area, Jianmen Shu Road, Guangyuan City",
        "ja": "広元市建門朔路建門関観光風景区",
        "ko": "광위안시 Jianmen Shu Road Jianmenguan 관광 풍경구"
      },
      {
        "zh": "南充市朱德故里景区",
        "en": "Nanchong City Zhu De’s Hometown Scenic Area",
        "ja": "南充市朱徳の故郷風景区",
        "ko": "난충시 주더의 고향 풍경명승구"
      },
      {
        "zh": "甘孜州海螺沟景区",
        "en": "Hailuogou Scenic Area in Ganzi Prefecture",
        "ja": "甘孜県海螺溝風景区",
        "ko": "간즈현 하이뤄거우 풍경구"
      },
      {
        "zh": "雅安市碧峰峡旅游景区",
        "en": "Bifeng Gorge Tourist Area in Ya'an City",
        "ja": "雅安市碧峰峡観光地",
        "ko": "야안시 비봉협 관광지"
      },
      {
        "zh": "巴中市光雾山旅游景区",
        "en": "Bazhong City Guangwu Mountain Tourist Scenic Area",
        "ja": "八中市広武山観光風景区",
        "ko": "바중시 광무산 관광풍경구"
      },
      {
        "zh": "甘孜州稻城亚丁旅游景区",
        "en": "Daocheng Yading tourist attraction in Ganzi Prefecture",
        "ja": "甘孜県の稲城亜丁観光名所",
        "ko": "간즈현 다오청야딩 관광명소"
      }
    ],
    "resorts": [
      {
        "zh": "成都西岭雪山-花水湾旅游度假区",
        "en": "Chengdu Xiling Snow Mountain-Huashuiwan Tourist Resort",
        "ja": "成都西陵雪山-華水湾観光リゾート",
        "ko": "청두 시링 설산-화수이완 관광리조트"
      },
      {
        "zh": "宜宾蜀南竹海旅游度假区",
        "en": "Yibin Shunan Bamboo Sea Tourist Resort",
        "ja": "宜賓周南竹海観光リゾート",
        "ko": "이빈 슈난 뱀부 씨 투어리스트 리조트"
      },
      {
        "zh": "邛海旅游度假区",
        "en": "Qionghai Tourist Resort",
        "ja": "瓊海観光リゾート",
        "ko": "충하이 관광리조트"
      },
      {
        "zh": "成都天府青城康养休闲旅游度假区",
        "en": "Chengdu Tianfu Qingcheng Kangyang Leisure and Tourism Resort",
        "ja": "成都 天府 青城康陽レジャー ツーリズム リゾート",
        "ko": "청두 티안푸 칭청 강양 레저 관광 리조트"
      },
      {
        "zh": "峨眉山市峨秀湖旅游度假区",
        "en": "Emeishan City Exiu Lake Tourist Resort",
        "ja": "峨眉山市Exiu Lake Tourist Resort",
        "ko": "어메이산시 엑시우후 관광리조트"
      }
    ],
    "hotels": [
      {
        "zh": "雅安正黄希尔顿逸林酒店",
        "en": "DoubleTree by Hilton Hotel Ya'an Zhenghuang"
      },
      {
        "zh": "雅安皇冠假日酒店",
        "en": "Crowne Plaza Ya'an"
      },
      {
        "zh": "德阳汉瑞酒店",
        "en": "Deyang Hanrui Hotel"
      },
      {
        "zh": "成都滨江希尔顿逸林酒店",
        "en": "DoubleTree by Hilton Hotel Chengdu Binjiang"
      },
      {
        "zh": "豪威益国际大酒店",
        "en": "Haoweiyi International Hotel"
      },
      {
        "zh": "宜宾城市名人酒店有限公司",
        "en": "Yibin City Celebrity Hotel Co., Ltd."
      },
      {
        "zh": "广元天成大酒店",
        "en": "Guangyuan Tiancheng Hotel"
      },
      {
        "zh": "金海名都大酒店",
        "en": "Jinhai Mingdu Hotel"
      },
      {
        "zh": "乐山市红珠山宾馆",
        "en": "Leshan Hongzhushan Hotel"
      },
      {
        "zh": "阿坝州九寨沟天源豪生度假酒店",
        "en": "Howard Johnson Jiuzhaigou Tianyuan Resort Hotel, Aba Prefecture"
      },
      {
        "zh": "成都保利皇冠假日酒店",
        "en": "Crowne Plaza Chengdu"
      },
      {
        "zh": "自贡檀木林宾馆",
        "en": "Zigong Tanmulin Hotel"
      },
      {
        "zh": "成都宏鼎温德姆至尊豪廷大酒店",
        "en": "Chengdu Hongding Wyndham Grand Plaza Royale"
      },
      {
        "zh": "成都明宇尚雅饭店",
        "en": "Chengdu Minyoun Shangya Hotel"
      },
      {
        "zh": "四川岷山饭店",
        "en": "Sichuan Minshan Hotel"
      },
      {
        "zh": "成都世纪城天堂洲际大饭店",
        "en": "Chengdu Century City Paradise InterContinental Hotel"
      },
      {
        "zh": "成都城市名人酒店",
        "en": "Chengdu City Celebrity Hotel"
      },
      {
        "zh": "岷江东湖饭店",
        "en": "Minjiang East Lake Hotel"
      },
      {
        "zh": "青城（豪生）国际酒店",
        "en": "Qingcheng (Howard Johnson) International Hotel"
      },
      {
        "zh": "成都香格里拉大酒店",
        "en": "Shangri-La Hotel Chengdu"
      },
      {
        "zh": "绵阳富乐山九洲国际酒店",
        "en": "Mianyang Fuleshan Jiuzhou International Hotel"
      },
      {
        "zh": "宜宾竹海世外桃源度假酒店",
        "en": "Yibin Zhuhai Paradise Resort Hotel"
      },
      {
        "zh": "西藏饭店（成都）",
        "en": "Tibet Hotel (Chengdu)"
      },
      {
        "zh": "四川广安思源酒店",
        "en": "Sichuan Guang'an Siyuan Hotel"
      },
      {
        "zh": "四川泸州酒城宾馆",
        "en": "Sichuan Luzhou Wine City Hotel"
      },
      {
        "zh": "成都望江宾馆",
        "en": "Chengdu Wangjiang Hotel"
      },
      {
        "zh": "成都家园国际酒店",
        "en": "Chengdu Homeland International Hotel"
      },
      {
        "zh": "九寨天堂洲际大饭店",
        "en": "Jiuzhai Paradise InterContinental Hotel"
      },
      {
        "zh": "总府皇冠假日酒店",
        "en": "Crowne Plaza Hotel Capital City"
      },
      {
        "zh": "四川锦江宾馆",
        "en": "Sichuan Jinjiang Hotel"
      }
    ]
  },
  "贵州": {
    "a5": [
      {
        "zh": "黔西南州万峰林景区",
        "en": "Wanfenglin Scenic Area in Qianxinan Prefecture",
        "ja": "黔西南県万峰林風景区",
        "ko": "Qianxinan 현의 Wanfenglin 풍경구"
      },
      {
        "zh": "毕节市织金洞景区",
        "en": "Bijie City Zhijin Cave Scenic Area",
        "ja": "畢節市紫金洞風景区",
        "ko": "Bijie City Zhijin Cave Scenic Area"
      },
      {
        "zh": "安顺市黄果树瀑布景区",
        "en": "Anshun Huangguoshu Waterfall Scenic Area",
        "ja": "安順黄国樹滝風景区",
        "ko": "안순황과수폭포 관광지"
      },
      {
        "zh": "安顺市西秀区龙宫景区",
        "en": "Dragon Palace Scenic Area, Xixiu District, Anshun City",
        "ja": "安順市西秀区龍宮風景区",
        "ko": "안순시 시시우구 용궁 풍경명승구"
      },
      {
        "zh": "毕节市黔西县百里杜鹃景区",
        "en": "Baili Rhododendron Scenic Area, Qianxi County, Bijie City",
        "ja": "畢節市銭西県百里シャクナゲ風景区",
        "ko": "비제시 첸시현 바이리 진달래 풍경명승구"
      },
      {
        "zh": "黔南布依族苗族自治州荔波县樟江景区",
        "en": "Zhangjiang Scenic Area, Libo County, Qiannan Buyi and Miao Autonomous Prefecture",
        "ja": "黔南扶一ミャオ族自治州茘波県張江風景区",
        "ko": "장장 풍경구, 리보 현, 첸난 부의 및 먀오족 자치주"
      },
      {
        "zh": "贵阳市花溪区青岩古镇景区",
        "en": "Qingyan Ancient Town Scenic Area, Huaxi District, Guiyang City",
        "ja": "貴陽市華西区青岩古城風景区",
        "ko": "구이양시 화시구 칭옌 고대 마을 풍경구"
      },
      {
        "zh": "铜仁市江口县梵净山旅游区",
        "en": "Fanjingshan Tourist Area, Jiangkou County, Tongren City",
        "ja": "銅仁市江口県梵景山観光区",
        "ko": "퉁런시 장커우현 범징산 관광구"
      },
      {
        "zh": "黔东南州镇远县镇远古城旅游景区",
        "en": "Zhenyuan Ancient City Tourist Area, Zhenyuan County, Qiandongnan Prefecture",
        "ja": "黔東南県鎮源県鎮源古城観光区",
        "ko": "전위안 고대 도시 관광 지역, 첸둥난 현 전위안 현"
      },
      {
        "zh": "遵义市赤水市赤水丹霞旅游区",
        "en": "Chishui Danxia Tourist Area, Chishui City, Zunyi City",
        "ja": "赤水市丹霞観光区、淳義市",
        "ko": "쭌이시 츠수이시 츠수이 단샤 관광구"
      }
    ],
    "resorts": [
      {
        "zh": "赤水市赤水河谷旅游度假区",
        "en": "Chishui City Chishui River Valley Tourist Resort",
        "ja": "赤水市赤水河渓谷観光リゾート",
        "ko": "치수이시 치수이강 계곡 관광리조트"
      },
      {
        "zh": "六盘水市野玉海山地旅游度假区",
        "en": "Liupanshui City Yeyuhai Mountain Tourist Resort",
        "ja": "六盤水市野玉海山観光リゾート",
        "ko": "Liupanshui City Yeyuhai Mountain Tourist Resort"
      }
    ],
    "hotels": [
      {
        "zh": "茅台镇衡昌洲际酒店",
        "en": "Maotai Town Hengchang InterContinental Hotel"
      },
      {
        "zh": "贵州小七孔施柏阁大观酒店",
        "en": "Guizhou Xiaoqikong Shibaige Grand View Hotel"
      },
      {
        "zh": "百泉大酒店",
        "en": "Baiquan Hotel"
      },
      {
        "zh": "荔波四季花园酒店",
        "en": "Libo Four Seasons Garden Hotel"
      },
      {
        "zh": "金黔嘉华国际大酒店",
        "en": "Jinqian Jiahua International Hotel"
      },
      {
        "zh": "安顺黄果树福朋喜来登酒店",
        "en": "Four Points by Sheraton Anshun Huangguoshu"
      },
      {
        "zh": "铜仁九宜城温德姆至尊酒店",
        "en": "Tongren Jiuyicheng Wyndham Grand Hotel"
      },
      {
        "zh": "万绿城铂瑞兹酒店",
        "en": "Prinz Hotel Wanlvcheng"
      },
      {
        "zh": "贵阳花溪福朋喜来登酒店",
        "en": "Four Points by Sheraton Guiyang Huaxi"
      },
      {
        "zh": "贵阳万丽酒店",
        "en": "Renaissance Guiyang Hotel"
      },
      {
        "zh": "铜仁市锦江宾馆",
        "en": "Tongren Jinjiang Hotel"
      },
      {
        "zh": "仁怀温泉大酒店",
        "en": "Renhuai Hot Spring Hotel"
      },
      {
        "zh": "仰阿莎国际酒店",
        "en": "Yang Asha International Hotel"
      },
      {
        "zh": "天际万国酒店",
        "en": "Tianji Wanguo Hotel"
      },
      {
        "zh": "六盘水星俪岚酒店",
        "en": "Liupan Mercury Lilan Hotel"
      },
      {
        "zh": "遵义开元名都大酒店",
        "en": "Zunyi New Century Grand Hotel"
      },
      {
        "zh": "铜仁国宾馆",
        "en": "Tongren State Guesthouse"
      },
      {
        "zh": "六盘水福朋喜来登酒店",
        "en": "Four Points by Sheraton Liupanshui"
      },
      {
        "zh": "安顺澳维酒店",
        "en": "Anshun Aowei Hotel"
      },
      {
        "zh": "安顺豪生温泉度假酒店",
        "en": "Howard Johnson Hot Spring Resort Anshun"
      },
      {
        "zh": "安顺百灵希尔顿逸林酒店",
        "en": "DoubleTree by Hilton Hotel Anshun Bailing"
      },
      {
        "zh": "贵州饭店·贵宾楼",
        "en": "Guizhou Hotel·VIP Building"
      },
      {
        "zh": "匀东·贵州饭店",
        "en": "Yundong·Guizhou Hotel"
      },
      {
        "zh": "盘州月亮山庄酒店",
        "en": "Panzhou Moon Villa Hotel"
      },
      {
        "zh": "遵义贵州饭店",
        "en": "Zunyi Guizhou Hotel"
      },
      {
        "zh": "贵州卢浮宫金熙酒店",
        "en": "Guizhou Louvre Jinxi Hotel"
      },
      {
        "zh": "圣地皇家金煦酒店",
        "en": "Holy Land Royal Jinxu Hotel"
      },
      {
        "zh": "贵州酒店集团荷城花园酒店",
        "en": "Guizhou Hotel Group Hecheng Garden Hotel"
      },
      {
        "zh": "保利富豪温泉酒店",
        "en": "Poly Regal Hot Spring Hotel"
      },
      {
        "zh": "黔西南州富康国际酒店",
        "en": "Qianxinan Fukang International Hotel"
      },
      {
        "zh": "贵阳世纪金源大饭店",
        "en": "Guiyang Century Jinyuan Hotel"
      },
      {
        "zh": "贵阳喜来登贵航酒店",
        "en": "Sheraton Guiyang Hotel"
      }
    ]
  },
  "云南": {
    "a5": [
      {
        "zh": "腾冲市和顺古镇景区",
        "en": "Heshun Ancient Town Scenic Area in Tengchong City",
        "ja": "騰衝市和順古鎮風景区",
        "ko": "텅충시 허순고성 풍경명승구"
      },
      {
        "zh": "昆明市石林风景区",
        "en": "Kunming Stone Forest Scenic Area",
        "ja": "昆明石林風景区",
        "ko": "쿤밍 석림 풍경구"
      },
      {
        "zh": "丽江市玉龙雪山景区",
        "en": "Lijiang Jade Dragon Snow Mountain Scenic Area",
        "ja": "麗江玉龍雪山風景区",
        "ko": "리장 옥룡설산 풍경구"
      },
      {
        "zh": "西双版纳州中科院西双版纳热带植物园",
        "en": "Xishuangbanna Tropical Botanical Garden, Chinese Academy of Sciences, Xishuangbanna Prefecture",
        "ja": "西双版納県中国科学院西双版納熱帯植物園",
        "ko": "시솽반나(Xishuangbanna) 현 중국과학원 시솽반나 열대 식물원"
      },
      {
        "zh": "丽江市丽江古城景区",
        "en": "Lijiang City Lijiang Ancient Town Scenic Area",
        "ja": "麗江市 麗江古城風景区",
        "ko": "리장시 리장 고대 마을 풍경구"
      },
      {
        "zh": "大理州崇圣寺三塔文化旅游区",
        "en": "Dali Prefecture Chongsheng Temple Three Pagodas Cultural Tourism Area",
        "ja": "大理県崇聖寺三塔文化観光区",
        "ko": "다리현 총성사 삼탑 문화 관광 지역"
      },
      {
        "zh": "迪庆州普达措国家公园",
        "en": "Pudacuo National Park, Diqing Prefecture",
        "ja": "迪清県保達嶽国立公園",
        "ko": "푸다춰 국립공원, 디칭현"
      },
      {
        "zh": "昆明市昆明世博园景区",
        "en": "Kunming World Expo Park Scenic Area, Kunming City",
        "ja": "昆明市、昆明世界博覧公園風景区",
        "ko": "쿤밍 세계 엑스포 공원 풍경구, 쿤밍시"
      },
      {
        "zh": "保山市火山热海旅游区",
        "en": "Baoshan City Volcano Hot Sea Tourist Area",
        "ja": "宝山市火山熱海観光区",
        "ko": "바오산시 화산 온천 관광 지역"
      },
      {
        "zh": "文山州普者黑旅游景区",
        "en": "Wenshan Prefecture Puzhehei Tourist Attraction",
        "ja": "文山県普済平観光名所",
        "ko": "원산현 푸저헤이 관광명소"
      }
    ],
    "resorts": [
      {
        "zh": "德宏芒市孔雀湖旅游度假区",
        "en": "Dehong Mangshi Peacock Lake Tourist Resort",
        "ja": "徳紅芒市孔雀湖観光リゾート",
        "ko": "덕홍 망시 공작호 관광리조트"
      },
      {
        "zh": "阳宗海旅游度假区",
        "en": "Yangzonghai Tourist Resort",
        "ja": "陽宗海観光リゾート",
        "ko": "양종하이 관광리조트"
      },
      {
        "zh": "西双版纳旅游度假区",
        "en": "Xishuangbanna Tourist Resort",
        "ja": "西双版納観光リゾート",
        "ko": "시솽반나 투어리스트 리조트"
      },
      {
        "zh": "玉溪抚仙湖旅游度假区",
        "en": "Yuxi Fuxian Lake Tourist Resort",
        "ja": "玉渓福仙湖観光リゾート",
        "ko": "Yuxi Fuxian Lake Tourist Resort"
      },
      {
        "zh": "大理古城旅游度假区",
        "en": "Dali Ancient Town Tourist Resort",
        "ja": "大理古城観光リゾート",
        "ko": "다리 고대 마을 관광 휴양지"
      }
    ],
    "hotels": [
      {
        "zh": "瑞丽市景成地海温泉度假中心",
        "en": "Ruili Jingcheng Dihai Hot Spring Resort Center"
      },
      {
        "zh": "昆明新南亚风情园商贸有限公司豪生大酒店",
        "en": "Kunming New South Asia Style Garden Trading Co., Ltd. Howard Johnson Hotel"
      },
      {
        "zh": "曲靖官房大酒店",
        "en": "Qujing Guanfang Hotel"
      },
      {
        "zh": "芒市宾馆",
        "en": "Mangshi Hotel"
      },
      {
        "zh": "丽江大港旺宝国际饭店",
        "en": "Lijiang Dagang Wangbao International Hotel"
      },
      {
        "zh": "红河官房大酒店",
        "en": "Honghe Guanfang Hotel"
      },
      {
        "zh": "昆明世纪金源大饭店",
        "en": "Kunming Century Jinyuan Hotel"
      },
      {
        "zh": "香格里拉天界神川大酒店",
        "en": "Shangri-La Tianjie Shenchuan Hotel"
      },
      {
        "zh": "腾冲官房大酒店",
        "en": "Tengchong Guanfang Hotel"
      },
      {
        "zh": "翠湖宾馆",
        "en": "Green Lake Hotel"
      },
      {
        "zh": "丽江官房大酒店",
        "en": "Lijiang Guanfang Hotel"
      },
      {
        "zh": "昆明佳华广场酒店",
        "en": "Kunming Jiahua Plaza Hotel"
      }
    ]
  },
  "西藏": {
    "a5": [
      {
        "zh": "拉萨市布达拉宫景区",
        "en": "Potala Palace Scenic Area in Lhasa",
        "ja": "ラサ市ポタラ宮風景区",
        "ko": "라싸 포탈라궁 관광지"
      },
      {
        "zh": "拉萨市大昭寺景区",
        "en": "Jokhang Temple Scenic Area in Lhasa",
        "ja": "ラサのジョカン寺風景区",
        "ko": "라싸 조캉사(Jokhang Temple) 관광지"
      },
      {
        "zh": "林芝市巴松措景区",
        "en": "Linzhi Basongcuo Scenic Area",
        "ja": "臨芝八松郭風景区",
        "ko": "린즈 바송궈 풍경구"
      },
      {
        "zh": "日喀则市扎什伦布寺景区",
        "en": "Tashilhunpo Temple Scenic Area in Shigatse City",
        "ja": "シガツェ市タシルンポ寺景勝地",
        "ko": "시가체시의 타실훈포 사원 풍경구"
      },
      {
        "zh": "林芝市雅鲁藏布大峡谷景区",
        "en": "Linzhi City Yarlung Zangbo Grand Canyon Scenic Area",
        "ja": "臨志市ヤルンザンボ大峡谷風景区",
        "ko": "린즈시 야룽장보 대협곡 풍경명승구"
      }
    ],
    "resorts": [
      {
        "zh": "林芝市鲁朗小镇旅游度假区",
        "en": "Linzhi City Lulang Town Tourist Resort",
        "ja": "臨志市鹿浪鎮観光リゾート",
        "ko": "린즈시 루랑진 관광리조트"
      }
    ],
    "hotels": [
      {
        "zh": "拉萨圣地天堂洲际大饭店",
        "en": "Lhasa Paradise InterContinental Hotel"
      },
      {
        "zh": "拉萨饭店贵宾楼",
        "en": "Lhasa Hotel VIP Building"
      },
      {
        "zh": "拉萨瑞吉度假酒店",
        "en": "The St. Regis Lhasa Resort"
      }
    ]
  },
  "陕西": {
    "a5": [
      {
        "zh": "咸阳市乾陵景区",
        "en": "Xianyang Qianling Scenic Area",
        "ja": "咸陽乾陵風景区",
        "ko": "셴양 첸링 풍경명승구"
      },
      {
        "zh": "延安市延川黄河乾坤湾景区",
        "en": "Yanchuan Yellow River Qiankun Bay Scenic Area",
        "ja": "延川黄河乾昆湾風景区",
        "ko": "옌촨 황허 첸쿤만 풍경구"
      },
      {
        "zh": "黄河壶口瀑布旅游区(陕西省延安市·山西省临汾市)",
        "en": "Yellow River Hukou Waterfall Tourist Area (Yan'an City, Shaanxi Province, Linfen City, Shanxi Province)",
        "ja": "黄河湖口瀑布観光区（陝西省延安市、山西省臨汾市）",
        "ko": "황하후커우폭포 관광지(산시성 옌안시, 산시성 린펀시)"
      },
      {
        "zh": "西安市秦始皇帝陵博物院景区",
        "en": "Xi'an Qin Shihuang Mausoleum Museum Scenic Area",
        "ja": "西安秦の始皇帝陵博物館風景区",
        "ko": "시안 진시황릉 박물관 풍경구"
      },
      {
        "zh": "西安市华清宫景区",
        "en": "Xi'an Huaqing Palace Scenic Area",
        "ja": "西安華清宮風景区",
        "ko": "시안화청궁 풍경구"
      },
      {
        "zh": "延安市黄帝陵景区",
        "en": "Huangdi Mausoleum Scenic Area in Yan'an City",
        "ja": "延安市黄帝陵風景区",
        "ko": "옌안시 황제릉 풍경명승구"
      },
      {
        "zh": "渭南市华山风景区",
        "en": "Weinan City Huashan Scenic Area",
        "ja": "渭南市華山風景区",
        "ko": "웨이난시 화산 풍경구"
      },
      {
        "zh": "西安市大雁塔-大唐芙蓉园景区",
        "en": "Xi'an Big Wild Goose Pagoda-Datang Furong Garden Scenic Area",
        "ja": "西安大雁塔-大唐芙蓉園風景区",
        "ko": "시안 큰 기러기탑-다탕푸롱 정원 풍경구"
      },
      {
        "zh": "宝鸡市法门文化景区",
        "en": "Famen Cultural Scenic Area, Baoji City",
        "ja": "宝鶏市法門文化風景区",
        "ko": "바오지시 법문문화풍경구"
      },
      {
        "zh": "商洛市金丝峡景区",
        "en": "Shangluo City Jinsi Gorge Scenic Area",
        "ja": "商洛市金西峡風景区",
        "ko": "상뤄시 진사협 관광지"
      },
      {
        "zh": "宝鸡市太白山旅游景区",
        "en": "Baoji City Taibai Mountain Tourist Attraction",
        "ja": "宝鶏市太白山観光名所",
        "ko": "바오지시 태백산 관광지"
      },
      {
        "zh": "西安市城墙•碑林历史文化景区",
        "en": "Xi'an City Wall·Stele Forest Historical and Cultural Scenic Area",
        "ja": "西安城壁・石碑林歴史文化景観区",
        "ko": "시안성벽·비림역사문화경치구"
      },
      {
        "zh": "延安市延安革命纪念地景区",
        "en": "Yan'an Revolution Memorial Scenic Area, Yan'an City",
        "ja": "延安市延安革命記念景勝地",
        "ko": "옌안시 옌안혁명기념풍경구"
      },
      {
        "zh": "西安市大明宫旅游景区",
        "en": "Xi'an Daming Palace Tourist Attraction",
        "ja": "西安大明宮観光名所",
        "ko": "시안 대명궁 관광명소"
      }
    ],
    "resorts": [
      {
        "zh": "商洛市牛背梁旅游度假区",
        "en": "Niubiliang Tourist Resort, Shangluo City",
        "ja": "牛辺梁観光リゾート、商洛市",
        "ko": "니우빌리앙 관광리조트, 상뤄시"
      },
      {
        "zh": "宝鸡市太白山温泉旅游度假区",
        "en": "Baoji Taibai Mountain Hot Spring Tourist Resort",
        "ja": "宝鶏太白山温泉観光リゾート",
        "ko": "바오지 태백산 온천 관광리조트"
      }
    ],
    "hotels": [
      {
        "zh": "安康瑞斯丽酒店",
        "en": "Ankang Ruisili Hotel"
      },
      {
        "zh": "海棠太白度假酒店",
        "en": "Haitang Taibai Resort Hotel"
      },
      {
        "zh": "西安经开洲际酒店",
        "en": "Xi'an Jingkai InterContinental Hotel"
      },
      {
        "zh": "西安凯悦酒店",
        "en": "Hyatt Regency Xi'an"
      },
      {
        "zh": "西安豪享来温德姆至尊酒店",
        "en": "Xi'an Haoxianlai Wyndham Grand Hotel"
      },
      {
        "zh": "西安高新希尔顿酒店",
        "en": "Xi'an Hi-Tech Hilton Hotel"
      },
      {
        "zh": "西安悦豪酒店",
        "en": "Xi'an Yuehao Hotel"
      },
      {
        "zh": "西安威斯汀大酒店",
        "en": "The Westin Xi'an"
      },
      {
        "zh": "西安皇冠假日酒店",
        "en": "Crowne Plaza Xi'an"
      },
      {
        "zh": "西安赛瑞喜来登大酒店",
        "en": "Sheraton Xi'an Serui Hotel"
      },
      {
        "zh": "西安阳光国际大酒店",
        "en": "Xi'an Sunshine International Hotel"
      },
      {
        "zh": "榆林市永昌国际酒店",
        "en": "Yulin Yongchang International Hotel"
      },
      {
        "zh": "西安建国饭店",
        "en": "Xi'an Jianguo Hotel"
      },
      {
        "zh": "香格里拉大酒店（西安）",
        "en": "Shangri-La Hotel (Xi'an)"
      },
      {
        "zh": "西安索菲特酒店",
        "en": "Sofitel Xi'an"
      },
      {
        "zh": "西安大景城堡酒店",
        "en": "Xi'an Dajing Castle Hotel"
      },
      {
        "zh": "西安喜来登大酒店",
        "en": "Sheraton Xi'an Hotel"
      }
    ]
  },
  "甘肃": {
    "a5": [
      {
        "zh": "甘南州冶力关旅游区",
        "en": "Yeliguan Tourist Area, Gannan Prefecture",
        "ja": "甘南県イェリグアン観光地",
        "ko": "간난현 예리관 관광구"
      },
      {
        "zh": "陇南市官鹅沟景区",
        "en": "Longnan City Guan'egou Scenic Area",
        "ja": "隴南市観哈溝風景区",
        "ko": "용남시 관어구 풍경명승구"
      },
      {
        "zh": "嘉峪关市嘉峪关文物景区",
        "en": "Jiayuguan Cultural Relics Scenic Area, Jiayuguan City",
        "ja": "嘉峪関市文化財風景区、嘉峪関市",
        "ko": "가욕관시 가욕관 문화 유적 풍경구"
      },
      {
        "zh": "平凉市崆峒山风景名胜区",
        "en": "Pingliang City Kongtong Mountain Scenic Area",
        "ja": "平涼市崗通山風景区",
        "ko": "핑량시 공통산 풍경명승구"
      },
      {
        "zh": "天水市麦积山景区",
        "en": "Maiji Mountain Scenic Area, Tianshui City",
        "ja": "天水市麦鶏山風景区",
        "ko": "마이지산 풍경구, 텐수이시"
      },
      {
        "zh": "酒泉市鸣沙山月牙泉景区",
        "en": "Jiuquan City Mingsha Mountain Crescent Spring Scenic Area",
        "ja": "酒泉市鳴沙山三日月泉風景区",
        "ko": "주취안시 명사산 초승달 풍경구"
      },
      {
        "zh": "张掖市七彩丹霞景区",
        "en": "Colorful Danxia Scenic Area in Zhangye City",
        "ja": "張掖市のカラフルな丹霞風景区",
        "ko": "장예시의 다채로운 단샤 풍경구"
      },
      {
        "zh": "临夏州炳灵寺世界文化遗产旅游区",
        "en": "Linxia Prefecture Bingling Temple World Cultural Heritage Tourism Area",
        "ja": "臨夏県炳嶺寺世界文化遺産観光区",
        "ko": "린샤현 빙링사 세계문화유산 관광지역"
      }
    ],
    "resorts": [
      {
        "zh": "临夏永靖刘家峡旅游度假区 ",
        "en": "Linxia Yongjing Liujiaxia Tourist Resort",
        "ja": "臨夏永京柳家峡観光リゾート",
        "ko": "린샤 융징 류자샤 투어리스트 리조트"
      }
    ],
    "hotels": [
      {
        "zh": "敦煌阳光沙州大酒店",
        "en": "Dunhuang Sunshine Shazhou Hotel"
      },
      {
        "zh": "甘肃阳光大酒店",
        "en": "Gansu Sunshine Hotel"
      }
    ]
  },
  "青海": {
    "a5": [
      {
        "zh": "青海湖风景区",
        "en": "Qinghai Lake Scenic Area",
        "ja": "青海湖風景区",
        "ko": "칭하이 호수 풍경구"
      },
      {
        "zh": "西宁市塔尔寺景区",
        "en": "Xining City Kumbum Temple Scenic Area",
        "ja": "西寧市クンブム寺風景区",
        "ko": "시닝시 금품사 풍경명승구"
      },
      {
        "zh": "海东市互助土族故土园旅游区",
        "en": "Haidong Huzhu Tu Nationality Hometown Park Tourist Area",
        "ja": "海東湖竹土民族故郷公園観光地",
        "ko": "하이둥 후주 투 민족 고향 공원 관광 지역"
      },
      {
        "zh": "海北州阿咪东索景区",
        "en": "Haibei Prefecture Ami Dongsuo Scenic Area",
        "ja": "海北県阿見東朔風景区",
        "ko": "하이베이현 아미동쑤오 관광지"
      }
    ],
    "resorts": [],
    "hotels": [
      {
        "zh": "西宁富力万达文华酒店",
        "en": "Wanda Vista Xining"
      },
      {
        "zh": "西宁新华联索菲特大酒店",
        "en": "Sofitel Xining Xinhualian Hotel"
      },
      {
        "zh": "青海宾馆",
        "en": "Qinghai Hotel"
      }
    ]
  },
  "宁夏": {
    "a5": [
      {
        "zh": "固原市六盘山红军长征旅游区",
        "en": "Guyuan City Liupanshan Red Army Long March Tourist Area",
        "ja": "固原市六盤山紅軍長征観光区",
        "ko": "구위안시 류판산 홍군 대장정 관광지"
      },
      {
        "zh": "吴忠市青铜峡黄河大峡谷旅游区",
        "en": "Qingtongxia Yellow River Grand Canyon Tourist Area in Wuzhong City",
        "ja": "呉中市の青通峡黄河大峡谷観光区",
        "ko": "우중시 칭퉁샤 황하대협곡 관광구"
      },
      {
        "zh": "中卫市沙坡头旅游景区",
        "en": "Shapotou tourist attraction in Zhongwei City",
        "ja": "中衛市沙坡頭観光名所",
        "ko": "중웨이시 사포터우 관광명소"
      },
      {
        "zh": "石嘴山市沙湖旅游景区",
        "en": "Shahu tourist attraction in Shizuishan City",
        "ja": "水石山市の沙湖観光名所",
        "ko": "스즈이산시의 샤후 관광 명소"
      },
      {
        "zh": "银川市水洞沟旅游区",
        "en": "Yinchuan City Shuidonggou Tourist Area",
        "ja": "銀川市水東溝観光区",
        "ko": "인촨시 수동구 관광 지역"
      },
      {
        "zh": "银川市宁夏镇北堡西部影视城",
        "en": "Beibao Western Film and Television City, Ningxia Town, Yinchuan City",
        "ja": "銀川市寧夏鎮北宝洋画テレビ城",
        "ko": "베이바오 서부 영화 텔레비전 도시, 인촨시 닝샤진"
      }
    ],
    "resorts": [
      {
        "zh": "中卫大漠黄河（沙坡头）旅游度假区 ",
        "en": "Zhongwei Desert Yellow River (Shapotou) Tourist Resort",
        "ja": "中衛砂漠黄河（沙坡頭）観光リゾート",
        "ko": "중웨이 사막 황하(사포두) 관광 리조트"
      }
    ],
    "hotels": [
      {
        "zh": "银川立达深杭国际酒店",
        "en": "Yinchuan Lida Shenhang International Hotel"
      }
    ]
  },
  "新疆": {
    "a5": [
      {
        "zh": "阿克苏地区天山托木尔景区",
        "en": "Tianshan Tomur Scenic Area in Aksu Region",
        "ja": "アクス地方の天山トムール風景区",
        "ko": "Aksu 지역의 Tianshan Tomur 풍경구"
      },
      {
        "zh": "昌吉回族自治州江布拉克景区",
        "en": "Jiangbulake Scenic Area, Changji Hui Autonomous Prefecture",
        "ja": "長吉回族自治州江布湖風景区",
        "ko": "창지회자치주 장부라 풍경명승구"
      },
      {
        "zh": "昌吉回族自治州天山天池风景名胜区",
        "en": "Changji Hui Autonomous Prefecture Tianshan Tianchi Scenic Area",
        "ja": "長吉回族自治州天山天池風景区",
        "ko": "창지회족자치주 천산천지풍경구"
      },
      {
        "zh": "吐鲁番市葡萄沟风景区",
        "en": "Turpan City Grape Valley Scenic Area",
        "ja": "トルファン市ブドウ谷風景区",
        "ko": "투르판시 포도곡 풍경명승구"
      },
      {
        "zh": "阿勒泰地区喀纳斯景区",
        "en": "Kanas Scenic Area in Altay Region",
        "ja": "アルタイ地方のカナス風景区",
        "ko": "알타이 지역의 카나스 풍경구"
      },
      {
        "zh": "伊犁哈萨克自治州那拉提旅游风景区",
        "en": "Nalati Tourist Scenic Area in Ili Kazakh Autonomous Prefecture",
        "ja": "イリ・カザフ自治州ナラティ観光景勝地",
        "ko": "일리 카자흐 자치주 날라티 관광풍경구"
      },
      {
        "zh": "阿勒泰地区可可托海景区",
        "en": "Cocoto Sea Scenic Area in Altay Region",
        "ja": "アルタイ地方のココト海景勝地",
        "ko": "알타이 지역의 코코토 바다 풍경구"
      },
      {
        "zh": "喀什地区金湖杨景区",
        "en": "Jinhuyang Scenic Area in Kashgar Region",
        "ja": "カシュガル地方の金虎陽風景区",
        "ko": "카슈가르 지역의 진후양 풍경구"
      },
      {
        "zh": "巴音郭楞蒙古自治州博斯腾湖景区",
        "en": "Bosten Lake Scenic Area in Bayingolin Mongolian Autonomous Prefecture",
        "ja": "バインゴリン・モンゴル族自治州のボステン湖景勝地",
        "ko": "바잉골 몽골자치주 보스텐 호수 풍경명승구"
      },
      {
        "zh": "乌鲁木齐市天山大峡谷",
        "en": "Tianshan Grand Canyon in Urumqi",
        "ja": "ウルムチの天山大峡谷",
        "ko": "우루무치의 천산대협곡(Tianshan Grand Canyon)"
      },
      {
        "zh": "喀什地区喀什古城景区",
        "en": "Kashgar Ancient City Scenic Area in Kashgar Region",
        "ja": "カシュガル地方のカシュガル古都風景区",
        "ko": "카슈가르 지역의 카슈가르 고대 도시 풍경구"
      },
      {
        "zh": "伊犁哈萨克自治州喀拉峻景区",
        "en": "Kalajun Scenic Area, Ili Kazakh Autonomous Prefecture",
        "ja": "イリ・カザフ自治州カラジュン風景区",
        "ko": "일리 카자흐 자치주 칼라준 풍경구"
      },
      {
        "zh": "巴音郭楞蒙古自治州巴音布鲁克景区",
        "en": "Bayinbuluke Scenic Area, Bayingolin Mongolian Autonomous Prefecture",
        "ja": "バインゴリンモンゴル族自治州バインブルケ風景区",
        "ko": "바인불룩 풍경명승구, 바인골린 몽골자치주"
      },
      {
        "zh": "兵团十师185团白沙湖景区（阿勒泰地区）",
        "en": "Baisha Lake Scenic Area (Altay Region), 185th Regiment, 10th Division of the Corps",
        "ja": "白沙湖景勝地（アルタイ地方）、軍団第10師団第185連隊",
        "ko": "군단 제10사단 제185연대 백사호 관광지(알타이 지역)"
      },
      {
        "zh": "喀什地区帕米尔旅游区",
        "en": "Pamir tourist area in Kashgar region",
        "ja": "カシュガル地方のパミール高原観光地",
        "ko": "카슈가르 지역의 파미르 관광 지역"
      },
      {
        "zh": "克拉玛依市世界魔鬼城景区",
        "en": "Karamay World Devil City Scenic Area",
        "ja": "カラマイ ワールド デビル シティ景勝地",
        "ko": "커라마이 세계 악마성 풍경명승구"
      },
      {
        "zh": "兵团阿拉尔市塔克拉玛干•三五九旅文化旅游区",
        "en": "Taklimakan·359th Brigade Cultural Tourism Zone, Alar City, Xingtuan",
        "ja": "タクラマカン・第 359 旅団文化観光区、アラル市、興団",
        "ko": "타클라마칸·싱투안시 알라르시 제359여단 문화관광지구"
      },
      {
        "zh": "博尔塔拉蒙古自治州赛里木湖景区",
        "en": "Sailimu Lake Scenic Area in Bortala Mongolian Autonomous Prefecture",
        "ja": "ボルタラ・モンゴル族自治州のサイリム湖景勝地",
        "ko": "보르탈라몽고자치주의 사이리무 호수 풍경구"
      }
    ],
    "resorts": [
      {
        "zh": "五家渠青格达湖旅游度假区 ",
        "en": "Wujiaqu Qinggeda Lake Tourist Resort",
        "ja": "五家渠青格達湖観光リゾート",
        "ko": "우자취 칭게다 레이크 투어리스트 리조트"
      },
      {
        "zh": "那拉提旅游度假区",
        "en": "Nalati Tourist Resort",
        "ja": "ナラティ ツーリスト リゾート",
        "ko": "날라티 투어리스트 리조트"
      }
    ],
    "hotels": [
      {
        "zh": "美丽华酒店",
        "en": "Miramar Hotel"
      },
      {
        "zh": "徕宁饭店",
        "en": "Leining Hotel"
      },
      {
        "zh": "乌鲁木齐西北石油酒店",
        "en": "Urumqi Northwest Petroleum Hotel"
      },
      {
        "zh": "明园新时代大酒店",
        "en": "Mingyuan New Era Hotel"
      },
      {
        "zh": "梨城花园酒店",
        "en": "Picheng Garden Hotel"
      },
      {
        "zh": "天缘酒店",
        "en": "Tianyuan Hotel"
      },
      {
        "zh": "玛依塔柯酒店",
        "en": "Mayitaco Hotel"
      },
      {
        "zh": "新疆康城建国国际酒店",
        "en": "Xinjiang Kangcheng Jianguo International Hotel"
      },
      {
        "zh": "瑞豪国际酒店",
        "en": "Ruihao International Hotel"
      },
      {
        "zh": "新疆华凌大饭店",
        "en": "Xinjiang Hualing Hotel"
      },
      {
        "zh": "新疆信达海德酒店",
        "en": "Xinjiang Xinda Haide Hotel"
      },
      {
        "zh": "新疆尊茂银都酒店",
        "en": "Xinjiang Zunmao Yindu Hotel"
      }
    ]
  }
};
