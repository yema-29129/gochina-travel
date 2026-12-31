"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { t4, tx, type Lang } from "@/lib/i18n";
import { mctProvinceLists } from "@/data/mct-province-lists";

const SOURCE = "https://lyfw.mct.gov.cn/site/special/home";
type Metric = "a5" | "resorts" | "hotels";
type Province = {
  name: ReturnType<typeof t4>;
  a5: number;
  resorts: number;
  hotels: number;
};

const provinces: Province[] = [
  { name: t4("Anhui", "安徽", "安徽省", "안후이"), a5: 13, resorts: 2, hotels: 27 },
  { name: t4("Inner Mongolia", "内蒙古", "内モンゴル", "내몽골"), a5: 8, resorts: 1, hotels: 15 },
  { name: t4("Shanxi", "山西", "山西省", "산시성"), a5: 12, resorts: 1, hotels: 12 },
  { name: t4("Shandong", "山东", "山東省", "산둥성"), a5: 16, resorts: 7, hotels: 52 },
  { name: t4("Henan", "河南", "河南省", "허난성"), a5: 17, resorts: 3, hotels: 21 },
  { name: t4("Hunan", "湖南", "湖南省", "후난성"), a5: 12, resorts: 4, hotels: 31 },
  { name: t4("Hebei", "河北", "河北省", "허베이성"), a5: 13, resorts: 2, hotels: 26 },
  { name: t4("Ningxia", "宁夏", "寧夏", "닝샤"), a5: 6, resorts: 1, hotels: 1 },
  { name: t4("Hubei", "湖北", "湖北省", "후베이성"), a5: 16, resorts: 3, hotels: 34 },
  { name: t4("Chongqing", "重庆", "重慶市", "충칭"), a5: 12, resorts: 3, hotels: 24 },
  { name: t4("Guizhou", "贵州", "貴州省", "구이저우성"), a5: 10, resorts: 2, hotels: 32 },
  { name: t4("Sichuan", "四川", "四川省", "쓰촨성"), a5: 18, resorts: 5, hotels: 30 },
  { name: t4("Gansu", "甘肃", "甘粛省", "간쑤성"), a5: 8, resorts: 1, hotels: 2 },
  { name: t4("Xinjiang", "新疆", "新疆", "신장"), a5: 18, resorts: 2, hotels: 12 },
  { name: t4("Qinghai", "青海", "青海省", "칭하이성"), a5: 4, resorts: 0, hotels: 3 },
  { name: t4("Tibet", "西藏", "チベット", "티베트"), a5: 5, resorts: 1, hotels: 3 },
  { name: t4("Heilongjiang", "黑龙江", "黒竜江省", "헤이룽장성"), a5: 7, resorts: 1, hotels: 6 },
  { name: t4("Jilin", "吉林", "吉林省", "지린성"), a5: 9, resorts: 2, hotels: 3 },
  { name: t4("Liaoning", "辽宁", "遼寧省", "랴오닝성"), a5: 7, resorts: 1, hotels: 17 },
  { name: t4("Beijing", "北京", "北京市", "베이징"), a5: 9, resorts: 1, hotels: 52 },
  { name: t4("Tianjin", "天津", "天津市", "톈진"), a5: 2, resorts: 0, hotels: 7 },
  { name: t4("Jiangsu", "江苏", "江蘇省", "장쑤성"), a5: 26, resorts: 8, hotels: 68 },
  { name: t4("Shanghai", "上海", "上海市", "상하이"), a5: 5, resorts: 2, hotels: 51 },
  { name: t4("Zhejiang", "浙江", "浙江省", "저장성"), a5: 22, resorts: 9, hotels: 99 },
  { name: t4("Shaanxi", "陕西", "陝西省", "산시성(섬서)"), a5: 14, resorts: 2, hotels: 17 },
  { name: t4("Fujian", "福建", "福建省", "푸젠성"), a5: 12, resorts: 1, hotels: 41 },
  { name: t4("Jiangxi", "江西", "江西省", "장시성"), a5: 15, resorts: 5, hotels: 29 },
  { name: t4("Guangdong", "广东", "広東省", "광둥성"), a5: 16, resorts: 3, hotels: 85 },
  { name: t4("Hainan", "海南", "海南省", "하이난성"), a5: 7, resorts: 3, hotels: 19 },
  { name: t4("Guangxi", "广西", "広西", "광시"), a5: 10, resorts: 4, hotels: 17 },
  { name: t4("Yunnan", "云南", "雲南省", "윈난성"), a5: 10, resorts: 5, hotels: 12 },
];

const metrics = [
  { id: "a5", count: 358, label: t4("5A Scenic Areas", "国家5A级景区", "国家5A級観光地", "국가 5A급 관광지") },
  { id: "resorts", count: 85, label: t4("National Resorts", "国家级旅游度假区", "国家級観光リゾート", "국가급 관광 휴양지") },
  { id: "hotels", count: 848, label: t4("5-Star Hotels", "五星级旅游饭店", "五つ星観光ホテル", "5성급 관광 호텔") },
] as const;

export function MctOfficialAtlasSection({ lang }: { lang: Lang }) {
  const [metric, setMetric] = useState<Metric>("a5");
  const [showAll, setShowAll] = useState(false);
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);
  const image = `/images/mct-map-${metric}-${lang}.jpg`;
  const ranking = [...provinces].sort((a, b) => b[metric] - a[metric] || tx(a.name, lang).localeCompare(tx(b.name, lang)));

  return (
    <section aria-labelledby="mct-atlas-title" className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <div className="max-w-4xl">
        <span className="inline-flex rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold text-red-800">
          {tx(t4("Official Government Statistics · Ministry of Culture and Tourism (MCT)", "官方权威数据 · 中华人民共和国文化和旅游部", "中国政府公式統計 · 中華人民共和国文化観光部", "중국 정부 공식 통계 · 중화인민공화국 문화여유부"), lang)}
        </span>
        <h2 id="mct-atlas-title" className="mt-4 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          {tx(t4("China's Official 5A Scenic Areas, National Resorts & 5-Star Hotels Atlas", "中国官方5A级景区、国家级旅游度假区与五星级旅游饭店地图", "中国公式5A級観光地・国家級リゾート・五つ星ホテル地図", "중국 공식 5A급 관광지·국가급 휴양지·5성급 호텔 지도"), lang)}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {tx(t4("The MCT's national ratings help international travelers identify standout sights, leisure resorts and officially certified hotels.", "文旅部的国家级评定帮助国际游客找到代表性景区、休闲度假区及官方认证的旅游饭店。", "文化観光部の国家評価は、海外からの旅行者が名所、リゾート、公式認定ホテルを探す目安になります。", "문화여유부의 국가 등급은 해외 여행객이 주요 명소, 휴양지, 공식 인증 호텔을 찾는 데 도움이 됩니다."), lang)}
        </p>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {[
          t4("358 National 5A Scenic Areas (国家5A级景区): China's highest sight rating, including the Forbidden City, Great Wall, Terracotta Army, West Lake and Zhangjiajie.", "358处国家5A级景区：中国景区最高等级，包括故宫、长城、兵马俑、西湖与张家界。", "国家5A級観光地358か所：中国最高ランクの観光地。故宮、万里の長城、兵馬俑、西湖、張家界など。", "국가 5A급 관광지 358곳: 중국 최고 관광지 등급으로 자금성, 만리장성, 병마용, 서호, 장자제 등이 포함됩니다."),
          t4("85 National Tourist Resorts (国家级旅游度假区): leading leisure and nature destinations such as Yalong Bay, Yangshuo Yulong River and Changbai Mountain.", "85处国家级旅游度假区：亚龙湾、阳朔遇龙河、长白山等优质休闲与自然度假目的地。", "国家級観光リゾート85か所：亜龍湾、陽朔・遇龍河、長白山などの自然と滞在を楽しむエリア。", "국가급 관광 휴양지 85곳: 야룽만, 양숴 위룽허, 창바이산 등 대표 자연·휴양 지역입니다."),
          t4("848 Five-Star Tourist Hotels (五星级旅游饭店): officially certified five-star accommodation; confirm passport check-in and international card payment with the hotel before booking.", "848家五星级旅游饭店：官方认证的五星级住宿；预订前请向酒店确认外籍护照入住及国际银行卡支付方式。", "五つ星観光ホテル848軒：公式認定の宿泊施設。予約前に外国旅券でのチェックインと国際カード決済を確認してください。", "5성급 관광 호텔 848곳: 공식 인증 숙소입니다. 예약 전 외국 여권 체크인과 해외 카드 결제 가능 여부를 호텔에 확인하세요."),
        ].map((description, index) => (
          <div key={index} className="rounded-xl border border-slate-200 bg-stone-50 p-4 text-sm leading-relaxed text-slate-700">
            {tx(description, lang)}
          </div>
        ))}
      </div>
      <a href={SOURCE} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-red-700 underline decoration-red-200 underline-offset-4 hover:text-red-900">
        {tx(t4("Official Source: Ministry of Culture and Tourism Public Tourism Service Portal (lyfw.mct.gov.cn) ↗", "官方原文出处：中华人民共和国文化和旅游部 · 大众旅游服务栏目 (lyfw.mct.gov.cn) ↗", "公式出典：中華人民共和国文化観光部・大衆観光サービス欄 (lyfw.mct.gov.cn) ↗", "공식 출처: 중화인민공화국 문화여유부 대중관광 서비스 포털 (lyfw.mct.gov.cn) ↗"), lang)}
      </a>

      <div className="mt-7">
        <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label={tx(t4("Map and ranking metric", "地图与排序指标", "地図とランキング指標", "지도 및 순위 지표"), lang)}>
          {metrics.map((item) => (
            <button key={item.id} type="button" aria-pressed={metric === item.id} onClick={() => setMetric(item.id)} className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${metric === item.id ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"}`}>
              {tx(item.label, lang)} · {item.count}
            </button>
          ))}
        </div>
        <figure>
          <div className="rounded-2xl border border-slate-200 overflow-hidden bg-stone-100">
            <img src={image} alt={`${tx(metrics.find((item) => item.id === metric)!.label, lang)} · ${tx(t4("official MCT provincial map", "文旅部官方分省地图", "文化観光部公式省別地図", "문화여유부 공식 성별 지도"), lang)}`} className="w-full h-auto block" />
          </div>
          <figcaption className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs leading-relaxed text-slate-500">
            <span>{tx(t4("Map Approval No. GS(2021)7071", "审图号：GS(2021)7071", "地図審査番号：GS(2021)7071", "지도 심사 번호: GS(2021)7071"), lang)}</span>
            <a href={image} target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-900">{tx(t4("Open full-res image in new tab ↗", "在新标签页打开高清原图 ↗", "高解像度画像を新しいタブで開く ↗", "고해상도 이미지를 새 탭에서 열기 ↗"), lang)}</a>
            <a href={SOURCE} target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-900">{tx(t4("Official MCT source ↗", "文旅部官方出处 ↗", "文化観光部公式出典 ↗", "문화여유부 공식 출처 ↗"), lang)}</a>
          </figcaption>
        </figure>
        <div className="mt-7">
          <h3 className="text-lg font-bold text-slate-900">{tx(t4("Province quick finder", "各省数据速查", "省別データ早見表", "성·시별 통계 바로 찾기"), lang)}</h3>
          <p className="mt-1 text-xs text-slate-500">{tx(t4("Rank all 31 mainland provinces by the official map's three categories.", "按官方地图的三项指标排序查看内地31个省级地区。", "公式地図の3指標で中国大陸31省級地域を並べ替えます。", "공식 지도의 세 지표로 중국 본토 31개 성급 지역을 정렬합니다."), lang)}</p>
          <ol className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
            {ranking.slice(0, showAll ? 31 : 12).map((item, index) => (
              <li key={item.name.zh}>
                <button type="button" aria-expanded={selectedProvince === item.name.zh} aria-controls="mct-province-list" onClick={() => setSelectedProvince((current) => current === item.name.zh ? null : item.name.zh)} className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-sm transition ${selectedProvince === item.name.zh ? "border-red-300 bg-red-50" : "border-slate-200 bg-slate-50/70 hover:border-slate-400"}`}>
                  <span className="min-w-0 truncate"><span className="mr-2 font-mono text-xs text-slate-400">{String(index + 1).padStart(2, "0")}</span>{tx(item.name, lang)}</span>
                  <strong className="font-mono text-slate-900">{item[metric]}</strong>
                </button>
              </li>
            ))}
          </ol>
          {selectedProvince && (
            <div id="mct-province-list" className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-semibold text-slate-900">
                  {tx(provinces.find((item) => item.name.zh === selectedProvince)!.name, lang)} · {tx(metrics.find((item) => item.id === metric)!.label, lang)} ({mctProvinceLists[selectedProvince]?.[metric].length ?? 0})
                </h4>
                <button type="button" onClick={() => setSelectedProvince(null)} className="shrink-0 text-sm text-slate-500 hover:text-slate-900" aria-label={tx(t4("Close list", "收起名单", "一覧を閉じる", "목록 닫기"), lang)}>×</button>
              </div>
              <ol className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {(mctProvinceLists[selectedProvince]?.[metric] ?? []).map((entry, index) => (
                  <li key={`${entry.zh}-${index}`} className="flex gap-2 border-b border-slate-100 pb-2 text-sm leading-relaxed">
                    <span className="shrink-0 font-mono text-xs text-slate-400">{String(index + 1).padStart(2, "0")}</span>
                    <span><span className="text-slate-900">{tx(entry, lang)}</span>{lang !== "zh" && <span className="mt-0.5 block text-xs text-slate-500">{entry.zh}</span>}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
          <button type="button" onClick={() => setShowAll((value) => !value)} className="mt-3 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-red-700 hover:underline" aria-expanded={showAll}>
            {showAll ? tx(t4("Show top 12", "只看前12名", "上位12件を表示", "상위 12곳만 보기"), lang) : tx(t4("Show all 31 provinces", "查看全部31个省级地区", "全31省級地域を表示", "31개 성급 지역 모두 보기"), lang)} <ArrowUpRight className="h-4 w-4" />
          </button>
          {metric === "a5" && <p className="mt-2 text-xs leading-relaxed text-slate-500">
            {tx(
              t4(
                "Hukou Waterfall appears in both Shanxi and Shaanxi provincial counts; the national total of 358 removes this duplicate.",
                "壶口瀑布同时计入山西和陕西的分省数据；全国358处总数已去重。",
                "壺口瀑布は山西・陝西両省の数に含まれますが、全国計358か所では重複を除いています。",
                "후커우 폭포는 산시성과 섬서성에 모두 집계되지만, 전국 총계 358곳에서는 중복을 제외합니다."
              ),
              lang
            )}
          </p>}
        </div>
      </div>
    </section>
  );
}
