import type { Commentary } from "../types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      forceTitle: true,
      title: "두 가지 색으로 CSS 배경 코드를 만들어 줍니다",
      paras: [
        "선형과 원형 중에서 고르고 색 두 개를 정하면 미리보기와 함께 background 코드가 만들어집니다. 복사 버튼을 누르면 ‘background: linear-gradient(90deg, #6366F1, #EC4899);’처럼 바로 붙여 넣을 수 있는 한 줄이 복사됩니다. 처음 값은 선형, 90도, 남보라(#6366F1)에서 분홍(#EC4899)입니다.",
        "선형은 각도를 0~360도로 정하고, 원형은 중심에서 바깥쪽으로 퍼지는 모양이라 각도가 없습니다. 각도는 0도가 아래에서 위쪽, 90도가 왼쪽에서 오른쪽 방향이며 시계 방향으로 늘어납니다. 각도를 쓰지 않으면 위에서 아래(180도)가 기본입니다.",
      ],
    },
    {
      kind: "example",
      forceTitle: true,
      title: "각도별 흐르는 방향",
      rows: [
        ["0도", "아래쪽 색에서 위쪽 색으로"],
        ["90도 (기본값)", "왼쪽에서 오른쪽으로"],
        ["180도", "위쪽에서 아래쪽으로"],
        ["270도", "오른쪽에서 왼쪽으로"],
      ],
      note: "360도는 0도와 같은 방향입니다. 원형을 고르면 radial-gradient(circle, 색1, 색2) 형태의 코드가 만들어지며 첫 번째 색이 가운데에, 두 번째 색이 바깥쪽에 옵니다.",
    },
    {
      kind: "caution",
      forceTitle: true,
      title: "코드를 가져다 쓸 때 알아둘 점",
      items: [
        { t: "색은 두 개만 쓸 수 있습니다.", d: "세 번째 색이 필요하면 복사한 코드의 괄호 안에 색을 직접 하나 더 적으면 됩니다. 두 색은 처음부터 끝까지 고르게 섞입니다." },
        { t: "첫 번째 색이 시작점, 두 번째 색이 끝점입니다.", d: "방향이 마음에 들지 않을 때는 각도를 180만큼 돌리거나 두 색을 서로 바꿔 보세요." },
        { t: "복사되는 것은 background 한 줄입니다.", d: "중괄호나 선택자는 포함되지 않으므로 쓰려는 CSS 규칙 안에 붙여 넣으세요." },
      ],
    },
    {
      kind: "usecase",
      forceTitle: true,
      title: "이럴 때 써 보세요",
      items: [
        { d: "랜딩 페이지 상단 배경을 이미지 없이 가벼운 CSS만으로 꾸미고 싶을 때." },
        { d: "버튼이나 카드에 자연스러운 색 전환을 넣어 보고 코드를 그대로 쓰고 싶을 때." },
        { d: "브랜드 색 두 가지가 어떻게 어울리는지 미리 확인하고 싶을 때." },
      ],
    },
  ],
  sources: [
    {
      label: "MDN Web Docs — linear-gradient()",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/linear-gradient",
      note: "0deg가 to top과 같고 각도는 시계 방향으로 커지며, 각도를 생략하면 to bottom이 기본값이라는 설명을 확인했습니다.",
    },
  ],
};

export default c;
