import type { Commentary } from "../types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "모든 페이지를 A4나 레터 크기로 맞춥니다",
      "forceTitle": true,
      "paras": [
        "목표 용지를 A4(595.28×841.89포인트)와 Letter(612×792포인트) 중에서 골라 \"변환 시작\"을 누르면 PDF의 모든 페이지가 그 크기의 새 페이지로 다시 만들어지고, \"변환된 PDF 다운로드\"에서 converted.pdf로 저장됩니다.",
        "만드는 방식은 각 페이지를 JPEG(화질 0.92) 이미지로 그린 뒤 새 페이지의 가운데에 가로세로 비율을 유지한 채 들어갈 만한 크기로 놓는 것입니다. 남는 부분은 흰 여백이 되고 내용은 잘리지 않습니다."
      ]
    },
    {
      "kind": "example",
      "title": "원본 PDF와 결과 페이지",
      "forceTitle": true,
      "rows": [
        [
          "A4 세로 → A4",
          "거의 그대로의 크기로 첫 페이지부터 차례로 배치"
        ],
        [
          "A4 세로 → Letter",
          "Letter가 조금 짧고 폭이 넓어 세로에 맞춰 줄어들고 좌우에 여백이 생김"
        ],
        [
          "A4 가로 → A4",
          "페이지가 회전하지 않고 세로 A4 안에 폭에 맞춰 줄어들어 가운데 놓이며 위아래에 여백이 생김"
        ]
      ],
      "note": "A4는 210×297mm이고 Letter는 8.5×11인치(약 216×279mm)로 북미에서 쓰입니다. 위키백과(Paper size)에 한국과 일본이 쓰는 A 계열 용지는 ISO 216을 따른다고 나와 있습니다."
    },
    {
      "kind": "caution",
      "title": "변환 후에 달라지는 것",
      "forceTitle": true,
      "items": [
        {
          "t": "글자가 이미지가 됩니다",
          "d": "텍스트 선택, 검색, 복사를 할 수 없게 됩니다. 변환 전에는 글자를 뽑을 수 있던 PDF가 변환 후에는 아무것도 뽑히지 않았습니다."
        },
        {
          "t": "용량이 커지기 쉽습니다",
          "d": "각 페이지가 이미지로 들어가므로 글자만 있는 4페이지짜리가 약 2.8KB에서 약 83KB가 된 예가 있습니다."
        },
        {
          "t": "링크·북마크는 이어지지 않습니다",
          "d": "페이지의 모양만 남습니다."
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Paper size — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Paper_size",
      "note": "A4가 210×297mm, US 레터가 8.5×11인치(약 216×279mm)이며 일본 등이 ISO 216에 가까운 규격을 쓴다는 설명"
    }
  ]
};

export default c;
