import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      title: "The score is just a number built from two date strings",
      forceTitle: true,
      paras: [
        "When you pick two birthdates, the calculator sorts the two date strings, joins them into one piece of text, converts that text into a single number with a simple hash, and takes the remainder after dividing by 101. That gives a score from 0 to 100.",
        "Because the dates are sorted first, swapping the first and second birthdate gives exactly the same score, and the same pair of dates always returns the same result whenever you calculate it. The score then falls into one of four bands (90 and above, 70 and above, 50 and above, and below 50), and a short message for that band is shown with it.",
      ],
    },
    {
      kind: "example",
      title: "Real values from the calculator",
      forceTitle: true,
      rows: [
        ["1990-03-15 and 1992-07-21", "6 (swapping the two boxes still gives 6)"],
        ["2000-01-01 and 2000-01-01", "34"],
        ["1988-11-05 and 1991-02-14", "21"],
        ["1995-05-05 and 1995-05-06", "92"],
      ],
      note: "The last two dates differ by only one day and score 92, while two identical dates score 34. Closer or identical dates do not earn higher scores, which shows what kind of calculation this is.",
    },
    {
      kind: "caution",
      title: "Keep this in perspective",
      forceTitle: true,
      items: [
        {
          t: "It has nothing to do with astrology.",
          d: "The result is produced by scrambling the numbers in the two dates. No zodiac sign, Chinese zodiac or other fortune-telling system is used, and the name compatibility tool uses different inputs and a different calculation, so the two will not match.",
        },
        {
          t: "A low score means nothing about a relationship.",
          d: "A 6 does not mean two people are a bad match and a 92 does not mean they are a great one. Treat it as a conversation starter built around birthdays.",
        },
        {
          t: "Your dates stay in your browser.",
          d: "The calculation runs entirely on your device. The dates are not sent to a server and the result is not stored.",
        },
      ],
    },
    {
      kind: "usecase",
      title: "Where it fits",
      forceTitle: true,
      items: [
        { d: "At a gathering with friends or family, when everyone wants to compare scores for fun." },
        { d: "When you want a light, low-pressure way to start a conversation with a partner or coworker." },
        { d: "Because the same input always gives the same result, you can use it to make a guess-the-score quiz." },
      ],
    },
  ],
};

export default c;
