import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      title: "Two calculators on one page",
      forceTitle: true,
      paras: [
        "Use the tabs at the top to switch between Drink Dilution and Coffee Ratio. The dilution tab takes the original ABV, the original volume and the ABV you want, and returns how much water to add and the final total volume. The coffee tab takes the weight of your grounds and a brew ratio and returns the amount of water you need.",
        "The dilution formula is final volume = original volume × original ABV ÷ target ABV, and the water to add is the final volume minus the original volume, rounded to the nearest millilitre. If the target ABV is equal to or higher than the original, plain water cannot get you there, and the tool shows a message instead of a result. For coffee, water = grams of coffee × the ratio's water number, rounded to the nearest millilitre.",
      ],
    },
    {
      kind: "example",
      title: "Dilution examples",
      forceTitle: true,
      rows: [
        ["40% × 500 ml, target 20%", "Add 500 ml water, final volume 1,000 ml"],
        ["37% × 360 ml, target 15%", "Add 528 ml water, final volume 888 ml"],
        ["25% × 720 ml, target 12%", "Add 780 ml water, final volume 1,500 ml"],
        ["96% × 100 ml, target 40%", "Add 140 ml water, final volume 240 ml"],
      ],
      note: "The math assumes the volumes simply add up. In reality, mixing alcohol and water shrinks the total volume slightly (Wikipedia notes that 50 ml of alcohol plus 50 ml of water does not make a full 100 ml), so the true ABV can differ a little from the calculated one.",
    },
    {
      kind: "usecase",
      title: "Coffee ratio presets",
      forceTitle: true,
      items: [
        { t: "Pour-over 1:15.", d: "20 g of coffee gives 300 ml of water. 15.5 g gives 232.5 ml, shown as 233 ml." },
        { t: "Strong pour-over 1:12.", d: "20 g of coffee gives 240 ml of water." },
        { t: "French press 1:15.", d: "20 g of coffee gives 300 ml of water." },
        { t: "Espresso 1:2.", d: "20 g of coffee gives 40 ml of liquid." },
        { t: "Cold brew 1:8.", d: "20 g of coffee gives 160 ml of water." },
        { t: "A note on the ratios.", d: "According to Wikipedia's coffee preparation article, preferred water-to-coffee ratios by weight commonly fall around 15 to 18 parts water per part coffee, and a standard espresso is about 1:2. Treat the presets as starting points and adjust to taste. A grounds amount of 0 or less returns no result." },
      ],
    },
    {
      kind: "caution",
      title: "Safety and accuracy notes",
      forceTitle: true,
      items: [
        { t: "Millilitres of water are treated as grams.", d: "For brewing this is accurate enough, but if you weigh your water, 1 ml is about 1 g at room temperature." },
        { t: "The ABV result is an estimate.", d: "Labelled strengths and measurement methods vary, and the volume contraction mentioned above means the finished drink may be slightly stronger than calculated." },
        { t: "Local laws and age limits still apply.", d: "This tool does only arithmetic. It says nothing about legal limits, safety or how any drink should be consumed." },
      ],
    },
  ],
  sources: [
    {
      label: "Alcohol by volume — Wikipedia",
      url: "https://en.wikipedia.org/wiki/Alcohol_by_volume",
      note: "Explains that mixing liquids of different strength changes the total volume, so 50 ml of alcohol and 50 ml of water do not make exactly 100 ml",
    },
    {
      label: "Coffee preparation — Wikipedia",
      url: "https://en.wikipedia.org/wiki/Coffee_preparation",
      note: "Describes preferred water-to-coffee ratios of about 15 to 18 to 1 by weight and the 1:2 standard for espresso",
    },
  ],
};

export default c;
