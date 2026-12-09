import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "マークダウンで書いた文書を、そのままPDFに",
      "forceTitle": true,
      "paras": [
        "左の欄にマークダウンを書くと、右側のプレビューに、見出し・太字・リスト・表・コードブロック・リンクなどが整形されて表示されます。用紙(A4またはLetter)を選んで「PDFをダウンロード」を押すと、プレビューと同じ見た目のPDFが、document.pdf として保存されます。余白は、四方15ミリです。",
        "マークダウンは、2004年にジョン・グルーバーが作った、簡単な記号で文書の構造を書く方法です。のちにCommonMarkという仕様がまとめられ、GitHubが公開したGitHub Flavored Markdownは、そのCommonMarkに表などを加えた上位の仕様です(Wikipediaによる)。このツールでも、表やコードブロックが使えます。"
      ]
    },
    {
      "kind": "example",
      "title": "書き方と、プレビューに出る見た目",
      "rows": [
        [
          "# 見出し",
          "大きな見出し"
        ],
        [
          "**強調**",
          "太字"
        ],
        [
          "- 項目",
          "箇条書き"
        ],
        [
          "| a | b | の表",
          "罫線つきの表"
        ],
        [
          "```で囲んだ部分",
          "等幅のコードブロック"
        ],
        [
          "[名前](URL)",
          "リンク(PDFの中では、画像として表示)"
        ]
      ]
    },
    {
      "kind": "caution",
      "title": "PDFにしたときの注意",
      "items": [
        {
          "t": "文字は、画像になります",
          "d": "ブラウザの表示をそのまま撮影して、PDFに貼る方式なので、日本語もそのままきれいに出ますが、PDFの中の文字を選択したり、検索したりはできません。リンクも、押せなくなります。"
        },
        {
          "t": "長い文書は、複数のページに分かれます",
          "d": "内容がA4の1ページを超えると、続きが次のページに出力されます。ただし、ページの切れ目は、文章の区切りではなく高さで決まるため、行の途中で切れることがあります。"
        },
        {
          "t": "書き込んだ内容の一部は、取り除かれます",
          "d": "安全のため、scriptタグ、on... で始まる属性、javascript: という書き方は、プレビューの前に取り除かれます。"
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Markdown — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Markdown",
      "note": "2004年にジョン・グルーバーが作ったこと、CommonMarkと、その上位仕様であるGitHub Flavored Markdownの説明"
    }
  ]
};

export default c;
