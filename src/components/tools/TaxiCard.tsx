"use client";

import { useEffect, useState } from "react";
import { Maximize2, Trash2 } from "lucide-react";
import { Lang, L, t4, tx } from "@/lib/i18n";
import { ShowCard, useShowCard } from "@/components/ShowCard";

const STORE_KEY = "gochina-taxi-address";

const U = {
  hotelName: t4("Hotel Chinese Name", "酒店中文名称", "ホテルの中国語名", "호텔 중국어 이름"),
  hotelNamePh: t4(
    "e.g. 北京王府井希尔顿酒店",
    "例如：北京王府井希尔顿酒店",
    "例：北京王府井希尔顿酒店",
    "예: 北京王府井希尔顿酒店"
  ),
  hotelAddr: t4("Hotel Chinese Address", "酒店中文地址", "ホテルの中国語住所", "호텔 중국어 주소"),
  hotelAddrPh: t4(
    "e.g. 北京市东城区王府井东街8号",
    "例如：北京市东城区王府井东街8号",
    "例：北京市东城区王府井东街8号",
    "예: 北京市东城区王府井东街8号"
  ),
  savedHint: t4(
    "Saved automatically on this device for offline use.",
    "自动保存在本设备上，离线也能打开。",
    "この端末に自動保存されるため、オフラインでも表示できます。",
    "이 기기에 자동 저장되어 오프라인에서도 바로 열 수 있어요."
  ),
  clear: t4("Clear", "清空", "クリア", "지우기"),
  preview: t4(
    "Card preview (tap to open full screen)",
    "卡片预览（点击全屏展示）",
    "カードプレビュー（タップで全画面表示）",
    "카드 미리보기 (탭하여 전체 화면으로 보기)"
  ),
  showFull: t4(
    "Show full screen to driver",
    "全屏展示给司机",
    "運転手に全画面で見せる",
    "기사님께 전체 화면으로 보여주기"
  ),
  tipsTitle: t4(
    "Taxi & Airport Pickup Tips",
    "打车与防宰贴士",
    "タクシー＆空港送迎のコツ",
    "택시 이용 및 바가지 예방 팁"
  ),
};

const TIPS: L[] = [
  t4(
    "Always copy the Chinese hotel name and address from your booking confirmation (Trip.com / Booking.com) before you land — most drivers cannot read English street names.",
    "落地前务必从预订确认单（Trip.com / Booking.com）复制好酒店的中文名和中文地址——绝大多数司机看不懂英文路名。",
    "到着前に、Trip.comやBooking.comなどの予約確認書からホテルの中国語名・住所をコピーしておきましょう。ほとんどの運転手は英語の住所表記を読めません。",
    "중국 도착 전 예약 확인서(Trip.com, Booking.com 등)에서 호텔의 중국어 이름과 주소를 미리 복사해 두세요. 대부분의 기사님은 영문 주소를 읽지 못합니다."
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

export default function TaxiCard({ lang }: { lang: Lang }) {
  const T = (l: L) => tx(l, lang);
  const sc = useShowCard();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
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
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ name, address }));
    } catch {}
  }, [name, address, loaded]);

  const lines = [name.trim(), address.trim()].filter(Boolean);
  const bodyText = lines.length > 0 ? lines.join("\n") : "（请填写酒店中文名和地址）";
  const cardZh = `师傅您好！请打表（按计价器收费）送我去这个地址：\n${bodyText}\n谢谢！`;
  const cardMeaning =
    lang === "zh"
      ? undefined
      : tx(
          t4(
            `Hello driver! Please use the meter and take me to this address: ${lines.join(", ") || "(enter address above)"}. Thank you!`,
            "",
            `運転手さん、こんにちは！メーターを使ってこちらの住所までお願いします：${lines.join(" / ") || "（上の欄に住所を入力）"}。ありがとうございます！`,
            `기사님 안녕하세요! 미터기를 켜고 이 주소로 가 주세요: ${lines.join(", ") || "(위 입력란에 주소 입력)"}. 감사합니다!`
          ),
          lang
        );

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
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
        <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
          <span>{T(U.savedHint)}</span>
          {(name || address) && (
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
      </section>

      {/* Live Preview */}
      <section>
        <div className="mb-2 text-sm font-bold text-slate-700">{T(U.preview)}</div>
        <div
          onClick={() => sc.show({ zh: cardZh, meaning: cardMeaning })}
          className="cursor-pointer whitespace-pre-line rounded-xl border-4 border-amber-400 bg-slate-900 p-6 text-2xl font-bold leading-snug text-amber-300 transition hover:bg-slate-800 sm:text-3xl"
        >
          {cardZh}
        </div>
        <button
          type="button"
          onClick={() => sc.show({ zh: cardZh, meaning: cardMeaning })}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-3.5 text-base font-semibold text-white hover:bg-red-700"
        >
          <Maximize2 className="h-5 w-5" /> {T(U.showFull)}
        </button>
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
