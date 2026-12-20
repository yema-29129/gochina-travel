"use client";

import { useEffect, useState } from "react";
import { BookmarkPlus, Download, MapPin, Maximize2, Trash2 } from "lucide-react";
import { Lang, L, t4, tx } from "@/lib/i18n";
import { ShowCard, useShowCard } from "@/components/ShowCard";

const STORE_KEY = "gochina-taxi-address";
const SAVED_LIST_KEY = "gochina-taxi-saved-cards";

interface SavedPlace {
  id: string;
  label?: string;
  name: string;
  address: string;
}

const PRESET_PLACES: { label: L; name: string; address: string }[] = [
  {
    label: t4("Shanghai Pudong Airport (PVG)", "上海浦东机场 (PVG)", "上海浦東国際空港 (PVG)", "상하이 푸동공항 (PVG)"),
    name: "上海浦东国际机场",
    address: "上海市浦东新区迎宾高速（国际出发航站楼）",
  },
  {
    label: t4("The Bund / Nanjing East Rd", "上海外滩 / 南京东路", "上海外灘・南京東路", "상하이 와이탄 · 난징동루"),
    name: "上海外滩（南京东路步行街）",
    address: "上海市黄浦区中山东一路（外滩）",
  },
  {
    label: t4("Zhangjiajie Airport (DYG)", "张家界荷花机场 (DYG)", "張家界荷花国際空港 (DYG)", "장가계 허화공항 (DYG)"),
    name: "张家界荷花国际机场",
    address: "湖南省张家界市永定区荷花路",
  },
  {
    label: t4("Tianmen Mountain Cableway", "张家界天门山索道站", "天門山ロープウェイ下駅", "장가계 천문산 케이블카역"),
    name: "天门山国家森林公园索道下站",
    address: "湖南省张家界市永定区大庸路",
  },
  {
    label: t4("Qingdao Airport (TAO)", "青岛胶东国际机场 (TAO)", "青島膠東国際空港 (TAO)", "칭다오 자오둥공항 (TAO)"),
    name: "青岛胶东国际机场",
    address: "山东省青岛市胶州市胶东街道航安南路8号",
  },
  {
    label: t4("Beijing Capital Airport (PEK)", "北京首都机场 (PEK)", "北京首都国際空港 (PEK)", "베이징 서우두공항 (PEK)"),
    name: "北京首都国际机场",
    address: "北京市顺义区首都机场路（国际出发）",
  },
];

const U = {
  presetsTitle: t4(
    "Quick Presets (Airports & Landmarks)",
    "常用机场与地标一键填入",
    "定番スポット・空港ワンタップ入力",
    "자주 가는 공항 · 명소 원탭 입력"
  ),
  hotelName: t4("Hotel / Place Chinese Name", "酒店或目的地中文名称", "ホテル・目的地の中国語名", "호텔 / 목적지 중국어 이름"),
  hotelNamePh: t4(
    "e.g. 上海外滩华尔道夫酒店",
    "例如：上海外滩华尔道夫酒店",
    "例：上海外滩华尔道夫酒店",
    "예: 上海外滩华尔道夫酒店"
  ),
  hotelAddr: t4("Chinese Street Address", "中文详细地址", "中国語住所", "중국어 상세 주소"),
  hotelAddrPh: t4(
    "e.g. 上海市黄浦区中山东一路2号",
    "例如：上海市黄浦区中山东一路2号",
    "例：上海市黄浦区中山东一路2号",
    "예: 上海市黄浦区中山东一路2号"
  ),
  savedHint: t4(
    "Saved automatically on this device for offline use.",
    "自动保存在本设备上，离线也能打开。",
    "この端末に自動保存されるため、オフラインでも表示できます。",
    "이 기기에 자동 저장되어 오프라인에서도 바로 열 수 있어요."
  ),
  saveToList: t4("Save to my cards", "收藏此地址卡", "マイカードに保存", "내 카드 목록에 저장"),
  savedListTitle: t4("My Saved Address Cards", "我保存的常用地址卡", "保存済みの住所カード", "저장한 내 주소 카드"),
  clear: t4("Clear", "清空", "クリア", "지우기"),
  preview: t4(
    "Card preview (tap to open full screen)",
    "卡片预览（点击全屏展示）",
    "カードプレビュー（タップで全画面表示）",
    "카드 미리보기 (탭하여 전체 화면으로 보기)"
  ),
  emptyPreview: t4(
    "Enter your hotel's Chinese name & address above (or tap a preset) to generate a driver-ready card.",
    "请在上方输入酒店中文名和地址（或点击上方常用地标）即可生成司机展示卡。",
    "上にホテルの中国語名・住所を入力するか、定番スポットを選ぶと運転手提示カードが作成されます。",
    "호텔 중국어 이름과 주소를 입력하거나 위 추천 장소를 누르면 기사님께 보여줄 카드가 생성됩니다."
  ),
  showFull: t4(
    "Show full screen to driver",
    "全屏展示给司机",
    "運転手に全画面で見せる",
    "기사님께 전체 화면으로 보여주기"
  ),
  savePng: t4("Save as Image (PNG)", "保存为图片 (PNG)", "画像として保存 (PNG)", "이미지로 저장 (PNG)"),
  tipsTitle: t4(
    "Taxi & Airport Pickup Tips",
    "打车与防宰贴士",
    "タクシー＆空港送迎のコツ",
    "택시 이용 및 바가지 예방 팁"
  ),
};

const TIPS: L[] = [
  t4(
    "Always copy the Chinese hotel name and address from your booking confirmation (Trip.com / Booking.com / Agoda) before you land — most drivers cannot read English street names.",
    "落地前务必从预订确认单（Trip.com / Booking.com）复制好酒店的中文名和中文地址——绝大多数司机看不懂英文路名。",
    "到着前に、Trip.comやBooking.comなどの予約確認書からホテルの中国語名・住所をコピーしておきましょう。ほとんどの運転手は英語の住所表記を読めません。",
    "중국 도착 전 예약 확인서(트립닷컴, 야놀자, 여기어때, 아고다 등)에서 호텔의 중국어 이름과 주소를 미리 복사해 두세요. 대부분의 기사님은 영문·한글 주소를 읽지 못합니다."
  ),
  t4(
    "At airports and train stations, ignore anyone who walks up offering a ride. Follow the official “Taxi” (出租车) signs or order Didi inside Alipay.",
    "在机场和火车站，不要理会主动搭讪拉客的人。请沿官方“出租车（Taxi）”指示牌排队，或直接在支付宝内用滴滴叫车。",
    "空港や駅で声をかけてくる白タクの客引きは無視してください。公式の「Taxi（出租车）」乗り場に並ぶか、Alipay内の配車アプリ「DiDi（滴滴）」を使うのが安心です。",
    "공항이나 기차역에서 먼저 다가와 호객하는 사람은 무시하세요. 공식 'Taxi(出租车)' 승강장 표지판을 따라 줄을 서거나, 알리페이 안의 디디(DiDi)로 호출하는 것이 안전합니다."
  ),
  t4(
    "The card explicitly says “请打表” (please use the meter) so there is no confusion about fixed-price overcharging.",
    "卡片中明确写有“请打表（按计价器收费）”，避免口头议价被宰。",
    "カードには「请打表（メーターを使ってください）」と明記しているため、言い値によるぼったくりを防げます。",
    "카드에 '请打表(미터기를 켜주세요)'라고 명확히 적혀 있어 흥정이나 바가지요금을 예방할 수 있습니다."
  ),
];

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const out: string[] = [];
  for (const para of text.split("\n")) {
    let line = "";
    for (const ch of Array.from(para)) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxW && line) {
        out.push(line);
        line = ch;
      } else {
        line = test;
      }
    }
    if (line) out.push(line);
  }
  return out;
}

export default function TaxiCard({ lang }: { lang: Lang }) {
  const T = (l: L) => tx(l, lang);
  const sc = useShowCard();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [savedList, setSavedList] = useState<SavedPlace[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          if (typeof parsed.name === "string") setName(parsed.name);
          if (typeof parsed.address === "string") setAddress(parsed.address);
        }
      }
      const listRaw = localStorage.getItem(SAVED_LIST_KEY);
      if (listRaw) {
        const parsedList = JSON.parse(listRaw);
        if (Array.isArray(parsedList)) setSavedList(parsedList);
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ name, address }));
    } catch {}
  }, [name, address, loaded]);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(SAVED_LIST_KEY, JSON.stringify(savedList));
    } catch {}
  }, [savedList, loaded]);

  const lines = [name.trim(), address.trim()].filter(Boolean);
  const hasInput = lines.length > 0;
  const cardZh = `师傅您好！请打表（按计价器收费）送我去这个地址：\n${lines.join("\n")}\n谢谢！`;
  const cardMeaning =
    lang === "zh"
      ? undefined
      : tx(
          t4(
            `Hello driver! Please use the meter and take me to this address: ${lines.join(", ")}. Thank you!`,
            "",
            `運転手さん、こんにちは！メーターを使ってこちらの住所までお願いします：${lines.join(" / ")}。ありがとうございます！`,
            `기사님 안녕하세요! 미터기를 켜고 이 주소로 가 주세요: ${lines.join(", ")}. 감사합니다!`
          ),
          lang
        );

  const saveCurrentToList = () => {
    if (!hasInput) return;
    const item: SavedPlace = {
      id: `${Date.now()}`,
      name: name.trim() || address.trim().slice(0, 20),
      address: address.trim(),
    };
    setSavedList((prev) => [item, ...prev.filter((x) => x.name !== item.name || x.address !== item.address)].slice(0, 8));
  };

  const downloadPng = () => {
    if (!hasInput) return;
    const W = 1080;
    const H = 960;
    const pad = 72;
    const maxW = W - pad * 2;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 16;
    ctx.strokeRect(8, 8, W - 16, H - 16);
    ctx.fillStyle = "#94a3b8";
    ctx.font = `600 30px Inter, "PingFang SC", sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText("请打表 · TAXI ADDRESS CARD", W / 2, 92);
    ctx.fillStyle = "#fde047";
    ctx.font = `700 62px "PingFang SC", "Hiragino Sans", "Microsoft YaHei", sans-serif`;
    const wrapped = wrapText(ctx, cardZh, maxW);
    let y = 220;
    for (const ln of wrapped) {
      ctx.fillText(ln, W / 2, y);
      y += 92;
    }
    ctx.fillStyle = "#94a3b8";
    ctx.font = `600 24px Inter, sans-serif`;
    ctx.fillText("gochinadesk.com · Offline Taxi Card", W / 2, H - 52);
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "china-taxi-address-card.png";
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Quick Presets */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500">
          <MapPin className="h-3.5 w-3.5 text-red-600" />
          {T(U.presetsTitle)}
        </div>
        <div className="mb-5 flex flex-wrap gap-2">
          {PRESET_PLACES.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => {
                setName(p.name);
                setAddress(p.address);
              }}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                name === p.name
                  ? "border-red-600 bg-red-50 text-red-700"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 hover:bg-white"
              }`}
            >
              {T(p.label)}
            </button>
          ))}
        </div>

        <div className="grid gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-800">{T(U.hotelName)}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={T(U.hotelNamePh)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-slate-900 focus:border-red-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-800">{T(U.hotelAddr)}</label>
            <textarea
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder={T(U.hotelAddrPh)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-slate-900 focus:border-red-500 focus:outline-none"
            />
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>{T(U.savedHint)}</span>
          <div className="flex items-center gap-3">
            {hasInput && (
              <button
                type="button"
                onClick={saveCurrentToList}
                className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:text-emerald-800"
              >
                <BookmarkPlus className="h-3.5 w-3.5" /> {T(U.saveToList)}
              </button>
            )}
            {hasInput && (
              <button
                type="button"
                onClick={() => {
                  setName("");
                  setAddress("");
                }}
                className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" /> {T(U.clear)}
              </button>
            )}
          </div>
        </div>

        {savedList.length > 0 && (
          <div className="mt-4 border-t border-slate-100 pt-4">
            <div className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">{T(U.savedListTitle)}</div>
            <div className="flex flex-wrap gap-2">
              {savedList.map((item) => (
                <div
                  key={item.id}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setName(item.name);
                      setAddress(item.address);
                    }}
                    className="font-semibold text-slate-800 hover:text-red-600"
                  >
                    {item.name}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSavedList((prev) => prev.filter((x) => x.id !== item.id))}
                    aria-label="Remove saved place"
                    className="text-slate-400 hover:text-red-600"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Live Preview */}
      <section>
        <div className="mb-2 text-sm font-bold text-slate-700">{T(U.preview)}</div>
        {!hasInput ? (
          <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-600">
            {T(U.emptyPreview)}
          </div>
        ) : (
          <>
            <div
              onClick={() => sc.show({ zh: cardZh, meaning: cardMeaning })}
              className="cursor-pointer whitespace-pre-line rounded-xl border-4 border-amber-400 bg-slate-900 p-6 text-2xl font-bold leading-snug text-amber-300 transition hover:bg-slate-800 sm:text-3xl"
            >
              {cardZh}
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => sc.show({ zh: cardZh, meaning: cardMeaning })}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-3.5 text-base font-semibold text-white hover:bg-red-700"
              >
                <Maximize2 className="h-5 w-5" /> {T(U.showFull)}
              </button>
              <button
                type="button"
                onClick={downloadPng}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-base font-semibold text-slate-800 hover:bg-slate-50"
              >
                <Download className="h-5 w-5" /> {T(U.savePng)}
              </button>
            </div>
          </>
        )}
      </section>

      <section className="rounded-xl bg-slate-50 p-5 text-sm text-slate-700">
        <h3 className="mb-2 font-bold text-slate-900">{T(U.tipsTitle)}</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          {TIPS.map((tip) => (
            <li key={tip.en}>{T(tip)}</li>
          ))}
        </ul>
      </section>

      <ShowCard content={sc.content} close={sc.close} />
    </div>
  );
}
