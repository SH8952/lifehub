import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "SVGのコードを、決めた大きさのPNGにします",
      "paras": [
        "SVGは、点や線、図形の情報を、テキスト(XML)で書いて、画像を表す形式です。どれだけ拡大しても画質が落ちないのが特徴で、ロゴやアイコンによく使われます。いっぽうで、SNSや入稿フォームには、SVGを受けつけず、PNGなどのピクセルの画像だけを求めるものがあります。このツールは、そうした場面のために、SVGをPNGに変えます。",
        "画面のテキスト欄に、SVGのコードを貼るか、SVGファイルを選んで読み込みます。初期状態には、紫の円のサンプルが入っています。出力する幅と高さは、1〜4000ピクセルの範囲で、初期値は200×200です。「変換」を押すと、その大きさのキャンバスにSVGを描いて、PNGとして取り出し、画面に表示します。converted.png としてダウンロードできます。"
      ]
    },
    {
      "kind": "example",
      "title": "入力の例と、できあがるPNG",
      "items": [
        {
          "t": "初期のサンプル",
          "d": "width=\"200\" height=\"200\" の円。そのまま変換すると、200×200のPNGになります。"
        },
        {
          "t": "viewBoxだけを持つSVG",
          "d": "width と height がなく、viewBox だけのSVGでも、指定した大きさのPNGに変換できます(300×150で確認しました)。"
        },
        {
          "t": "大きなPNGがほしいとき",
          "d": "幅と高さを、たとえば1000にすると、細部までなめらかな1000×1000のPNGができます。SVGは、大きくしても、ぼやけません。"
        }
      ]
    },
    {
      "kind": "caution",
      "title": "変換できないとき・仕上がりが違うとき",
      "items": [
        {
          "t": "xmlns の指定が必要です",
          "d": "<svg xmlns=\"http://www.w3.org/2000/svg\" …> のように、名前空間を指定していないSVGは、画像として読み込めず、PNGが作られません。"
        },
        {
          "t": "背景は、透明のままです",
          "d": "塗りつぶしの指定がない部分は、透明のまま保存されます。白い背景がほしいときは、SVGの中に、背景の四角形を入れてください。"
        },
        {
          "t": "元の縦横比と違う大きさを入れたとき",
          "d": "図形が引き伸ばされたり、余白ができたりすることがあります。ダウンロードする前に、表示されたPNGを見て確かめてください。"
        },
        {
          "t": "外部の画像やフォントを参照するSVGは、表示されないことがあります",
          "d": "画像として読み込まれたSVGは、外部のファイルを読み込まないのがふつうです。必要な画像は、SVGの中に埋め込んでから変換してください。"
        }
      ]
    },
    {
      "kind": "usecase",
      "title": "向いている使い方",
      "paras": [
        "ロゴやアイコンを、SNSのプロフィールや、PNGしか受けつけない入稿フォームに使いたいときに向いています。デザインツールで書き出したSVGのコードを、そのまま貼って、必要な大きさで取り出せます。"
      ]
    }
  ],
  "sources": [
    {
      "label": "Scalable Vector Graphics — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Scalable_Vector_Graphics",
      "note": "XMLベースのベクター画像形式で、品質を落とさずに拡大縮小できるという説明"
    },
    {
      "label": "HTMLCanvasElement.toDataURL() — MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toDataURL",
      "note": "形式を指定しないとPNGになるという説明"
    }
  ]
};

export default c;
