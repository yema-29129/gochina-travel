import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "hong-kong-to-mainland",
  category: "transport",
  icon: "train",
  title: t4(
    "Hong Kong to Mainland China Border Crossing & 240h Transit Guide (2026)",
    "香港到中国内地通关与 240 小时过境免签完全指南（2026 最新）",
    "香港から中国本土への国境越え＆240時間トランジット完全ガイド（2026）",
    "홍콩에서 중국 본토 국경 통과 & 240시간 경유 무비자 완벽 가이드 (2026)"
  ),
  seoTitle: t4(
    "Hong Kong to China Border Crossing (2026): West Kowloon HSR 240h Transit, Luohu & SkyPier Ferry",
    "2026 香港去深圳/广州过关指南：西九龙高铁 240h 入境新政、罗湖/福田口岸与机场海天快船",
    "香港→中国本土の国境越え（2026）：西九龍高速鉄道240時間入国・羅湖/福田・空港フェリー徹底比較",
    "홍콩→중국 본토 이동 가이드 (2026): 서구룡 고속철 240시간 입국·뤄후/푸톈·공항 스카이피어 페리"
  ),
  summary: t4(
    "How to cross from Hong Kong to Mainland China in 2026: West Kowloon HSR Juxtaposed Control (now a 240h transit entry port!), Luohu/Futian/Shenzhen Bay land ports, HKG SkyPier ferry to Shekou, customs, and eSIM/Alipay handover.",
    "2026 香港进出中国内地全口岸实操：西九龙高铁“一地两检”（2025年11月5日起已支持 240 小时过境入境！）、罗湖/福田/皇岗/深圳湾/拱北陆路口岸规则、香港机场海天快船直达蛇口，以及 eSIM/八达通切支付宝。",
    "香港から中国本土への全ルートを徹底解説。西九龍高速鉄道の一地両検（2025年11月より240時間トランジット入国対応）、羅湖・福田・深圳湾の陸路、香港空港スカイピア直通フェリー、eSIM・決済切替まで。",
    "2026년 홍콩→중국 본토 이동 총정리: 서구룡 고속철 일지양검(2025년 11월부터 240시간 경유 입국 허용!), 뤄후·푸톈·선전완 육로, 홍콩공항 스카이피어 페리(입국심사 생략), 세관 및 eSIM·알리페이 전환 팁."
  ),
  updated: "2026-12-01",
  readMin: 8,
  keyPoints: [
    t4(
      "Major update: Hong Kong West Kowloon High-Speed Rail Station became an eligible 240-hour visa-free transit ENTRY port on Nov 5, 2025—just remember your onward ticket out of Mainland China must go to a third country/region (NOT back to Hong Kong).",
      "重磅新政：香港西九龙高铁站自 2025 年 11 月 5 日起已正式成为 240 小时过境免签“入境口岸”！但须满足 A→内地→C 规则（离境前往第三国/地区，不能再返回香港）。",
      "重要アップデート：香港西九龍高速鉄道駅は2025年11月5日より240時間ビザなしトランジットの「入国港」に追加されました（ただし中国出国先は香港以外の第三国・地域が必須）。",
      "핵심 업데이트: 홍콩 서구룡 고속철역은 2025년 11월 5일부터 240시간 경유 무비자 '입국 항구'로 공식 추가되었습니다(단, 중국 출국지는 홍콩이 아닌 제3국·지역이어야 함)."
    ),
    t4(
      "Land crossings (Luohu, Futian, Huanggang, Shenzhen Bay, Gongbei) are EXIT-ONLY for 240h transit—you cannot enter on 240h transit there, though they work smoothly for 30-day visa-free passports and L tourist visas.",
      "陆路口岸（罗湖、福田、皇岗、深圳湾、拱北）对 240 小时过境免签仅限“出境”不可入境；但持 30 天单方面免签护照或中国 L 旅游签证均可畅通进出。",
      "陸路国境（羅湖・福田・皇崗・深圳湾・拱北）は240時間トランジットの「入国」には使えません（出国のみ可）。30日ビザ免除パスポートやLビザなら問題なく入国可能です。",
      "육로 국경(뤄후·푸톈·황강·선전완·궁베이)은 240시간 경유 무비자 '입국'은 불가(출국만 가능)합니다. 반면 30일 무비자 여권이나 L 관광비자는 자유롭게 통과할 수 있습니다."
    ),
    t4(
      "Landing at HKG Airport and heading straight to Shenzhen/Guangzhou? Take the SkyPier Ferry to Shenzhen Shekou Port airside—you skip Hong Kong immigration completely, bags transfer automatically, and Shekou allows 240h transit entry.",
      "落地香港机场直接去深圳或广州？走机场禁区内“海天中转大楼快船”直达深圳蛇口港——全程免入境香港、行李直挂上船，且蛇口港支持 240 小时过境入境。",
      "香港国際空港から直接深圳・広州へ向かうなら、制限エリア内のスカイピア（海天）フェリーで深圳蛇口港へ。香港入国不要・荷物自動積替で、蛇口港は240時間トランジット入国にも対応しています。",
      "홍콩공항 도착 후 바로 선전·광저우로 간다면 공항 내 스카이피어 페리로 선전 셔커우항까지 직행하세요. 홍콩 입국심사를 생략하고 수하물도 자동 연계되며 240시간 경유 입국도 가능합니다."
    ),
    t4(
      "Use a Greater China (Mainland + HK + Macau) roaming eSIM so your data switches automatically at the border, and switch from Octopus Card + Google Maps in HK to Alipay + Amap/Apple Maps once in Shenzhen.",
      "推荐购买“大中华区（内地+港澳）”漫游 eSIM，过关自动无感切换网络；支付与地图则从香港的八达通 + Google Maps，过关后切换为支付宝 + 高德/苹果地图。",
      "中国本土＋香港＋マカオ対応のローミングeSIMなら国境越えもシームレス。香港のオクトパス＋Googleマップから、本土ではAlipay＋高徳地図／Appleマップへ切り替えましょう。",
      "중화권(중국 본토+홍콩+마카오) 로밍 eSIM을 쓰면 국경에서 데이터가 자동 전환됩니다. 결제는 옥토퍼스→알리페이로, 지도는 구글맵→가오더/애플지도로 전환하세요."
    ),
  ],
  sections: [
    {
      id: "crossing-comparison",
      heading: t4(
        "Every Hong Kong–Mainland border crossing compared (2026 rules)",
        "香港进出中国内地全口岸对比（2026 最新签证与 240h 规则）",
        "香港〜中国本土の全ルート・国境徹底比較（2026年最新ルール）",
        "홍콩↔중국 본토 전 국경·이동 루트 완벽 비교 (2026 최신 규정)"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Hong Kong and Mainland China operate separate immigration and customs systems—crossing from Hong Kong to Shenzhen is a full international border crossing, even though the train takes just 14 minutes. Choosing the right port matters hugely if you are using the 240-hour visa-free transit rule:",
            "香港与中国内地实行独立的出入境与海关体系，哪怕坐高铁只需 14 分钟，也必须走完整的双边边检流程。尤其是使用 240 小时过境免签的旅客，选错口岸会被直接劝返：",
            "香港と中国本土は出入国管理・税関システムが完全に分かれています。高速鉄道でわずか14分の移動でも、れっきとした国際国境越えとなるため、特に240時間ビザなしトランジットを利用する場合は「どの口岸（イミグレーション）を選ぶか」が極めて重要です。",
            "홍콩과 중국 본토는 출입국 심사와 세관 체계가 완전히 분리되어 있습니다. 고속열차로 단 14분 거리라도 정식 국제 국경 통과 절차를 거쳐야 하며, 특히 240시간 경유 무비자를 이용한다면 입국 항구 선택이 매우 중요합니다."
          ),
        },
        {
          type: "table",
          head: [
            t4("Border Port", "口岸名称", "国境・口岸", "국경·항구명"),
            t4("Transport & Time", "交通方式与耗时", "移動手段・所要時間", "이동 수단 및 소요 시간"),
            t4("240h Transit ENTRY?", "240h 过境可入境？", "240時間トランジット入国", "240시간 경유 입국 가능?"),
            t4("30-Day Visa-Free / L Visa?", "30天免签 / L签？", "30日免除 / Lビザ", "30일 무비자 / L비자?"),
            t4("Best For", "最适合谁", "おすすめな人", "추천 대상"),
          ],
          rows: [
            [
              t4("West Kowloon HSR (西九龙站)", "香港西九龙高铁站", "西九龍高速鉄道駅（西九龍站）", "서구룡 고속철역 (西九龙站)"),
              t4("Bullet train: 14 min to Shenzhen, 47 min to Guangzhou", "高铁：14 分钟到深圳福田，47 分钟到广州南", "高速鉄道：深圳福田まで14分、広州南まで47分", "고속열차: 선전 푸톈 14분, 광저우남 47분"),
              t4("YES (added Nov 5, 2025!)", "可以（2025.11.5 新增！）", "可（2025年11月5日追加！）", "가능 (2025.11.5 신규 추가!)"),
              t4("YES", "可以", "可", "가능"),
              t4("Fastest & cleanest route to Shenzhen, Guangzhou, Guilin, Shanghai, Beijing", "去深圳、广州、桂林、上海、北京最快最省心", "深圳・広州・桂林・上海・北京への最速＆最も快適なルート", "선전·광저우·구이린·상하이·베이징으로 가는 가장 빠르고 쾌적한 루트"),
            ],
            [
              t4("HKG SkyPier Ferry → Shekou (海天快船→蛇口)", "香港机场海天快船→蛇口港", "香港空港スカイピアフェリー→蛇口港", "홍콩공항 스카이피어 페리 → 셔커우항"),
              t4("30 min ferry directly from HKG airside", "机场禁区内 30 分钟快船直达深圳蛇口", "香港空港の制限エリア内から高速船で30分", "홍콩공항 환승 구역 내 고속 페리 30분 직항"),
              t4("YES (Shekou Port)", "可以（蛇口邮轮母港）", "可（蛇口港）", "가능 (셔커우항)"),
              t4("YES", "可以", "可", "가능"),
              t4("Landing at HKG Airport and going straight to Shenzhen without entering HK", "落地香港机场直接去深圳/大湾区（免入境香港）", "香港空港着後、香港に入国せず直接深圳・大湾区へ向かう方", "홍콩공항 도착 후 홍콩 입국 없이 바로 선전·광둥성으로 이동할 때"),
            ],
            [
              t4("Luohu (罗湖) / Futian (福田)", "罗湖口岸 / 福田口岸", "羅湖（ロフ）／福田（フーティエン）", "뤄후 (罗湖) / 푸톈 (福田)"),
              t4("Hong Kong MTR East Rail Line directly to Shenzhen Metro", "港铁东铁线直达深圳地铁（步行过关）", "香港MTR東鉄線で直結→徒歩で国境通過→深圳地下鉄", "홍콩 MTR 동철선 직결 → 도보 국경 통과 → 선전 지하철"),
              t4("NO (Exit-only for 240h)", "不可入境（仅限出境）", "不可（出国のみ可）", "불가 (출국 전용)"),
              t4("YES", "可以", "可", "가능"),
              t4("Budget-friendly day trips to Shenzhen for 30-day visa-free or L-visa holders", "30 天免签或持 L 签旅客低成本地铁往返深圳", "30日ビザ免除・Lビザ保有者の格安深圳日帰り往復", "30일 무비자 또는 L비자 소지자의 가성비 선전 당일치기"),
            ],
            [
              t4("Huanggang (皇岗) / Shenzhen Bay (深圳湾)", "皇岗口岸（24小时）/ 深圳湾", "皇崗（24時間）／深圳湾", "황강 (24시간) / 선전완"),
              t4("Cross-border buses & private MPVs (Huanggang is 24/7!)", "跨境巴士/商务车（皇岗 24 小时通关）", "越境バス・貸切MPV（皇崗は24時間オープン！）", "국경 버스 및 전용 밴 (황강은 24시간 운영!)"),
              t4("NO (Exit-only for 240h)", "不可入境（仅限出境）", "不可（出国のみ可）", "불가 (출국 전용)"),
              t4("YES", "可以", "可", "가능"),
              t4("Late-night crossings (Huanggang) or west Shenzhen/Nanshan access", "深夜凌晨过关（皇岗）或直达深圳南山/机场", "深夜・早朝の移動（皇崗）や深圳西部・南山区方面", "심야·새벽 이동(황강) 또는 선전 서부·난산구 방면"),
            ],
            [
              t4("Gongbei (拱北) / HZMB Bridge (港珠澳大桥)", "拱北口岸（澳门→珠海）/ 港珠澳大桥", "拱北（マカオ→珠海）／港珠澳大橋", "궁베이 (마카오→주하이) / 강주아오 대교"),
              t4("Walk from Macau (Gongbei) or shuttle bus across bridge", "澳门步行入珠海，或坐金巴跨海大桥", "マカオから徒歩（拱北）または大橋シャトルバス（金巴）", "마카오에서 도보 통과(궁베이) 또는 대교 셔틀버스 이용"),
              t4("NO for Gongbei; HZMB is eligible entry port (Nov 2025)", "拱北不可入境；港珠澳大桥珠海口岸已支持 240h 入境", "拱北は不可／港珠澳大橋珠海口岸は240時間入国可（2025年11月〜）", "궁베이 불가 / 강주아오 대교 주하이 항구는 240시간 입국 가능 (2025.11~)"),
              t4("YES", "可以", "可", "가능"),
              t4("Combining Hong Kong + Macau + Zhuhai/Guangzhou loop", "串联香港 + 澳门 + 珠海/广州环线", "香港＋マカオ＋珠海・広州を巡る周遊ルート", "홍콩 + 마카오 + 주하이·광저우 연계 여행"),
            ],
          ],
        },
        {
          type: "callout",
          tone: "warn",
          title: t4(
            "240-Hour Transit Golden Rule: Hong Kong → Mainland → Hong Kong is NOT allowed!",
            "240 小时过境免签铁律：不能“香港 → 内地 → 再回香港”！",
            "240時間トランジットの鉄則：「香港→中国本土→香港」の往復はNG！",
            "240시간 경유 무비자 핵심 원칙: '홍콩 → 중국 본토 → 다시 홍콩'은 절대 불가!"
          ),
          text: t4(
            "For the 240-hour visa-free transit policy, Hong Kong, Macau, and Taiwan count as separate countries/regions from Mainland China. That means: London → Hong Kong → West Kowloon HSR into Mainland China → Tokyo (or Macau, or Singapore) IS VALID. However, entering from Hong Kong and returning back to Hong Kong is a round-trip (A→B→A) and will be DENIED for 240h transit. If you want a simple Hong Kong ↔ Shenzhen round-trip without a full visa, you must either hold a 30-day unilateral visa-free passport or apply for a Shenzhen 5-day Port Visa (available at Luohu, Huanggang, and Shekou ports for eligible nationalities).",
            "在 240 小时过境免签规则中，中国香港、澳门和台湾均视为独立地区。因此“伦敦 → 香港 → 西九龙高铁进内地 → 东京/新加坡/澳门”完全合规；但“香港 → 内地 → 返回香港”属于往返（A→B→A），不符合过境条件会被拒！若只想香港往返深圳，需持 30 天单方面免签护照，或在罗湖/皇岗/蛇口口岸办理深圳 5 天口岸旅游签（适用部分国籍）。",
            "240時間ビザなしトランジットでは、香港・マカオ・台湾は中国本土とは別の国・地域扱いとなります。そのため「ロンドン→香港→西九龍高速鉄道で本土入国→東京（またはマカオ・シンガポール）」はOKですが、「香港→本土→香港へ戻る」は往復（A→B→A）となり入国拒否されます。ビザなしで香港↔深圳を単純往復したい場合は、30日一方的ビザ免除パスポートを使うか、羅湖・皇崗・蛇口口岸で取得できる深圳5日間アライバルビザ（対象国籍限定）を利用してください。",
            "240시간 경유 무비자 규정상 홍콩·마카오·대만은 중국 본토와 별개 국가·지역으로 간주됩니다. 따라서 '런던 → 홍콩 → 서구룡 고속철로 본토 입국 → 도쿄(또는 마카오·싱가포르)'는 가능하지만, '홍콩 → 본토 → 다시 홍콩'은 왕복(A→B→A)이라 입국이 거절됩니다. 비자 없이 홍콩↔선전을 단순 왕복하려면 30일 무비자 여권을 사용하거나 뤄후·황강·셔커우 항구에서 발급하는 선전 5일 도착비자(대상 국적 한정)를 이용해야 합니다."
          ),
        },
      ],
    },
    {
      id: "west-kowloon-juxtaposed-control",
      heading: t4(
        "Step-by-step: West Kowloon Station Juxtaposed Control (一地两检)",
        "西九龙高铁站“一地两检”通关全流程",
        "西九龍高速鉄道駅「一地両検」完全ステップガイド",
        "서구룡 고속철역 '일지양검(一地两检)' 통과 단계별 가이드"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "West Kowloon High-Speed Rail Station uses 'Juxtaposed Control' (一地两检): you clear BOTH Hong Kong exit immigration AND Mainland China entry immigration inside the station BEFORE you board the train. When your train arrives in Shenzhen, Guangzhou, or Shanghai, you simply walk straight out like a domestic passenger!",
            "香港西九龙站实行“一地两检”：你在上车前就在西九龙站内一次性办完香港出境 + 中国内地入境手续。高铁抵达深圳、广州或上海后，直接像国内旅客一样出站，无需二次排队边检！",
            "香港西九龍駅では「一地両検」方式を採用しており、乗車前に駅構内で香港の出国審査と中国本土の入国審査をまとめて済ませます。深圳・広州・上海などに到着したら、国内線のようにそのまま改札を出て街へ繰り出せます！",
            "홍콩 서구룡역은 '일지양검' 시스템을 운영해 열차 탑승 전 역 안에서 홍콩 출국 심사와 중국 본토 입국 심사를 한 번에 마칩니다. 선전·광저우·상하이 등에 도착하면 국내선 승객처럼 별도 심사 없이 바로 역 밖으로 나가면 됩니다!"
          ),
        },
        {
          type: "steps",
          items: [
            t4(
              "Book your ticket with your passport on Trip.com or Railway 12306. No paper ticket is required—your physical passport scans directly at the gates (keep a screenshot of your carriage and seat number).",
              "在 Trip.com 或 12306 用护照购票，无需取纸质票，全程刷护照原件进站（截图保存车厢号与座位号）。",
              "Trip.comまたは12306でパスポート情報を使って乗車券を予約。紙の切符は不要で、パスポート原本がそのまま改札で読み取れます（号車と座席番号はスクショ保存しておきましょう）。",
              "Trip.com 또는 12306에서 여권 정보로 승차권을 예매하세요. 종이 티켓은 필요 없으며 여권 원본을 개찰구에 스캔해 탑승합니다(호차와 좌석 번호는 캡처해 두세요)."
            ),
            t4(
              "Arrive 45–60 minutes before departure (75 min if applying for a 240h transit permit on the spot). Ticket gates close strictly 15 minutes before departure.",
              "提前 45–60 分钟到达车站（如现场办理 240 小时临时入境许可，建议预留 75 分钟）。检票口在发车前 15 分钟准时关闭。",
              "出発45〜60分前には駅へ到着を（240時間トランジット許可を現地申請する場合は75分前推奨）。改札は出発15分前に厳格に締切られます。",
              "출발 45~60분 전에 역에 도착하세요(현장에서 240시간 경유 입국 허가를 신청한다면 75분 전 권장). 개찰구는 출발 15분 전에 정확히 마감됩니다."
            ),
            t4(
              "Level B1 (Ticketing & Security): Scan passport at real-name check, pass baggage X-ray (Mainland rail rules apply).",
              "B1 层（实名核验与安检）：刷护照进站并过行李安检（按中国内地高铁安检标准执行）。",
              "B1階（実名認証・保安検査）：パスポートをスキャンして入場し、手荷物X線検査を通過（中国本土の高速鉄道基準が適用されます）。",
              "B1층(실명 확인 및 보안검색): 여권을 스캔해 입장한 뒤 수하물 X-ray 검색대를 통과합니다(중국 본토 고속열차 규정 적용)."
            ),
            t4(
              "Level B3 (Departure & Dual Immigration): Clear Hong Kong Exit first, walk 50 meters across the orange boundary line into the Mainland Port Area, submit your China Online Arrival Card (or paper card), and clear Mainland China Immigration & Customs.",
              "B3 层（一地两检通关）：先过香港出境，步行 50 米跨过橙色分界线进入内地口岸区，出示中国网上入境卡（或纸质卡），完成内地边检入境与海关查验。",
              "B3階（出国・入国審査）：まず香港の出国審査を受け、オレンジ色の境界線を約50m歩いて中国本土口岸エリアへ。オンライン入国カード（または紙のカード）を提示し、中国本土の入国審査・税関を通過します。",
              "B3층(일지양검 출입국 심사): 먼저 홍콩 출국 심사를 마친 뒤 주황색 경계선을 따라 약 50m 걸어 중국 본토 구역으로 이동합니다. 중국 온라인 입국카드(또는 종이 카드)를 제출하고 본토 입국 심사 및 세관을 통과하세요."
            ),
            t4(
              "Board at Level B4: Wait at your gate, scan your passport, and enjoy a 14-minute ride to Shenzhen or 47 minutes to Guangzhou South.",
              "B4 层乘车：在对应检票口刷护照上车，14 分钟直抵深圳福田，47 分钟直抵广州南。",
              "B4階（ホーム乗車）：指定ゲートでパスポートをスキャンして乗車。深圳福田まで14分、広州南まで47分の快適旅です。",
              "B4층(탑승): 해당 게이트에서 여권을 스캔하고 승차하면 선전 푸톈까지 14분, 광저우남까지 47분 만에 도착합니다."
            ),
          ],
        },
        { type: "affiliate", id: "tripTrains" },
      ],
    },
    {
      id: "skypier-ferry",
      heading: t4(
        "HKG Airport SkyPier Ferry: skip Hong Kong immigration completely",
        "香港机场海天中转快船：免入境香港直达深圳蛇口",
        "香港空港スカイピアフェリー：香港入国ゼロで深圳蛇口へ直行",
        "홍콩공항 스카이피어 페리: 홍콩 입국심사 없이 선전 셔커우 직행"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "If you land at Hong Kong International Airport (HKG) and your destination is Shenzhen, Guangzhou, or Zhuhai, do NOT go through Hong Kong immigration or collect your bags!",
            "如果你降落香港国际机场（HKG）后打算直接前往深圳、广州或珠海，千万不要去排香港入境队伍，也不要自己去领托运行李！",
            "香港国際空港（HKG）に到着してそのまま深圳・広州・珠海へ向かうなら、香港の入国審査にも進まず、預け荷物も自分で受け取らないでください！",
            "홍콩국제공항(HKG)에 착륙해 곧바로 선전·광저우·주하이로 이동한다면 홍콩 입국심사 줄에 서거나 위탁 수하물을 직접 찾지 마세요!"
          ),
        },
        {
          type: "list",
          items: [
            t4(
              "Follow signs for 'Transfer Area E2 / Ferries to Mainland & Macao' inside the airside terminal.",
              "下飞机后直接跟着航站楼禁区内的“往内地/澳门快船（E2 转机区）”指示牌走。",
              "降機後、制限エリア内の「Transfer Area E2 / Ferries to Mainland & Macao（中国本土・マカオ行きフェリー）」の案内表示に従って進みます。",
              "비행기에서 내린 뒤 터미널 환승 구역 내 'Transfer Area E2 / Ferries to Mainland & Macao(본토·마카오행 페리)' 표지판을 따라 이동하세요."
            ),
            t4(
              "Show your luggage claim tags at the SkyPier ferry counter at least 60 minutes before ferry departure—staff retrieve your checked bags from the plane and load them onto your ferry automatically.",
              "至少在开船前 60 分钟到海天快船柜台购票/换票，并出示航班行李提取牌——工作人员会自动把你的托运行李从飞机直挂上船。",
              "出航60分前までにスカイピアのフェリーカウンターで乗船券を購入・引換し、航空会社の手荷物引換証を提示。スタッフが飛行機からフェリーへ荷物を自動積み替えしてくれます。",
              "출항 최소 60분 전까지 스카이피어 페리 카운터에서 승선권을 구매·수령하며 수하물 태그를 제시하세요. 직원이 항공기에서 페리로 짐을 자동 연계해 줍니다."
            ),
            t4(
              "Board the automated people mover to SkyPier, take the 30-minute ferry to Shenzhen Shekou Port (深圳蛇口邮轮母港), and clear Mainland China immigration there (eligible for 240h transit entry, 30-day visa-free, L visa, and Shenzhen 5-day port visa).",
              "坐捷运列车到海天码头，乘 30 分钟快船直达深圳蛇口港，下船办理中国内地入境（支持 240 小时过境、30 天免签、L 签及深圳 5 天口岸签）。",
              "シャトルトレインでスカイピア桟橋へ移動し、30分の高速船で深圳蛇口港へ。到着後に中国本土の入国審査を受けます（240時間トランジット・30日免除・Lビザ・深圳5日間アライバルビザすべて対応）。",
              "공항 셔틀트레인을 타고 스카이피어 선착장으로 이동해 30분간 페리를 타면 선전 셔커우항(深圳蛇口邮轮母港)에 도착합니다. 이곳에서 중국 본토 입국 심사를 받으면 됩니다(240시간 경유·30일 무비자·L비자·선전 5일 도착비자 모두 가능)."
            ),
          ],
        },
      ],
    },
    {
      id: "baggage-customs-and-tech-handover",
      heading: t4(
        "Baggage limits, customs & the Octopus-to-Alipay handover",
        "行李安检限制、海关及过关后的网络/支付切换",
        "手荷物制限・税関＆オクトパスからAlipayへのスムーズ切替術",
        "수하물 규정·세관 및 옥토퍼스→알리페이 전환 팁"
      ),
      blocks: [
        {
          type: "list",
          items: [
            t4(
              "West Kowloon HSR security rules: Adult luggage limit is 20 kg (sum of L+W+H ≤ 130 cm, though rolling suitcases up to 24–26 inches normally pass without fuss). Strictly NO knives/scissors with blades over 6 cm, NO aerosol sprays over 150 ml (hair spray, deodorant), and power banks must be ≤ 100 Wh (27,000 mAh) with clearly printed capacity.",
              "西九龙高铁安检红线：成人限重 20 公斤；严禁携带刃长超 6 厘米的刀具/剪刀，压力喷雾（定型喷雾/防晒喷雾）单瓶不得超 150 毫升，充电宝额定能量不得超 100Wh 且标识清晰。",
              "西九龍高速鉄道の保安検査ルール：大人の手荷物は20kg・3辺合計130cm以内（24〜26インチのスーツケースは概ね問題なく通過）。刃渡り6cm超のナイフ・ハサミ、150ml超のスプレー缶（ヘアスプレーや制汗スプレー等）は厳禁。モバイルバッテリーは容量表記が明瞭な100Wh（27,000mAh）以下のみ可。",
              "서구룡 고속철 보안검색 규정: 성인 수하물 한도는 20kg·3변 합 130cm 이하(보통 24~26인치 캐리어는 무난히 통과). 날 길이 6cm 초과 칼·가위, 150ml 초과 압력 스프레이(헤어·데오드란트 스프레이 등)는 반입 금지이며, 보조배터리는 용량이 명확히 표기된 100Wh(27,000mAh) 이하만 가능합니다."
            ),
            t4(
              "eSIM transition: Buy a Greater China (Mainland + Hong Kong + Macau) roaming eSIM before departure. Your phone will hop from HK 5G to Mainland 5G seamlessly on the train while keeping all international apps working.",
              "eSIM 无感切换：出发前买一张“大中华区（内地+港澳）”漫游 eSIM，过关瞬间自动切网，所有海外常用 App 全程不断线。",
              "eSIMの切替：出発前に「中華圏（中国本土＋香港＋マカオ）」対応のローミングeSIMを用意しておけば、車内で香港5Gから本土5Gへ自動切替され、普段の海外アプリも途切れず使えます。",
              "eSIM 전환: 출국 전 중화권(중국 본토+홍콩+마카오) 로밍 eSIM을 준비해 두면 열차 안에서 홍콩 5G에서 본토 5G로 자동 전환되며 해외 앱도 끊김 없이 이용할 수 있습니다."
            ),
            t4(
              "Octopus → Alipay/WeChat Pay: Hong Kong runs on Octopus Card and tap-to-pay Visa/Mastercard. The moment you step into Shenzhen, switch to Alipay or WeChat Pay (enable the Shenzhen Metro QR code inside Alipay's 'Transport' tab before crossing).",
              "八达通 → 支付宝/微信：香港用八达通和 Visa/Mastercard 拍卡；一过关进深圳立刻切到支付宝/微信（建议过关前就在支付宝“出行”里先领好深圳地铁乘车码）。",
              "オクトパス→Alipay/WeChat Pay：香港はオクトパスとタッチ決済クレカが主流ですが、深圳に入った瞬間からAlipay/WeChat Payが主役に。国境越え前にAlipayの「Transport」タブで深圳地下鉄QRコードを有効にしておくとスムーズです。",
              "옥토퍼스 → 알리페이/위챗페이: 홍콩에서는 옥토퍼스 카드와 컨택리스 카드를 쓰지만, 선전에 발을 딛는 순간부터는 알리페이·위챗페이가 필수입니다(국경 통과 전 알리페이 'Transport' 탭에서 선전 지하철 QR코드를 미리 활성화해 두세요)."
            ),
            t4(
              "Google Maps → Amap / Apple Maps: Google Maps is accurate in Hong Kong, but its road layer is offset in Mainland China. Switch to Amap (English mode) or Apple Maps as soon as you cross the border.",
              "Google Maps → 高德/苹果地图：香港用 Google Maps 很准，但一进内地就会偏移，过关后直接换高德地图（英文版）或苹果地图。",
              "Googleマップ→高徳地図／Appleマップ：香港ではGoogleマップが正確ですが、中国本土に入ると位置ズレが起きます。越境したらすぐ高徳地図（英語モード）またはAppleマップに切り替えましょう。",
              "구글맵 → 가오더지도 / 애플지도: 홍콩에서는 구글맵이 정확하지만 중국 본토에 들어가면 지도 위치가 어긋납니다. 국경을 넘자마자 가오더지도(영문 모드)나 애플지도로 전환하세요."
            ),
          ],
        },
        {
          type: "show",
          zh: "你好，我持外国护照从香港西九龙站入境中国内地，申请 240 小时过境免签。这是我前往第三国/地区的联程机票和酒店订单。",
          pinyin: "Nǐ hǎo, wǒ chí wài guó hù zhào cóng Xiāng gǎng Xī jiǔ lóng zhàn rù jìng Zhōng guó nèi dì, shēn qǐng 240 xiǎo shí guò jìng miǎn qiān. Zhè shì wǒ qián wǎng dì sān guó / dì qū de lián chéng jī piào hé jiǔ diàn dìng dān.",
          meaning: t4(
            "Hello, I'm entering Mainland China via Hong Kong West Kowloon Station on a foreign passport under the 240-hour visa-free transit policy. Here are my onward ticket to a third country/region and hotel booking.",
            "在西九龙站内地边检办理 240 小时过境免签的沟通卡（点击全屏展示）",
            "西九龍駅の中国本土入国審査で240時間トランジットを申請する際の提示カード（タップで全画面表示）",
            "서구룡역 중국 본토 입국심사대에서 240시간 경유 무비자를 신청할 때 보여주는 카드 (탭하여 전체 화면)"
          ),
        },
        { type: "tool", tool: "visa-checker" },
        { type: "tool", tool: "esim-calculator" },
        { type: "affiliate", id: "esim" },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "Can I enter Mainland China on the 240-hour visa-free transit via Hong Kong West Kowloon HSR?",
        "可以通过香港西九龙高铁站申请 240 小时过境免签入境中国内地吗？",
        "香港西九龍高速鉄道駅から240時間ビザなしトランジットで中国本土へ入国できますか？",
        "홍콩 서구룡 고속철역에서 240시간 경유 무비자로 중국 본토에 입국할 수 있나요?"
      ),
      a: t4(
        "Yes! Effective November 5, 2025, West Kowloon High-Speed Rail Station was added as an official 240-hour visa-free transit entry port. Just make sure you hold a confirmed onward ticket leaving Mainland China to a third country/region (NOT back to Hong Kong) within 240 hours.",
        "可以！自 2025 年 11 月 5 日起，香港西九龙高铁站已正式纳入 240 小时过境免签入境口岸。只需确保持有 240 小时内从中国内地前往第三国/地区（不能回香港）的联程机票/车票/船票即可。",
        "はい。2025年11月5日より西九龍駅が正式な240時間トランジット入国港に追加されました。240時間以内に香港以外の第三国・地域へ出国する確定チケットが必要です。",
        "네! 2025년 11월 5일부터 서구룡역이 공식 240시간 경유 무비자 입국 항구로 추가되었습니다. 단, 240시간 이내에 홍콩이 아닌 제3국·지역으로 출국하는 확정 티켓이 있어야 합니다."
      ),
    },
    {
      q: t4(
        "Can I use Luohu or Futian land crossing for 240-hour visa-free transit?",
        "可以从罗湖口岸或福田口岸走 240 小时过境免签入境吗？",
        "羅湖や福田の陸路国境から240時間ビザなしトランジットで入国できますか？",
        "뤄후나 푸톈 육로 국경에서 240시간 경유 무비자 입국이 가능한가요?"
      ),
      a: t4(
        "No—Luohu, Futian, Huanggang, Shenzhen Bay, and Gongbei are EXIT-ONLY for 240-hour transit (you can leave Mainland China through them, but cannot enter on 240h transit). To enter on 240h transit from Hong Kong, use West Kowloon HSR, HKG SkyPier Ferry to Shekou/Nansha/Pazhou, HZMB Zhuhai Port, or fly into a mainland airport.",
        "不可以。罗湖、福田、皇岗、深圳湾和拱北口岸对 240 小时过境免签仅限出境不可入境。从香港走 240 小时入境，请选西九龙高铁站、机场海天快船至蛇口/南沙/琶洲、港珠澳大桥珠海口岸或直飞内地机场。",
        "いいえ。羅湖・福田・皇崗・深圳湾・拱北は240時間トランジットの出国のみ対応で入国不可です。香港からの240時間入国は西九龍高速鉄道、蛇口行きフェリー、港珠澳大橋珠海口岸、または直行便を利用してください。",
        "아니요. 뤄후·푸톈·황강·선전완·궁베이는 240시간 경유 무비자 출국만 가능하며 입국은 불가합니다. 홍콩에서 240시간 입국 시 서구룡 고속철, 셔커우 페리, 강주아오 대교 주하이 항구 또는 항공편을 이용하세요."
      ),
    },
    {
      q: t4(
        "Do I need a Hong Kong visa if I take the HKG Airport SkyPier Ferry to Shenzhen?",
        "坐香港机场海天中转快船去深圳，需要办理香港签证或入境香港吗？",
        "香港空港のスカイピアフェリーで深圳へ行く場合、香港への入国手続きは必要ですか？",
        "홍콩공항 스카이피어 페리로 선전에 갈 때 홍콩 입국심사를 받아야 하나요?"
      ),
      a: t4(
        "No! You stay completely inside HKG's international airside transit zone—you never pass Hong Kong immigration and never touch your checked baggage until you arrive at Shenzhen Shekou Port.",
        "完全不需要！你全程留在香港机场国际禁区内，不办香港入境手续，托运行李也由工作人员直接挂上快船，直到抵达深圳蛇口港才提取并办理内地入境。",
        "不要です。香港空港の国際線制限エリア内から直接乗船するため、香港の入国審査は一切不要で、預け荷物も深圳蛇口港まで自動で運ばれます。",
        "필요 없습니다! 홍콩공항 국제선 환승 구역 안에서 바로 승선하므로 홍콩 입국심사를 거치지 않으며, 위탁 수하물도 선전 셔커우항까지 자동 연계됩니다."
      ),
    },
    {
      q: t4(
        "How early should I arrive at Hong Kong West Kowloon Station before my train?",
        "在香港西九龙站坐高铁去内地，需要提前多久到站？",
        "香港西九龍駅から高速鉄道に乗る場合、何分前に到着すべきですか？",
        "홍콩 서구룡역에서 고속열차를 탈 때 얼마나 일찍 도착해야 하나요?"
      ),
      a: t4(
        "Plan to arrive 45–60 minutes before departure on normal days, and 75 minutes if you are applying for a 240-hour transit permit or traveling on a Friday evening/holiday weekend. Gates close strictly 15 minutes before departure.",
        "平时建议提前 45–60 分钟到达；若需现场办理 240 小时过境许可，或逢周五晚及节假日高峰，建议提前 75 分钟。发车前 15 分钟准时停止检票。",
        "通常は出発45〜60分前、240時間トランジット手続きや週末・連休の混雑時は75分前の到着が安心です。改札は出発15分前に厳格に締切られます。",
        "평소에는 출발 45~60분 전, 240시간 경유 수속이나 주말·연휴 혼잡 시간대에는 75분 전 도착을 권장합니다. 개찰구는 출발 15분 전에 정확히 마감됩니다."
      ),
    },
  ],
  related: ["240-hour-transit", "high-speed-trains", "online-arrival-card", "internet-esim", "alipay-wechat-pay"],
};

export default guide;
