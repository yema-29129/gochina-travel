"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Bike,
  Car,
  CheckCircle2,
  ExternalLink,
  Maximize2,
  ShieldAlert,
  TrainFront,
  X,
  Zap,
} from "lucide-react";
import { Lang, t4, tx } from "@/lib/i18n";

/* =========================================================================
 * 1. CITY TRANSPORT: 4-Column At-a-Glance Cheat Sheet
 * ========================================================================= */
export function CityTransportHub({ lang }: { lang: Lang }) {
  const cards = [
    {
      Icon: TrainFront,
      title: t4("Metro / Subway", "城市地铁", "地下鉄・メトロ", "도시 지하철"),
      price: t4(
        "$0.30 – $1.40 (¥2–10)",
        "¥2–10 (约 $0.30–$1.40)",
        "¥2〜10（約$0.30〜$1.40）",
        "¥2~10 (약 $0.30~$1.40)",
      ),
      stars: "★★★★★",
      enLabel: t4("English signs & audio", "全英文站名与报站", "英語表記・車内アナウンス完備", "영문 표지판 및 안내방송 완비"),
      best: t4("Best for rush hour & airports", "高峰期与跨区首选", "渋滞時間帯や空港アクセスに最適", "출퇴근 시간대 및 공항 이동 최적"),
    },
    {
      Icon: Car,
      title: t4("DiDi (Inside Alipay)", "支付宝内叫滴滴", "DiDi（Alipay内配車）", "디디 (알리페이 내 호출)"),
      price: t4(
        "$2.50 – $8.00 (¥18–58)",
        "¥18–58 (约 $2.50–$8.00)",
        "¥18〜58（約$2.50〜$8.00）",
        "¥18~58 (약 $2.50~$8.00)",
      ),
      stars: "★★★★★",
      enLabel: t4(
        "100% English + auto-translate",
        "全英文 + 自动翻译对话",
        "英語UI＆チャット自動翻訳付き",
        "영문 UI + 기사 채팅 자동 번역",
      ),
      best: t4("Best door-to-door w/ bags", "带行李门到门首选", "荷物が多い時のドアツードア移動に最適", "짐이 많을 때 문 앞까지 이동 최적"),
    },
    {
      Icon: Car,
      title: t4("Street Taxi", "路边出租车", "流しのタクシー", "길거리 일반 택시"),
      price: t4(
        "Metered ~$2.50+ (¥14+)",
        "打表起步 ¥14+ (约 $2+)",
        "初乗り ¥14〜（約$2〜）",
        "기본요금 ¥14~ (약 $2~)",
      ),
      stars: "★☆☆☆☆",
      enLabel: t4(
        "Mandarin only — show card",
        "司机多不讲英文，须看卡",
        "中国語のみ（下の住所カード提示）",
        "중국어만 가능 (아래 주소 카드 제시)",
      ),
      best: t4("Backup only (accepts cash)", "备用方案（仍收现金）", "予備手段として（現金払い可）", "비상용 수단 (현금 결제 가능)"),
    },
    {
      Icon: Bike,
      title: t4("Shared Bike", "共享单车", "シェアサイクル", "공유 자전거"),
      price: t4(
        "~$0.25 / 30 min (¥1.5)",
        "¥1.5 / 30 分钟 (约 $0.25)",
        "¥1.5 / 30分（約$0.25）",
        "¥1.5 / 30분 (약 $0.25)",
      ),
      stars: "★★★★☆",
      enLabel: t4(
        "Scan via Alipay (HelloBike)",
        "支付宝直接扫码（哈啰）",
        "AlipayでQRスキャン（ハローバイク）",
        "알리페이로 QR 스캔 (하뤄바이크)",
      ),
      best: t4("Best for 1–3 km short hops", "1–3 公里短途接驳神器", "1〜3 kmのちょい乗りに超便利", "1~3 km 단거리 이동에 초간편"),
    },
  ];

  return (
    <div className="my-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((c, idx) => (
        <div key={idx} className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center gap-2 text-slate-900">
            <c.Icon className="h-4 w-4 text-slate-700" />
            <span className="text-sm font-bold">{tx(c.title, lang)}</span>
          </div>
          <div className="mt-2 text-sm font-extrabold text-slate-900">{tx(c.price, lang)}</div>
          <div className="mt-1.5 text-xs font-semibold text-amber-500">{c.stars}</div>
          <div className="mt-0.5 text-xs text-slate-600">{tx(c.enLabel, lang)}</div>
          <div className="mt-2.5 border-t border-slate-100 pt-2 text-[11px] font-medium text-slate-500">
            {tx(c.best, lang)}
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
 * 2. MAPS: iPhone vs Android Device Switcher Tabs
 * ========================================================================= */
export function MapDeviceSwitcher({ lang }: { lang: Lang }) {
  const [os, setOs] = useState<"ios" | "android">("ios");

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setOs("ios")}
          className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-bold transition ${
            os === "ios"
              ? "border-slate-900 bg-slate-900 text-white"
              : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
          }`}
        >
          🍎{" "}
          {tx(
            t4(
              "I use an iPhone (iOS)",
              "我用 iPhone（苹果手机）",
              "iPhone（iOS）を使っている",
              "아이폰 (iOS) 사용자",
            ),
            lang,
          )}
        </button>
        <button
          type="button"
          onClick={() => setOs("android")}
          className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-bold transition ${
            os === "android"
              ? "border-slate-900 bg-slate-900 text-white"
              : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
          }`}
        >
          🤖{" "}
          {tx(
            t4(
              "I use Android (or want local reviews)",
              "我用安卓手机（或想看本地评价）",
              "Android（または現地口コミも見たい）",
              "안드로이드 (또는 현지 리뷰도 보고 싶을 때)",
            ),
            lang,
          )}
        </button>
      </div>

      {os === "ios" ? (
        <div className="mt-4 rounded-xl border border-emerald-200 border-l-4 border-l-emerald-600 bg-emerald-50/40 p-4 text-sm text-slate-700">
          <div className="font-bold text-slate-900">
            ✅{" "}
            {tx(
              t4(
                "Zero setup needed! Just use Apple Maps.",
                "零配置！直接用系统自带的 Apple Maps（苹果地图）。",
                "設定不要！標準のAppleマップをそのまま使えます。",
                "별도 설정 불필요! 기본 Apple 지도(Apple Maps)를 바로 쓰세요.",
              ),
              lang,
            )}
          </div>
          <p className="mt-1.5 leading-relaxed">
            {tx(
              t4(
                "The moment your iPhone lands in Mainland China, Apple Maps automatically switches to accurate AutoNavi (AMap) data — with 100% English street names, exact subway exit letters (e.g. Exit B2), live bus arrivals, and zero GPS offset.",
                "你的 iPhone 一落地中国大陆，自带的苹果地图就会自动切换为高德（AMap）精准底层数据——全英文路名、精确到地铁几号出口（如 B2 口）、实时公交到站，完全零偏移。",
                "中国本土に到着すると、iPhone標準のAppleマップが自動的に高精度な高徳地図（AMap）データへ切り替わります。GPSのズレもなく、地下鉄の出口番号（B2出口など）やバスのリアルタイム到着時刻まで日本語・英語で確認できます。",
                "중국 본토에 도착하는 즉시 아이폰 기본 Apple 지도가 정확한 고덕지도(AMap) 데이터로 자동 전환됩니다. GPS 오차 없이 지하철 출구 번호(예: B2 출구)와 실시간 버스 도착 정보까지 한국어·영어로 정확하게 안내해 줍니다.",
              ),
              lang,
            )}
          </p>
        </div>
      ) : (
        <div className="mt-4 grid gap-4 md:grid-cols-[1fr_230px] md:items-center">
          <div>
            <ol className="relative space-y-3 border-l-2 border-slate-200 pl-5 text-sm text-slate-700">
              {[
                t4(
                  "Install AMap Global (高德地图) from Google Play BEFORE flying to China.",
                  "出发前在 Google Play 提前装好 AMap Global（高德地图国际版）。",
                  "渡航前にGoogle Playから「AMap Global（高徳地図）」をインストール。",
                  "출국 전 Google Play에서 AMap Global(고덕지도)을 미리 설치하세요.",
                ),
                t4(
                  "Open Settings → Language → select English (100% English UI & voice).",
                  "打开设置 → 语言 → 切换为 English（全英文界面与语音播报）。",
                  "設定 → 言語から「English」を選択（メニューも音声案内も英語化）。",
                  "설정 → 언어에서 English 선택 (전체 영문 UI 및 음성 안내 지원).",
                ),
                t4(
                  "Download offline maps for Beijing, Shanghai, Xi'an, etc. on hotel Wi-Fi.",
                  "在 Wi-Fi 下提前下载北京、上海、西安等目标城市的离线地图。",
                  "Wi-Fi環境で北京・上海・西安など訪問都市のオフライン地図を事前ダウンロード。",
                  "와이파이 환경에서 베이징·상하이·시안 등 방문 도시 오프라인 지도를 미리 다운로드하세요.",
                ),
                t4(
                  "Pro tip: paste the Chinese name from Trip.com for 100% pinpoint accuracy.",
                  "进阶技巧：直接从 Trip.com 复制景点/酒店中文名粘贴搜索，最精准。",
                  "裏ワザ：Trip.comからホテルや観光地の中国語名をコピペ検索すると最も正確です。",
                  "꿀팁: Trip.com에서 호텔·명소의 중국어 이름을 복사해 붙여넣어 검색하면 가장 정확합니다.",
                ),
              ].map((step, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[29px] top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-[11px] font-bold text-white">
                    {i + 1}
                  </span>
                  <span>{tx(step, lang)}</span>
                </li>
              ))}
            </ol>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href="https://play.google.com/store/apps/details?id=com.autonavi.minimap"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-red-600"
              >
                {tx(
                  t4(
                    "Download AMap on Google Play",
                    "去 Google Play 下载高德地图",
                    "Google PlayでAMapをダウンロード",
                    "Google Play에서 고덕지도 다운로드",
                  ),
                  lang,
                )}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://apps.apple.com/us/app/id461703208"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                {tx(
                  t4("App Store (iOS)", "App Store (iOS 版)", "App Store（iOS版）", "App Store (iOS)"),
                  lang,
                )}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-900 p-3.5 text-xs text-white">
            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span>AMap Global</span>
              <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-emerald-300">English ON</span>
            </div>
            <div className="mt-2.5 rounded-lg bg-slate-800 px-2.5 py-2 text-[11px] text-slate-200">
              🔍 The Bund / 外滩
            </div>
            <div className="mt-2 space-y-1.5 text-[11px]">
              <div className="rounded bg-blue-600/30 px-2 py-1 text-blue-200">🚇 Line 2 → East Nanjing Rd</div>
              <div className="rounded bg-slate-800 px-2 py-1 text-slate-300">🚪 Take Exit 2 · Walk 8 min (600 m / 0.37 mi)</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * 3. METRO: Two Ways to Ride (Side-by-Side Split Card)
 * ========================================================================= */
export function MetroSplitCard({ lang }: { lang: Lang }) {
  return (
    <div className="my-5 space-y-3">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="rounded bg-slate-900 px-2 py-0.5 text-[11px] font-bold text-white">
            {tx(
              t4(
                "OPTION A · Easiest (Tap & Go)",
                "方式 A · 最省事（直接拍卡）",
                "方法 A · 一番簡単（クレカタッチ乗車）",
                "방법 A · 가장 간편 (카드 태그 승차)",
              ),
              lang,
            )}
          </span>
          <h3 className="mt-2 text-base font-bold text-slate-900">
            {tx(
              t4(
                "Tap Contactless Visa / Mastercard / Amex / JCB",
                "直接拍境外 Visa / Mastercard / Amex / JCB",
                "海外発行 Visa / Mastercard / Amex / JCB でタッチ乗車",
                "해외 Visa / Mastercard / Amex / JCB 컨택리스 태그",
              ),
              lang,
            )}
          </h3>
          <p className="mt-1.5 text-xs font-semibold text-slate-800">
            {tx(
              t4(
                "Complete list of Chinese cities supporting direct foreign-card metro tap (2026):",
                "2026 年中国支持地铁闸机直接拍境外外卡的城市全清单：",
                "2026年現在、地下鉄改札で海外クレカのタッチ決済に対応している中国都市一覧：",
                "2026년 기준 지하철 개찰구 해외카드 직접 태그 지원 중국 도시 전체 목록:",
              ),
              lang,
            )}
          </p>
          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700">
            <li>
              <strong className="text-emerald-700">
                ✅ {tx(t4("Beijing:", "北京：", "北京：", "베이징:"), lang)}
              </strong>{" "}
              {tx(
                t4(
                  "Full network (all subway lines + Capital & Daxing Airport Express)",
                  "全路网所有地铁线 + 首都/大兴机场线（Visa/MC/JCB/Amex）",
                  "全路線対応（地下鉄全線＋首都・大興空港線／Visa・MC・JCB・Amex）",
                  "전 노선 지원 (지하철 전 노선 + 서우두·다싱 공항철도 / Visa·MC·JCB·Amex)",
                ),
                lang,
              )}
            </li>
            <li>
              <strong className="text-emerald-700">
                ✅ {tx(t4("Shanghai:", "上海：", "上海：", "상하이:"), lang)}
              </strong>{" "}
              {tx(
                t4(
                  "Full network (all metro lines + Maglev ¥40 / ~$5.50 w/ flight ticket)",
                  "全路网所有地铁线 + 磁悬浮（凭机票 ¥40 / 约 $5.50）",
                  "全路線対応（地下鉄全線＋リニアは航空券提示で¥40／約$5.50）",
                  "전 노선 지원 (지하철 전 노선 + 자기부상열차 항공권 제시 시 ¥40 / 약 $5.50)",
                ),
                lang,
              )}
            </li>
            <li>
              <strong className="text-emerald-700">
                ✅ {tx(t4("Guangzhou:", "广州：", "広州：", "광저우:"), lang)}
              </strong>{" "}
              {tx(
                t4(
                  "Full network (all metro lines, Visa/MC/Amex/JCB)",
                  "全路网所有地铁线（支持 Visa/MC/Amex/JCB）",
                  "全路線対応（地下鉄全線／Visa・MC・Amex・JCB）",
                  "전 노선 지원 (지하철 전 노선, Visa/MC/Amex/JCB)",
                ),
                lang,
              )}
            </li>
            <li>
              <strong className="text-emerald-700">
                ✅ {tx(t4("Shenzhen:", "深圳：", "深圳：", "선전:"), lang)}
              </strong>{" "}
              {tx(
                t4(
                  "Full network (all metro lines, Visa/MC/Amex/JCB)",
                  "全路网所有地铁线（支持 Visa/MC/Amex/JCB）",
                  "全路線対応（地下鉄全線／Visa・MC・Amex・JCB）",
                  "전 노선 지원 (지하철 전 노선, Visa/MC/Amex/JCB)",
                ),
                lang,
              )}
            </li>
            <li>
              <strong className="text-emerald-700">
                ✅ {tx(t4("Hong Kong (MTR):", "香港（港铁 MTR）：", "香港（MTR）：", "홍콩 (MTR):"), lang)}
              </strong>{" "}
              {tx(
                t4(
                  "Full network at light-blue contactless gates (Visa/MC/Amex)",
                  "全路网浅蓝色感应闸机（支持 Visa/MC/Amex）",
                  "全駅の水色タッチ決済専用改札で対応（Visa・MC・Amex）",
                  "전 노선 하늘색 컨택리스 개찰구 지원 (Visa/MC/Amex)",
                ),
                lang,
              )}
            </li>
            <li className="text-slate-500">
              <strong>
                ⚠️{" "}
                {tx(
                  t4(
                    "Other cities (Xi'an, Chengdu, Chongqing, Hangzhou, etc.):",
                    "其他城市（西安、成都、重庆、杭州、苏州、昆明等）：",
                    "その他の都市（西安・成都・重慶・杭州・蘇州・昆明など）：",
                    "기타 도시 (시안·청두·충칭·항저우·쑤저우·쿤밍 등):",
                  ),
                  lang,
                )}
              </strong>{" "}
              {tx(
                t4(
                  "Not yet network-wide at turnstiles → use Option B (Alipay Transport QR)!",
                  "尚未全线普及拍外卡 → 直接用右侧方式 B（支付宝乘车码）100% 通用！",
                  "改札タッチ未普及のため、右の方法B（Alipay乗車QR）を使えば全国100%乗れます！",
                  "아직 전 노선 카드 태그 미지원 → 오른쪽 방법 B(알리페이 교통 QR)를 쓰면 전국 100% 이용 가능!",
                ),
                lang,
              )}
            </li>
          </ul>
          <p className="mt-2 rounded-md bg-slate-50 px-2.5 py-1.5 text-[11px] text-slate-600">
            {tx(
              t4(
                "Rule: Always tap IN and tap OUT with the exact same physical card or Apple/Google Pay device.",
                "注意：进出站必须使用同一张实体卡或同一台手机 Apple Pay 拍闸，不可混用。",
                "ルール：入場時と出場時は必ず同じ実物カードまたは同じスマホ（Apple/Google Pay）をタッチしてください。",
                "주의: 승차와 하차 시 반드시 동일한 실물 카드 또는 동일한 스마트폰(Apple/Google Pay)으로 태그해야 합니다.",
              ),
              lang,
            )}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="rounded bg-blue-600 px-2 py-0.5 text-[11px] font-bold text-white">
            {tx(
              t4("OPTION B · Works Everywhere", "方式 B · 全国通用", "方法 B · 中国全国対応", "방법 B · 중국 전역 사용"),
              lang,
            )}
          </span>
          <h3 className="mt-2 text-base font-bold text-slate-900">
            {tx(
              t4(
                "Alipay Transport QR Code",
                "支付宝「出行 / Transport」乘车码",
                "Alipay「Transport（出行）」乗車QRコード",
                "알리페이 'Transport(교통)' QR코드",
              ),
              lang,
            )}
          </h3>
          <ol className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-600">
            <li>
              1.{" "}
              {tx(
                t4(
                  "Open Alipay → tap [Transport] on the top bar.",
                  "打开支付宝首页 → 点击顶部 [Transport / 出行]。",
                  "Alipayを開き、上部メニューの［Transport（出行）］をタップ。",
                  "알리페이 홈 화면 상단의 [Transport(교통)] 탭 클릭.",
                ),
                lang,
              )}
            </li>
            <li>
              2.{" "}
              {tx(
                t4(
                  "Select your city & tap [Get Now] (takes 10 seconds).",
                  "选择当前城市 → 10 秒免费领通地铁乘车码。",
                  "滞在都市を選び［Get Now］で無料発行（約10秒）。",
                  "현재 도시 선택 후 [Get Now]를 눌러 10초 만에 무료 발급.",
                ),
                lang,
              )}
            </li>
            <li>
              3.{" "}
              {tx(
                t4(
                  "Scan QR entering & exiting — typical ride is ¥2–10 (~$0.30–$1.40).",
                  "进出站各扫一次自动扣费，单程一般 ¥2–10（约 $0.30–$1.40）。",
                  "入出場時に改札でQRをかざすだけ。運賃は1回¥2〜10（約$0.30〜$1.40）。",
                  "승하차 시 QR 스캔으로 자동 결제되며, 1회 요금은 보통 ¥2~10(약 $0.30~$1.40)입니다.",
                ),
                lang,
              )}
            </li>
          </ol>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 border-l-4 border-l-sky-500 bg-white px-4 py-3 text-xs leading-relaxed text-slate-700">
        <strong className="text-slate-900">
          💡{" "}
          {tx(
            t4(
              "Mandatory Metro Bag Check (All Bags Must Go Through X-Ray):",
              "地铁必过安检提醒（所有随身行李均须过机）：",
              "地下鉄の手荷物X線検査（すべてのバッグが対象）：",
              "지하철 필수 보안검색 안내 (모든 가방 X-Ray 통과):",
            ),
            lang,
          )}
        </strong>{" "}
        {tx(
          t4(
            "Before entering ANY Chinese subway station, you MUST place ALL bags — suitcases, backpacks, tote bags, handbags, and even small purses — onto the X-ray conveyor belt for a 10-second scan. Carrying water, tea, or coffee? Security will ask you to take a sip (or put the bottle on a liquid scanner). Aerosol sunscreen sprays over 150 ml (5 fl oz) and pocket knives are not allowed.",
            "进入中国任何地铁站前，都必须将您随身携带的所有行李——包括拉杆箱、双肩包、手提袋甚至小挎包——全部放到 X 光安检机传送带上接受约 10 秒钟的扫描检查。如携带水、茶或咖啡，安检员会请您当场喝一口（或将瓶子放进液体检测仪）；超过 150 ml（5 盎司）的防晒喷雾及刀具不可携带。",
            "中国の地下鉄では改札に入る前、スーツケース・リュック・トートバッグ・小さなショルダーバッグまで「すべての手荷物」をX線検査機に通す必要があります（約10秒）。水やお茶・コーヒーを持つ場合は係員の前で一口飲むか液体検査機に載せます。150 ml超のスプレー缶や刃物類は持ち込み禁止です。",
            "중국 모든 지하철역 입장 전에는 캐리어·백팩·에코백은 물론 작은 크로스백까지 모든 가방을 X-Ray 보안검색대에 올려야 합니다(약 10초 소요). 물·차·커피를 들고 있다면 보안요원 앞에서 한 모금 마시거나 액체 검사기에 올려야 하며, 150 ml 초과 스프레이나 칼류는 반입 금지입니다.",
          ),
          lang,
        )}
      </div>
    </div>
  );
}

/* =========================================================================
 * 4. DIDI IN ALIPAY: Compact Timeline + Right Visual UI Callout
 * ========================================================================= */
export function DidiTimelineMockup({ lang }: { lang: Lang }) {
  return (
    <div className="my-5 grid gap-5 rounded-xl border border-slate-200 bg-white p-5 md:grid-cols-[1fr_240px] md:items-center">
      <div>
        <ol className="relative space-y-3.5 border-l-2 border-slate-200 pl-5 text-sm text-slate-700">
          {[
            t4(
              "Download Alipay & link your Visa/Mastercard before flying, then tap [DiDi Travel] right on the home screen (no separate app or +86 number needed).",
              "先下载支付宝并绑定外卡，打开支付宝首页 → 直接点 [DiDi Travel / 滴滴出行]（无需下载独立 App，也无需 +86 手机号）。",
              "渡航前にAlipayへ海外クレカを登録しておき、ホーム画面の［DiDi Travel（滴滴出行）］をタップ（別アプリや中国+86番号は不要）。",
              "출국 전 알리페이에 해외카드를 등록한 뒤 홈 화면에서 [DiDi Travel]을 바로 누르세요 (별도 앱·중국 +86 번호 불필요).",
            ),
            t4(
              "Type your destination in English (or paste the Chinese hotel address for 100% accuracy).",
              "用英文输入目的地（粘贴酒店中文地址定位最精准）。",
              "目的地を英語で入力（ホテルの中国語住所をコピペするとピン位置が最も正確）。",
              "목적지를 영어로 입력하거나 호텔 중국어 주소를 붙여넣으면 위치가 가장 정확합니다.",
            ),
            t4(
              "Pick Express (~$3–$7 / ¥20–50) or Premier 6-Seater if you have 2+ large suitcases.",
              "选 Express 快车（市区约 $3–$7 / ¥20–50）；若带 2 件以上大行李箱请选 6 座车。",
              "通常はExpress（市内約¥20〜50／$3〜$7）、大きなスーツケースが2個以上なら6人乗り（6-Seater）を選択。",
              "일반 이동은 Express(시내 약 ¥20~50 / $3~$7), 큰 캐리어가 2개 이상이면 6인승(6-Seater)을 선택하세요.",
            ),
            t4(
              "Match the license plate, give the last 4 digits of your phone number, and pay automatically via Alipay.",
              "核对车牌上车，报手机号后 4 位（司机发中文消息会自动翻译成英文），下车支付宝自动扣款。",
              "ナンバープレートを確認して乗車し、電話番号の下4桁を伝えて出発。降車時はAlipayで自動決済されます。",
              "차량 번호판을 확인해 탑승한 뒤 휴대폰 번호 뒷 4자리를 말하면 출발하며, 하차 시 알리페이로 자동 결제됩니다.",
            ),
          ].map((step, i) => (
            <li key={i} className="relative">
              <span className="absolute -left-[29px] top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-[11px] font-bold text-white">
                {i + 1}
              </span>
              <span className="leading-relaxed">{tx(step, lang)}</span>
            </li>
          ))}
        </ol>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <a
            href="https://apps.apple.com/us/app/alipay-simplify-your-life/id333206289"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1677FF] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#0958D9]"
          >
            {tx(
              t4(
                "Download Alipay (iOS)",
                "App Store 下载支付宝",
                "Alipayをダウンロード（iOS）",
                "알리페이 다운로드 (iOS)",
              ),
              lang,
            )}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=com.eg.android.AlipayGphone"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
          >
            {tx(
              t4(
                "Download Alipay (Google Play)",
                "Google Play 下载支付宝",
                "Alipayをダウンロード（Android）",
                "알리페이 다운로드 (Google Play)",
              ),
              lang,
            )}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={`/${lang}/tools/payment-fee-calculator`}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            {tx(
              t4(
                "Alipay Card Setup Tutorial →",
                "查看支付宝绑卡图解 →",
                "Alipayカード登録ガイドを見る →",
                "알리페이 카드 등록 가이드 →",
              ),
              lang,
            )}
          </a>
        </div>
      </div>

      <div className="rounded-2xl border-4 border-slate-900 bg-slate-50 p-3 text-xs shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
          <span className="font-bold text-slate-900">Alipay · DiDi</span>
          <span className="rounded bg-orange-100 px-1.5 py-0.5 text-[10px] font-bold text-orange-700">English UI</span>
        </div>
        <div className="mt-2.5 space-y-2">
          <div className="rounded-lg bg-white p-2 shadow-xs">
            <div className="text-[10px] text-slate-400">Pickup → Drop-off</div>
            <div className="font-semibold text-slate-900">📍 The Bund · ¥28 (~$3.90)</div>
          </div>
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-2 text-[11px] text-blue-950">
            <div className="font-bold">💬 Auto-Translated Chat</div>
            <div className="mt-0.5 text-slate-600">“我在正门等你” → “I am waiting at the main entrance”</div>
          </div>
          <div className="rounded-lg bg-slate-900 py-1.5 text-center text-[11px] font-bold text-white">
            Confirm DiDi Express
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
 * 5. LIVE INTERACTIVE TAXI ADDRESS CARD (No dead "______" blanks!)
 * ========================================================================= */
export function LiveTaxiCard({ lang }: { lang: Lang }) {
  const [address, setAddress] = useState("上海外滩华尔道夫酒店（中山东一路 2 号）");
  const [fullscreen, setFullscreen] = useState(false);

  const presets = [
    {
      label: t4("Waldorf Bund (Shanghai)", "上海外滩华尔道夫", "上海・外灘ウォルドーフ", "상하이 와이탄 월도프"),
      val: "上海外滩华尔道夫酒店（中山东一路 2 号）",
    },
    {
      label: t4("Wangfujing (Beijing)", "北京王府井", "北京・王府井", "베이징 왕푸징"),
      val: "北京王府井大街",
    },
    {
      label: t4("Chunxi Rd (Chengdu)", "成都春熙路", "成都・春熙路", "청두 춘시루"),
      val: "成都春熙路 IFS 国际金融中心",
    },
  ];

  return (
    <>
      <div className="my-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-sm font-bold text-slate-900">
            🗣️{" "}
            {tx(
              t4(
                "Live Taxi Driver Show-Card (Type Your Address)",
                "实时出租车地址卡（输入酒店中文地址一键全屏）",
                "タクシー運転手に見せる住所カード（住所を入力して全画面表示）",
                "택시 기사님 제시용 주소 카드 (중국어 주소 입력 후 전체화면)",
              ),
              lang,
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {presets.map((p, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setAddress(p.val)}
                className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 hover:bg-slate-100"
              >
                {tx(p.label, lang)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder={tx(
              t4(
                "Paste your hotel's Chinese name & address here...",
                "粘贴您的酒店中文名或地址...",
                "ホテルの中国語名・住所をここに貼り付け...",
                "호텔의 중국어 이름과 주소를 붙여넣으세요...",
              ),
              lang,
            )}
            className="flex-1 rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setFullscreen(true)}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
          >
            <Maximize2 className="h-4 w-4" />
            {tx(
              t4("Fullscreen for Driver", "全屏给司机看", "運転手向けに全画面表示", "기사님께 전체화면으로 보여주기"),
              lang,
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setFullscreen(true)}
          className="mt-3 block w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-slate-400"
        >
          <div className="text-xs font-medium text-slate-500">
            {tx(
              t4(
                "Tap card to enlarge full-screen:",
                "点击卡片全屏放大展示：",
                "カードをタップして全画面拡大：",
                "카드를 탭하여 전체화면으로 확대:",
              ),
              lang,
            )}
          </div>
          <div className="mt-1.5 text-lg font-bold text-slate-900 sm:text-xl">
            师傅您好！请打表送我去这个地址：
          </div>
          <div className="mt-1 text-xl font-extrabold text-red-700 sm:text-2xl">
            {address || "（请输入目的地中文地址）"}
          </div>
        </button>
      </div>

      {fullscreen && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 p-6 text-center text-white"
          onClick={() => setFullscreen(false)}
        >
          <button
            type="button"
            onClick={() => setFullscreen(false)}
            className="absolute right-5 top-5 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="max-w-2xl space-y-6">
            <div className="text-2xl font-bold text-slate-300 sm:text-4xl">
              师傅您好！请打表送我去：
            </div>
            <div className="text-4xl font-extrabold leading-tight text-amber-300 sm:text-6xl">
              {address || "请打表计价，谢谢！"}
            </div>
            <div className="text-base text-slate-400">
              {tx(
                t4("Tap anywhere to close", "点击任意位置关闭", "画面をタップして閉じる", "아무 곳이나 탭하여 닫기"),
                lang,
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* =========================================================================
 * 6. DOMESTIC FLIGHTS: SVG Visual CCC vs CE/FCC/UL Spotter Card
 * ========================================================================= */
export function CccVisualSpotter({ lang }: { lang: Lang }) {
  return (
    <div className="my-5 grid gap-4 md:grid-cols-2">
      {/* Allowed CCC */}
      <div className="rounded-xl border border-emerald-200 border-l-4 border-l-emerald-600 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-emerald-700">
          <CheckCircle2 className="h-4 w-4" />
          {tx(
            t4(
              "ALLOWED on China Domestic Flights",
              "中国国内航班 · 准予放行",
              "中国国内線 · 機内持ち込みOK",
              "중국 국내선 · 기내 반입 허용",
            ),
            lang,
          )}
        </div>
        <div className="my-4 flex items-center justify-center rounded-lg bg-slate-50 py-5">
          <svg width="160" height="84" viewBox="0 0 160 84" aria-label="China CCC Certification Oval Mark">
            <ellipse cx="80" cy="42" rx="68" ry="34" fill="none" stroke="#0f172a" strokeWidth="5" />
            <text
              x="80"
              y="54"
              textAnchor="middle"
              fontFamily="Inter, Arial, sans-serif"
              fontWeight="900"
              fontSize="38"
              letterSpacing="3"
              fill="#0f172a"
            >
              CCC
            </text>
          </svg>
        </div>
        <p className="text-xs leading-relaxed text-slate-600">
          {tx(
            t4(
              "Must show a crisp, unscratched Chinese oval CCC mark printed on the casing AND rated capacity ≤ 100 Wh (~27,000 mAh). Buy a CCC Xiaomi bank in China for ¥79–¥129 (~$11–$18 USD).",
              "外壳必须印有清晰未磨损的椭圆形中国 CCC 标志，且额定能量 ≤ 100 Wh（约 27,000 mAh）。落地小米之家买一块带 CCC 的充电宝仅 ¥79–¥129（约 $11–$18 美元）。",
              "本体に楕円形の中国「CCC」マークが鮮明に印字され、定格容量100 Wh以下（約27,000 mAh以下）であること。中国現地のXiaomiストアならCCC付きモバイルバッテリーが¥79〜¥129（約$11〜$18）で買えます。",
              "외관에 선명한 타원형 중국 CCC 마크가 인쇄되어 있고 정격 용량이 100 Wh(약 27,000 mAh) 이하일 것. 중국 현지 샤오미 매장에서 CCC 인증 보조배터리를 ¥79~¥129(약 $11~$18)에 구매할 수 있습니다.",
            ),
            lang,
          )}
        </p>
      </div>

      {/* Confiscated CE / FCC / UL */}
      <div className="rounded-xl border border-red-200 border-l-4 border-l-red-600 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-red-700">
          <ShieldAlert className="h-4 w-4" />
          {tx(
            t4(
              "CONFISCATED at Domestic Security",
              "国内航段安检 · 直接没收",
              "中国国内線の保安検査で没収対象",
              "중국 국내선 보안검색 시 즉시 압수",
            ),
            lang,
          )}
        </div>
        <div className="my-4 flex items-center justify-center gap-4 rounded-lg bg-red-50/50 py-5">
          <svg width="286" height="78" viewBox="0 0 286 78" aria-label="Overseas CE FC UL KC PSE marks">
            <rect x="4" y="15" width="50" height="48" rx="9" fill="#fff" stroke="#dc2626" strokeWidth="2.5" />
            <text x="29" y="47" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="800" fontSize="20" fill="#991b1b">
              CE
            </text>
            <rect x="61" y="15" width="50" height="48" rx="9" fill="#fff" stroke="#dc2626" strokeWidth="2.5" />
            <text x="86" y="47" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="800" fontSize="20" fill="#991b1b">
              FC
            </text>
            <rect x="118" y="15" width="50" height="48" rx="9" fill="#fff" stroke="#dc2626" strokeWidth="2.5" />
            <text x="143" y="47" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="800" fontSize="20" fill="#991b1b">
              UL
            </text>
            <rect x="175" y="15" width="50" height="48" rx="9" fill="#fff" stroke="#dc2626" strokeWidth="2.5" />
            <text x="200" y="47" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="800" fontSize="20" fill="#991b1b">
              KC
            </text>
            <rect x="232" y="15" width="50" height="48" rx="9" fill="#fff" stroke="#dc2626" strokeWidth="2.5" />
            <text x="257" y="46" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="800" fontSize="17" fill="#991b1b">
              PSE
            </text>
          </svg>
        </div>
        <p className="text-xs leading-relaxed text-slate-600">
          {tx(
            t4(
              "Anker, Belkin & Ugreen power banks bought on Amazon US/UK/AU only carry CE, FCC or UL marks. Fine on international arrivals & High-Speed Trains, STRICTLY BANNED on China domestic flights!",
              "在美国/英国/澳洲亚马逊购买的 Anker、Belkin、Ugreen 充电宝通常只有 CE、FCC 或 UL 标。国际入境航班和高铁可以带，但中国国内航班安检严格没收！",
              "日本や海外で購入したAnker・Belkin・CIO等のモバイルバッテリーはPSE・CE・FCC・ULマークのみでCCC表記がないものが大半。国際線や高速鉄道はOKでも、中国国内線では厳格に没収されます！",
              "한국이나 해외에서 구매한 앤커·벨킨·유그린 보조배터리는 KC·CE·FCC·UL 마크만 있고 CCC 마크가 없는 경우가 많습니다. 국제선 입국과 고속열차는 가능하지만, 중국 국내선에서는 엄격히 압수됩니다!",
            ),
            lang,
          )}
        </p>
      </div>
    </div>
  );
}

/* =========================================================================
 * 7. DOMESTIC FLIGHTS: Embedded Inline Power Bank Checker
 * ========================================================================= */
export function InlinePowerBankChecker({ lang }: { lang: Lang }) {
  const [mode, setMode] = useState<"domestic" | "intl" | "train">("domestic");
  const [ccc, setCcc] = useState<"yes" | "no" | "faded">("no");
  const [mah, setMah] = useState<number>(20000);

  const wh = Number(((mah * 3.7) / 1000).toFixed(1));

  let status: "pass" | "warn" | "ban" = "pass";
  let msg = t4(
    `Allowed in carry-on (${wh} Wh ≤ 100 Wh). Never put power banks in checked luggage.`,
    `准予随身登机（${wh} Wh ≤ 100 Wh）。切记不可托运！`,
    `機内持ち込みOK（${wh} Wh ≤ 100 Wh）。預け入れ荷物（受託手荷物）には絶対に入れないでください。`,
    `기내 수하물 반입 가능 (${wh} Wh ≤ 100 Wh). 보조배터리는 절대 위탁 수하물에 넣지 마세요!`,
  );

  if (ccc === "faded") {
    status = "ban";
    msg = t4(
      "CONFISCATED EVERYWHERE! Power banks with scratched or unreadable labels are rejected on ALL flights (domestic & international).",
      "所有航班当场没收！容量或认证标识磨损看不清的充电宝，国内国际航班一律禁止携带。",
      "全便で没収対象！容量や認証マークが擦れて読めないモバイルバッテリーは、国内線・国際線を問わずすべて持ち込み禁止です。",
      "모든 항공편에서 압수! 용량이나 인증 마크가 닳아 읽기 어려운 보조배터리는 국내선·국제선 불문하고 전면 반입 금지입니다.",
    );
  } else if (wh > 160) {
    status = "ban";
    msg = t4(
      `BANNED (${wh} Wh > 160 Wh max aviation limit). Leave this power bank at home.`,
      `禁止携带（${wh} Wh 超过民航 160 Wh 绝对上限），请留在家里。`,
      `持ち込み禁止（${wh} Whは航空法の上限160 Wh超過）。自宅に置いていきましょう。`,
      `반입 금지 (${wh} Wh는 항공 최대 한도 160 Wh 초과). 집에 두고 오셔야 합니다.`,
    );
  } else if (mode === "domestic" && ccc === "no") {
    status = "ban";
    msg = t4(
      `WILL BE CONFISCATED AT DOMESTIC SECURITY! Even though ${wh} Wh is under 100 Wh, domestic legs strictly reject non-CCC batteries. Ride High-Speed Rail instead, or buy a CCC Xiaomi bank in China for ~$14 USD (¥99).`,
      `国内航段安检会被没收！尽管 ${wh} Wh 未超 100 Wh，但国内航班严查 CCC 标。建议改坐高铁，或落地小米之家花 ¥99（约 $14 美元）买一块带 CCC 的充电宝。`,
      `中国国内線の保安検査で没収されます！${wh} Whが100 Wh以下でも、CCCマーク無しは国内線NGです。高速鉄道を利用するか、中国現地のXiaomiストアでCCC付きバッテリー（約¥99／$14）を購入するのがおすすめです。`,
      `중국 국내선 보안검색에서 압수됩니다! ${wh} Wh가 100 Wh 이하라도 CCC 마크가 없으면 국내선 반입 불가입니다. 고속열차를 이용하거나 중국 현지 샤오미 매장에서 CCC 인증 제품(약 ¥99 / $14)을 구매하세요.`,
    );
  } else if (wh > 100) {
    status = "warn";
    msg = t4(
      `REQUIRES AIRLINE APPROVAL (${wh} Wh is between 100–160 Wh). Must get written permission at the check-in counter (max 2 units).`,
      `需航司书面批准（${wh} Wh 介于 100–160 Wh），必须到值机柜台申请审批（限带 2 块），不建议携带。`,
      `航空会社の事前承認が必要（${wh} Whは100〜160 Whの範囲）。チェックインカウンターで書面許可が必要（最大2個）なため持参は非推奨です。`,
      `항공사 서면 승인 필요 (${wh} Wh는 100~160 Wh 구간). 체크인 카운터에서 승인을 받아야 하며(최대 2개) 휴대를 권장하지 않습니다.`,
    );
  }

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <Zap className="h-4 w-4 text-amber-500" />
        {tx(
          t4(
            "Instant Power Bank Check: Will Security Confiscate Yours?",
            "充电宝 3 秒自检：安检会没收我的充电宝吗？",
            "モバイルバッテリー3秒チェック：保安検査で没収されない？",
            "보조배터리 3초 자가진단: 보안검색에서 압수될까?",
          ),
          lang,
        )}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-semibold text-slate-600">
            1. {tx(t4("Travel Mode", "出行方式", "移動手段", "이동 수단"), lang)}
          </label>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as "domestic" | "intl" | "train")}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900"
          >
            <option value="domestic">
              {tx(
                t4(
                  "Domestic Flight (e.g. PVG → XIY)",
                  "中国国内航班（如上海 → 西安）",
                  "中国国内線（例：上海 → 西安）",
                  "중국 국내선 (예: 상하이 → 시안)",
                ),
                lang,
              )}
            </option>
            <option value="intl">
              {tx(
                t4(
                  "Int'l Flight Only (e.g. NYC → PVG)",
                  "仅坐国际航班（如纽约 → 上海）",
                  "国際線のみ（例：東京 → 上海）",
                  "국제선만 이용 (예: 인천 → 상하이)",
                ),
                lang,
              )}
            </option>
            <option value="train">
              {tx(
                t4("High-Speed Rail & Metro", "仅坐高铁与地铁", "高速鉄道・地下鉄のみ", "고속열차 및 지하철만 이용"),
                lang,
              )}
            </option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600">
            2.{" "}
            {tx(
              t4("Has Oval “CCC” Mark?", "外壳有椭圆 CCC 标吗？", "楕円形の「CCC」マークは？", "타원형 CCC 마크 여부"),
              lang,
            )}
          </label>
          <select
            value={ccc}
            onChange={(e) => setCcc(e.target.value as "yes" | "no" | "faded")}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900"
          >
            <option value="no">
              {tx(
                t4(
                  "No (bought overseas: CE/FCC/UL)",
                  "没有（海外买，只有 CE/FCC/UL）",
                  "なし（日本・海外購入：PSE/CE/FCC等）",
                  "없음 (한국·해외 구매: KC/CE/FCC/UL)",
                ),
                lang,
              )}
            </option>
            <option value="yes">
              {tx(
                t4(
                  "Yes (clear Chinese CCC mark)",
                  "有清晰的椭圆 CCC 标",
                  "あり（鮮明な楕円形CCCマーク）",
                  "있음 (선명한 타원형 CCC 마크)",
                ),
                lang,
              )}
            </option>
            <option value="faded">
              {tx(
                t4("Faded / Scratched off", "字迹磨损看不清", "印字が擦れて読めない", "글씨가 닳아서 안 보임"),
                lang,
              )}
            </option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600">
            3. {tx(t4("Capacity (mAh)", "容量（mAh）", "容量（mAh）", "용량 (mAh)"), lang)} →{" "}
            <span className="text-slate-900">{wh} Wh</span>
          </label>
          <input
            type="number"
            min={1000}
            max={60000}
            step={1000}
            value={mah}
            onChange={(e) => setMah(Math.max(0, Number(e.target.value)))}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-900"
          />
        </div>
      </div>

      <div
        className={`mt-4 rounded-lg border border-l-4 p-3.5 text-xs font-semibold leading-relaxed ${
          status === "ban"
            ? "border-red-200 border-l-red-600 bg-red-50/60 text-red-900"
            : status === "warn"
              ? "border-amber-200 border-l-amber-500 bg-amber-50/60 text-amber-900"
              : "border-emerald-200 border-l-emerald-600 bg-emerald-50/60 text-emerald-900"
        }`}
      >
        {status === "ban" ? "🚨 " : status === "warn" ? "⚠️ " : "✅ "}
        {tx(msg, lang)}
      </div>
    </div>
  );
}

/* =========================================================================
 * 8. DOMESTIC FLIGHTS: Budget Airline vs Full-Service Big Four Cards
 * ========================================================================= */
export function BudgetVsFullServiceCards({ lang }: { lang: Lang }) {
  return (
    <div className="my-5 grid gap-4 md:grid-cols-2">
      <div className="rounded-xl border border-amber-200 border-l-4 border-l-amber-500 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-800">
          <AlertTriangle className="h-4 w-4" />
          {tx(
            t4(
              "Avoid Surprise Gate Fees",
              "警惕值机柜台天价行李费",
              "空港カウンターでの高額手荷物料金に注意",
              "공항 카운터 수하물 요금 폭탄 주의",
            ),
            lang,
          )}
        </div>
        <h3 className="mt-1.5 text-base font-bold text-slate-900">
          {tx(
            t4(
              "Budget Carriers: Spring (9C), 9 Air, China United, West Air",
              "低成本廉航：春秋 (9C)、九元、中联航、西部、祥鹏",
              "LCC格安航空：春秋航空(9C)・九元・中国聯合・西部航空など",
              "중국 저비용항공사(LCC): 춘추항공(9C)·9에어·중국연합·웨스트에어",
            ),
            lang,
          )}
        </h3>
        <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
          <li>
            • <strong>{tx(t4("Checked Bag:", "免费托运：", "無料受託手荷物：", "무료 위탁 수하물:"), lang)}</strong> 0 kg (0 lbs)
          </li>
          <li>
            • <strong>{tx(t4("Cabin Bag Limit:", "手提行李上限：", "機内持込サイズ上限：", "기내 수하물 한도:"), lang)}</strong>{" "}
            {tx(
              t4(
                '20 × 30 × 40 cm (7.8" × 11.8" × 15.7" — small laptop backpack ONLY! Standard 20–22" US/EU carry-on rollers WILL BE REJECTED at the gate!)',
                '20 × 30 × 40 cm（7.8" × 11.8" × 15.7" 英寸——仅够一个小双肩包！标准 20–22 寸登机拉杆箱一律拒登机并现场高价补托运！）',
                "20 × 30 × 40 cm（小型リュック1個のみ！通常の機内持ち込みスーツケースは搭乗口で拒否され高額な受託料金が発生します）",
                "20 × 30 × 40 cm (작은 백팩 1개만 가능! 일반 20~22인치 기내용 캐리어는 게이트에서 거절되며 현장 고액 위탁 처리됩니다!)",
              ),
              lang,
            )}
          </li>
          <li>
            •{" "}
            {tx(
              t4(
                "Counter baggage add-on often costs more than the ticket itself.",
                "柜台现场补买 20 kg (44 lbs) 行李额往往比机票本身还贵。",
                "当日カウンターで20 kg手荷物を追加すると航空券本体より高くなることも。",
                "카운터에서 20 kg 수하물을 현장 추가하면 항공권 가격보다 비싼 경우가 많습니다.",
              ),
              lang,
            )}
          </li>
        </ul>
      </div>

      <div className="rounded-xl border border-emerald-200 border-l-4 border-l-emerald-600 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-emerald-700">
          <CheckCircle2 className="h-4 w-4" />
          {tx(
            t4(
              "Safest Choice for Foreigners",
              "外国游客最稳妥选择",
              "外国人旅行者に最も安心な選択",
              "외국인 여행객에게 가장 안전한 선택",
            ),
            lang,
          )}
        </div>
        <h3 className="mt-1.5 text-base font-bold text-slate-900">
          {tx(
            t4(
              "“Big Four” Full-Service: Air China (CA), China Eastern (MU), China Southern (CZ), Hainan (HU)",
              "国内四大全服务航司：国航 (CA)、东航 (MU)、南航 (CZ)、海航 (HU)",
              "中国大手フルサービス4社：中国国際(CA)・中国東方(MU)・中国南方(CZ)・海南航空(HU)",
              "중국 4대 대형 항공사: 중국국제(CA)·중국동방(MU)·중국남방(CZ)·하이난항공(HU)",
            ),
            lang,
          )}
        </h3>
        <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
          <li>
            • <strong>{tx(t4("Free Checked Bag:", "免费托运：", "無料受託手荷物：", "무료 위탁 수하물:"), lang)}</strong>{" "}
            20 kg (44 lbs){" "}
            {tx(
              t4("included in standard economy", "标准经济舱自带", "（標準エコノミーに標準付帯）", "(일반 이코노미 기본 포함)"),
              lang,
            )}
          </li>
          <li>
            • <strong>{tx(t4("Carry-On Roller:", "登机箱：", "機内持込キャリー：", "기내 캐리어:"), lang)}</strong>{" "}
            {tx(
              t4(
                'Standard 20–22" cabin roller bag allowed free',
                "标准 20–22 寸登机拉杆箱免费带上飞机",
                "標準サイズの機内持ち込みスーツケースが無料",
                "표준 20~22인치 기내용 캐리어 무료 반입",
              ),
              lang,
            )}
          </li>
          <li>
            •{" "}
            {tx(
              t4(
                "Complimentary hot meal & smoother manual passport check-in.",
                "免费机上热餐，人工护照柜台服务更成熟。",
                "無料の機内食付きで、有人カウンターでのパスポート搭乗手続きもスムーズ。",
                "무료 기내식 제공 및 유인 카운터 여권 체크인이 훨씬 수월합니다.",
              ),
              lang,
            )}
          </li>
        </ul>
      </div>
    </div>
  );
}
