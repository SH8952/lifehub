import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "パターンを書くと、そのまま色がつきます",
      "paras": [
        "「/ ... /」の枠にパターンを入れ、テキストの欄に、試したい文章を入れると、一致した部分が黄色で強調され、「一致結果（2件）」のように、件数が出ます。丸かっこで囲んだ部分があれば、その下に「キャプチャグループ」の一覧が出ます。",
        "最初から入っているのは、パターン (\\w+)@(\\w+\\.\\w+) と、メールアドレスが2つ入った英文で、結果は2件です。グループは、[0][1]: hello、[0][2]: example.com のように、「何番目の一致の、何番目のグループか」の形で並びます。"
      ]
    },
    {
      "kind": "example",
      "title": "5つのフラグを、順に試した結果",
      "forceTitle": true,
      "rows": [
        [
          "g(すべての一致)",
          "オフにすると、最初の1件だけ。初期の例が、2件から1件になる"
        ],
        [
          "i(大文字・小文字を区別しない)",
          "ABC を abc ABC に当てると、1件。オンで2件"
        ],
        [
          "m(複数行)",
          "^\\w を、2行のテキストに当てると、オフは1件、オンは2件"
        ],
        [
          "s(ドットが改行にも一致)",
          "a.b を、a と b の間で改行したテキストに当てると、オフは0件、オンは1件"
        ],
        [
          "u(Unicode)",
          "\\p{L}+ を、「日本語 abc」に当てると、オフは0件、オンは2件"
        ]
      ],
      "note": "MDNによると、gは、文字列の中のすべての一致を調べ、sは、ドット(.)を改行にも一致させ、mは、^と$を、各行の先頭と末尾にも一致させ、uは、\\p{…}などのUnicode関連の機能を有効にします。"
    },
    {
      "kind": "caution",
      "title": "書き方で迷いやすいところ",
      "items": [
        {
          "t": "\\w は、半角の英数字だけです",
          "d": "「日本語 abc」に \\w+ を当てると、一致するのは abc の1件だけです。日本語の文字を拾いたいときは、u フラグをつけて、\\p{L} を使います。"
        },
        {
          "t": "名前つきグループも、番号で表示されます",
          "d": "(?<user>\\w+) のような名前つきでも、一覧は、[0][1] のように番号です。名前は、表示されません。"
        },
        {
          "t": "一致しなかったグループ",
          "d": "(a)|(b) を ab に当てると、[0][2] や [1][1] が、undefined と表示されます。"
        },
        {
          "t": "空の一致も、1件に数えます",
          "d": "a* を baab に当てると、空の一致も含めて4件になります。"
        },
        {
          "t": "パターンが正しくないとき",
          "d": "「正規表現が無効です。」と表示されます。パターンが空のときは、0件です。"
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "RegExp — MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp",
      "note": "フラグg・i・m・s・uの意味と、ドットの既定の動作の説明"
    },
    {
      "label": "Unicode character class escape: \\p{…} — MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Unicode_character_class_escape",
      "note": "\\p{L}が文字(Letter)を表し、Unicode対応のモードでだけ使えるという説明"
    }
  ]
};

export default c;
