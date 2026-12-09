// ツールid → 日本語解説データのローダー(必要なツール分だけ遅延ロード)。
// 新しいツールの解説を作ったらここに1行追加する。
import type { Commentary } from "@/lib/ko-commentary/types";

type Loader = () => Promise<{ default: Commentary }>;

export const jaCommentaryLoaders: Record<string, Loader> = {
  "savings-goal-reverse-calculator": () => import("./tools/savings-goal-reverse-calculator"),
  "pregnancy-week-calculator": () => import("./tools/pregnancy-week-calculator"),
  "random-team-divider": () => import("./tools/random-team-divider"),
  "trend-slang-quiz": () => import("./tools/trend-slang-quiz"),
  "date-diff-calculator": () => import("./tools/date-diff-calculator"),
  "mock-data-generator": () => import("./tools/mock-data-generator"),
  "name-fortune": () => import("./tools/name-fortune"),
  "water-intake-calculator": () => import("./tools/water-intake-calculator"),
  "duplicate-line-remover": () => import("./tools/duplicate-line-remover"),
  "heart-rate-zone-calculator": () => import("./tools/heart-rate-zone-calculator"),
  "timer-stopwatch": () => import("./tools/timer-stopwatch"),
  "weight-loss-goal-calculator": () => import("./tools/weight-loss-goal-calculator"),
  "body-fat-estimator": () => import("./tools/body-fat-estimator"),
  "pomodoro-timer": () => import("./tools/pomodoro-timer"),
  "slug-generator": () => import("./tools/slug-generator"),
  "chaotic-personality-test": () => import("./tools/chaotic-personality-test"),
  "balance-game-match": () => import("./tools/balance-game-match"),
  "pdf-rotate-pages": () => import("./tools/pdf-rotate-pages"),
  "pdf-blank-page-insert": () => import("./tools/pdf-blank-page-insert"),
  "pdf-delete-pages": () => import("./tools/pdf-delete-pages"),
  "pdf-reorder-pages": () => import("./tools/pdf-reorder-pages"),
  "images-to-pdf": () => import("./tools/images-to-pdf"),
  "number-baseball-game": () => import("./tools/number-baseball-game"),
  "morse-code-converter": () => import("./tools/morse-code-converter"),
  "image-noise-filter": () => import("./tools/image-noise-filter"),
  "jwt-generator": () => import("./tools/jwt-generator"),
  "text-sorter": () => import("./tools/text-sorter"),
  "image-grayscale": () => import("./tools/image-grayscale"),
  "percentage-calculator": () => import("./tools/percentage-calculator"),
  "balance-game": () => import("./tools/balance-game"),
  "pdf-watermark": () => import("./tools/pdf-watermark"),
  "password-strength-checker": () => import("./tools/password-strength-checker"),
  "pdf-signature-insert": () => import("./tools/pdf-signature-insert"),
  "pdf-thumbnail-extract": () => import("./tools/pdf-thumbnail-extract"),
};
