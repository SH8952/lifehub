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
};
