// Tool id → English guide data loader (lazy-loaded per tool).
// After adding a new tool's guide, add one line here.
import type { Commentary } from "@/lib/ko-commentary/types";

type Loader = () => Promise<{ default: Commentary }>;

export const enCommentaryLoaders: Record<string, Loader> = {
  "card-installment-calculator": () => import("./tools/card-installment-calculator"),
  "weight-loss-goal-calculator": () => import("./tools/weight-loss-goal-calculator"),
  "salary-raise-calculator": () => import("./tools/salary-raise-calculator"),
  "beverage-abv-coffee-ratio-calculator": () => import("./tools/beverage-abv-coffee-ratio-calculator"),
  "subnet-calculator": () => import("./tools/subnet-calculator"),
  "salary-net-calculator": () => import("./tools/salary-net-calculator"),
  "running-pace-calculator": () => import("./tools/running-pace-calculator"),
  "credit-score-checklist": () => import("./tools/credit-score-checklist"),
  "birthday-compatibility": () => import("./tools/birthday-compatibility"),
  "percentage-calculator": () => import("./tools/percentage-calculator"),
};
