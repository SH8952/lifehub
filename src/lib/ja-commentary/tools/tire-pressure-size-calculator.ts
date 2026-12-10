import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "ふたつのタブ: 空気圧の目安と、サイズの読み解き",
      "paras": [
        "「空気圧ガイド」では、車種を5つから選ぶと、推奨の空気圧が、psi・kPa・barで出ます。「サイズ解読」では、タイヤの側面に書かれた「205/55R16」のような数字から、外径と、側面(サイドウォール)の高さを計算します。"
      ]
    },
    {
      "kind": "example",
      "title": "車種ごとの目安",
      "forceTitle": true,
      "rows": [
        [
          "軽自動車",
          "30–33 psi(207–228 kPa / 2.1–2.3 bar)"
        ],
        [
          "コンパクトセダン",
          "32–35 psi(221–241 kPa / 2.2–2.4 bar)"
        ],
        [
          "ミドルセダン",
          "33–36 psi(228–248 kPa / 2.3–2.5 bar)"
        ],
        [
          "SUV/RV",
          "35–38 psi(241–262 kPa / 2.4–2.6 bar)"
        ],
        [
          "輸入車(セダン)",
          "32–36 psi(221–248 kPa / 2.2–2.5 bar)"
        ]
      ],
      "note": "Wikipediaによると、1 psiは約6.895 kPaです。kPaの値は、psiにこの数を掛けて四捨五入したもの、barは約0.0689を掛けたものです。"
    },
    {
      "kind": "usecase",
      "title": "サイズの数字の、読み方と計算",
      "paras": [
        "Wikipediaによると、「205/55R16」の205は、タイヤの断面の幅(mm)、55は、幅に対する側面の高さの割合(%)、Rはラジアル構造、16はホイールの直径(インチ)です。このツールは、側面の高さ = 幅 × 扁平率 ÷ 100、外径 = リム径 × 25.4 + 側面の高さ × 2 で計算します。",
        "205/55R16 なら、側面の高さは112.8mm、外径は632mm(24.9インチ)です。225/45R17 は 101.3mm と 634mm、175/65R14 は 113.8mm と 583mm、265/70R16 は 185.5mm と 777mm になります。タイヤを替えて、外径が大きく変わるときの目安に使えます。"
      ]
    },
    {
      "kind": "caution",
      "title": "覚えておきたいこと",
      "items": [
        {
          "d": "空気圧は、車種タイプごとの一般的な範囲です。実際の値は、運転席のドアの内側や、取扱説明書にある、その車の指定値に従ってください。"
        },
        {
          "d": "幅・扁平率・リム径のどれかが0や空欄、マイナスだと、結果は出ません。リム径には、15.5のような小数も入れられます。"
        },
        {
          "d": "出てくる外径は、表示されたサイズから出した計算上の値です。"
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Tire code — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Tire_code",
      "note": "タイヤサイズ表記の、幅(mm)・扁平率(幅に対する側面の高さの%)・ラジアル(R)・リム径(インチ)の意味の説明"
    },
    {
      "label": "Pounds per square inch — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Pounds_per_square_inch",
      "note": "1 psiが約6.895 kPaであるという説明"
    }
  ]
};

export default c;
