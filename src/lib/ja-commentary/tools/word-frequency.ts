import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "区切りは「文字と数字の連続」です",
      "paras": [
        "テキストを入れると、右に、単語・出現回数・割合の表が、回数の多い順に出ます。上には「総単語数: 10 · ユニーク単語数: 6」のような合計が出て、表に載るのは、上位50件までです。",
        "単語の区切りは、スペースではなく、「文字または数字が続いている部分」です。MDNによると、\\p{L} はUnicodeの文字(Letter)を表すので、英語でも日本語でも、文字が続く部分が、ひとつの単語になります。"
      ]
    },
    {
      "kind": "example",
      "title": "同じ文を、設定を変えて数える",
      "forceTitle": true,
      "rows": [
        [
          "the cat and the dog and The bird. The end",
          "the 4(40.0%)、and 2、cat・dog・bird・end が各1。大文字小文字は、同じとして数える"
        ],
        [
          "同じ文で「大文字・小文字を区別」をオン",
          "the 2、and 2、The 2、…。単語が、6種類から7種類になる"
        ],
        [
          "同じ文で、最小文字数を4",
          "bird が1件、割合は100.0%"
        ],
        [
          "a a a b b c",
          "a 3(50.0%)、b 2(33.3%)、c 1(16.7%)"
        ],
        [
          "b a b a c",
          "b、a、c の順。同じ回数なら、先に出てきたほうが、上になる"
        ]
      ]
    },
    {
      "kind": "caution",
      "title": "日本語や記号を入れたとき",
      "items": [
        {
          "t": "日本語の文は、ひとつの単語になる",
          "d": "「今日は晴れです。明日も晴れです。」は、句点で切れて、2語になるだけです。形態素解析はしないので、助詞や単語ごとの分割はされません。スペースを入れた「今日は 晴れです」の形なら、数えられます。"
        },
        {
          "t": "アポストロフィやハイフンで、切れる",
          "d": "don't は、don と t に、e-mail は、e と mail に分かれます。"
        },
        {
          "t": "全角と半角は、別のもの",
          "d": "「１２３」と「123」、「ａｂｃ」と「abc」は、別の単語として数えます。"
        },
        {
          "t": "最小文字数は、1〜20",
          "d": "0を入れると1に、99を入れると20になります。"
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Unicode character class escape: \\p{…} — MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Unicode_character_class_escape",
      "note": "\\p{L}が文字(Letter)を表すという説明"
    }
  ]
};

export default c;
