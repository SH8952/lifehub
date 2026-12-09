import type { Commentary } from "../types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      forceTitle: true,
      title: "이미지를 텍스트로 바꾸는 Base64",
      paras: [
        "Base64는 이진 데이터를 영문 대소문자, 숫자, 몇 가지 기호만으로 표현하는 방식입니다. 이미지를 이 문자열로 바꾸면 별도 파일 없이 HTML이나 CSS, JSON 안에 이미지를 직접 넣을 수 있습니다. 이 도구의 인코딩 탭은 이미지를 올리는 즉시 data:image/…;base64, 로 시작하는 문자열 전체를 보여 주고 복사 버튼으로 가져갈 수 있게 합니다.",
        "디코딩 탭에서는 반대로 Base64 문자열을 붙여넣으면 이미지로 미리보기가 나타납니다. data: 로 시작하지 않는 순수 문자열은 PNG 이미지로 가정해 읽습니다.",
      ],
    },
    {
      kind: "example",
      forceTitle: true,
      title: "용량 변화 예시",
      rows: [
        ["30KB 이미지", "Base64 텍스트는 약 40KB"],
        ["3바이트의 데이터", "4글자의 Base64 문자로 표현"],
        ["아이콘 용도", "수 KB 이하의 작은 이미지에 알맞음"],
        ["고해상도 사진", "텍스트가 매우 길어져 코드에 넣기에 부적합"],
      ],
      note: "3바이트가 4글자로 바뀌므로 결과는 원본보다 대략 3분의 1 정도 커집니다.",
    },
    {
      kind: "caution",
      forceTitle: true,
      title: "사용할 때 알아 둘 점",
      items: [
        { t: "인코딩 결과에는 data: 접두사가 포함됩니다", d: "이미지 태그의 src나 CSS의 url()에는 그대로 넣을 수 있지만, 순수 Base64 값만 필요하다면 쉼표 앞부분을 직접 제거해야 합니다." },
        { t: "디코딩 파일의 확장자는 데이터 형식을 따릅니다", d: "data: 머리말이 있으면 그 형식(png, jpg, webp 등)으로, 순수 Base64만 붙여넣으면 앞부분을 보고 추정한 형식으로 저장 이름이 정해집니다. 추정할 수 없는 데이터는 png로 처리됩니다." },
        { t: "올바른 이미지가 아니면 안내 문구가 나옵니다", d: "깨지거나 일부만 복사한 문자열은 이미지로 불러올 수 없어 「올바른 Base64 이미지 데이터가 아닙니다」라는 문구가 표시됩니다." },
      ],
    },
    {
      kind: "usecase",
      forceTitle: true,
      title: "이런 때 쓰면 좋습니다",
      items: [
        { d: "이메일 서명이나 단일 HTML 파일에 작은 로고를 외부 파일 없이 넣고 싶을 때 사용합니다." },
        { d: "API나 설정 파일에서 받은 Base64 이미지가 실제로 어떤 그림인지 확인하고 싶을 때 디코딩해 보세요." },
        { d: "CSS 배경으로 쓸 아주 작은 아이콘을 문자열로 바꿔 요청 수를 줄이고 싶을 때 유용합니다." },
      ],
    },
  ],
  sources: [
    { label: "MDN — Base64 (용어집)", url: "https://developer.mozilla.org/en-US/docs/Glossary/Base64", note: "바이트 3개가 Base64 문자 4개로 바뀌며 결과가 원본보다 대략 3분의 1 커진다는 설명" },
  ],
};

export default c;
