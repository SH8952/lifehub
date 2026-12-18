import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      title: "The simple linear method behind the numbers",
      forceTitle: true,
      paras: [
        "You enter the payment amount, choose the number of installment months, and type in a monthly fee rate. The calculator multiplies the full amount by the rate and by the number of months to get the total fee: total fee = amount × monthly rate × months ÷ 100. Total payment is the amount plus that fee, and the monthly payment is the total payment divided by the number of months. The month choices run from 2 to 24, and results are rounded to whole numbers on screen.",
        "Because the fee is charged on the whole amount for every month, the result behaves like a flat fee: it grows in direct proportion to both the rate and the length of the plan. A 1.5% monthly rate over 12 months, for instance, always adds 18% of the purchase price.",
      ],
    },
    {
      kind: "example",
      title: "Worked examples",
      forceTitle: true,
      rows: [
        ["3,000 over 3 months at 1.5%", "Fee 135 · total 3,135 · 1,045 a month"],
        ["1,000 over 6 months at 1.5%", "Fee 90 · total 1,090 · about 182 a month"],
        ["1,200 over 12 months at 1.2%", "Fee about 173 · total about 1,373 · about 114 a month"],
        ["1,000 over 10 months at 0% (interest-free)", "Fee 0 · total 1,000 · 100 a month"],
      ],
      note: "Currency does not matter: the tool does arithmetic on plain numbers, so use whatever currency your card statement is in. The default rate of 1.5% is only a placeholder, so replace it with the rate your issuer quotes.",
    },
    {
      kind: "caution",
      title: "Why this is an approximation",
      forceTitle: true,
      items: [
        {
          t: "Real issuers often charge on the remaining balance.",
          d: "If the fee were charged on the declining balance with equal monthly principal payments, the same 1,000 over 12 months at 1.5% a month would cost about 97.5 in fees (1.5% of the average outstanding balance each month) compared with 180 under this calculator's flat method. So this tool tends to overstate the cost in that situation, and your statement is the final word.",
        },
        {
          t: "Rates differ by card, term and merchant.",
          d: "Longer terms usually carry different rates, and some installment plans are interest-free at certain merchants. Always enter the rate your issuer actually quotes for the term you chose.",
        },
        {
          t: "Other charges are not included.",
          d: "Annual fees, late-payment penalties, foreign transaction charges or early-repayment rules are outside this calculation.",
        },
        {
          t: "A rate of 0 is a valid input.",
          d: "Entering 0 gives the amount divided evenly across the months, which is how an interest-free plan works. A negative rate, an amount of 0 or fewer, or an empty field produces no result.",
        },
      ],
    },
    {
      kind: "usecase",
      title: "Practical ways to use it",
      forceTitle: true,
      items: [
        { d: "Before agreeing to an installment plan at checkout, see the total extra cost and the size of each payment." },
        { d: "Compare a short plan and a long plan for the same purchase by changing only the month count." },
        { d: "Check whether an interest-free offer really is free by entering 0, then compare it with the same purchase on a plan with a fee." },
      ],
    },
  ],
};

export default c;
