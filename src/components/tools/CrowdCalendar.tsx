"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  Ticket,
  Users,
} from "lucide-react";
import { L, Lang, t4, tx } from "@/lib/i18n";

type CrowdLevel = "green" | "yellow" | "red";
type YearKey = 2026 | 2027;

interface MonthData {
  month: number; // 1-12
  short: L;
  name: L;
  level: CrowdLevel;
  headline: L;
  holidayDates?: string;
  bufferDates?: string;
  advice: L;
  bestRegions: L;
}

const MONTHS_BY_YEAR: Record<YearKey, MonthData[]> = {
  2026: [
    {
      month: 1,
      short: t4("Jan", "1月", "1月", "1월"),
      name: t4("January", "一月", "1月", "1월"),
      level: "green",
      headline: t4("Quiet after Jan 3 · Winter scenery", "元旦后客流回落 · 冬季错峰", "元旦後は閑散・冬景色", "신정 이후 한산 · 겨울 여행"),
      holidayDates: "Jan 1–3 (New Year)",
      bufferDates: "Dec 30 – Jan 5",
      advice: t4(
        "Avoid Jan 1–3 New Year break. Mid-to-late January is peaceful and great for Harbin Ice Festival, Beijing snow, or warm Yunnan/Hainan. Late Jan sees early pre-CNY train rush.",
        "避开 1 月 1–3 日元旦假期。中下旬游客少，适合哈尔滨冰雪节或暖冬云南/海南；月底开始进入春运返乡潮。",
        "1/1〜3の元旦連休を避ければ快適。ハルビン氷祭りや温暖な雲南・海南に好適。月末は春節前の帰省ラッシュ開始。",
        "1월 1~3일 신정 연휴만 피하면 쾌적합니다. 하얼빈 빙등제나 따뜻한 윈난·하이난 추천. 월말엔 춘절 귀성 러시 시작."
      ),
      bestRegions: t4("Harbin, Yunnan, Hainan, Guangzhou", "哈尔滨、云南、海南、广州", "ハルビン・雲南・海南・広州", "하얼빈·윈난·하이난·광저우"),
    },
    {
      month: 2,
      short: t4("Feb", "2月", "2月", "2월"),
      name: t4("February", "二月", "2月", "2월"),
      level: "red",
      headline: t4("Spring Festival Peak (CNY Feb 17)", "春节黄金周极高客流（初一 2/17）", "春節ピーク（旧正月 2/17）", "춘절 극성수기 (음력 설 2/17)"),
      holidayDates: "Feb 15–23, 2026",
      bufferDates: "±3d buffer: Feb 12 – Feb 26",
      advice: t4(
        "China's largest annual migration (Chunyun). High-speed rail sells out within minutes, hotels surge 2–3×, and many family-run restaurants close Feb 16–20. If visiting, stay put in one major city.",
        "全年最大规模春运与春节假期：高铁票开售秒空、酒店翻倍、小店多在除夕至初四歇业。若必须出行建议固定单城深度游。",
        "中国最大の移動期（春運）。新幹線は即完売、ホテルは2〜3倍、個人店は2/16〜20休業多数。1都市滞在が賢明。",
        "중국 최대 명절 춘절(춘윈). 고속철 표 매진, 호텔 2~3배 급등, 로컬 식당 휴무 다수. 가급적 피하거나 1도시 체류 권장."
      ),
      bestRegions: t4("Post-Feb 27 anywhere; during CNY: Shanghai/Hong Kong", "2月27日后错峰；春节期间选上海/大城市", "2/27以降が狙い目・春節中は大都市", "2월 27일 이후 추천 · 연휴 중엔 상하이 등 대도시"),
    },
    {
      month: 3,
      short: t4("Mar", "3月", "3月", "3월"),
      name: t4("March", "三月", "3月", "3월"),
      level: "green",
      headline: t4("Sweet Spot · Spring blossoms & low crowds", "黄金错峰季 · 春花初开客流低", "穴場シーズン・花見＆快適", "최적의 비수기 · 봄꽃 & 한산"),
      advice: t4(
        "One of the best months to visit China! No national holidays, crisp spring weather, cherry/peach blossoms in Wuhan, Hangzhou & Wuxi, and easy train & attraction bookings.",
        "全年最推荐的错峰月份之一！无全国长假、气候舒适、武汉/杭州/无锡春花盛开，高铁票和门票都很容易预订。",
        "年間屈指のベストシーズン！大型連休なし、過ごしやすい陽気で杭州・武漢の花も満開。予約も取りやすい。",
        "연중 최고의 여행 적기! 대형 연휴가 없고 날씨가 쾌적하며 항저우·우한 등 봄꽃 시즌. 기차·입장권 예약도 수월."
      ),
      bestRegions: t4("Hangzhou, Suzhou, Shanghai, Chengdu, Guilin", "杭州、苏州、上海、成都、桂林", "杭州・蘇州・上海・成都・桂林", "항저우·쑤저우·상하이·청두·구이린"),
    },
    {
      month: 4,
      short: t4("Apr", "4月", "4月", "4월"),
      name: t4("April", "四月", "4月", "4월"),
      level: "yellow",
      headline: t4("Qingming break (Apr 4–6) · Great mid-month", "清明小长假（4/4–6）· 中旬极佳", "清明節（4/4〜6）・中旬は快適", "청명절 연휴(4/4~6) · 중순 쾌적"),
      holidayDates: "Apr 4–6 (Qingming)",
      bufferDates: "±3d buffer: Apr 1–9 & Apr 28–30",
      advice: t4(
        "April 10–27 is fantastic spring weather with moderate crowds. Avoid Apr 1–9 (Qingming) and Apr 28–30 (pre-Labor Day surge).",
        "4 月 10–27 日气候宜人、客流适中，非常适合旅游；避开 4 月 1–9 日清明及 4 月 28–30 日五一节前高峰。",
        "4/10〜27は気候抜群でおすすめ。清明節（4/1〜9）と労働節直前（4/28〜30）を避ければ快適。",
        "4월 10~27일은 날씨가 완벽하고 쾌적합니다. 청명절(4/1~9)과 노동절 직전(4/28~30)만 피하세요."
      ),
      bestRegions: t4("Beijing, Xi'an, Zhangjiajie, Luoyang, Guilin", "北京、西安、张家界、洛阳、桂林", "北京・西安・張家界・洛陽・桂林", "베이징·시안·장가계·뤄양·구이린"),
    },
    {
      month: 5,
      short: t4("May", "5月", "5月", "5월"),
      name: t4("May", "五月", "5月", "5월"),
      level: "red",
      headline: t4("Labor Day Golden Week (May 1–5) · Great after May 9", "五一黄金周极度拥挤（5/1–5）· 5/9 后极佳", "労働節GW（5/1〜5）超混雑・5/9以降◎", "노동절 황금연휴(5/1~5) 극심 혼잡 · 5/9 이후 추천"),
      holidayDates: "May 1–5, 2026",
      bufferDates: "±3d buffer: Apr 28 – May 8",
      advice: t4(
        "May 1–5 is one of the 2 most crowded weeks of the year — popular sights hit 100% capacity days in advance. However, May 9–31 is green-light perfection!",
        "5 月 1–5 日是全年最拥挤的两大假期之一，热门景点提前一周售罄。但 5 月 9–31 日客流断崖下降，非常舒服！",
        "5/1〜5は年間トップ級の激混みで観光地は事前完売。ただし5/9〜31は一気に空いて最高の気候です！",
        "5월 1~5일은 연중 가장 붐비는 시기 중 하나입니다. 반면 5월 9~31일은 인파가 뚝 떨어져 여행하기 매우 좋습니다!"
      ),
      bestRegions: t4("May 9–31: Beijing, Zhangjiajie, Yunnan, Tibet", "5/9 后：北京、张家界、云南、西藏", "5/9以降：北京・張家界・雲南・チベット", "5/9 이후: 베이징·장가계·윈난·티베트"),
    },
    {
      month: 6,
      short: t4("Jun", "6月", "6月", "6월"),
      name: t4("June", "六月", "6月", "6월"),
      level: "yellow",
      headline: t4("Dragon Boat (Jun 19–21) · Rainy south", "端午小长假（6/19–21）· 江南梅雨", "端午節（6/19〜21）・南部は梅雨", "단오절 연휴(6/19~21) · 남부 장마"),
      holidayDates: "Jun 19–21 (Dragon Boat)",
      bufferDates: "±3d buffer: Jun 16 – Jun 24",
      advice: t4(
        "Moderate crowds outside Dragon Boat weekend. Expect plum rain in Shanghai/Hangzhou and rising heat in Beijing/Xi'an. Great for Xinjiang, Qinghai & Yunnan highlands.",
        "除端午 3 天外客流适中。江浙沪进入梅雨季，北京/西安渐热；新疆、青海、云南高原正值最美季节。",
        "端午節以外は程よい人出。上海・杭州は梅雨、北京は暑くなり始めます。新疆・青海・雲南高原が快適。",
        "단오절 외에는 무난한 혼잡도. 상하이·항저우는 장마철이며 신장·칭하이·윈난 고원지대가 좋습니다."
      ),
      bestRegions: t4("Xinjiang, Yunnan, Qinghai, Sichuan", "新疆、云南、青海、川西", "新疆・雲南・青海・四川西部", "신장·윈난·칭하이·쓰촨 서부"),
    },
    {
      month: 7,
      short: t4("Jul", "7月", "7月", "7월"),
      name: t4("July", "七月", "7月", "7월"),
      level: "yellow",
      headline: t4("Summer School Holidays · Hot & Family-Busy", "全国暑期游高峰 · 高温且亲子客多", "夏休みシーズン・猛暑＆家族連れ多数", "여름방학 성수기 · 무더위 & 가족 관광객"),
      holidayDates: "Jul 1 – Aug 31 (School Break)",
      advice: t4(
        "Chinese schools are on summer break. Major museums (Forbidden City, National Museum, Terracotta Army) sell out the minute tickets release. Book tickets & HSR 10–15 days ahead.",
        "全国中小学生放暑假，故宫、国博、兵马俑等文博场馆门票放票即秒空。高铁与热门景点务必提前 10–15 天卡点抢票。",
        "中国全土が夏休み。故宮・兵馬俑など人気施設は発売即完売。チケットと新幹線は10〜15日前の予約必須。",
        "중국 전국 여름방학 기간. 자금성·병마용 등 인기 명소는 티켓 오픈 즉시 매진되므로 10~15일 전 사전 예약 필수."
      ),
      bestRegions: t4("Qinghai, Inner Mongolia, Yunnan, Guizhou", "青海、内蒙古、云南、贵州（避暑）", "青海・内モンゴル・雲南・貴州（避暑）", "칭하이·내몽골·윈난·구이저우 (피서지)"),
    },
    {
      month: 8,
      short: t4("Aug", "8月", "8月", "8월"),
      name: t4("August", "八月", "8月", "8월"),
      level: "yellow",
      headline: t4("Summer Break Peak · Humid heat", "暑期后半程高峰 · 高温多雨", "夏休みピーク・蒸し暑い", "여름방학 절정 · 고온다습"),
      holidayDates: "Jul 1 – Aug 31 (School Break)",
      advice: t4(
        "Same summer family-travel surge as July, tapering slightly in the final week of August. Start sightseeing at 8:00 AM to beat both heat and tour groups.",
        "与 7 月同属暑期亲子高峰，8 月底最后一周略有回落。建议早 8 点首批入园以避开烈日与旅行团。",
        "7月同様の夏休み混雑（8月最終週はやや緩和）。猛暑と団体客を避けるため朝8時スタートがおすすめ。",
        "7월과 마찬가지로 가족 여행객이 많으며 8월 마지막 주부터 조금 완화됩니다. 더위와 인파를 피해 오전 8시 출발 권장."
      ),
      bestRegions: t4("Yunnan, Guizhou, Northeast China, Qingdao", "云南、贵州、东北、青岛", "雲南・貴州・東北・青島", "윈난·구이저우·동북·칭다오"),
    },
    {
      month: 9,
      short: t4("Sep", "9月", "9月", "9월"),
      name: t4("September", "九月", "9月", "9월"),
      level: "green",
      headline: t4("Best Window Sep 1–21 · Mid-Autumn Sep 25–27", "9/1–21 秋高气爽绝佳 · 中秋 9/25–27", "9/1〜21は絶好期・中秋節 9/25〜27", "9/1~21 최고 적기 · 중추절 9/25~27"),
      holidayDates: "Sep 25–27 (Mid-Autumn)",
      bufferDates: "±3d buffer: Sep 22–30 (merges into Oct 1!)",
      advice: t4(
        "Sept 1–21 is golden shoulder season: kids are back in school and weather turns crisp! Leave before Sept 25, as Mid-Autumn flows straight into Oct 1 National Day.",
        "9 月 1–21 日开学后客流骤减、秋高气爽，全年体验最佳！但 9 月 25 日中秋将直接衔接国庆长假，建议 9/24 前结束核心行程。",
        "9/1〜21は新学期で人出激減＆爽やかな秋晴れ！ただし9/25の中秋節からそのまま国慶節へ突入するため要注意。",
        "9월 1~21일은 개학 후 인파가 줄고 선선해 최고의 시기! 단, 9/25 중추절이 국경절로 이어지므로 9/24 전 마무리를 추천."
      ),
      bestRegions: t4("Beijing, Xi'an, Shanghai, Chengdu, Jiuzhaigou", "北京、西安、上海、成都、九寨沟", "北京・西安・上海・成都・九寨溝", "베이징·시안·상하이·청두·구채구"),
    },
    {
      month: 10,
      short: t4("Oct", "10月", "10月", "10월"),
      name: t4("October", "十月", "10月", "10월"),
      level: "red",
      headline: t4("National Day Golden Week (Oct 1–7) · Amazing after Oct 10", "国庆黄金周全年最挤（10/1–7）· 10/10 后绝美", "国慶節GW（10/1〜7）最大混雑・10/10以降◎", "국경절 황금연휴(10/1~7) 최대 혼잡 · 10/10 이후 최고"),
      holidayDates: "Oct 1–7, 2026",
      bufferDates: "±3d buffer: Sep 28 – Oct 10",
      advice: t4(
        "AVOID Oct 1–7 (and Sep 28–Oct 10 travel days) — it is the single most crowded tourist week in China. From Oct 11–31, autumn foliage & crisp skies make it arguably the #1 time of year!",
        "强烈建议避开 9/28–10/10 国庆黄金周及前后缓冲日（全年景区最拥挤时段）。10 月 11–31 日秋叶正红、晴空万里，堪称全年最佳！",
        "9/28〜10/10は中国最大の観光混雑期なので回避推奨。10/11〜31は紅葉と秋晴れで年間No.1のベストシーズン！",
        "9/28~10/10 국경절 연휴는 연중 최악의 혼잡기이므로 반드시 피하세요. 10/11~31은 단풍과 맑은 날씨로 연중 최고!"
      ),
      bestRegions: t4("Oct 11–31: Beijing, Jiuzhaigou, Zhangjiajie, Guilin", "10/11 后：北京、九寨沟、张家界、桂林", "10/11以降：北京・九寨溝・張家界・桂林", "10/11 이후: 베이징·구채구·장가계·구이린"),
    },
    {
      month: 11,
      short: t4("Nov", "11月", "11月", "11월"),
      name: t4("November", "十一月", "11月", "11월"),
      level: "green",
      headline: t4("Low Crowds · Autumn foliage & great deals", "高性价比淡季 · 红叶银杏与低价酒店", "閑散期・紅葉＆ホテル格安", "가성비 비수기 · 단풍·은행잎 & 호텔 저렴"),
      advice: t4(
        "No public holidays at all. Hotels drop 30–40%, ginkgo & red maple leaves peak in Beijing, Nanjing, Hangzhou & Chengdu, and attraction tickets are effortless to book.",
        "全月无任何法定假日！酒店价格回落 30–40%，北京/南京/杭州/成都银杏红枫正值颜值巅峰，门票随买随进。",
        "祝日ゼロの穴場月！ホテル料金が3〜4割下がり、北京・南京・杭州・成都のイチョウ・紅葉が見頃。",
        "공휴일이 전혀 없는 꿀 시즌! 호텔 요금이 30~40% 저렴해지고 베이징·항저우·청두 단풍·은행나무가 절정입니다."
      ),
      bestRegions: t4("Beijing, Nanjing, Hangzhou, Chengdu, Guilin", "北京、南京、杭州、成都、桂林", "北京・南京・杭州・成都・桂林", "베이징·난징·항저우·청두·구이린"),
    },
    {
      month: 12,
      short: t4("Dec", "12月", "12月", "12월"),
      name: t4("December", "十二月", "12月", "12월"),
      level: "green",
      headline: t4("Peaceful Off-Season · Cheap flights & hotels", "静谧淡季 · 机酒超值", "静かなオフシーズン・旅費格安", "한적한 비수기 · 항공·호텔 초특가"),
      advice: t4(
        "Very quiet until Dec 30. Cold in Beijing/Xi'an (bundle up!), mild in Shanghai/Chengdu, and sunny/warm in Yunnan, Guangzhou & Hainan. Great value month.",
        "12 月 30 日前都非常清静。北方寒冷适合看雪，上海/成都温和，云南/广州/海南温暖如春，性价比极高。",
        "12/30まで非常に静か。北部は防寒必須だが、雲南・広州・海南は温暖で快適。旅費を抑えたい方に最適。",
        "12월 30일까지 매우 한산합니다. 북부는 춥지만 윈난·광저우·하이난은 따뜻하며 가성비가 뛰어납니다."
      ),
      bestRegions: t4("Yunnan, Guangzhou, Xiamen, Hainan, Harbin (late Dec)", "云南、广州、厦门、海南、哈尔滨（下旬）", "雲南・広州・厦門・海南・ハルビン（下旬）", "윈난·광저우·샤먼·하이난·하얼빈(하순)"),
    },
  ],
  2027: [
    {
      month: 1,
      short: t4("Jan", "1月", "1月", "1월"),
      name: t4("January", "一月", "1月", "1월"),
      level: "yellow",
      headline: t4("Early CNY rush starts late Jan (CNY Feb 6)", "2027 春节偏早（2/6），1 月下旬开启春运", "2027年春節は2/6・1月下旬から帰省ラッシュ", "2027 춘절(2/6)이 빨라 1월 하순 귀성 러시 시작"),
      holidayDates: "Jan 1–3 (New Year)",
      bufferDates: "Late Jan Chunyun ramp-up (Jan 25+)",
      advice: t4(
        "Jan 4–24 is quiet winter travel (great for Harbin Ice Festival). From Jan 25 onward, Spring Festival train rush begins early because CNY falls on Feb 6, 2027.",
        "1 月 4–24 日客流低，适合哈尔滨冰雪节；因 2027 年春节在 2 月 6 日，1 月 25 日起春运抢票即进入高峰。",
        "1/4〜24は静かで快適。2027年の春節は2/6と早いため、1/25頃から帰省ラッシュが始まります。",
        "1월 4~24일은 한산합니다. 2027년 춘절이 2월 6일로 빨라 1월 25일부터 귀성 기차표 예매가 치열해집니다."
      ),
      bestRegions: t4("Harbin, Yunnan, Hainan, Guangzhou", "哈尔滨、云南、海南、广州", "ハルビン・雲南・海南・広州", "하얼빈·윈난·하이난·광저우"),
    },
    {
      month: 2,
      short: t4("Feb", "2月", "2月", "2월"),
      name: t4("February", "二月", "2月", "2월"),
      level: "red",
      headline: t4("Spring Festival Peak (CNY Feb 6) · Quiet after Feb 16", "春节黄金周高峰（初一 2/6）· 2/16 后回落", "春節ピーク（旧正月 2/6）・2/16以降落ち着く", "춘절 극성수기(음력 설 2/6) · 2/16 이후 완화"),
      holidayDates: "Feb 5–11, 2027",
      bufferDates: "±3d buffer: Feb 2 – Feb 14",
      advice: t4(
        "Avoid Feb 2–14 for intercity train travel and popular tourist spots. The second half of February (Feb 16–28) calms down nicely.",
        "避开 2 月 2–14 日春节及前后缓冲期；2 月 16–28 日后半月客流快速回落，可错峰出行。",
        "2/2〜14の都市間移動は回避推奨。2/16〜28は人出が落ち着き、快適に観光できます。",
        "2월 2~14일 춘절 및 전후 완충 기간은 피하세요. 2월 16~28일은 인파가 줄어 여행하기 좋습니다."
      ),
      bestRegions: t4("Post-Feb 16: Yunnan, Guangxi, Shanghai, Chengdu", "2/16 后：云南、广西、上海、成都", "2/16以降：雲南・広西・上海・成都", "2/16 이후: 윈난·광시·상하이·청두"),
    },
    {
      month: 3,
      short: t4("Mar", "3月", "3月", "3월"),
      name: t4("March", "三月", "3月", "3월"),
      level: "green",
      headline: t4("Sweet Spot · Spring blossoms & low crowds", "黄金错峰季 · 春花烂漫无长假", "穴場シーズン・花見＆快適", "최적의 비수기 · 봄꽃 & 한산"),
      advice: t4(
        "Zero public holidays, mild spring weather, and blooming parks across Jiangnan and Sichuan. Easy HSR and hotel availability.",
        "无任何法定假日，江南与川渝春暖花开，机酒与高铁票充裕。",
        "祝日なしで春の陽気。江南・四川の花見に最適で、列車やホテルも余裕あり。",
        "공휴일 없이 온화한 봄 날씨. 강남·쓰촨 봄꽃 여행에 최적이며 예약도 수월합니다."
      ),
      bestRegions: t4("Hangzhou, Suzhou, Shanghai, Chengdu, Guilin", "杭州、苏州、上海、成都、桂林", "杭州・蘇州・上海・成都・桂林", "항저우·쑤저우·상하이·청두·구이린"),
    },
    {
      month: 4,
      short: t4("Apr", "4月", "4月", "4월"),
      name: t4("April", "四月", "4月", "4월"),
      level: "yellow",
      headline: t4("Qingming break (Apr 3–5) · Great mid-month", "清明小长假（4/3–5）· 中旬极佳", "清明節（4/3〜5）・中旬は快適", "청명절 연휴(4/3~5) · 중순 쾌적"),
      holidayDates: "Apr 3–5 (Qingming)",
      bufferDates: "±3d buffer: Apr 1–8 & Apr 28–30",
      advice: t4(
        "Enjoy ideal spring sightseeing Apr 9–27. Avoid Qingming weekend and the final 3 days before May 1.",
        "4 月 9–27 日春游体验极佳，仅需避开清明假期及 4 月底五一节前高峰。",
        "4/9〜27は春観光に最適。清明節と4月末の労働節直前を避けましょう。",
        "4월 9~27일은 완벽한 봄 여행 시기. 청명절과 4월 말 노동절 직전만 피하세요."
      ),
      bestRegions: t4("Beijing, Xi'an, Zhangjiajie, Luoyang, Guilin", "北京、西安、张家界、洛阳、桂林", "北京・西安・張家界・洛陽・桂林", "베이징·시안·장가계·뤄양·구이린"),
    },
    {
      month: 5,
      short: t4("May", "5月", "5月", "5월"),
      name: t4("May", "五月", "5月", "5월"),
      level: "red",
      headline: t4("Labor Day Golden Week (May 1–5) · Great after May 9", "五一黄金周极度拥挤（5/1–5）· 5/9 后极佳", "労働節GW（5/1〜5）超混雑・5/9以降◎", "노동절 황금연휴(5/1~5) 극심 혼잡 · 5/9 이후 추천"),
      holidayDates: "May 1–5, 2027",
      bufferDates: "±3d buffer: Apr 28 – May 8",
      advice: t4(
        "Skip Apr 28–May 8 completely if you can. May 9–31 offers warm sunny days with very comfortable crowd levels.",
        "强烈建议避开 4/28–5/8；5 月 9–31 日客流回落且天气极好。",
        "4/28〜5/8は回避推奨。5/9〜31は暖かく空いていて最高です。",
        "4/28~5/8은 가급적 피하고, 5/9~31을 노리면 날씨와 혼잡도 모두 완벽합니다."
      ),
      bestRegions: t4("May 9–31: Beijing, Zhangjiajie, Yunnan, Tibet", "5/9 后：北京、张家界、云南、西藏", "5/9以降：北京・張家界・雲南・チベット", "5/9 이후: 베이징·장가계·윈난·티베트"),
    },
    {
      month: 6,
      short: t4("Jun", "6月", "6月", "6월"),
      name: t4("June", "六月", "6月", "6월"),
      level: "yellow",
      headline: t4("Dragon Boat (Jun 9–11) · Early summer", "端午小长假（6/9–11）· 初夏微雨", "端午節（6/9〜11）・初夏", "단오절 연휴(6/9~11) · 초여름"),
      holidayDates: "Jun 9–11 (Dragon Boat)",
      bufferDates: "±3d buffer: Jun 6 – Jun 14",
      advice: t4(
        "Avoid Jun 6–14 Dragon Boat window. Rest of June is moderate before Chinese school holidays kick in on July 1.",
        "避开 6/6–14 端午窗口，其余时间在 7 月暑假开始前客流相对友好。",
        "6/6〜14を避ければ、7月の夏休み前の比較的動きやすい時期です。",
        "6/6~14 단오절 전후만 피하면 7월 방학 전까지 비교적 쾌적합니다."
      ),
      bestRegions: t4("Xinjiang, Yunnan, Qinghai, Sichuan", "新疆、云南、青海、川西", "新疆・雲南・青海・四川西部", "신장·윈난·칭하이·쓰촨 서부"),
    },
    {
      month: 7,
      short: t4("Jul", "7月", "7月", "7월"),
      name: t4("July", "七月", "7月", "7월"),
      level: "yellow",
      headline: t4("Summer School Holidays · Book tickets early", "全国暑期游高峰 · 景点门票需提前抢", "夏休みシーズン・事前予約必須", "여름방학 성수기 · 티켓 사전 예약 필수"),
      holidayDates: "Jul 1 – Aug 31 (School Break)",
      advice: t4(
        "Peak domestic family season. Museums & Great Wall sections fill up quickly; reserve attraction slots the moment they open.",
        "国内亲子游旺季，热门博物馆与景区预约紧张，务必提前卡点预约。",
        "国内家族旅行のピーク。主要博物館や観光地は発売開始直後の予約が必須です。",
        "중국 가족 여행 성수기. 주요 박물관·명소는 티켓 오픈 직후 예약해야 합니다."
      ),
      bestRegions: t4("Qinghai, Inner Mongolia, Yunnan, Guizhou", "青海、内蒙古、云南、贵州", "青海・内モンゴル・雲南・貴州", "칭하이·내몽골·윈난·구이저우"),
    },
    {
      month: 8,
      short: t4("Aug", "8月", "8月", "8월"),
      name: t4("August", "八月", "8月", "8월"),
      level: "yellow",
      headline: t4("Summer Break Peak · Beat heat early", "暑期高峰 · 建议早间错峰入园", "夏休みピーク・早朝行動推奨", "여름방학 절정 · 이른 아침 관광 추천"),
      holidayDates: "Jul 1 – Aug 31 (School Break)",
      advice: t4(
        "Hot and busy across tier-1 cities until late August. Highland destinations (Yunnan, Guizhou, Sichuan) stay cool and refreshing.",
        "大城市闷热且游客多，优先选择云南、贵州、川西等清凉高海拔目的地。",
        "都市部は蒸し暑く混雑。雲南・貴州・四川など涼しい高原エリアが快適。",
        "대도시는 덥고 붐비므로 윈난·구이저우·쓰촨 등 시원한 고원 지대를 추천."
      ),
      bestRegions: t4("Yunnan, Guizhou, Northeast China, Qingdao", "云南、贵州、东北、青岛", "雲南・貴州・東北・青島", "윈난·구이저우·동북·칭다오"),
    },
    {
      month: 9,
      short: t4("Sep", "9月", "9月", "9월"),
      name: t4("September", "九月", "9月", "9월"),
      level: "yellow",
      headline: t4("Mid-Autumn (Sep 15–17) · Crisp autumn", "中秋小长假（9/15–17）· 秋高气爽", "中秋節（9/15〜17）・爽やかな秋", "중추절 연휴(9/15~17) · 선선한 가을"),
      holidayDates: "Sep 15–17 (Mid-Autumn)",
      bufferDates: "±3d buffer: Sep 12–20 & Sep 28–30",
      advice: t4(
        "In 2027 Mid-Autumn is mid-September, leaving Sep 1–11 and Sep 21–27 as lovely autumn windows before Oct 1 Golden Week.",
        "2027 年中秋在 9 月中旬，9/1–11 与 9/21–27 均为舒适错峰窗口，9/28 起进入国庆高峰。",
        "2027年は中秋節が中旬のため、9/1〜11と9/21〜27が快適。9/28から国慶節ラッシュ。",
        "2027년 중추절은 9월 중순이라 9/1~11, 9/21~27이 쾌적합니다. 9/28부터 국경절 혼잡 시작."
      ),
      bestRegions: t4("Beijing, Xi'an, Shanghai, Chengdu, Jiuzhaigou", "北京、西安、上海、成都、九寨沟", "北京・西安・上海・成都・九寨溝", "베이징·시안·상하이·청두·구채구"),
    },
    {
      month: 10,
      short: t4("Oct", "10月", "10月", "10월"),
      name: t4("October", "十月", "10月", "10월"),
      level: "red",
      headline: t4("National Day Golden Week (Oct 1–7) · #1 after Oct 10", "国庆黄金周全年最挤（10/1–7）· 10/10 后绝美", "国慶節GW（10/1〜7）最大混雑・10/10以降◎", "국경절 황금연휴(10/1~7) 최대 혼잡 · 10/10 이후 최고"),
      holidayDates: "Oct 1–7, 2027",
      bufferDates: "±3d buffer: Sep 28 – Oct 10",
      advice: t4(
        "Avoid Sep 28–Oct 10 at all costs. Oct 11–31 delivers peak autumn colors, comfortable temperatures, and relaxed crowds.",
        "务必避开 9/28–10/10 国庆前后。10 月 11–31 日红叶满山、温度舒适，体验无敌。",
        "9/28〜10/10は必ず回避。10/11〜31は紅葉と快適な気候で最高の旅行時期です。",
        "9/28~10/10은 반드시 피하세요. 10/11~31은 단풍과 선선한 날씨로 최고의 여행 시기입니다."
      ),
      bestRegions: t4("Oct 11–31: Beijing, Jiuzhaigou, Zhangjiajie, Guilin", "10/11 后：北京、九寨沟、张家界、桂林", "10/11以降：北京・九寨溝・張家界・桂林", "10/11 이후: 베이징·구채구·장가계·구이린"),
    },
    {
      month: 11,
      short: t4("Nov", "11月", "11月", "11월"),
      name: t4("November", "十一月", "11月", "11월"),
      level: "green",
      headline: t4("Low Crowds · Peak ginkgo & value", "高性价比淡季 · 银杏红叶正盛", "閑散期・紅葉＆コスパ最高", "가성비 비수기 · 은행잎·단풍 절정"),
      advice: t4(
        "Zero holidays, great hotel rates, and stunning golden autumn foliage across central & eastern China.",
        "全月无假期、酒店超值，华东与华中银杏红叶绝美。",
        "祝日なしでホテルもお得。華東・華中の紅葉とイチョウが見頃。",
        "공휴일 없고 숙박비 저렴. 중국 중·동부 단풍과 은행나무가 절정입니다."
      ),
      bestRegions: t4("Beijing, Nanjing, Hangzhou, Chengdu, Guilin", "北京、南京、杭州、成都、桂林", "北京・南京・杭州・成都・桂林", "베이징·난징·항저우·청두·구이린"),
    },
    {
      month: 12,
      short: t4("Dec", "12月", "12月", "12월"),
      name: t4("December", "十二月", "12月", "12월"),
      level: "green",
      headline: t4("Peaceful Off-Season · Winter deals", "静谧淡季 · 冬季超值错峰", "静かなオフシーズン・格安", "한적한 비수기 · 겨울 특가"),
      advice: t4(
        "Calm attractions and low prices all month until Dec 30. Ideal for southern China warmth or northern snow.",
        "12 月 30 日前全程低客流低房价，南下避寒或北上看雪皆宜。",
        "12/30まで空いていて割安。南部の避寒や北部の雪景色に好適。",
        "12월 30일까지 한산하고 저렴합니다. 남부 온화한 휴양이나 북부 설경 여행에 딱입니다."
      ),
      bestRegions: t4("Yunnan, Guangzhou, Xiamen, Hainan, Harbin (late Dec)", "云南、广州、厦门、海南、哈尔滨（下旬）", "雲南・広州・厦門・海南・ハルビン（下旬）", "윈난·광저우·샤먼·하이난·하얼빈(하순)"),
    },
  ],
};

const U = {
  legendGreen: t4("Green · Ideal / Low Crowds", "绿灯 · 推荐错峰", "緑・おすすめ（空いている）", "초록 · 추천 (한산)"),
  legendYellow: t4("Yellow · Moderate / School or Short Break", "黄灯 · 局部高峰/小长假", "黄・やや混雑（連休/夏休み）", "노랑 · 보통/부분 혼잡"),
  legendRed: t4("Red · Golden Week Peak (Avoid ±3 Days)", "红灯 · 黄金周极高客流（避开前后 3 天）", "赤・超混雑（前後3日も回避）", "빨강 · 황금연휴 극혼잡 (전후 3일 주의)"),
  tapHint: t4("Click any month to see exact holiday dates, ±3-day buffer warnings & best regions.", "点击任意月份查看具体放假日期、±3 天出行缓冲提醒与推荐地区。", "月をクリックすると祝日・前後3日の注意・おすすめ地域を表示します。", "원하는 월을 클릭해 연휴 일정, ±3일 완충 주의 및 추천 지역을 확인하세요."),
  officialDates: t4("Key Holiday Dates:", "主要假期日期：", "主な祝日・連休：", "주요 연휴 일정:"),
  bufferLabel: t4("±3-Day Travel Buffer Warning:", "±3 天交通与酒店缓冲警告：", "±3日 移動・ホテル混雑注意：", "±3일 교통·숙소 완충 주의:"),
  bestRegions: t4("Best Regions This Month:", "本月推荐目的地：", "この月のおすすめエリア：", "이달의 추천 지역:"),
  ticketTitle: t4(
    "Important Reminder: Almost All Major Chinese Attractions Charge Entry Tickets & Require Advance Booking",
    "重要提醒：中国绝大多数知名景点均需购票且实行「实名提前预约」",
    "重要：中国の主要観光地はほぼ有料＆パスポート事前予約が必須",
    "중요 안내: 중국 주요 명소는 대부분 유료이며 여권 사전 예약 필수"
  ),
  ticketBody: t4(
    "Unlike many free public museums in Europe or the US, top China landmarks (Forbidden City, Terracotta Army, Zhangjiajie, Jiuzhaigou, Sanxingdui, Suzhou Gardens) require timed-entry tickets booked with your passport number 3–7 days in advance — and most museums are CLOSED on Mondays. During Yellow/Red periods, tickets sell out within minutes of release.",
    "不同于欧美许多免费博物馆，中国核心景点（故宫、兵马俑、张家界、九寨沟、三星堆、苏州园林等）基本均需凭护照号提前 3–7 天实名预约购票，且绝大多数博物馆「周一闭馆」。黄灯/红灯期放票后几分钟内即可能售罄。",
    "欧米の無料博物館とは異なり、故宮・兵馬俑・張家界・九寨溝・蘇州庭園などの名所はパスポート番号での3〜7日前事前予約が必須です。また多くの博物館は月曜休館。黄・赤シーズンは発売直後に完売します。",
    "유럽·미국의 무료 박물관과 달리 자금성·병마용·장가계·구채구·쑤저우 정원 등 중국 주요 명소는 여권 번호로 3~7일 전 사전 예약이 필수이며, 대부분 박물관은 월요일 휴관입니다. 성수기엔 오픈 직후 매진됩니다."
  ),
  bufferExplain: t4(
    "Why ±3 days? Domestic travelers leave 2–3 days early and return 2–3 days late, so high-speed rail tickets, flights, and hotel prices spike well outside the official holiday dates.",
    "为何要看 ±3 天缓冲期？国内游客普遍提前 2–3 天出发、延后 2–3 天返程，高铁票和酒店溢价往往从节前 3 天持续到节后 3 天。",
    "なぜ±3日？国内旅行者が2〜3日前倒し・後ろ倒しで移動するため、新幹線とホテルの高騰は連休前後3日間まで続きます。",
    "왜 ±3일인가요? 현지 여행객들이 연휴 2~3일 전후로 분산 이동하므로 고속철 매진과 호텔 가격 급등이 연휴 전후 3일까지 이어집니다."
  ),
};

function levelStyles(level: CrowdLevel) {
  if (level === "green") {
    return {
      card: "border-emerald-200 bg-emerald-50/70 hover:border-emerald-400",
      active: "ring-2 ring-emerald-500 border-emerald-500 bg-emerald-50",
      dot: "bg-emerald-500",
      badge: "bg-emerald-100 text-emerald-800",
    };
  }
  if (level === "yellow") {
    return {
      card: "border-amber-200 bg-amber-50/70 hover:border-amber-400",
      active: "ring-2 ring-amber-500 border-amber-500 bg-amber-50",
      dot: "bg-amber-500",
      badge: "bg-amber-100 text-amber-800",
    };
  }
  return {
    card: "border-rose-200 bg-rose-50/80 hover:border-rose-400",
    active: "ring-2 ring-rose-500 border-rose-500 bg-rose-50",
    dot: "bg-rose-600",
    badge: "bg-rose-100 text-rose-800",
  };
}

export default function CrowdCalendar({ lang }: { lang: Lang }) {
  const T = (l: L) => tx(l, lang);
  const [year, setYear] = useState<YearKey>(2026);
  const [selectedMonth, setSelectedMonth] = useState<number>(10);

  const months = MONTHS_BY_YEAR[year];
  const active = months.find((m) => m.month === selectedMonth) ?? months[0];
  const activeStyle = levelStyles(active.level);

  return (
    <div className="space-y-6">
      {/* Year Switcher + Traffic Light Legend */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
            {([2026, 2027] as YearKey[]).map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => setYear(y)}
                className={`rounded-md px-4 py-1.5 text-sm font-bold transition ${
                  year === y
                    ? "bg-red-600 text-white shadow-xs"
                    : "text-slate-700 hover:bg-white"
                }`}
              >
                {y}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              {T(U.legendGreen)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              {T(U.legendYellow)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-600" />
              {T(U.legendRed)}
            </span>
          </div>
        </div>

        <p className="mt-3 text-xs text-slate-500">{T(U.tapHint)}</p>

        {/* 12-Month Traffic-Light Grid */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
          {months.map((m) => {
            const st = levelStyles(m.level);
            const isSelected = m.month === active.month;
            return (
              <button
                key={m.month}
                type="button"
                onClick={() => setSelectedMonth(m.month)}
                className={`flex flex-col rounded-xl border p-3 text-left transition ${
                  isSelected ? st.active : st.card
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold text-slate-900">
                    {T(m.name)}
                  </span>
                  <span className={`h-3 w-3 rounded-full ${st.dot}`} />
                </div>
                <p className="mt-1.5 line-clamp-2 text-[11px] font-medium leading-snug text-slate-700">
                  {T(m.headline)}
                </p>
                {m.holidayDates && (
                  <div className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-slate-600">
                    <Calendar className="h-3 w-3 shrink-0" />
                    <span className="truncate">{m.holidayDates}</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Month Detail Panel */}
      <div className={`rounded-xl border p-5 sm:p-6 ${activeStyle.active}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className={`h-3.5 w-3.5 rounded-full ${activeStyle.dot}`} />
            <h2 className="text-lg font-extrabold text-slate-900">
              {year} · {T(active.name)}
            </h2>
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${activeStyle.badge}`}>
            {T(active.headline)}
          </span>
        </div>

        {(active.holidayDates || active.bufferDates) && (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {active.holidayDates && (
              <div className="rounded-lg border border-white/80 bg-white/80 p-3 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-700">
                  <Calendar className="h-3.5 w-3.5 text-red-600" />
                  {T(U.officialDates)}
                </div>
                <div className="mt-1 text-sm font-extrabold text-slate-900">
                  {active.holidayDates}
                </div>
              </div>
            )}
            {active.bufferDates && (
              <div className="rounded-lg border border-rose-200 bg-white/90 p-3 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-rose-700">
                  <Clock className="h-3.5 w-3.5 text-rose-600" />
                  {T(U.bufferLabel)}
                </div>
                <div className="mt-1 text-sm font-extrabold text-rose-900">
                  {active.bufferDates}
                </div>
              </div>
            )}
          </div>
        )}

        <p className="mt-4 text-sm leading-relaxed text-slate-800">{T(active.advice)}</p>

        <div className="mt-4 flex items-start gap-2 rounded-lg bg-white/80 px-3.5 py-2.5 text-xs text-slate-800">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          <div>
            <span className="font-bold">{T(U.bestRegions)} </span>
            <span>{T(active.bestRegions)}</span>
          </div>
        </div>
      </div>

      {/* ±3 Day Buffer Explanation */}
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <p>{T(U.bufferExplain)}</p>
        </div>
      </div>

      {/* Paid Tickets & Advance Booking Reminder */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-start gap-3">
          <Ticket className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <div className="text-sm">
            <h3 className="font-bold text-slate-900">{T(U.ticketTitle)}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{T(U.ticketBody)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
