import type { Commentary } from "../types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      forceTitle: true,
      title: "HTML 코드에서 특별한 다섯 글자를 안전한 표기로 바꿉니다",
      paras: [
        "인코딩 모드는 & < > \" ' 다섯 글자만 &amp; &lt; &gt; &quot; &#39; 로 바꿔서, 코드를 화면에 글자 그대로 보여 주거나 속성 값 안에 넣을 수 있게 합니다. 한글이나 이모지, 그 밖의 글자는 건드리지 않고 그대로 둡니다.",
        "디코딩 모드는 브라우저가 HTML을 읽는 규칙을 그대로 써서 엔티티를 되돌립니다. 그래서 &amp; 같은 기본 표기뿐 아니라 &copy;(©)나 &#44032;(가)처럼 이름이나 숫자로 적은 엔티티도 문자로 바뀝니다.",
      ],
    },
    {
      kind: "example",
      forceTitle: true,
      title: "한 줄을 양방향으로 바꿔 보면",
      rows: [
        ["인코딩 입력", "<div class=\"box\">Hello & \"World\"</div>"],
        ["인코딩 결과", "&lt;div class=&quot;box&quot;&gt;Hello &amp; &quot;World&quot;&lt;/div&gt;"],
        ["디코딩 입력", "&lt;b&gt;굵게&lt;/b&gt; &copy; 2026"],
        ["디코딩 결과", "<b>굵게</b> © 2026"],
      ],
      note: "인코딩은 & 부터 차례로 처리하기 때문에 이미 변환된 글을 다시 인코딩하면 &amp;lt; 처럼 한 번 더 겹쳐서 바뀝니다. 이중으로 변환했다면 디코딩을 한 번 더 해서 확인하세요.",
    },
    {
      kind: "caution",
      forceTitle: true,
      title: "쓰기 전에 알아둘 점",
      items: [
        { t: "모드를 바꾸면 입력창이 예시 문장으로 바뀝니다.", d: "인코딩과 디코딩 버튼을 누르는 순간 입력창에 적어 둔 글이 사라지고 해당 모드의 예시가 들어갑니다. 바꾸기 전에 필요한 글은 따로 복사해 두세요." },
        { t: "이 변환만으로 보안이 해결되지는 않습니다.", d: "자바스크립트나 주소 안에 넣는 값은 규칙이 다르므로, 사용자 입력을 다루는 서비스에서는 쓰는 위치에 맞는 처리를 따로 해야 합니다." },
        { t: "공백 문자는 눈으로 구별하기 어렵습니다.", d: "디코딩하면 줄바꿈 안 되는 공백(&nbsp;)이 보통 공백처럼 보이는 문자로 바뀝니다. 결과에서 공백이 이상하게 동작한다면 이 부분을 확인하세요." },
      ],
    },
    {
      kind: "usecase",
      forceTitle: true,
      title: "이럴 때 써 보세요",
      items: [
        { d: "블로그나 문서에 HTML 코드 예시를 태그가 해석되지 않게 그대로 보여 주고 싶을 때." },
        { d: "소스에 &lt; &gt; 로 가득한 문자열이 있는데 원래 코드가 무엇이었는지 읽고 싶을 때." },
        { d: "따옴표가 들어간 문구를 HTML 속성 값 안에 넣어야 할 때." },
      ],
    },
  ],
  sources: [
    { label: "WHATWG — Named character references", url: "https://html.spec.whatwg.org/multipage/named-characters.html", note: "HTML 이름 문자 참조(예: Aacute;)와 대응하는 코드 포인트를 정리한 표준 문서" },
  ],
};

export default c;
