import type { Commentary } from "../types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "패턴을 쓰면 바로 색이 입혀집니다",
      "forceTitle": true,
      "paras": [
        "\"/ ... /\" 칸에 패턴을, 아래 텍스트 칸에 시험할 글을 넣으면 일치한 부분이 노란색으로 강조되고 \"일치 결과 (2건)\"처럼 개수가 나옵니다. 소괄호로 묶은 부분이 있으면 그 아래에 \"캡처 그룹\" 목록이 나옵니다.",
        "처음 들어 있는 패턴은 (\\w+)@(\\w+\\.\\w+)이고 이메일 두 개가 들어 있는 영문이 함께 있어 결과는 2건입니다. 그룹은 [0][1]: hello, [0][2]: example.com처럼 \"몇 번째 일치의 몇 번째 그룹\"의 형태로 나열됩니다."
      ]
    },
    {
      "kind": "example",
      "title": "다섯 가지 플래그를 차례로 시험한 결과",
      "forceTitle": true,
      "rows": [
        [
          "g (모든 일치)",
          "끄면 첫 건만. 처음 예시가 2건에서 1건으로 줄어듦"
        ],
        [
          "i (대소문자 무시)",
          "ABC를 abc ABC에 적용하면 1건, 켜면 2건"
        ],
        [
          "m (여러 줄)",
          "^\\w를 두 줄 텍스트에 적용하면 끄면 1건, 켜면 2건"
        ],
        [
          "s (점이 줄바꿈도 일치)",
          "a.b를 a와 b 사이에서 줄을 바꾼 텍스트에 적용하면 끄면 0건, 켜면 1건"
        ],
        [
          "u (유니코드)",
          "\\p{L}+를 \"한글 abc\"에 적용하면 끄면 0건, 켜면 2건"
        ]
      ],
      "note": "MDN에 따르면 g는 문자열 안의 모든 일치를 찾고, s는 점(.)이 줄바꿈에도 일치하게 하고, m은 ^와 $를 각 줄의 처음과 끝에도 일치시키며, u는 \\p{…} 같은 유니코드 관련 기능을 켭니다."
    },
    {
      "kind": "caution",
      "title": "헷갈리기 쉬운 부분",
      "forceTitle": true,
      "items": [
        {
          "t": "\\w는 영문자·숫자·밑줄만",
          "d": "\"한글 abc\"에 \\w+를 쓰면 abc 한 건만 일치합니다. 한글을 잡으려면 u 플래그를 켜고 \\p{L}을 쓰세요."
        },
        {
          "t": "이름 붙은 그룹도 번호로 표시",
          "d": "(?<user>\\w+)처럼 이름을 붙여도 목록은 [0][1]처럼 번호로 나오고 이름은 표시되지 않습니다."
        },
        {
          "t": "일치하지 않은 그룹",
          "d": "(a)|(b)를 ab에 적용하면 [0][2]나 [1][1]이 undefined로 표시됩니다."
        },
        {
          "t": "빈 일치도 1건",
          "d": "a*를 baab에 적용하면 빈 일치까지 포함해 4건이 됩니다."
        },
        {
          "t": "잘못된 패턴",
          "d": "정규식이 올바르지 않다는 안내가 나오고, 패턴이 비어 있으면 0건입니다."
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "RegExp — MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp",
      "note": "플래그 g·i·m·s·u의 의미와 점의 기본 동작 설명"
    },
    {
      "label": "Unicode character class escape: \\p{…} — MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Unicode_character_class_escape",
      "note": "\\p{L}이 글자(Letter)를 뜻하며 유니코드 지원 모드에서만 쓸 수 있다는 설명"
    }
  ]
};

export default c;
