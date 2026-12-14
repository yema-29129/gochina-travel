import type { Guide } from "@/data/types";
import { t4 } from "@/lib/i18n";

const guide: Guide = {
  slug: "china-apostille-legalisation",
  category: "visa",
  icon: "visa",
  title: t4(
    "China Apostille & Consular Legalisation (2026): Who Needs It, e-Apostille & Country Guide",
    "中国海牙附加证明书（Apostille）与领事认证攻略（2026）：谁需要办、怎么省掉使馆跑腿",
    "中国アポスティーユ・領事認証完全ガイド（2026）：対象国・電子申請・認証確認まとめ",
    "중국 아포스티유·영사확인 완벽 가이드 (2026): 필요 대상·전자 아포스티유·국가별 절차"
  ),
  seoTitle: t4(
    "Apostille for China (2026): Hague Countries, Consular Legalisation, e-Apostille & Verification",
    "2026 送中国使用公文书怎么办海牙认证（Apostille）与领事认证？国家清单、电子办理与在线核查",
    "中国 アポスティーユ・公印確認・領事認証（2026最新）：必要書類・外務省手続き・オンライン照会",
    "중국 아포스티유·영사확인 방법 (2026): 해아협약국·외교부 절차·온라인 진위 확인"
  ),
  summary: t4(
    "Skip the Chinese embassy queue! Plain-English 2026 guide to China's Hague Apostille vs. 2-step Consular Legalisation for degrees, criminal records, marriage/birth certificates & POAs—plus e-Apostille & online verification links.",
    "告别两头跑大使馆！2026 外国人来华公文书海牙附加证明书（Apostille）与领事双认证实操指南：普通游客无需办理，覆盖学历、无犯罪、结婚/出生证与委托书，附电子附加证明书与官方核查入口。",
    "中国大使館での領事認証が不要に！学歴証明・無犯罪証明・婚姻/出生証明・委任状などを中国本土で使うためのアポスティーユ（ハーグ条約）と領事認証の違い、日本外務省手続き・中国e-Apostille・オンライン照会を解説。",
    "중국 대사관 영사확인 생략! 학위증·범죄경력증명서·혼인/출생증명서·위임장 등 중국 본토 제출 서류의 아포스티유 vs 2단계 영사확인 구분, 한국 외교부 발급 절차, 전자 아포스티유 및 공식 진위 확인 링크 총정리."
  ),
  updated: "2026-12-15",
  readMin: 9,
  keyPoints: [
    t4(
      "Short-term tourists (30-day visa-free, 240-hour transit, or standard L tourist visa) do NOT need an Apostille or consular legalisation. You only need this when using official foreign documents in China (work permit, marriage, birth, study, property POA, company setup) or Chinese documents abroad.",
      "普通短期游客（30 天免签、240 小时过境、普通 L 签旅游）完全不需要办理！只有在华工作（Z 签学历/无犯罪）、结婚探亲（结婚证/出生证）、留学、涉华房产委托书或注册公司，以及把中国公文书带到国外使用时才需要。",
      "短期観光（30日ビザ免除・240時間トランジット・L観光ビザ）の方は不要です。就労ビザ（学歴・無犯罪証明）、国際結婚・出生届、留学、不動産委任状、法人設立などで公文書を提出する場合のみ必要です。",
      "단기 관광객(30일 무비자·240시간 경유·일반 L비자)은 필요 없습니다! 중국 취업(Z비자 학위·무범죄증명서), 결혼·가족초청, 유학, 부동산 위임장, 법인 설립 등 공식 서류를 제출할 때만 필요합니다."
    ),
    t4(
      "Hague Apostille Convention countries (US, UK, Canada, Australia, Japan, South Korea, Singapore, EU, etc.): get ONE Apostille from your home country's competent authority—NO Chinese Embassy/Consulate legalisation needed anymore!",
      "海牙公约缔约国（美、英、加、澳、日、韩、新加坡、欧盟等）：只需在签发国主管机关办 1 次「附加证明书（Apostille）」，即可直接送中国内地使用，不再需要中国驻外使领馆领事认证！",
      "ハーグ条約締約国（日本・韓国・米国・英国・カナダ・豪州・シンガポール・EU等）発行の公文書は、自国当局の「アポスティーユ」1回のみで中国本土でそのまま有効。中国大使館での領事認証は不要です。",
      "헤이그 아포스티유 협약국(한국·일본·미국·영국·캐나다·호주·싱가포르·EU 등) 발급 서류는 자국 관할 기관의 아포스티유 1회만으로 중국 본토에서 바로 효력이 인정되며, 중국 대사관 영사확인이 필요 없습니다."
    ),
    t4(
      "Non-member countries (e.g., Thailand, Malaysia, Vietnam, UAE, Qatar) AND India (special bilateral non-application with China) still require 2-step Consular Legalisation: local Foreign Ministry authentication → Chinese Embassy/Consulate legalisation.",
      "非缔约国（如泰国、马来西亚、越南、阿联酋、卡塔尔等）以及特殊例外的印度（虽是缔约国但与中国互不适用公约），仍须走传统两步：当地主管机关认证 → 中国驻当地使领馆领事认证。",
      "非締約国（タイ・マレーシア・ベトナム・UAE・カタール等）および例外のインド（中国との間で条約不適用）は、従来どおり2段階の領事認証（現地外務省→駐在の中国大使館・領事館）が必要です。",
      "비협약국(태국·말레이시아·베트남·UAE·카타르 등)과 예외 국가인 인도(중국과 상호 협약 미적용)는 여전히 기존 2단계 영사확인(자국 외교부 인증 → 주재 중국 대사관·영사관 인증)을 거쳐야 합니다."
    ),
    t4(
      "Taking Chinese documents abroad (birth/marriage certificate, China police clearance, degree)? Notarize at a Chinese Notary Public Office (公证处) first, then get an MFA/FAO Apostille—or apply online via China's e-Apostille platform (consular.mfa.gov.cn/APOSTILLE/).",
      "把中国公文书带去国外用（如中国出生证、结婚证、在华无犯罪证明、中国学历）？先去中国公证处公证，再向外交部或授权省市外办申办附加证明书，现已支持通过电子附加证明书平台线上申办。",
      "中国発行の公文書（中国の無犯罪証明・出生/婚姻証明・学位等）を海外へ持ち出す場合：中国の公証処で公証後、中国外交部または地方外事弁公室でアポスティーユを取得（電子申請 e-Apostille にも対応）。",
      "중국 발급 서류(중국 무범죄증명서·출생/혼인증명서·학위 등)를 해외에서 쓸 때: 중국 공증처 공증 후 중국 외교부 또는 지방 외사판공실에서 아포스티유를 발급받으며, 전자 아포스티유(e-Apostille) 온라인 신청도 가능합니다."
    ),
    t4(
      "Instant official authenticity check: verify any Chinese Apostille or consular legalisation certificate anytime on China's official verification portal (consular.mfa.gov.cn/VERIFY/#/hcRzYyAdSgcx).",
      "官方一键验真：中国签发的领事认证书与附加证明书，可随时在外交部「领事认证/附加证明书在线核查系统」扫码或输号核验真伪。",
      "公式オンライン真偽照会：中国発行のアポスティーユ・領事認証書は、中国外交部の公式照会システム（consular.mfa.gov.cn/VERIFY/）でいつでも真正性を確認できます。",
      "공식 진위 확인: 중국 외교부 및 외사판공실이 발급한 아포스티유·영사확인서는 공식 온라인 확인 시스템(consular.mfa.gov.cn/VERIFY/)에서 언제든 진위를 검증할 수 있습니다."
    ),
  ],
  sections: [
    {
      id: "who-needs-apostille",
      heading: t4(
        "First: Do You Actually Need an Apostille for China?",
        "第一步先确认：你到底需不需要办这个？",
        "まずは確認：あなたの渡航にアポスティーユは必要？",
        "먼저 확인: 내 중국 방문에 아포스티유가 정말 필요할까?"
      ),
      blocks: [
        {
          type: "callout",
          tone: "tip",
          title: t4(
            "Relax if you're visiting China for tourism or a short business trip!",
            "纯旅游或短期商务出差？直接跳过，不用办！",
            "観光・短期出張の方は不要です！",
            "단기 관광·출장이라면 신경 쓰지 않으셔도 됩니다!"
          ),
          text: t4(
            "Hotels, flights, 30-day visa-free entry, 240-hour transit, and standard tourist (L) visas do NOT ask for apostilled documents. You only need an Apostille or Consular Legalisation when submitting government-issued or notarized records to Chinese authorities, schools, banks, courts, or employers.",
            "订酒店、30 天免签、240 小时过境或办普通 L 旅游签，都不需要做任何领事认证或海牙附加证明书。只有当你把外国官方/公证文件交到中国政府部门、用人单位、学校、银行、公证处或法院时才需要。",
            "30日ビザ免除・240時間トランジット・一般L観光ビザやホテル宿泊では一切不要です。中国の行政機関・勤務先・学校・裁判所・銀行などに外国の公文書を正式提出する場面でのみ必要になります。",
            "30일 무비자, 240시간 경유, 일반 관광(L) 비자 여행객은 전혀 필요 없습니다. 중국 관공서·기업·학교·법원·은행 등에 해외 공식 서류를 제출해야 할 때만 준비하면 됩니다."
          ),
        },
        {
          type: "table",
          head: [
            t4("Real-Life Scenario", "高频真实场景", "よくある利用シーン", "실제 필요 상황"),
            t4("Documents Usually Requiring Apostille / Legalisation", "通常需要认证的公文书", "認証が求められる主な書類", "인증이 필요한 대표 서류"),
          ],
          rows: [
            [
              t4("Working in China (Z Visa / Work Permit)", "来华工作（Z 签 / 外国人来华工作许可）", "中国就労（Zビザ・外国人工作許可）", "중국 취업 (Z비자 / 외국인 취업허가)"),
              t4(
                "University degree/diploma + national/federal criminal background check (e.g., FBI check, ACRO, RCMP, Japanese Police Certificate)",
                "最高学历学位证书 + 本国无犯罪记录证明（如美国 FBI、英国 ACRO、加拿大 RCMP、日本犯罪经历证明书）",
                "大学の卒業・学位証明書 ＋ 犯罪経歴証明書（無犯罪証明書）",
                "대학 학위증명서 + 범죄경력증명서(무범죄증명서)"
              ),
            ],
            [
              t4("Family Reunion, Marriage & Kids (Q1/S1 Visa, Hukou)", "跨国结婚、探亲团聚与新生儿落户/寄养", "国際結婚・家族帯同（Q1/S1ビザ）・出生手続き", "국제결혼·가족초청(Q1/S1)·출생신고"),
              t4(
                "Marriage certificate, birth certificate, single-status affidavit (Certificate of No Impediment), divorce decree",
                "结婚证、子女出生证明、单身声明书/未婚证明、离婚判决书",
                "婚姻証明書（戸籍謄本）・出生証明書・独身証明書・離婚証明書",
                "혼인관계증명서·출생증명서·미혼증명서·이혼판결문"
              ),
            ],
            [
              t4("Property, Inheritance & Banking in China", "处理中国内地房产买卖、继承或银行委托", "中国本土の不動産売買・相続・銀行手続き", "중국 부동산 매매·상속·은행 위임"),
              t4(
                "Power of Attorney (POA / 委托书), kinship proof, death certificate, same-person declaration (old Chinese ID vs. new foreign passport)",
                "房产买卖/继承授权委托书、亲属关系证明、死亡证明、原中国身份证与现外籍护照「同一人声明」",
                "委任状（POA）・親族関係証明・死亡証明・同一人物宣言書",
                "위임장(POA)·친족관계증명·사망증명서·동일인 확인서"
              ),
            ],
            [
              t4("Setting Up a Company (WFOE / Business)", "在华设立外资企业 / 跨境商事诉讼", "中国での外資法人設立（WFOE）・商事手続き", "중국 외자법인(WFOE) 설립·상사 소송"),
              t4(
                "Certificate of Incorporation, Board Resolution, Good Standing certificate, corporate POA",
                "境外公司注册证书、董事会决议、存续证明、商业授权委托书",
                "法人登記簿謄本・取締役会決議書・存続証明書・法人委任状",
                "법인등기부등본·이사회 결의서·존속증명서·법인 위임장"
              ),
            ],
          ],
        },
      ],
    },
    {
      id: "foreign-to-china",
      heading: t4(
        "Foreign Documents → China: 1-Step Apostille vs. 2-Step Legalisation",
        "外国文件送中国内地用：1 步海牙认证 vs 2 步领事双认证",
        "外国の公文書を中国本土で使う：アポスティーユ vs 領事認証",
        "해외 서류를 중국 본토에서 쓸 때: 아포스티유 vs 2단계 영사확인"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Per the Ministry of Foreign Affairs official rule (cs.mfa.gov.cn/lh/lsrz_149494/lzg/202607/t20260713_11981406.html), everything depends on ONE question: is the country that issued your document a member of the Hague Apostille Convention (and mutually applying it with China)?",
            "根据中国外交部领事服务网官方规定（cs.mfa.gov.cn/lh/lsrz_149494/lzg/202607/t20260713_11981406.html），你的办理流程完全取决于一个问题：**出具这份文件的国家，是不是《海牙取消外国公文书认证要求的公约》缔约国（且与中国互认）？**",
            "中国外交部領事サービス網の公式ルール（cs.mfa.gov.cn/lh/lsrz_149494/lzg/202607/t20260713_11981406.html）では、書類発行国が「ハーグ条約（外国公文書の認証を不要とする条約）」締約国かどうかで手続きが2つに分かれます。",
            "중국 외교부 영사서비스망 공식 규정(cs.mfa.gov.cn/lh/lsrz_149494/lzg/202607/t20260713_11981406.html)에 따라, 서류 발급국이 헤이그 아포스티유 협약국(중국과 상호 적용)인지 여부로 절차가 딱 두 갈래로 나뉩니다."
          ),
        },
        {
          type: "table",
          head: [
            t4("Pathway", "办理路径", "ルート", "절차 구분"),
            t4("Which Countries", "适用国家", "対象国", "대상 국가"),
            t4("Exact Steps & Time Saved", "具体步骤与耗时", "手順とメリット", "진행 단계 및 장점"),
          ],
          rows: [
            [
              t4("Path A: 1-Step Hague Apostille (附加证明书)", "路径 A：1 步海牙附加证明书（Apostille）", "ルートA：アポスティーユ（1段階）", "경로 A: 1단계 헤이그 아포스티유"),
              t4(
                "120+ Convention members: USA, UK, Canada, Australia, New Zealand, Japan, South Korea, Singapore, Germany, France, Italy, Spain, Netherlands, Ireland, Russia, Brazil, Mexico, South Africa, etc.",
                "120+ 缔约国：美国、英国、加拿大、澳大利亚、新西兰、日本、韩国、新加坡、德/法/意/西等欧盟国、俄罗斯、巴西、墨西哥、南非等。",
                "120以上の締約国：日本、韓国、米国、英国、カナダ、豪州、NZ、シンガポール、EU各国、ロシア、ブラジル、メキシコ等。",
                "120여 개 협약국: 한국, 일본, 미국, 영국, 캐나다, 호주, 뉴질랜드, 싱가포르, EU 전역, 러시아, 브라질, 멕시코 등."
              ),
              t4(
                "1. Notarize (if private document like POA or diploma). 2. Get an Apostille from your country's designated authority. DONE — send straight to China! Saves 2–4 weeks and Chinese embassy fees.",
                "① 私人文件（如委托书/学历）先经当地公证；② 到本国主管机关办一张「海牙附加证明书（Apostille）」。完成！直接寄往中国内地使用，省去中国使领馆排队、邮寄与认证费，快 2–4 周。",
                "① 私文書（委任状・卒業証明等）は公証役場で公証 → ② 自国の権限機関（日本なら外務省）でアポスティーユ取得 → 完了！中国大使館への提出不要で2〜4週間短縮。",
                "① 사문서(위임장·학위 등)는 공증 후 → ② 자국 관할 기관(한국은 외교부/법무부)에서 아포스티유 발급 → 끝! 중국 대사관 방문과 수수료 없이 바로 중국 본토에서 사용 가능."
              ),
            ],
            [
              t4("Path B: 2-Step Consular Legalisation (领事双认证)", "路径 B：2 步领事双认证", "ルートB：領事認証（2段階）", "경로 B: 2단계 영사확인"),
              t4(
                "Non-member countries (e.g., Thailand, Malaysia, Vietnam, UAE, Qatar, Kuwait, Egypt, Nigeria, Cuba) PLUS India (objected bilaterally with China).",
                "非海牙缔约国（如泰国、马来西亚、越南、阿联酋、卡塔尔、科威特、埃及、尼日利亚等），外加与中国互不适用海牙公约的印度。",
                "非締約国（タイ、マレーシア、ベトナム、UAE、カタール、クウェート、エジプト等）および中国と相互不適用のインド。",
                "비협약국(태국, 말레이시아, 베트남, UAE, 카타르, 쿠웨이트, 이집트 등) 및 중국과 협약 미적용 국가인 인도."
              ),
              t4(
                "1. Notarize (if needed) + authenticate at that country's Foreign Ministry / competent authority. 2. Submit to the Chinese Embassy/Consulate (or CVASC) in that country for consular legalisation.",
                "① 先经当地公证（如需要）并由该国外交部/主管机关办理认证；② 再提交至中国驻该国使领馆（或当地中国签证申请服务中心）办理领事认证，缺一不可。",
                "① 現地公証＋現地外務省等で公印確認 → ② 駐在の中国大使館・領事館（またはビザセンター）で領事認証を取得。2段階とも必須です。",
                "① 현지 공증 + 해당국 외교부 인증 → ② 주재 중국 대사관·영사관(또는 비자신청센터) 영사확인까지 2단계를 모두 마쳐야 합니다."
              ),
            ],
          ],
        },
        {
          type: "callout",
          tone: "warn",
          title: t4(
            "Major Trap: India Is a Hague Member, But NOT With China!",
            "高频大坑提醒：印度虽是海牙缔约国，但对中国内地不适用！",
            "要注意：インドはハーグ締約国ですが中国との間では不適用！",
            "핵심 주의: 인도는 헤이그 협약국이지만 중국과는 상호 미적용!"
          ),
          text: t4(
            "Because China and India do not apply the Apostille Convention between each other, an Indian MEA Apostille will be REJECTED in mainland China. Indian documents (degrees, police clearance, marriage certificates) must still go through MEA attestation + Chinese Embassy/Consulate legalisation in India. Always double-check China's latest official member list at cs.mfa.gov.cn/dygmd/202607/t20260724_11991225.html.",
            "由于中印之间互不适用《海牙公约》，印度外交部（MEA）签发的海牙附加证明书送往中国内地会被拒收！印度出具的学历、无犯罪、结婚证等仍须办理 MEA 认证 + 中国驻印度使领馆领事认证。出发前建议在外交部最新缔约国名单页核验：cs.mfa.gov.cn/dygmd/202607/t20260724_11991225.html。",
            "中国とインドの間ではハーグ条約が相互適用されないため、インド外務省（MEA）のアポスティーユは中国本土で受理されません。インド発行書類は引き続き中国大使館での領事認証が必要です。最新対象国一覧：cs.mfa.gov.cn/dygmd/202607/t20260724_11991225.html",
            "중국과 인도는 헤이그 협약을 상호 적용하지 않으므로 인도 외교부(MEA) 아포스티유는 중국 본토에서 거절됩니다. 인도 발급 서류는 반드시 주인도 중국 대사관 영사확인을 거쳐야 합니다. 최신 협약국 명단: cs.mfa.gov.cn/dygmd/202607/t20260724_11991225.html"
          ),
        },
      ],
    },
    {
      id: "where-to-get-apostille",
      heading: t4(
        "Where to Get an Apostille in Major Countries (Quick Lookup)",
        "主流国家去哪办海牙附加证明书（Apostille）速查表",
        "主要国の「アポスティーユ」申請先クイック一覧",
        "주요 국가별 아포스티유 발급 기관 한눈에 보기"
      ),
      blocks: [
        {
          type: "table",
          head: [
            t4("Issuing Country", "文件签发国", "発行国", "서류 발급국"),
            t4("Official Apostille Authority", "官方海牙认证受理机构", "公式申請先", "공식 아포스티유 발급처"),
            t4("Key Local Tip", "避坑要点", "現地手続きのコツ", "실전 팁"),
          ],
          rows: [
            [
              t4("United States", "美国", "米国", "미국"),
              t4("State-level docs → State Secretary of State; Federal docs (FBI check) → U.S. Dept. of State (Washington, D.C.)", "州级文件（出生/结婚/学历公证）→ 所在州州务卿办公室；联邦文件（FBI 无犯罪）→ 美国国务院", "州発行書類→各州務長官／連邦書類（FBI無犯罪）→米国務省", "주 발급 서류→해당 주 국무장관실 / 연방 서류(FBI)→미 국무부"),
              t4("Never send a state birth certificate to Washington, D.C., or an FBI check to a State office—they reject each other!", "州文件和联邦文件千万别寄混！FBI 无犯罪只能寄华盛顿国务院。", "州書類と連邦書類は窓口が別。FBI証明は必ず国務省へ。", "주 서류와 연방 서류(FBI)의 발급처가 다르니 절대 혼동하지 마세요."),
            ],
            [
              t4("United Kingdom", "英国", "英国", "영국"),
              t4("FCDO Legalisation Office (gov.uk/get-document-legalised)", "英国外交发展部（FCDO）合法化办公室", "英国外務・英連邦・開発省（FCDO）", "영국 외무부(FCDO) 아포스티유 사무소"),
              t4("UK supports both paper Apostilles and e-Apostilles; check whether your Chinese receiving bureau accepts e-Apostille PDFs first.", "英国支持纸质和电子 e-Apostille，办理前先问清中国接收单位是否认可电子版。", "紙と電子（e-Apostille）あり。中国側提出先が電子版可か事前確認を。", "종이 및 전자(e-Apostille) 모두 지원—중국 제출처의 전자본 인정 여부를 먼저 확인하세요."),
            ],
            [
              t4("Canada", "加拿大", "カナダ", "캐나다"),
              t4("Global Affairs Canada OR provincial authorities (ON, BC, AB, QC, SK)", "加拿大全球事务部（GAC）或安省/BC 省/阿省/魁省/萨省指定机构", "カナダ外務省（GAC）または各州の指定機関", "캐나다 외교부(GAC) 또는 온타리오·BC 등 주정부 지정 기관"),
              t4("Canada joined the Hague Convention on Jan 11, 2024—you no longer need Chinese Embassy authentication in Ottawa/Toronto/Vancouver!", "加拿大已于 2024 年 1 月 11 日正式生效海牙公约，无需再去渥太华/多伦多/温哥华中国使领馆做双认证！", "2024年1月11日よりカナダもハーグ条約加盟。中国大使館認証は不要になりました。", "캐나다는 2024년 1월 11일부터 헤이그 협약에 가입해 중국 대사관 영사확인이 필요 없습니다!"),
            ],
            [
              t4("Australia", "澳大利亚", "オーストラリア", "호주"),
              t4("DFAT (Department of Foreign Affairs and Trade) or Australia Post outlets", "澳大利亚外交贸易部（DFAT）或指定澳洲邮局代收点", "豪州外務貿易省（DFAT）または豪州郵便局窓口", "호주 외교통상부(DFAT) 또는 지정 우체국 창구"),
              t4("DFAT accepts in-person (by appointment) or mail applications in Sydney, Melbourne, Brisbane, Perth, Adelaide & Canberra.", "各大首府城市均可预约现场办理或邮寄办理，通常 3–10 个工作日。", "主要都市で予約制窓口または郵送申請が可能。", "주요 도시 예약 방문 또는 우편 신청 모두 가능합니다."),
            ],
            [
              t4("Japan", "日本", "日本", "일본"),
              t4("Ministry of Foreign Affairs of Japan (外務省 領事局領事サービスセンター)", "日本外务省（东京本省 / 大阪分室，可邮寄）", "外務省（東京本省・大阪分室／窓口または郵送申請・無料）", "일본 외무성 (도쿄 본성 / 오사카 분실, 수수료 무료)"),
              t4("MOFA Apostille is FREE in Japan! For private documents (degrees, POAs), use a 'one-stop' notary office in Tokyo/Osaka/Kanagawa to combine notarization + Apostille.", "日本外务省办海牙认证免费！学历、委托书等私文书可在东京/大阪/神奈川等地的“一站式公证役场”一次办齐。", "外務省の手数料は無料！私文書（卒業証明・委任状等）は東京・大阪・神奈川等のワンストップ公証役場が最速です。", "일본 외무성 아포스티유는 무료이며, 사문서는 도쿄·오사카 등 원스톱 공증역장에서 한 번에 처리할 수 있습니다."),
            ],
            [
              t4("South Korea", "韩国", "韓国", "대한민국"),
              t4("Ministry of Foreign Affairs / Overseas Koreans Agency e-Apostille (apostille.go.kr)", "韩国外交部 / 在外同胞厅（支持线上 e-Apostille 秒出）", "韓国外交部・在外同胞庁（apostille.go.kr でオンライン発行可）", "대한민국 외교부·재외동포청 (apostille.go.kr 온라인 즉시 발급)"),
              t4("Many Korean civil documents (family relations, criminal record, diplomas) can be issued with e-Apostille online in minutes—check if your Chinese office requires a paper printout.", "韩国大量公文书（家族关系、无犯罪等）可在 apostille.go.kr 在线免费秒出电子版，递交中国机构前先确认纸质打印要求。", "家族関係証明書や無犯罪証明の多くはオンラインで即発行可能。中国側の紙提出要件だけ確認を。", "가족관계증명서·범죄경력회보서 등 다수 공문서를 apostille.go.kr에서 무료 온라인 즉시 발급받을 수 있습니다(중국 제출처의 출력본·번역 요건 확인)."),
            ],
            [
              t4("Singapore", "新加坡", "シンガポール", "싱가포르"),
              t4("Singapore Academy of Law (SAL — legalisation.sal.sg)", "新加坡法律学会（SAL，在线预约办理）", "シンガポール法律アカデミー（SAL）", "싱가포르 법률아카데미(SAL)"),
              t4("SAL issues digital e-Apostilles linked to QR verification; private documents must be notarized by a Singapore Notary Public first.", "私人文件须先经新加坡公证律师公证，再通过 SAL 平台加盖海牙认证。", "私文書はまず公証人の認証を受け、その後SALでアポスティーユを取得します。", "사문서는 싱가포르 공증인 공증 후 SAL에서 아포스티유를 발급받습니다."),
            ],
          ],
        },
      ],
    },
    {
      id: "china-to-foreign-e-apostille",
      heading: t4(
        "Chinese Documents → Abroad: MFA, e-Apostille & Online Verification",
        "中国公文书送国外用：公证、电子附加证明书（e-Apostille）与在线核查",
        "中国の公文書を海外で使う：公証・e-Apostille・公式オンライン照会",
        "중국 발급 서류를 해외에서 쓸 때: 공증·e-Apostille·공식 온라인 확인"
      ),
      blocks: [
        {
          type: "p",
          text: t4(
            "Leaving China after working or studying (e.g., needing a Chinese No-Criminal-Record Certificate for immigration to Canada/Australia/UK, or a Chinese birth/marriage certificate for your home embassy)? You do the exact reverse process inside China:",
            "如果你在中国工作、留学或结婚后，需要把中国出具的公文书带回国外用（例如移民加/澳/英必备的「在华无犯罪记录公证」、中国出生证或结婚证），按照外交部「送外国使用的中国公文书手续」（cs.mfa.gov.cn/lh/lsrz_149494/zzg/）只需 3 步：",
            "中国での就労・留学・結婚後に、中国の公文書（中国在住期間の無犯罪証明・中国発行の出生/婚姻証明・学位等）を海外へ提出する場合は、中国国内で以下の3ステップを行います（公式案内：cs.mfa.gov.cn/lh/lsrz_149494/zzg/）。",
            "중국에서 근무·유학·결혼한 뒤 중국 발급 서류(중국 체류 기간 무범죄증명서·중국 출생/혼인증명서 등)를 해외 기관에 제출해야 한다면 중국 내에서 아래 3단계로 진행합니다(공식 안내: cs.mfa.gov.cn/lh/lsrz_149494/zzg/)."
          ),
        },
        {
          type: "steps",
          items: [
            t4(
              "Step 1 — Notarize in China (公证): Take your original Chinese document (e.g., local police clearance, marriage booklet, birth medical certificate, university degree) to a local Chinese Notary Public Office (公证处) to issue a bilingual notarial certificate (涉外公证书). Commercial documents can be verified by CCPIT (贸促会).",
              "第 1 步 · 涉外公证：带上中国原始证件（派出所无犯罪证明、结婚证、出生医学证明、毕业证等）到当地公证处办理带外文译文的《涉外公证书》；商业文件可经中国贸促会出具商事证明书。",
              "ステップ1・渉外公証：中国の原本書類（無犯罪証明・結婚証・出生証明・卒業証等）を現地の「公証処」へ持ち込み、外国語訳付きの「渉外公証書」を作成します（商業書類は中国国際貿易促進委員会 CCPIT）。",
              "1단계 · 중국 섭외공증: 원본 서류(파출소 무범죄증명서·결혼증·출생의학증명서 등)를 현지 공증처(公证处)에 제출해 외국어 번역이 포함된 섭외공증서를 발급받습니다(상업 서류는 CCPIT)."
            ),
            t4(
              "Step 2 — Get China's Apostille (or Consular Legalisation): Submit the notarial certificate to China's Ministry of Foreign Affairs (MFA) or an authorized provincial/municipal Foreign Affairs Office (地方外办, list at cs.mfa.gov.cn/sljg/202609/t20260916_12023732.html). For Hague member destinations, you're done! For non-member destinations, add the destination country's embassy legalisation in China.",
              "第 2 步 · 办理附加证明书（或双认证）：将涉外公证书提交至中国外交部或授权地方外办（31 个省市授权名单：cs.mfa.gov.cn/sljg/202609/t20260916_12023732.html）。送往海牙缔约国办完即用；送往非缔约国则再送该国驻华使领馆认证。",
              "ステップ2・アポスティーユ取得：渉外公証書を中国外交部または認定地方外事弁公室（一覧：cs.mfa.gov.cn/sljg/202609/t20260916_12023732.html）へ提出。ハーグ締約国向けはこれで完了、非締約国向けは在華大使館でさらに領事認証を受けます。",
              "2단계 · 아포스티유 발급: 섭외공증서를 중국 외교부 또는 지정 지방 외사판공실(기관 명단: cs.mfa.gov.cn/sljg/202609/t20260916_12023732.html)에 신청합니다. 헤이그 협약국 제출용은 여기서 완료되며, 비협약국 제출용은 주중 해당국 대사관 인증을 추가합니다."
            ),
            t4(
              "Step 3 — Use Official Online Portals (e-Apostille & Verification): Apply online for eligible Chinese electronic Apostilles at https://consular.mfa.gov.cn/APOSTILLE/ , and verify any Chinese Apostille or consular legalisation sticker anytime at https://consular.mfa.gov.cn/VERIFY/#/hcRzYyAdSgcx .",
              "第 3 步 · 善用官方电子平台与在线核验：符合条件的中国电子附加证明书可直接登录外交部在线申办平台（https://consular.mfa.gov.cn/APOSTILLE/）；拿到证书后，收文方或本人可随时在官方核查系统（https://consular.mfa.gov.cn/VERIFY/#/hcRzYyAdSgcx）扫码/输号验证真伪。",
              "ステップ3・公式オンライン申請＆真偽照会：電子アポスティーユ（e-Apostille）オンライン申請は https://consular.mfa.gov.cn/APOSTILLE/ 、中国発行アポスティーユ・領事認証の真偽照会は https://consular.mfa.gov.cn/VERIFY/#/hcRzYyAdSgcx でいつでも確認できます。",
              "3단계 · 공식 온라인 신청 및 진위 검증: 전자 아포스티유(e-Apostille) 온라인 신청은 https://consular.mfa.gov.cn/APOSTILLE/ 에서, 발급된 증명서의 온라인 진위 확인은 https://consular.mfa.gov.cn/VERIFY/#/hcRzYyAdSgcx 에서 바로 가능합니다."
            ),
          ],
        },
        {
          type: "show",
          zh: "您好，我需要办理用于国外使用的涉外公证书，请问还需要办海牙附加证明书（Apostille）吗？",
          pinyin: "Nín hǎo, wǒ xūyào bànlǐ yòngyú guówài shǐyòng de shèwài gōngzhèngshū, qǐngwèn hái xūyào bàn hǎiyá fùjiā zhèngmíngshū ma?",
          meaning: t4(
            "Hello, I need a foreign-related notarial certificate for use abroad. Can you also arrange the Hague Apostille?",
            "在当地公证处窗口出示（很多公证处支持代办外办附加证明书，少跑一趟）",
            "中国の公証処窓口で提示するフレーズ（多くの公証処でアポスティーユ代行取次が可能）",
            "중국 공증처 창구에서 보여주세요 (많은 공증처에서 외사판공실 아포스티유 대행 접수를 지원합니다)"
          ),
        },
      ],
    },
    {
      id: "hidden-pitfalls",
      heading: t4(
        "4 Pitfalls That Get Apostilled Documents Rejected in China",
        "拿了海牙认证仍被中国窗口退回？避开这 4 个隐形坑",
        "アポスティーユ取得後に中国側で却下される4つの落とし穴",
        "아포스티유를 받았는데 중국에서 거절당하는 4가지 함정"
      ),
      blocks: [
        {
          type: "list",
          items: [
            t4(
              "1. An Apostille does NOT translate your document into Chinese: Chinese bureaus (HR, PSB, marriage registry, banks) almost always require a certified Chinese translation stamped by a licensed Chinese translation agency AFTER you arrive in China. Don't pay extra abroad for an unrecognized translation.",
              "1. 海牙认证不含中文翻译：中国内地的人社局、公安局、民政局、银行几乎都要求附有**中国境内有资质翻译公司盖章的中文翻译件**。别在国外花冤枉钱找未经中国认可的译员翻，带原件+附加证明书回国内翻译盖章最稳妥。",
              "1. アポスティーユに中国語訳は含まれない：中国本土の提出先（公安局・人事局・銀行等）は、中国国内の登録翻訳会社が捺印した中国語訳を求めるのが一般的です。海外で高額翻訳せず、原本＋アポスティーユを中国へ持って行ってから現地翻訳するのが確実です。",
              "1. 아포스티유에는 중국어 번역이 포함되지 않음: 중국 본토 관공서·은행·인사국은 대부분 중국 내 정식 등록 번역회사의 직인이 찍힌 중국어 번역본을 요구합니다. 해외에서 비싸게 번역하지 말고 원본+아포스티유를 중국에 가져와 현지 공신력 있는 번역업체에서 번역하세요."
            ),
            t4(
              "2. Strict 6-month expiry on criminal records & single-status certificates: Even though an Apostille stamp itself never expires, Chinese work permit and marriage authorities typically reject criminal background checks or single-status proofs older than 6 months from issuance.",
              "2. 无犯罪与单身证明有“6 个月时效”：虽然海牙附加证明书本身不标过期日，但中国工作许可与涉外婚姻登记通常只认**签发日起 6 个月内**的无犯罪记录与单身证明，千万别提前一年办好放过期。",
              "2. 無犯罪証明・独身証明の「6カ月ルール」：アポスティーユ自体に有効期限はありませんが、中国の工作許可・婚姻登記では発行から6カ月以内の原本を求められるのが通例です。",
              "2. 범죄경력증명서·미혼증명서 '6개월 유효기간': 아포스티유 자체에는 만료일이 없지만 중국 취업허가·혼인신고 기관은 보통 발급일로부터 6개월 이내 서류만 인정합니다."
            ),
            t4(
              "3. Never remove the staples or break the seal: Both Apostilled documents and Chinese notarial booklets are bound with tamper-evident eyelets/seals. Taking staples out to scan a document voids it immediately.",
              "3. 绝对不能拆装订钉或撕封条：海牙认证件和公证书都有防伪装订/骑缝章，为了扫描方便把订书钉拆开会直接作废！",
              "3. ホチキス・封印は絶対に外さない：コピーやスキャンのために綴じ紐やホチキスを外すと、その瞬間に無効になります。",
              "3. 스테이플러·봉인은 절대 뜯지 마세요: 스캔하려고 호치키스나 봉인 스티커를 떼는 순간 서류가 무효 처리됩니다."
            ),
            t4(
              "4. Always confirm the receiving office's exact rule first: As MFA's Q&A (cs.mfa.gov.cn/lh/lsrz_149494/cjwd/) stresses, an Apostille only certifies the authenticity of the official seal/signature—not the content. Ask your Chinese employer, local PSB, or university in advance whether they need paper originals or accept e-Apostilles.",
              "4. 办之前先向国内收文单位确认格式要求：正如外交部常见问答（cs.mfa.gov.cn/lh/lsrz_149494/cjwd/）特别提醒的，附加证明书只证明印章和签字真实，不审核内容本身；出发前务必先问清国内用文单位是否接受电子版（e-Apostille）、是否需要骑缝公证。",
              "4. 提出先の要件を事前確認：外交部Q&A（cs.mfa.gov.cn/lh/lsrz_149494/cjwd/）でも強調されているとおり、アポスティーユは公印・署名の真正性のみを証明します。中国側の提出先に「紙原本が必要か・電子版可か」を必ず先に確認しましょう。",
              "4. 중국 제출처 요건 사전 확인 필수: 외교부 Q&A(cs.mfa.gov.cn/lh/lsrz_149494/cjwd/)에서 강조하듯 아포스티유는 서명·직인의 진위만 증명합니다. 중국 제출처가 전자본(e-Apostille)을 받는지, 종이 원본이 필수인지 미리 확인하세요."
            ),
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: t4(
        "Does China accept Hague Apostille now? Since when?",
        "中国内地现在承认海牙附加证明书（Apostille）了吗？",
        "中国本土は現在ハーグ条約のアポスティーユを認めていますか？",
        "중국 본토에서도 이제 헤이그 아포스티유를 인정하나요?"
      ),
      a: t4(
        "Yes! The Hague Apostille Convention entered into force for mainland China on November 7, 2023. Documents from 120+ member countries (including the US, UK, Canada, Australia, Japan, South Korea, Singapore, and EU states) only need a home-country Apostille—no Chinese embassy legalisation.",
        "承认！《海牙取消外国公文书认证要求的公约》已于 2023 年 11 月 7 日在中国内地正式生效。美、英、加、澳、日、韩、新加坡、欧盟等 120 多个缔约国出具的公文书，办妥海牙附加证明书即可直接送中国内地使用，不再需要中国使领馆认证。",
        "はい！2023年11月7日に中国本土でハーグ条約が発効しました。日本・韓国・米国・英国・カナダ・豪州・シンガポール・EUなど120以上の締約国の書類は、自国のアポスティーユのみで中国大使館の領事認証は不要です。",
        "네! 2023년 11월 7일부터 중국 본토에서 헤이그 아포스티유 협약이 정식 발효되었습니다. 한국·일본·미국·영국·캐나다·호주·싱가포르·EU 등 120여 개 협약국 서류는 자국 아포스티유만으로 중국 대사관 영사확인 없이 사용 가능합니다."
      ),
    },
    {
      q: t4(
        "I'm going to China for a 10-day vacation. Do I need an Apostille?",
        "我去中国旅游 10 天（免签或 L 签），需要办海牙认证吗？",
        "10日間の中国観光旅行にアポスティーユは必要ですか？",
        "10일간 중국 관광을 가는데 아포스티유가 필요한가요?"
      ),
      a: t4(
        "No! Tourists do not need any Apostille or consular legalisation. You only need a valid passport, your 30-day visa-free/240h transit eligibility (or L visa), hotel/flight bookings, and the free NIA 12367 Online Arrival Card.",
        "完全不需要！旅游出行只需要有效护照、免签/签证资格、机票酒店订单以及免费的 NIA 12367 网上入境卡。",
        "一切不要です。観光旅行に必要なのはパスポート、ビザ免除条件（またはビザ）、航空券・ホテル予約、無料のNIA 12367オンライン入国カードだけです。",
        "전혀 필요 없습니다! 관광 여행에는 여권, 무비자/비자 자격, 항공권·숙소 예약서, 무료 NIA 12367 온라인 입국카드만 준비하시면 됩니다."
      ),
    },
    {
      q: t4(
        "How can I check if a Chinese Apostille or Consular Legalisation certificate is genuine?",
        "怎么在线验证中国签发的附加证明书或领事认证书是不是真的？",
        "中国発行のアポスティーユ・領事認証書の真偽はどうやって確認しますか？",
        "중국이 발급한 아포스티유·영사확인서의 진위는 어떻게 확인하나요?"
      ),
      a: t4(
        "Use China MFA's official Legalization/Apostille Verification System at https://consular.mfa.gov.cn/VERIFY/#/hcRzYyAdSgcx (or scan the QR code on the certificate). Enter the Apostille/legalisation number and issue date to verify instantly.",
        "打开中国外交部官方「领事认证/附加证明书在线核查系统」（https://consular.mfa.gov.cn/VERIFY/#/hcRzYyAdSgcx），或直接扫描证书上的防伪二维码，输入编号和签发日期即可即时核验。",
        "中国外交部の公式オンライン照会システム（https://consular.mfa.gov.cn/VERIFY/#/hcRzYyAdSgcx）にアクセスするか、証明書上のQRコードをスキャンして番号と発行日を入力すれば即座に確認できます。",
        "중국 외교부 공식 온라인 진위 확인 시스템(https://consular.mfa.gov.cn/VERIFY/#/hcRzYyAdSgcx)에 접속하거나 증명서의 QR코드를 스캔해 번호와 발급일을 입력하면 즉시 확인할 수 있습니다."
      ),
    },
    {
      q: t4(
        "Can Hong Kong or Macau documents use an Apostille in Mainland China?",
        "香港或澳门出具的文件，拿到中国内地用是办海牙认证吗？",
        "香港・マカオ発行の書類を中国本土で使う場合もアポスティーユですか？",
        "홍콩·마카오에서 발급된 서류를 중국 본토에서 쓸 때도 아포스티유를 받나요?"
      ),
      a: t4(
        "No! The Hague Convention applies between sovereign states, not between China's SARs and Mainland China. Hong Kong documents for Mainland China use China-Appointed Attesting Officers (中国委托公证人) + China Legal Service (H.K.) Ltd. stamping; Macau uses Macau notarial/attorney attestation.",
        "不是！《海牙公约》仅适用于不同主权国家之间，不适用于港澳与内地之间。香港文件送内地使用仍走「中国委托公证人公证 + 中国法律服务（香港）有限公司加章转递」通道；澳门文件则按涉澳公证核验通道办理。",
        "いいえ。ハーグ条約は国家間に適用されるため、香港・マカオと中国本土の間では適用されません。香港書類を本土で使う場合は「中国委託公証人」の公証＋中国法律服務（香港）の転逓印が必要です。",
        "아니요. 헤이그 협약은 국가 간에 적용되므로 홍콩·마카오와 중국 본토 사이에는 적용되지 않습니다. 홍콩 서류를 중국 본토에 제출할 때는 '중국위탁공증인' 공증 및 중국법률서비스(홍콩) 확인 절차를 거쳐야 합니다."
      ),
    },
    {
      q: t4(
        "Does China offer electronic Apostilles (e-Apostille)?",
        "中国支持线上办理电子附加证明书（e-Apostille）吗？",
        "中国では電子アポスティーユ（e-Apostille）をオンライン申請できますか？",
        "중국에서도 전자 아포스티유(e-Apostille) 온라인 신청이 가능한가요?"
      ),
      a: t4(
        "Yes! China MFA operates the official e-Apostille Online Application Platform at https://consular.mfa.gov.cn/APOSTILLE/ for eligible electronic public documents issued in China (such as CCPIT commercial certificates and participating notary e-certificates).",
        "支持！中国外交部已上线官方「电子附加证明书在线申办平台」（https://consular.mfa.gov.cn/APOSTILLE/），支持符合条件的中国电子公文书（如贸促会电子商事证明、联网公证电子书等）全程线上办理。",
        "はい！中国外交部の公式プラットフォーム（https://consular.mfa.gov.cn/APOSTILLE/）から、対象となる中国の電子公文書（CCPIT商業証明や対応公証所の電子証明書等）をオンラインで申請できます。",
        "네! 중국 외교부 공식 전자 아포스티유 신청 플랫폼(https://consular.mfa.gov.cn/APOSTILLE/)에서 지원 대상 중국 전자 공문서(CCPIT 상업증명서·연계 공증 전자서류 등)를 온라인으로 신청할 수 있습니다."
      ),
    },
  ],
  related: ["china-entry-exit-laws-foreigners", "working-living-china-business-expats", "china-tourist-visa-l", "visa-free-countries"],
};

export default guide;
