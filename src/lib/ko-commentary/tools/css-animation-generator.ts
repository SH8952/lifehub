import type { Commentary } from "../types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      forceTitle: true,
      title: "다섯 가지 기본 애니메이션 코드를 만들어 줍니다",
      paras: [
        "바운스, 페이드, 회전, 펄스, 흔들림 가운데 하나를 고르고 지속 시간과 무한 반복 여부를 정하면, 미리보기가 바로 움직이고 @keyframes와 적용 규칙을 한 묶음으로 복사할 수 있는 코드가 만들어집니다. 지속 시간은 0.2초에서 5초까지 0.1초 단위로 고를 수 있고 기본값은 1.5초, 무한 반복은 켜져 있습니다.",
        "각 애니메이션은 transform과 opacity만 바꾸는 단순한 형태입니다. 바운스는 위로 20px, 페이드는 투명도 1에서 0.2, 회전은 360도, 펄스는 1.15배 확대, 흔들림은 좌우 8px 이동입니다. 속도 곡선은 ease-in-out으로 고정입니다.",
      ],
    },
    {
      kind: "example",
      forceTitle: true,
      title: "생성되는 코드 예시",
      rows: [
        ["바운스 · 1.5초 · 무한", "animation: bounce 1.5s ease-in-out infinite;"],
        ["회전 · 1초 · 무한", "animation: spin 1s ease-in-out infinite; (0도에서 360도)"],
        ["흔들림 · 0.5초 · 한 번", "animation: shake 0.5s ease-in-out 1;"],
        ["코드 구성", "@keyframes 블록 + .element 규칙 한 개"],
      ],
      note: "무한 반복을 끄면 반복 횟수가 1로 지정되어 한 번만 재생됩니다.",
    },
    {
      kind: "caution",
      forceTitle: true,
      title: "코드를 적용할 때 주의할 점",
      items: [
        { t: "다른 스타일과 이름이 겹칠 수 있습니다", d: "keyframes 이름이 bounce, spin, pulse처럼 흔한 이름이라, 이미 같은 이름을 쓰는 CSS 라이브러리가 있다면 이름을 바꿔서 쓰세요." },
        { t: "대상 요소의 클래스 이름을 맞춰야 합니다", d: "코드는 .element라는 클래스를 기준으로 작성되므로 실제로 움직일 요소의 클래스 이름으로 바꿔 적용하세요." },
        { t: "움직임을 싫어하는 사용자도 고려하세요", d: "계속 반복되는 애니메이션은 불편할 수 있으니, 필요하면 prefers-reduced-motion 조건으로 끄는 규칙을 덧붙이는 것이 좋습니다." },
      ],
    },
    {
      kind: "usecase",
      forceTitle: true,
      title: "이런 때 쓰면 좋습니다",
      items: [
        { d: "로딩 아이콘에 회전 애니메이션을 입히고 싶을 때 가장 빠르게 코드를 얻을 수 있습니다." },
        { d: "알림 배지나 버튼에 펄스를 줘서 눈길을 끌고 싶을 때 사용해 보세요." },
        { d: "입력 오류가 났을 때 입력창을 흔들어 알려 주는 효과를 만들 때도 쓸 수 있습니다." },
      ],
    },
  ],
};

export default c;
