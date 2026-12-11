import type { Commentary } from "../types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "MET에 체중과 시간을 곱합니다",
      "forceTitle": true,
      "paras": [
        "소모 열량 = MET 값 × 체중(kg) × 운동 시간(시간 단위)입니다. 운동 종류 열 가지마다 MET 값이 정해져 있고, 소수점 이하는 반올림해서 보여 줍니다. 처음 들어 있는 달리기·65kg·30분은 9.8 × 65 × 0.5 = 318.5라서 319kcal로 나옵니다.",
        "위키백과(Metabolic equivalent of task)에는 1MET가 체중 1kg당 1시간에 1kcal라는 관례이고, 산소 섭취량으로는 분당 체중 1kg당 3.5ml에 해당한다고 되어 있습니다. 같은 문서에는 이 관례가 안정 시 소모량을 평균 20~30% 정도 많게 잡는다는 설명도 있습니다."
      ]
    },
    {
      "kind": "example",
      "title": "체중 65kg으로 60분 했을 때",
      "forceTitle": true,
      "rows": [
        [
          "걷기 (천천히 3km/h) · MET 2.8",
          "182kcal"
        ],
        [
          "걷기 (빠르게 5.5km/h) · MET 4.3",
          "280kcal"
        ],
        [
          "달리기 (10km/h) · MET 9.8",
          "637kcal"
        ],
        [
          "자전거 (보통) · MET 7.5",
          "488kcal"
        ],
        [
          "수영 (자유형) · MET 7",
          "455kcal"
        ],
        [
          "요가 · MET 2.5",
          "163kcal"
        ],
        [
          "웨이트 트레이닝 · MET 3.5",
          "228kcal"
        ],
        [
          "고강도 인터벌(HIIT) · MET 8",
          "520kcal"
        ],
        [
          "줄넘기 · MET 11",
          "715kcal"
        ],
        [
          "등산 · MET 6",
          "390kcal"
        ]
      ]
    },
    {
      "kind": "caution",
      "title": "입력할 때 주의할 부분",
      "forceTitle": true,
      "items": [
        {
          "t": "계산하기를 눌러야 갱신",
          "d": "운동 종류나 체중만 바꾸고 누르지 않으면 이전 결과가 그대로 남아 있습니다."
        },
        {
          "t": "0이나 빈칸",
          "d": "체중이 0이거나 비면 0kcal로 표시됩니다."
        },
        {
          "t": "음수 입력",
          "d": "체중이나 시간에 음수를 넣으면 -49kcal처럼 음수 결과가 나옵니다. 정상 값을 넣으세요."
        },
        {
          "t": "긴 시간",
          "d": "1,000분(약 16.7시간)도 계산되며 달리기·65kg이면 10,617kcal로 표시됩니다."
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Metabolic equivalent of task — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Metabolic_equivalent_of_task",
      "note": "1MET가 체중 1kg당 1시간에 1kcal라는 관례, 산소 섭취량 3.5ml/kg/min, 안정 시 소모량을 평균 20~30% 많게 본다는 설명"
    }
  ]
};

export default c;
