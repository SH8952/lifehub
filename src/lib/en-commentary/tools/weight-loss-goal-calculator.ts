import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      title: "Turning a weight gap into a calorie number",
      forceTitle: true,
      paras: [
        "This calculator uses the common rule of thumb that 1 kg of body fat is worth roughly 7,700 kcal. It subtracts your target weight from your current weight, multiplies that gap by 7,700 to get the total energy deficit you would need, and then divides by your weekly loss goal to estimate how many weeks the plan takes. The daily deficit shown is that same total spread across every day of the estimated period.",
        "Because of how the pieces fit together, the deficit scales directly with speed. Double the weekly goal and the time needed is cut in half while the daily deficit doubles. If your target weight is equal to or higher than your current weight, the tool simply tells you that you have already reached the goal instead of showing a plan.",
      ],
    },
    {
      kind: "example",
      title: "Example: 75 kg down to 68 kg (a 7 kg gap)",
      forceTitle: true,
      rows: [
        ["0.25 kg per week", "28.0 weeks, about 275 kcal deficit per day"],
        ["0.5 kg per week", "14.0 weeks, about 550 kcal deficit per day"],
        ["0.75 kg per week", "9.3 weeks, about 825 kcal deficit per day"],
        ["1.0 kg per week", "7.0 weeks, about 1,100 kcal deficit per day"],
      ],
      note: "A handy shortcut: the daily deficit is almost exactly the weekly loss rate multiplied by 1,100 (7,700 ÷ 7). The table shows what the formula returns for each pace; it is not a recommendation for any particular speed.",
    },
    {
      kind: "caution",
      title: "What the number can and cannot tell you",
      forceTitle: true,
      items: [
        {
          t: "7,700 kcal per kilogram is an approximation.",
          d: "Body weight is a mix of water, muscle, glycogen and fat, and the body adjusts how much energy it burns as intake drops. Real progress is rarely a straight line, so the calculated timeline is a planning aid, not a prediction.",
        },
        {
          t: "The deficit is not a meal plan.",
          d: "The calorie figure is simply the output of the formula. It does not tell you how much to eat. Compare it with an estimate of your daily energy use (for example from a TDEE or BMR calculator) and check that the deficit is not unreasonably large for your body.",
        },
        {
          t: "Check the target itself.",
          d: "Make sure your target weight is sensible for your height, for example by looking at your BMI range. If you have a medical condition or take medication, talk to a doctor or registered dietitian before changing your diet.",
        },
        {
          t: "Metric units only.",
          d: "Weights and the weekly goal are entered in kilograms. To convert pounds, divide by 2.2046 first (for example, 165 lb is about 74.8 kg).",
        },
      ],
    },
    {
      kind: "usecase",
      title: "Practical ways to use it",
      forceTitle: true,
      items: [
        { d: "Compare several weekly paces side by side to choose a realistic timeline before you set a date, such as a holiday or event." },
        { d: "Pair the daily deficit with your estimated daily energy use to see whether a plan looks gentle or aggressive." },
        { d: "Enter an intermediate target weight to split a long goal into shorter milestones, each with its own timeframe." },
      ],
    },
  ],
  sources: [
    {
      label: "CDC — Steps for Losing Weight",
      url: "https://www.cdc.gov/healthy-weight-growth/losing-weight/index.html",
      note: "Guidance that people who lose weight gradually, about 1 to 2 pounds (roughly 0.5 to 0.9 kg) a week, are more likely to keep it off",
    },
  ],
};

export default c;
