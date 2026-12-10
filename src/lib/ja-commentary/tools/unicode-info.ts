import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "1文字ずつ、コードの正体を調べます",
      "paras": [
        "文字を入力すると、1文字を1行として、表が作られます。列は、文字、コードポイント(U+3042 のような形)、10進数、UTF-8のバイト(16進数)、UTF-16のコードユニット、HTMLの数字参照(&#12354; のような形)の6つです。一度に調べられるのは、最大200文字までで、それ以降は、無視されます。"
      ]
    },
    {
      "kind": "example",
      "title": "「A」「あ」「🙂」の場合",
      "forceTitle": true,
      "rows": [
        [
          "A",
          "U+0041 / 65 / UTF-8は41(1バイト) / 0x0041 / &#65;"
        ],
        [
          "あ",
          "U+3042 / 12354 / UTF-8は E3 81 82(3バイト) / 0x3042 / &#12354;"
        ],
        [
          "🙂",
          "U+1F642 / 128578 / UTF-8は F0 9F 99 82(4バイト) / 0xD83D 0xDE42 / &#128578;"
        ]
      ],
      "note": "Wikipediaによると、UTF-8は、1つのコードポイントを、1〜4バイトで表します。U+FFFFより大きい文字は、UTF-16では、2つのコードユニット(サロゲートペア)になります。🙂の0xD83D 0xDE42が、その例です。"
    },
    {
      "kind": "caution",
      "title": "「見た目の1文字」と、「コードポイント1つ」は違います",
      "paras": [
        "このツールは、コードポイントごとに、行を分けます。そのため、👨‍👩‍👧 のように、複数の絵文字を、見えない結合用の文字(U+200D)でつないだものは、👨、U+200D、👩、U+200D、👧の5行に分かれます。同じように、アルファベットに、あとから付ける記号(結合文字)も、別の行になります。",
        "数字参照は、10進数の「&#数字;」の形だけです。16進数の「&#x…;」の形は、表示されません。"
      ]
    },
    {
      "kind": "usecase",
      "title": "こんな場面で",
      "items": [
        {
          "d": "文字化けの原因を調べるときに、問題の文字のバイトを、確かめたいとき。"
        },
        {
          "d": "見えない文字(U+200Dなど)が、文章の中に紛れていないかを、調べたいとき。"
        },
        {
          "d": "プログラムで使う、特定の文字のコード値を、知りたいとき。"
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "UTF-8 — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/UTF-8",
      "note": "UTF-8が1つのコードポイントを1〜4バイトで表すという説明"
    },
    {
      "label": "UTF-16 — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/UTF-16",
      "note": "U+FFFFを超える文字がサロゲートペア(2つの16ビット単位)で表されるという説明"
    },
    {
      "label": "Character encodings in HTML — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Character_encodings_in_HTML",
      "note": "&#nnnn; の数字参照がUnicodeのコードポイントを指すという説明"
    }
  ]
};

export default c;
