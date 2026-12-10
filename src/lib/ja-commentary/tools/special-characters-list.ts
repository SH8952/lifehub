import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "6つの分類、あわせて130個の文字",
      "paras": [
        "矢印20個、数学記号24個、通貨記号14個、括弧・句読点23個、星・図形24個、線・罫線25個が、分類ごとのカードに並んでいます。文字のマスをクリックすると、その1文字だけがクリップボードに入り、マスの上に「コピーしました！」と表示されます。表示は、約1秒で消えます。",
        "文字は、どれも画像ではなく、普通のテキストです。コピーしたものを貼り付ければ、メールや文書、SNSの投稿欄に、そのまま入ります。"
      ]
    },
    {
      "kind": "example",
      "title": "分類ごとの、先頭の文字と個数",
      "forceTitle": true,
      "rows": [
        [
          "矢印(20個)",
          "→ ← ↑ ↓ ↔ ↕ ⇒ ⇐ …"
        ],
        [
          "数学記号(24個)",
          "± × ÷ ≠ ≈ ≤ ≥ ∞ …"
        ],
        [
          "通貨記号(14個)",
          "₩ $ € £ ¥ ¢ ₹ ₽ …"
        ],
        [
          "括弧・句読点(23個)",
          "「 」 『 』 【 】 〈 〉 …"
        ],
        [
          "星・図形(24個)",
          "★ ☆ ✦ ✧ ✩ ✪ ✫ ✬ …"
        ],
        [
          "線・罫線(25個)",
          "─ ━ │ ┃ ┌ ┐ └ ┘ …"
        ]
      ]
    },
    {
      "kind": "caution",
      "title": "罫線の数と、文字の見え方",
      "paras": [
        "Wikipediaによると、Unicodeの罫線ブロック(Box Drawing)は、U+2500〜U+257Fの128文字です。このツールの「線・罫線」には、そのうち20個(─ ━ │ ┃ ┌ ┐ └ ┘ ├ ┤ ┬ ┴ ┼ ═ ║ ╔ ╗ ╚ ╝ ╬)と、▪ ▫ ░ ▒ ▓ の5個が入っています。矢印も同じで、Unicodeの矢印ブロックはU+2190〜U+21FFの112文字ありますが、ここに載せているのは、よく使うものを選んだ20個です。",
        "文字の見た目は、使っているフォントによって変わります。表示されない場合は、□のような代わりの記号になることがあるので、貼り付けた先で、確かめてください。"
      ]
    }
  ],
  "sources": [
    {
      "label": "Box-drawing characters — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Box-drawing_characters",
      "note": "UnicodeのBox Drawingブロックが128文字で、範囲がU+2500〜U+257Fであるという説明"
    },
    {
      "label": "Arrows (Unicode block) — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Arrows_(Unicode_block)",
      "note": "矢印ブロックの範囲がU+2190〜U+21FFで、112個のコードポイントがあるという説明"
    }
  ]
};

export default c;
