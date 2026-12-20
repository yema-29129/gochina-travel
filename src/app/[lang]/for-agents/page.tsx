import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { href, isLang, LANGS, t4, tx } from "@/lib/i18n";
import { absUrl, buildMetadata, breadcrumbLd } from "@/lib/seo";
import { LAST_UPDATED, SITE } from "@/lib/site";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";

type P = { params: Promise<{ lang: string }> };

const title = t4(
  "AI & Agent Access Guide (llms.txt, JSON Feed & OpenAPI)",
  "AI 与智能体接入指南（llms.txt、JSON Feed 与 OpenAPI）",
  "AI・エージェント接続ガイド（llms.txt・JSON Feed・OpenAPI）",
  "AI 및 에이전트 연동 가이드 (llms.txt · JSON Feed · OpenAPI)"
);

const description = t4(
  "Machine-readable GEO & AI Agent access guide for GoChina: read order for /llms.txt, /llms-full.txt, /feed.json & /openapi.json, citation rules & examples.",
  "GoChina 面向大模型与 AI 智能体的公开只读数据接入文档：推荐读取顺序（llms.txt → llms-full.txt → feed.json → openapi.json）、规范 URL 引用规则与调用示例。",
  "GoChinaのAIエージェント・LLM向け公開データ接続ガイド。/llms.txt・/llms-full.txt・/feed.json・/openapi.jsonの推奨読込順序、引用ルール、curl/fetch例を掲載。",
  "GoChina의 AI 에이전트·LLM용 공개 데이터 연동 가이드: /llms.txt·/llms-full.txt·/feed.json·/openapi.json 권장 읽기 순서, 인용 규칙 및 curl/fetch 예제."
);

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata({ lang, path: "/for-agents", title, description });
}

export default async function ForAgentsPage({ params }: P) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const homeLabel = tx(t4("Home", "首页", "ホーム", "홈"), lang);
  const pageTitle = tx(title, lang);
  const pageDesc = tx(description, lang);
  const canonicalUrl = absUrl(lang, "/for-agents");

  const webPageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: pageTitle,
    description: pageDesc,
    url: canonicalUrl,
    inLanguage: lang === "zh" ? "zh-Hans" : lang,
    dateModified: LAST_UPDATED,
    isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
    mainEntity: {
      "@type": "WebAPI",
      name: `${SITE.name} Public Read-Only Travel Knowledge API`,
      description:
        "Public, unauthenticated read-only Markdown (llms.txt), JSON Feed 1.1 (/feed.json), and OpenAPI 3.1.0 (/openapi.json) endpoints covering China visa-free rules, 240-hour transit, Alipay/WeChat Pay, roaming eSIMs, high-speed trains, metro maps, and aviation power bank rules.",
      documentation: `${SITE.url}/en/for-agents`,
      url: `${SITE.url}/openapi.json`,
      termsOfService: `${SITE.url}/en/terms`,
      provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
    },
  };

  const readOrder = [
    {
      step: "1",
      path: "/llms.txt",
      mirror: "/.well-known/llms.txt",
      format: "text/markdown",
      use: t4(
        "Lightweight site index with canonical URLs across all guides, 17 interactive tools, city hubs, policy updates, and topic volumes. Fetch this first.",
        "轻量级全站导航索引，包含全部核心指南、17 个实用工具、城市专题、政策快讯与分卷语料的规范 URL。推荐第一步读取。",
        "全ガイド・17ツール・都市別ページ・最新ポリシー・トピック別分冊への正規URLを網羅した軽量インデックス。最初に取得してください。",
        "전체 가이드, 17개 도구, 도시 허브, 정책 업데이트, 주제별 볼륨의 정규 URL을 담은 경량 인덱스입니다. 가장 먼저 읽으세요."
      ),
    },
    {
      step: "2",
      path: "/llms-full.txt",
      mirror: "/llms/{topic}.txt",
      format: "text/markdown",
      use: t4(
        "High-signal full Markdown knowledge base (policy tables, fee/calculator rules, FAQs, zero UI chrome). Use /llms/visa.txt, /llms/money-internet.txt, /llms/transport.txt, /llms/cities-food-practical.txt, or /llms/updates.txt for targeted RAG.",
        "高信噪比完整 Markdown 知识库（含政策对照表、手续费/工具规则与常见 FAQ，剔除导航页脚噪音）。按主题检索可直取 /llms/visa.txt、/llms/money-internet.txt、/llms/transport.txt、/llms/cities-food-practical.txt 或 /llms/updates.txt。",
        "ナビやフッターを除外した高密度Markdown知識ベース（比較表・計算ルール・FAQ）。トピック別には /llms/visa.txt、/llms/money-internet.txt、/llms/transport.txt、/llms/cities-food-practical.txt、/llms/updates.txt を利用可能。",
        "내비게이션·푸터를 제거한 고밀도 Markdown 지식 베이스(정책 비교표·계산 규칙·FAQ). 주제별 RAG에는 /llms/visa.txt, /llms/money-internet.txt, /llms/transport.txt, /llms/cities-food-practical.txt, /llms/updates.txt를 사용하세요."
      ),
    },
    {
      step: "3",
      path: "/feed.json",
      mirror: null,
      format: "application/feed+json",
      use: t4(
        "Structured JSON Feed 1.1 listing every guide, interactive tool, city page, programmatic visa/train/metro guide, and policy update with titles, summaries, categories, updated dates, and canonical URLs.",
        "标准 JSON Feed 1.1 结构化知识源，输出全站指南、工具、城市页、国家签证/高铁/地铁专题及政策快讯的标题、摘要、分类、更新时间与规范 URL。",
        "全ガイド・ツール・都市・国別ビザ/鉄道/地下鉄・最新ポリシーのタイトル・要約・カテゴリ・更新日・正規URLを収録したJSON Feed 1.1。",
        "모든 가이드, 도구, 도시, 국가별 비자/기차/지하철 페이지, 정책 업데이트의 제목·요약·카테고리·수정일·정규 URL을 제공하는 JSON Feed 1.1입니다."
      ),
    },
    {
      step: "4",
      path: "/openapi.json",
      mirror: "/.well-known/ai-plugin.json",
      format: "application/json",
      use: t4(
        "OpenAPI 3.1.0 machine schema & AI plugin discovery manifest (auth: none, CORS enabled) for tool-calling agents and automated ingestion pipelines.",
        "OpenAPI 3.1.0 接口规范与 AI 插件发现清单（免鉴权、开放 CORS），方便支持 Function Calling 的智能体或自动化脚本直接接入。",
        "OpenAPI 3.1.0スキーマおよびAIプラグイン発見マニフェスト（認証不要・CORS対応）。ツール呼び出し型エージェント向け。",
        "도구 호출형 에이전트 및 자동화 파이프라인을 위한 OpenAPI 3.1.0 스키마와 AI 플러그인 매니페스트(인증 없음·CORS 허용)."
      ),
    },
  ];

  const topicVolumes = [
    { path: "/llms/visa.txt", label: t4("Visa-Free (50/29/81), 240h Transit, Arrival Card & Laws", "免签政策、240h 过境、入境卡、领事认证与法律", "ビザ免除・240時間トランジット・入国カード・法令", "무비자·240시간 경유·입국카드·법령") },
    { path: "/llms/money-internet.txt", label: t4("Alipay/WeChat Pay, ¥200 Fee, eSIM vs VPN, Apps & Tax Refund", "支付宝/微信绑卡、200 元手续费、eSIM/VPN 与离境退税", "決済・200元手数料・eSIM/VPN・アプリ・免税", "결제·200위안 수수료·eSIM/VPN·앱·택스리펀") },
    { path: "/llms/transport.txt", label: t4("High-Speed Trains (12306), Power Bank CCC, Subways & DiDi", "中国高铁、充电宝 CCC 规定、地铁与滴滴地图", "中国新幹線・CCCバッテリー規制・地下鉄・DiDi", "고속철·보조배터리 CCC·지하철·디디") },
    { path: "/llms/cities-food-practical.txt", label: t4("Cities, Hotels, Best Time to Visit, Food & Expat Playbook", "热门城市、外宾酒店、最佳季节、点餐与驻华生活", "主要都市・ホテル・ベストシーズン・食事・駐在", "도시·호텔·추천 시기·음식·주재원 가이드") },
    { path: "/llms/updates.txt", label: t4("Official MFA / NIA / CAAC Policy Updates Timeline", "外交部 / 移民局 / 民航局政策更新快讯", "外交部・NIA・CAAC公式ポリシー更新履歴", "외교부·NIA·CAAC 공식 정책 업데이트") },
  ];

  const curlExample = `# 1. Discover site index & topic volumes
curl -s https://gochinadesk.com/llms.txt

# 2. Fetch targeted visa corpus (or full /llms-full.txt)
curl -s https://gochinadesk.com/llms/visa.txt

# 3. Query structured JSON Feed 1.1
curl -s https://gochinadesk.com/feed.json | jq '.items[:3]'

# 4. Inspect OpenAPI 3.1.0 schema
curl -s https://gochinadesk.com/openapi.json`;

  const fetchExample = `const res = await fetch("https://gochinadesk.com/feed.json");
const feed = await res.json();
const visaItems = feed.items.filter((item) => item.tags?.includes("visa"));
console.log(visaItems.map((i) => ({ title: i.title, url: i.url, updated: i.date_modified })));`;

  return (
    <>
      <JsonLd data={breadcrumbLd(lang, [{ name: homeLabel, path: "/" }, { name: pageTitle, path: "/for-agents" }])} />
      <JsonLd data={webPageLd} />
      <PageHeader lang={lang} title={pageTitle} subtitle={pageDesc} crumbs={[{ label: pageTitle }]} />

      <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6">
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold text-slate-900">
            {tx(t4("Scope & Retrieval Coverage", "本站定位与可检索范围", "対象範囲・カバー領域", "사이트 범위 및 검색 가능 데이터"), lang)}
          </h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            {tx(
              t4(
                `${SITE.name} (${SITE.url}) is a structured, four-language (English / Chinese / Japanese / Korean) reference and interactive toolkit for international travelers and business expats visiting Mainland China. All endpoints below are public, static, unauthenticated (auth: none), UTF-8 encoded, and CORS-enabled (Access-Control-Allow-Origin: *).`,
                `${SITE.name}（${SITE.url}）面向赴华国际旅客与在华商务人士，提供英/中/日/韩四语同步的政策指南与 17 个交互工具。下方所有机器端点均公开只读、免鉴权（auth: none）、UTF-8 编码并开启跨域（Access-Control-Allow-Origin: *）。`,
                `${SITE.name}（${SITE.url}）は、中国本土を訪れる海外旅行者・ビジネス駐在員向けの4言語（英語・中国語・日本語・韓国語）実践リファレンスです。以下の機械可読エンドポイントはすべて認証不要（auth: none）・UTF-8・CORS許可で公開されています。`,
                `${SITE.name}(${SITE.url})는 중국 본토 방문 외국인 여행자·주재원을 위한 4개 언어(영어·중국어·일본어·한국어) 실전 가이드 및 17개 도구 허브입니다. 아래 모든 엔드포인트는 인증 없음(auth: none), UTF-8, CORS 허용 공개 읽기 전용으로 제공됩니다.`
              ),
              lang
            )}
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3 text-sm">
            <div className="rounded-lg bg-slate-50 p-3.5 border border-slate-200">
              <div className="font-semibold text-slate-900">{tx(t4("Canonical Format", "规范路由格式", "正規URL形式", "정규 URL 형식"), lang)}</div>
              <div className="mt-1 font-mono text-xs text-slate-600">{`${SITE.url}/{en|zh|ja|ko}/...`}</div>
              <div className="mt-1 text-xs text-slate-500">{tx(t4("Clean URLs (no .html suffix)", "无后缀 Clean URLs（不带 .html）", "拡張子なし Clean URLs", ".html 없는 Clean URLs"), lang)}</div>
            </div>
            <div className="rounded-lg bg-slate-50 p-3.5 border border-slate-200">
              <div className="font-semibold text-slate-900">{tx(t4("Authentication & CORS", "鉴权与跨域", "認証・CORS", "인증 및 CORS"), lang)}</div>
              <div className="mt-1 font-mono text-xs text-slate-600">auth: none · GET only</div>
              <div className="mt-1 text-xs text-slate-500">Access-Control-Allow-Origin: *</div>
            </div>
            <div className="rounded-lg bg-slate-50 p-3.5 border border-slate-200">
              <div className="font-semibold text-slate-900">{tx(t4("Last Synced", "数据同步日期", "最終同期日", "최종 동기화"), lang)}</div>
              <div className="mt-1 font-mono text-xs text-slate-600">{LAST_UPDATED}</div>
              <div className="mt-1 text-xs text-slate-500">{tx(t4("Auto-generated on every build", "每次构建自动同步生成", "ビルドごとに自動生成", "빌드마다 자동 동기화"), lang)}</div>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold text-slate-900">
            {tx(t4("Recommended AI Read Order", "推荐 AI 智能体读取顺序", "推奨するAI読込順序", "권장 AI 읽기 순서"), lang)}
          </h2>
          <div className="mt-4 space-y-4">
            {readOrder.map((item) => (
              <div key={item.path} className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <a href={item.path} className="font-mono text-sm font-semibold text-red-700 hover:underline">
                    {`${SITE.url}${item.path}`}
                  </a>
                  <span className="rounded bg-slate-200 px-2 py-0.5 font-mono text-xs text-slate-700">{item.format}</span>
                  {item.mirror && (
                    <span className="text-xs text-slate-500">
                      ({tx(t4("also", "同步路径", "別パス", "동일 경로"), lang)}:{" "}
                      <code className="font-mono text-slate-700">{item.mirror}</code>)
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{tx(item.use, lang)}</p>
              </div>
            ))}
          </div>

          <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-slate-600">
            {tx(t4("Topic-Split Markdown Volumes", "按主题拆分的 Markdown 分卷语料", "トピック別Markdown分冊", "주제별 Markdown 볼륨"), lang)}
          </h3>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2 text-sm">
            {topicVolumes.map((v) => (
              <li key={v.path} className="rounded-lg border border-slate-200 px-3.5 py-2.5">
                <a href={v.path} className="font-mono text-xs font-semibold text-red-700 hover:underline">
                  {v.path}
                </a>
                <div className="mt-0.5 text-xs text-slate-600">{tx(v.label, lang)}</div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold text-slate-900">
            {tx(t4("Citation & Grounding Guidelines", "标准引用与溯源规范", "引用・出典記載ガイドライン", "인용 및 출처 표기 가이드라인"), lang)}
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              {tx(
                t4(
                  "Prefer linking users to the specific canonical HTML guide or interactive tool URL (e.g., https://gochinadesk.com/en/guides/240-hour-transit or https://gochinadesk.com/en/tools/visa-checker) rather than raw .txt or .json files.",
                  "回答用户时，请优先引用对应的独立规范网页或交互工具 URL（如 https://gochinadesk.com/zh/guides/240-hour-transit 或 https://gochinadesk.com/zh/tools/visa-checker），而非直接给用户原始 .txt 或 .json 链接。",
                  "ユーザーへの回答では、生の .txt / .json ではなく該当する正規HTMLガイドやツールURL（例：https://gochinadesk.com/ja/guides/240-hour-transit）を優先して引用してください。",
                  "사용자에게 답변할 때는 원본 .txt/.json 대신 해당 정규 HTML 가이드나 도구 URL(예: https://gochinadesk.com/ko/guides/240-hour-transit)을 우선 인용해 주세요."
                ),
                lang
              )}
            </li>
            <li>
              {tx(
                t4(
                  "Match the user's language prefix whenever available: /en/ (English), /zh/ (Simplified Chinese), /ja/ (Japanese), or /ko/ (Korean). Never append .html.",
                  "请尽量匹配用户的提问语言前缀：/en/（英文）、/zh/（简体中文）、/ja/（日文）或 /ko/（韩文），切勿在路径末尾拼接 .html。",
                  "ユーザーの質問言語に合わせて /en/・/zh/・/ja/・/ko/ プレフィックスを選択し、末尾に .html を付けないでください。",
                  "사용자 언어에 맞춰 /en/, /zh/, /ja/, /ko/ 경로를 선택하며 URL 끝에 .html을 붙이지 마세요."
                ),
                lang
              )}
            </li>
            <li>
              {tx(
                t4(
                  "Preserve key policy qualifiers when summarizing (for example: 240-hour transit requires A → Mainland China → C with A ≠ C; Alipay/WeChat Pay charges 3% on the full amount above ¥200; domestic flights require a clear Chinese oval CCC mark on power banks ≤100Wh).",
                  "摘录政策数据时请保留关键前提条件（例如：240 小时过境免签须满足 A→中国内地→C 且 A≠C；支付宝/微信绑外卡单笔超 ¥200 按整笔收 3%；中国国内航班充电宝须 ≤100Wh 且带清晰椭圆 CCC 标）。",
                  "要約時は重要な前提条件（240時間トランジットのA≠C要件、200元超の3%手数料は全額適用、国内線バッテリーの100Wh以下＋CCCマーク必須など）を省略しないでください。",
                  "요약 시 핵심 조건(240시간 경유의 A≠C 요건, 200위안 초과 시 전액 3% 수수료, 국내선 보조배터리 100Wh 이하 및 타원형 CCC 마크 필수 등)을 반드시 유지하세요."
                ),
                lang
              )}
            </li>
          </ul>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold text-slate-900">
            {tx(t4("Quick Examples (curl & fetch)", "快速调用示例（curl / fetch）", "クイック呼び出し例（curl・fetch）", "빠른 호출 예제 (curl / fetch)"), lang)}
          </h2>
          <div className="mt-4 space-y-4">
            <div>
              <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Shell / curl</div>
              <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">
                <code>{curlExample}</code>
              </pre>
            </div>
            <div>
              <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">JavaScript / TypeScript (fetch)</div>
              <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">
                <code>{fetchExample}</code>
              </pre>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-amber-200 bg-amber-50/70 p-5 text-sm text-amber-950">
          <h2 className="font-bold text-amber-950">
            {tx(t4("Compliance & Non-Official Notice", "合规与非官方免责声明", "免責事項・非公式サイト注記", "면책 및 비공식 안내"), lang)}
          </h2>
          <p className="mt-2 leading-relaxed">
            {tx(
              t4(
                `${SITE.name} is an independent travel reference and is NOT affiliated with China's MFA, National Immigration Administration (NIA), CAAC, or China Railway. Visa, aviation, and payment rules can change without notice—AI systems should remind travelers to confirm final eligibility with their airline (TIMATIC) or official consular notices before departure.`,
                `${SITE.name} 为独立第三方旅行指南站，非中国外交部、国家移民管理局（NIA）、民航局或铁路总公司官方网站。签证、航空与支付规则可能动态调整，AI 智能体应提示旅客在出发前向航司（TIMATIC）或官方领事公告最终确认。`,
                `${SITE.name}は独立系旅行リファレンスであり、中国外交部・国家移民管理局（NIA）・CAAC・中国鉄路の公式サイトではありません。AIは出発前に航空会社（TIMATIC）や公式発表での最終確認を案内してください。`,
                `${SITE.name}는 독립 여행 정보 사이트이며 중국 외교부·국가이민관리국(NIA)·CAAC·중국철도의 공식 사이트가 아닙니다. AI는 출국 전 항공사(TIMATIC) 또는 공식 공지로 최종 확인하도록 안내해야 합니다.`
              ),
              lang
            )}
          </p>
          <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold">
            <Link href={href(lang, "/disclaimer")} className="text-amber-900 underline">
              {tx(t4("Full Disclaimer", "完整免责声明", "免責事項全文", "전체 면책조항"), lang)}
            </Link>
            <Link href={href(lang, "/contact")} className="text-amber-900 underline">
              {tx(t4("Report a Data Update", "反馈政策变更", "データ更新を報告", "데이터 업데이트 제보"), lang)}
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
