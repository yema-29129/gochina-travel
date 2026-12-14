import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "shared-bikes",
  category: "transport",
  icon: "map",
  title: t4(
    "How to Rent Shared Bikes in China (HelloRide, Meituan & Qingju)",
    "2026 中国共享单车扫码骑车教程：哈啰、美团、滴滴青桔 3 步免押金解锁",
    "中国シェアサイクル完全ガイド（2026）：アリペイで借り方・料金・駐輪罰金回避",
    "중국 공유자전거 완벽 가이드 (2026): 알리페이·위챗 대여법, 요금 및 반납 벌금 방지"
  ),
  seoTitle: t4(
    "How Foreigners Use Shared Bikes in China (2026): Alipay, Pricing & Parking Fines",
    "滴滴青桔/哈啰/美团共享单车怎么扫码骑车？（2026 免押金教程·计费·防扣调度费）",
    "中国シェアサイクルの乗り方（2026）：HelloRide・美団をアリペイで借りる手順と罰金対策",
    "중국 공유자전거 타는 법 (2026): 헬로바이크·메이퇀 알리페이 대여·요금·주차 구역"
  ),
  summary: t4(
    "Unlock blue HelloRide, yellow Meituan and green DiDi Qingju bikes in China for ¥1.5–2 per 30 min using Alipay or WeChat—plus white 'P' parking box rules, fine appeals and best rides.",
    "3 步搞定蓝色哈啰、黄色美团、青绿色滴滴青桔共享单车扫码骑车方法：支付宝/微信免押金解锁，1.5–2 元/30 分钟，附白色 P 区还车、误扣调度费申诉退钱与最美骑行路线。",
    "中国の青（HelloRide）・黄（美団）・緑（青桔）シェアサイクルをアリペイ・WeChatでデポジット無し・30分1.5〜2元で借りる方法と、15〜30元の駐輪罰金を防ぐルールを解説。",
    "파란 헬로바이크, 노란 메이퇀, 초록 칭쥐 공유자전거를 보증금 없이 알리페이·위챗으로 30분 1.5~2위안에 이용하는 법과 주차 구역 벌금 방지 팁을 정리했습니다."
  ),
  updated: "2026-12-15",
  readMin: 6,
  keyPoints: [
    t4(
      "Three colors on every street: Blue = HelloRide (哈啰), Yellow = Meituan (美团), Green = DiDi Qingju (滴滴青桔). No separate Chinese bike app is needed.",
      "街头三种颜色：蓝色是哈啰（HelloRide）、黄色是美团单车（Meituan）、青绿色是滴滴青桔（Qingju），无需单独下载中文单车 App。",
      "街の3色：青＝HelloRide（哈啰）、黄＝美団（Meituan）、緑＝DiDi青桔（Qingju）。専用アプリ不要でアリペイ・WeChatだけで乗れます。",
      "거리의 3가지 색상: 파랑=헬로바이크(哈啰), 노랑=메이퇀(美团), 초록=디디 칭쥐(青桔). 별도 앱 없이 알리페이·위챗으로 바로 이용 가능."
    ),
    t4(
      "Scan the handlebar QR code with Alipay (or WeChat for yellow Meituan bikes), authorize your foreign phone number, and ride for ¥1.5–2 per 30 minutes (~US$0.25).",
      "直接用支付宝扫车把二维码（美团黄车用微信扫），授权境外手机号即可免押金开锁，骑半小时仅 1.5–2 元人民币（约 0.25 美元）。",
      "ハンドルのQRをアリペイ（黄色の美団はWeChat）で読み取り、日本の電話番号を認証すればデポジット不要で30分1.5〜2元（約35円）から乗車可能。",
      "핸들 QR을 알리페이(노란 메이퇀은 위챗)로 스캔하고 해외 번호 인증만 하면 보증금 없이 30분 1.5~2위안에 탈 수 있습니다."
    ),
    t4(
      "Always park inside painted white 'P' bike boxes (and face the same direction in Bluetooth-fenced scenic zones), then tap Lock in the app to avoid ¥15–30 relocation fines.",
      "还车必须停进地面白色“P”非机动车停放框内（蓝牙电子围栏区须车头朝向一致），并在小程序点“还车”听到落锁声，否则可能扣 15–30 元调度费。",
      "返却は必ず道路の白い「P」枠内へ（Bluetoothエリアは車体向きも揃える）。アプリで「還車」を押し施錠音を確認しないと15〜30元の移動罰金が発生します。",
      "반납은 반드시 흰색 'P' 주차 구역 안에 세우고(블루투스 구역은 방향 일치) 앱에서 반납 버튼을 눌러 잠금 소리를 확인해야 15~30위안 벌금을 피합니다."
    ),
    t4(
      "Shared e-bikes require a helmet and are not available in central Beijing or central Shanghai.",
      "共享电单车必须佩戴头盔，且北京和上海主城区没有共享电单车。",
      "電動シェアバイクはヘルメット着用が必須で、北京・上海の中心部には設置されていません。",
      "공유 전기자전거는 헬멧 착용이 필수이며 베이징·상하이 도심에는 운영되지 않습니다."
    ),
  ],
  sections: [
    {
      id: "three-bike-brands",
      heading: t4(
        "The three shared bike colors & how to unlock them",
        "街头三种共享单车与一键解锁步骤",
        "街で見かける3色のシェアサイクルと解錠手順",
        "거리의 3가지 공유자전거 색상 & 원터치 대여 방법"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Chinese cities have wide, flat, separated bike lanes—cycling is one of the best ways to experience local life for pennies. You do not need to download any standalone Chinese bike app.",
            "中国城市的非机动车道宽敞平坦且与机动车道隔离，骑车是花极少钱体验本地生活的绝佳方式，而且根本不用单独下载中文单车 App。",
            "中国の主要都市は平坦で広い自転車専用レーンが整備されており、わずかな料金で現地の空気を楽しめる最高の移動手段です。中国専用の自転車アプリを別途入れる必要はありません。",
            "중국 대도시는 넓고 평탄한 자전거 전용 도로가 차도와 분리되어 있어 아주 저렴하게 현지 일상을 즐기기 좋습니다. 별도의 중국 자전거 앱을 설치할 필요도 없습니다."
          ),
        },
        {
          type: "table",
          head: [
            t4("Bike Color & Brand", "车身颜色与品牌", "車体の色・ブランド", "색상 및 브랜드"),
            t4("App to Scan QR Code", "推荐扫码工具", "おすすめスキャンアプリ", "추천 스캔 앱"),
            t4("Typical Cost", "常规计费", "料金の目安", "기본 요금"),
          ],
          rows: [
            [
              t4("Blue — HelloRide (哈啰单车)", "蓝色 —— 哈啰单车（HelloRide）", "青 — HelloRide（哈啰単車）", "파랑 — 헬로바이크 (哈啰单车)"),
              t4("Alipay (best for foreigners)", "支付宝（最推荐外国人用）", "アリペイ（外国人に最もおすすめ）", "알리페이 (외국인에게 가장 추천)"),
              t4("¥1.5–2 per 30 min (~US$0.25)", "1.5–2 元 / 30 分钟（约 0.25 美元）", "1.5〜2元／30分（約35〜45円）", "1.5~2위안 / 30분 (약 300~400원)"),
            ],
            [
              t4("Yellow — Meituan Bike (美团单车)", "黄色 —— 美团单车（Meituan）", "黄 — 美団単車（Meituan）", "노랑 — 메이퇀 바이크 (美团单车)"),
              t4("WeChat (scan directly)", "微信（直接扫一扫）", "WeChat（そのままスキャン）", "위챗 (바로 스캔)"),
              t4("¥1.5–2 per 30 min", "1.5–2 元 / 30 分钟", "1.5〜2元／30分", "1.5~2위안 / 30분"),
            ],
            [
              t4("Green — DiDi Qingju (滴滴青桔)", "青绿色 —— 滴滴青桔（Qingju）", "緑 — DiDi青桔（滴滴青桔）", "초록 — 디디 칭쥐 (滴滴青桔)"),
              t4("Alipay or WeChat", "支付宝或微信", "アリペイまたはWeChat", "알리페이 또는 위챗"),
              t4("¥1.5–2 per 30 min", "1.5–2 元 / 30 分钟", "1.5〜2元／30分", "1.5~2위안 / 30분"),
            ],
          ],
        },
        {
          type: "steps",
          items: [
            t4(
              "Open Alipay (for Blue HelloRide / Green Qingju) or WeChat (for Yellow Meituan) and tap Scan.",
              "打开支付宝（扫蓝色哈啰或青绿色青桔）或微信（扫黄色美团），点击“扫一扫”。",
              "アリペイ（青のHelloRide・緑の青桔）またはWeChat（黄の美団）を開き、「スキャン（扫一扫）」をタップします。",
              "알리페이(파란 헬로바이크·초록 칭쥐) 또는 위챗(노란 메이퇀)을 열고 '스캔(扫一扫)'을 누릅니다."
            ),
            t4(
              "Point your camera at the QR code in the center of the handlebars (or on the rear lock).",
              "对准车把正中央（或后轮车锁上）的二维码。",
              "ハンドル中央（または後輪ロック部分）にあるQRコードにカメラを向けます。",
              "핸들 중앙(또는 뒷바퀴 잠금장치)에 있는 QR코드를 카메라로 비춥니다."
            ),
            t4(
              "Authorize your phone number when prompted (foreign numbers are supported) and confirm unlock—the rear lock pops open with a click.",
              "按提示授权手机号（支持境外手机号）并确认开锁，“咔哒”一声车锁自动弹开。",
              "電話番号認証の画面が出たら許可し（日本の番号も対応）、解錠をタップすると「ガチャッ」と音がして後輪のロックが外れます。",
              "전화번호 인증 안내가 나오면 동의하고(해외 번호 지원) 잠금 해제를 누르면 '딸깍' 소리와 함께 뒷바퀴 잠금이 풀립니다."
            ),
            t4(
              "Adjust the seat height lever, check the brakes, and ride in the dedicated bike lane on the right.",
              "调好车座高度、捏一下刹车，靠右侧非机动车道骑行。",
              "サドルの高さとブレーキの効きを確認したら、道路右側の自転車専用レーンを走行しましょう。",
              "안장 높이와 브레이크 상태를 확인한 뒤, 도로 오른쪽 자전거 전용 도로로 주행하세요."
            ),
          ],
        },
        { type: "ad" },
      ],
    },
    {
      id: "didi-qingju-steps",
      heading: t4(
        "How to scan & ride DiDi Qingju (滴滴青桔) step by step",
        "滴滴青桔（DiDi Qingju）扫码骑车方法：4 步免押金开锁与还车",
        "DiDi青桔（滴滴青桔）の借り方・返し方：デポジット不要4ステップ",
        "디디 칭쥐(滴滴青桔) QR 대여·반납 4단계 가이드 (보증금 없음)"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Green DiDi Qingju (滴滴青桔) bikes are everywhere outside metro exits and tourist areas in China. You do NOT need to download the standalone Qingju app — unlock directly inside Alipay or WeChat.",
            "青绿色的滴滴青桔（DiDi Qingju）单车遍布全国地铁口和商圈。无需单独下载青桔 App，直接在支付宝或微信内就能免押金扫码骑走。",
            "緑色のDiDi青桔（滴滴青桔）は中国の地下鉄出口や観光エリアのいたる所に並んでいます。専用アプリは不要で、アリペイやWeChatからデポジット無しですぐ借りられます。",
            "초록색 디디 칭쥐(滴滴青桔) 자전거는 중국 전역 지하철 출구와 번화가 어디서나 볼 수 있습니다. 별도 앱 설치 없이 알리페이나 위챗에서 보증금 없이 바로 대여할 수 있습니다."
          ),
        },
        {
          type: "steps",
          items: [
            t4(
              "Open Alipay or WeChat → open the “DiDi / 滴滴出行” mini-program and tap “Bike / 骑行” (or simply tap Scan / 扫一扫 on the home screen).",
              "打开支付宝或微信 → 进入“滴滴出行”小程序并点击顶部/底部“骑行”（也可直接用首页“扫一扫”扫车把二维码自动跳转）。",
              "アリペイまたはWeChatで「DiDi（滴滴出行）」ミニプログラムを開き、「騎行（Bike）」をタップ（ホーム画面の「スキャン」から直接読み取ってもOK）。",
              "알리페이 또는 위챗에서 '디디(滴滴出行)' 미니프로그램을 열고 '자전거(骑行)'를 누릅니다(홈 화면 '스캔'으로 바로 찍어도 자동 연결됩니다)."
            ),
            t4(
              "Scan the QR code in the center of the green handlebar (or on the rear wheel lock). First-time users authorize their phone number (foreign numbers work) and unlock with zero deposit (免押金).",
              "对准青桔车把正中央（或后轮车锁上）的二维码扫码；首次使用按提示授权手机号（支持境外手机号）即可免押金开锁。",
              "緑のハンドル中央（または後輪ロック）のQRコードをスキャン。初回は電話番号認証（海外番号可）を済ませるだけでデポジット不要（免押金）で解錠できます。",
              "초록색 핸들 중앙(또는 뒷바퀴 잠금장치) QR코드를 스캔합니다. 첫 이용 시 전화번호 인증(해외 번호 가능)만 거치면 보증금 없이(免押金) 잠금이 풀립니다."
            ),
            t4(
              "Ride in the right-hand bike lane (¥1.5 per 15–30 minutes depending on the city; billed automatically to your linked card).",
              "车锁“咔哒”弹开后即可沿右侧非机动车道骑行（按城市计费约 ¥1.5 / 15–30 分钟，还车自动扣款）。",
              "解錠音が鳴ったら右側の自転車レーンを走行します（料金は都市により15〜30分あたり約1.5元、返却時に登録カードから自動決済）。",
              "잠금이 풀리면 오른쪽 자전거 전용 도로를 이용하세요(도시별 15~30분당 약 1.5위안, 반납 시 연결된 카드로 자동 결제)."
            ),
            t4(
              "To end your ride, park strictly inside a painted white 'P' bike box (白色 P 区), open the DiDi Qingju page, and tap “Lock / 确认还车” until you hear the lock chime — parking outside a P-box triggers a ¥15–¥30 relocation fee.",
              "还车时务必将单车停进路边白色“P”非机动车停放框内，在青桔小程序页面点击“确认还车”并听到落锁提示音——停在白框外将被扣 ¥15–¥30 车辆调度费。",
              "返却時は必ず道路の白い「P」駐輪枠内に停め、青桔の画面で「確認還車（Lock）」をタップして施錠音を確認しましょう。枠外駐輪は15〜30元の移動罰金が請求されます。",
              "반납 시 반드시 길가 흰색 'P' 주차 구역 안에 세우고 칭쥐 화면에서 '반납 확인(确认还车)'을 눌러 잠금 알림음을 확인하세요. 구역 외 주차 시 15~30위안의 이동 벌금이 부과됩니다."
            ),
          ],
        },
      ],
    },
    {
      id: "parking-rules-fines",
      heading: t4(
        "Parking rules: how to avoid ¥15–30 relocation fines",
        "还车红线：如何避免被扣 15–30 元调度费",
        "駐輪ルール：15〜30元の移動罰金を避けるコツ",
        "반납 규칙: 15~30위안 주차 벌금 피하는 법"
      ),
      blocks: [
        {
          type: "callout",
          tone: "warn",
          title: t4(
            "Never drop your bike on the sidewalk or tactile paving",
            "严禁随手停在盲道或马路牙子上",
            "歩道や点字ブロック上への乗り捨ては厳禁",
            "인도나 점자블록 위에 아무렇게나 주차 금지"
          ),
          text: t4(
            "China enforces strict geofenced parking. If you try to end your ride outside a legal zone, the app will either refuse to lock or charge a ¥15–30 vehicle relocation fine.",
            "中国城市严格执行电子围栏还车。如果在禁停区强行还车，小程序要么锁不上继续计费，要么直接扣 15–30 元车辆调度费。",
            "中国ではジオフェンス（電子柵）による厳格な駐輪管理が行われています。指定外エリアで返却しようとすると施錠できず課金が続いたり、15〜30元の移動罰金が自動で引き落とされたりします。",
            "중국 도시는 전자 펜스(지오펜스)로 주차 구역을 엄격히 관리합니다. 금지 구역에서 반납하려 하면 잠금이 안 되어 요금이 계속 올라가거나 15~30위안의 차량 회수 벌금이 부과됩니다."
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "Look for white painted 'P' non-motorized vehicle parking boxes (非机动车停放区) along the sidewalk—usually every 50–100 meters and outside every metro exit.",
              "把车推进路边地面画着白色方框的“P”非机动车停放区（通常每 50–100 米及地铁口外都有）。",
              "歩道沿いに白線で描かれた「P」マークの駐輪枠（非机动车停放区）に停めましょう。50〜100mごとや地下鉄出口付近に必ずあります。",
              "길가 바닥에 흰색 선으로 그려진 'P' 자전거 주차 구역(非机动车停放区) 안에 세우세요. 보통 50~100m 간격 및 모든 지하철 출구 앞에 있습니다."
            ),
            t4(
              "In popular tourist areas and city centers, high-precision Bluetooth beacon electronic fences (蓝牙道钉) require your bike to be inside the white box and facing the same direction as the other bikes.",
              "在热门景区和核心商圈实行高精度蓝牙道钉电子围栏，必须把车停进白框内且车头朝向与旁边车辆保持一致。",
              "人気観光地や都心部では高精度Bluetoothビーコン（蓝牙道钉）が設置されており、白枠内に入れるだけでなく、隣の自転車と同じ向きに揃えないと返却できません。",
              "인기 관광지와 도심 번화가에는 고정밀 블루투스 전자 펜스(蓝牙道钉)가 적용되어 있어, 흰 선 안쪽에 세우고 옆 자전거들과 핸들 방향까지 맞춰야 반납이 완료됩니다."
            ),
            t4(
              "Tap 'Lock / 还车' inside the mini-program (or close the manual latch if equipped) and wait until you hear the lock chime and see the trip summary screen before walking away.",
              "在手机小程序里点击“Lock / 还车”（若有手动锁扣则拉下），务必听到落锁提示音并看到订单结算页再离开。",
              "アプリ画面で「還車（Lock）」をタップし（手動レバー式の場合はレバーを下げる）、施錠音と精算完了画面を確認してから離れましょう。",
              "미니프로그램에서 '반납(还车)'을 누르고(수동 레버가 있으면 내림), 잠금 알림음과 결제 완료 화면을 꼭 확인한 뒤 자리를 떠나세요."
            ),
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: t4(
            "2026 Pro Tip: Charged a ¥15–30 fine by mistake? Appeal in 30 seconds",
            "2026 实测省钱与申诉技巧：误扣调度费可 30 秒退回",
            "2026年最新テク：誤って罰金を引かれたら30秒で返金申請可能",
            "2026년 실전 꿀팁: 억울하게 벌금이 결제됐다면 30초 만에 환불 신청"
          ),
          text: t4(
            "GPS drift near tall buildings sometimes flags a legally parked bike. Take a quick photo of your bike inside the white 'P' box, tap Customer Service (客服) → 'Parking Fee Appeal / 调度费申诉' in the HelloRide/Meituan mini-program, and upload the photo—first-time appeals are usually refunded automatically within minutes. Riding 4+ times in a week? Buy a 7-day ride pass (¥8–12) right inside the mini-program to save 50%.",
            "高楼密集区偶尔会出现 GPS 漂移导致正常停在白框内仍被扣调度费。顺手拍一张单车停在白色“P”框内的照片，在哈啰/美团小程序里点“客服 → 调度费申诉”上传照片，首次申诉通常几分钟内自动全额退还。如果一周内计划骑 4 次以上，可以直接在小程序买 7 天次卡/周卡（约 8–12 元），比单次扣费省一半。",
            "高層ビル街ではGPSのズレにより、白枠内に正しく停めても誤課金されることがあります。白枠内に停めた自転車の写真を撮り、ミニプログラム内の「客服（サポート）→ 调度费申诉（罰金異議申立）」から送信すれば、初回は数分で自動返金されるケースがほとんどです。1週間に4回以上乗るなら、ミニプログラム内の7日間パス（8〜12元）を買うと半額近くお得です。",
            "고층 빌딩 밀집 구역에서는 GPS 오차로 정상 주차했는데도 벌금이 청구될 수 있습니다. 흰색 'P' 구역 안에 주차된 사진을 찍어 헬로바이크·메이퇀 미니프로그램의 '고객센터(客服) → 벌금 이의제기(调度费申诉)'에 올리면 첫 신청은 보통 몇 분 안에 자동 환불됩니다. 일주일에 4번 이상 탈 계획이라면 앱 내 7일 이용권(8~12위안)을 구매해 50% 절약하세요."
          ),
        },
      ],
    },
    {
      id: "ebikes-and-best-rides",
      heading: t4(
        "Shared e-bikes & the best places to cycle in China",
        "共享电单车规则与全中国最美骑行路线",
        "電動シェアバイクのルール＆中国おすすめサイクリングコース",
        "공유 전기자전거 규칙 & 중국 최고의 자전거 여행 코스"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "In smaller cities and scenic towns you will also see pedal-assisted shared e-bikes (共享电单车) with a helmet stored in the basket. By law you must wear the helmet when riding an e-bike. Note that central Beijing and central Shanghai do NOT allow shared e-bikes—only regular pedal bicycles.",
            "在中小城市和景区城镇还能见到带脚踏板的共享电单车，车筐里配有头盔，骑行必须按规定戴好头盔。注意北京和上海主城区没有共享电单车，只有普通脚踏共享单车。",
            "地方都市や観光タウンでは、前カゴにヘルメットが入った電動アシスト付きシェアバイク（共享电单车）も見かけます。乗車時は法律上ヘルメット着用が必須です。なお、北京・上海の中心部では電動タイプは禁止されており、通常の自転車のみとなります。",
            "중소 도시나 관광지에서는 바구니에 헬멧이 들어있는 공유 전기자전거(共享电单车)도 이용할 수 있습니다. 탑승 시 헬멧 착용은 법적 의무입니다. 단, 베이징과 상하이 도심에는 공유 전기자전거가 없으며 일반 페달 자전거만 운영됩니다."
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "Beijing Hutongs (北京胡同): glide effortlessly through Shichahai, Gulou and historic alleyways where taxis cannot enter.",
              "北京胡同：轻松穿梭什刹海、鼓楼与出租车开不进的老胡同。",
              "北京の胡同（フートン）：什刹海や鼓楼周辺など、タクシーが入れない風情ある路地裏をスイスイ巡れます。",
              "베이징 후퉁(胡同): 스차하이, 구러우 등 택시가 들어갈 수 없는 고풍스러운 골목길을 여유롭게 누빌 수 있습니다."
            ),
            t4(
              "Shanghai Former French Concession / Wukang Road (上海梧桐区/武康路): tree-lined avenues packed with cafés, boutiques and historic villas.",
              "上海梧桐区（武康路周边）：绿树成荫的林荫大道，沿途遍布咖啡馆、买手店和老洋房。",
              "上海・旧フランス租界（武康路エリア）：プラタナス並木の下におしゃれなカフェやセレクトショップ、歴史的洋館が立ち並ぶ絶好の散策ルート。",
              "상하이 옛 프랑스 조계지 / 우캉루(武康路): 플라타너스 가로수길을 따라 감성 카페, 편집숍, 근대 서양식 저택이 이어지는 최고의 라이딩 코스."
            ),
            t4(
              "Hangzhou West Lake (杭州西湖): flat lakeside paths around Su Causeway and Bai Causeway (note: some inner causeways restrict bikes on busy weekends).",
              "杭州西湖：沿湖平缓骑行道风景绝美（注意节假日或繁忙时段部分堤岸可能限行）。",
              "杭州・西湖：蘇堤や白堤沿いの平坦な湖畔ルートは爽快そのもの（週末・祝日は一部区間で自転車通行規制あり）。",
              "항저우 서호(西湖): 소제·백제를 따라 펼쳐지는 평탄한 호숫가 자전거 길(단, 주말·성수기에는 일부 구간 통행 제한)."
            ),
            t4(
              "Guilin Yangshuo Ten-Mile Gallery (桂林阳朔十里画廊): cruise past karst limestone peaks and rice paddies.",
              "桂林阳朔十里画廊：一路骑行穿越喀斯特峰林与田园风光。",
              "桂林・陽朔の十里画廊：カルスト地形の奇峰と田園風景の中を駆け抜ける絶景サイクリング。",
              "구이린 양숴 십리화랑(十里画廊): 카르스트 기암봉우리와 푸른 논밭 사이를 달리는 절경 라이딩."
            ),
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "How do I scan and ride a green DiDi Qingju (滴滴青桔) bike?",
        "滴滴青桔（DiDi Qingju）扫码骑车方法是什么？需要押金吗？",
        "緑色のDiDi青桔（滴滴青桔）シェアサイクルの乗り方は？デポジットは必要？",
        "초록색 디디 칭쥐(滴滴青桔) 공유자전거 QR 스캔 대여 방법과 보증금은?"
      ),
      a: t4(
        "Open the DiDi mini-program inside Alipay or WeChat, tap Bike (骑行), and scan the QR code on the handlebar — no deposit is required. When finished, park inside a painted white 'P' box and tap Lock (还车) in the app to avoid a ¥15–¥30 relocation fee.",
        "打开支付宝或微信里的“滴滴出行”小程序 → 点击“骑行” → 扫描青桔单车车把二维码即可免押金开锁（也可直接首页扫一扫）。骑完后必须停进地面白色“P”停放框并在小程序点击“还车”听到落锁声，避免被扣 ¥15–¥30 调度费。",
        "アリペイまたはWeChatの「DiDi（滴滴出行）」ミニプログラムを開き、「騎行（Bike）」からハンドルのQRコードをスキャンすればデポジット不要で解錠できます。返却時は必ず白い「P」枠内に駐輪し、アプリで施錠して15〜30元の罰金を防ぎましょう。",
        "알리페이·위챗 내 '디디(滴滴出行)' 미니프로그램에서 '자전거(骑行)'를 누르고 핸들 QR을 스캔하면 보증금 없이 바로 잠금이 풀립니다. 반납 시 흰색 'P' 구역 안에 주차하고 앱에서 반납을 눌러 15~30위안 벌금을 피하세요."
      ),
    },
    {
      q: t4(
        "Do I need a deposit to rent shared bikes in China?",
        "在中国骑共享单车需要交押金吗？",
        "中国のシェアサイクルはデポジット（保証金）が必要ですか？",
        "중국 공유자전거를 탈 때 보증금이 필요한가요?"
      ),
      a: t4(
        "No. HelloRide, Meituan and Qingju are deposit-free when unlocked via Alipay or WeChat.",
        "不需要。通过支付宝或微信扫码解锁哈啰、美团和青桔均为免押金骑行。",
        "不要です。アリペイやWeChat経由でHelloRide・美団・青桔を利用する場合、デポジット無しで乗れます。",
        "아니요. 알리페이나 위챗으로 헬로바이크·메이퇀·칭쥐를 대여하면 보증금 없이 바로 이용할 수 있습니다."
      ),
    },
    {
      q: t4(
        "Why won't the app let me lock my bike at the end of a ride?",
        "骑完车为什么小程序里点不了还车？",
        "乗り終わったのにアプリで返却（施錠）ボタンが押せないのはなぜ？",
        "다 탔는데 앱에서 반납(잠금) 버튼이 안 눌리는 이유는 무엇인가요?"
      ),
      a: t4(
        "You are likely outside a designated white 'P' parking box, or your bike is not aligned inside a Bluetooth electronic fence. Push the bike into the nearest white 'P' zone, line up the handlebars with the other bikes, and tap Lock again.",
        "通常是因为不在白色“P”停放区内，或在蓝牙电子围栏区车头未对齐。把车推进最近的白框内、与旁边单车同向摆正后再点还车即可。",
        "白い「P」駐輪枠の外にいるか、Bluetoothエリア内で車体の向きが合っていない可能性が高いです。最寄りの白枠内に入れ、他の自転車と同じ向きに揃えてから再度タップしてみてください。",
        "지정된 흰색 'P' 주차 구역 밖에 있거나, 블루투스 전자 펜스 구역에서 자전거 방향이 어긋났기 때문입니다. 가장 가까운 흰 선 안으로 밀어 넣고 옆 자전거들과 같은 방향으로 세운 뒤 다시 반납을 눌러보세요."
      ),
    },
    {
      q: t4(
        "Can I ride a shared bike with a child?",
        "能骑共享单车载小孩吗？",
        "シェアサイクルに子どもを乗せて二人乗りできますか？",
        "공유자전거에 아이를 태우고 같이 탈 수 있나요?"
      ),
      a: t4(
        "No. Shared bikes have no child seats and carrying passengers on the basket or frame is unsafe and prohibited.",
        "不行。共享单车没有儿童座椅，用前车筐或车架载人既危险又违规。",
        "できません。チャイルドシートは付いておらず、前カゴやフレームに人を乗せる行為は危険かつ違反となります。",
        "안 됩니다. 공유자전거에는 유아용 안장이 없으며, 앞 바구니나 프레임에 사람을 태우는 것은 매우 위험하고 금지되어 있습니다."
      ),
    },
    {
      q: t4(
        "Are shared bikes safe in Chinese traffic?",
        "在中国街头骑共享单车安全吗？",
        "中国の道路でシェアサイクルに乗るのは安全ですか？",
        "중국 도로에서 공유자전거를 타는 것은 안전한가요?"
      ),
      a: t4(
        "Main roads in major cities have dedicated bike lanes, which makes riding pleasant—just watch closely for silent electric delivery scooters sharing the bike lane and always check before turning.",
        "大城市主干道都有独立非机动车道，整体骑行体验很好；只需留意同车道里几乎静音的外卖电动车，转弯前务必回头观察。",
        "大都市の幹線道路には独立した自転車専用レーンがあり快適ですが、同じレーンをほぼ無音で走るデリバリー用電動バイクに要注意。曲がる前や追い越し前は必ず後方確認をしましょう。",
        "대도시 큰 도로에는 독립된 자전거 전용 도로가 있어 쾌적하지만, 같은 차선을 소리 없이 빠르게 달리는 배달 전기 오토바이를 각별히 조심해야 합니다. 회전하기 전에는 반드시 뒤를 확인하세요."
      ),
    },
  ],
  related: ["metro-didi-maps", "alipay-wechat-pay", "driving-in-china", "essential-apps"],
};

export default guide;
