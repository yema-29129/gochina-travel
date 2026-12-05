"use client";

import { useState } from "react";
import { CheckCircle2, Clock, CreditCard, ExternalLink, MapPin, Plane, Search, Sparkles } from "lucide-react";
import { Lang, L, t4, tx } from "@/lib/i18n";
import { AFFILIATES } from "@/lib/affiliates";

interface AirportItem {
  id: string;
  code: string;
  tab: L;
  name: L;
  badge: L;
  distance: L;
  time: L;
  tapCard: boolean;
  serviceDesk: L;
  options: { title: L; time: L; price: L; note: L }[];
  trap?: L;
}

const AIRPORTS: AirportItem[] = [
  {
    id: "pvg",
    code: "PVG",
    tab: t4("Shanghai (PVG)", "上海浦东 PVG", "上海・浦東 (PVG)", "상하이 푸둥 (PVG)"),
    name: t4(
      "Shanghai Pudong Int'l Airport (PVG)",
      "上海浦东国际机场（PVG）",
      "上海浦東国際空港（PVG）",
      "상하이 푸둥 국제공항 (PVG)",
    ),
    badge: t4("Primary Int'l Hub", "主力国际枢纽", "主要国際ハブ", "주요 국제 허브"),
    distance: t4("45 km (28 mi) to Bund", "距外滩 45 km (28 英里)", "外灘まで 45 km", "와이탄까지 45 km"),
    time: t4("45–60 min", "45–60 分钟", "45〜60分", "45~60분"),
    tapCard: true,
    serviceDesk: t4(
      "24/7 One-Stop Foreigner Service Center right opposite T1 & T2 International Arrival exits — free help linking Alipay, China Unicom/Mobile SIMs & transit cards.",
      "T1/T2 国际到达出口正对面设 24 小时外籍人员一站式服务中心（免费帮绑支付宝、办电话卡、换零钱、领交通卡）。",
      "T1・T2国際線到着口の正面に24時間対応の外国人向けワンストップサービスセンターがあり、Alipay登録、SIM購入、交通カード発行を無料でサポートしてもらえます。",
      "T1·T2 국제선 도착 출구 바로 맞은편에 24시간 외국인 원스톱 서비스 센터가 있어 알리페이 카드 등록, 유심 개통, 교통카드 발급을 무료로 도와줍니다.",
    ),
    options: [
      {
        title: t4("⚡ Maglev + Metro Line 2", "⚡ 磁悬浮 + 地铁 2 号线", "⚡ リニア + 地下鉄2号線", "⚡ 자기부상열차 + 지하철 2호선"),
        time: t4("~45 min total", "全程约 45 分钟", "合計約45分", "총 약 45분"),
        price: t4("¥40 (~$5.50) w/ flight ticket", "凭机票 ¥40 (约 $5.50)", "航空券提示で ¥40（約$5.50）", "항공권 제시 시 ¥40 (약 $5.50)"),
        note: t4("Tap Visa/MC directly at gate!", "闸机直接支持拍 Visa/MC！", "改札でVisa/MCタッチ決済に対応！", "개찰구에서 Visa/MC 바로 태그 가능!"),
      },
      {
        title: t4("🚆 Airport Link Line", "🚆 市域机场联络线", "🚆 市域空港連絡線", "🚆 공항연결선 (시역철도)"),
        time: t4("40 min flat", "40 分钟直达", "直通40分", "40분 직통"),
        price: t4("¥26 (~$3.60)", "¥26 (约 $3.60)", "¥26（約$3.60）", "¥26 (약 $3.60)"),
        note: t4("Best when transferring to Hongqiao (SHA)", "跨场去虹桥枢纽首选", "虹橋空港（SHA）への乗継に最適", "훙차오 공항(SHA) 환승 시 최적"),
      },
      {
        title: t4("🚕 Official Taxi / DiDi", "🚕 正规出租车 / 滴滴", "🚕 正規タクシー / DiDi", "🚕 공식 택시 / 디디(DiDi)"),
        time: t4("50–65 min", "50–65 分钟", "50〜65分", "50~65분"),
        price: t4("¥160–200 ($22–$28) · Night ~$32", "白天 ¥160–200 ($22–$28)", "日中 ¥160〜200（約$22〜28）・深夜約$32", "주간 ¥160~200 ($22~$28) · 야간 약 $32"),
        note: t4("Use Alipay DiDi or official taxi stand", "建议用支付宝滴滴或官方排队区", "Alipay内DiDiか公式タクシー乗り場を利用", "알리페이 내 디디 또는 공식 택시 승강장 이용"),
      },
    ],
    trap: t4(
      "Dual-Airport Trap: PVG and Hongqiao (SHA) are 60 km (37 mi) apart. Always use the 40-min Airport Link Line instead of the 90-min subway.",
      "双机场大坑：浦东 (PVG) 与虹桥 (SHA) 相距 60 km (37 英里)，换乘请坐 40 分钟市域机场线，别坐 90 分钟的普通地铁。",
      "2空港乗継の落とし穴：浦東（PVG）と虹橋（SHA）は約60 km離れています。90分かかる普通地下鉄ではなく、40分直通の空港連絡線を利用しましょう。",
      "이중 공항 주의: 푸둥(PVG)과 훙차오(SHA)는 60 km 떨어져 있습니다. 90분 걸리는 일반 지하철 대신 40분 직통 공항연결선을 이용하세요.",
    ),
  },
  {
    id: "sha",
    code: "SHA",
    tab: t4("Shanghai (SHA)", "上海虹桥 SHA", "上海・虹橋 (SHA)", "상하이 훙차오 (SHA)"),
    name: t4(
      "Shanghai Hongqiao Int'l Airport (SHA)",
      "上海虹桥国际机场（SHA）",
      "上海虹橋国際空港（SHA）",
      "상하이 훙차오 국제공항 (SHA)",
    ),
    badge: t4("Downtown & Regional", "市区近郊 / 日韩港澳", "市内近郊・日韓・港澳便", "도심 근교 / 한·일·홍콩·마카오"),
    distance: t4("13 km (8 mi) to Jing'an", "距静安寺 13 km (8 英里)", "静安寺まで 13 km", "징안쓰까지 13 km"),
    time: t4("25 min", "25 分钟", "25分", "25분"),
    tapCard: false,
    serviceDesk: t4(
      "Mainly serves Tokyo Haneda, Seoul Gimpo, HK/Macau/Taiwan and domestic flights; connects directly to Hongqiao High-Speed Railway Station at T2.",
      "主要执飞日韩（羽田/金浦）、港澳台及国内干线；T2 航站楼地下直连虹桥高铁站。",
      "羽田・金浦便や香港・マカオ・台湾便、中国国内幹線が発着。T2の地下から虹橋高速鉄道駅に直結しています。",
      "김포·하네다 노선 및 홍콩·마카오·대만, 중국 국내선 중심 공항입니다. T2 지하에서 훙차오 고속철도역으로 바로 연결됩니다.",
    ),
    options: [
      {
        title: t4("🚇 Metro Line 2 / Line 10", "🚇 地铁 2 号线 / 10 号线", "🚇 地下鉄2号線 / 10号線", "🚇 지하철 2호선 / 10호선"),
        time: t4("20–30 min", "20–30 分钟", "20〜30分", "20~30분"),
        price: t4("¥4–5 (~$0.60)", "¥4–5 (约 $0.60)", "¥4〜5（約$0.60）", "¥4~5 (약 $0.60)"),
        note: t4("Direct to Jing'an, Xintiandi & Nanjing Rd", "直达静安寺、新天地、南京东路", "静安寺・新天地・南京東路へ直通", "징안쓰·신톈디·난징동루 직통"),
      },
      {
        title: t4("🚕 Official Taxi / DiDi", "🚕 出租车 / 滴滴", "🚕 タクシー / DiDi", "🚕 택시 / 디디(DiDi)"),
        time: t4("25–35 min", "25–35 分钟", "25〜35分", "25~35분"),
        price: t4("¥45–70 (~$6–$10)", "¥45–70 (约 $6–$10)", "¥45〜70（約$6〜10）", "¥45~70 (약 $6~$10)"),
        note: t4("Super affordable into central Shanghai", "进市区非常便宜", "市内中心部まで手軽な料金", "상하이 시내까지 부담 없는 요금"),
      },
      {
        title: t4("🚄 Hongqiao HSR Station", "🚄 虹桥高铁站", "🚄 虹橋高速鉄道駅", "🚄 훙차오 고속철도역"),
        time: t4("5 min walk from T2", "T2 步行 5 分钟", "T2から徒歩5分", "T2에서 도보 5분"),
        price: t4("Trains to Suzhou/Hangzhou", "直达苏州/杭州高铁", "蘇州・杭州行き高速鉄道に直結", "쑤저우·항저우 고속열차 직결"),
        note: t4(
          "T1 & T2 are across the runway (1 stop on Line 10)",
          "T1 与 T2 隔跑道，地铁 10 号线 1 站直达",
          "T1とT2は滑走路を挟むため地下鉄10号線で1駅移動",
          "T1과 T2는 활주로 건너편(10호선 1정거장 이동)",
        ),
      },
    ],
  },
  {
    id: "pek",
    code: "PEK",
    tab: t4("Beijing (PEK)", "北京首都 PEK", "北京・首都 (PEK)", "베이징 서우두 (PEK)"),
    name: t4(
      "Beijing Capital Int'l Airport (PEK)",
      "北京首都国际机场（PEK）",
      "北京首都国際空港（PEK）",
      "베이징 서우두 국제공항 (PEK)",
    ),
    badge: t4("Main Beijing Hub", "北京老牌主力枢纽", "北京の主要国際ハブ", "베이징 대표 국제 허브"),
    distance: t4("28 km (17 mi) to Downtown", "距市中心 28 km (17 英里)", "市内中心部まで 28 km", "시내 중심까지 28 km"),
    time: t4("35–50 min", "35–50 分钟", "35〜50分", "35~50분"),
    tapCard: true,
    serviceDesk: t4(
      "T3 & T2 International Arrival exits feature “Beijing Service” desks for SIM cards, foreign-card ATM help & BEIJING PASS transit cards.",
      "T3/T2 国际到达出口设「北京服务 Beijing Service」柜台，一站式办电话卡、外卡取现指引与 BEIJING PASS。",
      "T3・T2国際線到着口に「Beijing Service」カウンターがあり、SIM購入、海外カード対応ATM案内、BEIJING PASS発行をまとめて行えます。",
      "T3·T2 국제선 도착 출구의 'Beijing Service' 데스크에서 유심 개통, 해외카드 ATM 안내, BEIJING PASS 발급을 한 번에 처리할 수 있습니다.",
    ),
    options: [
      {
        title: t4("🚆 Capital Airport Express", "🚆 首都机场快轨", "🚆 首都空港線（エアポートエクスプレス）", "🚆 서우두 공항철도"),
        time: t4("20 min to Dongzhimen", "20 分钟直达东直门", "東直門まで20分", "둥즈먼까지 20분"),
        price: t4("¥25 (~$3.50)", "¥25 (约 $3.50)", "¥25（約$3.50）", "¥25 (약 $3.50)"),
        note: t4("Tap foreign Visa/MC directly at gate!", "闸机直接支持拍境外 Visa/MC！", "改札で海外Visa/MCタッチ決済に対応！", "개찰구에서 해외 Visa/MC 바로 태그!"),
      },
      {
        title: t4("🚕 Official Taxi / DiDi", "🚕 出租车 / 滴滴", "🚕 タクシー / DiDi", "🚕 택시 / 디디(DiDi)"),
        time: t4("40–60 min", "40–60 分钟", "40〜60分", "40~60분"),
        price: t4("¥100–130 (~$14–$18)", "¥100–130 (约 $14–$18)", "¥100〜130（約$14〜18）", "¥100~130 (약 $14~$18)"),
        note: t4("Inside 2nd Ring Rd (Forbidden City / Sanlitun)", "进二环/王府井/三里屯价格", "二環内（王府井・三里屯）方面の目安", "2환 내(왕푸징·싼리툰) 기준 요금"),
      },
      {
        title: t4("🚐 Airport Pickup", "🚐 预约英文接机", "🚐 事前予約送迎", "🚐 공항 픽업 예약"),
        time: t4("45 min door-to-door", "45 分钟门到门", "ドアツードア約45分", "도어투도어 약 45분"),
        price: t4("~$28–$38 USD", "约 $28–$38 美元", "約$28〜$38 USD", "약 $28~$38 USD"),
        note: t4("Best after 22:30 or with big luggage", "晚 10:30 后落地或大行李首选", "22:30以降の到着や大荷物におすすめ", "22:30 이후 도착 또는 큰 짐 있을 때 추천"),
      },
    ],
  },
  {
    id: "pkx",
    code: "PKX",
    tab: t4("Beijing (PKX)", "北京大兴 PKX", "北京・大興 (PKX)", "베이징 다싱 (PKX)"),
    name: t4(
      "Beijing Daxing Int'l Airport (PKX)",
      "北京大兴国际机场（PKX）",
      "北京大興国際空港（PKX）",
      "베이징 다싱 국제공항 (PKX)",
    ),
    badge: t4("Modern Mega-Hub", "海星超级新机场", "最新メガハブ空港", "초대형 신공항"),
    distance: t4("50 km (31 mi) South", "距市中心 50 km (31 英里)", "市内中心部まで 50 km", "시내 중심까지 50 km"),
    time: t4("45–65 min", "45–65 分钟", "45〜65分", "45~65분"),
    tapCard: true,
    serviceDesk: t4(
      "Ultra-modern starfish terminal with Beijing Service visitor counter right outside international arrivals. Metro stops ~23:00.",
      "海星造型超级航站楼，国际到达口设北京服务柜台；注意机场线地铁约 23:00 停运。",
      "ヒトデ型の最新ターミナルで、国際線到着口にBeijing Serviceカウンターを併設。空港線地下鉄は23:00頃に終電となるため注意。",
      "불가사리 모양의 초대형 신공항으로 국제선 도착 출구에 Beijing Service 데스크가 있습니다. 공항철도는 23:00경 막차이니 주의하세요.",
    ),
    options: [
      {
        title: t4("🚆 Daxing Airport Express", "🚆 大兴机场线地铁", "🚆 大興空港線（地下鉄）", "🚆 다싱 공항철도"),
        time: t4("19 min to Caoqiao", "19 分钟到草桥", "草橋まで19分", "차오차오역까지 19분"),
        price: t4("¥35 (~$4.90)", "¥35 (约 $4.90)", "¥35（約$4.90）", "¥35 (약 $4.90)"),
        note: t4("Tap foreign Visa/MC! Transfer to Line 19", "支持拍外卡！换乘 19 号线进城", "海外クレカタッチ対応！19号線へ乗換", "해외카드 태그 지원! 19호선 환승"),
      },
      {
        title: t4("🚄 Beijing–Xiong'an HSR", "🚄 京雄城际高铁", "🚄 京雄都市間高速鉄道", "🚄 징슝 고속열차"),
        time: t4("28 min to Beijing West", "28 分钟到北京西站", "北京西駅まで28分", "베이징서역까지 28분"),
        price: t4("¥30 (~$4.20)", "¥30 (约 $4.20)", "¥30（約$4.20）", "¥30 (약 $4.20)"),
        note: t4("Direct beneath the terminal", "航站楼地下直坐高铁", "ターミナル地下からそのまま乗車", "터미널 지하에서 바로 탑승"),
      },
      {
        title: t4("🚕 Taxi / Pre-Booked Pickup", "🚕 打车 / 预约接机", "🚕 タクシー / 事前送迎", "🚕 택시 / 사전 픽업"),
        time: t4("55–75 min", "55–75 分钟", "55〜75分", "55~75분"),
        price: t4("¥160–220 (~$22–$31)", "¥160–220 (约 $22–$31)", "¥160〜220（約$22〜31）", "¥160~220 (약 $22~$31)"),
        note: t4("Pre-book pickup if landing after 23:00", "23:00 后落地强烈建议预订接机", "23:00以降の到着は事前送迎予約が安心", "23:00 이후 도착 시 픽업 예약 강력 추천"),
      },
    ],
  },
  {
    id: "tfu",
    code: "TFU",
    tab: t4("Chengdu (TFU)", "成都天府 TFU", "成都・天府 (TFU)", "청두 톈푸 (TFU)"),
    name: t4(
      "Chengdu Tianfu Int'l Airport (TFU)",
      "成都天府国际机场（TFU）",
      "成都天府国際空港（TFU）",
      "청두 톈푸 국제공항 (TFU)",
    ),
    badge: t4("All Int'l Flights", "成都全部国际航班", "成都の国際線すべて発着", "청두 모든 국제선 취항"),
    distance: t4("60 km (37 mi) Southeast", "远达 60 km (37 英里)", "市内南東へ 60 km", "시내 남동쪽 60 km"),
    time: t4("50–70 min", "50–70 分钟", "50〜70分", "50~70분"),
    tapCard: true,
    serviceDesk: t4(
      "ALL international & HK/Macau/Taiwan flights land at faraway TFU — NOT downtown Shuangliu (CTU). Foreigner payment/SIM desk at T1 arrivals.",
      "成都所有国际及港澳台航班均降落在远郊天府机场 (TFU)，而非市区双流机场 (CTU)！T1 国际到达口设外籍服务台。",
      "成都の国際線および香港・マカオ・台湾便はすべて郊外の天府空港（TFU）発着です（市内の双流空港CTUではないので注意）。T1到着口に外国人向け決済・SIMカウンターあり。",
      "청두의 모든 국제선 및 홍콩·마카오·대만 노선은 시내 솽류(CTU)가 아닌 외곽 톈푸공항(TFU)에 도착합니다! T1 국제선 도착 출구에 외국인 결제·유심 데스크가 있습니다.",
    ),
    options: [
      {
        title: t4("🚆 Metro Line 18 Express", "🚆 地铁 18 号线直快车", "🚆 地下鉄18号線（直快・急行）", "🚆 지하철 18호선 직쾌(급행)"),
        time: t4("35–40 min to South Stn", "35–40 分钟到火车南站", "火車南駅まで35〜40分", "청두남역까지 35~40분"),
        price: t4("¥10 (~$1.40)", "¥10 (约 $1.40)", "¥10（約$1.40）", "¥10 (약 $1.40)"),
        note: t4("Watch screen for Express (直快车) trains!", "看准站台屏幕选“直快车”！", "ホーム案内で「直快車」表示を確認！", "승강장 전광판에서 '直快车(급행)' 확인!"),
      },
      {
        title: t4("🚄 Underground HSR Train", "🚄 航站楼地下高铁", "🚄 ターミナル地下・高速鉄道", "🚄 터미널 지하 고속열차"),
        time: t4("26 min to Chengdu East", "26 分钟到成都东站", "成都東駅まで26分", "청두동역까지 26분"),
        price: t4("¥24 (~$3.30)", "¥24 (约 $3.30)", "¥24（約$3.30）", "¥24 (약 $3.30)"),
        note: t4("Fastest rail link to city east", "直达成都东站高铁枢纽", "成都東駅へ最速アクセス", "청두동역 고속철 허브 최단 연결"),
      },
      {
        title: t4("🚕 Taxi / DiDi to Chunxi Rd", "🚕 打车/滴滴到春熙路", "🚕 タクシー / DiDi（春熙路）", "🚕 택시 / 디디 (춘시루)"),
        time: t4("60–75 min", "60–75 分钟", "60〜75分", "60~75분"),
        price: t4("¥150–200 (~$21–$28)", "¥150–200 (约 $21–$28)", "¥150〜200（約$21〜28）", "¥150~200 (약 $21~$28)"),
        note: t4("Includes highway tolls", "含高速过路费", "高速道路料金込み", "고속도로 통행료 포함"),
      },
    ],
  },
  {
    id: "can",
    code: "CAN",
    tab: t4("Guangzhou (CAN)", "广州白云 CAN", "広州・白雲 (CAN)", "광저우 바이윈 (CAN)"),
    name: t4(
      "Guangzhou Baiyun Int'l Airport (CAN)",
      "广州白云国际机场（CAN）",
      "広州白雲国際空港（CAN）",
      "광저우 바이윈 국제공항 (CAN)",
    ),
    badge: t4("South China Hub", "华南国际大枢纽", "華南の国際大ハブ", "화난 지역 대표 허브"),
    distance: t4("32 km (20 mi) North", "距市区 32 km (20 英里)", "市内北部へ 32 km", "시내 북쪽 32 km"),
    time: t4("45 min", "45 分钟", "45分", "45분"),
    tapCard: false,
    serviceDesk: t4(
      "T2 International Arrival exit has a dedicated Inbound Payment & Telecom Service Desk for Alipay & SIM setup.",
      "T2 国际到达出口设「入境支付及通信服务台」，协助绑支付宝与办卡。",
      "T2国際線到着口に訪中客向けの決済・通信サービスカウンターがあり、Alipay登録やSIM設定をサポートしています。",
      "T2 국제선 도착 출구에 외국인 결제·통신 서비스 데스크가 있어 알리페이 등록 및 유심 개통을 도와줍니다.",
    ),
    options: [
      {
        title: t4("🚇 Metro Line 3 North", "🚇 地铁 3 号线北延段", "🚇 地下鉄3号線（北延伸線）", "🚇 지하철 3호선 북연장선"),
        time: t4("45 min to Zhujiang New Town", "45 分钟到珠江新城", "珠江新城まで45分", "주장신성까지 45분"),
        price: t4("¥7–8 (~$1.00)", "¥7–8 (约 $1.00)", "¥7〜8（約$1.00）", "¥7~8 (약 $1.00)"),
        note: t4("Packed at rush hour — avoid w/ 2 big bags", "早晚高峰极挤，大行李慎坐", "ラッシュ時は超満員。大荷物時は回避推奨", "출퇴근 시간 매우 혼잡, 큰 캐리어 시 비추천"),
      },
      {
        title: t4("🚕 6-Seat DiDi / Taxi", "🚕 滴滴六座车 / 出租车", "🚕 DiDi 6人乗り / タクシー", "🚕 디디 6인승 / 택시"),
        time: t4("45–60 min", "45–60 分钟", "45〜60分", "45~60분"),
        price: t4("¥110–140 (~$15–$20)", "¥110–140 (约 $15–$20)", "¥110〜140（約$15〜20）", "¥110~140 (약 $15~$20)"),
        note: t4("Best option with suitcases during rush hour", "带大箱子高峰期强烈推荐", "ラッシュ時やスーツケース複数なら最適", "큰 짐이 있거나 혼잡 시간대 강력 추천"),
      },
      {
        title: t4("🚐 Airport Pickup", "🚐 预订接机", "🚐 事前予約送迎", "🚐 공항 픽업 예약"),
        time: t4("45 min door-to-door", "45 分钟门到门", "ドアツードア約45分", "도어투도어 약 45분"),
        price: t4("~$26–$35 USD", "约 $26–$35 美元", "約$26〜$35 USD", "약 $26~$35 USD"),
        note: t4("Fixed price w/ flight tracking", "一口价含航班追踪", "定額制・フライト遅延追跡付き", "정찰제 · 항공편 실시간 추적 포함"),
      },
    ],
  },
  {
    id: "szx",
    code: "SZX",
    tab: t4("Shenzhen / HKG", "深圳 SZX / 香港", "深圳 (SZX) / 香港", "선전 (SZX) / 홍콩"),
    name: t4(
      "Shenzhen Bao'an (SZX) & Hong Kong (HKG) Trick",
      "深圳宝安（SZX）与香港（HKG）省钱中转",
      "深圳宝安（SZX）＆香港（HKG）お得ルート",
      "선전 바오안 (SZX) & 홍콩 (HKG) 경유 꿀팁",
    ),
    badge: t4("Greater Bay Gateway", "大湾区门户", "グレーターベイ玄関口", "웨강아오 대만구 관문"),
    distance: t4("32 km (20 mi) to Futian", "距福田 32 km (20 英里)", "福田まで 32 km", "푸톈까지 32 km"),
    time: t4("30–35 min", "30–35 分钟", "30〜35分", "30~35분"),
    tapCard: false,
    serviceDesk: t4(
      "Pro Money-Saving Trick: Fly into Hong Kong (HKG) → take the 30-min airside ferry directly to Shenzhen Shekou (no HK entry needed) OR ride the 14-min West Kowloon bullet train to Futian. Both ports support 30-day visa-free & 240h transit!",
      "省钱神操作：飞香港机场 (HKG) → 免入境香港直接坐 30 分钟快船到深圳蛇口，或从西九龙坐 14 分钟高铁到福田——两大口岸均支持 30 天免签与 240 小时过境免签！",
      "節約の裏ワザ：香港空港（HKG）到着後、香港入国不要の空港直結フェリー（30分）で深圳・蛇口港へ直行するか、西九龍駅から高速鉄道（14分）で福田へ。どちらも30日ビザ免除・240時間トランジット対応！",
      "절약 꿀팁: 홍콩공항(HKG) 도착 후 홍콩 입국 없이 공항 페리(30분)로 선전 서커우항으로 바로 이동하거나, 서구룡역 고속열차(14분)로 푸톈 이동 가능! 두 곳 모두 30일 무비자·240시간 경유 무비자 지원.",
    ),
    options: [
      {
        title: t4("🚇 Metro Line 11 (Business Car)", "🚇 地铁 11 号线（含商务车厢）", "🚇 地下鉄11号線（ビジネス車両あり）", "🚇 지하철 11호선 (비즈니스 칸)"),
        time: t4("30 min to Nanshan/Futian", "30 分钟到南山/福田", "南山・福田まで30分", "난산·푸톈까지 30분"),
        price: t4("¥7–21 (~$1–$3)", "¥7–21 (约 $1–$3)", "¥7〜21（約$1〜3）", "¥7~21 (약 $1~$3)"),
        note: t4("Spacious Business Class seats available!", "宽敞商务车厢，行李超友好", "ゆったり座れるビジネス車両で荷物も安心", "넓은 비즈니스 칸 운영, 캐리어 이동 편리"),
      },
      {
        title: t4("⛴️ HKG Airside Ferry", "⛴️ 香港机场海天快船", "⛴️ 香港空港・スカイピア高速船", "⛴️ 홍콩공항 스카이피어 페리"),
        time: t4("30 min to Shekou Port", "30 分钟直达蛇口邮轮母港", "蛇口港まで30分", "서커우항까지 30분"),
        price: t4("~HK$260 (~$33 USD)", "约 HK$260 (约 $33 美元)", "約HK$260（約$33 USD）", "약 HK$260 (약 $33 USD)"),
        note: t4("Baggage transferred directly from HKG!", "免提行李、免入境香港", "香港入国不要・受託手荷物も自動転送！", "홍콩 입국 불필요 · 위탁 수하물 자동 연계!"),
      },
      {
        title: t4("🚄 West Kowloon → Futian", "🚄 西九龙 → 深圳福田高铁", "🚄 西九龍 → 深圳福田 高速鉄道", "🚄 서구룡 → 선전 푸톈 고속열차"),
        time: t4("14 min flat", "仅 14 分钟", "わずか14分", "단 14분"),
        price: t4("¥70 (~$10 USD)", "¥70 (约 $10 美元)", "¥70（約$10 USD）", "¥70 (약 $10 USD)"),
        note: t4("One-stop co-located immigration", "一地两检通关超快", "一地両検で出入国手続きがスピーディ", "일지양검(원스톱 출입국심사)으로 초고속 통과"),
      },
    ],
  },
  {
    id: "xiy",
    code: "XIY",
    tab: t4("Xi'an (XIY)", "西安咸阳 XIY", "西安・咸陽 (XIY)", "시안 셴양 (XIY)"),
    name: t4(
      "Xi'an Xianyang Int'l Airport (XIY)",
      "西安咸阳国际机场（XIY）",
      "西安咸陽国際空港（XIY）",
      "시안 셴양 국제공항 (XIY)",
    ),
    badge: t4("Terracotta Gateway", "兵马俑门户", "兵馬俑への玄関口", "병마용 관문"),
    distance: t4("38 km (24 mi) to City Wall", "距城墙 38 km (24 英里)", "城壁まで 38 km", "시안 성벽까지 38 km"),
    time: t4("50 min", "50 分钟", "50分", "50분"),
    tapCard: false,
    serviceDesk: t4(
      "Brand-new Terminal 5 upgrades international arrivals and even features a real antiquities museum built inside the terminal!",
      "全新 T5 航站楼国际体验大幅升级，楼内甚至建了一座真文物博物馆！",
      "新設の第5ターミナル（T5）で国際線到着が大幅に快適化。空港内に本物の出土品博物館まで併設されています！",
      "새로 개장한 T5 터미널로 국제선 편의성이 크게 향상되었으며, 터미널 내부에 실제 유물 박물관까지 마련되어 있습니다!",
    ),
    options: [
      {
        title: t4("🚇 Metro Line 14 → Line 2/4", "🚇 地铁 14 号线转 2/4 号线", "🚇 地下鉄14号線 → 2/4号線", "🚇 지하철 14호선 → 2/4호선"),
        time: t4("50–60 min to Bell Tower", "50–60 分钟到钟楼/大雁塔", "鐘楼・大雁塔まで50〜60分", "종루·대안탑까지 50~60분"),
        price: t4("¥8 (~$1.10)", "¥8 (约 $1.10)", "¥8（約$1.10）", "¥8 (약 $1.10)"),
        note: t4("Avoids City Wall rush-hour traffic", "避开城墙周边高峰堵车", "城壁周辺の渋滞を回避できる", "성벽 주변 출퇴근 정체 회피 가능"),
      },
      {
        title: t4("🚕 Taxi / DiDi", "🚕 出租车 / 滴滴", "🚕 タクシー / DiDi", "🚕 택시 / 디디(DiDi)"),
        time: t4("50–70 min", "50–70 分钟", "50〜70分", "50~70분"),
        price: t4("¥100–130 (~$14–$18)", "¥100–130 (约 $14–$18)", "¥100〜130（約$14〜18）", "¥100~130 (약 $14~$18)"),
        note: t4("Allow extra time near South Gate at rush hour", "南门附近早晚高峰易堵", "南門周辺は朝夕の渋滞に余裕を持って", "남문 부근 출퇴근 시간 정체 감안 필요"),
      },
      {
        title: t4("🚐 Airport Pickup", "🚐 预订接机", "🚐 事前予約送迎", "🚐 공항 픽업 예약"),
        time: t4("50 min door-to-door", "50 分钟门到门", "ドアツードア約50分", "도어투도어 약 50분"),
        price: t4("~$25–$35 USD", "约 $25–$35 美元", "約$25〜$35 USD", "약 $25~$35 USD"),
        note: t4("Great for late arrivals", "晚班机省心首选", "深夜便の到着に安心", "야간 도착 항공편에 추천"),
      },
    ],
  },
  {
    id: "ckg",
    code: "CKG",
    tab: t4("Chongqing (CKG)", "重庆江北 CKG", "重慶・江北 (CKG)", "충칭 장베이 (CKG)"),
    name: t4(
      "Chongqing Jiangbei Int'l Airport (CKG)",
      "重庆江北国际机场（CKG）",
      "重慶江北国際空港（CKG）",
      "충칭 장베이 국제공항 (CKG)",
    ),
    badge: t4("Cyberpunk City Hub", "8D 魔幻山城", "8Dサイバー都市ハブ", "8D 사이버펑크 도시"),
    distance: t4("23 km (14 mi) to Jiefangbei", "距解放碑 23 km (14 英里)", "解放碑まで 23 km", "해방비까지 23 km"),
    time: t4("35–45 min", "35–45 分钟", "35〜45分", "35~45분"),
    tapCard: false,
    serviceDesk: t4(
      "Terminal Note: T2 and T3A/T3B are not connected by walkway — double-check your terminal before pinning a DiDi pickup.",
      "航站楼提醒：T2 与 T3A/T3B 步行不相连，叫滴滴定位时务必核对自己在 T3 还是 T2。",
      "ターミナル注意：T2とT3A/T3Bは徒歩で行き来できません。DiDiを呼ぶ際は自分のターミナル番号を必ず確認しましょう。",
      "터미널 주의: T2와 T3A/T3B는 도보 연결이 되지 않습니다. 디디 호출 시 본인이 T3인지 T2인지 반드시 확인하세요.",
    ),
    options: [
      {
        title: t4("🚆 CRT Line 10 Express", "🚆 轨道交通 10 号线快车", "🚆 軌道交通10号線（急行）", "🚆 궤도교통 10호선 급행"),
        time: t4("35–45 min to Jiefangbei", "35–45 分钟进解放碑/洪崖洞", "解放碑・洪崖洞まで35〜45分", "해방비·홍야동까지 35~45분"),
        price: t4("¥6 (~$0.85)", "¥6 (约 $0.85)", "¥6（約$0.85）", "¥6 (약 $0.85)"),
        note: t4("Transfer to Line 6 or Line 1", "换乘 6 号线或 1 号线", "6号線または1号線へ乗換", "6호선 또는 1호선 환승"),
      },
      {
        title: t4("🚕 Taxi / DiDi", "🚕 出租车 / 滴滴", "🚕 タクシー / DiDi", "🚕 택시 / 디디(DiDi)"),
        time: t4("30–45 min", "30–45 分钟", "30〜45分", "30~45분"),
        price: t4("¥55–80 (~$8–$11)", "¥55–80 (约 $8–$11)", "¥55〜80（約$8〜11）", "¥55~80 (약 $8~$11)"),
        note: t4("Very budget-friendly into Yuzhong", "进渝中半岛性价比极高", "渝中エリアまでコスパ抜群", "위중 반도 진입 가성비 최고"),
      },
      {
        title: t4("🚐 Airport Pickup", "🚐 预订接机", "🚐 事前予約送迎", "🚐 공항 픽업 예약"),
        time: t4("35 min door-to-door", "35 分钟门到门", "ドアツードア約35分", "도어투도어 약 35분"),
        price: t4("~$22–$30 USD", "约 $22–$30 美元", "約$22〜$30 USD", "약 $22~$30 USD"),
        note: t4("Easy drop-off on Chongqing's hilly roads", "重庆坡路多，门到门最轻松", "坂道が多い重慶ではホテル直付けが楽", "언덕이 많은 충칭에서 호텔 앞 하차 편리"),
      },
    ],
  },
  {
    id: "hgh",
    code: "HGH",
    tab: t4("Hangzhou (HGH)", "杭州萧山 HGH", "杭州・蕭山 (HGH)", "항저우 샤오산 (HGH)"),
    name: t4(
      "Hangzhou Xiaoshan Int'l Airport (HGH)",
      "杭州萧山国际机场（HGH）",
      "杭州蕭山国際空港（HGH）",
      "항저우 샤오산 국제공항 (HGH)",
    ),
    badge: t4("West Lake & Water Towns", "西湖与江南水乡", "西湖・江南水郷ゲート", "서호 & 강남 수향마을"),
    distance: t4("28 km (17 mi) to West Lake", "距西湖 28 km (17 英里)", "西湖まで 28 km", "서호까지 28 km"),
    time: t4("40 min", "40 分钟", "40分", "40분"),
    tapCard: false,
    serviceDesk: t4(
      "Direct airport coaches also run to Wuzhen Water Town (~80 min), making HGH a smart first stop for Jiangnan water towns.",
      "航站楼有机场大巴直达乌镇水乡（约 80 分钟），非常适合作为江南行程第一站。",
      "空港から烏鎮（水郷古鎮）行きの直通リムジンバス（約80分）も運行しており、江南周遊の起点に便利です。",
      "터미널에서 우전 수향마을행 직통 공항버스(약 80분)가 운행해 강남 수향 여행의 첫 관문으로 좋습니다.",
    ),
    options: [
      {
        title: t4("🚇 Metro Line 1 / 19 Express", "🚇 地铁 1 号线 / 19 号线快线", "🚇 地下鉄1号線 / 19号線快速", "🚇 지하철 1호선 / 19호선 급행"),
        time: t4("40 min to West Lake", "40 分钟到西湖龙翔桥", "西湖（龍翔橋）まで40分", "서호(룽샹차오)까지 40분"),
        price: t4("¥8 (~$1.10)", "¥8 (约 $1.10)", "¥8（約$1.10）", "¥8 (약 $1.10)"),
        note: t4("Direct to Hangzhou East & West HSR", "直达杭州东站与西站", "杭州東駅・西駅へ直通", "항저우동역·서역 직통 연결"),
      },
      {
        title: t4("🚌 Wuzhen Direct Coach", "🚌 乌镇直达机场大巴", "🚌 烏鎮直通エアポートバス", "🚌 우전 직통 공항버스"),
        time: t4("~80 min", "约 80 分钟", "約80分", "약 80분"),
        price: t4("¥48 (~$6.70)", "¥48 (约 $6.70)", "¥48（約$6.70）", "¥48 (약 $6.70)"),
        note: t4("No city transfer needed", "免进城直达水乡", "市内経由なしで水郷へ直行", "시내 경유 없이 수향마을 직행"),
      },
      {
        title: t4("🚕 Taxi / DiDi", "🚕 出租车 / 滴滴", "🚕 タクシー / DiDi", "🚕 택시 / 디디(DiDi)"),
        time: t4("40–55 min", "40–55 分钟", "40〜55分", "40~55분"),
        price: t4("¥90–120 (~$12–$17)", "¥90–120 (约 $12–$17)", "¥90〜120（約$12〜17）", "¥90~120 (약 $12~$17)"),
        note: t4("Direct to West Lake hotels", "直达西湖边酒店", "西湖エリアのホテルへ直行", "서호 주변 호텔 바로 이동"),
      },
    ],
  },
  {
    id: "kmg",
    code: "KMG",
    tab: t4("Kunming (KMG)", "昆明长水 KMG", "昆明・長水 (KMG)", "쿤밍 창수이 (KMG)"),
    name: t4(
      "Kunming Changshui Int'l Airport (KMG)",
      "昆明长水国际机场（KMG）",
      "昆明長水国際空港（KMG）",
      "쿤밍 창수이 국제공항 (KMG)",
    ),
    badge: t4("Yunnan & SE Asia Hub", "云南与东南亚门户", "雲南・東南アジアハブ", "윈난 & 동남아 허브"),
    distance: t4("26 km (16 mi) Northeast", "距市区 26 km (16 英里)", "市内北東へ 26 km", "시내 북동쪽 26 km"),
    time: t4("35 min", "35 分钟", "35分", "35분"),
    tapCard: false,
    serviceDesk: t4(
      "Cheapest Southwest China gateway from Bangkok, KL & Singapore. Elevation is 1,890 m (6,200 ft) — take it easy on day one.",
      "东南亚飞中国西南最便宜的大门。昆明海拔 1,890 米（6,200 英尺），第一天避免剧烈奔跑。",
      "バンコク・KL・シンガポールからの中国西南入りに最安ルート。標高1,890 mのため初日は無理をせずゆっくり行動しましょう。",
      "방콕·쿠알라룸푸르·싱가포르에서 중국 서남부로 들어가기 가장 저렴한 관문입니다. 해발 1,890 m이므로 첫날은 무리하지 마세요.",
    ),
    options: [
      {
        title: t4("🚇 Metro Line 6 → Line 3", "🚇 地铁 6 号线转 3 号线", "🚇 地下鉄6号線 → 3号線", "🚇 지하철 6호선 → 3호선"),
        time: t4("35–45 min", "35–45 分钟", "35〜45分", "35~45분"),
        price: t4("¥6 (~$0.85)", "¥6 (约 $0.85)", "¥6（約$0.85）", "¥6 (약 $0.85)"),
        note: t4("Clean link to downtown", "直达市中心", "市内中心部へ快適アクセス", "시내 중심부 깔끔하게 연결"),
      },
      {
        title: t4("🚕 Taxi to Kunming HSR", "🚕 打车去昆明高铁站", "🚕 タクシーで昆明駅へ", "🚕 쿤밍 고속철도역 택시"),
        time: t4("35–45 min", "35–45 分钟", "35〜45分", "35~45분"),
        price: t4("¥80–110 (~$11–$15)", "¥80–110 (约 $11–$15)", "¥80〜110（約$11〜15）", "¥80~110 (약 $11~$15)"),
        note: t4("Connect to Dali (2h) & Lijiang (3.5h)", "无缝接驳大理 2h / 丽江 3.5h 高铁", "大理（2時間）・麗江（3.5時間）高速鉄道へ接続", "다리(2시간)·리장(3.5시간) 고속열차 연계"),
      },
      {
        title: t4("🚐 Airport Pickup", "🚐 预订接机", "🚐 事前予約送迎", "🚐 공항 픽업 예약"),
        time: t4("35 min", "35 分钟", "35分", "35분"),
        price: t4("~$20–$28 USD", "约 $20–$28 美元", "約$20〜$28 USD", "약 $20~$28 USD"),
        note: t4("Ideal for families heading straight to HSR", "家庭直奔高铁站省心选", "家族連れで駅へ直行したい時に最適", "가족 단위 고속철도역 직행 시 추천"),
      },
    ],
  },
  {
    id: "dyg-kwl",
    code: "DYG / KWL",
    tab: t4("Zhangjiajie / Guilin", "张家界 DYG / 桂林 KWL", "張家界 (DYG) / 桂林 (KWL)", "장자제 (DYG) / 구이린 (KWL)"),
    name: t4(
      "Zhangjiajie (DYG) & Guilin (KWL) Scenic Airports",
      "张家界荷花（DYG）/ 桂林两江（KWL）景区机场",
      "張家界荷花（DYG）・桂林両江（KWL）観光空港",
      "장자제 허화 (DYG) / 구이린 량장 (KWL) 관광 공항",
    ),
    badge: t4("Direct Scenic Gateways", "直飞网红山水景区", "絶景エリア直結", "인기 명승지 직항 관문"),
    distance: t4("6–28 km (4–17 mi)", "距市区 6–28 km (4–17 英里)", "市内まで 6〜28 km", "시내까지 6~28 km"),
    time: t4("15–45 min", "15–45 分钟", "15〜45分", "15~45분"),
    tapCard: false,
    serviceDesk: t4(
      "Frequent direct flights from Seoul & SE Asia — connecting via Seoul/HK straight into DYG or KWL often saves hours over domestic transfers.",
      "首尔及东南亚直飞航班极多，欧美游客经首尔或香港直飞张家界/桂林往往比国内中转省数小时。",
      "ソウルや東南アジアからの直行便が豊富。中国国内線乗継よりソウル・香港経由で直接入る方が数時間短縮できることも多いです。",
      "인천·부산 및 동남아 직항편이 매우 많아, 중국 국내선 환승보다 장자제·구이린 직항을 이용하면 수 시간을 아낄 수 있습니다.",
    ),
    options: [
      {
        title: t4("🚕 DYG → Tianmen Mountain", "🚕 张家界机场 → 天门山索道", "🚕 張家界空港 → 天門山ロープウェイ", "🚕 장자제 공항 → 천문산 케이블카"),
        time: t4("15 min", "仅 15 分钟", "わずか15分", "단 15분"),
        price: t4("¥20 (~$2.80)", "¥20 (约 $2.80)", "¥20（約$2.80）", "¥20 (약 $2.80)"),
        note: t4(
          "45 min (~¥95 / $13) to Wulingyuan Avatar park",
          "去武陵源阿凡达景区约 45 分钟 (¥95 / $13)",
          "武陵源（アバター絶景エリア）へは約45分・¥95（約$13）",
          "무릉원(아바타 촬영지)까지는 약 45분 (¥95 / $13)",
        ),
      },
      {
        title: t4("🚌 KWL → Yangshuo Bus", "🚌 桂林机场 → 阳朔直达大巴", "🚌 桂林空港 → 陽朔直通バス", "🚌 구이린 공항 → 양숴 직통버스"),
        time: t4("~90 min", "约 90 分钟", "約90分", "약 90분"),
        price: t4("¥50 (~$7.00)", "¥50 (约 $7.00)", "¥50（約$7.00）", "¥50 (약 $7.00)"),
        note: t4("Skip downtown Guilin if heading to Yangshuo", "直奔阳朔无需进桂林市区", "陽朔へ行くなら桂林市内を経由せず直行OK", "양숴 목적지라면 구이린 시내 경유 없이 직행"),
      },
      {
        title: t4("🚐 Private Scenic Transfer", "🚐 景区专车接机", "🚐 観光地ホテル直行送迎", "🚐 관광지 전용 픽업"),
        time: t4("Door-to-hotel", "直达景区民宿门口", "宿の前まで直行", "숙소 앞까지 직행"),
        price: t4("~$22–$38 USD", "约 $22–$38 美元", "約$22〜$38 USD", "약 $22~$38 USD"),
        note: t4("Best for Wulingyuan or Yangshuo hotels", "武陵源/阳朔民宿门到门首选", "武陵源・陽朔のホテルへ荷物ごと直行に便利", "무릉원·양숴 호텔 도어투도어 이동 최적"),
      },
    ],
  },
];

/* =========================================================================
 * 1. INTERACTIVE 12-AIRPORT BENTO HUB (Replaces 2,500px Excel Wall Table!)
 * ========================================================================= */
export function AirportBentoHub({ lang }: { lang: Lang }) {
  const [activeId, setActiveId] = useState<string>("pvg");
  const [query, setQuery] = useState<string>("");
  const [showAll, setShowAll] = useState<boolean>(false);

  const filtered = AIRPORTS.filter((a) => {
    if (!query.trim()) return true;
    const q = query.trim().toLowerCase();
    return (
      a.code.toLowerCase().includes(q) ||
      a.name.en.toLowerCase().includes(q) ||
      a.name.zh.toLowerCase().includes(q) ||
      (a.name.ja?.toLowerCase().includes(q) ?? false) ||
      (a.name.ko?.toLowerCase().includes(q) ?? false) ||
      a.tab.en.toLowerCase().includes(q) ||
      a.tab.zh.toLowerCase().includes(q) ||
      (a.tab.ja?.toLowerCase().includes(q) ?? false) ||
      (a.tab.ko?.toLowerCase().includes(q) ?? false)
    );
  });

  const visibleAirports = showAll || query.trim() ? filtered : AIRPORTS.filter((a) => a.id === activeId);

  return (
    <div className="my-5 space-y-4">
      {/* Search + Quick Tabs */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tx(
                t4(
                  "Quick search: type PVG, PEK, PKX, TFU, Shanghai, Xi'an...",
                  "快速搜索：输入 PVG、PEK、TFU、上海、成都、西安...",
                  "クイック検索：PVG・PEK・TFU・上海・成都・西安など...",
                  "빠른 검색: PVG, PEK, TFU, 상하이, 청두, 시안 등 입력...",
                ),
                lang,
              )}
              className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            {showAll
              ? tx(
                  t4(
                    "Switch to Single-City Tab View",
                    "切回单机场聚焦视图",
                    "1空港ずつのタブ表示に戻す",
                    "단일 공항 탭 보기로 전환",
                  ),
                  lang,
                )
              : tx(
                  t4(
                    "Expand All 12 Airports",
                    "展开查看全部 12 座机场",
                    "全12空港を一覧表示",
                    "12개 공항 전체 펼치기",
                  ),
                  lang,
                )}
          </button>
        </div>

        {!query.trim() && !showAll && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {AIRPORTS.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setActiveId(a.id)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  activeId === a.id
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {tx(a.tab, lang)}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Bento Dashboard Cards */}
      <div className="space-y-4">
        {visibleAirports.map((a) => (
          <div key={a.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3.5">
              <div>
                <div className="flex items-center gap-2">
                  <Plane className="h-4 w-4 text-slate-700" />
                  <h3 className="text-lg font-extrabold text-slate-900">{tx(a.name, lang)}</h3>
                </div>
                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700">
                    <MapPin className="h-3.5 w-3.5 text-slate-500" />
                    {tx(a.distance, lang)}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700">
                    <Clock className="h-3.5 w-3.5 text-slate-500" />
                    {tx(a.time, lang)}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold ${
                      a.tapCard ? "bg-emerald-50 text-emerald-800" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    <CreditCard className="h-3.5 w-3.5" />
                    {a.tapCard
                      ? tx(
                          t4(
                            "Tap Foreign Visa/MC: YES",
                            "外卡拍闸：支持",
                            "海外Visa/MCタッチ決済：対応",
                            "해외 Visa/MC 태그 결제: 지원",
                          ),
                          lang,
                        )
                      : tx(
                          t4(
                            "Use Alipay Transport QR",
                            "用支付宝乘车码",
                            "Alipay乗車QRコード利用",
                            "알리페이 교통 QR코드 사용",
                          ),
                          lang,
                        )}
                  </span>
                </div>
              </div>
              <span className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">{a.code}</span>
            </div>

            {/* 24/7 Foreigner Service Desk Highlight */}
            <div className="mt-4 rounded-xl border border-emerald-200 border-l-4 border-l-emerald-600 bg-emerald-50/40 p-3.5 text-xs leading-relaxed text-slate-700">
              <strong className="text-emerald-900">
                🌟{" "}
                {tx(
                  t4(
                    "First Stop After Baggage Claim:",
                    "落地提行李后第一站 / 避坑要点：",
                    "荷物受取後の最初のチェックポイント：",
                    "수하물 수령 후 첫 체크포인트:",
                  ),
                  lang,
                )}
              </strong>{" "}
              {tx(a.serviceDesk, lang)}
            </div>

            {/* 3 Ways to Downtown */}
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {a.options.map((opt, idx) => (
                <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                  <div className="text-xs font-bold text-slate-900">{tx(opt.title, lang)}</div>
                  <div className="mt-1 text-sm font-extrabold text-slate-900">{tx(opt.price, lang)}</div>
                  <div className="mt-0.5 text-xs font-medium text-slate-600">⏱️ {tx(opt.time, lang)}</div>
                  <div className="mt-1.5 border-t border-slate-200/70 pt-1.5 text-[11px] text-slate-600">
                    {tx(opt.note, lang)}
                  </div>
                </div>
              ))}
            </div>

            {a.trap && (
              <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50/60 px-3.5 py-2 text-xs font-medium text-amber-950">
                ⚠️ {tx(a.trap, lang)}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
 * 2. HIGH-TRUST ARRIVAL TRANSFER CONVERSION CARD
 * ========================================================================= */
export function ArrivalTransferCard({ lang }: { lang: Lang }) {
  return (
    <div id="arrival-pickup" className="my-6 rounded-2xl border border-slate-200 border-l-4 border-l-amber-500 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber-800">
          <Sparkles className="h-4 w-4 text-amber-600" />
          {tx(
            t4(
              "Late Arrival (After 11:00 PM) or Heavy Luggage?",
              "深夜 23:00 后落地 或 携带大件行李？",
              "23:00以降の深夜到着、または大きな荷物がありますか？",
              "밤 23:00 이후 심야 도착이거나 큰 짐이 많으신가요?",
            ),
            lang,
          )}
        </div>
        <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-900">
          {tx(
            t4(
              "Fixed Price from ~$28–$42 USD",
              "一口价约 $28–$42 美元起",
              "定額 約$28〜$42 USD〜",
              "정찰제 약 $28~$42 USD~",
            ),
            lang,
          )}
        </span>
      </div>

      <h3 className="mt-2 text-lg font-bold text-slate-900">
        {tx(
          t4(
            "Pre-Book an English-Speaking Airport Pickup",
            "提前预订英文举牌接机（免夜间排队与语言障碍）",
            "ネームボード出迎え付き空港送迎を事前予約",
            "피켓 미팅 공항 픽업 사전 예약 (심야 대기·언어 걱정 끝)",
          ),
          lang,
        )}
      </h3>
      <p className="mt-1 text-sm text-slate-600">
        {tx(
          t4(
            "Chinese airport metros usually close around 22:30–23:00, and midnight taxi queues can exceed 45 minutes with zero English spoken.",
            "中国机场地铁大多在 22:30–23:00 停运，午夜出租车排队常超 45 分钟且沟通困难。",
            "中国の空港地下鉄は22:30〜23:00頃に終電となり、深夜のタクシー乗り場は45分以上並ぶことも珍しくありません。",
            "중국 공항철도는 보통 22:30~23:00경 운행이 종료되며, 심야 택시 대기 줄은 45분 이상 걸리고 의사소통도 어렵습니다.",
          ),
          lang,
        )}
      </p>

      <div className="mt-3.5 grid gap-2 text-xs font-medium text-slate-700 sm:grid-cols-2">
        {[
          t4(
            "Driver waits at Arrivals with Name Sign",
            "司机在到达出口举牌等候",
            "ドライバーが到着口でネームボードを持ってお出迎え",
            "기사님이 도착 출구에서 네임보드를 들고 대기",
          ),
          t4(
            "Free Flight-Delay Waiting Included",
            "航班延误免费等待",
            "フライト遅延時も無料で待機",
            "항공편 지연 시 무료 대기 포함",
          ),
          t4(
            "Highway Tolls & Parking All-Inclusive",
            "高速费与停车费全包无隐藏加价",
            "高速料金・駐車料金込みで追加請求なし",
            "고속도로 통행료·주차비 전액 포함 (추가 요금 없음)",
          ),
          t4(
            "Free 24-Hour Cancellation",
            "出发前 24 小时免费取消",
            "24時間前までキャンセル無料",
            "출발 24시간 전까지 무료 취소",
          ),
        ].map((perk, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>{tx(perk, lang)}</span>
          </div>
        ))}
      </div>

      <a
        href={AFFILIATES.airportTransfer.url}
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
      >
        {tx(
          t4(
            "Check Fixed Airport Pickup Prices on Trip.com",
            "去 Trip.com 查看机场接机一口价",
            "Trip.comで空港送迎の定額料金を見る",
            "Trip.com에서 공항 픽업 정찰가 확인하기",
          ),
          lang,
        )}
        <ExternalLink className="h-4 w-4" />
      </a>
    </div>
  );
}

/* =========================================================================
 * 3. DUAL-AIRPORT LAYOVER TRAP: Visual Time-Bar Breakdown
 * ========================================================================= */
export function DualAirportTimeBars({ lang }: { lang: Lang }) {
  const pairs = [
    {
      title: t4(
        "1. SHANGHAI: Pudong (PVG) ↔ Hongqiao (SHA)",
        "1. 上海：浦东 (PVG) ↔ 虹桥 (SHA)",
        "1. 上海：浦東 (PVG) ↔ 虹橋 (SHA)",
        "1. 상하이: 푸둥 (PVG) ↔ 훙차오 (SHA)",
      ),
      dist: t4(
        "60 km (37 miles) apart",
        "相距 60 km (37 英里)",
        "空港間 約60 km",
        "두 공항 간 거리 60 km",
      ),
      safe: t4("4.5 – 5.0 HOURS", "4.5 – 5.0 小时", "4.5〜5.0時間", "4.5~5.0시간"),
      danger: t4(
        "Under 3.5h = Missed Flight!",
        "低于 3.5 小时 = 极易误机！",
        "3.5時間未満 = 乗継失敗の危険大！",
        "3.5시간 미만 = 비행기 놓칠 위험 높음!",
      ),
      bars: [
        {
          w: "w-[36%]",
          cls: "bg-amber-500",
          label: t4("75m Immig & Bags", "75m 边检行李", "75分 入国・荷物", "75분 입국·수하물"),
        },
        {
          w: "w-[28%]",
          cls: "bg-sky-600",
          label: t4("55m Link Train", "55m 机场联络线", "55分 空港連絡線", "55분 공항연결선"),
        },
        {
          w: "w-[36%]",
          cls: "bg-slate-800",
          label: t4("60m Manual Check-in + Buffer", "60m 人工值机 + 缓冲", "60分 搭乗手続＋余裕", "60분 수속 + 여유시간"),
        },
      ],
    },
    {
      title: t4(
        "2. CHENGDU: Tianfu (TFU) ↔ Shuangliu (CTU)",
        "2. 成都：天府 (TFU) ↔ 双流 (CTU)",
        "2. 成都：天府 (TFU) ↔ 双流 (CTU)",
        "2. 청두: 톈푸 (TFU) ↔ 솽류 (CTU)",
      ),
      dist: t4(
        "70 km (43 miles) apart · All Int'l flights land TFU!",
        "相距 70 km (43 英里) · 所有国际航班均落 TFU！",
        "空港間 約70 km・国際線はすべてTFU発着！",
        "공항 간 거리 70 km · 모든 국제선은 TFU 도착!",
      ),
      safe: t4("5.0 – 5.5 HOURS", "5.0 – 5.5 小时", "5.0〜5.5時間", "5.0~5.5시간"),
      danger: t4(
        "Under 4.0h = Unsafe!",
        "低于 4.0 小时 = 极不安全！",
        "4.0時間未満 = 危険！",
        "4.0시간 미만 = 매우 위험!",
      ),
      bars: [
        {
          w: "w-[33%]",
          cls: "bg-amber-500",
          label: t4("75m Immig & Bags", "75m 边检行李", "75分 入国・荷物", "75분 입국·수하물"),
        },
        {
          w: "w-[34%]",
          cls: "bg-sky-600",
          label: t4("65m Line 18→19 Express", "65m 18转19号线直快", "65分 18→19号線急行", "65분 18→19호선 급행"),
        },
        {
          w: "w-[33%]",
          cls: "bg-slate-800",
          label: t4("70m Check-in + Buffer", "70m 值机 + 缓冲", "70分 手続＋余裕", "70분 수속 + 여유"),
        },
      ],
    },
    {
      title: t4(
        "3. BEIJING: Daxing (PKX) ↔ Capital (PEK)",
        "3. 北京：大兴 (PKX) ↔ 首都 (PEK)",
        "3. 北京：大興 (PKX) ↔ 首都 (PEK)",
        "3. 베이징: 다싱 (PKX) ↔ 서우두 (PEK)",
      ),
      dist: t4(
        "85 km (53 miles) across the entire city!",
        "南北纵跨全城 85 km (53 英里)！",
        "市内南北を縦断する約85 km！",
        "시내 남북을 가로지르는 85 km!",
      ),
      safe: t4("6.0+ HOURS", "6.0 小时以上", "6.0時間以上", "6.0시간 이상"),
      danger: t4(
        "Under 5.0h = Red Zone!",
        "低于 5.0 小时 = 高危误机！",
        "5.0時間未満 = 乗継極めて危険！",
        "5.0시간 미만 = 환승 실패 고위험!",
      ),
      bars: [
        {
          w: "w-[30%]",
          cls: "bg-amber-500",
          label: t4("75m Immig & Bags", "75m 边检行李", "75分 入国・荷物", "75분 입국·수하물"),
        },
        {
          w: "w-[40%]",
          cls: "bg-sky-600",
          label: t4("90–110m Cross-City Rail/Car", "90–110m 跨城交通", "90〜110分 市内横断移動", "90~110분 시내 횡단 이동"),
        },
        {
          w: "w-[30%]",
          cls: "bg-slate-800",
          label: t4("75m Check-in + Buffer", "75m 值机 + 缓冲", "75分 手続＋余裕", "75분 수속 + 여유"),
        },
      ],
    },
  ];

  return (
    <div className="my-5 space-y-4">
      {pairs.map((p, idx) => (
        <div key={idx} className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-sm font-extrabold text-slate-900">{tx(p.title, lang)}</div>
              <div className="text-xs text-slate-500">{tx(p.dist, lang)}</div>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md bg-slate-900 px-2.5 py-1 font-bold text-white">
                {tx(t4("Safe Buffer:", "建议预留：", "推奨乗継時間：", "권장 환승 시간:"), lang)} {tx(p.safe, lang)}
              </span>
              <span className="rounded-md bg-red-50 px-2 py-1 font-bold text-red-700">{tx(p.danger, lang)}</span>
            </div>
          </div>

          {/* Segmented Visual Bar */}
          <div className="mt-3 flex h-8 w-full overflow-hidden rounded-lg text-[10px] font-bold text-white sm:text-[11px]">
            {p.bars.map((b, i) => (
              <div key={i} className={`${b.w} ${b.cls} flex items-center justify-center truncate px-2`}>
                {tx(b.label, lang)}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
