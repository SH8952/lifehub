import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "PDFの「中身を開かずに」わかる情報を、ひと目で",
      "forceTitle": true,
      "paras": [
        "PDFを選ぶと、ファイルの名前、ファイル容量、総ページ数、1ページあたりの平均容量、最初のページの大きさ、タイトル、作成者、作成したアプリの名前を、一覧で表示します。「情報をコピー」を押すと、同じ内容が、1行ずつのテキストとしてコピーされます。"
      ]
    },
    {
      "kind": "example",
      "title": "表示される項目と、数字の出し方",
      "forceTitle": true,
      "rows": [
        [
          "ファイル容量",
          "1,024を単位にして、B・KB(小数1桁)・MB(小数2桁)で表示"
        ],
        [
          "1ページあたりの平均容量",
          "ファイル容量を総ページ数で割った値(4ページで2.8KBなら約707B)"
        ],
        [
          "最初のページの大きさ",
          "PDFの内部の単位ポイント(pt)と、ミリメートルの両方。A4は「595 x 842 pt (210 x 296.9 mm)」と表示"
        ],
        [
          "タイトル・作成者・作成アプリ",
          "PDFに書かれていなければ「(なし)」と表示"
        ]
      ],
      "note": "1ポイントは、DTPで使われるポイントでは1/72インチです(Wikipediaによる)。ミリメートルへの換算は、1ポイントを0.3527ミリとして計算するため、A4の高さは297.0ではなく296.9と表示されます。"
    },
    {
      "kind": "caution",
      "title": "見方で気をつけること",
      "paras": [
        "ページの大きさは、最初のページだけです。ほとんどのPDFは全ページが同じ大きさですが、ページごとに大きさの違うPDFでも、表示されるのは1ページ目の値です。用紙のA4は210×297ミリ、USレターは8.5×11インチ(約216×279ミリ)で、国や地域によって使われる用紙が違います(Wikipediaによる)。",
        "また、パスワードで開くPDFは、読み込めず、何も表示されません。"
      ]
    }
  ],
  "sources": [
    {
      "label": "Paper size — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Paper_size",
      "note": "A4が210×297mm、USレターが8.5×11インチ(約216×279mm)で、北米以外の多くの国がISO 216に従うという説明"
    },
    {
      "label": "Point (typography) — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Point_(typography)",
      "note": "DTPやPostScriptのポイントは1/72インチ(約0.3527mm)であるという説明"
    }
  ]
};

export default c;
