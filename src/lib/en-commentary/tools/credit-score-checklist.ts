import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      title: "A habits checklist, not a score calculator",
      forceTitle: true,
      paras: [
        "This page does not estimate your credit score. It lists ten habits that commonly influence how lenders and credit bureaus view you, and lets you tick the ones you already follow. A progress bar shows how many boxes are checked out of ten, and a reset button clears them all. Nothing is saved, so refreshing the page starts you over.",
        "The items fall into a few groups. Some are about paying on time and avoiding delinquency. Some are about how much of your available credit you use. Others cover how often you apply for new credit, how long your accounts have been open, which kinds of lenders you borrow from, and whether you review your own score regularly.",
      ],
    },
    {
      kind: "example",
      title: "How to read your checkmarks",
      forceTitle: true,
      rows: [
        ["10 of 10 checked", "You already follow every habit on the list. The page shows a congratulation message."],
        ["7 to 9 checked", "Most habits are in place. Look at the few unchecked items first, because they are the quickest gains."],
        ["4 to 6 checked", "A mixed picture. Start with on-time payment and card utilization, which come first on the list."],
        ["0 to 3 checked", "Plenty of room to improve. Pick one or two habits to build before tackling the rest."],
      ],
      note: "These bands are only a way to read the progress bar, not an official rating. The percentage shown is simply checked items divided by ten.",
    },
    {
      kind: "caution",
      title: "Know the limits of this list",
      forceTitle: true,
      items: [
        {
          t: "Scoring rules differ by country and bureau.",
          d: "Several items, including the references to first-tier and second-tier lenders, submitting non-financial payment records, and debt rehabilitation, reflect practices in South Korea's credit system. The FAQ on this page also uses KRW amounts. The general principles (pay on time, keep balances low, avoid unnecessary applications) apply widely, but the details do not transfer one-to-one to other countries.",
        },
        {
          t: "The 30% utilization figure is a rule of thumb.",
          d: "Keeping card balances well below your limits is widely advised, and 30% is a commonly quoted target. It is not a threshold set by any bureau, so lower is generally better.",
        },
        {
          t: "Checking your own score is usually harmless.",
          d: "Looking at your own score through an app is normally treated differently from a lender pulling your file when you apply for credit, but confirm how your own country and provider handle it.",
        },
        {
          t: "It is general guidance only.",
          d: "For decisions about restructuring debt or choosing between loans, speak to your lender or a qualified credit counselor.",
        },
      ],
    },
    {
      kind: "usecase",
      title: "When it is useful",
      forceTitle: true,
      items: [
        { d: "A quick yearly review of your credit habits before applying for a mortgage, auto loan or new card." },
        { d: "Building a short to-do list after you check your score and want to know where to improve first." },
        { d: "Sharing the checklist with a family member who is just starting to use credit." },
      ],
    },
  ],
  sources: [
    {
      label: "CFPB — What is a credit score?",
      url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-credit-score-en-315/",
      note: "Lists payment history, credit utilization, length of credit history and credit inquiries among the factors that affect a score",
    },
  ],
};

export default c;
