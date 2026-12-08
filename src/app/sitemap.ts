import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/seo";
import { categoryToolsMap, koOnlyMiniGames, KO_ONLY_TOOL_IDS } from "@/lib/tools-data";
import { toolLastmod } from "@/lib/tool-lastmod";

const CATEGORY_IDS = ["life-health", "finance", "fun-entertainment", "mini-games", "image-media", "document-pdf", "dev-it", "utility"];

const STATIC_PAGES = ["about", "contact", "privacy", "terms"];

const TOOL_IDS = [
  "savings-maturity-calculator",
  "severance-pay-calculator",
  "stock-profit-calculator",
  "dividend-yield-calculator",
  "lease-insurance-calculator",
  "realty-commission-calculator",
  "gift-tax-estimator",
  "capital-gains-tax-estimator",
  "emergency-fund-goal",
  "savings-goal-reverse-calculator",
  "installment-vs-lumpsum",
  "year-end-tax-refund-estimator",
  "car-insurance-estimator",
  "credit-score-checklist",
  "salary-raise-calculator",
  "currency-exchange-fee-compare",
  "break-even-point-calculator",
  "regex-tester",
  "css-gradient-generator",
  "css-box-shadow-generator",
  "css-flexbox-generator",
  "markdown-preview",
  "lorem-ipsum-generator",
  "contrast-checker",
  "svg-to-png",
  "jwt-generator",
  "html-entity-converter",
  "slug-generator",
  "subnet-calculator",
  "base-converter",
  "morse-code-converter",
  "mock-data-generator",
  "code-diff-checker",
  "http-status-reference",
  "css-unit-converter",
  "css-animation-generator",
  "rock-paper-scissors",
  "last-digit-fortune",
  "would-you-rather",
  "dice-roller",
  "chinese-zodiac-fortune",
  "daily-affirmation-generator",
  "travel-destination-roulette",
  "number-baseball-game",
  "daily-quote-generator",
  "truth-game-questions",
  "role-assignment-roulette",
  "birthday-compatibility",
  "lucky-number-generator",
  "couple-name-compatibility",
  "movie-recommendation-roulette",
  "book-recommendation-roulette",
  "name-fortune",
  "birthday-personality",
  "mbti-simple-test",
  "color-of-the-day",
  "text-sorter",
  "whitespace-remover",
  "find-and-replace",
  "percentage-calculator",
  "color-name-converter",
  "duplicate-line-remover",
  "clipboard-history-viewer",
  "random-number-generator",
  "utf8-byte-counter",
  "emoji-finder",
  "special-characters-list",
  "keyboard-shortcuts-reference",

  "roman-numeral-converter",
  "name-initials-generator",
  "random-team-divider",
  "simple-checklist-maker",

  "pomodoro-timer",
  "world-time-converter",
  "date-diff-calculator",
  "weekday-finder",

  "sns-character-counter",
  "password-strength-checker",
  "qr-code-scanner",
  "timer-stopwatch",

  "pdf-form-fill",
  "pdf-password-protect",

  "pdf-blank-page-insert",
  "pdf-combine-preview",

  "pdf-to-text-file",
  "pdf-duplicate-page",

  "pdf-signature-insert",
  "pdf-page-count",

  "pdf-bookmark-adder",
  "pdf-thumbnail-extract",

  "pdf-page-size-converter",
  "pdf-grayscale",

  "invoice-pdf-maker",
  "business-card-pdf",

  "pdf-metadata-editor",
  "csv-to-pdf",

  "pdf-compress",
  "pdf-watermark",

  "pdf-reorder-pages",
  "pdf-extract-text",

  "pdf-delete-pages",
  "pdf-rotate-pages",

  "markdown-to-pdf",
  "images-to-pdf",
  "image-to-gif",
  "image-zip-download",
  "image-meme-maker",
  "image-collage-maker",
  "image-dpi-info",
  "image-size-compare",
  "image-color-palette",
  "image-base64-converter",
  "image-crop",
  "image-text-watermark",
  "image-vignette",
  "image-square-thumbnail",
  "image-noise-filter",
  "image-sharpen",
  "image-pixelate",
  "image-duotone",
  "image-border-frame",
  "image-rounded-corners",
  "image-mosaic-blur",
  "image-brightness-contrast",
  "image-grayscale",
  "image-sepia",
  "image-negative-filter",
  "image-exif-strip",
  "tarot-card",
  "balance-game",
  "ladder-game",
  "random-picker",
  "jwt-decoder",
  "cron-generator",
  "hash-generator",
  "qr-code-generator",
  "password-generator",
  "retirement-simulator",
  "salary-net-calculator",
  "loan-amortization-schedule",
  "card-installment-calculator",
  "car-loan-calculator",
  "compound-interest-calculator",
  "deposit-rent-converter",
  "fuel-cost-calculator",
  "vat-calculator",
  "dti-calculator",
  "tip-calculator",
  "age-calculator",
  "bmi",
  "bmr-calculator",
  "tdee",
  "ovulation",
  "fasting-timer",
  "adhd-checklist",
  "diabetes-check",
  "construction-cost",
  "far-calculator",
  "lunch-roulette",
  "nightmeal-roulette",
  "study-method",
  "abc-juice",
  "mosquito-sound",
  "rat-sound",
  "pet-entry-regulation",
  "visa-comparison",
  "supplement-recommender",
  "word-practice",
  "monthly-cost",
  "moving-cost-estimator",
  "cooking-measurement-converter",
  "recipe-serving-converter",
  "beverage-abv-coffee-ratio-calculator",
  "one-rep-max-calculator",
  "running-pace-calculator",
  "golf-distance-handicap-calculator",
  "weight-loss-goal-calculator",
  "sleep-cycle-calculator",
  "water-intake-calculator",
  "exercise-calorie-calculator",
  "pregnancy-week-calculator",
  "quit-smoking-savings",
  "body-fat-estimator",
  "caffeine-intake-tracker",
  "heart-rate-zone-calculator",
  "fixed-deposit-interest",
  "2nd-loan",
  "saju-pool",
  "daily-fortune",
  "tojung-fortune",
  "zodiac-finder",
  "face-reading",
  "compatibility",
  "fortune-cookie",
  "balance-game-match",
  "trend-slang-quiz",
  "chaotic-personality-test",
  "trait-mindset-card-maker",
  "poop-dodge",
  "open-run",
  "cannon-hill",
  "tile-connect",
  "water-balloon-battle",
  "image-compressor",
  "image-resizer",
  "image-rotate-filter",
  "image-format-converter",
  "image-watermark",
  "image-color-picker",
  "text-to-pdf",
  "html-to-pdf",
  "pdf-page-numbers",
  "pdf-merge-split",
  "pdf-to-image",
  "pdf-redact",
  "json-formatter",
  "code-minifier",
  "base64-converter",
  "uuid-generator",
  "url-encoder",
  "color-converter",
  "text-stats",
  "word-frequency",
  "case-converter",
  "text-diff",
  "unicode-info",
  "unit-converter",
  "wallpaper-flooring-calculator",
  "paint-amount-calculator",
  "clothing-shoe-size-converter",
  "tire-pressure-size-calculator",
];

// lastmod: 실제로 내용이 바뀐 날짜만 반영한다(빌드 시각이 아님).
// 도구 = 해당 도구 폴더의 마지막 변경일, 카테고리 = 소속 도구 중 가장 최근 날짜, 홈 = 전체 중 가장 최근 날짜.
function latest(dates: (string | undefined)[]): string | undefined {
  const valid = dates.filter((d): d is string => Boolean(d));
  return valid.length ? valid.reduce((a, b) => (a > b ? a : b)) : undefined;
}
const HOME_LASTMOD = latest(Object.values(toolLastmod));
const categoryLastmod = (categoryId: string) =>
  latest(
    [...(categoryToolsMap[categoryId] ?? []), ...(categoryId === "mini-games" ? koOnlyMiniGames : [])].map((t) => toolLastmod[t.id])
  );

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  // 한국어(주 사용 언어)를 사이트맵 맨 앞에 두어 검색엔진이 한국어 페이지부터
  // 발견·크롤링하도록 함. 나머지 언어는 routing.locales 순서를 따름.
  const orderedLocales = [
    "ko",
    ...routing.locales.filter((l) => l !== "ko"),
  ] as const;

  for (const locale of orderedLocales) {
    entries.push({
      url: `${SITE_URL}/${locale}`,
      ...(HOME_LASTMOD ? { lastModified: HOME_LASTMOD } : {}),
      changeFrequency: "weekly",
      priority: 1,
    });

    for (const categoryId of CATEGORY_IDS) {
      entries.push({
        url: `${SITE_URL}/${locale}/category/${categoryId}`,
        ...(categoryLastmod(categoryId) ? { lastModified: categoryLastmod(categoryId) } : {}),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }

    for (const page of STATIC_PAGES) {
      entries.push({
        url: `${SITE_URL}/${locale}/${page}`,
        changeFrequency: "monthly",
        priority: 0.3,
      });
    }

    // 한국어로만 공개한 게임은 한국어 주소만 사이트맵에 넣는다.
    const toolIds = locale === "ko" ? [...TOOL_IDS, ...KO_ONLY_TOOL_IDS] : TOOL_IDS;
    for (const toolId of toolIds) {
      entries.push({
        url: `${SITE_URL}/${locale}/tool/${toolId}`,
        ...(toolLastmod[toolId] ? { lastModified: toolLastmod[toolId] } : {}),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
