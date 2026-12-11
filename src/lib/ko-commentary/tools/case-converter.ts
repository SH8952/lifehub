import type { Commentary } from "../types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "여덟 가지 표기를 한꺼번에 보여 줍니다",
      "forceTitle": true,
      "paras": [
        "입력한 글을 대문자(UPPER), 소문자(lower), 각 단어 첫 글자 대문자(Title Case), 문장형(Sentence case), camelCase, PascalCase, snake_case, kebab-case 여덟 가지로 동시에 바꿔 줍니다. 항목마다 복사 버튼이 있습니다.",
        "camel·pascal·snake·kebab 같은 변수 이름 형식은 입력을 먼저 단어로 나눠서 만듭니다. 공백, 밑줄, 하이픈에서 끊고, 소문자나 숫자 뒤에 대문자가 오는 지점(myVariable → my Variable)에서도 끊습니다."
      ]
    },
    {
      "kind": "example",
      "title": "입력별 결과",
      "forceTitle": true,
      "rows": [
        [
          "hello world foo",
          "camel helloWorldFoo · Pascal HelloWorldFoo · snake hello_world_foo · kebab hello-world-foo"
        ],
        [
          "myVariableName",
          "snake my_variable_name · kebab my-variable-name · Title My Variable Name"
        ],
        [
          "user_first-name",
          "camel userFirstName · Pascal UserFirstName · snake user_first_name"
        ],
        [
          "한글 text 변환",
          "camel 한글Text변환 · snake 한글_text_변환 — 한글은 대소문자가 없어 그대로"
        ]
      ]
    },
    {
      "kind": "caution",
      "title": "대문자가 연달아 있는 이름",
      "forceTitle": true,
      "items": [
        {
          "t": "약어는 쪼개지지 않습니다",
          "d": "HTMLParser처럼 대문자가 연속된 뒤 소문자가 오는 경우는 단어로 나누지 못해 camel이 htmlparser, snake가 htmlparser로 한 덩어리가 됩니다."
        },
        {
          "t": "XMLHttpRequest",
          "d": "snake가 xmlhttp_request로 나옵니다. getHTTPResponse는 get_httpresponse가 됩니다. 이런 이름은 직접 단어 사이에 공백을 넣어 입력하세요."
        },
        {
          "t": "문장형은 나머지를 소문자로",
          "d": "Sentence case는 첫 글자만 대문자로 하고 나머지를 모두 소문자로 바꾸므로 고유명사나 약어(NASA 등)도 소문자가 됩니다."
        }
      ]
    }
  ]
};

export default c;
