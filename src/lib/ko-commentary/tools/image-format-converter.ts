import type { Commentary } from "../types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      forceTitle: true,
      title: "세 가지 형식 사이에서 바꿔 저장합니다",
      paras: [
        "올린 이미지를 JPEG, PNG, WebP 중 하나로 다시 저장합니다. 기본 선택은 WebP이고, JPEG와 WebP는 품질(10~100%, 기본 85%)을 정할 수 있으며 PNG는 품질 값 없이 무손실로 저장됩니다.",
        "JPEG는 투명을 표현하지 못하기 때문에, JPEG로 저장할 때는 먼저 흰색 배경을 깐 뒤 그 위에 이미지를 올립니다. 그래서 투명한 PNG를 JPEG로 바꾸면 투명했던 부분이 흰색으로 채워지고, 이 경우 안내 문구가 함께 표시됩니다.",
      ],
    },
    {
      kind: "example",
      forceTitle: true,
      title: "어떤 형식이 어울리는지",
      rows: [
        ["JPEG", "사진처럼 색이 풍부한 이미지에 적합하고 호환성이 가장 넓습니다. 투명은 지원하지 않습니다."],
        ["PNG", "로고, 캡처 화면, 투명 배경이 필요한 이미지에 적합합니다. 무손실이라 사진은 용량이 커지기 쉽습니다."],
        ["WebP", "같은 화질이면 JPEG보다 작은 용량을 기대할 수 있고 투명도 표현합니다. 일부 오래된 프로그램에서는 열리지 않을 수 있습니다."],
      ],
      note: "파일 이름은 변환 후 converted.jpg, converted.png, converted.webp 중 하나로 저장됩니다.",
    },
    {
      kind: "caution",
      forceTitle: true,
      title: "변환할 때 조심할 점",
      items: [
        { t: "품질 값을 낮추면 되돌릴 수 없습니다.", d: "JPEG나 WebP로 저장하면 손실이 생기며, 다시 PNG로 바꿔도 사라진 화질은 돌아오지 않습니다. 원본은 따로 보관하세요." },
        { t: "투명 배경이 있는 이미지는 형식을 신중히 고르세요.", d: "JPEG로 바꾸면 흰 배경이 되고, PNG나 WebP로 바꾸면 투명이 유지됩니다." },
        { t: "브라우저가 읽지 못하는 형식은 열리지 않을 수 있습니다.", d: "사용하는 브라우저가 해석할 수 없는 이미지 형식은 불러오지 못합니다. 이 경우 다른 브라우저에서 시도해 보세요." },
        { t: "촬영 정보 같은 메타데이터는 포함되지 않습니다.", d: "다시 그려서 저장하므로 카메라 정보나 위치 정보가 결과 파일에 남지 않습니다." },
      ],
    },
    {
      kind: "usecase",
      forceTitle: true,
      title: "이렇게 활용합니다",
      items: [
        { d: "웹사이트에 올릴 이미지를 WebP로 바꿔 로딩 속도를 줄일 때." },
        { d: "WebP 파일을 열지 못하는 프로그램이나 사이트용으로 JPEG나 PNG로 되돌릴 때." },
        { d: "투명 배경 PNG를 문서나 메일용으로 흰 배경 JPEG로 만들 때." },
      ],
    },
  ],
  sources: [
    { label: "MDN — Image file type and format guide", url: "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types", note: "웹에서 쓰는 이미지 형식(JPEG, PNG, GIF, WebP, AVIF, SVG 등)의 특징과 지원 현황 비교" },
  ],
};

export default c;
