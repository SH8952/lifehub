import type { Commentary } from "../types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      forceTitle: true,
      title: "슬라이더 값을 브라우저의 필터 기능에 그대로 넘깁니다",
      paras: [
        "밝기와 대비는 각각 0%에서 200%까지 조절하며, 둘 다 처음 값은 100%입니다. 100%는 원본과 같다는 뜻이고, 이 값을 브라우저의 필터 기능(brightness, contrast)에 넘겨서 이미지를 캔버스에 다시 그립니다.",
        "밝기를 0%로 두면 완전한 검정 이미지가 되고, 대비를 0%로 두면 완전한 회색 이미지가 됩니다. 사진의 크기는 바뀌지 않고, 결과는 원본과 같은 형식으로 저장되며, JPG는 품질 0.92로 저장됩니다.",
      ],
    },
    {
      kind: "example",
      forceTitle: true,
      title: "값을 이렇게 정하면 이런 느낌입니다",
      rows: [
        ["밝기 100%, 대비 100%", "원본과 같음"],
        ["밝기 130%, 대비 100%", "전체적으로 밝아짐 — 어둡게 찍힌 실내 사진에 무난"],
        ["밝기 100%, 대비 120%", "밝은 곳은 더 밝게, 어두운 곳은 더 어둡게 보여 선명해짐"],
        ["밝기 100%, 대비 0%", "내용이 사라진 회색 한 장"],
        ["밝기 0%", "검정 한 장"],
      ],
      note: "한 번에 크게 바꾸기보다 100%에서 10~20%씩 움직이며 미리보기를 보는 편이 안전합니다.",
    },
    {
      kind: "caution",
      forceTitle: true,
      title: "한 번 날아간 부분은 되돌릴 수 없습니다",
      items: [
        { t: "밝기를 너무 올리면 밝은 부분이 흰색으로 뭉칩니다.", d: "하늘이나 흰 옷의 무늬가 사라지고 순백으로 변하면, 저장한 파일에서는 복원할 수 없습니다. 원본 파일은 따로 보관하세요." },
        { t: "대비를 너무 올리면 그림자 부분이 까맣게 뭉개집니다.", d: "어두운 영역의 디테일이 한꺼번에 검정이 될 수 있으니 어두운 곳이 많은 사진은 대비를 적게 올리세요." },
        { t: "밝기와 대비는 함께 영향을 줍니다.", d: "밝기를 먼저 맞추고 대비를 조정한 뒤 다시 밝기를 살짝 돌려 보면 균형을 잡기 쉽습니다." },
        { t: "JPG는 저장할 때마다 조금씩 화질이 떨어집니다.", d: "같은 파일을 여러 번 가공해서 다시 저장하기보다 원본에서 한 번에 원하는 값을 정하세요." },
      ],
    },
    {
      kind: "usecase",
      forceTitle: true,
      title: "이런 사진에 쓰입니다",
      items: [
        { d: "실내에서 어둡게 찍힌 사진을 메신저나 SNS에 올리기 전에 밝게 만들 때." },
        { d: "흐릿해 보이는 문서 사진의 대비를 높여 글자를 읽기 쉽게 만들 때." },
        { d: "스캔한 흑백 그림의 회색 바탕을 살짝 밝혀 깔끔하게 정리할 때." },
      ],
    },
  ],
  sources: [
    { label: "brightness() — MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/brightness", note: "100%는 입력과 같고 0%는 완전한 검정이라는 설명" },
    { label: "contrast() — MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/contrast", note: "100%는 입력과 같고 0%는 완전한 회색이라는 설명" },
  ],
};

export default c;
