import type { Commentary } from "../types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "여섯 분류, 모두 130개",
      "forceTitle": true,
      "paras": [
        "화살표 20개, 수학 기호 24개, 통화 기호 14개, 괄호·문장부호 23개, 별·도형 24개, 선·표 그리기 25개가 분류별 카드에 놓여 있습니다. 칸을 클릭하면 그 글자 하나가 클립보드에 복사되고 칸 위에 \"복사됨!\" 표시가 약 1초 동안 나타납니다. 모든 글자는 그림이 아니라 일반 텍스트라서 이메일, 문서, SNS 입력창에 그대로 붙여 넣을 수 있습니다."
      ]
    },
    {
      "kind": "example",
      "title": "분류별 처음 글자와 개수",
      "forceTitle": true,
      "rows": [
        [
          "화살표 (20개)",
          "→ ← ↑ ↓ ↔ ↕ ⇒ ⇐ …"
        ],
        [
          "수학 기호 (24개)",
          "± × ÷ ≠ ≈ ≤ ≥ ∞ …"
        ],
        [
          "통화 기호 (14개)",
          "₩ $ € £ ¥ ¢ ₹ ₽ …"
        ],
        [
          "괄호·문장부호 (23개)",
          "「 」 『 』 【 】 〈 〉 …"
        ],
        [
          "별·도형 (24개)",
          "★ ☆ ✦ ✧ ✩ ✪ ✫ ✬ …"
        ],
        [
          "선·표 그리기 (25개)",
          "─ ━ │ ┃ ┌ ┐ └ ┘ …"
        ]
      ]
    },
    {
      "kind": "caution",
      "title": "글자 수와 보이는 모양",
      "forceTitle": true,
      "paras": [
        "위키백과(Box-drawing characters)에 따르면 유니코드 선 그리기(Box Drawing) 블록은 U+2500~U+257F의 128자입니다. 이 도구의 \"선·표 그리기\"에는 그중 20자(─ ━ │ ┃ ┌ ┐ └ ┘ ├ ┤ ┬ ┴ ┼ ═ ║ ╔ ╗ ╚ ╝ ╬)와 ▪ ▫ ░ ▒ ▓ 5자가 들어 있습니다. 화살표도 마찬가지로 유니코드 화살표 블록(U+2190~U+21FF)에는 112자가 있지만 여기에는 자주 쓰는 20자만 골라 실었습니다.",
        "글자의 모양은 사용하는 글꼴에 따라 달라지고, 글꼴에 없는 글자는 □ 같은 대체 기호로 보일 수 있으니 붙여 넣은 곳에서 한 번 확인하세요."
      ]
    }
  ],
  "sources": [
    {
      "label": "Box-drawing characters — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Box-drawing_characters",
      "note": "유니코드 Box Drawing 블록이 U+2500~U+257F의 128자라는 설명"
    },
    {
      "label": "Arrows (Unicode block) — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Arrows_(Unicode_block)",
      "note": "화살표 블록의 범위가 U+2190~U+21FF이고 112개의 코드 포인트가 있다는 설명"
    }
  ]
};

export default c;
