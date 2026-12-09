import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "古い写真の、茶色い色合いにします",
      "paras": [
        "セピアは、赤みがかった茶色のことで、古い写真の色合いとして知られています。名前は、コウイカというイカの仲間の墨からつくった顔料に由来します。写真の世界には、白黒の印画紙を茶色に変える「セピア調色」という処理があり、いまでは古い写真の雰囲気そのものを指す言葉として使われます。",
        "このツールは、ブラウザのキャンバスフィルターのsepiaを、強さ100%(最大)でかけます。調整用のスライダーはなく、画像を読み込むと、画像全体がすぐにセピア調になって、そのまま保存できます。"
      ]
    },
    {
      "kind": "example",
      "title": "画像の種類による見え方",
      "items": [
        {
          "t": "人物の写真",
          "d": "肌や背景が、やわらかい茶色にまとまり、懐かしい雰囲気になります。"
        },
        {
          "t": "風景の写真",
          "d": "空や緑の色の違いが小さくなり、明るさの差が目立つようになります。"
        },
        {
          "t": "もともと白黒の写真",
          "d": "明るさの差はそのままで、茶色味だけが加わります。"
        },
        {
          "t": "色の多いイラストやロゴ",
          "d": "色が茶色の濃淡にまとまるため、元の色の区別がつきにくくなります。"
        }
      ]
    },
    {
      "kind": "caution",
      "title": "強さを変えたいときは",
      "paras": [
        "強さは100%で固定です。弱めたり、画像の一部だけにかけたりすることはできません。色味を少しだけ残したい場合は、元の画像と並べて見比べるなどして、使い分けてください。保存されるファイルは、元がJPEGならjpg、PNGならpng、WebPならwebpです。",
        "キャンバスフィルターは、ブラウザの機能に頼っています。MDNは、この機能が広く使われているすべてのブラウザで動くわけではない、と注記しています。結果が元の画像と変わらないときは、別のブラウザで試してみてください。"
      ]
    },
    {
      "kind": "usecase",
      "title": "向いている場面",
      "paras": [
        "家族写真や旅行の写真に、古いアルバムのような味を出したいときに向いています。ブログのアイキャッチや、レトロな雰囲気のイベントの告知など、画像に統一感をもたせたい場面でも使えます。"
      ]
    }
  ],
  "sources": [
    {
      "label": "Sepia (color) — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Sepia_(color)",
      "note": "コウイカの墨からつくる顔料に由来する名前であることと、セピア調色が白黒の印画を茶色に変える処理であるという説明"
    },
    {
      "label": "sepia() — MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/sepia",
      "note": "100%で完全なセピア、0%で変化なしという説明"
    },
    {
      "label": "CanvasRenderingContext2D.filter — MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/filter",
      "note": "blur()・brightness()・contrast()・invert()・sepia()などのフィルター関数を指定できること、および広く使われているすべてのブラウザで動くわけではないという注記"
    }
  ]
};

export default c;
