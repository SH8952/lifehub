import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      title: "Four calculations in one screen",
      forceTitle: true,
      items: [
        { t: "A is what percent of B?", d: "A ÷ B × 100. Use it to find, for example, what share of all test takers passed." },
        { t: "What is N% of B?", d: "B × N ÷ 100. Use it for a discount amount or a fixed share of a payment." },
        { t: "Percentage change from A to B", d: "(B − A) ÷ A × 100. A positive result is an increase and a negative one a decrease, and the tool labels it for you." },
        { t: "Reverse total", d: "A × 100 ÷ N. If you know a part (A) and the percentage it represents (N%), this finds the whole." },
      ],
    },
    {
      kind: "example",
      title: "Try it with numbers",
      forceTitle: true,
      rows: [
        ["35 is what percent of 140?", "25%"],
        ["What is 15% of 80,000?", "12,000"],
        ["What is 13% of 4,500,000?", "585,000"],
        ["Change from 100 to 120", "20% increase"],
        ["Change from 120 to 100", "about −16.6667% (a decrease)"],
        ["5,000 is 20% of what total?", "25,000"],
      ],
      note: "Notice that a 20% rise from 100 to 120 is not undone by a 20% drop. Going back from 120 to 100 is only about a 16.67% fall, because the base value changes.",
    },
    {
      kind: "caution",
      title: "Pitfalls to avoid",
      forceTitle: true,
      items: [
        {
          t: "Change is always measured from the first value (A).",
          d: "Swap A and B and the same two numbers give a different answer. From 100 to 50 is −50%, but from 50 to 100 is +100%.",
        },
        {
          t: "Percent and percentage points are different.",
          d: "If an interest rate rises from 3% to 4%, it has gone up by 1 percentage point, but as a percentage change it is up about 33.3333%. Entering 3 and 4 as A and B gives the second figure.",
        },
        {
          t: "Impossible divisions show a dash.",
          d: "If a calculation would divide by zero, such as B = 0 in the ratio mode, A = 0 in the change mode, or N = 0 in the reverse total, the result shows \"-\" instead of a number. Empty input boxes are treated as 0.",
        },
        {
          t: "Results show up to four decimals.",
          d: "1 divided by 3 appears as 33.3333%. Keep that rounding in mind if you use the result in further calculations.",
        },
        {
          t: "Inputs are shared between modes.",
          d: "Value A, Value B and Percent N use the same boxes in every mode, so when you switch calculations, check that old numbers are not still sitting there.",
        },
      ],
    },
    {
      kind: "usecase",
      title: "Everyday uses",
      forceTitle: true,
      items: [
        { d: "Shopping: work out a 30% discount, or what percent of the original price you pay after a sale." },
        { d: "Comparing last year's sales with this year's, or a pay raise with inflation, using the percentage change mode." },
        { d: "Working backwards from a known tax amount and tax rate to the full price. For fixed rates such as VAT, a dedicated VAT calculator can be quicker." },
      ],
    },
  ],
  sources: [
    {
      label: "Percentage — Wikipedia",
      url: "https://en.wikipedia.org/wiki/Percentage",
      note: "Explains the percent as a ratio out of 100 (for example, 45% equals 0.45)",
    },
  ],
};

export default c;
