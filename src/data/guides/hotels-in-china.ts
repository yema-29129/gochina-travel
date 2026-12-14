import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "hotels-in-china",
  category: "practical",
  icon: "shield",
  title: t4(
    "Booking Hotels in China for Foreigners (2026): Foreign-Guest Rules, Deposits & Check-In",
    "外国人中国订酒店与住宿指南（2026）：外宾资质筛选、前台登记与避坑",
    "中国ホテル予約完全ガイド（2026）：外国人宿泊可の見分け方・パスポート登録・注意点",
    "중국 호텔 예약 완벽 가이드 (2026): 외국인 투숙 가능 호텔·여권 등록·체크인 주의사항"
  ),
  seoTitle: t4(
    "Hotels in China for Foreigners (2026): Avoid Check-In Refusal, Trip.com vs Booking & Registration",
    "2026 外国人在中国订酒店指南：如何筛选可接待外宾酒店、Trip.com 对比与 24 小时登记",
    "中国ホテル外国人宿泊ルール（2026）：Trip.com vs Booking比較・24時間警察登録・暖房注意",
    "중국 호텔 예약 총정리 (2026): 외국인 투숙 가능 필터·트립닷컴 vs 아고다·24시간 여권 등록"
  ),
  summary: t4(
    "How to book foreign-guest-friendly hotels in China without getting turned away at reception: Trip.com vs Booking/Agoda, real guest photos, window/smoke/laundry traps, and 24-hour passport registration.",
    "外国游客中国订酒店防拒住与避坑指南：外宾资质筛选、Trip.com 买家实拍避开照骗、真外窗/无烟房/免费自助洗衣房技巧及 24 小时护照登记。",
    "中国で外国人が宿泊拒否されないホテルの選び方。Trip.comとBookingの違い、実写レビュー確認、窓・禁煙・無料ランドリーのコツ、フロントでのパスポート登録まで完全解説。",
    "중국호텔예약 필수 체크! 외국인 투숙 가능 호텔 고르는 법, 24시간 임시숙박등록(여권 스캔), 트립닷컴 vs 아고다 비교, 창문·금연·무료 세탁실·보증금 확인법까지 한눈에 정리했습니다."
  ),
  updated: "2026-12-15",
  readMin: 7,
  keyPoints: [
    t4(
      "Always verify foreign-guest eligibility before booking budget hotels or guesthouses — Trip.com filters foreign-friendly properties automatically, whereas Booking/Agoda occasionally list small inns that cannot register foreign passports.",
      "订经济型酒店或民宿前务必确认“可接待外宾”——Trip.com 会自动过滤不接待外宾的门店，而 Booking/Agoda 偶有小旅馆未过滤导致到店被拒。",
      "格安ホテルや民宿は外国人受入可否を事前確認。Trip.comは外国人対応ホテルを自動表示しますが、Booking/Agodaではまれに非対応宿が混ざるため要注意。",
      "저가 호텔·민박 예약 전 외국인 투숙 가능 여부를 꼭 확인하세요. Trip.com은 외국인 가능 숙소를 자동 필터링하지만 Booking/Agoda에는 간혹 불가 숙소가 섞여 있습니다."
    ),
    t4(
      "When hotel staff scan or photograph your passport and entry stamp, that is the mandatory 24-hour police registration — 100% normal and legal, and it means you do NOT have to visit a police station yourself.",
      "酒店前台扫描/复印你的护照和入境章是法定的 24 小时住宿登记——100% 正常流程，住正规酒店后你就不用自己跑派出所登记了。",
      "フロントでパスポートと入国スタンプをスキャンされるのは法律で義務付けられた24時間以内の宿泊登録です。正規ホテルに泊まれば自分で派出所へ行く必要はありません。",
      "호텔 프런트에서 여권과 입국 도장을 스캔하는 것은 법적 의무인 24시간 임시숙박등록입니다. 정식 호텔에 묵으면 직접 파출소에 갈 필요가 없습니다."
    ),
    t4(
      "Staying at a friend's apartment or private short-term rental? You or your host MUST register within 24 hours via NIA's nationwide online registration service (rolled out Sept 21, 2026) or at the local police station.",
      "如果住朋友家或私人短租民宿：本人或房东必须在入住后 24 小时内通过国家移民管理局全国官方网上通道（2026 年 9 月 21 日起全国推广）或当地派出所完成登记。",
      "友人宅や民泊に泊まる場合は、入国後24時間以内に国家移民管理局の公式オンライン登録（2026年9月全国展開）または最寄り派出所での手続きが必須です。",
      "친구 집이나 개인 민박에 묵을 경우 입국 후 24시간 내에 국가이민관리국 공식 온라인 등록(2026년 9월 전국 확대) 또는 관할 파출소에서 직접 등록해야 합니다."
    ),
    t4(
      "Major Chinese hotel chains (Atour 亚朵, Ji Hotel 全季, Orange Crystal 桔子水晶, plus international brands) offer 24/7 front desks, free bottled water, free luggage storage, and English-friendly check-in.",
      "中国主流中高端连锁（亚朵、全季、桔子水晶及国际品牌）普遍提供 24 小时前台、免费瓶装水、免费寄存行李，对外籍旅客非常友好。",
      "中国の大手チェーン（亜朶Atour・全季Ji Hotel・桔子水晶など）や外資系ホテルは24時間フロント・無料ミネラルウォーター・荷物預かり対応で安心です。",
      "중국 대형 체인(아투어 Atour·췐지 Ji Hotel·오렌지 크리스탈 등)과 글로벌 브랜드는 24시간 프런트, 무료 생수, 무료 짐 보관으로 외국인 이용이 매우 편리합니다."
    ),
  ],
  sections: [
    {
      id: "foreign-guest-eligibility",
      heading: t4(
        "How to avoid hotel check-in refusal (foreign-guest rules)",
        "如何避免到店被拒入住？（外宾资质筛选与应对）",
        "チェックイン拒否を避けるには？（外国人宿泊可能ホテルの見分け方と対処法）",
        "호텔 체크인 거절 피하는 법 (외국인 투숙 가능 필터 및 대처법)"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "In May 2024, China's Ministry of Commerce, Ministry of Public Security and 5 other ministries issued a joint notice instructing hotels not to refuse foreign guests without valid reason. In practice, however, some small domestic budget inns and unlicensed guesthouses still lack staff training or passport-scanner connections to the police registration system—and turning up at 11 PM to a refusal is exhausting.",
            "虽然商务部、公安部等七部门已明确发文要求住宿业不得无故拒接外籍旅客，但现实中部分小型内宾旅馆和私人公寓前台仍缺乏护照扫描登记系统或操作经验，深夜落地到店被拒会非常崩溃。",
            "2024年5月、中国商務部・公安部など7省庁はホテルに対し正当な理由なく外国人の宿泊を拒否しないよう通達を出しました。とはいえ実態としては、小規模な格安宿や個人経営の民宿ではパスポート登録端末が未整備だったりスタッフが手順に不慣れだったりするケースが今もあり、深夜23時に到着して断られると大きな負担になります。",
            "2024년 5월 중국 상무부·공안부 등 7개 부처는 정당한 사유 없이 외국인 투숙을 거절하지 말라는 공동 통지를 발표했습니다. 하지만 현실에서는 소규모 저가 숙소나 개인 민박 중 여권 스캔 등록 시스템이 없거나 직원이 절차에 미숙한 곳이 여전히 있어, 밤 11시에 도착해 거절당하면 매우 난감해집니다."
          ),
        },
        {
          type: "table",
          head: [
            t4("Booking Platform", "预订平台", "予約サイト", "예약 플랫폼"),
            t4("Foreign-Guest Reliability", "外宾接待可靠度", "外国人受入の確実性", "외국인 투숙 신뢰도"),
            t4("Best Strategy", "实操建议", "おすすめの選び方", "실전 예약 팁"),
          ],
          rows: [
            [
              t4("Trip.com (Best overall)", "Trip.com（最推荐）", "Trip.com（最もおすすめ）", "트립닷컴 / Trip.com (가장 추천)"),
              t4("★★★★★ Highest — lists properties verified for international guests", "★★★★★ 最高 —— 默认展示可接待外宾房源", "★★★★★ 最高 — 外国人宿泊可能ホテルのみ表示", "★★★★★ 최고 — 외국인 투숙 가능 숙소만 자동 필터링"),
              t4("Best prices on Chinese chains (Atour, Ji Hotel, InterContinental, Marriott) + 24/7 English support if check-in fails.", "订亚朵、全季及国际连锁价格最好，且配 24 小时英文客服兜底。", "亜朶（Atour）・全季（Ji Hotel）や外資系チェーンが最安水準。万一の拒否時も24時間サポートが対応。", "아투어(Atour)·췐지(Ji Hotel) 및 글로벌 체인 최저가 수준. 체크인 문제 시 24시간 고객센터 지원."),
            ],
            [
              t4("Booking.com / Agoda", "Booking.com / Agoda", "Booking.com / Agoda", "Booking.com / 아고다(Agoda)"),
              t4("★★★☆☆ Mixed on budget inns", "★★★☆☆ 经济型小店偶有踩雷", "★★★☆☆ 格安宿は非対応が混ざることも", "★★★☆☆ 저가 숙소는 간혹 투숙 불가 사례 발생"),
              t4("Safe for 4–5★ international hotels; for budget guesthouses, message the property after booking to confirm passport check-in.", "订四五星国际连锁很稳；订平价民宿务必发消息二次确认可办护照登记。", "4〜5つ星の外資系ホテルなら安心。格安ゲストハウスは予約後に必ずメッセージでパスポート登録可否を確認。", "4~5성급 글로벌 체인은 안전하지만, 저가 민박·게스트하우스는 예약 직후 메시지로 여권 등록 가능 여부를 꼭 재확인하세요."),
            ],
            [
              t4("Friends' home / Private Airbnb", "亲友家 / 私人民宿", "友人宅 / 個人手配の民泊", "지인 집 / 개인 민박"),
              t4("Self-registration required within 24h", "须 24 小时内自行/房东登记", "到着後24時間以内に自己登録が必須", "입국 후 24시간 이내 직접/호스트 등록 필수"),
              t4("Register online via NIA's nationwide online registration portal (or visit the local police station) within 24 hours of arrival.", "抵达 24 小时内通过官方网上通道或当地派出所完成临时住宿登记。", "到着後24時間以内に国家移民管理局の公式オンライン登録、または最寄り派出所にて24時間臨時宿泊登録を実施。", "도착 후 24시간 내에 국가이민관리국 공식 온라인 등록 포털 또는 관할 파출소에서 임시숙박등록을 완료하세요."),
            ],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: t4(
            "What if a hotel still refuses you at check-in?",
            "万一到店前台仍表示“办不了护照登记”怎么办？",
            "万一フロントで「パスポート登録ができない」と断られたら？",
            "만약 프런트에서 여전히 여권 등록이 안 된다고 거절하면?"
          ),
          text: t4(
            "1) Stay polite and show your booking confirmation + ask to speak with the manager. 2) Immediately contact your booking platform's 24/7 support (Trip.com/Booking)—they will either guide the front desk or relocate you and cover the price difference. 3) If needed, call the multilingual Mayor's Hotline 12345.",
            "1）保持礼貌，出示预订单并请值班经理协助。2）立刻联系预订平台 24 小时客服（Trip.com / Booking），由平台指导前台登记或免费协调换酒店并赔付差价。3）必要时可拨打多语种政务热线 12345 协助处理。",
            "1）落ち着いて予約確認書を見せ、責任者（マネージャー）への確認を依頼。2）すぐにTrip.comやBookingの24時間サポートへ連絡すれば、フロントへ手続きを案内するか、代替ホテルの手配・差額補償をしてくれます。3）必要時は多言語対応の市民ホットライン「12345」も利用可能です。",
            "1) 침착하게 예약 확인서를 보여주며 매니저 확인을 요청하세요. 2) 즉시 트립닷컴·부킹닷컴 24시간 고객센터에 연락하면 프런트 등록을 안내하거나 대체 호텔 배정 및 차액 보상을 처리해 줍니다. 3) 필요 시 다국어 민원 핫라인 12345에 도움을 요청할 수 있습니다."
          ),
        },
        { type: "affiliate", id: "tripHotels" },
      ],
    },
    {
      id: "passport-and-registration",
      heading: t4(
        "Front-desk passport scan & 24-hour registration",
        "前台扫护照与 24 小时法定住宿登记",
        "フロントでのパスポート提示と24時間臨時宿泊登録",
        "프런트 여권 스캔과 24시간 임시숙박등록"
      ),
      blocks: [
        {
          type: "list",
          items: [
            t4(
              "Licensed hotels: simply hand over your physical passport at check-in. Reception scans your bio page and entry stamp/sticker into the local police system automatically—taking 2–3 minutes. You do NOT need to go to a police station.",
              "正规酒店：办理入住时直接递交护照原件，前台会扫描护照信息页和入境章自动上传公安系统（约 2–3 分钟），你无需再跑派出所。",
              "正規ホテル：チェックイン時にパスポート原本を渡すだけ。フロントが顔写真ページと入国スタンプをスキャンし、公安システムへ自動送信します（所要2〜3分）。自分で派出所へ行く必要はありません。",
              "정식 호텔: 체크인 시 여권 원본만 건네면 프런트에서 인적사항 면과 입국 도장을 스캔해 공안 시스템에 자동 등록합니다(약 2~3분 소요). 직접 파출소에 갈 필요가 없습니다."
            ),
            t4(
              "Non-hotel stays (friends, relatives, private rentals): since Sept 21, 2026, China's National Immigration Administration rolled out nationwide online temporary residence registration. You or your host must submit it within 24 hours of arrival (or visit the nearest police station).",
              "非旅馆住宿（亲友家/私人短租）：自 2026 年 9 月 21 日起，国家移民管理局已在全国推广外国人临时住宿网上登记，入住后 24 小时内由本人或留宿人在线或到当地派出所完成登记。",
              "ホテル以外の滞在（友人・親戚宅、個人民泊）：2026年9月21日より、国家移民管理局の全国オンライン臨時宿泊登録が運用されています。到着後24時間以内に本人またはホストがオンライン（または最寄り派出所）で登録してください。",
              "비숙박업소 체류(지인 집·개인 단기임대): 2026년 9월 21일부터 국가이민관리국의 전국 온라인 임시숙박등록 서비스가 시행되었습니다. 도착 후 24시간 내에 본인 또는 호스트가 온라인이나 관할 파출소에서 등록해야 합니다."
            ),
            t4(
              "Save your hotel's Chinese name & address BEFORE leaving the airport: taxi drivers cannot read English hotel names. Use our Live Taxi Card tool to save a fullscreen Chinese address card.",
              "落地前务必存好酒店中文名与中文地址：中国出租车司机看不懂英文酒店名，直接用本站“实时出租车地址卡”存一份离线卡片。",
              "空港を出る前にホテルの中国語名・住所を必ず保存：タクシー運転手は英語のホテル名を読めません。当サイトの「タクシー用中国語住所カード」で全画面表示用に保存しておくとスムーズです。",
              "공항을 나서기 전 호텔 중국어 이름과 주소를 꼭 저장하세요: 중국 택시 기사는 영문 호텔명을 읽지 못합니다. 아래 '실시간 택시 주소 카드'로 전체화면 중국어 주소를 미리 저장해 두세요."
            ),
          ],
        },
        {
          type: "show",
          zh: "你好，我是外籍旅客，这是我的护照和预订确认单。请问可以办理入住登记吗？",
          pinyin: "Nǐ hǎo, wǒ shì wài jí lǚ kè, zhè shì wǒ de hù zhào hé yù dìng què rèn dān. Qǐng wèn kě yǐ bàn lǐ rù zhù dēng jì ma?",
          meaning: t4(
            "Hello, I am a foreign guest. Here is my passport and booking confirmation—may I check in?",
            "给酒店前台看的入住沟通卡（点击可全屏展示）",
            "こんにちは。外国人旅行者です。パスポートと予約確認書はこちらです。チェックイン手続きをお願いできますか？（タップで全画面表示）",
            "안녕하세요, 외국인 투숙객입니다. 여권과 예약 확인서입니다. 체크인 및 투숙 등록 부탁드립니다. (탭하여 전체화면 표시)"
          ),
        },
      ],
    },
    {
      id: "practical-hotel-tips",
      heading: t4(
        "6 China hotel quirks foreigners never expect",
        "6 个老外最意想不到的中国酒店细节",
        "知っておくと安心！中国ホテルの意外な6つの特徴",
        "외국인이 깜짝 놀라는 중국 호텔의 6가지 특징"
      ),
      blocks: [
        {
          type: "list",
          items: [
            t4(
              "Deposits & payment: many mid-to-upscale Chinese hotels ask for a refundable security deposit (¥200–500) at check-in via Alipay, WeChat Pay, Visa/Mastercard pre-authorization, or RMB cash. Ask for a receipt if paying cash.",
              "押金与支付：部分中高端酒店入住时会收取 200–500 元可退押金，支持支付宝/微信、外卡预授权或人民币现金（付现金请留好收据）。",
              "デポジット（保証金）：中〜高級ホテルではチェックイン時に200〜500元の返金可能な保証金を求められることがあります。アリペイ・WeChat Pay・Visa/Mastercardの仮押さえ、または人民元現金で支払い可能（現金時は領収書を保管）。",
              "보증금(디파짓) 결제: 중·고급 호텔은 체크인 시 200~500위안의 환불 가능한 보증금을 요구할 수 있습니다. 알리페이·위챗페이·해외카드 가승인 또는 현금으로 결제하며, 현금 납부 시 영수증을 꼭 챙기세요."
            ),
            t4(
              "Firm mattresses: Chinese hotels often have much firmer beds than US/European hotels. If it feels too hard, ask reception for an extra duvet/mattress topper (加床垫/多一床被子)—most 4–5★ hotels bring one free.",
              "床垫偏硬：不少国内酒店床垫比欧美偏硬；觉得太硬可以直接找前台免费加一条褥子或软枕头。",
              "硬めのマットレス：中国のホテルは欧米より硬めのベッドが多いです。硬すぎると感じたらフロントに「マットや掛け布団を追加してほしい（加床垫/多一床被子）」と頼めば、4〜5つ星ホテルならほぼ無料で対応してくれます。",
              "단단한 매트리스: 중국 호텔 침대는 서구권보다 훨씬 딱딱한 경우가 많습니다. 불편하면 프런트에 토퍼나 이불 추가(加床垫/多一床被子)를 요청하면 4~5성급 호텔 대부분이 무료로 제공해 줍니다."
            ),
            t4(
              "Free bottled water & electric kettle: almost every Chinese hotel gives 2+ free bottles of water daily (don't drink tap water) plus an electric kettle for tea/coffee.",
              "免费瓶装水与烧水壶：几乎所有中国酒店每天都会免费补充 2 瓶以上矿泉水（不要生饮自来水）并配电热水壶。",
              "無料ミネラルウォーター＆電気ケトル：ほぼ全てのホテルで毎日2本以上の無料ボトル水が補充され、電気ケトルも常備されています（水道水は生飲不可）。",
              "무료 생수 및 전기포트: 거의 모든 중국 호텔에서 매일 생수 2병 이상을 무료로 제공하며 전기포트가 비치되어 있습니다(수돗물 음용 금지)."
            ),
            t4(
              "South China winter heating (Dec–Feb): cities south of the Yangtze (Shanghai, Hangzhou, Chengdu, Guilin) have NO central heating—check that your room has heating air-conditioning (制热空调).",
              "南方冬季制热确认（12–2 月）：上海、杭州、成都、桂林等南方城市无集中供暖，订房时务必确认房间有制热空调。",
              "中国南部の冬の暖房（12〜2月）：上海・杭州・成都・桂林など長江以南は集中暖房がありません。冬の宿泊は必ず「暖房付きエアコン（制热空调）」の有無を確認しましょう。",
              "중국 남부 겨울 난방 주의(12~2월): 상하이·항저우·청두·구이린 등 양쯔강 이남 도시는 중앙난방이 없습니다. 겨울 예약 시 객실에 온풍 에어컨(制热空调)이 있는지 꼭 확인하세요."
            ),
            t4(
              "Free luggage storage & late-night check-in: 24-hour front desks are standard at Chinese chains (confirm in advance for boutique B&Bs), and hotels happily hold bags free before check-in or after check-out.",
              "免费寄存行李与深夜入住：正规连锁酒店均 24 小时有人值班（精品民宿需提前告知晚到时间），且普遍支持入住前/退房后免费寄存行李。",
              "無料荷物預かり＆深夜チェックイン：大手チェーンは24時間フロント対応が標準（小規模民宿は事前連絡必須）。チェックイン前・チェックアウト後の荷物預かりも基本無料です。",
              "무료 짐 보관 및 심야 체크인: 대형 체인은 24시간 프런트가 기본이며(소규모 민박은 사전 연락 필수), 체크인 전후 무료 짐 보관도 흔쾌히 해 줍니다."
            ),
            t4(
              "Delivery robots! Order food or pharmacy items via Meituan/Ele.me and a cute robot will ride the elevator straight to your hotel door and call your room phone when it arrives.",
              "外卖机器人送餐：用美团/饿了么点外卖或买药，绝大多数现代酒店会由机器人自动坐电梯送到房门口并拨打房间电话提醒开门。",
              "配膳ロボットが大活躍！美団（Meituan）や餓了麼（Ele.me）で出前や日用品を頼むと、ロボットがエレベーターに乗って部屋の前まで届け、客室電話で到着を知らせてくれます。",
              "배달 로봇 서비스! 메이퇀(Meituan)이나 어러머(Ele.me)로 음식이나 약을 주문하면 배달 로봇이 엘리베이터를 타고 객실 문 앞까지 배달한 뒤 객실 전화로 도착을 알려 줍니다."
            ),
          ],
        },
        { type: "tool", tool: "taxi-card" },
      ],
    },
    {
      id: "reddit-hotel-traps",
      heading: t4(
        "8 Real Hotel Traps Travelers Complain About Most (Photos, Windows, Smoke, Beds, AC & Noise)",
        "8 个外国游客最常吐槽的中国酒店真实大坑（照骗、假窗、烟味、硬床、锁空调与隔音）",
        "旅行者がよくハマる中国ホテルの8つの落とし穴（写真詐欺・内窓・タバコ臭・硬いベッド・空調ロック・騒音）",
        "여행자들이 가장 많이 겪는 중국 호텔 8가지 함정 (사진 보정·내창·담배 냄새·매트리스·냉난방·방음)"
      ),
      blocks: [
        {
          type: "list",
          items: [
            t4(
              "1. Heavily edited / AI-retouched listing photos: many budget and boutique listings use wide-angle, heavily brightened or AI-retouched promo shots that hide damp carpets, peeling wallpaper or moldy bathrooms. Fix: on Trip.com, ALWAYS tap 'Guest Upload / Real Guest Photos' (住客实拍) and sort reviews by 'Most Recent' before booking.",
              "1. 过度精修/AI 照骗陷阱：不少平价酒店和网红民宿的官方宣传图用了广角强滤镜甚至 AI 精修，到店才发现潮湿发霉、设施陈旧。避坑法：在 Trip.com 下单前，务必点开「住客实拍（Guest Upload）」并按「最新评价」筛选查看真实照片。",
              "1. 過度な加工・AI補正の「写真詐欺」：格安宿やブティックホテルは広角や強フィルターで湿気・カビ・古さを隠していることがあります。対策：Trip.comでは必ず「宿泊客の写真（Guest Upload）」を開き、口コミを「新着順」で確認しましょう。",
              "1. 과도한 보정·AI 사진 함정: 저가 호텔이나 감성 민박은 광각·과보정 사진으로 곰팡이나 노후 시설을 가리는 경우가 많습니다. 해결책: 트립닷컴에서 반드시 '투숙객 실제 사진(Guest Upload)'을 확인하고 후기를 '최신순'으로 정렬해 보세요."
            ),
            t4(
              "2. 'Partial window' / 'inner window' wordplay: budget rooms labeled 'Window (partial)' or 'Inner window' (内窗/假窗) often open onto an indoor hallway or a dark air shaft with zero daylight and bad ventilation. Always check the room specs for an exterior window (外窗) or pick a newer mid-range chain.",
              "2. “部分有窗/内窗”文字游戏：标着「内窗」或「部分有窗」的房型往往只对着室内走廊或漆黑天井，没有自然采光且通风差。订房时务必确认标明「外窗（Exterior window）」，或直接选新装修连锁酒店。",
              "2. 「一部窓あり・内窓」の落とし穴：「内窓（Inner window）」や「一部窓あり」は廊下や暗い吹き抜けに面しており、日当たりも換気も期待できません。予約時は必ず「外窓（Exterior window）」表記を確認しましょう。",
              "2. '부분 창문 / 내창' 말장난: '내창(内窗)'이나 '부분 창문' 객실은 실내 복도나 어두운 환기통을 향해 있어 채광과 환기가 전혀 안 됩니다. 예약 시 반드시 '외창(Exterior window)' 표기를 확인하거나 신축 체인 호텔을 고르세요."
            ),
            t4(
              "3. 'Non-smoking' rooms that still smell of smoke: older 2–3★ local hotels sometimes put an ashtray inside a 'non-smoking' room or share ventilation ducts with smoking floors. If smoke bothers you, book newer strict non-smoking chains like Atour (亚朵), Ji Hotel (全季), Orange Crystal (桔子水晶), or international 4–5★ brands—and inspect the room immediately upon check-in so reception can switch you if needed.",
              "3. “无烟房”仍有烟味或放着烟灰缸：部分老旧二三星酒店的所谓无烟房只是贴了标识，甚至通风管道串味。对烟味敏感请优先选严格控烟的新品牌——如亚朵（Atour）、全季（Ji Hotel）、桔子水晶或四五星国际连锁，且进门先闻一下，有烟味立刻找前台换房。",
              "3. 「禁煙ルーム」なのにタバコ臭い：古い2〜3つ星ホテルでは禁煙表示でも換気ダクトから臭いが流れたり灰皿が置かれていたりすることがあります。臭いに敏感な方は亜朶（Atour）・全季（Ji Hotel）・桔子水晶や外資系4〜5つ星を選び、入室直後に臭いがあればすぐ部屋変更を依頼しましょう。",
              "3. '금연 객실'인데 담배 냄새가 나는 경우: 오래된 2~3성급 로컬 호텔은 환기구를 통해 냄새가 넘어오기도 합니다. 냄새에 민감하다면 금연 관리가 철저한 아투어(Atour)·췐지(Ji Hotel)·오렌지 크리스탈이나 글로벌 4~5성급을 선택하고, 입실 직후 냄새가 나면 즉시 객실 변경을 요청하세요."
            ),
            t4(
              "4. Sky-high hotel laundry fees (¥280–440) & showers instead of bathtubs: 5-star hotel dry-cleaning/pressing lists can charge ¥280–440 for a few shirts and trousers. Smart hack: Chinese mid-range chains (Atour, Ji Hotel, Hampton by Hilton, Holiday Inn Express) almost ALL include a FREE 24-hour self-service laundry room with commercial washers, dryers and detergent! Also note: most standard rooms in China have walk-in showers rather than bathtubs—filter specifically for 'Bathtub' if you want one.",
              "4. 天价酒店洗衣费（¥280–440）与淋浴房为主：五星级酒店送洗几件衣裤动辄 ¥280–440。省钱妙招：中国主流中高端连锁（亚朵、全季、欢朋、智选假日等）几乎全配 24 小时「免费自助洗衣房」，商用滚筒洗烘一体机连洗衣液都免费！另外，国内绝大多数标间只有淋浴没有浴缸，想要浴缸需在筛选栏单独勾选。",
              "4. 高額なランドリー料金（280〜440元）＆基本シャワーのみ：5つ星ホテルのクリーニングはシャツ数枚で280〜440元かかりますが、亜朶・全季・ハンプトンなどの中級チェーンはほぼ全て24時間「無料コインランドリー（洗剤・乾燥機込み）」完備！なお一般客室はバスタブなしが多いため、湯船派は検索フィルターで指定を。",
              "4. 비싼 호텔 세탁비(280~440위안) & 욕조 없는 샤워부스: 5성급 호텔 세탁 서비스는 옷 몇 벌에 280~440위안이나 들지만, 아투어·췐지·햄튼 등 중국 중급 체인은 거의 대부분 24시간 '무료 셀프 세탁실(세제·건조기 포함)'을 갖추고 있습니다! 또한 일반 객실은 욕조 없이 샤워실만 있는 경우가 많으니 욕조가 필요하면 필터로 지정하세요."
            ),
            t4(
              "5. Rock-hard mattresses: local Chinese hotels overwhelmingly favor very firm beds that can feel like sleeping on a board if you are used to plush Western mattresses. Fix: ask the front desk for an extra comforter/duvet or mattress topper (加一条被子/褥子) to soften the bed—or book international 5-star chains (Marriott, Hyatt, IHG, Hilton) for guaranteed Western softness.",
              "5. 床垫硬如木板：中国本土酒店普遍偏好极硬的床垫，习惯欧美松软床垫的游客常睡得腰酸背痛。解法：入住后可直接让前台免费多送一床厚被子或加厚褥子垫在身下，或者直接订万豪、凯悦、洲际、希尔顿等国际五星连锁，床垫软硬度与欧美一致。",
              "5. 板のように硬いベッド：ローカルホテルは極端に硬いマットレスが多く、柔らかいベッドに慣れていると体が痛くなることも。フロントで追加の掛け布団や敷きパッド（加一条被子/褥子）を借りるか、マリオット・ハイアット・ヒルトン等の外資系を選べば安心です。",
              "5. 돌처럼 딱딱한 매트리스: 중국 로컬 호텔은 매우 단단한 침대를 선호합니다. 푹신한 침대에 익숙하다면 프런트에 이불이나 토퍼 추가(加一条被子/褥子)를 요청하거나, 메리어트·하얏트·힐튼 같은 글로벌 5성급 체인을 이용하세요."
            ),
            t4(
              "6. Wet bathrooms (splashing shower floors): compact city hotels often use a half-length glass partition or curtainless shower next to the toilet, so water splashes across the whole bathroom floor. This is completely normal in China—keep your clothes and towels hanging high, and use the complimentary plastic shower slippers.",
              "6. 开放式“湿卫生间”：不少紧凑型市区酒店的淋浴区只装了半截玻璃隔断，洗完澡水会溅到马桶旁和整个地面。这在国内非常普遍，洗澡前把换洗衣物挂高，并穿酒店提供的防滑塑料拖鞋即可。",
              "6. 床が濡れるオープンシャワー：都市部のコンパクトなホテルでは仕切りが半分だけでトイレ側まで水が跳ねる造りが一般的です。着替えやタオルは高い位置に掛け、備え付けの防水スリッパを使いましょう。",
              "6. 물이 튀는 개방형 욕실: 도심 소형 호텔은 샤워부스 유리 칸막이가 절반만 있어 변기 쪽까지 물이 튀는 구조가 흔합니다. 옷과 수건은 높은 곳에 걸어두고 객실에 비치된 욕실용 슬리퍼를 신으세요."
            ),
            t4(
              "7. Shoulder-season central AC lockout (spring & autumn): in March–May and September–November, many Chinese hotels lock their building-wide central HVAC into heat-only or cool-only mode—turning the thermostat down just blows warm fan air. Fix: pick Atour (亚朵) or international chains with independent in-room AC units, or check recent Trip.com reviews for AC mentions before booking.",
              "7. 春秋换季“中央空调锁死”：3–5 月和 9–11 月换季期间，很多酒店大楼会把中央空调统一锁死在“只制热”或“只制冷”模式，房间面板调低温度也只吹风不制冷。避坑法：优先选配备独立分体空调的亚朵或国际连锁，下单前顺手翻一下近一个月的住客差评是否提到空调问题。",
              "7. 春・秋の中央空調ロック：3〜5月や9〜11月は建物全体が暖房固定・冷房固定になり、温度を下げても送風しか出ないホテルが少なくありません。個別空調の亜朶や外資系を選ぶか、直近1か月の口コミで空調の評判をチェックしておくと安心です。",
              "7. 환절기 중앙 냉난방 고정(봄·가을): 3~5월과 9~11월에는 건물 전체 중앙 공조가 난방 또는 냉방으로 고정되어 온도 조절이 안 되는 경우가 많습니다. 개별 에어컨이 있는 아투어나 글로벌 체인을 고르거나, 최근 한 달 후기에 에어컨 불만이 없는지 확인하세요."
            ),
            t4(
              "8. Noise & paper-thin walls: older or budget city hotels often transmit hallway chatter, slamming doors, and street traffic straight into your room. Fix: search Trip.com reviews for 'noise' or 'loud', request a high-floor room away from elevators at check-in, and prioritize newer Atour or Ji Hotel (全季) branches with double-glazed windows.",
              "8. 隔音差与走廊噪音：老旧酒店或低价房的门缝和墙体隔音普遍较弱，走廊说话和关门声听得一清二楚。避坑法：下单前在 Trip.com 评论区搜“noise / loud / 隔音”，办理入住时主动要远离电梯的高楼层安静房，并优先选配双层隔音玻璃的新版亚朵或全季。",
              "8. 防音性の低さと廊下の騒音：築年数の古い格安ホテルは廊下の話し声やドアの開閉音が響きやすいです。予約前に口コミで「防音」「騒音」を検索し、チェックイン時にエレベーターから離れた高層階をリクエストしましょう。二重窓を備えた新しい亜朶・全季もおすすめです。",
              "8. 취약한 방음과 복도 소음: 오래된 저가 호텔은 복도 말소리와 문 닫는 소리가 그대로 들립니다. 예약 전 트립닷컴 후기에서 '소음/방음'을 검색하고, 체크인 시 엘리베이터에서 먼 고층 객실을 요청하세요. 이중창을 갖춘 신축 아투어·췐지도 방음이 우수합니다."
            ),
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: t4(
            "Pro booking checklist on Trip.com",
            "Trip.com 选房 10 秒防踩雷口诀",
            "Trip.comでハズレを引かない10秒チェックリスト",
            "트립닷컴(Trip.com) 실패 없는 10초 호텔 필터링 공식"
          ),
          text: t4(
            "Filter by: Rating ≥ 4.6 + Opened/Renovated ≥ 2021 + Self-service laundry + Exterior window — then check 5 recent Guest Upload photos. You will get clean, modern, smoke-free rooms at half the price of Western hotels.",
            "勾选：评分 ≥ 4.6 + 2021 年后开业/翻新 + 自助洗衣房 + 外窗，再翻 5 张最新「住客实拍」——用欧美一半的价格就能住到极度干净现代的无烟好房。",
            "「評価4.6以上＋2021年以降開業/改装＋コインランドリー＋外窓」で絞り込み、最新の宿泊客写真を5枚チェックするだけ。欧米の半額ほどで清潔・モダンな禁煙ホテルが見つかります。",
            "평점 4.6 이상 + 2021년 이후 개업/리모델링 + 셀프 세탁실 + 외창으로 필터링한 뒤 최신 투숙객 실사 5장만 확인하세요. 서구권 절반 가격으로 깔끔한 최신 금연 호텔을 잡을 수 있습니다."
          ),
        },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "Can foreigners stay in any hotel in China in 2026?",
        "2026 年外国人可以在中国住任意酒店吗？",
        "2026年、外国人は中国のどのホテルにも泊まれますか？",
        "2026년 외국인은 중국의 모든 호텔에 투숙할 수 있나요?"
      ),
      a: t4(
        "Officially, hotels are encouraged not to refuse foreign guests, and almost all 3–5 star hotels and major chains welcome foreigners. However, some tiny budget inns still lack passport registration setup—booking on Trip.com or confirming in advance avoids any late-night surprises.",
        "政策层面鼓励酒店接待外宾，绝大多数三星及以上酒店和连锁品牌都完全欢迎外籍旅客。但极少数小型低价旅馆仍缺护照登记设备，通过 Trip.com 预订或提前确认可 100% 避坑。",
        "中〜高級ホテルや大手チェーンはほぼ全て外国人歓迎ですが、一部の小規模格安宿はパスポート登録端末が未整備なことがあります。Trip.comでの予約が最も確実です。",
        "대부분의 중·고급 호텔과 대형 체인은 외국인을 환영하지만, 일부 소규모 저가 숙소는 여권 등록 시스템이 미비할 수 있어 Trip.com 예약이 가장 안전합니다."
      ),
    },
    {
      q: t4(
        "Do I need a Chinese (+86) phone number to book a hotel in China?",
        "在中国订酒店需要中国 +86 手机号吗？",
        "中国のホテル予約に中国の電話番号（+86）は必要ですか？",
        "중국 호텔 예약 시 중국 휴대폰 번호(+86)가 필요한가요?"
      ),
      a: t4(
        "No. You can book with your foreign phone number and email on Trip.com, Booking.com or international chain apps.",
        "不需要。在 Trip.com、Booking.com 或国际酒店集团 App 上直接用你的境外手机号和邮箱即可预订。",
        "不要です。Trip.comやBooking.comなどで日本・海外の電話番号とメールアドレスのまま予約できます。",
        "필요 없습니다. Trip.com, Booking.com 등에서 해외 휴대폰 번호와 이메일로 바로 예약할 수 있습니다."
      ),
    },
    {
      q: t4(
        "What if my international flight lands at 2:00 AM — can I still check in?",
        "如果我的国际航班凌晨 2 点才落地，酒店还能办理入住吗？",
        "深夜2時に到着する便でもホテルにチェックインできますか？",
        "새벽 2시에 도착하는 항공편인데 체크인이 가능한가요?"
      ),
      a: t4(
        "Yes at standard hotels and chains (24/7 front desk), as long as you notify the hotel of your late arrival time in your booking notes so they don't mark you as a no-show. For small boutique guesthouses, always confirm late check-in beforehand.",
        "正规酒店和连锁品牌均 24 小时前台值班，只需在订单备注中注明“深夜抵达保留房间”以免被判未到取消。小型特色民宿则务必提前联系确认晚到接待。",
        "大手チェーンや一般ホテルは24時間フロント対応ですが、ノーショー扱いにならないよう予約時の備考で深夜到着を必ず伝えておきましょう。",
        "일반 호텔과 체인은 24시간 프런트를 운영하지만 노쇼(No-show) 취소를 막기 위해 예약 메모에 심야 도착 예정 시각을 꼭 남겨두세요."
      ),
    },
    {
      q: t4(
        "Can I book a hotel for 2 adults and a child in one room?",
        "一家三口（两大一小）可以住中国酒店的一间房吗？",
        "大人2名＋子供1名で同じ部屋に泊まれますか？",
        "성인 2명과 어린이 1명이 한 객실에 함께 묵을 수 있나요?"
      ),
      a: t4(
        "Usually yes if the child shares existing bedding (check each hotel's child age policy on Trip.com, often free under 12). Remember that every guest—including children—must show their physical passport at check-in for police registration.",
        "通常可以（各酒店对免费同住儿童的年龄规定不同，多为 12 岁以下不加床免费，下单时看房型说明）。注意包括儿童在内的每位入住人都必须出示护照原件登记。",
        "添い寝無料（多くは12歳未満）のホテルが一般的です。ただし子供も含め宿泊者全員のパスポート原本の提示が必要です。",
        "기존 침대 공유 조건으로 무료 투숙(보통 만 12세 미만) 가능한 곳이 많습니다. 단, 어린이를 포함한 모든 투숙객의 여권 원본을 제시해야 합니다."
      ),
    },
  ],
  related: ["safety-health", "arrival-immigration", "alipay-wechat-pay", "when-to-go"],
};

export default guide;
