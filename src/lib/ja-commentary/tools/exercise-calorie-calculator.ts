import type { Commentary } from "@/lib/ko-commentary/types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "METに、体重と時間を掛けるだけの式です",
      "paras": [
        "運動の種類(10種類)、体重(kg)、運動時間(分)を入れて「計算する」を押すと、消費カロリーが、「637 kcal」のように出て、使ったMETの値も、下に出ます。式は、METの値 × 体重(kg) × 時間(時間単位) です。",
        "Wikipediaによると、1 METは、体重1kgあたり1時間に1kcal、という約束事(慣例)で、酸素の取り込み量では、1分間に、体重1kgあたり3.5mlに当たります。同じページに、この約束事は、安静時の消費量を、平均で20〜30%ほど多く見積もる、とも書かれています。"
      ]
    },
    {
      "kind": "example",
      "title": "体重65kgで、60分行ったとき",
      "forceTitle": true,
      "rows": [
        [
          "歩行(ゆっくり、3km/h) — MET 2.8",
          "182 kcal"
        ],
        [
          "歩行(速い、5.5km/h) — MET 4.3",
          "280 kcal"
        ],
        [
          "ランニング(10km/h) — MET 9.8",
          "637 kcal"
        ],
        [
          "サイクリング(普通) — MET 7.5",
          "488 kcal"
        ],
        [
          "水泳(自由形) — MET 7",
          "455 kcal"
        ],
        [
          "ヨガ — MET 2.5",
          "163 kcal"
        ],
        [
          "ウェイトトレーニング — MET 3.5",
          "228 kcal"
        ],
        [
          "高強度インターバル(HIIT) — MET 8",
          "520 kcal"
        ],
        [
          "縄跳び — MET 11",
          "715 kcal"
        ],
        [
          "登山 — MET 6",
          "390 kcal"
        ]
      ],
      "note": "小数点以下は、四捨五入です。たとえば、最初に入っている「ランニング・65kg・30分」は、9.8 × 65 × 0.5 = 318.5 で、319 kcalと表示されます。"
    },
    {
      "kind": "caution",
      "title": "入力のしかた",
      "items": [
        {
          "t": "数字を変えたあとは",
          "d": "結果は、「計算する」を押したときに、更新されます。種類や体重を変えただけでは、前の結果が、そのまま残ります。"
        },
        {
          "t": "0や空欄",
          "d": "体重が0や空欄なら、結果は、0 kcalです。"
        },
        {
          "t": "マイナスの値",
          "d": "体重や時間に、マイナスを入れると、「-49 kcal」のように、マイナスの結果が出ます。普通の値を入れてください。"
        },
        {
          "t": "長い時間",
          "d": "1000分(約16.7時間)でも、計算はできて、ランニング・65kgなら、10,617 kcalと出ます。"
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Metabolic equivalent of task — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Metabolic_equivalent_of_task",
      "note": "1 METが体重1kgあたり1時間に1kcalという慣例で、酸素の取り込み量の3.5 ml/kg/minに当たること、安静時の消費量を平均で約20〜30%多く見積もるという説明"
    }
  ]
};

export default c;
