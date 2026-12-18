import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      title: "A Korean payslip, line by line",
      forceTitle: true,
      paras: [
        "This calculator is built for South Korean payroll, and every amount is in Korean won (KRW). It follows the structure of a Korean payslip. First it subtracts your monthly tax-free allowance from your gross monthly pay to get the taxable amount. It then applies the employee share of National Pension, Health Insurance, Long-Term Care Insurance and Employment Insurance, adds an approximate income tax and the 10% local income tax on top of it, and subtracts the total deductions from your gross pay to give the net amount.",
        "If you enter an annual salary, the tool divides it by 12 and works from the monthly figure. One-off items such as performance bonuses or a year-end tax settlement refund are not included, so the total you receive over a year can differ from twelve times the monthly result.",
      ],
    },
    {
      kind: "example",
      title: "Comparing 36 million and 60 million KRW a year",
      forceTitle: true,
      rows: [
        ["Gross monthly / taxable", "3,000,000 / 2,800,000 · 5,000,000 / 4,800,000"],
        ["National Pension", "133,000 · 228,000"],
        ["Health + Long-Term Care", "113,887 · 195,234"],
        ["Employment Insurance", "25,200 · 43,200"],
        ["Income tax + local income tax", "61,600 · 264,000"],
        ["Total deductions", "333,687 · 730,434"],
        ["Net pay per month", "about 2,666,313 · about 4,269,566"],
      ],
      note: "Both columns use the default 200,000 KRW tax-free allowance and one person (yourself) as dependents. Annual pay is only about 1.67 times higher, but income tax rises more than fourfold because the taxable amount moves into a higher bracket. These figures come from this calculator's approximation, not from the official tax table.",
    },
    {
      kind: "caution",
      title: "Accuracy notes worth reading",
      forceTitle: true,
      items: [
        {
          t: "Income tax jumps at bracket edges.",
          d: "The tool uses one flat rate per bracket instead of the National Tax Service withholding table. As a result, a gross monthly pay of 3,199,999 KRW gives a net of about 2,842,478 KRW, while 3,200,000 KRW gives about 2,743,479 KRW, because the taxable amount crosses 3,000,000 KRW and the rate goes from 2% to 5%. Treat amounts near a bracket boundary as rough, and check your actual payslip for the exact figure.",
        },
        {
          t: "The dependents field includes you.",
          d: "Enter 1 for yourself alone. Each additional person lowers the calculated income tax by 5%, up to a 30% reduction. At 5,000,000 KRW a month, going from 1 to 3 people raises net pay by only about 26,400 KRW.",
        },
        {
          t: "The 200,000 KRW default is a meal allowance assumption.",
          d: "If you have no meal allowance, or other tax-free allowances, replace it with the tax-free total on your own payslip so the result lines up with reality.",
        },
        {
          t: "Rates and caps change over time.",
          d: "Social insurance rates and the National Pension income cap are revised periodically. The calculator uses figures for the second half of 2026, so older payslips may not match.",
        },
      ],
    },
  ],
};

export default c;
