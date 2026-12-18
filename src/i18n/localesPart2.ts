import type { LanguageCode, TranslationDictionary } from "./types";

export const LOCALES_PART_2: Record<
  Extract<LanguageCode, "zh" | "ja" | "ko" | "hi" | "tr" | "ru">,
  TranslationDictionary
> = {
  zh: {
    nav: {
      howItWorks: "工作原理",
      sampleAudit: "审计示例",
      checklist: "检查清单",
      deliverables: "交付内容",
      pricing: "价格方案",
      faq: "常见问题",
      cta: "申请免费审计",
      languageLabel: "语言",
    },
    hero: {
      eyebrow: "B2A 网站就绪度审计",
      titlePrefix: "让你的 SaaS",
      titleHighlight: "被 AI 看见",
      subtitleBefore:
        "我们围绕 10 项 B2A 检查点审计 B2B SaaS 网站并交付可直接上线的修复方案——经过验证的",
      subtitleAfter: "、结构化 JSON-LD Schema 以及智能体可读的 HTML。",
      primaryCta: "申请免费审计",
      secondaryCta: "查看审计示例",
      dashHeader: "公开示例审计 • senja.io",
      dashBadge: "2026年12月扫描",
      tabs: {
        overview: "概览",
        checks: "10 项检查",
        schema: "Schema",
        llms: "llms.txt",
      },
      scanEngineLabel: "扫描引擎",
      scanEngineValue: "无 JS HTTP + Schema 图谱",
      readinessScore: "就绪度评分",
      scoreBadge: "智能体就绪 — 良好",
      gapLlmsDesc: "根域名缺失",
      gapSchemaDesc: "仅包含基础 Schema",
      gapFaqDesc: "缺少买家 FAQ",
    },
    ecosystem: {
      label: "依据现代 AI 爬虫与结构化数据标准进行审计",
    },
    bento: {
      eyebrow: "核心审计模块",
      titlePrefix: "可落地的修复，让 AI 智能体",
      titleHighlight: "找到你",
      cta: "查看检查清单",
      card1Title: "经过验证的 /llms.txt",
      card1Desc:
        "在根域名提供简洁的 Markdown 索引，让大语言模型无需抓取导航噪音即可快速读取核心产品信息。",
      card2Title: "公开扫描前后对比",
      card2Desc:
        "即使构建精良的 SaaS 站点也常忽略机器可读文件与结构化图谱。我们精准定位缺口并交付立即可部署的补丁。",
      card2Header: "公开示例审计：senja.io（2026年12月）",
      card2Baseline: "原始基线",
      card2Target: "修复后目标",
      card3Title: "可直接部署的交付物",
      card3Desc:
        "拒绝空泛的 PDF 建议。每个方案均包含定制文件、Schema 代码段与可直接合并的 HTML 优化建议。",
      card3BadgeDesc: "包含类型化报价、货币、类别与发布者关联。",
      card3Validated: "已通过 Schema.org 验证",
      card3CopyLink: "复制模板 →",
      card4Title: "爬虫与 SSR 验证",
      card4Desc:
        "确认 robots.txt 未屏蔽 AI 爬虫，且核心价值主张、套餐与定价在纯静态 HTML 中清晰渲染。",
      card4SsrWords: "约 1,824 个 SSR 词",
      card4Pricing: "明确 HTML 定价",
    },
    orbit: {
      titlePrefix: "专为领先的",
      titleHighlight: "AI 智能体打造",
      subtitle:
        "一套标准优先的简洁交付方案，帮助搜索代理、答案引擎与 LLM 采购助手准确解析你的 SaaS。",
      primaryCta: "预览交付模板",
      secondaryCta: "申请免费审计",
      metrics: [
        "覆盖可抓取性、Schema 与 HTML 清晰度的 10 项确定性 B2A 检查点。",
        "从提交域名到交付可直接上线修复方案的典型周期。",
        "senja.io 公开示例基线分——仍缺少 3 项高影响修复。",
      ],
    },
    checklist: {
      eyebrow: "为什么 B2A 重要",
      titlePrefix: "探索智能体就绪网站的",
      titleHighlight: "核心优势",
      benefits: [
        {
          title: "清晰的 AI 定位",
          description:
            "用结构化产品摘要替代模糊宣传语，让答案引擎准确引用。",
        },
        {
          title: "零 JS 可读性",
          description:
            "确保核心文案、功能清单与文档无需水合即可在原始 HTML 中完整呈现。",
        },
        {
          title: "明确 HTML 定价",
          description:
            "在 HTML 与 JSON-LD 中公开套餐名称、货币与限额，避免智能体猜测价格。",
        },
        {
          title: "结构化实体 Schema",
          description:
            "部署经验证的 SoftwareApplication 与 FAQPage JSON-LD，连接品牌与产品图谱。",
        },
        {
          title: "更高的买家信任",
          description:
            "展示安全合规、上线流程与买家 FAQ 信号，助力 AI 推荐你的产品。",
        },
        {
          title: "更快的上线部署",
          description:
            "直接获取可提交代码的文件与工程说明，告别冗长的 40 页幻灯片。",
        },
      ],
      tableBadge: "10 项 B2A 检查清单",
      tableSample: "公开示例：senja.io（2026年12月）",
      tableSummaryPrefix: "评分：",
      tableSummaryDetails:
        "7 项通过、2 项警告、1 项失败，覆盖可抓取性、Schema 与 HTML。",
      showBtn: "展开全部 10 项检查",
      hideBtn: "收起 10 项检查",
      colCheckpoint: "检查点",
      colCategory: "类别",
      colStatus: "状态",
      colSignal: "观测信号",
      codeTitle: "交付物模板示例",
      copy: "复制",
      copied: "已复制",
      tabDescriptions: {
        llms: "置于根域名的精简 Markdown 索引，让 LLM 智能体一次请求即可获取产品、定价与文档链接。",
        software:
          "面向答案引擎的类型化实体图谱，关联你的 SaaS 产品、类别、价格方案与组织信息。",
        faq: "与页面可见 HTML 1:1 对齐的机器可读买家问答，确保 AI 准确引用答案。",
      },
      checkpoints: [
        {
          title: "robots.txt 中的 AI 爬虫权限",
          category: "可抓取性",
          finding: "已正确放行 OAI-SearchBot、ClaudeBot 与 PerplexityBot。",
        },
        {
          title: "LLM 友好摘要 (/llms.txt)",
          category: "发现性",
          finding: "根域名返回 404；智能体只能退而抓取杂乱页面。",
        },
        {
          title: "明确的 HTML 定价与套餐",
          category: "商业信息",
          finding: "套餐名称、货币与计费周期在纯 HTML 中清晰可见。",
        },
        {
          title: "结构化数据 (Schema / JSON-LD)",
          category: "实体",
          finding: "存在基础 Organization 标记，但缺少 SoftwareApplication 与 Offers。",
        },
        {
          title: "无 JS / SSR 内容可用性",
          category: "渲染",
          finding: "初始 HTML 响应中可直接读取约 1,824 个 SSR 词。",
        },
        {
          title: "价值主张清晰度 (Title / H1 / Meta)",
          category: "定位",
          finding: "H1 与 meta 描述清楚定义了产品类别与目标买家。",
        },
        {
          title: "语义化 HTML 与标题层级",
          category: "结构",
          finding: "H1–H3 层级合理，具备清晰的页面地标标签。",
        },
        {
          title: "FAQ 与买家信任信号",
          category: "信任",
          finding: "客户案例可见，但缺少结构化买家 FAQ 与 FAQPage Schema。",
        },
        {
          title: "表单与 CTA 的智能体可访问性",
          category: "交互",
          finding: "主要行动按钮使用描述性文本与标准 HTML 元素。",
        },
        {
          title: "XML Sitemap 可用性",
          category: "发现性",
          finding: "发现有效的 /sitemap.xml 并在 robots.txt 中正确引用。",
        },
      ],
    },
    callout: {
      pitch:
        "了解 Shortlist AI 如何将复杂的营销页面转化为结构化、智能体可读的文档，让大语言模型准确引用。",
      cta: "获取免费初步诊断",
    },
    pricing: {
      eyebrow: "简单的一次性定价",
      titlePrefix: "适合每个发布阶段的",
      titleHighlight: "透明方案",
      oneTimePill: "一次性付款 • 无订阅",
      oneTimeLabel: "一次性",
      recommended: "推荐方案",
      tiers: [
        {
          name: "免费初测版",
          subtitle: "用于快速验证的诊断快照。",
          features: [
            "核心 B2A 信号的公开扫描快照",
            "精准定位 2 个高影响具体缺口",
            "面向团队的通俗优先级说明",
            "邮件交付 — 无需信用卡",
          ],
          cta: "申请免费审计",
        },
        {
          name: "快速修复包",
          subtitle: "完整审计报告与智能体就绪定制草案。",
          features: [
            "完整 10 项 B2A 审计报告与评分",
            "为你的产品定制并验证的 /llms.txt 草案",
            "SoftwareApplication 与 FAQPage JSON-LD 草案",
            "按优先级排序的修复清单（约 24–48 小时交付）",
          ],
          cta: "选择快速修复",
        },
        {
          name: "完整实施包",
          subtitle: "可直接上线的文件、文案优化与上线复检。",
          features: [
            "包含快速修复包的全部内容",
            "可直接集成的文件与 PR 指导",
            "HTML 定价与 FAQ 文案优化建议",
            "robots.txt 与 sitemap 检查 + 上线后 1 次复审",
          ],
          cta: "选择完整实施",
        },
      ],
    },
    faq: {
      eyebrow: "常见问题",
      titlePrefix: "申请审计前的",
      titleHighlight: "清晰解答",
      items: [
        {
          question: "什么是 B2A（Business-to-Agent）就绪度？",
          answer:
            "B2A 就绪度衡量 AI 搜索爬虫和采购代理（如 ChatGPT Search、Claude、Perplexity、Gemini）无需脆弱的客户端 JS 抓取即可读取和验证你 SaaS 产品、定价与信任信号的能力。",
        },
        {
          question: "你们需要访问我们的代码库或 CMS 吗？",
          answer:
            "不需要。免费初测版与快速修复包仅基于公开站点进行审计，并发送可直接粘贴的文件（/llms.txt、JSON-LD 代码块与修复清单）。",
        },
        {
          question: "交付速度有多快？",
          answer:
            "免费双缺口诊断通常在 24 小时内发送，快速修复包在 24–48 小时内交付，完整实施包还包含上线后的验证复检。",
        },
        {
          question: "senja.io 是你们的付费客户吗？",
          answer:
            "不是——senja.io 是我们在 2026 年 12 月进行的独立公开示例审计，仅用于在真实 SaaS 网站上展示 10 项确定性检查点。",
        },
        {
          question: "如果我们的网站已经拿到 8/10 怎么办？",
          answer:
            "许多现代 SaaS 网站 SSR 表现不错，但仍缺少 /llms.txt、SoftwareApplication 报价或 FAQPage JSON-LD 等高杠杆机器信号，补齐后可防止 AI 猜测或遗漏定价。",
        },
      ],
    },
    footer: {
      tagline: "面向 B2B SaaS 团队的 B2A 网站就绪度审计服务。",
      productHeading: "产品",
      resourcesHeading: "资源",
      freeAudit: "免费审计",
      copyright: "© 2026 Shortlist AI • shortlistai.com",
    },
    modal: {
      eyebrow: "B2A 就绪度申请",
      title: "申请你的 SaaS 审计",
      urlLabel: "网站 URL",
      emailLabel: "工作邮箱",
      packageLabel: "选择方案",
      noteLabel: "备注（可选）",
      notePlaceholder: "技术栈（Next.js、Webflow、Astro）、定价页面或具体问题...",
      submitBtn: "提交审计申请",
      submittingBtn: "正在提交...",
      doneBtn: "完成",
      simulatedTitle: "预览模式",
      requestedTitle: "已收到申请",
      selectedLabel: "已选方案：",
      invalidUrl: "请输入有效的网站 URL（例如 https://yourapp.com）。",
      invalidEmail: "请输入有效的工作邮箱地址。",
      packages: [
        "免费双缺口审计 ($0)",
        "快速修复包 ($50)",
        "完整实施包 ($200)",
      ],
    },
  },

  ja: {
    nav: {
      howItWorks: "仕組み",
      sampleAudit: "監査サンプル",
      checklist: "チェックリスト",
      deliverables: "成果物",
      pricing: "料金",
      faq: "FAQ",
      cta: "無料監査を依頼",
      languageLabel: "言語",
    },
    hero: {
      eyebrow: "B2A Webサイト対応度監査",
      titlePrefix: "あなたの SaaS を",
      titleHighlight: "AI から見つけやすく",
      subtitleBefore:
        "B2B SaaS サイトを 10 の B2A チェックポイントで診断し、そのままデプロイ可能な修正ファイル（検証済み",
      subtitleAfter: "、構造化 JSON-LD、エージェント可読 HTML）をお届けします。",
      primaryCta: "無料監査を依頼",
      secondaryCta: "サンプルを見る",
      dashHeader: "公開サンプル監査 • senja.io",
      dashBadge: "2026年12月スキャン",
      tabs: {
        overview: "概要",
        checks: "10項目",
        schema: "Schema",
        llms: "llms.txt",
      },
      scanEngineLabel: "スキャンエンジン",
      scanEngineValue: "Non-JS HTTP + Schema Graph",
      readinessScore: "対応スコア",
      scoreBadge: "エージェント対応 — 良好",
      gapLlmsDesc: "ルートドメインに未設置",
      gapSchemaDesc: "基本 Schema のみ",
      gapFaqDesc: "購入者向け FAQ 不足",
    },
    ecosystem: {
      label: "最新の AI クローラーおよび構造化データ標準に準拠して監査",
    },
    bento: {
      eyebrow: "コア監査モジュール",
      titlePrefix: "AI エージェントに",
      titleHighlight: "見つけてもらう修正",
      cta: "チェックリストを見る",
      card1Title: "検証済み /llms.txt",
      card1Desc:
        "ルートドメインに簡潔な Markdown インデックスを設置し、LLM がナビゲーションのノイズなしで製品概要を素早く把握できます。",
      card2Title: "公開スキャン Before / After",
      card2Desc:
        "優れた SaaS サイトでも機械可読ファイルが欠けていることがあります。課題を特定し即デプロイ可能なパッチを提供します。",
      card2Header: "公開サンプル監査: senja.io (2026年12月)",
      card2Baseline: "現状ベースライン",
      card2Target: "修正後ターゲット",
      card3Title: "デプロイ可能な成果物",
      card3Desc:
        "抽象的な PDF レポートではなく、プルリクエストにすぐ使えるファイル・Schema スニペット・HTML 改善案を提供します。",
      card3BadgeDesc: "型付きオファー、通貨、カテゴリ、パブリッシャー連携。",
      card3Validated: "Schema.org 検証済み",
      card3CopyLink: "テンプレートをコピー →",
      card4Title: "クローラー & SSR 検証",
      card4Desc:
        "robots.txt で AI ボットが許可されていること、価値提案や料金が JS なしの生 HTML で描画されることを確認します。",
      card4SsrWords: "約 1,824 SSR 語",
      card4Pricing: "明示的な HTML 料金表記",
    },
    orbit: {
      titlePrefix: "主要な",
      titleHighlight: "AI エージェントに対応",
      subtitle:
        "検索エージェントや回答エンジン、LLM バイヤーがあなたの SaaS を正確に解析できる標準準拠のパッケージです。",
      primaryCta: "成果物をプレビュー",
      secondaryCta: "無料監査を依頼",
      metrics: [
        "クロール性・Schema・HTML の明確さを測る 10 の決定的 B2A チェックポイント。",
        "ドメイン提出からデプロイ可能な修正ファイルの納品までの標準期間。",
        "senja.io の公開サンプル基準値 — まだ 3 つの高効果な修正が未対応。",
      ],
    },
    checklist: {
      eyebrow: "B2A が重要な理由",
      titlePrefix: "エージェント対応サイトの",
      titleHighlight: "メリットを発見",
      benefits: [
        {
          title: "明確な AI ポジショニング",
          description:
            "曖昧なキャッチコピーを、回答エンジンが正確に引用できる構造化サマリーへ置き換えます。",
        },
        {
          title: "ゼロ JS 可読性",
          description:
            "主要な説明・機能・ドキュメントがハイドレーションなしで生 HTML として読めるようにします。",
        },
        {
          title: "明示的な HTML 料金",
          description:
            "プラン名・通貨・上限を HTML と JSON-LD に明記し、エージェントの推測を防ぎます。",
        },
        {
          title: "構造化エンティティ Schema",
          description:
            "ブランドと製品を結びつける検証済み SoftwareApplication と FAQPage JSON-LD を提供します。",
        },
        {
          title: "購入者の信頼性向上",
          description:
            "AI アシスタントが推奨前に確認するセキュリティ・導入手順・FAQ シグナルを整備します。",
        },
        {
          title: "スピーディな実装",
          description:
            "40 ページの資料ではなく、すぐコミットできるファイルと技術メモをお届けします。",
        },
      ],
      tableBadge: "10項目 B2A チェックリスト",
      tableSample: "公開サンプル: senja.io (2026年12月)",
      tableSummaryPrefix: "スコア:",
      tableSummaryDetails:
        "クロール性・Schema・HTML の決定論的チェックで 7 PASS, 2 WARN, 1 FAIL。",
      showBtn: "全 10 項目を表示",
      hideBtn: "10 項目を隠す",
      colCheckpoint: "チェック項目",
      colCategory: "カテゴリ",
      colStatus: "ステータス",
      colSignal: "観測シグナル",
      codeTitle: "成果物テンプレート例",
      copy: "コピー",
      copied: "コピー済み",
      tabDescriptions: {
        llms: "LLM エージェントが 1 回の取得で製品・料金・ドキュメントの正規リンクを得られる Markdown インデックス。",
        software:
          "SaaS 製品・カテゴリ・料金プラン・提供企業を回答エンジン向けに結びつけるエンティティグラフ。",
        faq: "表示される HTML の FAQ と 1:1 で一致する機械可読の購入者向け Q&A。",
      },
      checkpoints: [
        {
          title: "robots.txt での AI クローラー許可",
          category: "クロール性",
          finding: "OAI-SearchBot、ClaudeBot、PerplexityBot が適切に許可されています。",
        },
        {
          title: "LLM 向けサマリー (/llms.txt)",
          category: "発見性",
          finding: "ルートドメインで 404 を返し、ノイズの多いページ解析に依存しています。",
        },
        {
          title: "HTML 上の明示的な料金・プラン",
          category: "商流",
          finding: "プラン名・通貨・請求サイクルがプレーン HTML で描画されています。",
        },
        {
          title: "構造化データ (Schema / JSON-LD)",
          category: "エンティティ",
          finding: "基本の Organization はあるものの SoftwareApplication と Offers が欠落。",
        },
        {
          title: "Non-JS / SSR コンテンツ可用性",
          category: "レンダリング",
          finding: "初期 HTML レスポンスに約 1,824 語の SSR テキストを確認。",
        },
        {
          title: "価値提案の明確さ (Title / H1 / Meta)",
          category: "ポジショニング",
          finding: "H1 と meta 説明で製品カテゴリと対象顧客を明確に定義。",
        },
        {
          title: "セマンティック HTML と見出し階層",
          category: "構造",
          finding: "論理的な H1–H3 階層とランドマーク要素を適切に使用。",
        },
        {
          title: "FAQ と購入者向け信頼シグナル",
          category: "信頼性",
          finding: "導入実績はあるが構造化された FAQ と FAQPage Schema が未設置。",
        },
        {
          title: "フォームと CTA のアクセシビリティ",
          category: "アクション",
          finding: "主要 CTA に説明的なテキストと標準 HTML 要素を使用。",
        },
        {
          title: "XML サイトマップの可用性",
          category: "発見性",
          finding: "有効な /sitemap.xml を検出し robots.txt 内での参照も確認。",
        },
      ],
    },
    callout: {
      pitch:
        "Shortlist AI が複雑なマーケティングページを、LLM が正確に引用できる構造化ドキュメントへ変換する方法をご覧ください。",
      cta: "無料診断を入手する",
    },
    pricing: {
      eyebrow: "シンプルな買い切り料金",
      titlePrefix: "あらゆるローンチ段階に合う",
      titleHighlight: "明確なプラン",
      oneTimePill: "買い切り • サブスクリプションなし",
      oneTimeLabel: "買い切り",
      recommended: "おすすめ",
      tiers: [
        {
          name: "無料ティーザー",
          subtitle: "初期検証向けのクイック診断スナップショット。",
          features: [
            "主要 B2A シグナルの公開スキャン結果",
            "影響度の高い具体的な 2 つの課題を特定",
            "チーム向けの分かりやすい優先度メモ",
            "メールで納品 — クレジットカード不要",
          ],
          cta: "無料監査を依頼",
        },
        {
          name: "Quick Fix パック",
          subtitle: "完全な監査レポートとカスタム下書きセット。",
          features: [
            "10 項目の完全 B2A 監査レポート＆スコア",
            "製品に合わせた検証済み /llms.txt ドラフト",
            "SoftwareApplication & FAQPage JSON-LD ドラフト",
            "優先度付き修正チェックリスト（約24〜48時間納品）",
          ],
          cta: "Quick Fix を選ぶ",
        },
        {
          name: "フル実装パック",
          subtitle: "即デプロイ可能なファイル、コピー改善、公開後再診断。",
          features: [
            "Quick Fix パックの全内容を含む",
            "実装済みファイル一式＆ PR ガイド",
            "HTML 料金・FAQ コピーの改善提案",
            "robots.txt & sitemap 確認 + デプロイ後 1 回再監査",
          ],
          cta: "フルパックを選ぶ",
        },
      ],
    },
    faq: {
      eyebrow: "よくある質問",
      titlePrefix: "監査をご依頼いただく前の",
      titleHighlight: "明確な回答",
      items: [
        {
          question: "B2A（Business-to-Agent）対応度とは何ですか？",
          answer:
            "ChatGPT Search・Claude・Perplexity・Gemini などの AI 検索クローラーやエージェントが、不安定な JS スクレイピングなしで貴社 SaaS の製品情報・価格・信頼シグナルを正確に取得できる度合いです。",
        },
        {
          question: "コードベースや CMS へのアクセス権は必要ですか？",
          answer:
            "いいえ。無料ティーザーと Quick Fix パックでは公開サイトを診断し、貼り付け可能なファイル一式をお送りします。",
        },
        {
          question: "納品までどれくらいかかりますか？",
          answer:
            "無料診断は通常 24 時間以内、Quick Fix パックは 24〜48 時間以内に納品します。",
        },
        {
          question: "senja.io は有料顧客ですか？",
          answer:
            "いいえ。senja.io は 10 のチェックポイントを実例で示すために 2026年12月に実施した独立の公開サンプル監査です。",
        },
        {
          question: "すでにスコアが 8/10 の場合はどうなりますか？",
          answer:
            "多くの最新 SaaS サイトは SSR が良好な一方、/llms.txt や SoftwareApplication の価格設定、FAQPage JSON-LD などの高効果なシグナルが抜けています。",
        },
      ],
    },
    footer: {
      tagline: "B2B SaaS チーム向け B2A Webサイト対応度監査。",
      productHeading: "プロダクト",
      resourcesHeading: "リソース",
      freeAudit: "無料監査",
      copyright: "© 2026 Shortlist AI • shortlistai.com",
    },
    modal: {
      eyebrow: "B2A 対応度リクエスト",
      title: "SaaS 監査を依頼する",
      urlLabel: "Webサイト URL",
      emailLabel: "仕事用メールアドレス",
      packageLabel: "パッケージ選択",
      noteLabel: "備考（任意）",
      notePlaceholder:
        "技術スタック（Next.js, Webflow, Astro）、料金ページ、ご質問など...",
      submitBtn: "監査リクエストを送信",
      submittingBtn: "送信中...",
      doneBtn: "完了",
      simulatedTitle: "プレビューモード",
      requestedTitle: "リクエスト受付完了",
      selectedLabel: "選択プラン:",
      invalidUrl: "有効な URL を入力してください（例: https://yourapp.com）。",
      invalidEmail: "有効な仕事用メールアドレスを入力してください。",
      packages: [
        "無料 2課題ティーザー監査 ($0)",
        "Quick Fix パック ($50)",
        "フル実装パック ($200)",
      ],
    },
  },

  ko: {
    nav: {
      howItWorks: "작동 방식",
      sampleAudit: "샘플 감사",
      checklist: "체크리스트",
      deliverables: "결과물",
      pricing: "가격",
      faq: "FAQ",
      cta: "무료 감사 요청",
      languageLabel: "언어",
    },
    hero: {
      eyebrow: "B2A 웹사이트 준비도 감사 도구",
      titlePrefix: "당신의 SaaS를",
      titleHighlight: "AI에 노출하세요",
      subtitleBefore:
        "10가지 B2A 체크포인트로 B2B SaaS 웹사이트를 점검하고 바로 배포 가능한 수정안—검증된",
      subtitleAfter: ", 구조화 JSON-LD 스키마, 에이전트 가독 HTML을 제공합니다.",
      primaryCta: "무료 감사 요청",
      secondaryCta: "샘플 감사 보기",
      dashHeader: "공개 샘플 감사 • senja.io",
      dashBadge: "2026년 12월 스캔",
      tabs: {
        overview: "개요",
        checks: "10가지 점검",
        schema: "Schema",
        llms: "llms.txt",
      },
      scanEngineLabel: "스캔 엔진",
      scanEngineValue: "Non-JS HTTP + Schema 그래프",
      readinessScore: "준비도 점수",
      scoreBadge: "에이전트 준비 — 양호",
      gapLlmsDesc: "루트 도메인에 누락됨",
      gapSchemaDesc: "기본 스키마만 존재",
      gapFaqDesc: "구매자 FAQ 누락",
    },
    ecosystem: {
      label: "최신 AI 크롤러 및 구조화 데이터 표준에 따라 감사 수행",
    },
    bento: {
      eyebrow: "핵심 감사 모듈",
      titlePrefix: "AI 에이전트가 당신을",
      titleHighlight: "찾도록 돕는 수정안",
      cta: "체크리스트 보기",
      card1Title: "검증된 /llms.txt",
      card1Desc:
        "루트 도메인에 깔끔한 Markdown 색인을 제공해 LLM이 내비게이션 노이즈 없이 제품 핵심을 빠르게 파악합니다.",
      card2Title: "공개 스캔 전/후 비교",
      card2Desc:
        "잘 만든 SaaS 사이트도 기계 판독 파일을 놓치곤 합니다. 정확한 공백을 찾아 즉시 배포 가능한 패치를 제공합니다.",
      card2Header: "공개 샘플 감사: senja.io (2026년 12월)",
      card2Baseline: "현재 기준선",
      card2Target: "개선 목표",
      card3Title: "배포 준비 완료 결과물",
      card3Desc:
        "모호한 PDF 조언 대신 다음 PR에 바로 적용할 수 있는 맞춤 파일, Schema 스니펫, HTML 개선안을 드립니다.",
      card3BadgeDesc: "타입화된 가격, 통화, 카테고리 및 퍼블리셔 연결.",
      card3Validated: "Schema.org 검증됨",
      card3CopyLink: "템플릿 복사 →",
      card4Title: "크롤러 및 SSR 검증",
      card4Desc:
        "robots.txt에서 AI 봇 허용 여부와 핵심 가치 및 가격이 순수 HTML에서 렌더링되는지 확인합니다.",
      card4SsrWords: "약 1,824개 SSR 단어",
      card4Pricing: "명시적 HTML 가격 표기",
    },
    orbit: {
      titlePrefix: "주요 AI 에이전트를 위해",
      titleHighlight: "최적화된 구조",
      subtitle:
        "검색 에이전트, 답변 엔진, LLM 구매자가 귀사의 SaaS를 정확히 해석하도록 돕는 표준 우선 패키지입니다.",
      primaryCta: "결과물 미리보기",
      secondaryCta: "무료 감사 요청",
      metrics: [
        "크롤링, 스키마, HTML 명확성을 다루는 10가지 결정론적 B2A 체크포인트.",
        "도메인 제출부터 배포 가능한 수정안 전달까지의 평균 소요 시간.",
        "senja.io 공개 샘플 기준 점수 — 아직 3가지 핵심 개선 사항이 남아 있음.",
      ],
    },
    checklist: {
      eyebrow: "B2A가 중요한 이유",
      titlePrefix: "에이전트 친화 사이트의",
      titleHighlight: "핵심 이점",
      benefits: [
        {
          title: "명확한 AI 포지셔닝",
          description:
            "모호한 문구를 답변 엔진이 정확히 인용할 수 있는 구조화 요약으로 전환합니다.",
        },
        {
          title: "Zero-JS 가독성",
          description:
            "핵심 문구, 기능, 문서가 하이드레이션 없이 원시 HTML에서 cleanly 렌더링되도록 보장합니다.",
        },
        {
          title: "명시적 HTML 가격",
          description:
            "플랜명, 통화, 한도를 HTML과 JSON-LD에 게시해 에이전트의 가격 추측을 방지합니다.",
        },
        {
          title: "구조화된 엔티티 스키마",
          description:
            "브랜드와 제품을 연결하는 검증된 SoftwareApplication 및 FAQPage JSON-LD를 제공합니다.",
        },
        {
          title: "높은 구매자 신뢰",
          description:
            "AI 어시스턴트가 추천 전 확인하는 보안, 온보딩, FAQ 신호를 명확히 드러냅니다.",
        },
        {
          title: "더 빠른 배포",
          description:
            "40페이지짜리 보고서 대신 바로 커밋 가능한 파일과 엔지니어링 가이드를 제공합니다.",
        },
      ],
      tableBadge: "10가지 B2A 체크리스트",
      tableSample: "공개 샘플: senja.io (2026년 12월)",
      tableSummaryPrefix: "점수:",
      tableSummaryDetails:
        "크롤링, 스키마, HTML 점검 결과 7 PASS, 2 WARN, 1 FAIL.",
      showBtn: "10가지 항목 모두 보기",
      hideBtn: "10가지 항목 접기",
      colCheckpoint: "체크포인트",
      colCategory: "카테고리",
      colStatus: "상태",
      colSignal: "관찰된 신호",
      codeTitle: "결과물 템플릿 샘플",
      copy: "복사",
      copied: "복사됨",
      tabDescriptions: {
        llms: "LLM 에이전트가 한 번의 요청으로 제품, 가격, 문서 표준 링크를 얻는 루트 Markdown 색인.",
        software:
          "답변 엔진을 위해 SaaS 제품, 카테고리, 가격 플랜, 제공사를 연결하는 엔티티 그래프.",
        faq: "보이는 HTML FAQ와 1:1로 일치하는 기계 판독형 구매자 Q&A.",
      },
      checkpoints: [
        {
          title: "robots.txt 내 AI 크롤러 접근 허용",
          category: "크롤링",
          finding: "OAI-SearchBot, ClaudeBot, PerplexityBot이 정상 허용되어 있습니다.",
        },
        {
          title: "LLM 친화 요약 (/llms.txt)",
          category: "발견성",
          finding: "루트 도메인에서 404를 반환해 에이전트가 비효율적 스크래핑에 의존합니다.",
        },
        {
          title: "명시적 HTML 가격 및 티어",
          category: "상업 정보",
          finding: "플랜명, 통화, 결제 주기가 순수 HTML로 표시됩니다.",
        },
        {
          title: "구조화 데이터 (Schema / JSON-LD)",
          category: "엔티티",
          finding: "기본 Organization은 있으나 SoftwareApplication과 Offers가 누락되었습니다.",
        },
        {
          title: "Non-JS / SSR 콘텐츠 가용성",
          category: "렌더링",
          finding: "초기 HTML 응답에서 약 1,824개의 SSR 단어를 읽을 수 있습니다.",
        },
        {
          title: "가치 제안 명확성 (Title / H1 / Meta)",
          category: "포지셔닝",
          finding: "H1과 메타 설명이 제품 카테고리와 타겟 구매자를 명확히 정의합니다.",
        },
        {
          title: "시맨틱 HTML 및 제목 계층",
          category: "구조",
          finding: "논리적인 H1–H3 계층과 명확한 랜드마크(<main>, <nav>, <footer>) 사용.",
        },
        {
          title: "FAQ 및 구매자 신뢰 신호",
          category: "신뢰",
          finding: "고객 후기는 보이나 구조화된 FAQ와 FAQPage 스키마가 없습니다.",
        },
        {
          title: "에이전트용 폼 및 CTA 접근성",
          category: "액션",
          finding: "주요 CTA가 설명적인 앵커 텍스트와 표준 HTML 요소를 사용합니다.",
        },
        {
          title: "XML 사이트맵 가용성",
          category: "발견성",
          finding: "유효한 /sitemap.xml이 확인되었으며 robots.txt에도 명시되어 있습니다.",
        },
      ],
    },
    callout: {
      pitch:
        "Shortlist AI가 복잡한 마케팅 페이지를 LLM이 정확하게 인용하는 구조화된 문서로 바꾸는 방법을 확인하세요.",
      cta: "무료 진단 받기",
    },
    pricing: {
      eyebrow: "간단한 일회성 가격",
      titlePrefix: "모든 출시 단계에 맞춘",
      titleHighlight: "투명한 플랜",
      oneTimePill: "일회성 결제 • 구독 없음",
      oneTimeLabel: "일회성",
      recommended: "추천",
      tiers: [
        {
          name: "무료 티저",
          subtitle: "초기 검증을 위한 빠른 진단 스냅샷.",
          features: [
            "핵심 B2A 신호 공개 스캔 스냅샷",
            "영향력이 큰 구체적 공백 2가지 식별",
            "팀을 위한 쉬운 우선순위 메모",
            "이메일 발송 — 신용카드 불필요",
          ],
          cta: "무료 감사 요청",
        },
        {
          name: "Quick Fix 팩",
          subtitle: "전체 감사 보고서와 맞춤형 에이전트 초안.",
          features: [
            "10개 항목 전체 B2A 감사 보고서 및 점수",
            "제품 맞춤 검증된 /llms.txt 초안",
            "SoftwareApplication & FAQPage JSON-LD 초안",
            "우선순위 수정 체크리스트 (~24–48시간 전달)",
          ],
          cta: "Quick Fix 선택",
        },
        {
          name: "전체 구현 팩",
          subtitle: "배포 준비 파일, 카피 개선 및 배포 후 재검증.",
          features: [
            "Quick Fix 팩의 모든 내용 포함",
            "즉시 적용 가능한 파일 및 PR 가이드",
            "HTML 가격 및 FAQ 카피 개선 제안",
            "robots.txt/sitemap 점검 + 배포 후 1회 재감사",
          ],
          cta: "전체 팩 선택",
        },
      ],
    },
    faq: {
      eyebrow: "자주 묻는 질문",
      titlePrefix: "감사를 요청하기 전에",
      titleHighlight: "확인하세요",
      items: [
        {
          question: "B2A(Business-to-Agent) 준비도란 무엇인가요?",
          answer:
            "ChatGPT Search, Claude, Perplexity, Gemini 같은 AI 크롤러와 구매 에이전트가 불안정한 JS 스크래핑 없이 귀사 SaaS 제품, 가격, 신뢰 신호를 얼마나 깔끔하게 읽을 수 있는지 측정합니다.",
        },
        {
          question: "코드베이스나 CMS 접근 권한이 필요한가요?",
          answer:
            "아니요. 무료 티저와 Quick Fix 팩은 공개 사이트만 점검한 뒤 바로 붙여넣을 수 있는 파일(/llms.txt, JSON-LD, 체크리스트)을 전달합니다.",
        },
        {
          question: "전달까지 얼마나 걸리나요?",
          answer:
            "무료 2가지 공백 진단은 보통 24시간 이내, Quick Fix 팩은 24~48시간 이내에 전달됩니다.",
        },
        {
          question: "senja.io는 유료 고객인가요?",
          answer:
            "아니요. senja.io는 10가지 B2A 체크포인트를 실제 사이트에서 시연하기 위해 2026년 12월에 진행한 독립 공개 샘플 감사입니다.",
        },
        {
          question: "이미 8/10점을 받았다면 어떻게 되나요?",
          answer:
            "대부분의 최신 SaaS 사이트는 SSR이 우수하지만 /llms.txt, SoftwareApplication 가격 Offers, FAQPage JSON-LD 같은 핵심 신호 2~3가지를 놓치고 있습니다.",
        },
      ],
    },
    footer: {
      tagline: "B2B SaaS 팀을 위한 B2A 웹사이트 준비도 감사.",
      productHeading: "제품",
      resourcesHeading: "리소스",
      freeAudit: "무료 감사",
      copyright: "© 2026 Shortlist AI • shortlistai.com",
    },
    modal: {
      eyebrow: "B2A 준비도 요청",
      title: "SaaS 감사 요청하기",
      urlLabel: "웹사이트 URL",
      emailLabel: "업무용 이메일",
      packageLabel: "패키지 선택",
      noteLabel: "추가 메모 (선택)",
      notePlaceholder:
        "기술 스택(Next.js, Webflow, Astro), 가격 페이지 또는 궁금한 점...",
      submitBtn: "감사 요청 제출",
      submittingBtn: "제출 중...",
      doneBtn: "완료",
      simulatedTitle: "미리보기 모드",
      requestedTitle: "감사 요청 완료",
      selectedLabel: "선택됨:",
      invalidUrl: "유효한 웹사이트 URL을 입력하세요 (예: https://yourapp.com).",
      invalidEmail: "유효한 업무용 이메일 주소를 입력하세요.",
      packages: [
        "무료 2가지 공백 티저 감사 ($0)",
        "Quick Fix 팩 ($50)",
        "전체 구현 팩 ($200)",
      ],
    },
  },

  hi: {
    nav: {
      howItWorks: "कैसे काम करता है",
      sampleAudit: "सैंपल ऑडिट",
      checklist: "चेकलिस्ट",
      deliverables: "डिलीवरेबल्स",
      pricing: "कीमत",
      faq: "FAQ",
      cta: "मुफ़्त ऑडिट पाएं",
      languageLabel: "भाषा",
    },
    hero: {
      eyebrow: "B2A वेबसाइट रेडीनेस ऑडिटर",
      titlePrefix: "अपने SaaS को",
      titleHighlight: "AI के लिए दृश्यमान बनाएं",
      subtitleBefore:
        "हम 10 B2A चेकपॉइंट्स पर B2B SaaS वेबसाइटों का ऑडिट करते हैं और डिप्लॉय-रेडी फ़िक्स देते हैं — सत्यापित",
      subtitleAfter: ", स्ट्रक्चर्ड JSON-LD स्कीमा और एजेंट-पठनीय HTML।",
      primaryCta: "मुफ़्त ऑडिट का अनुरोध करें",
      secondaryCta: "सैंपल ऑडिट देखें",
      dashHeader: "पब्लिक सैंपल ऑडिट • senja.io",
      dashBadge: "दिसंबर 2026 स्कैन",
      tabs: {
        overview: "ओवरव्यू",
        checks: "10 जांच",
        schema: "Schema",
        llms: "llms.txt",
      },
      scanEngineLabel: "स्कैन इंजन",
      scanEngineValue: "Non-JS HTTP + Schema ग्राफ़",
      readinessScore: "रेडीनेस स्कोर",
      scoreBadge: "एजेंट-रेडी — मज़बूत",
      gapLlmsDesc: "रूट डोमेन पर अनुपस्थित",
      gapSchemaDesc: "केवल बेस स्कीमा",
      gapFaqDesc: "खरीदार FAQ अनुपस्थित",
    },
    ecosystem: {
      label: "आधुनिक AI क्रॉलर और स्ट्रक्चर्ड-डेटा मानकों के अनुसार ऑडिट किया गया",
    },
    bento: {
      eyebrow: "मुख्य ऑडिट मॉड्यूल",
      titlePrefix: "व्यावहारिक सुधार जो एजेंट्स को आप तक",
      titleHighlight: "पहुंचाएं",
      cta: "चेकलिस्ट देखें",
      card1Title: "सत्यापित /llms.txt",
      card1Desc:
        "अपने रूट डोमेन पर एक स्पष्ट Markdown इंडेक्स दें ताकि LLM बिना नेविगेशन शोर के आपका उत्पाद तेजी से समझें।",
      card2Title: "पब्लिक स्कैन से पहले और बाद",
      card2Desc:
        "अच्छी SaaS साइटें भी मशीन-पठनीय फ़ाइलें छोड़ देती हैं। हम सटीक कमियां पकड़ते हैं और तुरंत डिप्लॉय करने योग्य पैच देते हैं।",
      card2Header: "पब्लिक सैंपल ऑडिट: senja.io (दिसंबर 2026)",
      card2Baseline: "मूल स्थिति",
      card2Target: "सुधारित लक्ष्य",
      card3Title: "डिप्लॉयमेंट-रेडी फ़ाइलें",
      card3Desc:
        "अस्पष्ट PDF सलाह नहीं। हर पैकेज में कस्टम फ़ाइलें, Schema स्निपेट और अगले PR के लिए तैयार HTML सुझाव शामिल हैं।",
      card3BadgeDesc: "टाइप्ड ऑफ़र, मुद्रा, श्रेणी और प्रकाशक लिंक।",
      card3Validated: "Schema.org सत्यापित",
      card3CopyLink: "टेम्पलेट कॉपी करें →",
      card4Title: "क्रॉलर और SSR सत्यापन",
      card4Desc:
        "पुष्टि करें कि robots.txt में AI बॉट्स की अनुमति है और आपकी कीमतें बिना JS के कच्चे HTML में दिखती हैं।",
      card4SsrWords: "~1,824 SSR शब्द",
      card4Pricing: "स्पष्ट HTML मूल्य निर्धारण",
    },
    orbit: {
      titlePrefix: "प्रमुख",
      titleHighlight: "AI एजेंट्स के लिए निर्मित",
      subtitle:
        "एक मानक-प्रथम डिलीवरी पैकेज जो सर्च एजेंट्स और LLM खरीदारों को आपके SaaS को सटीक समझने में मदद करता है।",
      primaryCta: "डिलीवरेबल्स देखें",
      secondaryCta: "मुफ़्त ऑडिट का अनुरोध करें",
      metrics: [
        "क्रॉलिंग, स्कीमा और HTML स्पष्टता में 10 निश्चित B2A चेकपॉइंट्स।",
        "डोमेन सबमिशन से डिप्लॉय-रेडी फ़िक्स मिलने का सामान्य समय।",
        "senja.io पर पब्लिक सैंपल स्कोर — अभी भी 3 बड़े सुधार बाकी।",
      ],
    },
    checklist: {
      eyebrow: "B2A क्यों मायने रखता है",
      titlePrefix: "एजेंट-रेडी वेबसाइट के",
      titleHighlight: "फायदे जानें",
      benefits: [
        {
          title: "स्पष्ट AI पोज़िशनिंग",
          description:
            "अस्पष्ट वाक्यों को स्ट्रक्चर्ड उत्पाद सारांश से बदलें जिन्हें उत्तर इंजन सटीक उद्धृत करें।",
        },
        {
          title: "Zero-JS पठनीयता",
          description:
            "सुनिश्चित करें कि मुख्य कॉपी, फ़ीचर्स और डॉक्स बिना हाइड्रेशन के कच्चे HTML में दिखें।",
        },
        {
          title: "स्पष्ट HTML मूल्य निर्धारण",
          description:
            "प्लान के नाम, मुद्रा और सीमाएं HTML व JSON-LD में प्रकाशित करें ताकि एजेंट्स अनुमान न लगाएं।",
        },
        {
          title: "स्ट्रक्चर्ड एंटिटी स्कीमा",
          description:
            "ब्रांड और उत्पाद को जोड़ने वाला सत्यापित SoftwareApplication और FAQPage JSON-LD लागू करें।",
        },
        {
          title: "अधिक खरीदार विश्वास",
          description:
            "सुरक्षा, ऑनबोर्डिंग और FAQ संकेत दिखाएं जिन्हें AI सहायक अनुशंसा से पहले जांचते हैं।",
        },
        {
          title: "तेज़ डिप्लॉयमेंट",
          description:
            "40-पेज की स्लाइड डेक के बजाय सीधे कमिट करने योग्य फ़ाइलें और तकनीकी नोट्स पाएं।",
        },
      ],
      tableBadge: "10-पॉइंट B2A चेकलिस्ट",
      tableSample: "पब्लिक सैंपल: senja.io (दिसंबर 2026)",
      tableSummaryPrefix: "स्कोर:",
      tableSummaryDetails:
        "क्रॉलिंग, स्कीमा और HTML जांच में 7 PASS, 2 WARN, 1 FAIL।",
      showBtn: "सभी 10 चेकपॉइंट देखें",
      hideBtn: "10 चेकपॉइंट छुपाएं",
      colCheckpoint: "चेकपॉइंट",
      colCategory: "श्रेणी",
      colStatus: "स्थिति",
      colSignal: "देखा गया संकेत",
      codeTitle: "डिलीवरेबल टेम्पलेट उदाहरण",
      copy: "कॉपी करें",
      copied: "कॉपी हो गया",
      tabDescriptions: {
        llms: "आपके रूट डोमेन पर संक्षिप्त Markdown इंडेक्स जो LLM एजेंट्स को उत्पाद, कीमत और डॉक्स के लिंक देता है।",
        software:
          "उत्तर इंजनों के लिए आपके SaaS, श्रेणी, प्लान और संगठन को जोड़ने वाला एंटिटी ग्राफ़।",
        faq: "दिखने वाले HTML FAQ से 1:1 मेल खाने वाले मशीन-पठनीय प्रश्नोत्तर।",
      },
      checkpoints: [
        {
          title: "robots.txt में AI क्रॉलर एक्सेस",
          category: "क्रॉलिंग",
          finding: "OAI-SearchBot, ClaudeBot और PerplexityBot की स्पष्ट अनुमति है।",
        },
        {
          title: "LLM-अनुकूल सारांश (/llms.txt)",
          category: "खोज",
          finding: "रूट डोमेन पर 404 मिलता है; एजेंट्स को अव्यवस्थित स्क्रैपिंग करनी पड़ती है।",
        },
        {
          title: "स्पष्ट HTML मूल्य और प्लान",
          category: "व्यावसायिक",
          finding: "प्लान नाम, मुद्रा और बिलिंग अवधि सादे HTML में दिखाई देते हैं।",
        },
        {
          title: "स्ट्रक्चर्ड डेटा (Schema / JSON-LD)",
          category: "एंटिटी",
          finding: "बेस Organization मौजूद है, लेकिन SoftwareApplication व Offers अनुपस्थित हैं।",
        },
        {
          title: "Non-JS / SSR सामग्री उपलब्धता",
          category: "रेंडरिंग",
          finding: "प्रारंभिक HTML प्रतिक्रिया में लगभग 1,824 SSR शब्द पठनीय हैं।",
        },
        {
          title: "मूल्य प्रस्ताव की स्पष्टता (Title / H1 / Meta)",
          category: "पोज़िशनिंग",
          finding: "H1 और मेटा विवरण उत्पाद श्रेणी और लक्षित खरीदार को स्पष्ट बताते हैं।",
        },
        {
          title: "सिमैंटिक HTML और हेडिंग पदानुक्रम",
          category: "संरचना",
          finding: "स्पष्ट लैंडमार्क के साथ तार्किक H1–H3 संरचना।",
        },
        {
          title: "FAQ और खरीदार विश्वास संकेत",
          category: "विश्वास",
          finding: "ग्राहक प्रमाण दिखते हैं, पर स्ट्रक्चर्ड FAQ और FAQPage स्कीमा नहीं है।",
        },
        {
          title: "एजेंट्स के लिए फ़ॉर्म और CTA एक्सेसिबिलिटी",
          category: "कार्रवाई",
          finding: "मुख्य CTA वर्णनात्मक टेक्स्ट और मानक HTML तत्वों का उपयोग करते हैं।",
        },
        {
          title: "XML साइटमैप उपलब्धता",
          category: "खोज",
          finding: "मान्य /sitemap.xml मिला और robots.txt में संदर्भित है।",
        },
      ],
    },
    callout: {
      pitch:
        "जानें कि Shortlist AI जटिल मार्केटिंग पेजों को कैसे स्ट्रक्चर्ड दस्तावेज़ों में बदलता है जिन्हें LLM सटीक रूप से उद्धृत करते हैं।",
      cta: "अपना मुफ़्त टीज़र पाएं",
    },
    pricing: {
      eyebrow: "सरल वन-टाइम मूल्य निर्धारण",
      titlePrefix: "हर लॉन्च चरण के लिए",
      titleHighlight: "पारदर्शी प्लान",
      oneTimePill: "एकमुश्त भुगतान • कोई सब्सक्रिप्शन नहीं",
      oneTimeLabel: "एकमुश्त",
      recommended: "अनुशंसित",
      tiers: [
        {
          name: "मुफ़्त टीज़र",
          subtitle: "प्रारंभिक जांच के लिए त्वरित डायग्नोस्टिक स्नैपशॉट।",
          features: [
            "मुख्य B2A संकेतों का पब्लिक स्कैन स्नैपशॉट",
            "2 ठोस उच्च-प्रभाव वाली कमियों की पहचान",
            "आपकी टीम के लिए सरल प्राथमिकता नोट",
            "ईमेल द्वारा डिलीवरी — क्रेडिट कार्ड की आवश्यकता नहीं",
          ],
          cta: "मुफ़्त ऑडिट का अनुरोध करें",
        },
        {
          name: "Quick Fix पैक",
          subtitle: "पूर्ण ऑडिट रिपोर्ट और कस्टम एजेंट-रेडी ड्राफ़्ट।",
          features: [
            "पूर्ण 10-पॉइंट B2A ऑडिट रिपोर्ट और स्कोर",
            "आपके उत्पाद के लिए कस्टम /llms.txt ड्राफ़्ट",
            "SoftwareApplication और FAQPage JSON-LD ड्राफ़्ट",
            "प्राथमिकता वाली फ़िक्स चेकलिस्ट (~24–48 घंटे में)",
          ],
          cta: "Quick Fix चुनें",
        },
        {
          name: "फ़ुल इम्प्लीमेंटेशन",
          subtitle: "शिपर-रेडी फ़ाइलें, कॉपी सुधार और पुनः सत्यापन।",
          features: [
            "Quick Fix पैक की सभी चीज़ें शामिल",
            "लागू करने के लिए तैयार फ़ाइलें और PR मार्गदर्शन",
            "HTML प्राइसिंग और FAQ कॉपी सुझाव",
            "robots.txt/sitemap जांच + डिप्लॉय के बाद 1 री-ऑडिट",
          ],
          cta: "फ़ुल पैक चुनें",
        },
      ],
    },
    faq: {
      eyebrow: "अक्सर पूछे जाने वाले प्रश्न",
      titlePrefix: "ऑडिट मांगने से पहले",
      titleHighlight: "स्पष्ट उत्तर",
      items: [
        {
          question: "B2A (Business-to-Agent) रेडीनेस क्या है?",
          answer:
            "यह मापता है कि ChatGPT Search, Claude, Perplexity और Gemini जैसे AI क्रॉलर बिना नाज़ुक JS स्क्रैपिंग के आपके उत्पाद, कीमत और विश्वास संकेतों को कितनी आसानी से पढ़ सकते हैं।",
        },
        {
          question: "क्या आपको हमारे कोडबेस या CMS तक पहुंच चाहिए?",
          answer:
            "नहीं। मुफ़्त टीज़र और Quick Fix पैक के लिए हम आपकी पब्लिक साइट का ऑडिट करते हैं और पेस्ट करने योग्य फ़ाइलें भेजते हैं।",
        },
        {
          question: "डिलीवरी कितनी तेज़ है?",
          answer:
            "मुफ़्त टीज़र आमतौर पर 24 घंटे में और Quick Fix पैक 24–48 घंटे में मिलता है।",
        },
        {
          question: "क्या senja.io एक भुगतान करने वाला ग्राहक है?",
          answer:
            "नहीं — senja.io केवल हमारे 10 B2A चेकपॉइंट्स दिखाने के लिए दिसंबर 2026 में किया गया एक स्वतंत्र पब्लिक सैंपल ऑडिट है।",
        },
        {
          question: "अगर हमारी साइट पहले से 8/10 स्कोर करती है तो?",
          answer:
            "कई आधुनिक SaaS साइटें SSR में अच्छी होती हैं, फिर भी /llms.txt, SoftwareApplication ऑफ़र या FAQPage JSON-LD जैसे 2–3 मुख्य संकेत छोड़ देती हैं।",
        },
      ],
    },
    footer: {
      tagline: "B2B SaaS टीमों के लिए B2A वेबसाइट रेडीनेस ऑडिटिंग।",
      productHeading: "उत्पाद",
      resourcesHeading: "संसाधन",
      freeAudit: "मुफ़्त ऑडिट",
      copyright: "© 2026 Shortlist AI • shortlistai.com",
    },
    modal: {
      eyebrow: "B2A रेडीनेस अनुरोध",
      title: "अपना SaaS ऑडिट मांगें",
      urlLabel: "वेबसाइट URL",
      emailLabel: "कार्य ईमेल",
      packageLabel: "पैकेज विकल्प",
      noteLabel: "वैकल्पिक नोट",
      notePlaceholder:
        "टेक स्टैक (Next.js, Webflow, Astro), प्राइसिंग पेज या प्रश्न...",
      submitBtn: "ऑडिट अनुरोध सबमिट करें",
      submittingBtn: "सबमिट हो रहा है...",
      doneBtn: "हो गया",
      simulatedTitle: "प्रीव्यू मोड",
      requestedTitle: "अनुरोध प्राप्त हुआ",
      selectedLabel: "चयनित:",
      invalidUrl: "कृपया मान्य URL दर्ज करें (जैसे https://yourapp.com)।",
      invalidEmail: "कृपया मान्य कार्य ईमेल दर्ज करें।",
      packages: [
        "मुफ़्त 2-गैप टीज़र ऑडिट ($0)",
        "Quick Fix पैक ($50)",
        "फ़ुल इम्प्लीमेंटेशन ($200)",
      ],
    },
  },

  tr: {
    nav: {
      howItWorks: "Nasıl Çalışır",
      sampleAudit: "Örnek Denetim",
      checklist: "Kontrol Listesi",
      deliverables: "Çıktılar",
      pricing: "Fiyatlandırma",
      faq: "SSS",
      cta: "Ücretsiz Denetim",
      languageLabel: "Dil",
    },
    hero: {
      eyebrow: "B2A Web Sitesi Hazırlık Denetçisi",
      titlePrefix: "SaaS Ürününü",
      titleHighlight: "Yapay Zekaya Görünür Kıl",
      subtitleBefore:
        "B2B SaaS sitelerini 10 B2A noktasında denetliyor ve yayına hazır düzeltmeler sunuyoruz — doğrulanmış",
      subtitleAfter: ", yapılandırılmış JSON-LD ve ajanlarca okunabilir HTML.",
      primaryCta: "Ücretsiz Denetim İste",
      secondaryCta: "Örnek Denetimi Gör",
      dashHeader: "Herkese Açık Örnek • senja.io",
      dashBadge: "Aralık 2026 Taraması",
      tabs: {
        overview: "Özet",
        checks: "10 Kontrol",
        schema: "Schema",
        llms: "llms.txt",
      },
      scanEngineLabel: "Tarama Motoru",
      scanEngineValue: "Non-JS HTTP + Schema Grafiği",
      readinessScore: "Hazırlık Puanı",
      scoreBadge: "Ajanlara Hazır — Güçlü",
      gapLlmsDesc: "Kök alan adında eksik",
      gapSchemaDesc: "Yalnızca temel şema",
      gapFaqDesc: "Alıcı SSS eksik",
    },
    ecosystem: {
      label: "Modern yapay zeka tarayıcı ve yapılandırılmış veri standartlarına göre denetlendi",
    },
    bento: {
      eyebrow: "Temel Denetim Modülleri",
      titlePrefix: "Ajanların Sizi Bulmasına Yardımcı",
      titleHighlight: "Pratik Düzeltmeler",
      cta: "Listeyi İncele",
      card1Title: "Doğrulanmış /llms.txt",
      card1Desc:
        "Kök alan adınızda temiz bir Markdown dizini sunun; LLM'ler menü gürültüsü olmadan ürününüzü hızlıca okusun.",
      card2Title: "Tarama Öncesi ve Sonrası",
      card2Desc:
        "İyi SaaS siteleri bile makinece okunabilir dosyaları atlayabiliyor. Eksikleri izole edip yayına hazır yamalar sunuyoruz.",
      card2Header: "Örnek Denetim: senja.io (Aralık 2026)",
      card2Baseline: "Mevcut Durum",
      card2Target: "Düzeltilmiş Hedef",
      card3Title: "Yayına Hazır Çıktılar",
      card3Desc:
        "Genel PDF tavsiyelerini geçin. Her paket, bir sonraki PR'ınız için hazır dosyalar ve Schema parçaları içerir.",
      card3BadgeDesc: "Türlü teklifler, para birimi, kategori ve yayıncı.",
      card3Validated: "Schema.org Doğrulandı",
      card3CopyLink: "Şablonu kopyala →",
      card4Title: "Tarayıcı & SSR Doğrulaması",
      card4Desc:
        "robots.txt içinde AI botlarının engellenmediğini ve fiyatların JS olmadan saf HTML'de göründüğünü doğrulayın.",
      card4SsrWords: "~1.824 SSR kelime",
      card4Pricing: "Açık HTML fiyatlandırma",
    },
    orbit: {
      titlePrefix: "Önde Gelen",
      titleHighlight: "AI Ajanları İçin Tasarlandı",
      subtitle:
        "Arama ajanlarının ve LLM alıcılarının SaaS'ınızı doğru analiz etmesini sağlayan standart odaklı teslimat paketi.",
      primaryCta: "Çıktıları Önizle",
      secondaryCta: "Ücretsiz Denetim İste",
      metrics: [
        "Taranabilirlik, şema ve HTML netliği için 10 deterministik B2A kontrol noktası.",
        "Alan adı gönderiminden yayına hazır düzeltmelere ortalama teslim süresi.",
        "senja.io örnek temel puanı — hala 3 yüksek etkili düzeltme eksik.",
      ],
    },
    checklist: {
      eyebrow: "B2A Neden Önemli",
      titlePrefix: "Ajanlara Hazır Bir Sitenin",
      titleHighlight: "Avantajlarını Keşfedin",
      benefits: [
        {
          title: "Net AI Konumlandırması",
          description:
            "Belirsiz sloganları yanıt motorlarının doğru alıntıladığı yapılandırılmış özetlerle değiştirin.",
        },
        {
          title: "Zero-JS Okunabilirlik",
          description:
            "Temel metin, özellikler ve dokümanların hidratasyon olmadan ham HTML'de görünmesini sağlayın.",
        },
        {
          title: "Açık HTML Fiyatlandırma",
          description:
            "Plan adları, para birimi ve limitleri HTML ve JSON-LD'de yayınlayarak tahminleri önleyin.",
        },
        {
          title: "Yapılandırılmış Varlık Şeması",
          description:
            "Markanızı ve ürününüzü bağlayan doğrulanmış SoftwareApplication ve FAQPage JSON-LD yayınlayın.",
        },
        {
          title: "Daha Yüksek Alıcı Güveni",
          description:
            "Yapay zeka asistanlarının öneri öncesi aradığı güvenlik, başlangıç ve SSS sinyallerini öne çıkarın.",
        },
        {
          title: "Daha Hızlı Yayın",
          description:
            "40 sayfalık sunumlar yerine commit'e hazır dosyalar ve net mühendislik notları alın.",
        },
      ],
      tableBadge: "10 Noktalı B2A Listesi",
      tableSample: "Örnek: senja.io (Aralık 2026)",
      tableSummaryPrefix: "Puan:",
      tableSummaryDetails:
        "Taranabilirlik, şema ve HTML kontrollerinde 7 PASS, 2 WARN, 1 FAIL.",
      showBtn: "10 Kontrolü Göster",
      hideBtn: "10 Kontrolü Gizle",
      colCheckpoint: "Kontrol Noktası",
      colCategory: "Kategori",
      colStatus: "Durum",
      colSignal: "Gözlenen Sinyal",
      codeTitle: "Örnek Çıktı Şablonları",
      copy: "Kopyala",
      copied: "Kopyalandı",
      tabDescriptions: {
        llms: "LLM ajanlarına tek istekte ürün, fiyat ve doküman bağlantıları sunan kök Markdown dizini.",
        software:
          "Yanıt motorları için SaaS ürününüzü, kategorinizi ve fiyat planlarınızı bağlayan varlık grafiği.",
        faq: "Görünür HTML SSS ile 1:1 uyumlu makinece okunabilir soru-cevaplar.",
      },
      checkpoints: [
        {
          title: "robots.txt içinde AI Tarayıcı Erişimi",
          category: "Tarama",
          finding: "OAI-SearchBot, ClaudeBot ve PerplexityBot izinli.",
        },
        {
          title: "LLM Dostu Özet (/llms.txt)",
          category: "Keşif",
          finding: "Kök alan adında 404 dönüyor; ajanlar gürültülü sayfa kazımaya kalıyor.",
        },
        {
          title: "Açık HTML Fiyatlandırma & Planlar",
          category: "Ticari",
          finding: "Plan adları, para birimi ve fatura dönemi düz HTML'de görünüyor.",
        },
        {
          title: "Yapılandırılmış Veri (Schema / JSON-LD)",
          category: "Varlıklar",
          finding: "Temel Organization var ancak SoftwareApplication & Offers eksik.",
        },
        {
          title: "Non-JS / SSR İçerik Kullanılabilirliği",
          category: "Render",
          finding: "İlk HTML yanıtında ~1.824 SSR kelime okunabiliyor.",
        },
        {
          title: "Değer Önerisi Netliği (Title / H1 / Meta)",
          category: "Konumlandırma",
          finding: "H1 ve meta açıklama ürün kategorisini net tanımlıyor.",
        },
        {
          title: "Semantik HTML & Başlık Hiyerarşisi",
          category: "Yapı",
          finding: "Mantıklı H1–H3 ağacı ve temiz landmark bölgeleri (<main>, <nav>, <footer>).",
        },
        {
          title: "SSS & Alıcı Güven Sinyalleri",
          category: "Güven",
          finding: "Müşteri kanıtı var ancak yapılandırılmış SSS ve FAQPage şeması eksik.",
        },
        {
          title: "Ajanlar İçin Form & CTA Erişilebilirliği",
          category: "Eylemler",
          finding: "Ana CTA'lar açıklayıcı metin ve standart HTML kullanıyor.",
        },
        {
          title: "XML Site Haritası Kullanılabilirliği",
          category: "Keşif",
          finding: "Geçerli /sitemap.xml bulundu ve robots.txt içinde referans verildi.",
        },
      ],
    },
    callout: {
      pitch:
        "Shortlist AI'ın karmaşık pazarlama sayfalarını LLM'lerin doğru alıntıladığı yapılandırılmış belgelere nasıl dönüştürdüğünü keşfedin.",
      cta: "Ücretsiz Ön İnceleme Al",
    },
    pricing: {
      eyebrow: "Basit Tek Seferlik Fiyat",
      titlePrefix: "Her Lansman Aşaması İçin",
      titleHighlight: "Şeffaf Planlar",
      oneTimePill: "Tek seferlik ödeme • Abonelik yok",
      oneTimeLabel: "tek seferlik",
      recommended: "Önerilen",
      tiers: [
        {
          name: "Ücretsiz Ön İnceleme",
          subtitle: "İlk doğrulama için hızlı tanı özeti.",
          features: [
            "Temel B2A sinyallerinde herkese açık tarama özeti",
            "Yüksek etkili 2 somut eksikliğin tespiti",
            "Ekibiniz için sade öncelik notu",
            "E-posta ile teslim — kredi kartı gerekmez",
          ],
          cta: "Ücretsiz Denetim İste",
        },
        {
          name: "Hızlı Düzeltme Paketi",
          subtitle: "Eksiksiz denetim raporu ve ajanlara hazır taslaklar.",
          features: [
            "Tam 10 noktalı B2A denetim raporu ve puanı",
            "Ürünüze özel doğrulanmış /llms.txt taslağı",
            "SoftwareApplication & FAQPage JSON-LD taslakları",
            "Öncelikli düzeltme listesi (~24–48 saat teslim)",
          ],
          cta: "Hızlı Düzeltme Seç",
        },
        {
          name: "Tam Uygulama",
          subtitle: "Yayına hazır dosyalar, metin iyileştirme ve doğrulama.",
          features: [
            "Hızlı Düzeltme Paketindeki her şey dahil",
            "Uygulamaya hazır dosyalar ve PR rehberi",
            "HTML fiyatlandırma & SSS metin önerileri",
            "robots.txt/sitemap kontrolü + yayın sonrası 1 yeniden denetim",
          ],
          cta: "Tam Paketi Seç",
        },
      ],
    },
    faq: {
      eyebrow: "Sıkça Sorulan Sorular",
      titlePrefix: "Denetim Talep Etmeden Önce",
      titleHighlight: "Net Yanıtlar",
      items: [
        {
          question: "B2A (Business-to-Agent) hazırlığı nedir?",
          answer:
            "ChatGPT Search, Claude, Perplexity ve Gemini gibi yapay zeka tarayıcılarının SaaS ürününüzü, fiyatlarınızı ve güven sinyallerinizi kırılgan JS kazıma olmadan ne kadar temiz okuyabildiğini ölçer.",
        },
        {
          question: "Kod tabanımıza veya CMS'e erişim gerekiyor mu?",
          answer:
            "Hayır. Ücretsiz Ön İnceleme ve Hızlı Düzeltme Paketi için yalnızca herkese açık sitenizi inceler ve hazır dosyaları (/llms.txt, JSON-LD, liste) göndeririz.",
        },
        {
          question: "Teslimat ne kadar sürer?",
          answer:
            "Ücretsiz 2 boşluk özeti genelde 24 saat içinde, Hızlı Düzeltme Paketi ise 24–48 saat içinde teslim edilir.",
        },
        {
          question: "senja.io ücretli bir müşteriniz mi?",
          answer:
            "Hayır — senja.io, 10 B2A kontrol noktamızı gerçek bir SaaS sitesinde göstermek için Aralık 2026'da yapılan bağımsız bir örnek taramadır.",
        },
        {
          question: "Sitemiz zaten 8/10 puan alıyorsa ne olur?",
          answer:
            "Modern SaaS sitelerinin çoğu SSR'da başarılıdır ancak /llms.txt, SoftwareApplication teklifleri veya FAQPage JSON-LD gibi 2–3 kritik makine sinyalini atlar.",
        },
      ],
    },
    footer: {
      tagline: "B2B SaaS ekipleri için B2A Web Sitesi Hazırlık Denetimi.",
      productHeading: "Ürün",
      resourcesHeading: "Kaynaklar",
      freeAudit: "Ücretsiz Denetim",
      copyright: "© 2026 Shortlist AI • shortlistai.com",
    },
    modal: {
      eyebrow: "B2A Hazırlık Talebi",
      title: "SaaS Denetiminizi İsteyin",
      urlLabel: "Web Sitesi URL'si",
      emailLabel: "İş E-postası",
      packageLabel: "Paket Seçimi",
      noteLabel: "İsteğe Bağlı Not",
      notePlaceholder:
        "Altyapı (Next.js, Webflow, Astro), fiyat sayfaları veya sorularınız...",
      submitBtn: "Denetim Talebi Gönder",
      submittingBtn: "Gönderiliyor...",
      doneBtn: "Tamam",
      simulatedTitle: "Önizleme Modu",
      requestedTitle: "Talep Alındı",
      selectedLabel: "Seçilen:",
      invalidUrl: "Lütfen geçerli bir URL girin (örn. https://yourapp.com).",
      invalidEmail: "Lütfen geçerli bir iş e-postası girin.",
      packages: [
        "Ücretsiz 2 Boşluk Denetimi ($0)",
        "Hızlı Düzeltme Paketi ($50)",
        "Tam Uygulama ($200)",
      ],
    },
  },

  ru: {
    nav: {
      howItWorks: "Как это работает",
      sampleAudit: "Пример аудита",
      checklist: "Чек-лист",
      deliverables: "Результаты",
      pricing: "Цены",
      faq: "FAQ",
      cta: "Бесплатный аудит",
      languageLabel: "Язык",
    },
    hero: {
      eyebrow: "Аудитор готовности сайтов к B2A",
      titlePrefix: "Сделайте ваш SaaS",
      titleHighlight: "заметным для ИИ",
      subtitleBefore:
        "Мы проверяем сайты B2B SaaS по 10 точкам B2A и передаём готовые к деплою исправления — проверенный",
      subtitleAfter: ", структурированную схему JSON-LD и читаемый для агентов HTML.",
      primaryCta: "Запросить бесплатный аудит",
      secondaryCta: "Смотреть пример",
      dashHeader: "Публичный пример • senja.io",
      dashBadge: "Скан дек 2026",
      tabs: {
        overview: "Обзор",
        checks: "10 проверок",
        schema: "Schema",
        llms: "llms.txt",
      },
      scanEngineLabel: "Движок",
      scanEngineValue: "Non-JS HTTP + граф Schema",
      readinessScore: "Индекс готовности",
      scoreBadge: "Готов к агентам — Сильный",
      gapLlmsDesc: "Отсутствует в корне домена",
      gapSchemaDesc: "Только базовая схема",
      gapFaqDesc: "Нет FAQ для покупателей",
    },
    ecosystem: {
      label: "Проверка по современным стандартам ИИ-краулеров и структурированных данных",
    },
    bento: {
      eyebrow: "Ключевые модули",
      titlePrefix: "Практические правки, чтобы агенты",
      titleHighlight: "находили вас",
      cta: "Открыть чек-лист",
      card1Title: "Проверенный /llms.txt",
      card1Desc:
        "Разместите чёткий Markdown-индекс в корне домена, чтобы LLM быстро читали суть продукта без шума навигации.",
      card2Title: "До и после публичного скана",
      card2Desc:
        "Даже качественные SaaS-сайты упускают машиночитаемые файлы. Мы находим пробелы и готовим патчи к релизу.",
      card2Header: "Публичный аудит: senja.io (дек 2026)",
      card2Baseline: "Исходно",
      card2Target: "После правок",
      card3Title: "Файлы готовые к деплою",
      card3Desc:
        "Никаких общих PDF-советов. Каждый пакет содержит готовые файлы, фрагменты Schema и рекомендации для PR.",
      card3BadgeDesc: "Типизированные тарифы, валюта, категория и издатель.",
      card3Validated: "Проверено Schema.org",
      card3CopyLink: "Копировать шаблон →",
      card4Title: "Проверка краулеров и SSR",
      card4Desc:
        "Убедитесь, что ИИ-боты разрешены в robots.txt, а оффер и цены рендерятся в чистом HTML без JS.",
      card4SsrWords: "~1 824 SSR-слова",
      card4Pricing: "Явные цены в HTML",
    },
    orbit: {
      titlePrefix: "Создано для ведущих",
      titleHighlight: "ИИ-агентов",
      subtitle:
        "Чистый пакет по открытым стандартам, помогающий поисковым агентам и LLM-покупателям точно понимать ваш SaaS.",
      primaryCta: "Примеры файлов",
      secondaryCta: "Бесплатный аудит",
      metrics: [
        "Детерминированных проверок B2A по краулингу, схеме и ясности HTML.",
        "Средний срок от отправки домена до получения готовых к деплою правок.",
        "Публичный ориентир на senja.io — всё ещё не хватает 3 важных правок.",
      ],
    },
    checklist: {
      eyebrow: "Почему важен B2A",
      titlePrefix: "Преимущества сайта,",
      titleHighlight: "готового к агентам",
      benefits: [
        {
          title: "Чёткое ИИ-позиционирование",
          description:
            "Замените размытые слоганы структурированным описанием, которое нейросети цитируют точно.",
        },
        {
          title: "Читаемость без JS",
          description:
            "Ключевые тексты, функции и документация доступны в сыром HTML без гидратации.",
        },
        {
          title: "Явные цены в HTML",
          description:
            "Публикуйте тарифы, валюту и лимиты в HTML и JSON-LD, чтобы агенты не угадывали стоимость.",
        },
        {
          title: "Структурированная Schema",
          description:
            "Валидные SoftwareApplication и FAQPage JSON-LD, связывающие бренд и продукт.",
        },
        {
          title: "Выше доверие покупателей",
          description:
            "Покажите безопасность, онбординг и FAQ-сигналы, важные для рекомендаций ИИ-ассистентов.",
        },
        {
          title: "Быстрый релиз",
          description:
            "Получите готовые к коммиту файлы вместо шаблонных презентаций на 40 слайдов.",
        },
      ],
      tableBadge: "Чек-лист B2A из 10 пунктов",
      tableSample: "Публичный пример: senja.io (дек 2026)",
      tableSummaryPrefix: "Оценка:",
      tableSummaryDetails:
        "7 PASS, 2 WARN, 1 FAIL по детерминированным проверкам краулинга, схемы и HTML.",
      showBtn: "Показать все 10 пунктов",
      hideBtn: "Скрыть 10 пунктов",
      colCheckpoint: "Пункт проверки",
      colCategory: "Категория",
      colStatus: "Статус",
      colSignal: "Наблюдаемый сигнал",
      codeTitle: "Шаблоны готовых файлов",
      copy: "Копировать",
      copied: "Скопировано",
      tabDescriptions: {
        llms: "Компактный Markdown-индекс в корне домена со ссылками на продукт, тарифы и документацию.",
        software:
          "Граф сущностей для систем ответов, связывающий ваш SaaS, категорию, цены и компанию.",
        faq: "Машиночитаемые ответы для покупателей, 1:1 совпадающие с видимым HTML FAQ.",
      },
      checkpoints: [
        {
          title: "Доступ ИИ-краулеров в robots.txt",
          category: "Краулинг",
          finding: "OAI-SearchBot, ClaudeBot и PerplexityBot корректно разрешены.",
        },
        {
          title: "Сводка для LLM (/llms.txt)",
          category: "Обнаружение",
          finding: "Возвращает 404 в корне; агенты вынуждены парсить лишнюю разметку.",
        },
        {
          title: "Явные тарифы и цены в HTML",
          category: "Коммерция",
          finding: "Названия планов, валюта и период оплаты видны в чистом HTML.",
        },
        {
          title: "Структурированные данные (Schema / JSON-LD)",
          category: "Сущности",
          finding: "Есть базовая Organization, но отсутствуют SoftwareApplication и Offers.",
        },
        {
          title: "Контент без JS / SSR",
          category: "Рендеринг",
          finding: "~1 824 SSR-слова читаются сразу в исходном HTML-ответе.",
        },
        {
          title: "Ясность оффера (Title / H1 / Meta)",
          category: "Позиционирование",
          finding: "H1 и meta-описание чётко задают категорию и целевую аудиторию.",
        },
        {
          title: "Семантический HTML и заголовки",
          category: "Структура",
          finding: "Логичная иерархия H1–H3 и корректные теги (<main>, <nav>, <footer>).",
        },
        {
          title: "FAQ и сигналы доверия",
          category: "Доверие",
          finding: "Отзывы видны, но нет структурированного FAQ и схемы FAQPage.",
        },
        {
          title: "Доступность форм и CTA для агентов",
          category: "Действия",
          finding: "Основные CTA используют понятный текст и стандартный HTML.",
        },
        {
          title: "Наличие XML Sitemap",
          category: "Обнаружение",
          finding: "Обнаружен валидный /sitemap.xml, указанный в robots.txt.",
        },
      ],
    },
    callout: {
      pitch:
        "Узнайте, как Shortlist AI превращает сложные маркетинговые страницы в структурированную документацию, которую LLM цитируют без ошибок.",
      cta: "Получить бесплатный тизер",
    },
    pricing: {
      eyebrow: "Простая разовая оплата",
      titlePrefix: "Прозрачные пакеты для любого",
      titleHighlight: "этапа запуска",
      oneTimePill: "Разовый платёж • Без подписки",
      oneTimeLabel: "разово",
      recommended: "Рекомендуем",
      tiers: [
        {
          name: "Бесплатный тизер",
          subtitle: "Быстрый диагностический срез для первичной оценки.",
          features: [
            "Публичный скан ключевых B2A-сигналов",
            "2 конкретных пробела с высоким влиянием",
            "Понятная заметка по приоритетам для команды",
            "Отправка на почту — без банковской карты",
          ],
          cta: "Запросить бесплатный аудит",
        },
        {
          name: "Пакет Quick Fix",
          subtitle: "Полный отчёт аудита и готовые черновики под агентов.",
          features: [
            "Полный B2A-отчёт по 10 пунктам и оценка",
            "Персональный проверенный черновик /llms.txt",
            "Черновики JSON-LD SoftwareApplication и FAQPage",
            "Приоритетный чек-лист правок (~24–48ч)",
          ],
          cta: "Выбрать Quick Fix",
        },
        {
          name: "Полное внедрение",
          subtitle: "Готовые файлы, доработка текстов и повторная проверка.",
          features: [
            "Всё из пакета Quick Fix включено",
            "Готовые к деплою файлы и гайд для PR",
            "Рекомендации по HTML-текстам цен и FAQ",
            "Проверка robots.txt/sitemap + 1 ре-аудит после релиза",
          ],
          cta: "Выбрать полный пакет",
        },
      ],
    },
    faq: {
      eyebrow: "Частые вопросы",
      titlePrefix: "Чёткие ответы перед",
      titleHighlight: "запросом аудита",
      items: [
        {
          question: "Что такое готовность к B2A (Business-to-Agent)?",
          answer:
            "Она показывает, насколько чисто ИИ-краулеры и агенты-покупатели (ChatGPT Search, Claude, Perplexity, Gemini) считывают ваш продукт, цены и доверие без хрупкого JS-парсинга.",
        },
        {
          question: "Нужен ли вам доступ к нашему коду или CMS?",
          answer:
            "Нет. Для Бесплатного тизера и Quick Fix мы проверяем публичный сайт и отправляем готовые файлы (/llms.txt, JSON-LD и чек-лист).",
        },
        {
          question: "Как быстро вы доставляете результат?",
          answer:
            "Бесплатный тизер приходит обычно за 24 часа, пакет Quick Fix — за 24–48 часов.",
        },
        {
          question: "senja.io — ваш платный клиент?",
          answer:
            "Нет — senja.io это независимый публичный пример аудита за декабрь 2026 года, показанный исключительно для демонстрации 10 проверок.",
        },
        {
          question: "Что если наш сайт уже набирает 8/10?",
          answer:
            "Большинство современных SaaS-сайтов хороши в SSR, но всё ещё упускают 2–3 важных сигнала: /llms.txt, Offers в SoftwareApplication или FAQPage JSON-LD.",
        },
      ],
    },
    footer: {
      tagline: "Аудит B2A-готовности сайтов для команд B2B SaaS.",
      productHeading: "Продукт",
      resourcesHeading: "Ресурсы",
      freeAudit: "Бесплатный аудит",
      copyright: "© 2026 Shortlist AI • shortlistai.com",
    },
    modal: {
      eyebrow: "Запрос B2A-аудита",
      title: "Запросите аудит вашего SaaS",
      urlLabel: "URL сайта",
      emailLabel: "Рабочий Email",
      packageLabel: "Выбор пакета",
      noteLabel: "Комментарий (необязательно)",
      notePlaceholder:
        "Стек (Next.js, Webflow, Astro), страницы тарифов или вопросы...",
      submitBtn: "Отправить запрос",
      submittingBtn: "Отправка...",
      doneBtn: "Готово",
      simulatedTitle: "Режим предпросмотра",
      requestedTitle: "Запрос принят",
      selectedLabel: "Выбрано:",
      invalidUrl: "Введите корректный URL (например, https://yourapp.com).",
      invalidEmail: "Введите корректный рабочий email.",
      packages: [
        "Бесплатный тизер по 2 пробелам ($0)",
        "Пакет Quick Fix ($50)",
        "Полное внедрение ($200)",
      ],
    },
  },
};
