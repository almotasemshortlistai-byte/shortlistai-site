export type LanguageCode =
  | "en"
  | "ar"
  | "es"
  | "fr"
  | "de"
  | "pt"
  | "zh"
  | "ja"
  | "ko"
  | "hi"
  | "tr"
  | "ru";

export interface LanguageOption {
  code: LanguageCode;
  short: string;
  nativeName: string;
  englishName: string;
  dir: "ltr" | "rtl";
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", short: "EN", nativeName: "English", englishName: "English", dir: "ltr" },
  { code: "ar", short: "AR", nativeName: "العربية", englishName: "Arabic", dir: "rtl" },
  { code: "es", short: "ES", nativeName: "Español", englishName: "Spanish", dir: "ltr" },
  { code: "fr", short: "FR", nativeName: "Français", englishName: "French", dir: "ltr" },
  { code: "de", short: "DE", nativeName: "Deutsch", englishName: "German", dir: "ltr" },
  { code: "pt", short: "PT", nativeName: "Português", englishName: "Portuguese", dir: "ltr" },
  { code: "zh", short: "ZH", nativeName: "中文", englishName: "Chinese", dir: "ltr" },
  { code: "ja", short: "JA", nativeName: "日本語", englishName: "Japanese", dir: "ltr" },
  { code: "ko", short: "KO", nativeName: "한국어", englishName: "Korean", dir: "ltr" },
  { code: "hi", short: "HI", nativeName: "हिन्दी", englishName: "Hindi", dir: "ltr" },
  { code: "tr", short: "TR", nativeName: "Türkçe", englishName: "Turkish", dir: "ltr" },
  { code: "ru", short: "RU", nativeName: "Русский", englishName: "Russian", dir: "ltr" },
];

export interface TranslationDictionary {
  nav: {
    howItWorks: string;
    sampleAudit: string;
    checklist: string;
    deliverables: string;
    pricing: string;
    faq: string;
    cta: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitleBefore: string;
    subtitleAfter: string;
    primaryCta: string;
    secondaryCta: string;
    dashHeader: string;
    dashBadge: string;
    tabs: {
      overview: string;
      checks: string;
      schema: string;
      llms: string;
    };
    scanEngineLabel: string;
    scanEngineValue: string;
    readinessScore: string;
    scoreBadge: string;
    gapLlmsDesc: string;
    gapSchemaDesc: string;
    gapFaqDesc: string;
  };
  ecosystem: {
    label: string;
  };
  bento: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    cta: string;
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    card2Header: string;
    card2Baseline: string;
    card2Target: string;
    card3Title: string;
    card3Desc: string;
    card3BadgeDesc: string;
    card3Validated: string;
    card3CopyLink: string;
    card4Title: string;
    card4Desc: string;
    card4SsrWords: string;
    card4Pricing: string;
  };
  orbit: {
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: [string, string, string];
  };
  checklist: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    benefits: Array<{ title: string; description: string }>;
    tableBadge: string;
    tableSample: string;
    tableSummaryPrefix: string;
    tableSummaryDetails: string;
    showBtn: string;
    hideBtn: string;
    colCheckpoint: string;
    colCategory: string;
    colStatus: string;
    colSignal: string;
    codeTitle: string;
    copy: string;
    copied: string;
    tabDescriptions: Record<"llms" | "software" | "faq", string>;
    checkpoints: Array<{ title: string; category: string; finding: string }>;
  };
  callout: {
    pitch: string;
    cta: string;
  };
  pricing: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    oneTimePill: string;
    oneTimeLabel: string;
    recommended: string;
    tiers: Array<{
      name: string;
      subtitle: string;
      features: string[];
      cta: string;
    }>;
  };
  faq: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    items: Array<{ question: string; answer: string }>;
  };
  footer: {
    tagline: string;
    productHeading: string;
    resourcesHeading: string;
    freeAudit: string;
    copyright: string;
  };
  modal: {
    eyebrow: string;
    title: string;
    urlLabel: string;
    emailLabel: string;
    packageLabel: string;
    noteLabel: string;
    notePlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    doneBtn: string;
    simulatedTitle: string;
    requestedTitle: string;
    selectedLabel: string;
    invalidUrl: string;
    invalidEmail: string;
    packages: [string, string, string];
  };
}
