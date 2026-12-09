import type { Commentary } from "../types";

const c: Commentary = {
  sections: [
    {
      kind: "concept",
      forceTitle: true,
      title: "올리면 바로 흑백으로 바뀝니다",
      paras: [
        "이 도구에는 조절 슬라이더가 없습니다. 이미지를 올리면 브라우저의 캔버스 필터(grayscale)를 완전히 적용한 결과가 곧바로 만들어지고, 다운로드 버튼으로 받을 수 있습니다. 색 정보만 제거할 뿐 이미지의 가로세로 크기는 그대로 유지됩니다.",
        "결과 파일 이름은 result입니다. 원본이 PNG이면 result.png, WebP이면 result.webp(브라우저가 지원하는 경우), 그 밖의 형식은 result.jpg로 저장되며 JPG·WebP는 품질 0.92로 저장됩니다. 다른 이미지를 올리면 이전 결과는 새 결과로 교체됩니다.",
      ],
    },
    {
      kind: "example",
      forceTitle: true,
      title: "결과를 확인하는 방법",
      rows: [
        ["빨간 꽃 사진", "붉은 색조가 사라지고 밝기 차이만 남은 회색 톤 사진"],
        ["PNG 로고 업로드", "result.png로 저장 (투명한 부분은 유지)"],
        ["JPG 사진 업로드", "result.jpg로 저장"],
        ["문서 스캔 사진", "색이 빠져 글자와 배경의 대비가 단순해짐"],
      ],
      note: "컬러 원본이 필요할 수 있으니 흑백 결과를 저장한 뒤에도 원본 파일은 따로 보관하세요.",
    },
    {
      kind: "caution",
      forceTitle: true,
      title: "사용할 때 알아 둘 점",
      items: [
        { t: "색상은 복원되지 않습니다", d: "흑백 결과 파일에서는 색 정보가 사라져 다시 컬러로 되돌릴 수 없습니다." },
        { t: "대비는 따로 조정되지 않습니다", d: "색만 제거할 뿐 밝기나 명암 대비를 따로 키우지 않으므로, 대비가 낮은 사진은 흑백으로 바꿔도 밋밋해 보일 수 있습니다." },
        { t: "저장 형식에 주의하세요", d: "JPG는 투명한 배경을 지원하지 않으므로 투명 배경이 필요한 이미지는 PNG로 올리세요." },
      ],
    },
    {
      kind: "usecase",
      forceTitle: true,
      title: "이런 때 쓰면 좋습니다",
      items: [
        { d: "흑백 인쇄 전에 컬러 사진이 어떤 명암으로 나올지 미리 확인할 때 사용합니다." },
        { d: "컬러 요소가 많아 산만한 사진을 차분한 흑백 사진으로 바꿔 분위기를 살리고 싶을 때 좋습니다." },
        { d: "문서 스캔본이나 서류 사진의 색을 빼서 파일 용도를 통일할 때도 쓸 수 있습니다." },
      ],
    },
  ],
  sources: [
    { label: "Wikipedia — Grayscale", url: "https://en.wikipedia.org/wiki/Grayscale", note: "흑백 이미지가 밝기 정보만 담고 보통 8비트 256단계로 저장된다는 설명" },
  ],
};

export default c;
