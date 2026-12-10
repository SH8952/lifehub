import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "2色のグラデーションを、CSSのコードにします",
      "paras": [
        "タイプ(線形・円形)を選び、2つの色を決めて、線形のときは角度(0〜360度)も動かすと、プレビューが変わり、そのままコピーして使えるコードが出ます。初期値は、角度90度、色1が#6366F1、色2が#EC4899です。",
        "コードは、「background: linear-gradient(90deg, #6366F1, #EC4899);」の形です。円形のときは、「background: radial-gradient(circle, #6366F1, #EC4899);」になり、角度は使われません。"
      ]
    },
    {
      "kind": "example",
      "title": "角度と、色が変わる向き",
      "forceTitle": true,
      "rows": [
        [
          "0度",
          "下から上へ(色1が下、色2が上)"
        ],
        [
          "90度(初期値)",
          "左から右へ"
        ],
        [
          "180度",
          "上から下へ"
        ],
        [
          "270度",
          "右から左へ"
        ]
      ],
      "note": "MDNによると、0degは「上へ向かう」向きで、角度は時計回りに増えます。90degは「右へ」です。角度を指定しないときの向きは、「下へ」です。"
    },
    {
      "kind": "caution",
      "title": "このツールで作れないもの",
      "items": [
        {
          "d": "3色以上のグラデーションは、作れません。2色だけです。"
        },
        {
          "d": "色が切り替わる位置(「40%」のような指定)は、決められません。2色が、均等に変化します。"
        },
        {
          "d": "円形は、円の形で、中心から広がるものだけです。"
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "linear-gradient() — MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/linear-gradient",
      "note": "0degが上、90degが右を指し、角度を省略すると下向きになるという説明"
    }
  ]
};

export default c;
