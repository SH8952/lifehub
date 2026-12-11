import type { Commentary } from "../types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "단어는 글자나 숫자가 이어진 덩어리입니다",
      "forceTitle": true,
      "paras": [
        "텍스트를 넣으면 오른쪽에 단어·횟수·비율 표가 많이 나온 순서로 나옵니다. 위쪽에는 \"총 단어 수 10 · 고유 단어 수 6\"처럼 합계가 나오고, 표에는 상위 50개까지만 나옵니다. 단어를 나누는 기준은 공백이 아니라 \"글자나 숫자가 이어진 부분\"입니다. MDN 문서에 따르면 \\p{L}은 유니코드 글자(Letter)를 뜻하므로 영어든 한글이든 글자가 이어지는 부분이 한 단어가 됩니다.",
        "한국어는 형태소 분석을 하지 않아 조사가 붙은 말이 그대로 하나의 단어입니다. \"오늘은 맑고 오늘도 맑다\"를 넣으면 \"오늘은\"과 \"오늘도\"가 서로 다른 단어로 세어집니다."
      ]
    },
    {
      "kind": "example",
      "title": "같은 문장을 설정만 바꿔 세어 보기",
      "forceTitle": true,
      "rows": [
        [
          "the cat and the dog and The bird. The end",
          "the 4(40.0%), and 2, cat·dog·bird·end 각 1 — 대소문자는 같게 셈"
        ],
        [
          "같은 문장 + \"대소문자 구분\" 켜기",
          "the 2, and 2, The 2, … — 단어가 6종류에서 7종류로 늘어남"
        ],
        [
          "같은 문장 + 최소 글자 수 4",
          "bird 1건, 비율 100.0%"
        ],
        [
          "a a a b b c",
          "a 3(50.0%), b 2(33.3%), c 1(16.7%)"
        ],
        [
          "b a b a c",
          "b, a, c 순서 — 횟수가 같으면 먼저 나온 쪽이 위"
        ]
      ]
    },
    {
      "kind": "caution",
      "title": "기호와 문자 종류에 따른 결과",
      "forceTitle": true,
      "items": [
        {
          "t": "아포스트로피·하이픈에서 끊김",
          "d": "don't는 don과 t로, e-mail은 e와 mail로 나뉩니다."
        },
        {
          "t": "전각·반각은 다른 글자",
          "d": "\"１２３\"과 \"123\", \"ａｂｃ\"와 \"abc\"는 서로 다른 단어로 세어집니다."
        },
        {
          "t": "최소 글자 수는 1~20",
          "d": "0을 넣으면 1로, 99를 넣으면 20으로 조정됩니다."
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Unicode character class escape: \\p{…} — MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Unicode_character_class_escape",
      "note": "\\p{L}이 유니코드 글자(Letter)를 뜻한다는 설명"
    }
  ]
};

export default c;
