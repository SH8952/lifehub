import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "影の形を、スライダーで決めて、CSSにします",
      "paras": [
        "5つのスライダーと、色、内側の影のチェックで、box-shadowを調整します。プレビューで確かめながら、「コードをコピー」を押すと、「box-shadow: 4px 4px 10px 0px rgba(0, 0, 0, 0.25);」のようなコードがコピーされます。",
        "色は、HEXで選びますが、コードの中では、透明度と合わせて、rgba(…)に変換されます。"
      ]
    },
    {
      "kind": "example",
      "title": "スライダーの範囲と、初期値",
      "forceTitle": true,
      "rows": [
        [
          "横のずれ(X)",
          "−50〜50px(初期値4)。マイナスは、左へずれる"
        ],
        [
          "縦のずれ(Y)",
          "−50〜50px(初期値4)。マイナスは、上へずれる"
        ],
        [
          "ぼかし",
          "0〜100px(初期値10)"
        ],
        [
          "広がり",
          "−50〜50px(初期値0)。マイナスは、影が小さくなる"
        ],
        [
          "透明度",
          "0〜1(初期値0.25、0.01刻み)"
        ],
        [
          "色",
          "初期値は黒(#000000)"
        ]
      ]
    },
    {
      "kind": "caution",
      "title": "覚えておきたいこと",
      "items": [
        {
          "t": "内側の影",
          "d": "チェックをオンにすると、先頭に inset が付き、要素の内側に影ができます。"
        },
        {
          "t": "影は、1つだけ",
          "d": "影を何枚も重ねたいときは、できたコードを、カンマでつないで、手で書き足してください。"
        },
        {
          "t": "ぼかしがマイナスにならない理由",
          "d": "MDNによると、ぼかしの値は、マイナスにできません。このツールのスライダーも、0から始まります。"
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "box-shadow — MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-shadow",
      "note": "横・縦のずれ、ぼかし、広がり、色、insetの並びと、ぼかしがマイナスにならず、広がりがマイナスだと影が縮むという説明"
    }
  ]
};

export default c;
