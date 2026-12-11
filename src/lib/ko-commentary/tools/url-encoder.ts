import type { Commentary } from "../types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "범위 선택이 결과를 좌우합니다",
      "forceTitle": true,
      "paras": [
        "인코딩과 디코딩 모드에 더해 \"구성 요소\"와 \"전체 URL\" 중 하나를 고릅니다. 구성 요소 방식은 URL의 한 조각(검색어 같은 값)을 통째로 안전하게 바꾸므로 ? & = / # 같은 구분 문자까지 모두 %XX로 바꿉니다. 전체 URL 방식은 주소의 구조를 유지하려고 이 구분 문자는 그대로 두고 나머지만 바꿉니다.",
        "한글 한 글자는 UTF-8로 3바이트라서 %가 세 번 이어집니다. \"한글\"은 %ED%95%9C%EA%B8%80이 됩니다. 공백은 + 가 아니라 %20로 바뀝니다."
      ]
    },
    {
      "kind": "example",
      "title": "같은 입력, 두 가지 범위",
      "forceTitle": true,
      "rows": [
        [
          "a b&c=d/e?f#g (구성 요소)",
          "a%20b%26c%3Dd%2Fe%3Ff%23g"
        ],
        [
          "a b&c=d/e?f#g (전체 URL)",
          "a%20b&c=d/e?f#g"
        ],
        [
          "https://example.com/검색?q=한 글&x=1#top (전체 URL)",
          "https://example.com/%EA%B2%80%EC%83%89?q=%ED%95%9C%20%EA%B8%80&x=1#top"
        ],
        [
          "같은 주소를 구성 요소로",
          "https%3A%2F%2Fexample.com%2F… — :// 까지 바뀌어 주소로는 쓸 수 없음"
        ],
        [
          "100% 완료 (두 방식 모두)",
          "100%25%20%EC%99%84%EB%A3%8C — %는 항상 %25"
        ],
        [
          "a+b",
          "구성 요소 a%2Bb, 전체 URL a+b — 더하기는 전체 URL 방식에서는 그대로"
        ]
      ]
    },
    {
      "kind": "caution",
      "title": "되돌릴 때 알아 둘 점",
      "forceTitle": true,
      "items": [
        {
          "t": "디코딩에서 + 는 공백이 아닙니다",
          "d": "\"a+b%20c\"를 풀면 \"a+b c\"가 됩니다. 폼 데이터(application/x-www-form-urlencoded)의 + 를 공백으로 읽는 방식과는 다릅니다."
        },
        {
          "t": "전체 URL 디코딩은 일부를 남깁니다",
          "d": "%2F %3F %26 %23은 구분 문자라서 전체 URL 방식으로 풀면 그대로 남고, 한글(%EA%B0%80)만 풀립니다. 구성 요소 방식은 모두 풀립니다."
        },
        {
          "t": "잘린 입력은 오류",
          "d": "%E0%A4%A처럼 끝이 잘린 입력을 디코딩하면 오류 표시가 나옵니다."
        }
      ]
    }
  ]
};

export default c;
