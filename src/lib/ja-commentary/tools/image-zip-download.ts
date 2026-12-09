import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "1枚の画像から、6通りの仕上がりをまとめて作ります",
      "forceTitle": true,
      "paras": [
        "1枚の画像から、最大6種類の加工結果を作り、ZIPファイルにして、1回でダウンロードするツールです。ZIPは、複数のファイルをひとつにまとめて、情報を失わない圧縮で小さくするファイル形式で、このツールでは、fflateというライブラリを使って、ブラウザの中で作成します。",
        "6種類は、元の画像(original)、白黒(grayscale)、セピア(sepia)、色の反転(negative)、ぼかし(blur)、明るく(bright)です。初期状態では、はじめの4つにチェックが入っていて、ぼかしと明るくは、必要なときにチェックを入れます。ひとつも選ばないと、ダウンロードボタンは押せません。"
      ]
    },
    {
      "kind": "example",
      "title": "ZIPの中身と、かかる加工",
      "forceTitle": true,
      "rows": [
        [
          "original.jpg",
          "加工なし(初期でON)"
        ],
        [
          "grayscale.jpg",
          "白黒 100%(初期でON)"
        ],
        [
          "sepia.jpg",
          "セピア 100%(初期でON)"
        ],
        [
          "negative.jpg",
          "色の反転 100%(初期でON)"
        ],
        [
          "blur.jpg",
          "ぼかし 半径6ピクセル(初期はOFF)"
        ],
        [
          "bright.jpg",
          "明るさ 140%(初期はOFF)"
        ]
      ],
      "note": "ZIPの名前は image-variants.zip で、中のファイル名は、すべてこの英語表記に固定されています。"
    },
    {
      "kind": "caution",
      "title": "保存前に知っておきたい点",
      "forceTitle": true,
      "items": [
        {
          "t": "中身はすべてJPEG(品質0.9)です",
          "d": "元がPNGやWebPでも、ZIPに入るのはJPEGです。JPEGは透明を表せないため、透明だった部分は黒く変わります。透明な背景のロゴなどでは、この点にご注意ください。"
        },
        {
          "t": "original.jpgも、保存し直したものです",
          "d": "「元の画像」は、元のファイルをそのままコピーしたものではなく、JPEGとして保存し直したものです。わずかに画質が変わるため、元のファイルは別に残してください。"
        },
        {
          "t": "大きな画像ほど、準備に時間がかかります",
          "d": "チェックした種類を、ひとつずつ順に作ります。選ぶ数が多い、あるいは画像が大きいと、準備中の状態がしばらく続きます。"
        },
        {
          "t": "加工の強さは選べません",
          "d": "各フィルターの強さは固定です。強さを調整したいときは、同じサイトの、個別のフィルターのツールを使ってください。"
        }
      ]
    },
    {
      "kind": "usecase",
      "title": "こんな使い方に",
      "forceTitle": true,
      "items": [
        {
          "d": "同じ写真に、フィルターをかけた雰囲気をまとめて見比べて、どれが合うかを選びたいとき。"
        },
        {
          "d": "SNSやブログの投稿用に、同じ写真の色違いのバージョンを、一度に用意したいとき。"
        },
        {
          "d": "デザインの素材として、1枚の画像からバリエーションを複数つくり、あとで選びたいとき。"
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "ZIP (file format) — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/ZIP_(file_format)",
      "note": "ZIPが、1つ以上のファイルをまとめて、可逆圧縮できるアーカイブ形式であるという説明"
    },
    {
      "label": "CanvasRenderingContext2D.filter — MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/filter",
      "note": "blur()・brightness()・contrast()・invert()・sepia()などのフィルター関数を指定できること、および広く使われているすべてのブラウザで動くわけではないという注記"
    }
  ]
};

export default c;
