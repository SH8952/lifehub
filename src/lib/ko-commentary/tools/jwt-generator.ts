import type { Commentary } from "../types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      forceTitle: true,
      title: "JWT는 점으로 이어진 세 부분입니다",
      paras: [
        "JWT(JSON Web Token)는 사용자 정보 같은 내용을 JSON으로 담아 URL에 넣어도 안전한 짧은 문자열로 표현한 토큰입니다. 헤더, 페이로드, 서명이 점(.)으로 이어져 있고, 앞의 두 부분은 JSON을 Base64URL로 변환한 것이며 서명은 이 둘을 비밀 키로 계산한 값입니다.",
        "이 도구는 헤더를 {alg: HS256, typ: JWT}로 고정하고, 입력한 페이로드 JSON과 비밀 키로 HMAC-SHA-256 서명을 계산해 토큰을 만들어 줍니다. 페이로드는 한 번 해석된 뒤 공백 없는 형태로 다시 직렬화되어 인코딩되며, 한글 같은 문자도 UTF-8로 처리됩니다. 계산은 브라우저의 암호 기능으로 이루어져 값이 서버로 전송되지 않습니다.",
      ],
    },
    {
      kind: "example",
      forceTitle: true,
      title: "기본 입력과 구성",
      rows: [
        ["기본 페이로드", "sub 1234567890 · name John Doe · iat 1700000000"],
        ["기본 비밀 키", "your-256-bit-secret (학습용 예시 값)"],
        ["헤더 부분", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9 (고정)"],
        ["iat 1700000000의 의미", "UTC 2023년 11월 14일 22:13:20 (1970년부터 흐른 초)"],
        ["JSON이 올바르지 않을 때", "페이로드가 올바른 JSON 형식이 아니라는 안내가 표시됨"],
      ],
      note: "exp, iat 같은 시각 값은 밀리초가 아니라 1970년 1월 1일 0시(UTC)부터 흐른 초 단위의 숫자로 넣습니다.",
    },
    {
      kind: "caution",
      forceTitle: true,
      title: "안전하게 쓰기 위한 점",
      items: [
        { t: "페이로드는 암호화되지 않습니다", d: "페이로드는 변환만 되어 있어 누구나 토큰을 풀어서 내용을 볼 수 있습니다. 비밀번호나 개인 정보는 담지 마세요." },
        { t: "실제 서비스의 비밀 키는 입력하지 마세요", d: "이 도구는 테스트와 학습용입니다. 운영 환경에서 쓰는 키는 어디에도 입력하지 않는 것이 원칙입니다." },
        { t: "만료 시각이나 발급 시각은 자동으로 채워지지 않습니다", d: "iat와 exp는 직접 넣어야 하고, 기본 예시의 iat는 고정된 과거 값입니다. 만든 토큰의 유효성을 검증하는 기능도 없습니다." },
      ],
    },
    {
      kind: "usecase",
      forceTitle: true,
      title: "이런 때 쓰면 좋습니다",
      items: [
        { d: "인증 서버를 만들며 테스트용 토큰이 필요할 때 페이로드만 바꿔 빠르게 만들어 볼 수 있습니다." },
        { d: "JWT의 구조를 처음 공부할 때 입력을 바꿔 가며 세 부분이 어떻게 달라지는지 확인해 보세요." },
        { d: "API 문서나 예제 코드에 넣을 샘플 토큰을 만들어 둘 때 활용할 수 있습니다." },
      ],
    },
  ],
  sources: [
    { label: "RFC 7519 — JSON Web Token (JWT)", url: "https://www.rfc-editor.org/rfc/rfc7519", note: "JWT가 URL에 안전한 압축 표현이며, exp·iat 같은 등록 클레임이 선택 사항이고 시각 값은 1970년부터의 초 단위라는 정의" },
  ],
};

export default c;
