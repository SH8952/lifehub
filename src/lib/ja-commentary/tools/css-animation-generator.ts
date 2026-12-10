import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "5種類の動きから選んで、そのまま使えるコードを作ります",
      "paras": [
        "バウンス、フェード、回転、パルス、シェイクの5種類から動きを選び、持続時間(0.2〜5秒、初期値1.5秒)と、無限ループのオンオフを決めます。プレビューの四角が、その場で動き、下には、@keyframesと、それを呼び出す .element のコードが、ひとまとまりで表示されます。",
        "コードの中の easing は、ease-in-out で固定です。無限ループをオフにすると、回数が1回になり、「animation: shake 1.5s ease-in-out 1;」のように出力されます。"
      ]
    },
    {
      "kind": "example",
      "title": "それぞれの動きの中身",
      "forceTitle": true,
      "rows": [
        [
          "バウンス(bounce)",
          "上へ20px動いて、戻る"
        ],
        [
          "フェード(fade)",
          "透明度が1から0.2まで下がって、戻る"
        ],
        [
          "回転(spin)",
          "0度から360度まで、1周する"
        ],
        [
          "パルス(pulse)",
          "1.15倍に拡大して、戻る"
        ],
        [
          "シェイク(shake)",
          "左へ8px、右へ8pxと、横に揺れる"
        ]
      ]
    },
    {
      "kind": "usecase",
      "title": "コードの使い方",
      "paras": [
        "表示されたコードを、CSSファイルにコピーして、動かしたい要素に、class=\"element\" を付ければ、動き始めます。MDNによると、@keyframes は、名前をつけて動きの途中の状態を決めるもので、その名前を animation-name で呼び出すことで、動きと結びつきます。名前は、大文字と小文字が区別されるので、コピーしたまま使うのが安全です。",
        "動きを変えるのは、transformとopacityだけなので、ページの表示への負担は、比較的小さな作りです。"
      ]
    }
  ],
  "sources": [
    {
      "label": "@keyframes — MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@keyframes",
      "note": "@keyframesが動きの途中の状態を定め、animation-nameで名前を呼び出して結びつけるという説明"
    }
  ]
};

export default c;
