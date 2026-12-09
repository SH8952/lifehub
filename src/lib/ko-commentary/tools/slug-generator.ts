import type { Commentary } from "../types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      forceTitle: true,
      title: "슬러그란 무엇인가요",
      paras: [
        "슬러그는 주소창에서 글을 구분하는 짧은 이름으로, 예를 들어 주소 끝의 my-first-post 같은 부분입니다. 영문 소문자와 숫자, 하이픈으로 이루어져 읽기 쉽고 공유할 때 주소가 깨질 위험이 적습니다.",
        "이 도구는 입력한 문장을 먼저 유니코드 분해 방식으로 정규화해 é 같은 악센트 글자를 e로 바꾼 뒤, 영문과 숫자, 공백, 하이픈, 밑줄만 남기고 나머지를 제거합니다. 이어서 연속된 공백과 하이픈, 밑줄을 선택한 구분 기호 하나로 합치고 양 끝의 구분 기호를 지웁니다.",
      ],
    },
    {
      kind: "example",
      forceTitle: true,
      title: "변환 예시",
      rows: [
        ["Hello, World! Café Guide", "hello-world-cafe-guide"],
        ["같은 문장 · 소문자 끄기", "Hello-World-Cafe-Guide"],
        ["같은 문장 · 구분 기호 밑줄", "hello_world_cafe_guide"],
        ["my_file - name", "my-file-name (밑줄과 하이픈, 공백이 하나로 합쳐짐)"],
        ["2026년 가을 여행 가이드: 최고의 명소 10곳!", "2026-10 (한글이 모두 사라짐)"],
      ],
      note: "구분 기호는 하이픈과 밑줄 중에서 고르고, 소문자 변환은 기본적으로 켜져 있습니다.",
    },
    {
      kind: "caution",
      forceTitle: true,
      title: "한글 제목은 그대로 변환되지 않습니다",
      items: [
        { t: "한글은 통째로 제거됩니다", d: "영문과 숫자만 남기는 방식이라 한글 제목을 넣으면 숫자만 남거나 빈 결과가 나옵니다. 한글 글은 뜻이 담긴 영어 표현으로 직접 바꿔 넣는 것이 좋습니다." },
        { t: "문장부호는 구분 기호로 바뀌지 않고 지워집니다", d: "쉼표나 느낌표는 삭제되고 앞뒤 단어가 공백으로 이어져 있을 때만 구분 기호가 생깁니다. 붙여 쓴 단어는 한 덩어리가 될 수 있습니다." },
        { t: "너무 길지 않게 다듬으세요", d: "슬러그의 길이를 자동으로 줄여 주지 않으므로 핵심 단어 위주로 입력해 주소를 간결하게 유지하세요." },
      ],
    },
    {
      kind: "usecase",
      forceTitle: true,
      title: "이런 때 쓰면 좋습니다",
      items: [
        { d: "블로그나 워드프레스에서 영문 제목을 주소용 이름으로 바꿀 때 사용해 보세요." },
        { d: "파일 이름이나 폴더 이름을 공백 없이 통일하고 싶을 때 하이픈 또는 밑줄 방식으로 맞출 수 있습니다." },
        { d: "개발 중 코드에서 쓰는 식별자나 URL 경로 이름의 형식을 확인할 때 참고할 수 있습니다." },
      ],
    },
  ],
  sources: [
    { label: "MDN — Slug (Glossary)", url: "https://developer.mozilla.org/en-US/docs/Glossary/Slug", note: "슬러그를 주소 끝에서 페이지를 식별하는 부분으로 정의한 용어 설명" },
  ],
};

export default c;
