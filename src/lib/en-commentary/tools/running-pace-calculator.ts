import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      title: "Pace, and how race times are predicted",
      forceTitle: true,
      paras: [
        "Enter the distance you ran and how long it took, and the calculator works out your average time per kilometre, shown as minutes and seconds. You can choose kilometres or miles for the distance. Whichever you pick, the result shows both pace per kilometre and pace per mile, using 1 mile = 1.60934 km. The default input is 5 km in 25 minutes.",
        "The table below the pace estimates your finish time at 5K, 10K, half marathon (21.1 km) and marathon (42.2 km), assuming the same level of effort. It uses the Riegel formula: new time = known time × (new distance ÷ known distance) raised to the power 1.06. The exponent is slightly above 1, which builds in the usual tendency for average speed to drop a little as the distance gets longer.",
      ],
    },
    {
      kind: "example",
      title: "Worked examples",
      forceTitle: true,
      rows: [
        ["5 km in 25:00", "Pace 5:00 per km (8:03 per mile)"],
        ["Predicted 10K from that run", "52:07"],
        ["Predicted half marathon", "1:55:01"],
        ["Predicted marathon", "3:59:48"],
        ["10 km in 50:00", "Predicted 5K 23:59 · half marathon 1:50:20 · marathon 3:50:02"],
        ["10 km in 55:00", "Predicted 5K 26:23 · half marathon 2:01:22 · marathon 4:13:03"],
      ],
      note: "If you simply held the same pace, a 25-minute 5K would become exactly 50 minutes over 10 km. The Riegel formula returns 52:07 instead, which is the extra slowdown it builds in for the longer distance.",
    },
    {
      kind: "caution",
      title: "How far to trust a prediction",
      forceTitle: true,
      items: [
        {
          t: "The bigger the jump in distance, the bigger the possible error.",
          d: "Riegel's formula is meant for endurance efforts lasting from a few minutes up to a few hours (roughly 3.5 to 230 minutes). Predicting a marathon from a short 1 km or 2 km effort can be far off.",
        },
        {
          t: "Training, course and weather are not in the formula.",
          d: "Weekly mileage, hills, heat, wind and how you feel on the day all change real race times. Use the predictions as a reference line when setting goals, not as a promise.",
        },
        {
          t: "Fill in hours, minutes and seconds with numbers.",
          d: "If the distance is empty or zero, no result is shown. Minutes and seconds should stay within 0 to 59.",
        },
      ],
    },
    {
      kind: "usecase",
      title: "Handy situations",
      forceTitle: true,
      items: [
        { d: "You know your finish time from a race or treadmill session but no running app tracked your pace." },
        { d: "You want a rough half marathon goal based on a recent 10K result to anchor a training plan." },
        { d: "You are looking at a race that lists distances in miles and want the pace per kilometre (or the other way around)." },
      ],
    },
  ],
  sources: [
    {
      label: "Peter Riegel — Wikipedia",
      url: "https://en.wikipedia.org/wiki/Peter_Riegel",
      note: "Describes the Riegel formula for predicting race times at another distance, intended for endurance efforts of roughly 3.5 to 230 minutes",
    },
  ],
};

export default c;
