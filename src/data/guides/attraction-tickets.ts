import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "attraction-tickets",
  category: "practical",
  icon: "ticket",
  title: t4(
    "China Attraction Tickets: Release Times, Closed Days & Booking Rules",
    "中国热门景点抢票攻略：放票时间表、闭馆日与避坑指南",
    "中国人気スポットのチケット予約攻略：販売開始時間・休館日・失敗しないコツ",
    "중국 인기 관광지 티켓 예매 가이드: 오픈 시간표·휴관일·필수 주의사항"
  ),
  seoTitle: t4(
    "How to Book Forbidden City, Tiananmen & China Attraction Tickets for Foreigners (2026)",
    "外国游客如何预约故宫、天安门及中国十大热门景点门票（2026 放票时间表）",
    "故宮博物院・天安門広場・兵馬俑など中国人気スポットの外国人向けチケット予約方法（2026年版）",
    "외국인 자금성·천안문·병마용 등 중국 10대 인기 관광지 티켓 예매 방법 (2026 오픈 시간표)"
  ),
  summary: t4(
    "Exact ticket release times, closed days and foreigner booking rules for China's top sights: Forbidden City, Tiananmen, Terracotta Army, Panda Base & more.",
    "中国热门景点精确放票时间、闭馆日与外籍护照预约细则：故宫、天安门、兵马俑、大熊猫基地、陕历博、张家界及苏州园林。",
    "故宮博物院・天安門広場・兵馬俑・成都パンダ基地・陝西歴史博物館・張家界・蘇州庭園まで、中国の主要観光スポットのチケット販売開始時刻・休館日・パスポート予約ルールを完全網羅。",
    "자금성·천안문·병마용·청두 판다 기지·산시역사박물관·장가계·쑤저우 정원 등 중국 대표 명소의 정확한 티켓 오픈 시간, 휴관일, 외국인 여권 예매 규칙을 한눈에 정리했습니다."
  ),
  updated: "2026-12-26",
  readMin: 9,
  keyPoints: [
    t4(
      "Major Beijing museums (Forbidden City, National Museum, Chairman Mao Memorial Hall) and Suzhou/Shaanxi History Museums sell out in seconds — set a Beijing-time alarm.",
      "故宫、国博、毛主席纪念堂、陕历博和苏州博物馆等顶流景点均在整点秒空——必须按北京时间定好闹钟。",
      "故宮博物院・中国国家博物館・毛主席記念堂・陝西歴史博物館・蘇州博物館などの超人気施設は販売開始と同時に即完売します。必ず北京時間に合わせてアラームを設定しましょう。",
      "자금성·국가박물관·모주석기념당·산시역사박물관·쑤저우 박물관 등 초인기 명소는 오픈과 동시에 매진되므로 반드시 베이징 시간 기준으로 알람을 맞춰두세요."
    ),
    t4(
      "Most museums close on Mondays (except public holidays), but Shanghai Museum East and Shaanxi History Museum Qin-Han Branch close on TUESDAYS.",
      "大多数博物馆每周一闭馆（法定节假日除外），但上海博物馆东馆和陕历博秦汉馆是每周二闭馆！",
      "ほとんどの博物館は月曜休館（中国の祝日を除く）ですが、上海博物館東館と陝西歴史博物館・秦漢館は火曜休館なので要注意です。",
      "대부분의 박물관은 월요일 휴관(법정 공휴일 제외)이지만, 상하이 박물관 동관과 산시역사박물관 진한관은 화요일 휴관입니다."
    ),
    t4(
      "Tiananmen Square requires a free reservation at least 1 day in advance — even if you only want to walk on the square or take a photo.",
      "天安门广场必须至少提前 1 天预约免费时段票——哪怕只去广场走一圈或拍城楼正面，没预约连安检口都进不去。",
      "天安門広場は無料ですが、少なくとも1日前までの事前予約が必須です。広場を歩くだけ・城楼の写真を撮るだけでも、予約なしではセキュリティゲートを通過できません。",
      "천안문 광장은 무료이지만 최소 하루 전 사전 예약이 필수입니다. 광장을 잠깐 둘러보거나 사진만 찍으려 해도 예약 없이는 보안 검색대를 통과할 수 없습니다."
    ),
    t4(
      "Visit Chengdu Giant Panda Base on the 07:30–12:00 morning slot (enter before 08:00): once temperatures pass 26°C after 10:30, pandas retreat indoors to sleep.",
      "成都大熊猫基地务必买 07:30–12:00 上午场（08:00 前进园）：10:30 后气温超 26°C，大熊猫会全回室内吹空调睡觉。",
      "成都パンダ基地は必ず午前の部（07:30〜12:00）を予約し、08:00前に入園しましょう。10:30以降に気温が26℃を超えると、パンダは冷房の効いた室内に入って寝てしまいます。",
      "청두 판다 기지는 반드시 오전 타임(07:30~12:00)을 예매해 08:00 전에 입장하세요. 10:30 이후 기온이 26°C를 넘으면 판다들이 에어컨이 켜진 실내로 들어가 잠들어 버립니다."
    ),
    t4(
      "Carry your physical passport to every reserved site — your passport IS your ticket at the gate.",
      "前往所有预约景点都必须随身带护照原件——刷护照本身就是你的入场门票。",
      "予約制スポットへ行く際は必ずパスポート原本を持参してください。入場ゲートでパスポートを読み取るだけでチケット代わりになります。",
      "예약한 모든 관광지에는 반드시 여권 원본을 지참하세요. 입장 게이트에서 여권을 스캔하는 것이 곧 티켓입니다."
    ),
  ],
  sections: [
    {
      id: "master-release-table",
      heading: t4(
        "Master ticket release schedule & closed-day calendar",
        "顶流景点放票周期、整点与闭馆日全景速查表",
        "主要人気スポットのチケット販売開始時刻＆休館日一覧",
        "중국 주요 명소 티켓 오픈 시간 & 휴관일 한눈에 보기"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "All release times below are in Beijing Standard Time (UTC+8). Remember to convert to your home time zone (accounting for Daylight Saving Time) and log in 5 minutes early with all passport numbers typed out.",
            "下表所有放票时间均为北京时间（UTC+8）。请务必换算成你当地时区（注意夏令时），并提前 5 分钟登录填好同行人护照号准备抢票。",
            "以下の販売開始時刻はすべて北京時間（UTC+8／日本時間より1時間遅れ）です。時差を計算のうえ、開始5分前にはログインして同行者全員のパスポート番号を事前入力しておきましょう。",
            "아래 모든 오픈 시간은 베이징 시간(UTC+8, 한국 시간보다 1시간 느림) 기준입니다. 시차를 확인하고 오픈 5분 전 미리 로그인해 동행자 여권 번호를 입력해 두세요."
          ),
        },
        {
          type: "table",
          head: [
            t4("City", "城市", "都市", "도시"),
            t4("Attraction", "景点名称", "スポット名", "관광지명"),
            t4("Release window (Beijing Time)", "放票周期与整点（北京时间）", "販売開始（北京時間）", "티켓 오픈 시간 (베이징 시간)"),
            t4("Closed day", "常规闭馆日", "休館日", "정기 휴관일"),
            t4("Key rules & foreigner tips", "核心避坑细节与外宾通道", "予約ルール・外国人向け攻略ポイント", "필수 주의사항 및 외국인 예매 팁"),
          ],
          rows: [
            [
              t4("Beijing", "北京", "北京", "베이징"),
              t4("Forbidden City (故宫博物院)", "故宫博物院（Forbidden City）", "故宮博物院（紫禁城）", "자금성 (고궁박물원)"),
              t4("7 days ahead at 20:00", "提前 7 天 20:00", "7日前の20:00（日本時間21:00）", "7일 전 20:00 (한국시간 21:00)"),
              t4("Monday (except holidays)", "每周一（法定假日除外）", "毎週月曜（祝日除く）", "매주 월요일 (공휴일 제외)"),
              t4(
                "Zero walk-up tickets (¥60 peak / ¥40 off-peak). Book on the official multilingual website with passport or join a licensed English tour with guaranteed entry. Must enter via South Gate — Meridian Gate (午门); cars cannot drop off at Meridian Gate (book Tiananmen area or walk around from Donghuamen).",
                "现场绝无余票（旺季 60 元 / 淡季 40 元）。在故宫多语种官网凭护照抢票，或订含票英文半日团。必须从南门午门进，且不能开车直达午门（须先约天安门地区或从东华门绕行步行至午门）。",
                "当日券は一切なし（繁忙期60元／閑散期40元）。多言語公式サイトでパスポート予約するか、入場保証付きツアーを利用。入口は南門「午門」のみ（車は乗入れ不可のため、天安門エリア予約経由または東華門から徒歩で迂回）。",
                "현장 판매 절대 불가(성수기 60위안 / 비수기 40위안). 다국어 공식 사이트에서 여권으로 예매하거나 티켓 보장 투어 이용. 남문인 오문(午门)으로만 입장 가능하며 차량 하차 불가(천안문 예약 후 이동하거나 동화문에서 도보 우회)."
              ),
            ],
            [
              t4("Beijing", "北京", "北京", "베이징"),
              t4("Tiananmen Square & Flag Raising (天安门广场)", "天安门广场 & 升旗", "天安門広場＆国旗掲揚式", "천안문 광장 & 국기 게양식"),
              t4("1–7 days ahead (00:00 / rolling; MUST book ≥1 day ahead)", "提前 1–7 天（00:00 滚动，必须至少提前 1 天约妥）", "1〜7日前（00:00更新・最低1日前までに必須）", "1~7일 전 (00:00 오픈, 최소 1일 전 예약 필수)"),
              t4("Open daily", "全年开放", "年中無休", "연중무휴"),
              t4(
                "Free, but no same-day walk-ins. Even if you only want to stand on the square or photograph the rostrum, you cannot pass security without a prior reservation.",
                "免费但不接受现场临时进场。哪怕不进任何馆、只想去广场看纪念碑或拍城楼正面，没提前预约连安检口都进不去。",
                "無料ですが当日入場不可。どの施設にも入らず広場を歩くだけ・記念碑や城楼を撮るだけでも、事前予約なしでは検問所を通れません。",
                "무료이나 당일 현장 입장 불가. 건물에 들어가지 않고 광장만 걷거나 성루 사진만 찍더라도 사전 예약이 없으면 보안 검색대를 통과할 수 없습니다."
              ),
            ],
            [
              t4("Beijing", "北京", "北京", "베이징"),
              t4("National Museum of China (中国国家博物馆)", "中国国家博物馆", "中国国家博物館", "중국 국가박물관"),
              t4("7 days ahead at 17:00", "提前 7 天 17:00", "7日前の17:00（日本時間18:00）", "7일 전 17:00 (한국시간 18:00)"),
              t4("Monday", "每周一", "毎週月曜", "매주 월요일"),
              t4(
                "Free, but even harder to snag than the Forbidden City — sells out in seconds. Use the official English international visitor web/email booking channel right on the dot.",
                "免费但比故宫还难抢，准点秒空。务必准时通过官方英文国际游客网页邮箱通道卡秒预约。",
                "無料ですが故宮以上に競争率が高く、開始数秒で満枠に。時間ちょうどに公式の英語（外国人向け）ウェブ予約ルートから申し込みましょう。",
                "무료이지만 자금성보다도 예매 경쟁이 치열해 수 초 만에 매진됩니다. 정각에 맞춰 공식 영문 외국인 전용 웹·이메일 예약 채널로 광클하세요."
              ),
            ],
            [
              t4("Beijing", "北京", "北京", "베이징"),
              t4("Chairman Mao Memorial Hall (毛主席纪念堂)", "毛主席纪念堂", "毛主席記念堂", "모주석기념당"),
              t4("6 days ahead at 12:30", "提前 6 天 12:30", "6日前の12:30（日本時間13:30）", "6일 전 12:30 (한국시간 13:30)"),
              t4("Monday (mornings only)", "每周一（仅上午开放）", "毎週月曜（午前のみ開館）", "매주 월요일 (오전만 개방)"),
              t4(
                "Strict bag rule: NO backpacks, cameras or water bottles allowed inside. You must store all bags at the official storage facility on the east side of Tiananmen Square first.",
                "严禁携带任何背包、相机和水杯入内，必须先去天安门广场东侧指定存包处寄存。",
                "手荷物規制が非常に厳しく、リュック・カメラ・水筒などは一切持込不可。並ぶ前に天安門広場東側の公式手荷物預かり所に預ける必要があります。",
                "소지품 규정이 매우 엄격해 백팩·카메라·물병 반입이 일절 금지됩니다. 줄 서기 전 천안문 광장 동쪽 공식 물품 보관소에 반드시 맡겨야 합니다."
              ),
            ],
            [
              t4("Beijing", "北京", "北京", "베이징"),
              t4("Mutianyu vs. Badaling Great Wall (慕田峪 / 八达岭长城)", "慕田峪长城 / 八达岭长城", "慕田峪長城／八達嶺長城", "무톈위 / 팔달령 만리장성"),
              t4("1–10 days ahead (good availability)", "提前 1–10 天随时有余票", "1〜10日前（比較的取りやすい）", "1~10일 전 (예매 여유로운 편)"),
              t4("Open daily", "全年开放", "年中無休", "연중무휴"),
              t4(
                "Strongly choose Mutianyu over Badaling: far less crowded, foreigner-friendly, enclosed cable car up and a thrilling toboggan slide down.",
                "强烈推荐选慕田峪而非八达岭：游客少、商业化适度、可坐全封闭缆车上山再坐刺激的旱地雪橇滑道溜下山。",
                "八達嶺より慕田峪長城が断然おすすめ。混雑が少なく外国人旅行者にも快適で、ロープウェイで登って爽快なスライダー（トボガン）で下山できます。",
                "팔달령보다 무톈위 만리장성을 강력 추천합니다. 덜 붐비고 외국인 친화적이며, 케이블카로 올라가 스릴 넘치는 슬라이드(터보건)로 내려올 수 있습니다."
              ),
            ],
            [
              t4("Shanghai", "上海", "上海", "상하이"),
              t4("Shanghai Museum East (上海博物馆东馆)", "上海博物馆东馆", "上海博物館 東館", "상하이 박물관 동관"),
              t4("Walk-in with passport (special exhibitions: 7 days ahead at 12:00)", "常规展免预约持护照入馆（特展提前 7 天 12:00）", "常設展はパスポート提示で予約不要（特別展は7日前12:00）", "상설전 여권 지참 시 무예약 입장 (특별전 7일 전 12:00)"),
              t4("Tuesday (People's Square branch closes Monday!)", "每周二（注意：人民广场馆是周一闭馆！）", "毎週火曜（人民広場館は月曜休館なので注意！）", "매주 화요일 (인민광장 본관은 월요일 휴관!)"),
              t4(
                "Free, world-class bronze and ceramics collections, very foreigner-friendly with a dedicated overseas passport verification lane.",
                "免费，青铜器与陶瓷馆藏世界顶级，对外国护照极度友好，凭护照走境外观众通道核验即可。",
                "入場無料。青銅器や陶磁器のコレクションは世界屈指で、外国人専用のパスポート確認レーンがありスムーズに入館できます。",
                "무료 입장. 세계 최고 수준의 청동기·도자기 컬렉션을 보유하고 있으며 외국인 여권 전용 확인 라인이 있어 입장이 매우 편리합니다."
              ),
            ],
            [
              t4("Xi'an", "西安", "西安", "시안"),
              t4("Terracotta Army (秦始皇兵马俑博物馆)", "秦始皇兵马俑博物馆", "秦始皇兵馬俑博物館", "진시황 병마용 박물관"),
              t4("1–7 days ahead (book 3+ days ahead in peak season)", "提前 1–7 天（旺季务必提前 3 天以上锁票）", "1〜7日前（繁忙期は3日以上前に確保）", "1~7일 전 (성수기에는 최소 3일 전 예매)"),
              t4("Open daily", "全年开放", "年中無休", "연중무휴"),
              t4(
                "¥120 ticket includes the shuttle to Lishan Garden (Emperor Qin's tomb); passport real-name entry. Scam warning: ignore roadside touts in Lintong pitching fake wax/replica terracotta museums — only enter the official museum gate.",
                "门票 120 元含丽山园摆渡车，刷护照入场。防坑警告：切勿在临潼路边听野导游忽悠去假的人造兵马俑蜡像馆，认准官方博物院正门。",
                "120元（麗山園行きシャトルバス込み）、パスポートで入場。注意：臨潼周辺の客引きが勧める「偽の蝋人形・レプリカ兵馬俑館」には絶対行かず、公式博物院の正門のみへ。",
                "입장권 120위안에 여산원(진시황릉) 셔틀버스 포함, 여권 스캔 입장. 사기 주의: 린퉁 길거리 호객꾼이 안내하는 가짜 밀랍·복제 병마용관에 속지 말고 반드시 공식 박물원 정문으로 가세요."
              ),
            ],
            [
              t4("Xi'an", "西安", "西安", "시안"),
              t4("Shaanxi History Museum (陕西历史博物馆)", "陕西历史博物馆本馆", "陝西歴史博物館（本館）", "산시역사박물관 (본관)"),
              t4("5 days ahead at 17:00", "提前 5 天 17:00", "5日前の17:00（日本時間18:00）", "5일 전 17:00 (한국시간 18:00)"),
              t4("Monday (Qin-Han branch closes Tuesday)", "每周一（秦汉馆周二闭馆）", "毎週月曜（秦漢館は火曜休館）", "매주 월요일 (진한관은 화요일 휴관)"),
              t4(
                "Hardest free museum ticket in China. If you miss out on the main branch, take a taxi to the new Shaanxi History Museum Qin-Han Branch — huge, impressive and much easier for foreign passports.",
                "全中国最难抢的博物馆之一。若本馆抢不到免费票，直接打车去新建的陕历博秦汉馆，空间宏大且对外国护照友好得多。",
                "中国一予約が取りにくい無料博物館。本館が取れなかったら、タクシーで新設の「陝西歴史博物館・秦漢館」へ。広大で見応え抜群、外国人でもずっと入りやすいです。",
                "중국에서 가장 예매하기 어려운 무료 박물관 중 하나입니다. 본관 티켓을 놓쳤다면 택시를 타고 새로 개관한 '산시역사박물관 진한관'으로 가세요. 규모가 웅장하고 외국인 입장이 훨씬 수월합니다."
              ),
            ],
            [
              t4("Chengdu", "成都", "成都", "청두"),
              t4("Chengdu Giant Panda Base (成都大熊猫繁育研究基地)", "成都大熊猫繁育研究基地", "成都ジャイアントパンダ繁育研究基地", "청두 자이언트 판다 번식연구기지"),
              t4("7 days ahead (book early morning slot)", "提前 7 天（抢 07:30 早场）", "7日前（07:30〜の午前枠を狙う）", "7일 전 (07:30 오전 첫 타임 추천)"),
              t4("Open daily", "全年开放", "年中無休", "연중무휴"),
              t4(
                "Strict rule: buy the morning slot (07:30–12:00) and enter before 08:00, heading straight to Moon/Star Nursery (月亮产房/星星产房) to see Hua Hua. After 10:30 when temperatures pass 26°C, pandas go indoors into AC and sleep facing away.",
                "必须买上午场（07:30–12:00）并争取 08:00 前进园，直奔月亮产房/星星产房看花花。超过 10:30 气温超 26°C 后，大熊猫会全回室内吹空调背对游客呼呼大睡。",
                "鉄則は午前枠（07:30〜12:00）で08:00前に入園し、人気パンダ「花花」や月亮・星星産房へ直行すること。10:30以降26℃を超えると室内に入って背中を向けて寝てしまいます。",
                "필수 팁: 오전 타임(07:30~12:00)을 예매해 08:00 전에 입장한 뒤 월량산방·성성산방(인기 판다 '화화' 구역)으로 직행하세요. 10:30 이후 26°C가 넘으면 실내로 들어가 등을 돌리고 잡니다."
              ),
            ],
            [
              t4("Zhangjiajie", "张家界", "張家界", "장가계"),
              t4("Zhangjiajie National Forest Park & Tianmen Mountain (武陵源 & 天门山)", "张家界国家森林公园（武陵源）& 天门山", "張家界国家森林公園（武陵源）＆天門山", "장가계 국가삼림공원 (무릉원) & 천문산"),
              t4("3–7 days ahead (timed cable car slots)", "提前 3–7 天分时段选索道线路", "3〜7日前（ロープウェイ時間帯指定）", "3~7일 전 (케이블카 시간대 지정)"),
              t4("Open daily", "全年开放", "年中無休", "연중무휴"),
              t4(
                "Tianmen Mountain splits into Line A (main cable car up, express cable car down), Line B (express up, main cable car down) and Line C. Peak-season cable car slots sell out 3+ days early — lock them in advance.",
                "天门山分 A 线（大索道上、快线索道下）、B 线（快线索道上、大索道下）和 C 线。旺季索道时段票提前 3 天即售罄，务必提前锁票。",
                "天門山はAコース（大ロープウェイ登り・快線下り）、Bコース（逆）、Cコースに分かれます。繁忙期は3日以上前に枠が埋まるため事前確保が必須。",
                "천문산은 A코스(대케이블카 상행·쾌선 하행), B코스(쾌선 상행·대케이블카 하행), C코스로 나뉩니다. 성수기에는 3일 전부터 매진되니 미리 예매하세요."
              ),
            ],
            [
              t4("Suzhou", "苏州", "蘇州", "쑤저우"),
              t4("Suzhou Museum Main (苏州博物馆本馆)", "苏州博物馆本馆", "蘇州博物館 本館", "쑤저우 박물관 본관"),
              t4("7 days ahead at 08:00", "提前 7 天 08:00", "7日前の08:00（日本時間09:00）", "7일 전 08:00 (한국시간 09:00)"),
              t4("Monday", "每周一", "毎週月曜", "매주 월요일"),
              t4(
                "I.M. Pei's iconic free museum sells out fast. If full, visit the spacious Suzhou Museum West Branch (walk-in friendly).",
                "贝聿铭设计的免费本馆极难抢。没抢到可改去免预约的苏州博物馆西馆。",
                "I.M.ペイ設計の名建築で無料のため即満枠。取れなければ予約不要で広々とした「蘇州博物館 西館」がおすすめです。",
                "건축 거장 I.M. 페이가 설계한 무료 박물관으로 매우 빠르게 마감됩니다. 예매에 실패했다면 예약 없이 입장 가능한 '쑤저우 박물관 서관'을 추천합니다."
              ),
            ],
            [
              t4("Suzhou", "苏州", "蘇州", "쑤저우"),
              t4("Humble Administrator's Garden (拙政园)", "拙政园", "拙政園", "졸정원"),
              t4("7 days ahead (00:00 / timed entry)", "提前 7 天（00:00 / 全天分时段）", "7日前（00:00／時間指定入場）", "7일 전 (00:00 / 시간대별 입장)"),
              t4("Open daily", "全年开放", "年中無休", "연중무휴"),
              t4(
                "Book the earliest 07:30 entry slot to photograph the classical pavilions and lotus ponds before tour groups arrive.",
                "务必选最早的 07:30 第一波时段入园，趁大部队旅行团到达前人最少、最好拍照。",
                "団体客が押し寄せる前の07:30初回枠が狙い目。静かな楼閣や蓮池を最も美しく撮影できます。",
                "단체 관광객이 몰리기 전인 07:30 첫 타임으로 예약하면 한적한 정자와 연못 풍경을 여유롭게 사진에 담을 수 있습니다."
              ),
            ],
          ],
        },
        { type: "tool", tool: "ticket-alarm" },
      ],
    },
    {
      id: "beijing-tips",
      heading: t4(
        "Beijing security & booking traps that catch almost everyone",
        "北京安检强度与抢票最容易踩的大坑",
        "北京観光で誰もが引っかかるセキュリティチェック＆予約の落とし穴",
        "베이징 여행에서 대부분이 당황하는 보안 검색 & 예매 함정"
      ),
      blocks: [
        {
          type: "callout",
          tone: "danger",
          title: t4(
            "Extreme security warning: Tiananmen Square & Forbidden City",
            "极高强度安检预警：天安门广场与故宫博物院",
            "超高レベルの保安検査に注意：天安門広場＆故宮博物院",
            "초강력 보안 검색 주의: 천안문 광장 & 자금성"
          ),
          text: t4(
            "Expect multiple airport-style X-ray bag checks AND 6–8 separate passport inspections in a single morning (subway exit → outer perimeter → Tiananmen Square security → underpass → Meridian Gate → ticket gate). Leave 45–60 extra minutes of buffer before your timed slot, carry your ORIGINAL physical passport at all times (photocopies are rejected), and travel as light as possible — a small crossbody bag with zero pocket knives, lighters, or bulky power gear speeds you through every checkpoint.",
            "去天安门广场和故宫请做好心理准备：一个上午要经历多轮机场级 X 光包检和 6–8 次护照核验（地铁出站 → 外围安检 → 广场安检 → 地下通道 → 午门前核验 → 检票口）。务必比预约时段多留 45–60 分钟缓冲，全程随身携带护照原件（复印件/照片一律拒入），尽量极简轻装（背小斜挎包，不带打火机、小刀或累赘杂物）。",
            "天安門広場・故宮エリアでは、午前中だけで空港並みのX線手荷物検査と6〜8回のパスポート提示（地下鉄出口→外周検問→広場保安検査→地下通路→午門前→入場ゲート）があります。予約時刻の45〜60分前には到着する余裕を持ち、パスポート原本（コピー・写真不可）を常に携帯してください。小さなショルダーバッグ程度の軽装（ライターや小型ナイフ厳禁）にすると通過が格段に速くなります。",
            "천안문 광장과 자금성 방문 시 오전 내내 공항 수준의 X선 가방 검사와 6~8차례의 여권 확인(지하철 출구 → 외곽 검문 → 광장 보안검색 → 지하통로 → 오문 앞 확인 → 개찰구)을 거치게 됩니다. 예약 시간보다 최소 45~60분 일찍 도착하고, 반드시 여권 원본(사본·사진 불가)을 지참하세요. 라이터·칼류 없이 작은 크로스백 정도로 가볍게 다니는 것이 훨씬 빠릅니다."
          ),
        },
        {
          type: "callout",
          tone: "info",
          title: t4(
            "Tiananmen Rostrum (天安门城楼) vs. Tiananmen Square Booking — Separate Ticket!",
            "天安门城楼预约方法 vs. 天安门广场预约（两张完全独立的票！）",
            "天安門城楼と天安門広場は別予約！（完全独立の有料チケット）",
            "천안문 성루(天安门城楼) vs 천안문 광장 예약 — 완전히 별도의 티켓!"
          ),
          text: t4(
            "Walking on Tiananmen Square is free, but climbing up onto the Tiananmen Rostrum (天安门城楼) requires a completely separate ¥15 paid ticket! Release window: 7 days ahead at 17:00 Beijing Time via the official WeChat account/mini-program “天安门城楼参观预约” (passport supported; closed every Monday except public holidays). Strict bag rule: NO backpacks, handbags, or large bags are allowed up the Rostrum — you MUST check all bags at the official storage counter across the street (south of Chang'an Avenue / Tiananmen Square) before crossing to the Rostrum entrance.",
            "天安门广场免费，但登上天安门城楼参观需要单独购买 ¥15 门票！预约方法：提前 7 天每天北京时间 17:00 在官方微信“天安门城楼参观预约”公众号/小程序实名抢票（支持护照；每周一闭馆，法定节假日除外）。严格存包规定：任何双肩包、手提包均不得带上城楼——必须先在长安街对面/天安门广场指定存包处完成强制寄存后，再凭护照原件登楼。",
            "天安門広場は無料ですが、天安門城楼に登るには別途15元の有料チケットが必要です。7日前の北京時間17:00にWeChat公式ミニプログラム「天安门城楼参观预约」で販売開始（パスポート対応・月曜休館）。リュックやハンドバッグ類は一切持込禁止のため、必ず長安街の向かい側（天安門広場側）の公式手荷物預かり所に預けてからパスポート原本を持って入場してください。",
            "천안문 광장은 무료이지만, 천안문 성루(天安门城楼)에 올라가려면 별도의 15위안 유료 티켓을 예매해야 합니다. 7일 전 베이징 시간 17:00에 위챗 공식 계정/미니프로그램 '天安门城楼参观预约'에서 오픈합니다(여권 지원, 월요일 휴관). 백팩·핸드백 등 모든 가방 반입이 엄격히 금지되므로, 반드시 길 건너편(장안가 남쪽/천안문 광장) 공식 물품 보관소에 가방을 맡긴 뒤 여권 원본을 들고 올라가야 합니다."
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "Forbidden City entrance routing: All visitors enter from the South Gate (Meridian Gate / 午门) and exit at the North Gate (Gate of Divine Prowess). Taxis cannot drop you at Meridian Gate — either combine it with a Tiananmen Square reservation or walk around the moat from Donghuamen (东华门).",
              "故宫单向进出路线：所有游客必须从南门午门进入、北门神武门离开。出租车无法开到午门，须先预约天安门区域通行，或打车到东华门沿护城河步行绕至午门。",
              "故宮の一方通行ルート：入口は南門（午門）、出口は北門（神武門）のみ。タクシーは午門に横付けできないため、天安門広場予約と組み合わせるか、東華門で下車してお堀沿いを歩いて午門へ向かいましょう。",
              "자금성 일방통행 동선: 모든 방문객은 남문(오문/午门)으로 입장해 북문(신무문/神武门)으로 퇴장합니다. 택시는 오문 앞 하차가 불가하므로 천안문 광장 예약과 연계하거나 동화문(东华门)에 내려 해자를 따라 걸어가세요."
            ),
            t4(
              "Chairman Mao Memorial Hall bag storage: Security will turn you away even with a small daypack or camera. Drop your belongings at the official east-side storage depot before lining up.",
              "毛主席纪念堂存包铁律：哪怕背一个小双肩包或带相机都会被安检拦下。请务必先去广场东侧存包处寄放再去排队。",
              "毛主席記念堂の手荷物預け：小さなデイパックやカメラでも入場を断られます。行列に並ぶ前に必ず広場東側の公式預かり所へ預けてください。",
              "모주석기념당 물품 보관 필수: 작은 백팩이나 카메라만 들고 있어도 보안 검색에서 입장 거절됩니다. 줄 서기 전 반드시 광장 동쪽 공식 보관소에 맡기세요."
            ),
            t4(
              "Golden Week reality check: During National Day (Oct 1–7) and Labor Day (May 1–5), DIY ticket success rates drop below 5%. Book a guaranteed-ticket English guided tour early.",
              "黄金周现实提醒：在国庆（10 月 1–7 日）和五一（5 月 1–5 日）期间，散客自抢成功率低于 5%，强烈建议提前预订含保底门票的英文导览团。",
              "大型連休の現実：国慶節（10月1〜7日）と労働節（5月1〜5日）は個人での予約成功率が5％未満に激減します。この時期に行く場合は早めにチケット確約付きツアーを予約しましょう。",
              "중국 황금연휴 주의: 국경절(10월 1~7일)과 노동절(5월 1~5일)에는 개인 티켓팅 성공률이 5% 미만으로 떨어집니다. 이 시기에는 티켓이 보장되는 가이드 투어를 일찍 예약하는 것이 안전합니다."
            ),
            t4(
              "Niche events, pop-up exhibitions & city drone shows: City-wide drone shows (e.g., Chongqing or Shenzhen), special night light shows, and niche gallery events are rarely posted on English websites — they are announced mainly on Chinese WeChat Official Accounts (微信公众号) or Xiaohongshu (RedNote). Ask your hotel concierge to check the official WeChat account 1–2 days before you go.",
              "小众活动、特展与城市无人机表演去哪查：像重庆/深圳的城市无人机表演、夜间灯光秀、小众快闪展等几乎不会发在英文网站上，主要通过景区或主办方的“微信公众号”和小红书发布。建议提前 1–2 天请酒店前台帮你搜一下官方公众号确认最新场次与预约规则。",
              "ドローンショーや限定イベントの情報収集：重慶・深圳などの大型ドローンショーやナイトライトアップ、期間限定ポップアップ展は英語・日本語サイトにはほぼ載らず、主催者のWeChat公式アカウント（微信公众号）や小紅書（RED）で告知されます。1〜2日前にホテルのフロントへ確認を頼むと確実です。",
              "드론쇼·팝업 전시 등 현지 이벤트 확인법: 충칭·선전의 대형 드론쇼나 야간 라이트쇼, 소규모 기획전은 영문·한글 사이트에 거의 올라오지 않고 위챗 공식 계정(微信公众号)이나 샤오홍슈(小红书)에 공지됩니다. 방문 1~2일 전 호텔 컨시어지에 최신 일정과 예약 여부를 확인해 달라고 부탁하세요."
            ),
          ],
        },
        { type: "ad" },
      ],
    },
    {
      id: "backup-options",
      heading: t4(
        "What to do if official tickets sell out",
        "官网秒空抢不到票怎么办？",
        "公式サイトでチケットが完売したときの対処法",
        "공식 티켓이 매진되었을 때의 대안"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Don't panic if you miss the 20:00 Beijing Time drop or don't want to wake up at 5 AM in your home time zone. You have two clean backups:",
            "如果错过北京时间整点放票，或者不想在欧美半夜爬起来定闹钟抢票，你有两个稳妥的备选方案：",
            "北京時間20:00の争奪戦に敗れてしまっても慌てる必要はありません。確実な代替ルートが2つあります。",
            "베이징 시간 20:00 티켓팅에 실패했더라도 당황하지 마세요. 깔끔하고 확실한 대안 2가지가 있습니다."
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "Book a licensed English small-group or private tour with guaranteed tickets via Trip.com — travel agencies hold separate allocations and handle the passport registration for you.",
              "通过 Trip.com 预订含保底门票的正规英语小团或私家导览——旅行社有独立配额，且会代你完成护照实名录票。",
              "Trip.comなどで「入場チケット確約」付きの正規少人数ツアー・プライベートツアーを予約する。旅行会社は別枠のチケットを持っており、パスポート登録も代行してくれます。",
              "Trip.com 등을 통해 '티켓 보장'이 포함된 정식 소규모 투어나 프라이빗 투어를 예약하세요. 여행사 전용 할당 물량이 있으며 여권 실명 등록까지 대행해 줍니다."
            ),
            t4(
              "Use the official sister branches: Shaanxi History Museum Qin-Han Branch instead of the main branch in Xi'an, and Suzhou Museum West instead of the main I.M. Pei branch in Suzhou.",
              "善用官方分馆平替：西安抢不到陕历博本馆就去秦汉馆，苏州抢不到苏博本馆就去免预约的西馆。",
              "公式の分館を活用する：西安で陝西歴史博物館本館が取れなければ「秦漢館」へ、蘇州で蘇州博物館本館が満枠なら予約不要の「西館」へ切り替えるのがスマートです。",
              "공식 분관을 적극 활용하세요: 시안에서 산시역사박물관 본관에 실패했다면 '진한관'으로, 쑤저우에서 박물관 본관이 매진됐다면 무예약 입장이 가능한 '서관'으로 가면 훌륭한 대안이 됩니다."
            ),
          ],
        },
        { type: "affiliate", id: "tripTours" },
      ],
    },
    {
      id: "book-ahead-vs-walkup",
      heading: t4(
        "Must Book Ahead vs. Walk-Up Tickets + 60+ Free Parks & Passport Name Tips",
        "必须提前抢票 vs 现场买就行 + 60 岁免票与护照姓名防坑",
        "事前予約必須 vs 当日券OK ＋ 60歳以上無料公園＆パスポート氏名ガイド",
        "사전 예매 필수 vs 현장 구매 비교 + 만 60세 무료 공원 & 여권 성명 팁"
      ),
      blocks: [
        {
          type: "table",
          head: [
            t4("Category", "分类", "区分", "구분"),
            t4("Attractions & Transport", "对应景点与交通", "対象スポット・交通", "해당 명소 및 교통"),
            t4("2026 Field-Tested Strategy", "2026 实测策略", "2026年実測アドバイス", "2026 실전 전략"),
          ],
          rows: [
            [
              t4("Must Book Ahead", "必须提前抢票", "事前予約が必須", "사전 예매 필수"),
              t4(
                "Forbidden City (7 days ahead), Tiananmen Square (≥1 day ahead), Terracotta Army, popular high-speed train routes (15 days ahead)",
                "故宫（提前 7 天）、天安门广场（至少提前 1 天）、兵马俑、热门高铁班次（提前 15 天）",
                "故宮博物院（7日前）、天安門広場（最低1日前）、兵馬俑、人気新幹線（15日前）",
                "자금성(7일 전), 천안문 광장(최소 1일 전), 병마용, 인기 고속철도(15일 전)"
              ),
              t4(
                "Zero walk-up tickets or fast sellouts. Set a Beijing-time alarm and book with your passport number.",
                "现场绝无余票或极快售罄，务必按北京时间定闹钟凭护照提前锁票。",
                "当日券なし・即完売のため、北京時間に合わせてパスポート番号で事前確保。",
                "현장 발권 불가 또는 조기 매진이므로 베이징 시간 알람으로 여권 예매를 끝내세요."
              ),
            ],
            [
              t4("Walk-Up / 1–2 Days Ahead", "现场买或前 1–2 天买就行", "当日・1〜2日前でOK", "당일·1~2일 전 구매 OK"),
              t4(
                "Most city parks (Temple of Heaven, Summer Palace, Beihai Park, Yu Garden) and standard scenic spots",
                "大多数城市公园（天坛、颐和园、北海公园、豫园）与常规景点",
                "多くの都市公園（天壇公園・頤和園・北海公園・豫園など）と一般観光地",
                "대부분 도시 공원(천단공원·이화원·베이하이 공원·예원) 및 일반 명소"
              ),
              t4(
                "Do NOT lock in every day weeks early—buying same-day or 1–2 days ahead protects you from losing money on rain/weather changes.",
                "不要把每天行程提前几周锁死——当天现场或前 1–2 天买票可避免天气变化退改亏钱。",
                "天候変化によるキャンセル損を防ぐため、事前固定せず当日または1〜2日前の購入がおすすめです。",
                "날씨 변화에 따른 취소 수수료를 피하려면 미리 다 묶어두지 말고 당일 또는 1~2일 전에 구매하세요."
              ),
            ],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: t4(
            "Age 60+ Foreign Senior Free Park Entry & Physical Passport / Western Name Order",
            "60 岁以上外宾免票福利 + 随身带护照与西式姓名顺序提醒",
            "60歳以上は中国公園が無料！パスポート携帯＆氏名入力エラー対策",
            "만 60세 이상 외국인 공원 무료 입장 & 실물 여권·영문 성명 팁"
          ),
          text: t4(
            "1) Age 60+ Free Admission: When traveling with parents aged 60+, ALWAYS bring their physical passport—Temple of Heaven and many famous Chinese parks waive entry tickets for seniors 60+ (including foreign visitors). 2) Physical Passport & Western Name Order: Chinese law requires carrying your original passport everywhere (it scans directly at gates & rail stations). If a Chinese mini-program rejects Western First/Middle/Last name order, log in via Alipay quick-auth first to auto-fill verified passport data.",
            "1）60 岁以上免票福利：带 60+ 岁父母出游务必随身携带护照原件，天坛等众多中国知名公园对 60 岁以上外宾同样免大门票！2）实体护照随身带 + 西式姓名顺序：中国法律要求随身携带护照原件，且景区入园和高铁进站均直接刷护照；若国内小程序校验西式姓名（First/Middle/Last）报错，优先使用支付宝快捷授权登录自动代入已认证护照信息。",
            "1）60歳以上無料特典：60歳以上のご家族と一緒なら必ずパスポート原本を持参。天壇公園など多くの中国有名公園で外国人でも60歳以上は無料です。2）パスポート原本携帯＆氏名順エラー対策：中国では法律上パスポート携帯が必須で、入場ゲート・新幹線改札のチケット代わりになります。中国ミニプログラムで欧米式/ローマ字氏名順エラーが出る場合は、まずAlipayクイック認証でログインするとスムーズです。",
            "1) 만 60세 이상 무료 혜택: 60세 이상 부모님과 여행 시 여권 원본을 꼭 챙기세요. 천단공원 등 수많은 중국 유명 공원이 만 60세 이상 외국인에게도 무료 입장을 제공합니다. 2) 실물 여권 휴대 + 영문 성명 순서: 중국 법상 여권 원본 상시 휴대가 필수이며 게이트·고속철 입장권 역할을 합니다. 중국 미니프로그램에서 영문 이름 순서 오류가 나면 알리페이 간편 인증 로그인을 우선 사용하세요."
          ),
        },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "How do I book Tiananmen Rostrum (天安门城楼), and is it included with a Tiananmen Square reservation?",
        "天安门城楼预约方法是什么？预约了天安门广场就能登城楼吗？",
        "天安門城楼の予約方法は？天安門広場の予約だけで登れますか？",
        "천안문 성루(天安门城楼) 예매 방법은? 천안문 광장 예약만으로 올라갈 수 있나요?"
      ),
      a: t4(
        "No — Tiananmen Rostrum (天安门城楼) requires a separate ¥15 ticket from the free Tiananmen Square reservation. Tickets release 7 days in advance at 17:00 Beijing Time via “天安门城楼参观预约” (WeChat official account/mini-program; closed Mondays). You cannot bring backpacks or bags up the Rostrum — store them at the mandatory bag-check facility across the street first, and bring your original passport.",
        "不能——天安门城楼与免费的天安门广场是完全分开预约的。天安门城楼门票 ¥15，提前 7 天每天北京时间 17:00 在“天安门城楼参观预约”官方渠道放票（每周一闭馆）。登楼严禁携带双肩包及各类大包，须先到对面指定存包处强制寄存，并携带护照原件核验入场。",
        "いいえ、天安門城楼は無料の天安門広場とは別予約で15元のチケットが必要です。7日前の北京時間17:00にWeChat「天安门城楼参观预约」で発売（月曜休館）。リュックやバッグは一切持ち込めないため、向かい側の指定預かり所に預け、パスポート原本を持って入場してください。",
        "아니요. 천안문 성루는 무료인 천안문 광장 예약과 완전히 별개로 15위안 유료 티켓을 구매해야 합니다. 7일 전 베이징 시간 17:00에 위챗 '天安门城楼参观预约' 채널에서 오픈합니다(월요일 휴관). 모든 가방 반입이 금지되므로 길 건너편 공식 보관소에 맡긴 뒤 여권 원본을 지참해 입장하세요."
      ),
    },
    {
      q: t4(
        "Can I buy Forbidden City tickets at the gate as a foreigner?",
        "外国游客能在故宫门口现场买票吗？",
        "外国人は故宮博物院の入口で当日券を買えますか？",
        "외국인도 자금성 입구에서 현장 발권이 가능한가요?"
      ),
      a: t4(
        "No. The Forbidden City has zero walk-up ticket sales. You must book 7 days ahead at 20:00 Beijing Time via the official multilingual website with your passport, or book a tour that includes guaranteed entry.",
        "不能。故宫现场绝对不售票。你必须提前 7 天在北京时间 20:00 通过故宫官方多语种网站凭护照抢票，或预订含门票的正规导览团。",
        "買えません。故宮博物院は窓口での当日販売を一切行っていません。7日前の北京時間20:00に多言語公式サイトからパスポートで予約するか、入場券確約付きのツアーをご利用ください。",
        "불가능합니다. 자금성은 현장 매표소가 아예 없습니다. 반드시 7일 전 베이징 시간 20:00에 공식 다국어 웹사이트에서 여권으로 예매하거나 티켓이 포함된 정식 투어를 예약해야 합니다."
      ),
    },
    {
      q: t4(
        "If I have a Forbidden City ticket, do I still need a Tiananmen Square reservation?",
        "我已经抢到故宫门票，还需要单独预约天安门广场吗？",
        "故宮博物院のチケットがあれば、天安門広場の予約は不要ですか？",
        "자금성 티켓을 예매했는데, 천안문 광장 예약도 따로 해야 하나요?"
      ),
      a: t4(
        "If you want to walk onto Tiananmen Square itself (for the monument or flag raising), yes — book it at least 1 day ahead. If you only want to reach the Forbidden City's Meridian Gate without visiting the square, you can walk around from Donghuamen (东华门).",
        "如果你想走上天安门广场看纪念碑或升旗，必须至少提前 1 天单独预约天安门广场。如果只去故宫午门不上广场，可以直接从东华门绕行步行至午门。",
        "天安門広場内に入って記念碑を見たり国旗掲揚式を観覧したりしたい場合は、1日前までに別途予約が必要です。広場には入らず故宮の午門へ直行するだけなら、東華門から歩いて迂回できます。",
        "천안문 광장 안으로 들어가 기념비나 국기 게양식을 보려면 최소 하루 전 별도로 예약해야 합니다. 광장에 들르지 않고 자금성 오문으로만 바로 가려면 동화문(东华门) 쪽에서 걸어 우회하면 됩니다."
      ),
    },
    {
      q: t4(
        "Which days are Chinese museums closed?",
        "中国博物馆一般周几闭馆？",
        "中国の博物館は何曜日が休館日ですか？",
        "중국 박물관들은 보통 무슨 요일에 휴관하나요?"
      ),
      a: t4(
        "Most major museums (Forbidden City, National Museum, Chairman Mao Memorial Hall, Shaanxi History Museum Main, Suzhou Museum Main, Shanghai Museum People's Square) close on Mondays (except public holidays). Notable Tuesday closures: Shanghai Museum East and Shaanxi History Museum Qin-Han Branch.",
        "绝大多数主流博物馆（故宫、国博、毛主席纪念堂、陕历博本馆、苏博本馆、上博人民广场馆）每周一闭馆（法定节假日除外）。特别注意周二闭馆的两个馆：上海博物馆东馆和陕历博秦汉馆。",
        "主要な博物館（故宮、中国国家博物館、毛主席記念堂、陝西歴史博物館本館、蘇州博物館本館、上海博物館人民広場館など）は原則月曜休館（祝日除く）です。例外として火曜休館の「上海博物館東館」と「陝西歴史博物館・秦漢館」にご注意ください。",
        "대부분의 주요 박물관(자금성, 국가박물관, 모주석기념당, 산시역사박물관 본관, 쑤저우 박물관 본관, 상하이 박물관 인민광장관)은 매주 월요일 휴관(공휴일 제외)입니다. 예외적으로 '상하이 박물관 동관'과 '산시역사박물관 진한관'은 화요일 휴관이니 일정 계획 시 주의하세요."
      ),
    },
    {
      q: t4(
        "Do foreign seniors aged 60+ get free admission to Chinese parks like Temple of Heaven?",
        "60 岁以上外宾去北京天坛等公园可以免门票吗？",
        "中国で60歳以上の外国人旅行者は天壇公園などの公園に無料で入れますか？",
        "만 60세 이상 외국인도 베이징 천단공원 등 중국 유명 공원에 무료로 입장할 수 있나요?"
      ),
      a: t4(
        "Yes! Many famous Chinese public parks—including Temple of Heaven in Beijing—offer free main-gate admission to seniors aged 60 and older, including foreign passport holders. Always bring your physical original passport to verify age at the ticket window or gate.",
        "可以！北京天坛等众多中国知名公园均对 60 岁以上游客（含外籍护照）免收大门票。入园时请务必随身携带护照原件核验年龄。",
        "はい。北京の天壇公園をはじめ多くの中国有名公園では、外国人であっても60歳以上であればパスポート原本の提示で入園無料になります。",
        "네! 베이징 천단공원을 비롯한 다수의 중국 유명 공원은 외국인이라도 만 60세 이상이면 여권 원본 제시 시 무료로 입장할 수 있습니다."
      ),
    },
    {
      q: t4(
        "What if a Chinese booking mini-program rejects my Western First/Middle/Last passport name?",
        "中国景点预约小程序校验西式姓名顺序报错怎么办？",
        "中国の予約ミニプログラムでローマ字氏名の入力エラーが出たらどうすればいいですか？",
        "중국 관광지 예약 미니프로그램에서 영문 성명 순서 오류가 나면 어떻게 해결하나요?"
      ),
      a: t4(
        "Log in via Alipay quick-authorization first so your verified passport profile auto-fills cleanly, or enter your name exactly as printed in the MRZ machine-readable zone at the bottom of your passport (LASTNAME FIRSTNAME without hyphens).",
        "优先选择支付宝快捷授权登录自动同步已实名认证的护照信息；若需手动填写，请严格按护照底部机读码（MRZ）的「姓 名」顺序输入（不加连字符）。",
        "まずAlipay（アリペイ）のクイック認証ログインを使って本人確認済みパスポート情報を自動連携させるのが最も確実です。手入力の場合はパスポート下部のMRZ（機械読取領域）通りに「姓 名」の順で入力してください。",
        "먼저 알리페이 간편 인증 로그인으로 실명 인증된 여권 정보를 자동 연동하는 것이 가장 확실합니다. 직접 입력해야 한다면 여권 하단 MRZ 영역 표기대로 '성(LAST) 이름(FIRST)' 순서로 입력하세요."
      ),
    },
    {
      q: t4(
        "Why do people warn about fake Terracotta Army museums in Xi'an?",
        "为什么大家都在警告西安兵马俑附近的“假馆”？",
        "西安・兵馬俑周辺の「偽物ミュージアム」に注意と言われるのはなぜ？",
        "시안 병마용 근처 '가짜 박물관'을 조심하라는 이유는 무엇인가요?"
      ),
      a: t4(
        "Unofficial guides and drivers near Lintong sometimes steer tourists to private wax or replica exhibitions before reaching the real museum. Always go directly to the official Emperor Qinshihuang's Mausoleum Site Museum main gate (¥120 ticket).",
        "临潼路边的野导游和黑车司机常把不知情的游客拉去私人办的“人造兵马俑蜡像馆”。请务必认准官方的秦始皇帝陵博物院正门（门票 120 元）。",
        "臨潼周辺の非公式ガイドや白タク運転手が、事情を知らない観光客を民間の蝋人形・レプリカ展示館へ誘導するケースがあるためです。必ず公式の「秦始皇帝陵博物院」正門（入場料120元）へ直接向かってください。",
        "린퉁 일대의 무허가 가이드나 불법 택시 기사들이 관광객을 민간이 만든 조잡한 밀랍·복제 전시관으로 유도하는 경우가 많기 때문입니다. 반드시 공식 '진시황제릉 박물원' 정문(입장료 120위안)으로 직행하세요."
      ),
    },
  ],
  related: ["when-to-go", "high-speed-trains", "arrival-immigration", "safety-health"],
};

export default guide;
