import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLang, t4, tx } from "@/lib/i18n";
import { buildMetadata, breadcrumbLd } from "@/lib/seo";
import { LAST_UPDATED, SITE } from "@/lib/site";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { SafeEmail } from "@/components/SafeEmail";

type P = { params: Promise<{ lang: string }> };
const title = t4("Privacy Policy", "隐私政策", "プライバシーポリシー", "개인정보 처리방침");
const description = t4(
  "How GoChina handles browser storage, cookies, Google Analytics, Google AdSense advertising, and your GDPR/CCPA privacy rights.",
  "GoChina 如何处理浏览器本地存储、Cookie、Google Analytics、Google AdSense 广告，以及你的 GDPR/CCPA 隐私权利。",
  "GoChinaにおけるブラウザのローカルストレージ、Cookie、Google Analytics、Google AdSense広告の取り扱い、およびGDPR・CCPAに基づくプライバシー権利について説明します。",
  "GoChina의 브라우저 로컬 스토리지, 쿠키, Google Analytics, Google AdSense 광고 처리 방식과 GDPR/CCPA에 따른 개인정보 보호 권리를 안내합니다."
);

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata({ lang, path: "/privacy", title, description });
}

export default async function PrivacyPage({ params }: P) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const sections = [
    {
      h: t4("1. Information we do NOT collect", "1. 我们不收集的信息", "1. 当サイトが収集しない情報", "1. 수집하지 않는 정보"),
      p: t4(
        `${SITE.name} does not require user registration, accounts, or logins. All interactive calculators (Visa-Free Checker, Payment Fee Calculator, Ticket Alarm, Allergy Card Builder, Taxi Address Card, and Packing Checklist) run 100% locally inside your web browser. We never upload, store, or transmit your passport details, travel dates, hotel addresses, or health/allergy selections to any server.`,
        `${SITE.name} 不需要用户注册、创建账号或登录。所有交互式计算器（免签检查器、支付手续费计算器、放票闹钟、过敏卡生成器、打车地址卡和行前清单）均 100% 在你的浏览器本地运行。我们绝不会将你的护照信息、出行日期、酒店地址或健康/过敏选项上传、存储或传输到任何服务器。`,
        `${SITE.name}では会員登録、アカウント作成、ログインは一切不要です。すべてのインタラクティブツール（ビザ免除チェッカー、決済手数料計算機、チケット発売アラーム、アレルギーカード作成、タクシー用住所カード、持ち物チェックリスト）は、お客様のブラウザ内で100%ローカル動作します。パスポート情報、渡航日程、ホテル住所、健康・アレルギー選択内容をサーバーへアップロード、保存、送信することは一切ありません。`,
        `${SITE.name}는 회원가입, 계정 생성 또는 로그인을 요구하지 않습니다. 모든 인터랙티브 도구(무비자 확인기, 결제 수수료 계산기, 티켓 오픈 알람, 알레르기 카드 생성기, 택시용 주소 카드, 여행 준비물 체크리스트)는 사용자의 웹 브라우저 내에서 100% 로컬로 작동합니다. 여권 정보, 여행 일정, 호텔 주소, 건강·알레르기 선택 내역을 어떤 서버로도 업로드, 저장 또는 전송하지 않습니다.`
      ),
    },
    {
      h: t4("2. Local browser storage (localStorage & offline cache)", "2. 浏览器本地存储（localStorage 与离线缓存）", "2. ブラウザのローカル保存（localStorage・オフラインキャッシュ）", "2. 브라우저 로컬 저장소(localStorage 및 오프라인 캐시)"),
      p: t4(
        "To save your checklist progress, hotel taxi address card, and dietary allergy selections across visits—and to allow offline viewing when you have no mobile signal—our website stores your inputs in your browser's localStorage and service worker cache. You can clear this data at any time through your browser settings.",
        "为了在多次访问间保存你的行前清单进度、打车酒店地址卡和饮食过敏选项，并支持在无信号时离线查看，本网站会将你的输入保存在浏览器的 localStorage 和 Service Worker 缓存中。你可以随时在浏览器设置中清除这些数据。",
        "チェックリストの進捗、タクシー用ホテル住所カード、食事アレルギー設定を再訪問時にも保持し、電波のない環境でもオフライン閲覧できるようにするため、入力データはブラウザのlocalStorageおよびService Workerキャッシュに保存されます。これらのデータはブラウザの設定からいつでも削除できます。",
        "재방문 시 체크리스트 진행 상황, 택시용 호텔 주소 카드, 식이 알레르기 설정을 유지하고, 모바일 신호가 없는 환경에서도 오프라인으로 열람할 수 있도록 입력 내용은 브라우저의 localStorage와 서비스 워커(Service Worker) 캐시에 저장됩니다. 이 데이터는 브라우저 설정에서 언제든지 삭제할 수 있습니다."
      ),
    },
    {
      h: t4("3. Google Analytics 4", "3. Google Analytics 4（谷歌分析）", "3. Google Analytics 4", "3. Google Analytics 4"),
      p: t4(
        "We may use Google Analytics 4 (GA4) to understand aggregate traffic patterns (such as which guides are most helpful and which countries visitors arrive from). Google Analytics uses cookies or similar identifiers to measure site usage. You can opt out of Google Analytics across all websites by installing the Google Analytics Opt-out Browser Add-on.",
        "我们可能使用 Google Analytics 4（GA4）来了解汇总的流量情况（例如哪些指南最有帮助、访客来自哪些国家）。Google Analytics 使用 Cookie 或类似标识符来衡量网站使用情况。你可以通过安装 Google Analytics 停用浏览器插件在所有网站上退出统计。",
        "当サイトでは、全体のアクセス傾向（どのガイドがよく読まれているか、どの国からの訪問が多いかなど）を把握するためにGoogle Analytics 4（GA4）を利用する場合があります。Google AnalyticsはCookie等の識別子を使用して利用状況を計測します。Google Analytics オプトアウト アドオンをブラウザにインストールすることで、すべてのウェブサイトで計測を無効化できます。",
        "당사는 전반적인 트래픽 패턴(가장 유용한 가이드, 방문자의 국가 분포 등)을 파악하기 위해 Google Analytics 4(GA4)를 사용할 수 있습니다. Google Analytics는 쿠키 또는 유사 식별자를 사용해 사이트 이용 현황을 측정합니다. Google Analytics 차단 브라우저 부가기능을 설치하면 모든 웹사이트에서 데이터 수집을 거부할 수 있습니다."
      ),
    },
    {
      h: t4("4. Google AdSense & third-party advertising cookies", "4. Google AdSense 与第三方广告 Cookie", "4. Google AdSenseと第三者配信の広告Cookie", "4. Google AdSense 및 제3자 광고 쿠키"),
      p: t4(
        "We use Google AdSense to display advertisements. Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this website or other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the Internet. You may opt out of personalized advertising by visiting Google Ads Settings (https://adssettings.google.com) or www.aboutads.info.",
        "我们使用 Google AdSense 展示广告。包括 Google 在内的第三方供应商会使用 Cookie，根据用户此前对本网站或其他网站的访问记录来投放广告。Google 使用广告 Cookie 使其及其合作伙伴能够根据你对本网站和/或互联网上其他网站的访问情况向你展示广告。你可以访问 Google 广告设置（https://adssettings.google.com）或 www.aboutads.info 选择退出个性化广告。",
        "当サイトでは広告配信にGoogle AdSenseを使用しています。Googleを含む第三者配信事業者は、当サイトや他サイトへの過去のアクセス情報に基づき広告を配信するためCookieを使用します。Googleが広告Cookieを使用することにより、お客様が当サイトや他のサイトにアクセスした際の情報に基づいて、Googleやそのパートナーが適切な広告を表示できます。パーソナライズ広告は、Google 広告設定（https://adssettings.google.com）または www.aboutads.info から無効化できます。",
        "당사는 광고 게재를 위해 Google AdSense를 사용합니다. Google을 포함한 제3자 광고 사업자는 사용자의 본 사이트 또는 다른 웹사이트 이전 방문 기록을 바탕으로 광고를 제공하기 위해 쿠키를 사용합니다. Google은 광고 쿠키를 사용하여 본 사이트 및 인터넷상의 다른 사이트 방문 기록에 기반한 광고를 Google 및 파트너사가 제공할 수 있도록 합니다. 맞춤형 광고는 Google 광고 설정(https://adssettings.google.com) 또는 www.aboutads.info에서 해제할 수 있습니다."
      ),
    },
    {
      h: t4("5. Consent Mode for EEA, UK & Switzerland visitors (GDPR)", "5. 面向欧洲经济区、英国和瑞士访客的同意模式（GDPR）", "5. EEA・英国・スイスの訪問者向け同意モード（GDPR）", "5. EEA·영국·스위스 방문자 동의 모드(GDPR)"),
      p: t4(
        "For visitors located in the European Economic Area (EEA), the United Kingdom, and Switzerland, our site implements Google Consent Mode v2: advertising and analytics storage default to denied until you grant consent via our Google-certified Consent Management Platform (CMP) banner. You may change or withdraw your consent at any time.",
        "对于位于欧洲经济区（EEA）、英国和瑞士的访客，本网站采用 Google Consent Mode v2：在通过经 Google 认证的同意管理平台（CMP）横幅获得你的同意之前，广告和分析存储默认处于拒绝状态。你可以随时更改或撤回你的同意。",
        "欧州経済領域（EEA）、英国、スイスからアクセスされる訪問者に対し、当サイトではGoogle Consent Mode v2を導入しています。Google認定の同意管理プラットフォーム（CMP）バナーで同意をいただくまで、広告および分析用のストレージはデフォルトで拒否されます。同意内容はいつでも変更または撤回できます。",
        "유럽경제지역(EEA), 영국, 스위스에 거주하는 방문자를 위해 본 사이트는 Google Consent Mode v2를 적용하고 있습니다. Google 인증 동의 관리 플랫폼(CMP) 배너를 통해 동의하기 전까지 광고 및 분석 저장소는 기본 거부 상태로 유지됩니다. 동의 여부는 언제든지 변경하거나 철회할 수 있습니다."
      ),
    },
    {
      h: t4("6. External & affiliate links", "6. 外部链接与联盟推广链接", "6. 外部リンクおよびアフィリエイトリンク", "6. 외부 링크 및 제휴 링크"),
      p: t4(
        "Our pages link to external websites (such as official government portals, Trip.com, eSIM providers, and financial apps). Once you leave our site, those websites' own privacy policies apply. Affiliate links may set a referral cookie on the partner's domain so they know you came from our guide.",
        "我们的页面会链接至外部网站（如官方政务平台、Trip.com、eSIM 服务商和金融应用）。一旦离开本网站，即适用对应网站的隐私政策。联盟推广链接可能会在合作方域名下设置引荐 Cookie，以便对方识别你来自本指南。",
        "当サイトの各ページには外部サイト（政府公式ポータル、Trip.com、eSIM事業者、金融アプリなど）へのリンクが含まれます。当サイトを離れた後は、遷移先サイトのプライバシーポリシーが適用されます。アフィリエイトリンクでは、当ガイド経由の訪問であることを識別するため、提携先ドメイン上で紹介用Cookieが設定される場合があります。",
        "본 사이트의 페이지에는 외부 웹사이트(공식 정부 포털, Trip.com, eSIM 제공업체, 금융 앱 등)로 연결되는 링크가 포함되어 있습니다. 본 사이트를 벗어나면 해당 웹사이트의 개인정보 처리방침이 적용됩니다. 제휴 링크의 경우, 본 가이드를 통해 유입되었음을 확인하기 위해 제휴사 도메인에 추천 쿠키가 설정될 수 있습니다."
      ),
    },
    {
      h: t4("7. Contact regarding privacy", "7. 隐私相关联系", "7. プライバシーに関するお問い合わせ", "7. 개인정보 관련 문의"),
      p: t4(
        `If you have any questions about this Privacy Policy or wish to exercise your privacy rights under GDPR or CCPA, please email our editorial desk below. Last updated: ${LAST_UPDATED}.`,
        `如果你对本隐私政策有任何疑问，或希望行使 GDPR / CCPA 下的隐私权利，请通过下方邮箱联系我们。最后更新日期：${LAST_UPDATED}。`,
        `本プライバシーポリシーに関するご質問や、GDPR・CCPAに基づくプライバシー権利の行使をご希望の場合は、下記のメールアドレスまでご連絡ください。最終更新日：${LAST_UPDATED}。`,
        `본 개인정보 처리방침에 대한 문의 사항이 있거나 GDPR 또는 CCPA에 따른 개인정보 보호 권리를 행사하고자 하는 경우 아래 이메일로 연락해 주세요. 최종 업데이트: ${LAST_UPDATED}.`
      ),
      showEmail: true,
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbLd(lang, [{ name: tx(t4("Home", "首页", "ホーム", "홈"), lang), path: "/" }, { name: tx(title, lang), path: "/privacy" }])} />
      <PageHeader lang={lang} title={tx(title, lang)} subtitle={tx(description, lang)} crumbs={[{ label: tx(title, lang) }]} />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
        {sections.map((s, i) => (
          <section key={i} className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">{tx(s.h, lang)}</h2>
            <p className="mt-2 leading-relaxed text-slate-700">{tx(s.p, lang)}</p>
            {"showEmail" in s && s.showEmail && (
              <p className="mt-2 text-sm text-slate-700">
                Email: <SafeEmail className="select-all font-semibold text-slate-900" />
              </p>
            )}
          </section>
        ))}
        <section className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm leading-relaxed text-slate-700">
          <h2 className="text-base font-bold text-slate-900">
            {tx(
              t4(
                "Google Advertising & Privacy Controls",
                "Google 广告与隐私管理官方入口",
                "Google 広告・プライバシー設定公式リンク",
                "Google 광고 및 개인정보 설정 공식 링크"
              ),
              lang
            )}
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-red-700 underline underline-offset-2 hover:text-red-800"
              >
                {tx(
                  t4(
                    "How Google uses data when you use our partners' sites or apps",
                    "Google 如何在您使用合作伙伴网站或应用时使用数据",
                    "Google のサービスを使用するサイトやアプリから収集した情報の Google による使用",
                    "파트너 사이트 또는 앱을 사용할 때 Google에서 데이터를 사용하는 방식"
                  ),
                  lang
                )}
              </a>
            </li>
            <li>
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-red-700 underline underline-offset-2 hover:text-red-800"
              >
                {tx(
                  t4("Google Advertising Privacy & Opt-Out Controls", "Google 广告隐私政策与个性化广告退出指南", "Google 広告プライバシー・パーソナライズ広告の管理", "Google 광고 개인정보 보호 및 맞춤형 광고 관리"),
                  lang
                )}
              </a>
            </li>
            <li>
              <a
                href="https://optout.aboutads.info/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-red-700 underline underline-offset-2 hover:text-red-800"
              >
                {tx(
                  t4("Digital Advertising Alliance (aboutads.info) Opt-Out", "第三方广告退出工具（aboutads.info）", "第三者配信広告のオプトアウト（aboutads.info）", "제3자 맞춤형 광고 수신 거부 (aboutads.info)"),
                  lang
                )}
              </a>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
