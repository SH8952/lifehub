import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      title: "Two ways to work out a raise",
      forceTitle: true,
      paras: [
        "In rate mode the new salary is your current salary × (1 + raise rate ÷ 100). In target mode the calculator goes the other way: it subtracts your current salary from the target, divides by the current salary, and shows the implied raise rate, so you can see what percentage increase a specific number really is.",
        "Both modes also report the annual increase and a monthly increase. The monthly figure is simply the annual increase divided by 12, rounded to a whole number, and the implied rate is shown to two decimals. The tool does not apply any currency: it works with plain numbers, so enter amounts in whatever currency you are paid in. The starting values are 40,000,000 and 5%, which are only placeholders.",
      ],
    },
    {
      kind: "example",
      title: "Worked examples",
      forceTitle: true,
      rows: [
        ["40,000,000 with a 5% raise", "New salary 42,000,000 · +2,000,000 a year · +166,667 a month"],
        ["50,000,000 with a 3.5% raise", "New salary 51,750,000 · +1,750,000 a year · +145,833 a month"],
        ["60,000,000 with a 10% raise", "New salary 66,000,000 · +6,000,000 a year · +500,000 a month"],
        ["40,000,000 to a target of 45,000,000", "Implied raise 12.50% · +5,000,000 a year · +416,667 a month"],
        ["40,000,000 to a target of 42,000,000", "Implied raise 5.00%"],
      ],
      note: "The same percentages work at any scale. A 10% raise on 30,000 is +3,000 a year, or +250 a month.",
    },
    {
      kind: "caution",
      title: "Reading the result correctly",
      forceTitle: true,
      items: [
        {
          t: "Everything is pre-tax.",
          d: "Income tax and social contributions usually rise along with your pay, so the extra money that lands in your bank account is smaller than the figure shown, and the gap grows if the raise pushes you into a higher tax bracket.",
        },
        {
          t: "Monthly increase is a plain division by 12.",
          d: "Bonuses, commissions and allowances can be paid on different schedules, so your actual monthly pay change may not match the ÷12 figure.",
        },
        {
          t: "Raises are not the same as real purchasing power.",
          d: "If prices rise 3% in a year, a 3% raise only keeps you level. Compare your implied rate with inflation before calling it a real increase.",
        },
        {
          t: "Negative rates work as pay-cut scenarios.",
          d: "Entering a negative raise rate models a reduction. In target mode, a current salary of 0 cannot produce a meaningful implied rate.",
        },
      ],
    },
    {
      kind: "usecase",
      title: "When it is handy",
      forceTitle: true,
      items: [
        { d: "Before a salary negotiation, to compare what different percentage asks would mean in actual annual and monthly amounts." },
        { d: "When a new job offer arrives, to convert the offered figure into an implied percentage increase over your current pay." },
        { d: "To sanity-check yearly raise plans, such as a company announcing a flat percentage for everyone." },
      ],
    },
  ],
};

export default c;
