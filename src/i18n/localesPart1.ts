import type { LanguageCode, TranslationDictionary } from "./types";

export const LOCALES_PART_1: Record<
  Extract<LanguageCode, "en" | "ar" | "es" | "fr" | "de" | "pt">,
  TranslationDictionary
> = {
  en: {
    nav: {
      howItWorks: "How It Works",
      sampleAudit: "Sample Audit",
      checklist: "Checklist",
      deliverables: "Deliverables",
      pricing: "Pricing",
      faq: "FAQ",
      cta: "Request Free Audit",
      languageLabel: "Language",
    },
    hero: {
      eyebrow: "B2A Website Readiness Auditor",
      titlePrefix: "Make Your SaaS",
      titleHighlight: "Visible to AI",
      subtitleBefore:
        "We audit B2B SaaS websites across 10 B2A checkpoints and ship deployment-ready fixes — verified",
      subtitleAfter: ", structured JSON-LD schema, and agent-readable HTML.",
      primaryCta: "Request Free Audit",
      secondaryCta: "View Sample Audit",
      dashHeader: "Public Sample Audit • senja.io",
      dashBadge: "Dec 2026 Scan",
      tabs: {
        overview: "Overview",
        checks: "10 Checks",
        schema: "Schema",
        llms: "llms.txt",
      },
      scanEngineLabel: "Scan Engine",
      scanEngineValue: "Non-JS HTTP + Schema Graph",
      readinessScore: "Readiness Score",
      scoreBadge: "Agent-Ready — Strong",
      gapLlmsDesc: "Missing at root domain",
      gapSchemaDesc: "Base schema only",
      gapFaqDesc: "Buyer FAQ missing",
    },
    ecosystem: {
      label: "Audited against modern AI crawler & structured-data standards",
    },
    bento: {
      eyebrow: "Core Audit Modules",
      titlePrefix: "Actionable Fixes That Help Agents",
      titleHighlight: "Find You",
      cta: "Explore Checklist",
      card1Title: "Verified /llms.txt",
      card1Desc:
        "Give answer engines one crisp Markdown index at your root domain so LLMs read your core product context fast without scraping navigation noise.",
      card2Title: "Before vs. After Public Scan",
      card2Desc:
        "Even well-built SaaS sites miss machine-readable files and structured entity graphs. We isolate exact gaps and ship verified patches you can deploy immediately.",
      card2Header: "Public Sample Audit: senja.io (Dec 2026)",
      card2Baseline: "Raw Baseline",
      card2Target: "Remediated Target",
      card3Title: "Deployment-Ready Deliverables",
      card3Desc:
        "Skip vague PDF advice. Every audit package includes tailored files, schema snippets, and clean HTML recommendations ready for your next pull request.",
      card3BadgeDesc: "Typed offers, currency, category & publisher links.",
      card3Validated: "Schema.org Validated",
      card3CopyLink: "Copy template →",
      card4Title: "Crawler & SSR Verification",
      card4Desc:
        "Confirm that AI bots are unblocked in robots.txt and your core value prop, plans, and pricing render in raw non-JS HTML.",
      card4SsrWords: "~1,824 SSR words",
      card4Pricing: "Explicit HTML pricing",
    },
    orbit: {
      titlePrefix: "Built for Leading",
      titleHighlight: "AI Agents",
      subtitle:
        "One clean, standards-first delivery package that helps search agents, answer engines, and LLM buyers parse your SaaS accurately.",
      primaryCta: "Preview Deliverables",
      secondaryCta: "Request Free Audit",
      metrics: [
        "Deterministic B2A checkpoints across crawlability, schema, and HTML clarity.",
        "Typical turnaround from domain submission to deployment-ready fixes.",
        "Public sample baseline on senja.io — still missing 3 high-impact fixes.",
      ],
    },
    checklist: {
      eyebrow: "Why B2A Matters",
      titlePrefix: "Discover the Benefits of an",
      titleHighlight: "Agent-Ready Site",
      benefits: [
        {
          title: "Clear AI Positioning",
          description:
            "Replace ambiguous hero fluff with structured product summaries that answer engines cite accurately.",
        },
        {
          title: "Zero-JS Readability",
          description:
            "Ensure critical copy, feature lists, and documentation render cleanly in raw HTML without hydration.",
        },
        {
          title: "Explicit HTML Pricing",
          description:
            "Publish tier names, currencies, and limits in plain HTML and JSON-LD so agents never guess your cost.",
        },
        {
          title: "Structured Entity Schema",
          description:
            "Ship validated SoftwareApplication and FAQPage JSON-LD connecting your brand and product graph.",
        },
        {
          title: "Higher Buyer Trust",
          description:
            "Surface verifiable security, onboarding, and buyer FAQ signals that AI assistants look for before recommending.",
        },
        {
          title: "Faster Deployment",
          description:
            "Receive ready-to-commit files and clear engineering notes instead of generic 40-page slide decks.",
        },
      ],
      tableBadge: "10-Point B2A Checklist",
      tableSample: "Public Sample: senja.io (Dec 2026)",
      tableSummaryPrefix: "Score:",
      tableSummaryDetails:
        "7 PASS, 2 WARN, 1 FAIL across deterministic crawlability, schema, and HTML checks.",
      showBtn: "Inspect All 10 Checkpoints",
      hideBtn: "Hide 10 Checkpoints",
      colCheckpoint: "Checkpoint",
      colCategory: "Category",
      colStatus: "Status",
      colSignal: "Observed Signal",
      codeTitle: "Sample Deliverable Templates",
      copy: "Copy",
      copied: "Copied",
      tabDescriptions: {
        llms: "Concise Markdown index at your root domain giving LLM agents canonical product, pricing, and documentation links in one fetch.",
        software:
          "Typed entity graph linking your SaaS product, category, pricing tiers, and vendor organization for answer engines.",
        faq: "Machine-readable buyer Q&A aligned 1:1 with visible HTML FAQ copy so agents cite accurate onboarding, security, and pricing answers.",
      },
      checkpoints: [
        {
          title: "AI Crawler Access in robots.txt",
          category: "Crawlability",
          finding: "OAI-SearchBot, ClaudeBot, and PerplexityBot are allowed cleanly.",
        },
        {
          title: "LLM-Friendly Summary (/llms.txt)",
          category: "Discovery",
          finding: "Returns 404 at root domain; agents fall back to noisy page scraping.",
        },
        {
          title: "Explicit HTML Pricing & Tiers",
          category: "Commercial",
          finding: "Plan names, currency, and billing cadence render in plain HTML.",
        },
        {
          title: "Structured Data (Schema / JSON-LD)",
          category: "Entities",
          finding: "Base Organization markup exists, but SoftwareApplication & Offers are missing.",
        },
        {
          title: "Non-JS / SSR Content Availability",
          category: "Rendering",
          finding: "~1,824 SSR words readable in initial HTML response without JS hydration.",
        },
        {
          title: "Value Proposition Clarity (Title / H1 / Meta)",
          category: "Positioning",
          finding: "H1 and meta description define product category and target buyer clearly.",
        },
        {
          title: "Semantic HTML & Heading Hierarchy",
          category: "Structure",
          finding: "Logical H1–H3 tree with clean landmark regions (<main>, <nav>, <footer>).",
        },
        {
          title: "FAQ & Buyer Trust Signals",
          category: "Trust",
          finding: "Customer proof is visible, but structured buyer FAQ & FAQPage schema are missing.",
        },
        {
          title: "Form & CTA Accessibility for Agents",
          category: "Actions",
          finding: "Primary CTAs use descriptive anchor text and standard HTML elements.",
        },
        {
          title: "XML Sitemap Availability",
          category: "Discovery",
          finding: "Valid /sitemap.xml discovered and referenced inside robots.txt.",
        },
      ],
    },
    callout: {
      pitch:
        "Discover how Shortlist AI turns complex marketing pages into structured, agent-readable documentation that LLMs cite accurately.",
      cta: "Get Your Free Teaser",
    },
    pricing: {
      eyebrow: "Simple One-Time Pricing",
      titlePrefix: "Transparent Plans for Every",
      titleHighlight: "Launch Stage",
      oneTimePill: "One-time payment • No subscription",
      oneTimeLabel: "one-time",
      recommended: "Recommended",
      tiers: [
        {
          name: "Free Teaser",
          subtitle: "Quick diagnostic snapshot for early validation.",
          features: [
            "Public scan snapshot across core B2A signals",
            "2 concrete high-impact gaps identified",
            "Plain-English priority note for your team",
            "Delivered via email — no credit card required",
          ],
          cta: "Request Free Audit",
        },
        {
          name: "Quick Fix Pack",
          subtitle: "Complete audit report and custom agent-ready drafts.",
          features: [
            "Complete 10-point B2A audit report & score",
            "Custom verified /llms.txt draft for your product",
            "SoftwareApplication & FAQPage JSON-LD drafts",
            "Prioritized fix checklist (~24–48h delivery)",
          ],
          cta: "Select Quick Fix",
        },
        {
          name: "Full Implementation",
          subtitle: "Ship-ready files, copy refinements, and verification.",
          features: [
            "Everything in Quick Fix Pack included",
            "Implementation-ready files & PR guidance",
            "Refined HTML pricing & FAQ copy recommendations",
            "robots.txt & sitemap check + 1 post-deploy re-audit",
          ],
          cta: "Select Full Pack",
        },
      ],
    },
    faq: {
      eyebrow: "Frequently Asked Questions",
      titlePrefix: "Clear Answers Before You",
      titleHighlight: "Request an Audit",
      items: [
        {
          question: "What is B2A (Business-to-Agent) readiness?",
          answer:
            "B2A readiness measures how cleanly AI search crawlers and LLM buyer agents (such as ChatGPT Search, Claude, Perplexity, and Gemini) can fetch, parse, and verify your SaaS product, pricing, and trust signals without brittle client-side JavaScript scraping.",
        },
        {
          question: "Do you need access to our codebase or CMS?",
          answer:
            "No. For the Free Teaser and Quick Fix Pack, we audit your live public site and send you ready-to-paste files (/llms.txt, JSON-LD blocks, and a prioritized checklist). Even for Full Implementation, you can apply our PR-ready files yourself or grant scoped repo access if preferred.",
        },
        {
          question: "How fast is delivery?",
          answer:
            "Free 2-Gap Teaser snapshots are typically sent within 24 hours. Quick Fix Packs ship within 24–48 hours, and Full Implementation packages include a post-deploy verification pass once your changes go live.",
        },
        {
          question: "Is senja.io a paying client?",
          answer:
            "No — senja.io is an independent public sample audit conducted in December 2026 solely to demonstrate our 10 deterministic B2A checkpoints on a real SaaS website.",
        },
        {
          question: "What if our site already scores 8/10?",
          answer:
            "Most modern SaaS sites already nail SSR rendering and clean H1s, yet still miss 2–3 high-leverage machine signals like /llms.txt, SoftwareApplication pricing Offers, or FAQPage JSON-LD. Fixing those final gaps takes minimal engineering effort and prevents agents from guessing or omitting your pricing.",
        },
      ],
    },
    footer: {
      tagline: "B2A Website Readiness Auditing for B2B SaaS teams.",
      productHeading: "Product",
      resourcesHeading: "Resources",
      freeAudit: "Free Audit",
      copyright: "© 2026 Shortlist AI • shortlistai.com",
    },
    modal: {
      eyebrow: "B2A Readiness Request",
      title: "Request Your SaaS Audit",
      urlLabel: "Website URL",
      emailLabel: "Work Email",
      packageLabel: "Package Option",
      noteLabel: "Optional Note",
      notePlaceholder:
        "Stack (Next.js, Webflow, Astro), key pricing pages, or specific questions...",
      submitBtn: "Submit Audit Request",
      submittingBtn: "Submitting...",
      doneBtn: "Done",
      simulatedTitle: "Submission Simulated",
      requestedTitle: "Audit Requested",
      selectedLabel: "Selected:",
      invalidUrl:
        "Please enter a valid SaaS website URL (e.g., https://yourapp.com).",
      invalidEmail: "Please enter a valid work email address.",
      packages: [
        "Free 2-Gap Teaser Audit ($0)",
        "Quick Fix Pack ($50)",
        "Full Implementation ($200)",
      ],
    },
  },

  ar: {
    nav: {
      howItWorks: "كيف يعمل",
      sampleAudit: "عينة تدقيق",
      checklist: "قائمة الفحص",
      deliverables: "المخرجات",
      pricing: "الأسعار",
      faq: "الأسئلة الشائعة",
      cta: "اطلب تدقيقاً مجانياً",
      languageLabel: "اللغة",
    },
    hero: {
      eyebrow: "مدقق جاهزية المواقع لوكلاء الذكاء الاصطناعي (B2A)",
      titlePrefix: "اجعل منتجك السحابي",
      titleHighlight: "مرئياً للذكاء الاصطناعي",
      subtitleBefore:
        "نفحص مواقع B2B SaaS عبر 10 نقاط B2A محددة ونوفر إصلاحات جاهزة للنشر — ملف",
      subtitleAfter:
        " موثق، وبيانات JSON-LD منظمة، وHTML مقروء لوكلاء الذكاء الاصطناعي.",
      primaryCta: "اطلب تدقيقاً مجانياً",
      secondaryCta: "عرض عينة التدقيق",
      dashHeader: "عينة تدقيق عامة • senja.io",
      dashBadge: "فحص ديسمبر 2026",
      tabs: {
        overview: "نظرة عامة",
        checks: "10 فحوصات",
        schema: "Schema",
        llms: "llms.txt",
      },
      scanEngineLabel: "محرك الفحص",
      scanEngineValue: "HTML بدون JS + رسم Schema",
      readinessScore: "درجة الجاهزية",
      scoreBadge: "جاهز للوكلاء — قوي",
      gapLlmsDesc: "مفقود في النطاق الرئيسي",
      gapSchemaDesc: "بيانات أساسية فقط",
      gapFaqDesc: "قسم الأسئلة للمشترين مفقود",
    },
    ecosystem: {
      label: "مدقق وفق معايير زواحف الذكاء الاصطناعي والبيانات المهيكلة الحديثة",
    },
    bento: {
      eyebrow: "وحدات التدقيق الأساسية",
      titlePrefix: "إصلاحات عملية تساعد الوكلاء على",
      titleHighlight: "العثور عليك",
      cta: "استعرض قائمة الفحص",
      card1Title: "ملف /llms.txt موثق",
      card1Desc:
        "امنح محركات الإجابة فهرس Markdown واضحاً في النطاق الرئيسي لتقرأ نماذج LLM سياق منتجك بسرعة دون تشويش القوائم.",
      card2Title: "مقارنة قبل وبعد الفحص العام",
      card2Desc:
        "حتى مواقع SaaS المتقنة تفتقد ملفات الآلة والرسوم المهيكلة. نحدد الفجوات بدقة ونسلمك تصحيحات جاهزة للنشر الفوري.",
      card2Header: "عينة تدقيق عامة: senja.io (ديسمبر 2026)",
      card2Baseline: "الوضع الحالي",
      card2Target: "الوضع بعد الإصلاح",
      card3Title: "مخرجات جاهزة للنشر",
      card3Desc:
        "تجنب نصائح PDF العامة. كل باقة تتضمن ملفات مخصصة ومقتطفات Schema وتوصيات HTML جاهزة لطلب الدمج القادم.",
      card3BadgeDesc: "عروض مهيكلة، عملات، فئة التطبيق وروابط الناشر.",
      card3Validated: "متحقق عبر Schema.org",
      card3CopyLink: "نسخ القالب ←",
      card4Title: "التحقق من الزواحف و SSR",
      card4Desc:
        "تأكد من السماح لبوتات الذكاء الاصطناعي في robots.txt ومن ظهور عرض القيمة والباقات والأسعار في HTML الخام بدون JavaScript.",
      card4SsrWords: "~1,824 كلمة SSR",
      card4Pricing: "أسعار HTML صريحة",
    },
    orbit: {
      titlePrefix: "مصمم لأبرز",
      titleHighlight: "وكلاء الذكاء الاصطناعي",
      subtitle:
        "حزمة تسليم واحدة متوافقة مع المعايير تساعد وكلاء البحث ومحركات الإجابة والمشترين عبر النماذج على فهم منتجك بدقة.",
      primaryCta: "معاينة المخرجات",
      secondaryCta: "اطلب تدقيقاً مجانياً",
      metrics: [
        "نقاط B2A حتمية تغطي قابلية الزحف، وSchema، ووضوح HTML.",
        "متوسط مدة التسليم من إرسال النطاق حتى استلام الإصلاحات الجاهزة.",
        "نتيجة العينة العامة على senja.io — لا يزال يفتقد 3 إصلاحات مؤثرة.",
      ],
    },
    checklist: {
      eyebrow: "لماذا تهم جاهزية B2A",
      titlePrefix: "اكتشف مزايا الموقع",
      titleHighlight: "الجاهز للوكلاء",
      benefits: [
        {
          title: "تموضع واضح للذكاء الاصطناعي",
          description:
            "استبدل العبارات التسويقية الغامضة بملخصات منتج مهيكلة تقتبسها محركات الإجابة بدقة.",
        },
        {
          title: "قراءة بدون JavaScript",
          description:
            "اضمن ظهور النصوص الأساسية وقوائم المزايا والوثائق في HTML الخام دون الاعتماد على التنفيذ بالمتصفح.",
        },
        {
          title: "تسعير HTML صريح",
          description:
            "انشر أسماء الباقات والعملات والحدود في HTML و JSON-LD حتى لا تخمن الوكلاء أسعارك.",
        },
        {
          title: "بيانات كيانات مهيكلة",
          description:
            "أضف بيانات SoftwareApplication و FAQPage JSON-LD معتمدة تربط علامتك التجارية بمنتجك.",
        },
        {
          title: "ثقة أعلى للمشترين",
          description:
            "أظهر إشارات الأمان والتفعيل والأسئلة الشائعة التي تبحث عنها المساعدات الذكية قبل التوصية.",
        },
        {
          title: "نشر أسرع",
          description:
            "استلم ملفات جاهزة للاعتماد وملاحظات هندسية دقيقة بدلاً من عروض تقليدية من 40 صفحة.",
        },
      ],
      tableBadge: "قائمة فحص B2A من 10 نقاط",
      tableSample: "عينة عامة: senja.io (ديسمبر 2026)",
      tableSummaryPrefix: "النتيجة:",
      tableSummaryDetails:
        "7 ناجح، 2 تحذير، 1 فشل عبر فحوصات الزحف والبيانات المهيكلة وHTML.",
      showBtn: "عرض جميع النقاط الـ 10",
      hideBtn: "إخفاء النقاط الـ 10",
      colCheckpoint: "نقطة الفحص",
      colCategory: "الفئة",
      colStatus: "الحالة",
      colSignal: "الإشارة المرصودة",
      codeTitle: "نماذج المخرجات الجاهزة",
      copy: "نسخ",
      copied: "تم النسخ",
      tabDescriptions: {
        llms: "فهرس Markdown موجز في النطاق الرئيسي يمنح وكلاء النماذج روابط المنتج والتسعير والتوثيق في طلب واحد.",
        software:
          "رسم بيانات مهيكلة يربط منتج SaaS بالفئة والباقات السعرية والجهة المالكة لمحركات الإجابة.",
        faq: "أسئلة وأجوبة مهيكلة للمشترين متطابقة تماماً مع محتوى HTML الظاهر لضمان دقة الإجابات.",
      },
      checkpoints: [
        {
          title: "وصول زواحف الذكاء الاصطناعي في robots.txt",
          category: "الزحف",
          finding: "يُسمح لبوتات OAI-SearchBot و ClaudeBot و PerplexityBot بشكل سليم.",
        },
        {
          title: "ملخص ملائم للنماذج (/llms.txt)",
          category: "الاكتشاف",
          finding: "يعيد 404 في النطاق الرئيسي؛ فتضطر الوكلاء لاستخلاص الصفحات بشكل عشوائي.",
        },
        {
          title: "أسعار وباقات HTML صريحة",
          category: "التجاري",
          finding: "أسماء الباقات والعملة ودورة الفوترة تظهر بوضوح في HTML.",
        },
        {
          title: "البيانات المهيكلة (Schema / JSON-LD)",
          category: "الكيانات",
          finding: "توجد بيانات Organization أساسية، لكن SoftwareApplication و Offers مفقودة.",
        },
        {
          title: "توفر المحتوى بدون JS / SSR",
          category: "التصيير",
          finding: "نحو ~1,824 كلمة SSR مقروءة في استجابة HTML الأولية دون تشغيل JS.",
        },
        {
          title: "وضوح عرض القيمة (Title / H1 / Meta)",
          category: "التموضع",
          finding: "العنوان الرئيسي والوصف يحددان فئة المنتج والفئة المستهدفة بوضوح.",
        },
        {
          title: "HTML دلالي وتسلسل العناوين",
          category: "البنية",
          finding: "تسلسل منطقي لعناوين H1–H3 مع وسوم هيكلية واضحة (<main>, <nav>, <footer>).",
        },
        {
          title: "الأسئلة الشائعة وإشارات ثقة المشتري",
          category: "الثقة",
          finding: "شهادات العملاء ظاهرة، لكن الأسئلة المنظمة وبيانات FAQPage مفقودة.",
        },
        {
          title: "قابلية وصول النماذج والأزرار للوكلاء",
          category: "التفاعل",
          finding: "أزرار الإجراء الأساسية تستخدم نصوصاً وصفية وعناصر HTML قياسية.",
        },
        {
          title: "توفر خريطة الموقع XML Sitemap",
          category: "الاكتشاف",
          finding: "تم العثور على /sitemap.xml صالح ومُشار إليه داخل robots.txt.",
        },
      ],
    },
    callout: {
      pitch:
        "اكتشف كيف يحول Shortlist AI صفحات التسويق المعقدة إلى توثيق منظم قابل للقراءة من الوكلاء تقتبسه نماذج LLM بدقة.",
      cta: "احصل على فحصك الأولي المجاني",
    },
    pricing: {
      eyebrow: "تسعير بسيط لمرة واحدة",
      titlePrefix: "باقات شفافة لكل",
      titleHighlight: "مرحلة إطلاق",
      oneTimePill: "دفعة لمرة واحدة • بدون اشتراك",
      oneTimeLabel: "مرة واحدة",
      recommended: "موصى به",
      tiers: [
        {
          name: "الفحص الأولي المجاني",
          subtitle: "لقطة تشخيصية سريعة للتحقق المبدئي.",
          features: [
            "فحص عام لأبرز إشارات جاهزية B2A",
            "تحديد فجوتين عاليتي التأثير بدقة",
            "ملاحظة أولويات بلغة واضحة لفريقك",
            "التسليم عبر البريد — بدون بطاقة ائتمان",
          ],
          cta: "اطلب تدقيقاً مجانياً",
        },
        {
          name: "باقة الإصلاح السريع",
          subtitle: "تقرير تدقيق كامل ومسودات مخصصة جاهزة للوكلاء.",
          features: [
            "تقرير تدقيق ودرجة B2A كاملة من 10 نقاط",
            "مسودة /llms.txt مخصصة وموثقة لمنتجك",
            "مسودات SoftwareApplication و FAQPage JSON-LD",
            "قائمة إصلاحات مرتبة بالأولوية (خلال 24–48 ساعة)",
          ],
          cta: "اختر الإصلاح السريع",
        },
        {
          name: "التنفيذ الكامل",
          subtitle: "ملفات جاهزة للنشر، تحسين النصوص، والتحقق النهائي.",
          features: [
            "كل ما تتضمنه باقة الإصلاح السريع",
            "ملفات جاهزة للتطبيق وإرشادات Pull Request",
            "توصيات صياغة لأسعار HTML والأسئلة الشائعة",
            "فحص robots.txt و sitemap + إعادة تدقيق بعد النشر",
          ],
          cta: "اختر الباقة الكاملة",
        },
      ],
    },
    faq: {
      eyebrow: "الأسئلة الشائعة",
      titlePrefix: "إجابات واضحة قبل أن",
      titleHighlight: "تطلب التدقيق",
      items: [
        {
          question: "ما هي جاهزية B2A (من الأعمال إلى الوكلاء)؟",
          answer:
            "تقيس جاهزية B2A مدى سلاسة وصول زواحف البحث الذكية ووكلاء الشراء (مثل ChatGPT Search و Claude و Perplexity و Gemini) إلى معلومات منتجك وأسعاره وإشارات الثقة وتحليلها دون الاعتماد على استخلاص JavaScript الهش.",
        },
        {
          question: "هل تحتاجون صلاحية وصول إلى الكود أو نظام إدارة المحتوى؟",
          answer:
            "لا. في الفحص المجاني وباقة الإصلاح السريع نفحص موقعك العام المنشور ونرسل لك ملفات جاهزة للنسخ (/llms.txt، وكتل JSON-LD، وقائمة مهام مرتبة). وحتى في باقة التنفيذ الكامل يمكنك تطبيق الملفات بنفسك أو منح وصول محدود للمستودع عند الرغبة.",
        },
        {
          question: "ما سرعة التسليم؟",
          answer:
            "يتم إرسال لقطة الفجوتين المجانية عادة خلال 24 ساعة، وباقة الإصلاح السريع خلال 24–48 ساعة، بينما تتضمن باقة التنفيذ الكامل جولة تحقق إضافية بعد نشر التعديلات.",
        },
        {
          question: "هل senja.io عميل مدفوع لديكم؟",
          answer:
            "لا — senja.io هو عينة تدقيق عامة مستقلة أُجريت في ديسمبر 2026 فقط لتوضيح نقاط B2A العشر الحتمية على موقع SaaS حقيقي.",
        },
        {
          question: "ماذا لو كان موقعنا يحقق بالفعل 8/10؟",
          answer:
            "معظم مواقع SaaS الحديثة تتقن SSR والعناوين الواضحة، لكنها تفتقد 2–3 إشارات عالية التأثير مثل /llms.txt أو عروض الأسعار في SoftwareApplication أو FAQPage JSON-LD. معالجة هذه الفجوات سهلة وتمنع الوكلاء من التخمين أو تجاهل تسعيرك.",
        },
      ],
    },
    footer: {
      tagline: "تدقيق جاهزية مواقع B2A لفرق SaaS الموجهة للشركات.",
      productHeading: "المنتج",
      resourcesHeading: "الموارد",
      freeAudit: "تدقيق مجاني",
      copyright: "© 2026 Shortlist AI • shortlistai.com",
    },
    modal: {
      eyebrow: "طلب جاهزية B2A",
      title: "اطلب تدقيق موقع SaaS الخاص بك",
      urlLabel: "رابط الموقع",
      emailLabel: "البريد الإلكتروني للعمل",
      packageLabel: "الباقة المطلوبة",
      noteLabel: "ملاحظة اختيارية",
      notePlaceholder:
        "التقنية المستخدمة (Next.js, Webflow, Astro)، صفحات الأسعار، أو أي استفسار...",
      submitBtn: "إرسال طلب التدقيق",
      submittingBtn: "جاري الإرسال...",
      doneBtn: "تم",
      simulatedTitle: "معاينة الإرسال",
      requestedTitle: "تم استلام الطلب",
      selectedLabel: "الباقة المختارة:",
      invalidUrl: "يرجى إدخال رابط موقع صالح (مثال: https://yourapp.com).",
      invalidEmail: "يرجى إدخال بريد إلكتروني صالح للعمل.",
      packages: [
        "الفحص الأولي المجاني ($0)",
        "باقة الإصلاح السريع ($50)",
        "التنفيذ الكامل ($200)",
      ],
    },
  },

  es: {
    nav: {
      howItWorks: "Cómo Funciona",
      sampleAudit: "Auditoría de Muestra",
      checklist: "Lista B2A",
      deliverables: "Entregables",
      pricing: "Precios",
      faq: "FAQ",
      cta: "Solicitar Auditoría Gratis",
      languageLabel: "Idioma",
    },
    hero: {
      eyebrow: "Auditor de Preparación Web B2A",
      titlePrefix: "Haz Tu SaaS",
      titleHighlight: "Visible para la IA",
      subtitleBefore:
        "Auditamos sitios B2B SaaS en 10 puntos B2A y entregamos correcciones listas para producción —",
      subtitleAfter: " verificado, esquema JSON-LD y HTML legible por agentes.",
      primaryCta: "Solicitar Auditoría Gratis",
      secondaryCta: "Ver Muestra",
      dashHeader: "Auditoría Pública • senja.io",
      dashBadge: "Escaneo Dic 2026",
      tabs: {
        overview: "Resumen",
        checks: "10 Puntos",
        schema: "Schema",
        llms: "llms.txt",
      },
      scanEngineLabel: "Motor",
      scanEngineValue: "HTML sin JS + Grafo Schema",
      readinessScore: "Puntuación",
      scoreBadge: "Listo para Agentes — Fuerte",
      gapLlmsDesc: "Falta en el dominio raíz",
      gapSchemaDesc: "Solo esquema base",
      gapFaqDesc: "Falta FAQ para compradores",
    },
    ecosystem: {
      label: "Auditado según estándares modernos de rastreadores IA y datos estructurados",
    },
    bento: {
      eyebrow: "Módulos Clave",
      titlePrefix: "Correcciones Prácticas Para Que los Agentes",
      titleHighlight: "Te Encuentren",
      cta: "Explorar Lista",
      card1Title: "/llms.txt Verificado",
      card1Desc:
        "Ofrece un índice Markdown claro en tu dominio raíz para que los LLM lean tu producto al instante sin ruido de navegación.",
      card2Title: "Antes y Después del Escaneo Público",
      card2Desc:
        "Incluso sitios SaaS sólidos omiten archivos legibles por máquinas y grafos estructurados. Aislamos brechas y entregamos parches listos.",
      card2Header: "Auditoría Pública: senja.io (Dic 2026)",
      card2Baseline: "Línea Base",
      card2Target: "Objetivo Corregido",
      card3Title: "Entregables Listos para Producción",
      card3Desc:
        "Evita consejos genéricos en PDF. Cada paquete incluye archivos a medida, fragmentos Schema y mejoras HTML listas para tu PR.",
      card3BadgeDesc: "Ofertas tipadas, moneda, categoría y publicador.",
      card3Validated: "Validado en Schema.org",
      card3CopyLink: "Copiar plantilla →",
      card4Title: "Verificación de Rastreo y SSR",
      card4Desc:
        "Confirma que robots.txt permite bots de IA y que tu propuesta de valor y precios se renderizan en HTML sin JS.",
      card4SsrWords: "~1,824 palabras SSR",
      card4Pricing: "Precios HTML explícitos",
    },
    orbit: {
      titlePrefix: "Diseñado para los Principales",
      titleHighlight: "Agentes de IA",
      subtitle:
        "Un paquete limpio basado en estándares que ayuda a buscadores IA y compradores LLM a interpretar tu SaaS con precisión.",
      primaryCta: "Ver Entregables",
      secondaryCta: "Solicitar Auditoría Gratis",
      metrics: [
        "Puntos de control B2A deterministas en rastreo, esquema y claridad HTML.",
        "Plazo habitual desde el envío del dominio hasta las correcciones listas.",
        "Línea base pública en senja.io — aún faltan 3 mejoras de alto impacto.",
      ],
    },
    checklist: {
      eyebrow: "Por Qué Importa B2A",
      titlePrefix: "Descubre los Beneficios de un",
      titleHighlight: "Sitio Listo para Agentes",
      benefits: [
        {
          title: "Posicionamiento Claro para IA",
          description:
            "Reemplaza textos ambiguos por resúmenes estructurados que los motores de respuesta citan con exactitud.",
        },
        {
          title: "Lectura sin JavaScript",
          description:
            "Asegura que los textos clave, funciones y documentación se lean en HTML puro sin hidratación.",
        },
        {
          title: "Precios Explícitos en HTML",
          description:
            "Publica planes, monedas y límites en HTML y JSON-LD para que los agentes nunca adivinen tus tarifas.",
        },
        {
          title: "Esquema de Entidades",
          description:
            "Implementa JSON-LD SoftwareApplication y FAQPage validado para conectar tu marca y producto.",
        },
        {
          title: "Mayor Confianza del Comprador",
          description:
            "Destaca señales verificables de seguridad, onboarding y FAQ que los asistentes valoran antes de recomendar.",
        },
        {
          title: "Despliegue Rápido",
          description:
            "Recibe archivos listos para hacer commit y notas técnicas claras en lugar de presentaciones de 40 páginas.",
        },
      ],
      tableBadge: "Lista B2A de 10 Puntos",
      tableSample: "Muestra Pública: senja.io (Dic 2026)",
      tableSummaryPrefix: "Puntuación:",
      tableSummaryDetails:
        "7 PASS, 2 WARN, 1 FAIL en controles deterministas de rastreo, esquema y HTML.",
      showBtn: "Inspeccionar los 10 Puntos",
      hideBtn: "Ocultar los 10 Puntos",
      colCheckpoint: "Punto de Control",
      colCategory: "Categoría",
      colStatus: "Estado",
      colSignal: "Señal Observada",
      codeTitle: "Plantillas de Entregables",
      copy: "Copiar",
      copied: "Copiado",
      tabDescriptions: {
        llms: "Índice Markdown conciso en tu dominio raíz con enlaces canónicos de producto, precios y documentación.",
        software:
          "Grafo de entidades que vincula tu SaaS, categoría, precios y organización para motores de respuesta.",
        faq: "Preguntas frecuentes legibles por máquinas alineadas 1:1 con tu HTML visible.",
      },
      checkpoints: [
        {
          title: "Acceso de rastreadores IA en robots.txt",
          category: "Rastreo",
          finding: "OAI-SearchBot, ClaudeBot y PerplexityBot están permitidos.",
        },
        {
          title: "Resumen para LLM (/llms.txt)",
          category: "Descubrimiento",
          finding: "Devuelve 404 en el dominio raíz; los agentes dependen de scraping ruidoso.",
        },
        {
          title: "Precios y planes explícitos en HTML",
          category: "Comercial",
          finding: "Nombres de planes, moneda y ciclo de facturación visibles en HTML.",
        },
        {
          title: "Datos estructurados (Schema / JSON-LD)",
          category: "Entidades",
          finding: "Existe Organization base, pero faltan SoftwareApplication y Offers.",
        },
        {
          title: "Disponibilidad de contenido SSR / sin JS",
          category: "Renderizado",
          finding: "~1,824 palabras SSR legibles en la respuesta HTML inicial.",
        },
        {
          title: "Claridad de propuesta de valor (Title / H1 / Meta)",
          category: "Posicionamiento",
          finding: "H1 y meta descripción definen con claridad la categoría y comprador.",
        },
        {
          title: "HTML semántico y jerarquía de encabezados",
          category: "Estructura",
          finding: "Árbol lógico H1–H3 con regiones semánticas (<main>, <nav>, <footer>).",
        },
        {
          title: "FAQ y señales de confianza",
          category: "Confianza",
          finding: "Prueba social visible, pero faltan FAQ estructurado y esquema FAQPage.",
        },
        {
          title: "Accesibilidad de formularios y CTA para agentes",
          category: "Acciones",
          finding: "Los CTA principales usan texto descriptivo y HTML estándar.",
        },
        {
          title: "Disponibilidad de Sitemap XML",
          category: "Descubrimiento",
          finding: "/sitemap.xml válido detectado y referenciado en robots.txt.",
        },
      ],
    },
    callout: {
      pitch:
        "Descubre cómo Shortlist AI convierte páginas de marketing complejas en documentación estructurada que los LLM citan con precisión.",
      cta: "Obtén Tu Avance Gratis",
    },
    pricing: {
      eyebrow: "Precios Únicos Simples",
      titlePrefix: "Planes Transparentes para Cada",
      titleHighlight: "Etapa",
      oneTimePill: "Pago único • Sin suscripción",
      oneTimeLabel: "pago único",
      recommended: "Recomendado",
      tiers: [
        {
          name: "Avance Gratis",
          subtitle: "Diagnóstico rápido para validación inicial.",
          features: [
            "Escaneo público de señales B2A principales",
            "2 brechas concretas de alto impacto identificadas",
            "Nota de prioridades clara para tu equipo",
            "Envío por email — sin tarjeta de crédito",
          ],
          cta: "Solicitar Auditoría Gratis",
        },
        {
          name: "Pack Quick Fix",
          subtitle: "Informe completo y borradores listos para agentes.",
          features: [
            "Informe y puntuación B2A completa de 10 puntos",
            "Borrador /llms.txt verificado para tu producto",
            "Borradores JSON-LD SoftwareApplication y FAQPage",
            "Lista priorizada de correcciones (entrega ~24–48h)",
          ],
          cta: "Elegir Quick Fix",
        },
        {
          name: "Implementación Completa",
          subtitle: "Archivos listos, textos optimizados y verificación.",
          features: [
            "Todo lo incluido en Quick Fix Pack",
            "Archivos listos y guía para Pull Request",
            "Recomendaciones de copy HTML en precios y FAQ",
            "Revisión robots.txt/sitemap + 1 re-auditoría post-despliegue",
          ],
          cta: "Elegir Pack Completo",
        },
      ],
    },
    faq: {
      eyebrow: "Preguntas Frecuentes",
      titlePrefix: "Respuestas Claras Antes de",
      titleHighlight: "Solicitar Auditoría",
      items: [
        {
          question: "¿Qué es la preparación B2A (Business-to-Agent)?",
          answer:
            "Mide qué tan bien los rastreadores de IA y agentes compradores (ChatGPT Search, Claude, Perplexity, Gemini) pueden leer y verificar tu producto SaaS, precios y señales de confianza sin depender de scraping en JavaScript.",
        },
        {
          question: "¿Necesitan acceso a nuestro código o CMS?",
          answer:
            "No. Para el Avance Gratis y Quick Fix Pack auditamos tu sitio público y te enviamos los archivos listos (/llms.txt, JSON-LD y lista priorizada).",
        },
        {
          question: "¿Qué tan rápida es la entrega?",
          answer:
            "El avance gratuito llega en ~24 horas, el Quick Fix Pack en 24–48 horas y la Implementación Completa incluye verificación posterior al despliegue.",
        },
        {
          question: "¿Es senja.io un cliente de pago?",
          answer:
            "No — senja.io es una auditoría pública de muestra realizada en diciembre de 2026 únicamente para demostrar nuestros 10 puntos B2A.",
        },
        {
          question: "¿Y si nuestro sitio ya puntúa 8/10?",
          answer:
            "Muchos SaaS modernos ya tienen buen SSR, pero omiten 2 o 3 señales clave como /llms.txt, Offers en SoftwareApplication o FAQPage JSON-LD.",
        },
      ],
    },
    footer: {
      tagline: "Auditoría de preparación web B2A para equipos B2B SaaS.",
      productHeading: "Producto",
      resourcesHeading: "Recursos",
      freeAudit: "Auditoría Gratis",
      copyright: "© 2026 Shortlist AI • shortlistai.com",
    },
    modal: {
      eyebrow: "Solicitud B2A",
      title: "Solicita Tu Auditoría SaaS",
      urlLabel: "URL del Sitio Web",
      emailLabel: "Email Corporativo",
      packageLabel: "Opción de Paquete",
      noteLabel: "Nota Opcional",
      notePlaceholder:
        "Stack (Next.js, Webflow, Astro), páginas de precios o dudas...",
      submitBtn: "Enviar Solicitud",
      submittingBtn: "Enviando...",
      doneBtn: "Listo",
      simulatedTitle: "Envío Simulado",
      requestedTitle: "Auditoría Solicitada",
      selectedLabel: "Seleccionado:",
      invalidUrl: "Ingresa una URL válida (ej. https://tuapp.com).",
      invalidEmail: "Ingresa un email corporativo válido.",
      packages: [
        "Auditoría Gratis 2 Brechas ($0)",
        "Pack Quick Fix ($50)",
        "Implementación Completa ($200)",
      ],
    },
  },

  fr: {
    nav: {
      howItWorks: "Fonctionnement",
      sampleAudit: "Exemple d'Audit",
      checklist: "Checklist",
      deliverables: "Livrables",
      pricing: "Tarifs",
      faq: "FAQ",
      cta: "Audit Gratuit",
      languageLabel: "Langue",
    },
    hero: {
      eyebrow: "Auditeur de Préparation Web B2A",
      titlePrefix: "Rendez Votre SaaS",
      titleHighlight: "Visible par l'IA",
      subtitleBefore:
        "Nous auditons les sites B2B SaaS sur 10 points B2A et livrons des correctifs prêts au déploiement —",
      subtitleAfter: " vérifié, schéma JSON-LD et HTML lisible par les agents.",
      primaryCta: "Demander un Audit Gratuit",
      secondaryCta: "Voir l'Exemple",
      dashHeader: "Audit Public • senja.io",
      dashBadge: "Scan Déc 2026",
      tabs: {
        overview: "Aperçu",
        checks: "10 Points",
        schema: "Schema",
        llms: "llms.txt",
      },
      scanEngineLabel: "Moteur",
      scanEngineValue: "HTML sans JS + Graphe Schema",
      readinessScore: "Score de Préparation",
      scoreBadge: "Prêt pour Agents — Solide",
      gapLlmsDesc: "Absent à la racine",
      gapSchemaDesc: "Schéma de base uniquement",
      gapFaqDesc: "FAQ acheteur manquante",
    },
    ecosystem: {
      label: "Audité selon les standards modernes des crawlers IA et données structurées",
    },
    bento: {
      eyebrow: "Modules d'Audit",
      titlePrefix: "Des Correctifs Concrets Pour Que les Agents",
      titleHighlight: "Vous Trouvent",
      cta: "Voir la Checklist",
      card1Title: "/llms.txt Vérifié",
      card1Desc:
        "Offrez un index Markdown clair à la racine pour que les LLM lisent votre produit rapidement sans bruit de navigation.",
      card2Title: "Avant / Après du Scan Public",
      card2Desc:
        "Même les bons sites SaaS manquent de fichiers lisibles par machine. Nous isolons les écarts et livrons des patchs prêts.",
      card2Header: "Audit Public : senja.io (Déc 2026)",
      card2Baseline: "État Initial",
      card2Target: "Cible Corrigée",
      card3Title: "Livrables Prêts à Déployer",
      card3Desc:
        "Fini les PDF vagues. Chaque pack inclut des fichiers sur mesure, extraits Schema et recommandations HTML pour votre PR.",
      card3BadgeDesc: "Offres typées, devise, catégorie et éditeur.",
      card3Validated: "Validé Schema.org",
      card3CopyLink: "Copier le modèle →",
      card4Title: "Vérification Crawler & SSR",
      card4Desc:
        "Confirmez que les bots IA sont autorisés dans robots.txt et que vos tarifs s'affichent en HTML sans JavaScript.",
      card4SsrWords: "~1 824 mots SSR",
      card4Pricing: "Tarifs HTML explicites",
    },
    orbit: {
      titlePrefix: "Conçu pour les Principaux",
      titleHighlight: "Agents IA",
      subtitle:
        "Un livrable conforme aux standards qui aide les moteurs de réponse et acheteurs LLM à comprendre votre SaaS avec exactitude.",
      primaryCta: "Voir les Livrables",
      secondaryCta: "Demander un Audit Gratuit",
      metrics: [
        "Points de contrôle B2A déterministes sur l'indexation, le schéma et le HTML.",
        "Délai moyen entre l'envoi du domaine et la livraison des correctifs.",
        "Score public sur senja.io — 3 améliorations majeures restent manquantes.",
      ],
    },
    checklist: {
      eyebrow: "Pourquoi le B2A Compte",
      titlePrefix: "Les Avantages d'un Site",
      titleHighlight: "Prêt pour les Agents",
      benefits: [
        {
          title: "Positionnement IA Clair",
          description:
            "Remplacez le flou marketing par des résumés structurés que les moteurs citent fidèlement.",
        },
        {
          title: "Lisibilité Zéro-JS",
          description:
            "Assurez l'affichage des textes clés, offres et docs en HTML brut sans hydratation.",
        },
        {
          title: "Tarifs HTML Explicites",
          description:
            "Publiez plans, devises et limites en HTML et JSON-LD pour éviter toute supposition.",
        },
        {
          title: "Schéma d'Entité Structuré",
          description:
            "Déployez un JSON-LD SoftwareApplication et FAQPage validé reliant votre marque.",
        },
        {
          title: "Confiance Acheteur Accrue",
          description:
            "Exposez sécurité, onboarding et FAQ vérifiables avant toute recommandation IA.",
        },
        {
          title: "Déploiement Rapide",
          description:
            "Recevez des fichiers prêts à commiter plutôt qu'un rapport générique de 40 pages.",
        },
      ],
      tableBadge: "Checklist B2A en 10 Points",
      tableSample: "Exemple Public : senja.io (Déc 2026)",
      tableSummaryPrefix: "Score :",
      tableSummaryDetails:
        "7 PASS, 2 WARN, 1 FAIL sur les contrôles crawl, schéma et HTML.",
      showBtn: "Inspecter les 10 Points",
      hideBtn: "Masquer les 10 Points",
      colCheckpoint: "Point de Contrôle",
      colCategory: "Catégorie",
      colStatus: "Statut",
      colSignal: "Signal Observé",
      codeTitle: "Modèles de Livrables",
      copy: "Copier",
      copied: "Copié",
      tabDescriptions: {
        llms: "Index Markdown concis à la racine donnant aux agents LLM les liens canoniques produit, tarifs et docs.",
        software:
          "Graphe d'entités reliant votre SaaS, sa catégorie, ses offres et votre organisation.",
        faq: "Questions-réponses alignées 1:1 avec le HTML visible pour des citations fiables.",
      },
      checkpoints: [
        {
          title: "Accès crawlers IA dans robots.txt",
          category: "Exploration",
          finding: "OAI-SearchBot, ClaudeBot et PerplexityBot sont autorisés.",
        },
        {
          title: "Résumé compatible LLM (/llms.txt)",
          category: "Découverte",
          finding: "Renvoie 404 à la racine ; les agents doivent scraper les pages.",
        },
        {
          title: "Tarifs et offres explicites en HTML",
          category: "Commercial",
          finding: "Noms des plans, devise et périodicité lisibles en HTML brut.",
        },
        {
          title: "Données structurées (Schema / JSON-LD)",
          category: "Entités",
          finding: "Organization présent, mais SoftwareApplication & Offers absents.",
        },
        {
          title: "Disponibilité SSR / sans JS",
          category: "Rendu",
          finding: "~1 824 mots SSR lisibles dès la réponse HTML initiale.",
        },
        {
          title: "Clarté de la proposition de valeur",
          category: "Positionnement",
          finding: "H1 et meta description définissent clairement la catégorie.",
        },
        {
          title: "HTML sémantique et hiérarchie des titres",
          category: "Structure",
          finding: "Arborescence H1–H3 logique avec balises (<main>, <nav>, <footer>).",
        },
        {
          title: "FAQ et signaux de confiance",
          category: "Confiance",
          finding: "Preuves clients visibles, mais FAQ structurée et FAQPage absents.",
        },
        {
          title: "Accessibilité des formulaires et CTA",
          category: "Actions",
          finding: "Les CTA principaux utilisent des textes descriptifs et HTML standard.",
        },
        {
          title: "Disponibilité du Sitemap XML",
          category: "Découverte",
          finding: "/sitemap.xml valide détecté et référencé dans robots.txt.",
        },
      ],
    },
    callout: {
      pitch:
        "Découvrez comment Shortlist AI transforme vos pages marketing en documentation structurée que les LLM citent avec précision.",
      cta: "Obtenir Votre Aperçu Gratuit",
    },
    pricing: {
      eyebrow: "Tarif Unique Simple",
      titlePrefix: "Des Offres Claires pour Chaque",
      titleHighlight: "Étape",
      oneTimePill: "Paiement unique • Sans abonnement",
      oneTimeLabel: "paiement unique",
      recommended: "Recommandé",
      tiers: [
        {
          name: "Aperçu Gratuit",
          subtitle: "Diagnostic rapide pour validation initiale.",
          features: [
            "Scan public des signaux B2A essentiels",
            "2 lacunes concrètes à fort impact identifiées",
            "Note de priorité claire pour votre équipe",
            "Envoi par email — sans carte bancaire",
          ],
          cta: "Demander l'Audit Gratuit",
        },
        {
          name: "Pack Quick Fix",
          subtitle: "Rapport complet et fichiers prêts pour agents.",
          features: [
            "Rapport et score B2A complet sur 10 points",
            "Brouillon /llms.txt vérifié sur mesure",
            "JSON-LD SoftwareApplication & FAQPage",
            "Checklist priorisée (livraison ~24–48h)",
          ],
          cta: "Choisir Quick Fix",
        },
        {
          name: "Implémentation Complète",
          subtitle: "Fichiers prêts, textes affinés et vérification.",
          features: [
            "Tout le Pack Quick Fix inclus",
            "Fichiers prêts au déploiement & guide PR",
            "Recommandations HTML tarifs & FAQ",
            "Check robots.txt/sitemap + 1 ré-audit post-déploiement",
          ],
          cta: "Choisir Pack Complet",
        },
      ],
    },
    faq: {
      eyebrow: "Questions Fréquentes",
      titlePrefix: "Des Réponses Claires Avant de",
      titleHighlight: "Demander un Audit",
      items: [
        {
          question: "Qu'est-ce que la préparation B2A ?",
          answer:
            "La préparation B2A mesure la facilité avec laquelle les crawlers IA (ChatGPT Search, Claude, Perplexity, Gemini) lisent et vérifient votre SaaS, vos tarifs et vos preuves sans JavaScript complexe.",
        },
        {
          question: "Avez-vous besoin d'accéder à notre code ou CMS ?",
          answer:
            "Non. Pour l'Aperçu Gratuit et le Pack Quick Fix, nous analysons votre site public et livrons les fichiers prêts (/llms.txt, JSON-LD, checklist).",
        },
        {
          question: "Quel est le délai de livraison ?",
          answer:
            "L'aperçu gratuit est envoyé sous ~24h, le Pack Quick Fix sous 24–48h, et l'Implémentation Complète inclut une vérification après mise en ligne.",
        },
        {
          question: "senja.io est-il un client payant ?",
          answer:
            "Non — senja.io est un exemple public indépendant analysé en décembre 2026 pour illustrer nos 10 points de contrôle.",
        },
        {
          question: "Et si notre site obtient déjà 8/10 ?",
          answer:
            "La plupart des SaaS modernes ont un bon SSR mais omettent /llms.txt, Offers dans SoftwareApplication ou FAQPage JSON-LD.",
        },
      ],
    },
    footer: {
      tagline: "Audit de préparation web B2A pour les équipes B2B SaaS.",
      productHeading: "Produit",
      resourcesHeading: "Ressources",
      freeAudit: "Audit Gratuit",
      copyright: "© 2026 Shortlist AI • shortlistai.com",
    },
    modal: {
      eyebrow: "Demande B2A",
      title: "Demander Votre Audit SaaS",
      urlLabel: "URL du Site Web",
      emailLabel: "Email Professionnel",
      packageLabel: "Formule Choisie",
      noteLabel: "Note Optionnelle",
      notePlaceholder:
        "Stack (Next.js, Webflow, Astro), pages tarifs ou questions...",
      submitBtn: "Envoyer la Demande",
      submittingBtn: "Envoi en cours...",
      doneBtn: "Terminé",
      simulatedTitle: "Envoi Simulé",
      requestedTitle: "Audit Demandé",
      selectedLabel: "Sélection :",
      invalidUrl: "Veuillez saisir une URL valide (ex. https://votreapp.com).",
      invalidEmail: "Veuillez saisir un email professionnel valide.",
      packages: [
        "Audit Gratuit 2 Écarts ($0)",
        "Pack Quick Fix ($50)",
        "Implémentation Complète ($200)",
      ],
    },
  },

  de: {
    nav: {
      howItWorks: "Funktionsweise",
      sampleAudit: "Beispiel-Audit",
      checklist: "Checkliste",
      deliverables: "Ergebnisse",
      pricing: "Preise",
      faq: "FAQ",
      cta: "Kostenloses Audit",
      languageLabel: "Sprache",
    },
    hero: {
      eyebrow: "B2A Website Readiness Auditor",
      titlePrefix: "Machen Sie Ihr SaaS",
      titleHighlight: "Sichtbar für KI",
      subtitleBefore:
        "Wir prüfen B2B-SaaS-Websites anhand von 10 B2A-Checkpoints und liefern deploy-fertige Fixes — verifiziertes",
      subtitleAfter: ", strukturiertes JSON-LD und agentenlesbares HTML.",
      primaryCta: "Kostenloses Audit Anfordern",
      secondaryCta: "Beispiel Ansehen",
      dashHeader: "Öffentliches Beispiel • senja.io",
      dashBadge: "Scan Dez 2026",
      tabs: {
        overview: "Übersicht",
        checks: "10 Checks",
        schema: "Schema",
        llms: "llms.txt",
      },
      scanEngineLabel: "Scan-Engine",
      scanEngineValue: "Non-JS HTTP + Schema Graph",
      readinessScore: "Readiness-Score",
      scoreBadge: "Agentenbereit — Stark",
      gapLlmsDesc: "Fehlt auf Root-Domain",
      gapSchemaDesc: "Nur Basis-Schema",
      gapFaqDesc: "Käufer-FAQ fehlt",
    },
    ecosystem: {
      label: "Geprüft nach modernen KI-Crawler- und Strukturdaten-Standards",
    },
    bento: {
      eyebrow: "Kernmodule",
      titlePrefix: "Umsetzbare Fixes, Damit Agenten Sie",
      titleHighlight: "Finden",
      cta: "Checkliste Öffnen",
      card1Title: "Verifizierte /llms.txt",
      card1Desc:
        "Bieten Sie Antwort-Engines einen klaren Markdown-Index auf Ihrer Root-Domain ohne Navigationsrauschen.",
      card2Title: "Vorher / Nachher im Öffentlichen Scan",
      card2Desc:
        "Selbst starke SaaS-Sites übersehen maschinenlesbare Dateien. Wir isolieren Lücken und liefern geprüfte Patches.",
      card2Header: "Öffentliches Audit: senja.io (Dez 2026)",
      card2Baseline: "Ist-Zustand",
      card2Target: "Ziel-Zustand",
      card3Title: "Deploy-Fertige Dateien",
      card3Desc:
        "Keine vagen PDF-Ratschläge. Jedes Paket enthält maßgeschneiderte Dateien, Schema-Snippets und HTML-Empfehlungen.",
      card3BadgeDesc: "Typisierte Angebote, Währung, Kategorie & Publisher.",
      card3Validated: "Schema.org Validiert",
      card3CopyLink: "Vorlage kopieren →",
      card4Title: "Crawler- & SSR-Prüfung",
      card4Desc:
        "Bestätigen Sie, dass KI-Bots in robots.txt erlaubt sind und Preise sowie Nutzen im reinen HTML ohne JS erscheinen.",
      card4SsrWords: "~1.824 SSR-Wörter",
      card4Pricing: "Explizite HTML-Preise",
    },
    orbit: {
      titlePrefix: "Gebaut für Führende",
      titleHighlight: "KI-Agenten",
      subtitle:
        "Ein standardkonformes Lieferpaket, damit Suchagenten und LLM-Einkäufer Ihr SaaS präzise erfassen.",
      primaryCta: "Ergebnisse Ansehen",
      secondaryCta: "Kostenloses Audit",
      metrics: [
        "Deterministische B2A-Checkpoints für Crawling, Schema und HTML-Klarheit.",
        "Typische Lieferzeit von der Domain-Einreichung bis zu fertigen Fixes.",
        "Öffentliche Basis auf senja.io — 3 wirkungsvolle Fixes fehlen noch.",
      ],
    },
    checklist: {
      eyebrow: "Warum B2A Zählt",
      titlePrefix: "Vorteile Einer",
      titleHighlight: "Agentenbereiten Website",
      benefits: [
        {
          title: "Klare KI-Positionierung",
          description:
            "Ersetzen Sie vage Slogans durch strukturierte Produktinfos, die KI-Engines präzise zitieren.",
        },
        {
          title: "Zero-JS Lesbarkeit",
          description:
            "Stellen Sie sicher, dass Kerninhalte, Features und Docs im rohen HTML ohne Hydration erscheinen.",
        },
        {
          title: "Explizite HTML-Preise",
          description:
            "Veröffentlichen Sie Pläne, Währungen und Limits in HTML und JSON-LD statt Schätzungen.",
        },
        {
          title: "Strukturiertes Entity-Schema",
          description:
            "Liefern Sie validiertes SoftwareApplication- und FAQPage-JSON-LD für Ihren Produktgraphen.",
        },
        {
          title: "Höheres Käufervertrauen",
          description:
            "Zeigen Sie verifizierbare Sicherheits-, Onboarding- und FAQ-Signale für KI-Empfehlungen.",
        },
        {
          title: "Schnellere Umsetzung",
          description:
            "Erhalten Sie commit-fertige Dateien statt generischer 40-Seiten-Präsentationen.",
        },
      ],
      tableBadge: "10-Punkte B2A-Checkliste",
      tableSample: "Öffentliches Beispiel: senja.io (Dez 2026)",
      tableSummaryPrefix: "Ergebnis:",
      tableSummaryDetails:
        "7 PASS, 2 WARN, 1 FAIL bei deterministischen Crawl-, Schema- und HTML-Checks.",
      showBtn: "Alle 10 Checkpoints Zeigen",
      hideBtn: "10 Checkpoints Ausblenden",
      colCheckpoint: "Checkpoint",
      colCategory: "Kategorie",
      colStatus: "Status",
      colSignal: "Beobachtetes Signal",
      codeTitle: "Beispiel-Vorlagen",
      copy: "Kopieren",
      copied: "Kopiert",
      tabDescriptions: {
        llms: "Kompakter Markdown-Index auf Ihrer Root-Domain mit kanonischen Produkt-, Preis- und Doku-Links.",
        software:
          "Typisierter Entity-Graph, der Ihr SaaS, Kategorie, Preise und Organisation verknüpft.",
        faq: "Maschinenlesbare Käufer-FAQs, 1:1 abgestimmt auf Ihren sichtbaren HTML-Text.",
      },
      checkpoints: [
        {
          title: "KI-Crawler-Zugriff in robots.txt",
          category: "Crawling",
          finding: "OAI-SearchBot, ClaudeBot und PerplexityBot sind freigegeben.",
        },
        {
          title: "LLM-Zusammenfassung (/llms.txt)",
          category: "Discovery",
          finding: "Liefert 404 auf der Root-Domain; Agenten müssen HTML scrapen.",
        },
        {
          title: "Explizite HTML-Preise & Tarife",
          category: "Kommerziell",
          finding: "Plannamen, Währung und Abrechnungszyklus stehen im Klartext-HTML.",
        },
        {
          title: "Strukturierte Daten (Schema / JSON-LD)",
          category: "Entitäten",
          finding: "Basis-Organization vorhanden, aber SoftwareApplication & Offers fehlen.",
        },
        {
          title: "Non-JS / SSR Inhaltsverfügbarkeit",
          category: "Rendering",
          finding: "~1.824 SSR-Wörter direkt in der ersten HTML-Antwort lesbar.",
        },
        {
          title: "Klarheit des Nutzenversprechens",
          category: "Positionierung",
          finding: "H1 und Meta-Beschreibung definieren Kategorie und Zielgruppe klar.",
        },
        {
          title: "Semantisches HTML & Überschriften",
          category: "Struktur",
          finding: "Logischer H1–H3-Baum mit klaren Landmarks (<main>, <nav>, <footer>).",
        },
        {
          title: "FAQ & Vertrauenssignale",
          category: "Vertrauen",
          finding: "Kundenbeweise sichtbar, aber strukturierte FAQ & FAQPage-Schema fehlen.",
        },
        {
          title: "Formular- & CTA-Zugänglichkeit",
          category: "Aktionen",
          finding: "Primäre CTAs nutzen klare Ankertexte und Standard-HTML.",
        },
        {
          title: "XML-Sitemap-Verfügbarkeit",
          category: "Discovery",
          finding: "Gültige /sitemap.xml gefunden und in robots.txt referenziert.",
        },
      ],
    },
    callout: {
      pitch:
        "Erfahren Sie, wie Shortlist AI komplexe Marketing-Seiten in strukturierte Dokumentation verwandelt, die LLMs korrekt zitieren.",
      cta: "Kostenlosen Teaser Anfordern",
    },
    pricing: {
      eyebrow: "Einfache Einmalpreise",
      titlePrefix: "Transparente Pakete für Jede",
      titleHighlight: "Phase",
      oneTimePill: "Einmalzahlung • Kein Abo",
      oneTimeLabel: "einmalig",
      recommended: "Empfohlen",
      tiers: [
        {
          name: "Kostenloser Teaser",
          subtitle: "Schneller Diagnose-Check zur ersten Validierung.",
          features: [
            "Öffentlicher Scan zentraler B2A-Signale",
            "2 konkrete High-Impact-Lücken identifiziert",
            "Verständliche Prioritäten-Notiz fürs Team",
            "Per E-Mail geliefert — keine Kreditkarte nötig",
          ],
          cta: "Kostenloses Audit Anfordern",
        },
        {
          name: "Quick Fix Pack",
          subtitle: "Vollständiger Audit-Bericht und fertige Entwürfe.",
          features: [
            "Kompletter 10-Punkte B2A-Bericht & Score",
            "Individueller /llms.txt-Entwurf für Ihr Produkt",
            "SoftwareApplication & FAQPage JSON-LD-Entwürfe",
            "Priorisierte Fix-Checkliste (~24–48h Lieferung)",
          ],
          cta: "Quick Fix Wählen",
        },
        {
          name: "Full Implementation",
          subtitle: "Deploy-fertige Dateien, Text-Optimierung & Check.",
          features: [
            "Alles aus dem Quick Fix Pack enthalten",
            "Deploy-fertige Dateien & PR-Leitfaden",
            "Optimierte HTML-Preis- & FAQ-Textempfehlungen",
            "robots.txt- & Sitemap-Check + 1 Re-Audit nach Launch",
          ],
          cta: "Full Pack Wählen",
        },
      ],
    },
    faq: {
      eyebrow: "Häufige Fragen",
      titlePrefix: "Klare Antworten Vor Ihrem",
      titleHighlight: "Audit-Antrag",
      items: [
        {
          question: "Was bedeutet B2A-Readiness (Business-to-Agent)?",
          answer:
            "B2A-Readiness misst, wie sauber KI-Crawler und Einkaufsagenten (ChatGPT Search, Claude, Perplexity, Gemini) Ihr Produkt, Preise und Vertrauenssignale ohne fragiles JS-Scraping erfassen.",
        },
        {
          question: "Benötigen Sie Zugriff auf Code oder CMS?",
          answer:
            "Nein. Für den kostenlosen Teaser und das Quick Fix Pack prüfen wir Ihre öffentliche Website und senden fertige Dateien (/llms.txt, JSON-LD, Checkliste).",
        },
        {
          question: "Wie schnell erfolgt die Lieferung?",
          answer:
            "Der kostenlose 2-Lücken-Teaser kommt meist binnen 24 Stunden, das Quick Fix Pack in 24–48 Stunden.",
        },
        {
          question: "Ist senja.io ein zahlender Kunde?",
          answer:
            "Nein — senja.io ist ein unabhängiges öffentliches Beispiel-Audit vom Dezember 2026 zur Demonstration der 10 Checkpoints.",
        },
        {
          question: "Was, wenn unsere Website bereits 8/10 erreicht?",
          answer:
            "Viele moderne SaaS-Sites beherrschen SSR, übersehen aber /llms.txt, SoftwareApplication-Offers oder FAQPage-JSON-LD.",
        },
      ],
    },
    footer: {
      tagline: "B2A Website Readiness Auditing für B2B-SaaS-Teams.",
      productHeading: "Produkt",
      resourcesHeading: "Ressourcen",
      freeAudit: "Kostenloses Audit",
      copyright: "© 2026 Shortlist AI • shortlistai.com",
    },
    modal: {
      eyebrow: "B2A-Anfrage",
      title: "SaaS-Audit Anfordern",
      urlLabel: "Website-URL",
      emailLabel: "Geschäftliche E-Mail",
      packageLabel: "Gewähltes Paket",
      noteLabel: "Optionale Notiz",
      notePlaceholder:
        "Stack (Next.js, Webflow, Astro), Preisseiten oder Fragen...",
      submitBtn: "Audit-Anfrage Senden",
      submittingBtn: "Wird gesendet...",
      doneBtn: "Fertig",
      simulatedTitle: "Vorschau-Modus",
      requestedTitle: "Audit Angefordert",
      selectedLabel: "Ausgewählt:",
      invalidUrl: "Bitte gültige URL eingeben (z.B. https://ihreapp.com).",
      invalidEmail: "Bitte gültige geschäftliche E-Mail eingeben.",
      packages: [
        "Kostenloses 2-Lücken-Audit ($0)",
        "Quick Fix Pack ($50)",
        "Full Implementation ($200)",
      ],
    },
  },

  pt: {
    nav: {
      howItWorks: "Como Funciona",
      sampleAudit: "Auditoria Exemplo",
      checklist: "Checklist",
      deliverables: "Entregáveis",
      pricing: "Preços",
      faq: "FAQ",
      cta: "Auditoria Grátis",
      languageLabel: "Idioma",
    },
    hero: {
      eyebrow: "Auditor de Prontidão Web B2A",
      titlePrefix: "Torne Seu SaaS",
      titleHighlight: "Visível para IA",
      subtitleBefore:
        "Auditamos sites B2B SaaS em 10 checkpoints B2A e entregamos correções prontas para deploy —",
      subtitleAfter: " verificado, JSON-LD estruturado e HTML legível por agentes.",
      primaryCta: "Solicitar Auditoria Grátis",
      secondaryCta: "Ver Exemplo",
      dashHeader: "Auditoria Pública • senja.io",
      dashBadge: "Scan Dez 2026",
      tabs: {
        overview: "Visão Geral",
        checks: "10 Pontos",
        schema: "Schema",
        llms: "llms.txt",
      },
      scanEngineLabel: "Motor",
      scanEngineValue: "HTML sem JS + Grafo Schema",
      readinessScore: "Pontuação",
      scoreBadge: "Pronto para Agentes — Forte",
      gapLlmsDesc: "Ausente no domínio raiz",
      gapSchemaDesc: "Apenas schema base",
      gapFaqDesc: "FAQ para compradores ausente",
    },
    ecosystem: {
      label: "Auditado conforme padrões modernos de crawlers de IA e dados estruturados",
    },
    bento: {
      eyebrow: "Módulos Principais",
      titlePrefix: "Correções Práticas Para Que Agentes",
      titleHighlight: "Encontrem Você",
      cta: "Explorar Checklist",
      card1Title: "/llms.txt Verificado",
      card1Desc:
        "Forneça um índice Markdown claro na raiz para que LLMs leiam seu produto rapidamente sem ruído de navegação.",
      card2Title: "Antes vs. Depois no Scan Público",
      card2Desc:
        "Mesmo bons sites SaaS perdem arquivos legíveis por máquina. Isolamos lacunas e entregamos correções prontas.",
      card2Header: "Auditoria Pública: senja.io (Dez 2026)",
      card2Baseline: "Linha de Base",
      card2Target: "Alvo Corrigido",
      card3Title: "Entregáveis Prontos para Deploy",
      card3Desc:
        "Sem PDFs genéricos. Cada pacote traz arquivos sob medida, snippets Schema e recomendações HTML para seu PR.",
      card3BadgeDesc: "Ofertas tipadas, moeda, categoria e publicador.",
      card3Validated: "Validado Schema.org",
      card3CopyLink: "Copiar modelo →",
      card4Title: "Verificação de Crawler & SSR",
      card4Desc:
        "Confirme que bots de IA estão liberados no robots.txt e que proposta de valor e preços renderizam sem JS.",
      card4SsrWords: "~1.824 palavras SSR",
      card4Pricing: "Preços HTML explícitos",
    },
    orbit: {
      titlePrefix: "Feito para os Principais",
      titleHighlight: "Agentes de IA",
      subtitle:
        "Um pacote limpo baseado em padrões que ajuda buscadores IA e compradores LLM a interpretar seu SaaS com precisão.",
      primaryCta: "Ver Entregáveis",
      secondaryCta: "Solicitar Auditoria Grátis",
      metrics: [
        "Checkpoints B2A determinísticos em rastreamento, schema e clareza HTML.",
        "Prazo típico do envio do domínio até correções prontas para produção.",
        "Base pública em senja.io — ainda faltam 3 correções de alto impacto.",
      ],
    },
    checklist: {
      eyebrow: "Por Que B2A Importa",
      titlePrefix: "Descubra os Benefícios de um",
      titleHighlight: "Site Pronto para Agentes",
      benefits: [
        {
          title: "Posicionamento Claro para IA",
          description:
            "Substitua textos vagos por resumos estruturados que motores de resposta citam com precisão.",
        },
        {
          title: "Leitura Zero-JS",
          description:
            "Garanta que copy principal, recursos e docs apareçam em HTML puro sem hidratação.",
        },
        {
          title: "Preços Explícitos em HTML",
          description:
            "Publique planos, moedas e limites em HTML e JSON-LD para agentes nunca adivinharem.",
        },
        {
          title: "Schema de Entidades",
          description:
            "Implemente JSON-LD SoftwareApplication e FAQPage validado conectando marca e produto.",
        },
        {
          title: "Maior Confiança do Comprador",
          description:
            "Destaque segurança, onboarding e FAQ verificáveis antes de recomendações de IA.",
        },
        {
          title: "Deploy Mais Rápido",
          description:
            "Receba arquivos prontos para commit em vez de apresentações genéricas de 40 páginas.",
        },
      ],
      tableBadge: "Checklist B2A de 10 Pontos",
      tableSample: "Amostra Pública: senja.io (Dez 2026)",
      tableSummaryPrefix: "Pontuação:",
      tableSummaryDetails:
        "7 PASS, 2 WARN, 1 FAIL em verificações determinísticas de rastreamento, schema e HTML.",
      showBtn: "Inspecionar os 10 Checkpoints",
      hideBtn: "Ocultar os 10 Checkpoints",
      colCheckpoint: "Checkpoint",
      colCategory: "Categoria",
      colStatus: "Status",
      colSignal: "Sinal Observado",
      codeTitle: "Modelos de Entregáveis",
      copy: "Copiar",
      copied: "Copiado",
      tabDescriptions: {
        llms: "Índice Markdown conciso na raiz oferecendo links canônicos de produto, preços e docs.",
        software:
          "Grafo de entidades ligando seu SaaS, categoria, planos e organização.",
        faq: "Perguntas e respostas alinhadas 1:1 com o HTML visível para citações exatas.",
      },
      checkpoints: [
        {
          title: "Acesso de crawlers IA no robots.txt",
          category: "Rastreamento",
          finding: "OAI-SearchBot, ClaudeBot e PerplexityBot permitidos corretamente.",
        },
        {
          title: "Resumo amigável para LLM (/llms.txt)",
          category: "Descoberta",
          finding: "Retorna 404 na raiz; agentes recorrem a scraping com ruído.",
        },
        {
          title: "Preços e planos explícitos em HTML",
          category: "Comercial",
          finding: "Nomes de planos, moeda e cobrança aparecem em HTML puro.",
        },
        {
          title: "Dados estruturados (Schema / JSON-LD)",
          category: "Entidades",
          finding: "Organization base existe, mas SoftwareApplication & Offers faltam.",
        },
        {
          title: "Conteúdo sem JS / SSR",
          category: "Renderização",
          finding: "~1.824 palavras SSR legíveis na resposta HTML inicial.",
        },
        {
          title: "Clareza da proposta de valor",
          category: "Posicionamento",
          finding: "H1 e meta description definem categoria e público claramente.",
        },
        {
          title: "HTML semântico e hierarquia",
          category: "Estrutura",
          finding: "Árvore lógica H1–H3 com regiões (<main>, <nav>, <footer>).",
        },
        {
          title: "FAQ e sinais de confiança",
          category: "Confiança",
          finding: "Prova social visível, mas FAQ estruturado e FAQPage ausentes.",
        },
        {
          title: "Acessibilidade de formulários e CTAs",
          category: "Ações",
          finding: "CTAs principais usam texto descritivo e HTML padrão.",
        },
        {
          title: "Disponibilidade do Sitemap XML",
          category: "Descoberta",
          finding: "/sitemap.xml válido encontrado e citado no robots.txt.",
        },
      ],
    },
    callout: {
      pitch:
        "Descubra como a Shortlist AI transforma páginas de marketing complexas em documentação estruturada que LLMs citam com exatidão.",
      cta: "Pegar Amostra Grátis",
    },
    pricing: {
      eyebrow: "Preços Únicos Simples",
      titlePrefix: "Planos Transparentes para Cada",
      titleHighlight: "Estágio",
      oneTimePill: "Pagamento único • Sem assinatura",
      oneTimeLabel: "pagamento único",
      recommended: "Recomendado",
      tiers: [
        {
          name: "Amostra Grátis",
          subtitle: "Diagnóstico rápido para validação inicial.",
          features: [
            "Scan público dos principais sinais B2A",
            "2 lacunas concretas de alto impacto identificadas",
            "Nota de prioridades clara para sua equipe",
            "Entrega por e-mail — sem cartão de crédito",
          ],
          cta: "Solicitar Auditoria Grátis",
        },
        {
          name: "Quick Fix Pack",
          subtitle: "Relatório completo e arquivos prontos para agentes.",
          features: [
            "Relatório e nota B2A completa de 10 pontos",
            "Rascunho /llms.txt personalizado e verificado",
            "Rascunhos JSON-LD SoftwareApplication & FAQPage",
            "Checklist priorizado (~24–48h de entrega)",
          ],
          cta: "Escolher Quick Fix",
        },
        {
          name: "Implementação Completa",
          subtitle: "Arquivos prontos, textos refinados e verificação.",
          features: [
            "Tudo do Quick Fix Pack incluído",
            "Arquivos prontos e guia para Pull Request",
            "Recomendações HTML para preços e FAQ",
            "Check robots.txt/sitemap + 1 reauditoria pós-deploy",
          ],
          cta: "Escolher Pack Completo",
        },
      ],
    },
    faq: {
      eyebrow: "Perguntas Frequentes",
      titlePrefix: "Respostas Claras Antes de",
      titleHighlight: "Solicitar Auditoria",
      items: [
        {
          question: "O que é prontidão B2A (Business-to-Agent)?",
          answer:
            "Mede o quão bem crawlers de IA e agentes compradores (ChatGPT Search, Claude, Perplexity, Gemini) leem e validam seu SaaS, preços e sinais de confiança sem scraping frágil em JS.",
        },
        {
          question: "Vocês precisam de acesso ao código ou CMS?",
          answer:
            "Não. Para a Amostra Grátis e Quick Fix Pack auditamos seu site público e enviamos arquivos prontos (/llms.txt, JSON-LD e checklist).",
        },
        {
          question: "Qual é o prazo de entrega?",
          answer:
            "A amostra gratuita sai em ~24h, o Quick Fix Pack em 24–48h, e a Implementação Completa inclui verificação pós-deploy.",
        },
        {
          question: "A senja.io é um cliente pagante?",
          answer:
            "Não — senja.io é uma auditoria pública de demonstração feita em dezembro de 2026 apenas para ilustrar nossos 10 checkpoints.",
        },
        {
          question: "E se nosso site já pontuar 8/10?",
          answer:
            "Muitos SaaS modernos acertam no SSR, mas esquecem /llms.txt, Offers em SoftwareApplication ou FAQPage JSON-LD.",
        },
      ],
    },
    footer: {
      tagline: "Auditoria de prontidão web B2A para times B2B SaaS.",
      productHeading: "Produto",
      resourcesHeading: "Recursos",
      freeAudit: "Auditoria Grátis",
      copyright: "© 2026 Shortlist AI • shortlistai.com",
    },
    modal: {
      eyebrow: "Solicitação B2A",
      title: "Solicite Sua Auditoria SaaS",
      urlLabel: "URL do Site",
      emailLabel: "E-mail Corporativo",
      packageLabel: "Opção de Pacote",
      noteLabel: "Nota Opcional",
      notePlaceholder:
        "Stack (Next.js, Webflow, Astro), páginas de preços ou dúvidas...",
      submitBtn: "Enviar Solicitação",
      submittingBtn: "Enviando...",
      doneBtn: "Concluir",
      simulatedTitle: "Envio Simulado",
      requestedTitle: "Auditoria Solicitada",
      selectedLabel: "Selecionado:",
      invalidUrl: "Informe uma URL válida (ex. https://suaapp.com).",
      invalidEmail: "Informe um e-mail corporativo válido.",
      packages: [
        "Auditoria Grátis 2 Lacunas ($0)",
        "Quick Fix Pack ($50)",
        "Implementação Completa ($200)",
      ],
    },
  },
};
