import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "essential-apps",
  category: "money",
  icon: "apps",
  title: t4(
    "Essential Apps for China: What to Install Before You Fly",
    "中国旅游必备 App 清单：起飞前必须装好的软件",
    "中国旅行の必須アプリ8選：出発前にインストールすべき神アプリ",
    "중국 여행 필수 앱 8가지: 출국 전 꼭 설치해야 할 어플 총정리"
  ),
  seoTitle: t4(
    "Best Apps for Traveling in China (2026): Alipay, WeChat, AMap, Trip.com & Android Warning",
    "2026 来中国旅游必备 App 全清单：支付宝、微信、高德英文版、Trip.com 与安卓避坑警告",
    "中国旅行おすすめ必須アプリ（2026年版）：Alipay・WeChat・高徳地図・Trip.comとAndroid注意点",
    "2026 중국 여행 필수 앱 총정리: 알리페이, 위챗, 고덕지도(AMap), 트립닷컴 & 안드로이드 주의사항"
  ),
  summary: t4(
    "The 8 essential apps for China (Alipay, WeChat, Apple Maps/AMap, Trip.com, DiDi, 12306, Translate/Pleco, Sherpa's), Android Play warning & offline packs.",
    "来中国必装的 8 款核心 App（支付宝、微信、Apple 地图/高德、Trip.com、滴滴、12306、翻译/Pleco、食派士）、安卓商店警告与离线包。",
    "中国旅行に欠かせない8大アプリ（Alipay・WeChat・Appleマップ/高徳地図・Trip.com・DiDi・12306・翻訳/Pleco・Sherpa's）と、Androidユーザー必読の注意点・オフラインパック準備を解説。",
    "중국 여행 핵심 앱 8종(알리페이, 위챗, 애플지도/고덕지도, 트립닷컴, 디디, 12306, 번역기/Pleco, 셔파스), 안드로이드 주의사항 및 오프라인 팩 준비법을 정리했습니다."
  ),
  updated: "2026-11-24",
  readMin: 6,
  keyPoints: [
    t4(
      "Alipay and WeChat are non-negotiable: they handle payments, metro QR codes, DiDi taxis, shared bikes, restaurant menus and the NIA 12367 arrival card.",
      "支付宝和微信是绝对刚需：集付款、地铁乘车码、滴滴打车、共享单车、餐厅扫码点单和移民局 12367 小程序于一身。",
      "AlipayとWeChatは絶対必須。決済・地下鉄QR・DiDi配車・シェアサイクル・飲食店モバイルオーダー・移民局12367ミニプログラムまでこれ2つで完結します。",
      "알리페이와 위챗은 선택이 아닌 필수입니다. 결제, 지하철 QR, 디디 호출, 공유자전거, 식당 QR 주문, 이민관리국 12367 입국카드까지 모두 처리합니다."
    ),
    t4(
      "Do NOT rely on Google Maps in China — it is blocked and has inaccurate GPS offsets. Use Apple Maps on iPhone or AMap Global (English) on Android/iOS.",
      "在中国绝不要依赖 Google Maps——不仅被屏蔽且 GPS 坐标偏移。iPhone 用自带 Apple 地图，安卓和 iOS 都强烈建议装高德地图英文版（AMap Global）。",
      "中国でGoogleマップは使えずGPS座標もズレるため当てになりません。iPhoneは標準のAppleマップ、Android・iOS共通で英語対応の高徳地図（AMap Global）を使いましょう。",
      "중국에서는 구글 지도가 제한되고 GPS 좌표도 어긋나므로 의존하면 안 됩니다. 아이폰은 기본 애플 지도를, 안드로이드·iOS 모두 영문판 고덕지도(AMap Global)를 사용하세요."
    ),
    t4(
      "Android users MUST install and update every app before boarding — Google Play Store is inaccessible inside China unless you are on a roaming eSIM.",
      "安卓用户必须在登机前装好并更新全部 App——进入中国后若未开漫游将连不上 Google Play 商店！",
      "Androidユーザーは搭乗前に必ず全アプリをインストール＆更新してください。中国国内では国際ローミングeSIMを使っていない限りGoogle Playストアにアクセスできません。",
      "안드로이드 사용자는 탑승 전 모든 앱을 설치하고 최신 버전으로 업데이트해야 합니다. 중국 현지에서는 해외 로밍 eSIM 없이는 구글 플레이 스토어에 접속할 수 없습니다."
    ),
    t4(
      "Use DiDi directly inside Alipay in English (no +86 phone number needed) and Sherpa's for English food delivery in Shanghai, Beijing, Suzhou and Hangzhou.",
      "直接在支付宝内用英文版滴滴打车（无需 +86 中国手机号）；在上海、北京、苏州、杭州可用全英文外卖 App 食派士（Sherpa's）。",
      "配車はAlipay内の英語対応DiDiを使えば中国の電話番号（+86）不要。上海・北京・蘇州・杭州のフードデリバリーは英語対応のSherpa'sが便利です。",
      "택시 호출은 알리페이 내 영문 디디(DiDi)를 쓰면 +86 중국 번호 없이 이용 가능하며, 상하이·베이징·쑤저우·항저우에서는 영문 배달 앱 셔파스(Sherpa's)를 쓸 수 있습니다."
    ),
    t4(
      "Download offline Chinese translation packs in Google Translate / Apple Translate and offline dictionary data in Pleco before leaving home.",
      "出发前务必在 Google Translate / Apple 翻译下载中文离线包，并在 Pleco 下载离线词典，以防地下餐厅或山区无信号。",
      "地下レストランや山間部の圏外に備え、出発前にGoogle翻訳／Apple翻訳の簡体字中国語オフラインパックとPlecoのオフライン辞書をダウンロードしておきましょう。",
      "지하 식당이나 산악 지역의 통신 두절에 대비해 출국 전 구글 번역/애플 번역의 중국어 간체 오프라인 팩과 Pleco 오프라인 사전을 꼭 받아 두세요."
    ),
  ],
  sections: [
    {
      id: "must-have-apps",
      heading: t4(
        "The 8 must-have apps for China",
        "来中国必装的 8 款核心 App",
        "中国旅行で必ず入れておきたい8大アプリ",
        "중국 여행 전 꼭 깔아야 할 핵심 앱 8가지"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "China runs on its own mobile ecosystem. Installing and verifying these 8 apps at home — while you can still receive bank SMS codes and access your app store freely — removes 90% of first-day stress.",
            "中国拥有独立且高度集成的移动应用生态。趁着还在出发国能顺畅收银行短信和访问应用商店，提前装好并认证以下 8 款 App，就能解决落地后 90% 的焦虑：",
            "中国には独自のモバイルエコシステムが根付いています。銀行のSMS認証コードが届き、アプリストアも自由に使える出発前のうちに、以下の8アプリをインストール＆本人認証しておけば、到着初日の不安の9割は解消します。",
            "중국은 독자적인 모바일 생태계가 매우 발달해 있습니다. 카드사 인증 문자를 원활히 받고 앱스토어 접속도 자유로운 출국 전에 아래 8개 앱을 설치하고 인증까지 마쳐 두면 도착 첫날의 스트레스 90%가 사라집니다."
          ),
        },
        {
          type: "table",
          head: [
            t4("App", "软件名称", "アプリ名", "앱 이름"),
            t4("Best for", "核心用途", "主な用途", "주요 용도"),
            t4("Foreigner tips", "外国游客实操要点", "外国人旅行者向け活用ポイント", "외국인 여행객 실전 팁"),
          ],
          rows: [
            [
              t4("Alipay (支付宝)", "支付宝（Alipay）", "Alipay（アリペイ／支付宝）", "알리페이 (Alipay / 支付宝)"),
              t4(
                "Payments, metro/bus QR, DiDi, bikes, translation",
                "日常扫码支付、地铁公交码、滴滴打车、共享单车、内置翻译",
                "QR決済・地下鉄/バスQR・DiDi配車・シェアサイクル・内蔵翻訳",
                "QR 결제, 지하철·버스 QR, 디디 호출, 공유자전거, 내장 번역"
              ),
              t4(
                "Bind your Visa/Mastercard and verify with your passport before flying. Unlocks HelloRide (blue) and Qingju (teal) shared bikes and hosts the NIA 12367 mini-program.",
                "起飞前绑好 Visa/Mastercard 并完成护照实名认证。可扫码解锁哈啰蓝车、青桔青绿车，并内置“移民局 12367”小程序。",
                "出発前にVisa/Mastercard登録とパスポート本人認証を済ませましょう。ハローバイク（青）・青桔（青緑）のシェアサイクル解錠や移民局12367ミニプログラムも利用できます。",
                "출국 전 Visa/Mastercard 연동과 여권 실명 인증을 완료하세요. 헬로바이크(파랑)·칭쥐(청록) 공유자전거 대여와 이민관리국 12367 미니프로그램도 바로 쓸 수 있습니다."
              ),
            ],
            [
              t4("WeChat (微信)", "微信（WeChat）", "WeChat（ウィーチャット／微信）", "위챗 (WeChat / 微信)"),
              t4(
                "Messaging, restaurant QR menus, payments, museum bookings",
                "聊天沟通、餐厅扫码点单、支付、景区预约",
                "連絡・飲食店のQR注文・決済・観光施設予約",
                "메신저, 식당 테이블 QR 주문, 결제, 관광지 예약"
              ),
              t4(
                "Essential as a backup payment method, for scanning table QR menus (with built-in translate), unlocking Meituan yellow bikes, and chatting with hotels or guides.",
                "必装第二支付备份，用于扫描餐桌点单码（支持内置翻译）、解锁美团黄车，以及和酒店/导游联系。",
                "予備の決済手段として必須。テーブルのQRメニュー読み取り（内蔵翻訳あり）、美団の黄色いシェアサイクル解錠、ホテルやガイドとの連絡にも欠かせません。",
                "예비 결제 수단으로 필수입니다. 식당 테이블 QR 메뉴 스캔(내장 번역 지원), 메이퇀 노란 공유자전거 대여, 호텔·가이드 연락에도 꼭 필요합니다."
              ),
            ],
            [
              t4(
                "Apple Maps / AMap Global (高德地图英文版)",
                "Apple 地图 / 高德地图英文版（AMap Global）",
                "Appleマップ／高徳地図（AMap Global）",
                "애플 지도 / 고덕지도 영문판 (AMap Global)"
              ),
              t4(
                "Accurate navigation, subway exits, walking routes",
                "精准 GPS 导航、地铁出入口与步行路线",
                "正確なGPSナビ・地下鉄出口案内・徒歩ルート",
                "정확한 GPS 길찾기, 지하철 출구 안내, 도보 경로"
              ),
              t4(
                "Google Maps is blocked and map-shifted in China. Apple Maps automatically switches to accurate Chinese map data inside China; AMap Global offers full English UI on both Android and iOS.",
                "Google Maps 在中国被屏蔽且定位偏移。iPhone 自带 Apple 地图入境后自动切换精准国内数据；安卓和 iOS 均可使用全英文界面的高德地图（AMap Global）。",
                "中国ではGoogleマップが制限され座標もズレます。iPhoneのAppleマップは入国後に自動で正確な中国地図へ切り替わります。Android・iOSともに全英語UIのAMap Globalも非常に優秀です。",
                "중국에서는 구글 지도가 제한되고 위치도 어긋납니다. 아이폰 애플 지도는 입국 후 자동으로 정확한 중국 지도 데이터로 전환되며, 안드로이드·iOS 모두 영문 UI를 지원하는 AMap Global을 추천합니다."
              ),
            ],
            [
              t4("Trip.com", "Trip.com（携程国际版）", "Trip.com（トリップドットコム）", "트립닷컴 (Trip.com)"),
              t4(
                "Trains, foreigner-friendly hotels, domestic flights, tours",
                "高铁票、涉外酒店、国内机票、含票景点团与接机",
                "高速鉄道・外国人宿泊可ホテル・国内線・現地ツアー・空港送迎",
                "고속열차, 외국인 투숙 가능 호텔, 국내선 항공, 투어·공항 픽업"
              ),
              t4(
                "Full English interface and customer support. Accepts foreign cards directly with NO 3% Alipay surcharge — ideal for hotels, bullet trains and airport pickups.",
                "全英文界面与客服，直接刷外国卡付款且无支付宝 3% 手续费——订酒店、高铁票和举牌接机最省心。",
                "日本語・英語UIと24時間サポートに対応。日本のクレジットカードで直接決済できAlipayの3%手数料もかからないため、ホテル・高速鉄道・空港送迎予約に最適です。",
                "한국어·영어 UI와 24시간 고객센터를 지원합니다. 해외 카드로 바로 결제할 수 있어 알리페이 3% 수수료가 붙지 않으며, 호텔·고속열차·공항 픽업 예약에 가장 편리합니다."
              ),
            ],
            [
              t4(
                "DiDi (inside Alipay)",
                "滴滴出行（支付宝内置小程序）",
                "DiDi（Alipay内蔵ミニプログラム）",
                "디디 (DiDi / 알리페이 내 미니프로그램)"
              ),
              t4(
                "English ride-hailing (Uber equivalent)",
                "全英文网约车（中国版 Uber）",
                "英語対応の配車サービス（中国版Uber）",
                "영문 차량 호출 서비스 (중국판 우버·카카오T)"
              ),
              t4(
                "No separate download or +86 Chinese phone number needed. Open “DiDi Travel” inside Alipay: English pickup pins, upfront pricing, auto-translated driver chat and auto-charge to your linked card.",
                "无需单独下 App 也无需 +86 中国手机号！直接在支付宝内打开“DiDi Travel”小程序：英文定位、透明估价、司机聊天自动翻译并直接扣外卡。",
                "別アプリも中国の電話番号（+86）も不要。Alipay内の「DiDi Travel」を開けば英語での乗車地点指定、事前料金表示、運転手との自動翻訳チャット、登録カードからの自動決済まで完結します。",
                "별도 앱 설치나 +86 중국 번호가 필요 없습니다. 알리페이 안에서 'DiDi Travel'을 열면 영문 위치 지정, 예상 요금 확인, 기사님 자동 번역 채팅, 등록 카드 자동 결제까지 한 번에 해결됩니다."
              ),
            ],
            [
              t4("Railway 12306", "铁路 12306", "鉄道12306（Railway 12306）", "철도 12306 (Railway 12306)"),
              t4(
                "Official high-speed train booking (zero fee)",
                "官方高铁购票（零手续费）",
                "中国鉄路公式・高速鉄道予約（手数料無料）",
                "중국 철도 공식 고속열차 예매 (수수료 무료)"
              ),
              t4(
                "Has an English version and charges zero booking fees (Trip.com charges a small fee). Required if you travel with a free child under 6 so you can bind the child's passport to your adult ticket.",
                "自带英文版且免代购费。若带未满 6 周岁免票儿童乘高铁，必须在 12306 订单里点击“添加免费乘车儿童申报”绑定孩子护照。",
                "英語版があり発券手数料が無料（Trip.comは少額の手数料あり）。6歳未満の無料乗車児童を同伴する場合は、12306で大人の切符にお子様のパスポートを紐付ける手続きが必須です。",
                "영문 버전을 제공하며 발권 수수료가 무료입니다(트립닷컴은 소액 수수료 발생). 만 6세 미만 무료 탑승 아동을 동반할 때는 12306에서 성인 승차권에 아이 여권을 연동해야 합니다."
              ),
            ],
            [
              t4(
                "Google Translate / Pleco",
                "Google Translate / Pleco 词典",
                "Google翻訳／Pleco辞書",
                "구글 번역 / Pleco 사전"
              ),
              t4(
                "Instant camera menu translation & offline Chinese dictionary",
                "拍照实时翻译菜单/路牌 & 离线中英词典",
                "カメラ翻訳（メニュー・看板）＆オフライン中国語辞書",
                "실시간 카메라 메뉴·표지판 번역 & 오프라인 중국어 사전"
              ),
              t4(
                "Point Google Translate's camera at printed menus, supermarket labels and train signs. Pleco works 100% offline for looking up individual dishes, ingredients or pharmacy terms.",
                "用 Google 翻译相机对准纸质菜单、超市包装和车站标识即可实时翻译；Pleco 完全离线可用，查菜名和药名极准。",
                "紙のメニューやスーパーの商品表示、駅の案内板にGoogle翻訳のカメラをかざすだけで瞬時に翻訳可能。Plecoは完全オフラインで料理名や薬品名の検索に重宝します。",
                "종이 메뉴판, 마트 식품 라벨, 기차역 표지판에 구글 번역 카메라를 비추면 바로 번역됩니다. Pleco는 100% 오프라인으로 요리명·식재료·약품명을 정확히 찾을 수 있습니다."
              ),
            ],
            [
              t4("Sherpa's (食派士)", "食派士（Sherpa's）", "Sherpa's（食派士）", "셔파스 (Sherpa's / 食派士)"),
              t4(
                "English food delivery without a +86 number",
                "免中国手机号的全英文外卖",
                "中国番号（+86）不要の英語フードデリバリー",
                "+86 번호 없이 쓰는 영문 음식 배달 앱"
              ),
              t4(
                "Operates in Shanghai, Beijing, Suzhou and Hangzhou with English menus, English customer support, foreign Visa/Mastercard or Alipay checkout, and couriers used to foreign guests.",
                "覆盖上海、北京、苏州、杭州，全英文菜单与客服，直接支持外卡或支付宝付款，骑手熟悉外籍客人配送流程。",
                "上海・北京・蘇州・杭州に対応。英語メニュー・英語サポート完備で、海外のVisa/MastercardやAlipayで支払え、配達員も外国人客の対応に慣れています。",
                "상하이·베이징·쑤저우·항저우에서 운영하며 영문 메뉴와 영문 고객센터를 지원합니다. 해외 Visa/Mastercard 또는 알리페이 결제가 가능하고 배달 기사도 외국인 응대에 익숙합니다."
              ),
            ],
          ],
        },
        { type: "ad" },
      ],
    },
    {
      id: "android-warning",
      heading: t4(
        "Critical warning for Android users",
        "安卓手机用户出发前必看警告",
        "Androidユーザー出発前の重要警告",
        "안드로이드 사용자 출국 전 필독 주의사항"
      ),
      blocks: [
        {
          type: "callout",
          tone: "danger",
          title: t4(
            "Install & update everything BEFORE flying — no Google Play in China",
            "起飞前装好并更新全部 App——中国境内连不上 Google Play",
            "搭乗前に全アプリをインストール＆更新（中国ではGoogle Play不可）",
            "탑승 전 모든 앱 설치 및 업데이트 필수 (중국 내 구글 플레이 접속 불가)"
          ),
          text: t4(
            "Unlike iPhones (whose Apple App Store still works inside China), Android phones rely on Google Play Services, which are blocked on Chinese Wi-Fi and local SIMs. If you land on an Android phone without AMap Global, Alipay or WeChat installed, you won't be able to download or update them unless you are using an international roaming eSIM.",
            "与 iPhone（苹果应用商店在中国境内仍可访问）不同，安卓手机依赖的 Google Play 服务在中国本地 Wi-Fi 和本地手机卡网络下均无法访问。如果落地前没装好高德地图英文版、支付宝和微信，入境后若未开国际漫游 eSIM 将无法下载或更新任何软件！",
            "中国国内でもApp Storeが使えるiPhoneとは異なり、Androidが依存するGoogle Playサービスは中国の現地Wi-Fiや現地SIM回線では利用できません。AMap Global・Alipay・WeChatを入れずに到着すると、国際ローミングeSIMを使っていない限りダウンロードも更新もできなくなります。",
            "중국 내에서도 앱스토어가 작동하는 아이폰과 달리, 안드로이드가 의존하는 구글 플레이 서비스는 중국 현지 Wi-Fi 및 현지 유심에서 접속이 차단됩니다. AMap Global, 알리페이, 위챗을 설치하지 않고 입국하면 해외 로밍 eSIM이 없는 한 앱 다운로드나 업데이트가 불가능합니다."
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "Android users do NOT have Apple Maps — installing AMap Global (高德地图英文版) before departure is mandatory.",
              "安卓手机没有自带 Apple 地图，出发前必须装好高德地图英文版（AMap Global）。",
              "AndroidにはAppleマップがないため、出発前に必ず高徳地図の英語版（AMap Global）をインストールしておきましょう。",
              "안드로이드에는 애플 지도가 없으므로 출국 전 고덕지도 영문판(AMap Global) 설치가 필수입니다."
            ),
            t4(
              "Open Alipay, WeChat, Trip.com and Railway 12306 once at home, complete SMS verification and passport linking, and make sure they are updated to the latest version.",
              "在家时就逐一打开支付宝、微信、Trip.com 和 12306 完成短信验证与护照绑定，并确保更新至最新版本。",
              "出発前にAlipay・WeChat・Trip.com・鉄道12306を一度すべて起動し、SMS認証とパスポート連携を完了させ、最新バージョンへ更新しておいてください。",
              "출국 전 알리페이, 위챗, 트립닷컴, 철도 12306을 한 번씩 열어 문자 인증과 여권 연동을 마치고 최신 버전으로 업데이트해 두세요."
            ),
          ],
        },
      ],
    },
    {
      id: "offline-packs",
      heading: t4(
        "Offline maps & translation packs to download before takeoff",
        "登机前必下的离线地图与翻译包",
        "搭乗前にダウンロードすべきオフライン地図＆翻訳パック",
        "탑승 전 미리 받아 둘 오프라인 지도 & 번역 팩"
      ),
      blocks: [
        {
          type: "steps",
          items: [
            t4(
              "Download the Simplified Chinese (简体中文) offline language pack inside Google Translate (and Apple Translate on iOS) so camera and text translation still work in basement restaurants or mountain tunnels.",
              "在 Google Translate（以及 iPhone 的 Apple 翻译）里提前下载“简体中文（Simplified Chinese）”离线语言包，确保在地下餐厅或山区隧道没信号时也能拍照翻译。",
              "Google翻訳（iPhoneはApple翻訳も）で「中国語（簡体字）」のオフライン言語パックをダウンロードしておけば、地下の食堂や山岳トンネル内でもカメラ・テキスト翻訳が使えます。",
              "구글 번역(아이폰은 애플 번역 포함)에서 '중국어(간체)' 오프라인 언어 팩을 받아 두면 지하 식당이나 산악 터널처럼 신호가 안 잡히는 곳에서도 카메라·텍스트 번역이 작동합니다."
            ),
            t4(
              "Install Pleco and download its free core offline Chinese-English dictionary pack.",
              "安装 Pleco 并下载其免费核心离线中英词典数据包。",
              "Plecoをインストールし、無料の基本オフライン中英辞書パックをダウンロードします。",
              "Pleco를 설치하고 무료 기본 오프라인 중영 사전 데이터를 다운로드합니다."
            ),
            t4(
              "Save offline screenshots of every hotel booking showing the Chinese hotel name and full street address, plus your Online Arrival Card QR receipt and onward flight confirmations.",
              "把每家酒店含中文名与详细地址的预订单、网上入境卡二维码回执以及离境机票确认单全部截图离线保存。",
              "すべてのホテル予約確認書（中国語ホテル名と住所入り）、オンライン入国カードのQR控え、出国航空券の予約画面をスクリーンショットでオフライン保存しておきましょう。",
              "모든 호텔 예약서(중국어 호텔명 및 전체 주소 포함), 온라인 입국카드 QR 캡처, 출국 항공권 확인서를 모두 오프라인 이미지로 저장해 두세요."
            ),
            t4(
              "Optional offline map backup: download city offline packages inside AMap Global (or Organic Maps / Maps.me) in case your data drops briefly on arrival.",
              "可选离线地图备份：在高德地图英文版（或 Organic Maps / Maps.me）中提前下载目的地城市离线地图包，以防刚落地时短暂断网。",
              "念のための地図バックアップとして、到着直後の一時的な通信切断に備え、AMap Global（またはOrganic Maps／Maps.me）で訪問都市のオフライン地図を保存しておくと安心です。",
              "선택 사항: 도착 직후 일시적인 데이터 끊김에 대비해 AMap Global(또는 Organic Maps / Maps.me)에서 방문 도시의 오프라인 지도를 미리 받아 두면 든든합니다."
            ),
          ],
        },
        { type: "tool", tool: "packing-checklist" },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "Does Google Maps work in China if I have a roaming eSIM or VPN?",
        "如果我有漫游 eSIM 或 VPN，Google Maps 在中国好用吗？",
        "国際ローミングeSIMがあれば、中国でもGoogleマップは使えますか？",
        "해외 로밍 eSIM을 쓰면 중국에서도 구글 지도가 잘 작동하나요?"
      ),
      a: t4(
        "Even when unblocked via an eSIM, Google Maps data in mainland China is heavily outdated and its satellite/street layers suffer from GPS coordinate offset (GCJ-02). Always use Apple Maps (iOS) or AMap Global (Android/iOS) for accurate walking directions and subway exits.",
        "哪怕通过 eSIM 翻墙打开了，Google Maps 在中国大陆的商户数据也严重过时，且街道与卫星图层存在明显的 GPS 坐标偏移（GCJ-02）。精准步行导航和地铁口查询请务必用 Apple 地图或高德地图英文版。",
        "国際ローミングeSIMで開けても、中国本土のGoogleマップは店舗情報が古く、道路と衛星写真にGPS座標のズレ（GCJ-02）があります。正確な徒歩ナビや地下鉄出口検索には必ずAppleマップまたはAMap Globalを使ってください。",
        "로밍 eSIM으로 접속하더라도 중국 본토의 구글 지도는 매장 정보가 오래되었고 도로·위성 지도에 GPS 좌표 오차(GCJ-02)가 발생합니다. 정확한 도보 길찾기와 지하철 출구 확인은 반드시 애플 지도나 AMap Global을 사용하세요."
      ),
    },
    {
      q: t4(
        "Do I need to download a separate DiDi app?",
        "打车需要单独下载滴滴 App 吗？",
        "配車のためにDiDiの専用アプリを別途入れる必要はありますか？",
        "택시를 부르려면 디디(DiDi) 앱을 따로 설치해야 하나요?"
      ),
      a: t4(
        "No. Using the built-in DiDi mini-program inside Alipay is actually easier for foreigners because it runs in English, requires no +86 phone number, and bills your linked foreign card automatically.",
        "不需要。对外国游客来说直接用支付宝内置的滴滴小程序反而更省心：全英文界面、无需 +86 中国手机号，且自动从已绑定的外卡扣款。",
        "いいえ。外国人旅行者にはAlipay内蔵のDiDiミニプログラムの方がむしろ簡単です。英語UIで使え、中国の+86番号も不要で、登録済みクレジットカードから自動引き落としされます。",
        "아니요. 외국인 여행객에게는 알리페이 내 디디 미니프로그램이 오히려 훨씬 간편합니다. 영문 UI로 이용할 수 있고 +86 중국 번호도 필요 없으며, 연동된 해외 카드로 자동 결제됩니다."
      ),
    },
    {
      q: t4(
        "Should I book China bullet trains on Railway 12306 or Trip.com?",
        "买中国高铁票该用 12306 还是 Trip.com？",
        "中国の高速鉄道は鉄道12306とTrip.comのどちらで予約すべきですか？",
        "중국 고속열차 표는 철도 12306과 트립닷컴 중 어디서 예매하는 게 좋나요?"
      ),
      a: t4(
        "Both work with foreign passports. Railway 12306 charges zero booking fee and is required to register free children under 6; Trip.com charges a small service fee (~$3–5) in exchange for a smoother English UI, easy foreign-card checkout and 24/7 English support.",
        "两者都支持外国护照。12306 官方零手续费，且带 6 岁以下免票儿童必须用它申报；Trip.com 会收少量服务费（约 3–5 美元），但英文界面更顺手、刷外卡方便且有 24 小时英文客服。",
        "どちらも外国パスポートに対応しています。12306は手数料無料で6歳未満の無料児童登録に必須。Trip.comは少額の手数料（約3〜5米ドル）がかかりますが、日本語・英語UIが使いやすく海外カード決済と24時間サポートが充実しています。",
        "둘 다 외국 여권으로 예매할 수 있습니다. 12306은 발권 수수료가 무료이며 만 6세 미만 무료 아동 등록 시 필수입니다. 트립닷컴은 소액 수수료(약 3~5달러)가 붙지만 한국어·영문 UI가 편리하고 해외 카드 결제와 24시간 고객 지원이 강점입니다."
      ),
    },
    {
      q: t4(
        "Can I use Uber, WhatsApp, Instagram or Gmail in China?",
        "在中国能用 Uber、WhatsApp、Instagram 或 Gmail 吗？",
        "中国でUber・WhatsApp・Instagram・Gmailは使えますか？",
        "중국에서 우버, 왓츠앱, 인스타그램, Gmail을 쓸 수 있나요?"
      ),
      a: t4(
        "Uber does not operate in China (use DiDi inside Alipay instead). WhatsApp, Instagram, Gmail and Google services are blocked on local Chinese Wi-Fi/SIMs, but work seamlessly when you use an international roaming eSIM (routed via Hong Kong or Singapore).",
        "Uber 已退出中国市场（请改用支付宝内的滴滴）。WhatsApp、Instagram、Gmail 和 Google 服务在本地 Wi-Fi 和国内电话卡下被屏蔽，但使用经香港或新加坡路由的国际漫游 eSIM 即可免装 VPN 正常使用。",
        "Uberは中国でサービスを展開していません（代わりにAlipay内のDiDiを利用してください）。WhatsApp・Instagram・Gmail・GoogleサービスやLINEなどは中国の現地Wi-Fi・現地SIMでは接続制限されますが、香港やシンガポール経由の国際ローミングeSIMを使えば特別な設定なしでそのまま利用できます。",
        "우버는 중국에서 운영하지 않습니다(알리페이 내 디디 이용). 왓츠앱, 인스타그램, Gmail, 구글 서비스 및 카카오톡 등은 중국 현지 Wi-Fi·현지 유심에서는 접속이 제한되지만, 홍콩이나 싱가포르 경유 해외 로밍 eSIM을 사용하면 별도 설정 없이 평소처럼 이용할 수 있습니다."
      ),
    },
  ],
  related: ["alipay-wechat-pay", "internet-esim", "metro-didi-maps", "food-delivery-luggage"],
};

export default guide;
