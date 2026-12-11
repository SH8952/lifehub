import type { Commentary } from "../types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "한 페이지에 계산기가 두 개 들어 있습니다",
      "forceTitle": true,
      "paras": [
        "위쪽 탭에서 \"술 도수 희석\"과 \"커피 물 비율\"을 고릅니다. 술 쪽은 원래 도수·부피와 목표 도수로 더할 물의 양과 희석 후 총 부피를 구하고, 커피 쪽은 원두 그램 수와 추출 비율로 필요한 물의 양을 구합니다.",
        "희석 식은 총 부피 = 원래 부피 × 원래 도수 ÷ 목표 도수이고, 더할 물의 양은 총 부피에서 원래 부피를 뺀 값이며 ml 단위로 반올림합니다. 목표 도수가 원래 도수와 같거나 높으면 물로는 희석할 수 없다는 안내가 나옵니다."
      ]
    },
    {
      "kind": "example",
      "title": "술을 묽게 할 때",
      "forceTitle": true,
      "rows": [
        [
          "40%를 500ml → 20%",
          "물 500ml, 총 1,000ml (처음 들어 있는 값)"
        ],
        [
          "37%를 360ml → 15%",
          "물 528ml, 총 888ml"
        ],
        [
          "25%를 720ml → 12%",
          "물 780ml, 총 1,500ml"
        ],
        [
          "96%를 100ml → 40%",
          "물 140ml, 총 240ml"
        ]
      ],
      "note": "이 계산은 물과 술을 섞은 부피가 그대로 더해진다고 봅니다. 위키백과(Alcohol by volume)에는 농도가 다른 액체를 섞으면 부피가 달라지는 것이 보통이고 알코올 50ml와 물 50ml를 섞어도 100ml가 되지 않는다고 나와 있습니다. 그래서 실제 도수는 계산과 조금 다를 수 있습니다."
    },
    {
      "kind": "usecase",
      "title": "커피 비율표",
      "forceTitle": true,
      "items": [
        {
          "t": "핸드 드립 1:15",
          "d": "원두 20g이면 물 300ml, 15.5g이면 232.5ml를 반올림해 233ml입니다."
        },
        {
          "t": "진한 핸드 드립 1:12",
          "d": "원두 20g이면 240ml입니다."
        },
        {
          "t": "프렌치 프레스 1:15",
          "d": "원두 20g이면 300ml입니다."
        },
        {
          "t": "에스프레소 1:2",
          "d": "원두 20g이면 40ml입니다."
        },
        {
          "t": "콜드 브루 1:8",
          "d": "원두 20g이면 160ml입니다."
        },
        {
          "t": "참고",
          "d": "위키백과(Coffee preparation)에 따르면 선호되는 물과 커피의 비율은 무게 기준 15~18:1 범위가 많고 에스프레소의 표준은 1:2입니다. 원두량이 0 이하이면 결과가 나오지 않습니다."
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Alcohol by volume — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Alcohol_by_volume",
      "note": "농도가 다른 액체를 섞으면 부피가 달라지며 알코올과 물 50ml씩을 섞어도 100ml가 되지 않는다는 설명"
    },
    {
      "label": "Coffee preparation — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Coffee_preparation",
      "note": "선호되는 물과 커피 비율이 무게 기준 15~18:1 범위이고 에스프레소의 표준 비율이 1:2라는 설명"
    }
  ]
};

export default c;
