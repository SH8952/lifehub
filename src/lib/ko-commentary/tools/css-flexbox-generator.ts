import type { Commentary } from "../types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "선택하면 아래에 CSS 코드가 만들어집니다",
      "forceTitle": true,
      "paras": [
        "방향(flex-direction)은 row, row-reverse, column, column-reverse 네 가지, 주축 정렬(justify-content)은 flex-start, center, flex-end, space-between, space-around, space-evenly 여섯 가지, 교차축 정렬(align-items)은 flex-start, center, flex-end, stretch, baseline 다섯 가지, 줄바꿈(flex-wrap)은 nowrap, wrap, wrap-reverse 세 가지입니다. 이 네 가지만으로 360가지 조합이 나옵니다.",
        "간격(gap)은 0~40px 슬라이더이고, 미리보기 상자 개수는 2~10개로 조절합니다. 처음 값은 row, flex-start, stretch, nowrap, gap 8px, 상자 5개입니다."
      ]
    },
    {
      "kind": "example",
      "title": "복사되는 코드",
      "forceTitle": true,
      "rows": [
        [
          "1줄",
          "display: flex;"
        ],
        [
          "2줄",
          "flex-direction: row;"
        ],
        [
          "3줄",
          "justify-content: flex-start;"
        ],
        [
          "4줄",
          "align-items: stretch;"
        ],
        [
          "5줄",
          "flex-wrap: nowrap;"
        ],
        [
          "6줄",
          "gap: 8px;"
        ]
      ],
      "note": "위 6줄이 처음 상태의 결과이고, 복사 버튼을 누르면 이 6줄이 그대로 클립보드에 복사됩니다."
    },
    {
      "kind": "usecase",
      "title": "자주 쓰는 조합",
      "forceTitle": true,
      "items": [
        {
          "t": "가운데 정렬",
          "d": "justify-content: center와 align-items: center를 함께 두면 상자 모음이 컨테이너 정중앙에 모입니다. 높이가 있는 컨테이너에서 확인하세요."
        },
        {
          "t": "양 끝에 나누기",
          "d": "justify-content: space-between은 첫 상자를 왼쪽 끝, 마지막 상자를 오른쪽 끝에 붙이고 나머지를 같은 간격으로 놓습니다. 내비게이션 바에서 로고와 메뉴를 나눌 때 쓰입니다."
        },
        {
          "t": "세로 목록",
          "d": "flex-direction: column으로 바꾸면 주축이 세로가 되어 justify-content는 세로 정렬, align-items는 가로 정렬로 바뀝니다."
        },
        {
          "t": "줄바꿈이 필요한 카드",
          "d": "flex-wrap: wrap으로 바꾸면 폭이 모자랄 때 다음 줄로 넘어갑니다. gap이 줄 사이와 상자 사이 모두에 적용됩니다."
        }
      ]
    }
  ]
};

export default c;
