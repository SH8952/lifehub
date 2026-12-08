import type { Commentary } from "../types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      forceTitle: true,
      title: "box-shadow 값은 어떻게 구성될까요",
      paras: [
        "CSS의 box-shadow는 요소 뒤에 그림자를 겹쳐 그리는 속성으로, 가로 거리, 세로 거리, 흐림 정도, 퍼짐 정도, 색상 순서로 값을 적고 필요하면 앞에 inset을 붙입니다. 이 생성기는 슬라이더로 각 값을 조절하면 바로 미리보기를 바꾸고, 완성된 한 줄을 복사할 수 있게 해 줍니다.",
        "슬라이더 범위는 가로·세로 거리와 퍼짐이 −50~50px, 흐림이 0~100px, 투명도가 0~1입니다. 선택한 HEX 색상은 rgba 형식으로 바뀌어 투명도가 알파 값으로 들어갑니다. 한 번에 하나의 그림자만 만들어 줍니다.",
      ],
    },
    {
      kind: "example",
      forceTitle: true,
      title: "생성되는 코드 예시",
      rows: [
        ["기본값", "box-shadow: 4px 4px 10px 0px rgba(0, 0, 0, 0.25);"],
        ["위쪽으로 떠 보이게", "box-shadow: 0px -6px 16px 0px rgba(0, 0, 0, 0.2);"],
        ["안쪽 그림자", "box-shadow: inset 2px 2px 8px 0px rgba(0, 0, 0, 0.3);"],
        ["퍼짐을 음수로", "box-shadow: 0px 10px 20px -8px rgba(0, 0, 0, 0.35);"],
      ],
      note: "퍼짐을 음수로 주면 그림자가 요소보다 작아져, 아래쪽에만 은은하게 떨어지는 그림자를 만들 때 쓰입니다.",
    },
    {
      kind: "caution",
      forceTitle: true,
      title: "알아 두면 좋은 점",
      items: [
        { t: "여러 겹의 그림자는 직접 이어 붙여야 합니다", d: "생성된 코드를 복사한 뒤 쉼표로 다른 그림자를 이어 쓰면 겹겹의 그림자를 만들 수 있습니다." },
        { t: "미리보기는 흰 배경 상자에서 보여 줍니다", d: "실제 사이트의 배경색이 어둡거나 다르면 그림자 인상이 달라 보이니 적용한 뒤 한 번 더 확인하세요." },
        { t: "복사되는 것은 속성 한 줄입니다", d: "box-shadow: 로 시작해 세미콜론으로 끝나는 완성된 선언문이 복사되므로, CSS 규칙 안에 그대로 붙여 넣으면 됩니다." },
      ],
    },
    {
      kind: "usecase",
      forceTitle: true,
      title: "이런 때 쓰면 좋습니다",
      items: [
        { d: "카드나 버튼에 입체감을 주는 그림자를 눈으로 보면서 고를 때 편리합니다." },
        { d: "입력창이 눌린 것처럼 보이는 안쪽 그림자를 만들고 싶을 때 inset 옵션을 켜 보세요." },
        { d: "디자인 시안의 그림자 값을 코드로 옮길 때 숫자를 바꿔 가며 비슷하게 맞출 수 있습니다." },
      ],
    },
  ],
  sources: [
    { label: "MDN — box-shadow", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-shadow", note: "오프셋·흐림·퍼짐 값의 순서와 inset 키워드, 음수 퍼짐과 흐림의 규칙" },
  ],
};

export default c;
