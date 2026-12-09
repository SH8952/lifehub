import type { Commentary } from "../types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      forceTitle: true,
      title: "HEX와 RGB 색상 값을 서로 바꿔 줍니다",
      paras: [
        "HEX 코드(#RRGGBB)를 입력하면 R, G, B 값이 계산되고, 반대로 R, G, B 숫자를 바꾸면 HEX 코드가 만들어집니다. 현재 색은 미리보기 칸에 바로 표시되며, HEX 값과 rgb(r, g, b) 형식 값을 각각 복사하는 버튼이 있습니다. 기본 색은 #4f46e5이며 rgb(79, 70, 229)에 해당합니다.",
        "HEX는 # 기호를 붙여도, 생략해도 인식됩니다. 다만 6자리 형식만 지원하므로 #fff 같은 3자리 축약형이나 투명도가 들어간 8자리 코드는 받지 않습니다. RGB 각 칸은 0에서 255 사이로 자동 조정됩니다. 형식이 잘못된 HEX를 넣으면 오류가 표시되고 RGB는 이전 값이 유지됩니다.",
      ],
    },
    {
      kind: "example",
      forceTitle: true,
      title: "변환 예시",
      rows: [
        ["#FF8800", "rgb(255, 136, 0) — 주황색"],
        ["rgb(34, 197, 94)", "#22c55e — 초록색"],
        ["#4f46e5", "rgb(79, 70, 229) — 기본 보라색"],
        ["300 입력", "255로 자동 조정됩니다."],
      ],
      note: "HEX의 각 두 자리는 16진수로 0~255를 나타냅니다. 예를 들어 FF는 255, 88은 136입니다.",
    },
    {
      kind: "caution",
      forceTitle: true,
      title: "사용할 때 알아 둘 점",
      items: [
        { t: "3자리 축약 코드는 6자리로 풀어 쓰세요", d: "#f80처럼 줄여 쓴 코드는 인식되지 않으니 #ff8800처럼 6자리로 입력해야 합니다." },
        { t: "투명도(알파) 값은 다루지 않습니다", d: "rgba나 8자리 HEX처럼 불투명도가 포함된 색은 변환하지 못합니다. 불투명도는 CSS에서 따로 지정하세요." },
        { t: "화면에 따라 색이 다르게 보일 수 있습니다", d: "같은 값이라도 모니터 설정과 기기에 따라 실제로 보이는 색감이 조금씩 다를 수 있습니다." },
      ],
    },
    {
      kind: "usecase",
      forceTitle: true,
      title: "이런 때 쓰면 좋습니다",
      items: [
        { d: "디자인 시안에서 받은 HEX 색상을 CSS의 rgb() 값으로 바꿔 쓸 때 사용합니다." },
        { d: "RGB 값으로 전달받은 브랜드 색을 웹 코드용 HEX로 바꿀 때 편리합니다." },
        { d: "색을 미리 눈으로 확인하면서 R, G, B를 조금씩 조절해 원하는 색을 찾을 때도 쓸 수 있습니다." },
      ],
    },
  ],
  sources: [
    { label: "Wikipedia — HSL and HSV", url: "https://en.wikipedia.org/wiki/HSL_and_HSV", note: "색상(각도)·채도·명도로 RGB를 원통형으로 나타내는 HSL·HSV 표현 설명" },
    { label: "MDN — <color>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/color_value", note: "CSS에서 색을 키워드, 16진수, rgb(), hsl() 등으로 쓰는 방법을 정리한 문서" },
  ],
};

export default c;
