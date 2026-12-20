"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Maximize2, Search, Sparkles } from "lucide-react";
import { Lang, L, t4, tx } from "@/lib/i18n";
import { PHRASES, PHRASE_CATEGORIES, Phrase, PhraseCategory } from "@/data/phrases";
import { ShowCard, useShowCard } from "@/components/ShowCard";

interface ExtendedPhrase extends Phrase {
  featured?: boolean;
  copyable?: boolean;
}

const REDDIT_ESSENTIAL_PHRASES: ExtendedPhrase[] = [
  {
    id: "ess-asian-no-chinese",
    category: "emergency",
    featured: true,
    copyable: true,
    meaning: t4(
      "I am ethnic Chinese / Asian, but I don't speak Chinese",
      "我是华裔/亚裔，但不会说中文",
      "アジア系ですが中国語が話せません（翻訳アプリでお願いします）",
      "저는 한국인입니다. 중국어를 못하니 번역기로 소통 부탁드립니다"
    ),
    zh: "我是华裔/亚裔，但不会说中文，请用翻译软件沟通，谢谢！",
    pinyin: "Wǒ shì Huáyì / Yàyì, dàn bù huì shuō Zhōngwén, qǐng yòng fānyì ruǎnjiàn gōutōng, xièxie!",
  },
  {
    id: "ess-no-thanks-browsing",
    category: "shopping",
    featured: true,
    copyable: true,
    meaning: t4(
      "No thanks / Just browsing",
      "不用了，谢谢！我自己看看就好。",
      "結構です、見ているだけです（ありがとう）",
      "괜찮습니다, 그냥 구경하는 거예요 (감사합니다)"
    ),
    zh: "不用了，谢谢！我自己看看就好。",
    pinyin: "Bù yòng le, xiè xie! Wǒ zìjǐ kànkan jiù hǎo.",
  },
  {
    id: "ess-western-toilet",
    category: "food",
    featured: true,
    copyable: true,
    meaning: t4(
      "Where is a Western seated toilet?",
      "请问哪里有坐便器（马桶）卫生间？",
      "洋式トイレ（座るタイプ）はどこですか？",
      "양변기(좌변기) 화장실이 어디에 있나요?"
    ),
    zh: "请问哪里有坐便器（马桶）卫生间？谢谢！",
    pinyin: "Qǐngwèn nǎlǐ yǒu zuòbiànqì (mǎtǒng) wèishēngjiān? Xièxie!",
  },
  {
    id: "ess-strict-vegan",
    category: "food",
    featured: true,
    copyable: true,
    meaning: t4(
      "Strict vegetarian/vegan — no meat broth, chicken bouillon, or lard",
      "我吃纯素：不要任何肉、骨头汤、鸡精或猪油",
      "完全菜食：肉・骨スープ・鶏ガラ・ラード一切不使用でお願いします",
      "엄격한 채식/비건: 고기·사골육수·치킨파우더·돼지기름 절대 금지"
    ),
    zh: "我吃纯素：不要任何肉、骨头汤、鸡精或猪油，谢谢！",
    pinyin: "Wǒ chī chúnsù: bùyào rènhé ròu, gǔtou tāng, jījīng huò zhūyóu, xièxie!",
  },
  {
    id: "ess-didi-driver-chat",
    category: "transport",
    featured: true,
    copyable: true,
    meaning: t4(
      "DiDi driver chat (1-tap copy): I'm a foreigner, please follow GPS pin — I'm at the main gate",
      "滴滴司机一键复制聊天：我是外国人，请直接按定位来接，我站在大门口",
      "DiDi運転手チャット用（コピー）：外国人です、ピン位置までお願いします（正面入口待機）",
      "DiDi 기사님 채팅 원탭 복사: 외국인입니다, GPS 핀 위치로 와주세요 (정문 앞 대기)"
    ),
    zh: "对不起我是外国人，中文不好，请直接按定位来接，我站在大门口",
    pinyin: "Duìbuqǐ wǒ shì wàiguórén, Zhōngwén bù hǎo, qǐng zhíjiē àn dìngwèi lái jiē, wǒ zhàn zài dàménkǒu.",
  },
];

const ALL_PHRASES: ExtendedPhrase[] = [...REDDIT_ESSENTIAL_PHRASES, ...PHRASES];

const U = {
  searchPh: t4(
    "Search phrases (e.g. spicy, toilet, vegan, DiDi, taxi, passport)…",
    "搜索短语（例如：不辣、坐便器、纯素、滴滴、打表、护照）…",
    "フレーズ検索（例：辛くない、洋式トイレ、菜食、DiDi、パスポート）…",
    "문구 검색 (예: 안 맵게, 양변기, 비건, DiDi, 택시, 여권)…"
  ),
  tapHint: t4(
    "Tap any card to show it full screen to a local.",
    "点击任意卡片即可全屏展示给当地人看。",
    "カードをタップすると現地の人向けに全画面表示されます。",
    "카드를 탭하면 현지인에게 보여줄 수 있도록 전체 화면으로 표시됩니다."
  ),
  empty: t4("No matching phrases.", "没有找到匹配的短语。", "一致するフレーズがありません。", "일치하는 문구가 없습니다."),
  count: t4("phrases", "条常用语", "件のフレーズ", "개 문구"),
  featuredBadge: t4("Must-Have", "高频必备", "超定番", "필수 카드"),
  copy: t4("Copy", "复制", "コピー", "복사"),
  copied: t4("Copied!", "已复制", "コピー済", "복사됨!"),
};

export default function Phrasebook({ lang }: { lang: Lang }) {
  const T = (l: L) => tx(l, lang);
  const sc = useShowCard();
  const [cat, setCat] = useState<"all" | PhraseCategory>("all");
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (e: React.MouseEvent, id: string, text: string) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
    }).catch(() => {});
  };

  const localizedPhrases = useMemo(() => {
    return ALL_PHRASES.map((p) => {
      if (lang === "ko" && p.id === "ess-asian-no-chinese") {
        return {
          ...p,
          meaning: t4(
            p.meaning.en,
            p.meaning.zh,
            p.meaning.ja ?? p.meaning.en,
            "저는 한국인입니다. 중국어를 못하니 번역기로 소통 부탁드립니다"
          ),
          zh: "我是韩国人，不会说中文，请用翻译软件沟通，谢谢！",
          pinyin: "Wǒ shì Hánguórén, bù huì shuō Zhōngwén, qǐng yòng fānyì ruǎnjiàn gōutōng, xièxie!",
        };
      }
      if (lang === "ko" && p.id === "food-menu") {
        return {
          ...p,
          meaning: t4(
            p.meaning.en,
            p.meaning.zh,
            p.meaning.ja ?? p.meaning.en,
            "한국어 또는 사진 메뉴판이 있나요?"
          ),
          zh: "请问有韩文或带图片的菜单吗？",
          pinyin: "Qǐngwèn yǒu Hánwén huò dài túpiàn de càidān ma?",
        };
      }
      return p;
    });
  }, [lang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return localizedPhrases.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (!q) return true;
      return (
        p.meaning.en.toLowerCase().includes(q) ||
        p.meaning.zh.toLowerCase().includes(q) ||
        T(p.meaning).toLowerCase().includes(q) ||
        p.zh.toLowerCase().includes(q) ||
        p.pinyin.toLowerCase().includes(q)
      );
    });
  }, [cat, query, lang, localizedPhrases]);

  return (
    <div className="space-y-5">
      {/* Search + Category chips */}
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={T(U.searchPh)}
            className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {PHRASE_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                cat === c.id
                  ? "border-red-500 bg-red-600 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
              }`}
            >
              {T(c.label)}
            </button>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
          <span>{T(U.tapHint)}</span>
          <span>
            {filtered.length} {T(U.count)}
          </span>
        </div>
      </div>

      {/* Phrase grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border-2 border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
          {T(U.empty)}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map((p) => (
            <div
              key={p.id}
              role="button"
              tabIndex={0}
              onClick={() => sc.show({ zh: p.zh, pinyin: p.pinyin, meaning: T(p.meaning) })}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  sc.show({ zh: p.zh, pinyin: p.pinyin, meaning: T(p.meaning) });
                }
              }}
              className={`group flex cursor-pointer flex-col rounded-xl border p-4 text-left transition hover:border-red-300 hover:shadow-md ${
                p.featured
                  ? "border-amber-200 bg-amber-50/40"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {p.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                      <Sparkles className="h-3 w-3" />
                      {T(U.featuredBadge)}
                    </span>
                  )}
                  <div className="text-sm font-semibold text-slate-700 group-hover:text-red-600">
                    {T(p.meaning)}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  {p.copyable && (
                    <button
                      type="button"
                      onClick={(e) => handleCopy(e, p.id, p.zh)}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 hover:border-red-300 hover:text-red-600"
                    >
                      {copiedId === p.id ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" />
                          <span className="text-emerald-700">{T(U.copied)}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>{T(U.copy)}</span>
                        </>
                      )}
                    </button>
                  )}
                  <Maximize2 className="h-4 w-4 text-slate-400 group-hover:text-red-600" />
                </div>
              </div>
              <div className="mt-2 text-lg font-bold leading-snug text-slate-900">{p.zh}</div>
              <div className="mt-1 text-xs italic text-slate-500">{p.pinyin}</div>
            </div>
          ))}
        </div>
      )}

      <ShowCard content={sc.content} close={sc.close} />
    </div>
  );
}
