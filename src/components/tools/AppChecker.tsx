"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  Globe,
  Info,
  Search,
  ShieldAlert,
  Smartphone,
  Wifi,
  XCircle,
} from "lucide-react";
import { L, Lang, t4, tx } from "@/lib/i18n";

type AppCategory = "messaging" | "social" | "maps" | "ai" | "finance";
type Status = "works" | "partial" | "blocked";

interface AppEntry {
  id: string;
  name: string;
  category: AppCategory;
  roamingStatus: Status;
  wifiStatus: Status;
  hkIpWarning?: boolean;
  bankGovWarning?: boolean;
  roamingNote: L;
  wifiNote: L;
  alternative?: L;
  tip?: L;
}

const CATEGORIES: { id: "all" | AppCategory; label: L }[] = [
  { id: "all", label: t4("All Apps", "全部应用", "すべて", "전체 앱") },
  { id: "messaging", label: t4("Messaging & Email", "通讯与邮件", "連絡・メール", "메신저·이메일") },
  { id: "social", label: t4("Social & Media", "社交与影音", "SNS・動画", "SNS·미디어") },
  { id: "maps", label: t4("Maps & Rides", "地图与打车", "地図・配車", "지도·이동") },
  { id: "ai", label: t4("AI & Search", "AI 与搜索", "AI・検索", "AI·검색") },
  { id: "finance", label: t4("Banking & Gov", "银行与政务", "銀行・行政", "은행·공공") },
];

const APPS: AppEntry[] = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    category: "messaging",
    roamingStatus: "works",
    wifiStatus: "blocked",
    roamingNote: t4(
      "Works smoothly for chats, voice & video calls on international roaming eSIM.",
      "使用国际漫游 eSIM 可正常收发消息及语音/视频通话。",
      "国際ローミングeSIMならチャット・通話とも快適に利用可能。",
      "해외 로밍 eSIM 사용 시 메시지·음성·영상 통화 모두 정상 작동."
    ),
    wifiNote: t4(
      "Cannot connect on direct local Wi-Fi.",
      "直连本地/酒店 Wi-Fi 无法连接。",
      "現地の直接Wi-Fiでは接続不可。",
      "현지 일반/호텔 Wi-Fi 직결 시 연결 불가."
    ),
    alternative: t4(
      "WeChat (essential for hotels, guides & local contacts)",
      "微信 WeChat（联系酒店、向导与当地人的必备工具）",
      "WeChat（ホテル・ガイド・現地連絡に必須）",
      "위챗 WeChat (호텔·가이드·현지 연락 필수)"
    ),
  },
  {
    id: "instagram",
    name: "Instagram",
    category: "social",
    roamingStatus: "works",
    wifiStatus: "blocked",
    roamingNote: t4(
      "Full access to Stories, Reels, and DMs via Singapore-routed roaming eSIM.",
      "通过新加坡路由国际漫游 eSIM 可正常刷图、发 Reels 与私信。",
      "シンガポール経由の国際ローミングeSIMで全機能が利用可能。",
      "싱가포르 라우팅 로밍 eSIM으로 스토리·릴스·DM 정상 이용."
    ),
    wifiNote: t4(
      "Does not load on direct hotel or café Wi-Fi.",
      "直连酒店或咖啡馆本地 Wi-Fi 无法加载。",
      "ホテルやカフェの直接Wi-Fiでは読み込み不可。",
      "호텔·카페 현지 Wi-Fi 직결 시 로드 불가."
    ),
    alternative: t4(
      "Xiaohongshu / RedNote (great for local café & photo spot discovery)",
      "小红书（查找当地探店与拍照机位超实用）",
      "小紅書 RedNote（現地カフェや写真スポット探しに便利）",
      "샤오홍슈 RedNote (현지 맛집·포토스팟 검색에 유용)"
    ),
  },
  {
    id: "gmail",
    name: "Gmail",
    category: "messaging",
    roamingStatus: "works",
    wifiStatus: "blocked",
    roamingNote: t4(
      "Syncs inbox, attachments, and flight/hotel confirmations normally on roaming eSIM.",
      "国际漫游 eSIM 下可正常收发邮件与查看机酒确认单。",
      "国際ローミングeSIMなら受信・添付・予約確認メールも正常同期。",
      "로밍 eSIM에서 메일 동기화 및 항공·호텔 예약 확인서 열람 정상."
    ),
    wifiNote: t4(
      "Blocked on direct local Wi-Fi. Save offline copies of bookings before arrival.",
      "直连本地 Wi-Fi 无法访问。建议行前离线保存订单截图。",
      "現地直接Wi-Fiでは不可。予約確認書は事前にオフライン保存を推奨。",
      "현지 직결 Wi-Fi 차단. 예약 확인서는 미리 오프라인 저장 권장."
    ),
    alternative: t4(
      "Apple iCloud Mail / Outlook (usually accessible on local Wi-Fi)",
      "Apple iCloud 邮箱 / Outlook（本地 Wi-Fi 通常可直接访问）",
      "Apple iCloudメール / Outlook（現地Wi-Fiでも通常利用可）",
      "Apple iCloud 메일 / Outlook (현지 Wi-Fi에서도 대체로 접속 가능)"
    ),
  },
  {
    id: "google-maps",
    name: "Google Maps",
    category: "maps",
    roamingStatus: "partial",
    wifiStatus: "blocked",
    roamingNote: t4(
      "Loads on roaming eSIM, BUT China transit data is outdated and GPS pins are offset by 100–500m.",
      "漫游 eSIM 下可打开，但中国公交/地铁数据陈旧，且卫星地图存在 100–500 米坐标偏移。",
      "ローミングeSIMで開けるが、中国の乗換データは古くGPS位置も100〜500mずれる。",
      "로밍 eSIM으로 열리지만 중국 대중교통 정보가 오래되었고 GPS가 100~500m 어긋남."
    ),
    wifiNote: t4(
      "Cannot load tiles or search on direct local Wi-Fi.",
      "直连本地 Wi-Fi 无法加载地图与搜索。",
      "現地直接Wi-Fiでは地図読み込み・検索不可。",
      "현지 직결 Wi-Fi에서 지도 로드 및 검색 불가."
    ),
    alternative: t4(
      "AMap Global (English UI, accurate metro & walking) or Apple Maps (iPhone)",
      "高德地图国际版 AMap Global（英文界面、地铁步行精准）或苹果地图（iPhone）",
      "AMap Global（高徳地図・英語対応で正確）または Appleマップ（iPhone）",
      "AMap Global (고덕지도 영문 지원·정확) 또는 Apple 지도 (아이폰)"
    ),
  },
  {
    id: "google-search",
    name: "Google Search",
    category: "ai",
    roamingStatus: "works",
    wifiStatus: "blocked",
    roamingNote: t4(
      "Works normally on international roaming eSIM.",
      "国际漫游 eSIM 下可正常搜索。",
      "国際ローミングeSIMで通常通り検索可能。",
      "해외 로밍 eSIM에서 정상 검색 가능."
    ),
    wifiNote: t4(
      "Unavailable on direct local Wi-Fi.",
      "直连本地 Wi-Fi 无法访问。",
      "現地直接Wi-Fiでは利用不可。",
      "현지 직결 Wi-Fi에서 접속 불가."
    ),
    alternative: t4(
      "Bing International (works on local Wi-Fi) or DeepSeek",
      "必应国际版 Bing（本地 Wi-Fi 可用）或 DeepSeek",
      "Bing（現地Wi-Fiで利用可）または DeepSeek",
      "Bing (현지 Wi-Fi 사용 가능) 또는 DeepSeek"
    ),
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    category: "ai",
    roamingStatus: "partial",
    wifiStatus: "blocked",
    hkIpWarning: true,
    roamingNote: t4(
      "Works ONLY on Singapore/Japan/US-routed roaming eSIM. Hong Kong IP eSIMs are geo-blocked by OpenAI!",
      "仅在新加坡/日本/美国路由漫游 eSIM 下可用；香港 IP 的 eSIM 会被 OpenAI 拒绝访问！",
      "シンガポール・日本・米国経由のローミングeSIMのみ利用可。香港IPのeSIMはOpenAI側でブロックされます！",
      "싱가포르·일본·미국 라우팅 로밍 eSIM에서만 작동. 홍콩 IP eSIM은 OpenAI 지역 차단!"
    ),
    wifiNote: t4(
      "Not available on direct local Wi-Fi.",
      "直连本地 Wi-Fi 不可用。",
      "現地直接Wi-Fiでは利用不可。",
      "현지 직결 Wi-Fi에서 이용 불가."
    ),
    alternative: t4(
      "DeepSeek (works directly on local Wi-Fi, strong English & Chinese translation)",
      "DeepSeek（直连本地 Wi-Fi 即可使用，中英互译与旅行问答出色）",
      "DeepSeek（現地Wi-Fiでそのまま使え、多言語翻訳も優秀）",
      "DeepSeek (현지 Wi-Fi 직결 가능, 다국어 번역·여행 질문 우수)"
    ),
  },
  {
    id: "claude",
    name: "Claude",
    category: "ai",
    roamingStatus: "partial",
    wifiStatus: "blocked",
    hkIpWarning: true,
    roamingNote: t4(
      "Requires Singapore/Japan/US-routed roaming eSIM. Blocked on Hong Kong or Mainland China IPs.",
      "需使用新加坡/日本/美国路由漫游 eSIM；香港及中国内地 IP 均无法使用。",
      "シンガポール・日本・米国経由のローミングeSIMが必要。香港・中国本土IPでは利用不可。",
      "싱가포르·일본·미국 라우팅 로밍 eSIM 필요. 홍콩·중국 본토 IP 차단."
    ),
    wifiNote: t4(
      "Unavailable on direct local Wi-Fi.",
      "直连本地 Wi-Fi 不可用。",
      "現地直接Wi-Fiでは利用不可。",
      "현지 직결 Wi-Fi에서 이용 불가."
    ),
    alternative: t4(
      "DeepSeek (instant access on any local Wi-Fi)",
      "DeepSeek（任意本地 Wi-Fi 直接访问）",
      "DeepSeek（現地Wi-Fiで即利用可能）",
      "DeepSeek (현지 Wi-Fi에서 즉시 접속)"
    ),
  },
  {
    id: "tiktok",
    name: "TikTok",
    category: "social",
    roamingStatus: "partial",
    wifiStatus: "blocked",
    hkIpWarning: true,
    roamingNote: t4(
      "Works on Singapore-routed roaming eSIM. CRITICAL: Hong Kong IP eSIMs CANNOT open TikTok (TikTok exited Hong Kong)!",
      "新加坡路由漫游 eSIM 可正常刷 TikTok。注意：香港 IP 的 eSIM 无法打开 TikTok（TikTok 已退出香港）！",
      "シンガポール経由のローミングeSIMで利用可。重要：香港IPのeSIMはTikTokが開けません！",
      "싱가포르 라우팅 로밍 eSIM에서 작동. 중요: 홍콩 IP eSIM은 TikTok 접속 불가!"
    ),
    wifiNote: t4(
      "Blocked on direct local Wi-Fi (Mainland China uses Douyin separately).",
      "直连本地 Wi-Fi 无法访问（中国内地为独立版本抖音）。",
      "現地直接Wi-Fiでは利用不可（中国本土は別アプリのDouyin）。",
      "현지 직결 Wi-Fi 불가 (중국 본토는 별도 앱 Douyin 사용)."
    ),
    alternative: t4(
      "Xiaohongshu / RedNote or YouTube Shorts (via Singapore roaming eSIM)",
      "小红书或 YouTube Shorts（经新加坡漫游 eSIM）",
      "小紅書 RedNote または YouTube Shorts（シンガポール経由eSIM）",
      "샤오홍슈 또는 YouTube Shorts (싱가포르 로밍 eSIM)"
    ),
  },
  {
    id: "youtube",
    name: "YouTube",
    category: "social",
    roamingStatus: "works",
    wifiStatus: "blocked",
    roamingNote: t4(
      "Streams smoothly on roaming eSIM (watch your daily high-speed data allowance for HD video).",
      "国际漫游 eSIM 下流畅播放（观看高清视频请注意每日高速流量额度）。",
      "国際ローミングeSIMで視聴可（高画質動画はデータ消費に注意）。",
      "로밍 eSIM으로 원활히 시청 가능 (고화질 영상 데이터 소모 주의)."
    ),
    wifiNote: t4(
      "Blocked on direct local Wi-Fi.",
      "直连本地 Wi-Fi 无法访问。",
      "現地直接Wi-Fiでは利用不可。",
      "현지 직결 Wi-Fi 차단."
    ),
    alternative: t4(
      "Bilibili (local video platform) or download offline videos before flight",
      "哔哩哔哩 Bilibili 或登机前在 YouTube Premium 离线缓存",
      "Bilibili または出発前にオフライン保存",
      "Bilibili 또는 출국 전 오프라인 저장"
    ),
  },
  {
    id: "netflix",
    name: "Netflix",
    category: "social",
    roamingStatus: "works",
    wifiStatus: "blocked",
    roamingNote: t4(
      "Works on roaming eSIM and switches to the catalog of your eSIM's exit country (e.g. Singapore). Best to download episodes offline beforehand.",
      "漫游 eSIM 可打开，片库会切换至出口国家（如新加坡）。建议出发前离线下载剧集以省流量。",
      "ローミングeSIMで利用可（出口国のカタログ表示）。事前オフライン保存が安心。",
      "로밍 eSIM으로 작동하며 라우팅 국가(예: 싱가포르) 카탈로그 표시. 사전 다운로드 추천."
    ),
    wifiNote: t4(
      "Not available in Mainland China on direct local Wi-Fi.",
      "直连本地 Wi-Fi 不可用。",
      "現地直接Wi-Fiでは利用不可。",
      "현지 직결 Wi-Fi에서 이용 불가."
    ),
    alternative: t4(
      "Pre-downloaded Netflix / Disney+ episodes on your phone or tablet",
      "行前在手机/平板离线缓存的剧集",
      "事前ダウンロード済みの動画コンテンツ",
      "출국 전 기기에 오프라인 저장한 영상"
    ),
  },
  {
    id: "spotify",
    name: "Spotify",
    category: "social",
    roamingStatus: "works",
    wifiStatus: "partial",
    roamingNote: t4(
      "Streams and syncs playlists normally on international roaming eSIM.",
      "国际漫游 eSIM 下可正常听歌与同步歌单。",
      "国際ローミングeSIMで通常通り再生・同期可能。",
      "로밍 eSIM에서 스트리밍 및 플레이리스트 동기화 정상."
    ),
    wifiNote: t4(
      "Often plays cached/downloaded tracks on local Wi-Fi, though login & album art can be slow or flaky.",
      "本地 Wi-Fi 下已缓存歌曲通常可听，但重新登录与封面加载可能缓慢或不稳定。",
      "現地Wi-Fiでもオフライン保存曲は再生可。ログインや読み込みは不安定な場合あり。",
      "현지 Wi-Fi에서도 오프라인 저장 곡은 재생되나 로그인·로딩이 불안정할 수 있음."
    ),
    alternative: t4(
      "Download Spotify playlists offline before departure, or use Apple Music",
      "出发前离线下载歌单，或使用 Apple Music（本地 Wi-Fi 稳定）",
      "出発前にプレイリストをオフライン保存、または Apple Music",
      "출국 전 플레이리스트 오프라인 저장 또는 Apple Music"
    ),
  },
  {
    id: "line",
    name: "LINE",
    category: "messaging",
    roamingStatus: "works",
    wifiStatus: "blocked",
    roamingNote: t4(
      "Works normally for messages, stickers, and calls via international roaming eSIM.",
      "国际漫游 eSIM 下可正常收发消息、贴图与通话。",
      "国際ローミングeSIMならトーク・スタンプ・通話とも通常通り利用可能。",
      "로밍 eSIM으로 메시지·스티커·통화 정상 작동."
    ),
    wifiNote: t4(
      "Cannot connect on direct local Wi-Fi.",
      "直连本地 Wi-Fi 无法连接。",
      "現地直接Wi-Fiでは接続不可。",
      "현지 직결 Wi-Fi 연결 불가."
    ),
    alternative: t4(
      "WeChat (for local contacts) + international roaming eSIM for family LINE chats",
      "当地联络用微信，与日本/台湾亲友联络保持漫游 eSIM 在线",
      "現地連絡はWeChat、家族とのLINEはローミングeSIMを維持",
      "현지 연락은 위챗, 지인 LINE 연락은 로밍 eSIM 유지"
    ),
  },
  {
    id: "kakaotalk",
    name: "KakaoTalk",
    category: "messaging",
    roamingStatus: "works",
    wifiStatus: "partial",
    roamingNote: t4(
      "Fast and reliable on international roaming eSIM for chats, photos, and VoiceTalk.",
      "国际漫游 eSIM 下收发消息、传图与语音通话流畅稳定。",
      "国際ローミングeSIMならメッセージ・画像送信・通話が安定。",
      "해외 로밍 eSIM에서 채팅·사진·보이스톡 모두 안정적으로 작동."
    ),
    wifiNote: t4(
      "Text messages sometimes work on local Wi-Fi, but photos, calls, and login frequently time out.",
      "直连本地 Wi-Fi 偶可收发文字，但发图、语音和重新登录经常超时。",
      "現地Wi-Fiではテキストのみ通る場合もあるが、画像や通話は不安定。",
      "현지 Wi-Fi에서는 텍스트만 간헐적으로 되며 사진·통화·로그인 지연이 잦음."
    ),
    alternative: t4(
      "Keep international roaming eSIM active for KakaoTalk; use WeChat for local bookings",
      "保持漫游 eSIM 在线以稳定使用 KakaoTalk；当地沟通使用微信",
      "KakaoTalkはローミングeSIM推奨、現地予約はWeChatを使用",
      "카카오톡은 로밍 eSIM 유지 권장, 현지 예약·소통은 위챗 사용"
    ),
  },
  {
    id: "apple-maps",
    name: "Apple Maps",
    category: "maps",
    roamingStatus: "works",
    wifiStatus: "works",
    roamingNote: t4(
      "Works directly in Mainland China with accurate AMap-powered data, English labels & metro routing!",
      "在中国内地直接使用高德精准底层数据，支持英文地名与地铁换乘导航，零偏移！",
      "中国本土でも高徳地図データ連携で正確！英語表示・地下鉄乗換もそのまま利用可。",
      "중국 본토에서 고덕지도 데이터 연동으로 GPS 오차 없이 영문·지하철 길찾기 지원!"
    ),
    wifiNote: t4(
      "Works seamlessly on direct hotel & local Wi-Fi (iPhone / iPad only).",
      "直连酒店与本地 Wi-Fi 流畅可用（仅限 iPhone / iPad）。",
      "ホテルや現地Wi-Fiでも快適に動作（iPhone / iPad専用）。",
      "호텔·현지 Wi-Fi 직결에서도 완벽 작동 (iPhone / iPad 전용)."
    ),
    alternative: t4(
      "AMap Global (best choice for Android users & detailed Chinese POI reviews)",
      "高德地图国际版 AMap Global（安卓用户首选，商户信息更全）",
      "AMap Global（Androidユーザーに最適、店舗情報も充実）",
      "AMap Global (안드로이드 사용자 필수, 상세 장소 정보)"
    ),
  },
  {
    id: "uber",
    name: "Uber",
    category: "maps",
    roamingStatus: "blocked",
    wifiStatus: "blocked",
    roamingNote: t4(
      "Uber does NOT operate in Mainland China (it merged its China operations with DiDi).",
      "Uber 不在中国内地运营（中国业务已与滴滴合并）。",
      "Uberは中国本土ではサービス提供外です（DiDiに統合済み）。",
      "Uber는 중국 본토에서 운영하지 않습니다 (DiDi와 합병)."
    ),
    wifiNote: t4(
      "No cars available in Mainland China regardless of network.",
      "无论何种网络，中国内地均无 Uber 车辆可叫。",
      "回線に関わらず中国本土では配車不可。",
      "네트워크와 무관하게 중국 본토 배차 불가."
    ),
    alternative: t4(
      "DiDi Mini-Program inside Alipay (full English UI, no Chinese phone number needed, pays with foreign card)",
      "支付宝内置「滴滴出行 DiDi」小程序（全英文界面、免中国手机号、直接外卡扣款）",
      "Alipay内の「DiDi」ミニアプリ（英語対応・中国番号不要・海外カード決済可）",
      "알리페이 내 'DiDi' 미니앱 (영문 지원·중국 번호 불필요·해외카드 결제)"
    ),
  },
  {
    id: "foreign-banking",
    name: "Foreign Banking Apps",
    category: "finance",
    roamingStatus: "partial",
    wifiStatus: "partial",
    bankGovWarning: true,
    roamingNote: t4(
      "Usually accessible, BUT overseas IPs or sudden location jumps can trigger bank fraud locks.",
      "通常可打开，但跨国 IP 切换或异地登录可能触发银行风控锁卡。",
      "通常利用可能だが、海外IPや急な位置変化で不正検知ロックがかかる場合あり。",
      "대체로 접속되지만 해외 IP나 급격한 위치 변경 시 은행 보안 차단이 걸릴 수 있음."
    ),
    wifiNote: t4(
      "Some banks block Mainland China IP logins or fail to send SMS OTP unless home SIM roaming is on.",
      "部分银行会拦截中国内地 IP 登录，且需保持本国 SIM 卡漫游才能接收短信验证码。",
      "一部銀行は中国IPを制限。SMS認証には自国SIMのローミング受信設定が必要。",
      "일부 은행은 중국 IP 로그인을 제한하며, SMS 인증을 위해 한국/본국 유심 로밍 수신 필요."
    ),
    tip: t4(
      "Notify your bank before travel, keep your home SIM enabled for free incoming SMS 2FA, and carry 2 backup cards (Visa + Mastercard).",
      "行前提前报备海外出行、保留本国手机卡接收免费漫游短信验证码，并备齐 2 张不同卡组织银行卡。",
      "出発前に銀行へ海外利用を連絡し、SMS受信用に自国SIMを維持、予備カードも2枚持参。",
      "출국 전 해외 사용 사전 등록, SMS 수신용 본국 유심 유지, 비상 카드 2장 지참 권장."
    ),
  },
  {
    id: "gov-auth",
    name: "Government Auth Apps",
    category: "finance",
    roamingStatus: "partial",
    wifiStatus: "partial",
    bankGovWarning: true,
    roamingNote: t4(
      "Apps like Singpass, MyGov, ID.me, or Korean PASS/Joint Cert may block foreign IPs or require home SIM SMS.",
      "如 Singpass、MyGov、ID.me、韩国 PASS/공동인증서 等政务应用可能限制境外 IP 或依赖本国短信验证。",
      "マイナポータル・Singpass・ID.me等は海外IP制限や自国SIM認証が必要な場合あり。",
      "PASS·정부24·Singpass·ID.me 등 공공 인증 앱은 해외 IP 차단 또는 본국 SMS 인증 필요."
    ),
    wifiNote: t4(
      "Higher chance of timeout or geo-restriction on direct local Wi-Fi.",
      "直连本地 Wi-Fi 时更容易出现超时或地区限制。",
      "現地直接Wi-Fiではタイムアウトや地域制限が起きやすい。",
      "현지 직결 Wi-Fi에서는 시간 초과나 지역 제한 발생 가능성이 높음."
    ),
    tip: t4(
      "Complete any tax, visa, or government logins BEFORE departure, and save offline PDFs of key documents.",
      "行前完成所有重要政务/税务登录，并将关键证明保存为离线 PDF。",
      "重要な行政手続きは出発前に済ませ、必要書類はオフラインPDF保存を推奨。",
      "중요한 공공·세무 로그인은 출국 전 완료하고 필수 서류는 오프라인 PDF로 저장하세요."
    ),
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    category: "ai",
    roamingStatus: "works",
    wifiStatus: "works",
    roamingNote: t4(
      "Works fast on international roaming eSIM with no geo-blocks.",
      "国际漫游 eSIM 下直连可用，无地区限制。",
      "国際ローミングeSIMで地域制限なく高速利用可能。",
      "로밍 eSIM에서 지역 제한 없이 빠르게 작동."
    ),
    wifiNote: t4(
      "Works natively on hotel & local Wi-Fi — great backup AI for menu translation & itinerary help!",
      "直连酒店与本地 Wi-Fi 秒开——翻译中文菜单、规划行程的绝佳随身 AI！",
      "ホテルや現地Wi-Fiでそのまま利用可。メニュー翻訳や旅程相談に最適！",
      "호텔·현지 Wi-Fi에서 바로 작동 — 메뉴 번역과 여행 일정 상담에 최고!"
    ),
  },
  {
    id: "food-delivery",
    name: "Uber Eats / DoorDash",
    category: "maps",
    roamingStatus: "blocked",
    wifiStatus: "blocked",
    roamingNote: t4(
      "Not available in Mainland China.",
      "中国内地无服务。",
      "中国本土ではサービス提供外。",
      "중국 본토 서비스 미지원."
    ),
    wifiNote: t4(
      "Not available in Mainland China.",
      "中国内地无服务。",
      "中国本土ではサービス提供外。",
      "중국 본토 서비스 미지원."
    ),
    alternative: t4(
      "Ele.me (饿了么) Mini-Program inside Alipay — built-in English translation + foreign card payment!",
      "支付宝内置「饿了么 Ele.me」小程序——自带英文翻译并支持外卡支付！",
      "Alipay内の「Ele.me（餓了麼）」ミニアプリ（翻訳機能＆海外カード決済対応）",
      "알리페이 내 'Ele.me(어러머)' 미니앱 — 영문 번역 및 해외카드 결제 지원!"
    ),
  },
];

const U = {
  searchPh: t4(
    "Search an app (e.g. WhatsApp, TikTok, ChatGPT, Google Maps, Banking)…",
    "搜索应用名称（如 WhatsApp、TikTok、ChatGPT、Google Maps、银行）…",
    "アプリを検索（例：WhatsApp、TikTok、ChatGPT、Googleマップ、銀行）…",
    "앱 검색 (예: WhatsApp, TikTok, ChatGPT, 구글 지도, 은행)…"
  ),
  hkBannerTitle: t4(
    "Critical 2026 eSIM Tip: Choose Singapore Route, NOT Hong Kong IP!",
    "2026 关键提醒：国际漫游 eSIM 请选「新加坡路由」，避开香港 IP！",
    "2026年重要ポイント：国際ローミングeSIMは「香港IP」ではなく「シンガポール経由」を選択！",
    "2026 핵심 팁: 해외 로밍 eSIM은 홍콩 IP가 아닌 '싱가포르 라우팅'으로 선택하세요!"
  ),
  hkBannerBody: t4(
    "International roaming eSIMs let you use WhatsApp, Instagram, Gmail & YouTube directly in China without switching networks. However, TikTok, ChatGPT, and Claude geo-block Hong Kong IP addresses — always pick an eSIM routed through Singapore (or Japan/US).",
    "使用国际漫游 eSIM 在中国无需切换网络即可直接使用 WhatsApp、Instagram、Gmail 和 YouTube。但 TikTok、ChatGPT 和 Claude 会屏蔽香港 IP——务必选择经新加坡（或日本/美国）路由的国际漫游 eSIM。",
    "国際ローミングeSIMなら、WhatsApp・Instagram・Gmail・YouTubeが中国でもそのまま使えます。ただしTikTok・ChatGPT・Claudeは香港IPをブロックするため、シンガポール（または日本・米国）経由のeSIMを選びましょう。",
    "해외 로밍 eSIM을 쓰면 중국에서도 WhatsApp·인스타그램·Gmail·유튜브를 바로 쓸 수 있습니다. 단, TikTok·ChatGPT·Claude는 홍콩 IP를 차단하므로 반드시 싱가포르(또는 일본·미국) 라우팅 eSIM을 선택하세요."
  ),
  colRoaming: t4("Roaming eSIM (SG Route)", "国际漫游 eSIM（新加坡）", "ローミングeSIM（SG経由）", "로밍 eSIM (싱가포르)"),
  colWifi: t4("Hotel / Local Wi-Fi", "酒店 / 本地直连 Wi-Fi", "ホテル・現地Wi-Fi", "호텔·현지 직결 Wi-Fi"),
  statusWorks: t4("Works", "可用", "利用可", "정상 작동"),
  statusPartial: t4("Partial / Caveat", "受限/需注意", "条件付き", "제한/주의"),
  statusBlocked: t4("Unavailable", "不可用", "利用不可", "이용 불가"),
  hkBadge: t4("Hong Kong IP Blocked", "香港 IP 受限", "香港IPブロック対象", "홍콩 IP 차단"),
  bankBadge: t4("Risk-Block Warning", "异地风控提醒", "不正検知ロック注意", "해외 보안 차단 주의"),
  altLabel: t4("Best China Alternative:", "中国本地最佳替代：", "中国での代替アプリ：", "중국 현지 추천 대안:"),
  tipLabel: t4("Traveler Tip:", "出行建议：", "対策メモ：", "여행자 팁:"),
  onlyWarnings: t4("Show HK IP / Bank Warnings Only", "仅看香港 IP / 银行风控提醒", "香港IP・銀行注意のみ表示", "홍콩 IP·은행 주의 항목만 보기"),
  empty: t4("No matching apps found.", "没有找到匹配的应用。", "該当するアプリが見つかりません。", "일치하는 앱이 없습니다."),
  count: t4("apps checked", "款应用检测结果", "件のアプリ", "개 앱 확인"),
  localPackTitle: t4("5 Must-Install China Backup Apps (Work on Any Local Wi-Fi)", "5 款必装中国本地备用 App（直连本地 Wi-Fi 秒开）", "現地Wi-Fiでそのまま使える必須中国アプリ5選", "현지 Wi-Fi에서도 바로 되는 중국 필수 대체 앱 5가지"),
};

const LOCAL_BACKUPS: { name: string; role: L }[] = [
  {
    name: "AMap Global (高德国际版)",
    role: t4("Accurate English maps, metro exits & walking routes", "英文精准地图、地铁出入口与步行导航", "英語対応の正確な地図・地下鉄出口・徒歩ルート", "정확한 영문 지도·지하철 출구·도보 길찾기"),
  },
  {
    name: "Apple Maps (iPhone)",
    role: t4("Zero-offset China maps built right into iOS", "iOS 原生零偏移中国地图与公交导航", "iOS標準で位置ズレなしの中国地図", "iOS 기본 탑재·GPS 오차 없는 중국 지도"),
  },
  {
    name: "DiDi (inside Alipay)",
    role: t4("English ride-hailing with foreign card payment", "支付宝内全英文打车，直接外卡扣款", "Alipay内で英語配車＆海外カード決済", "알리페이 내 영문 택시 호출·해외카드 결제"),
  },
  {
    name: "DeepSeek",
    role: t4("Fast AI assistant on local Wi-Fi for menus & travel Q&A", "本地 Wi-Fi 直连 AI，翻译菜单与问答超快", "現地Wi-Fiで使えるAI（メニュー翻訳・相談）", "현지 Wi-Fi 직결 AI (메뉴 번역·여행 질문)"),
  },
  {
    name: "Ele.me (inside Alipay)",
    role: t4("Food & convenience delivery to hotel lobby with auto-translate", "支付宝内点外卖送到酒店大堂，自带翻译", "Alipay内でホテルへフード配達（自動翻訳付）", "알리페이 내 음식·편의점 배달 (자동 번역)"),
  },
];

function StatusPill({ status, lang }: { status: Status; lang: Lang }) {
  if (status === "works") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
        <CheckCircle2 className="h-3.5 w-3.5" />
        {tx(U.statusWorks, lang)}
      </span>
    );
  }
  if (status === "partial") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
        <AlertTriangle className="h-3.5 w-3.5" />
        {tx(U.statusPartial, lang)}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-800">
      <XCircle className="h-3.5 w-3.5" />
      {tx(U.statusBlocked, lang)}
    </span>
  );
}

export default function AppChecker({ lang }: { lang: Lang }) {
  const T = (l: L) => tx(l, lang);
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<"all" | AppCategory>("all");
  const [onlyWarnings, setOnlyWarnings] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return APPS.filter((a) => {
      if (cat !== "all" && a.category !== cat) return false;
      if (onlyWarnings && !a.hkIpWarning && !a.bankGovWarning) return false;
      if (!q) return true;
      return (
        a.name.toLowerCase().includes(q) ||
        T(a.roamingNote).toLowerCase().includes(q) ||
        T(a.wifiNote).toLowerCase().includes(q) ||
        (a.alternative && T(a.alternative).toLowerCase().includes(q))
      );
    });
  }, [query, cat, onlyWarnings, lang]);

  return (
    <div className="space-y-6">
      {/* Critical Singapore vs Hong Kong IP Banner */}
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 sm:p-5 text-amber-950">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div className="text-sm">
            <div className="font-bold">{T(U.hkBannerTitle)}</div>
            <p className="mt-1 leading-relaxed text-amber-900">{T(U.hkBannerBody)}</p>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={T(U.searchPh)}
            className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`rounded-full border px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition ${
                cat === c.id
                  ? "border-red-600 bg-red-600 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
              }`}
            >
              {T(c.label)}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={onlyWarnings}
              onChange={(e) => setOnlyWarnings(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-red-600 focus:ring-red-500"
            />
            {T(U.onlyWarnings)}
          </label>
          <span className="text-xs font-medium text-slate-500">
            {filtered.length} {T(U.count)}
          </span>
        </div>
      </div>

      {/* App Result Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border-2 border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
          {T(U.empty)}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((app) => (
            <div
              key={app.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs transition hover:border-slate-300"
            >
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900">{app.name}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {app.hkIpWarning && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                      <Globe className="h-3 w-3" />
                      {T(U.hkBadge)}
                    </span>
                  )}
                  {app.bankGovWarning && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-bold text-rose-800">
                      <ShieldAlert className="h-3 w-3" />
                      {T(U.bankBadge)}
                    </span>
                  )}
                </div>
              </div>

              {/* Side-by-side status comparison */}
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                    <Smartphone className="h-3.5 w-3.5 text-slate-400" />
                    {T(U.colRoaming)}
                  </div>
                  <div className="mt-1.5">
                    <StatusPill status={app.roamingStatus} lang={lang} />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{T(app.roamingNote)}</p>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                    <Wifi className="h-3.5 w-3.5 text-slate-400" />
                    {T(U.colWifi)}
                  </div>
                  <div className="mt-1.5">
                    <StatusPill status={app.wifiStatus} lang={lang} />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{T(app.wifiNote)}</p>
                </div>
              </div>

              {/* Alternative or Tip */}
              {app.alternative && (
                <div className="mt-3 flex items-start gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-950">
                  <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <div>
                    <span className="font-bold">{T(U.altLabel)} </span>
                    <span>{T(app.alternative)}</span>
                  </div>
                </div>
              )}

              {app.tip && (
                <div className="mt-3 flex items-start gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs text-blue-950">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
                  <div>
                    <span className="font-bold">{T(U.tipLabel)} </span>
                    <span>{T(app.tip)}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Local China Alternatives Summary */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
          <Compass className="h-5 w-5 text-red-600" />
          {T(U.localPackTitle)}
        </h2>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {LOCAL_BACKUPS.map((item) => (
            <div key={item.name} className="rounded-lg border border-slate-100 bg-slate-50 p-3">
              <div className="text-sm font-bold text-slate-900">{item.name}</div>
              <div className="mt-1 text-xs leading-relaxed text-slate-600">{T(item.role)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
