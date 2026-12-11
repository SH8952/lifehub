import type { Commentary } from "../types";

const c: Commentary = {
  "sections": [
    {
      "kind": "concept",
      "title": "탭 두 개: 공기압 안내와 사이즈 해석",
      "forceTitle": true,
      "paras": [
        "\"공기압 추천\" 탭에서 차량 유형을 다섯 가지 중에서 고르면 권장 공기압이 psi, kPa, bar로 함께 나옵니다. \"사이즈 해석\" 탭에서는 타이어 옆면에 적힌 205/55R16 같은 숫자에서 옆면 높이와 타이어 바깥지름을 계산합니다."
      ]
    },
    {
      "kind": "example",
      "title": "차량 유형별 권장 범위",
      "forceTitle": true,
      "rows": [
        [
          "경차",
          "30–33 psi (207–228 kPa / 2.1–2.3 bar)"
        ],
        [
          "준중형차",
          "32–35 psi (221–241 kPa / 2.2–2.4 bar)"
        ],
        [
          "중형차",
          "33–36 psi (228–248 kPa / 2.3–2.5 bar)"
        ],
        [
          "SUV/RV",
          "35–38 psi (241–262 kPa / 2.4–2.6 bar)"
        ],
        [
          "수입차(세단)",
          "32–36 psi (221–248 kPa / 2.2–2.5 bar)"
        ]
      ],
      "note": "위키백과(Pounds per square inch)에 1psi가 약 6.895kPa라고 나와 있습니다. kPa는 psi에 이 값을 곱해 반올림하고, bar는 약 0.0689를 곱한 값입니다."
    },
    {
      "kind": "usecase",
      "title": "사이즈 숫자 읽기와 계산",
      "forceTitle": true,
      "paras": [
        "위키백과(Tire code)에 따르면 205/55R16에서 205는 타이어 단면 폭(mm), 55는 폭에 대한 옆면 높이의 비율(%), R은 래디얼 구조, 16은 휠 지름(인치)입니다. 도구는 옆면 높이 = 폭 × 편평비 ÷ 100, 바깥지름 = 림 지름 × 25.4 + 옆면 높이 × 2로 계산합니다.",
        "205/55R16은 옆면 높이 112.8mm, 바깥지름 632mm(24.9인치)입니다. 225/45R17은 101.3mm와 634mm, 175/65R14는 113.8mm와 583mm, 265/70R16은 185.5mm와 777mm가 됩니다. 타이어를 바꿨을 때 바깥지름이 크게 달라지는지 가늠하는 용도로 쓸 수 있습니다."
      ]
    },
    {
      "kind": "caution",
      "title": "기억해 둘 점",
      "forceTitle": true,
      "items": [
        {
          "t": "지정 공기압이 우선",
          "d": "표의 값은 차량 유형별 일반 범위입니다. 실제 값은 운전석 문 안쪽 스티커나 차량 사용 설명서의 지정 수치를 따르세요."
        },
        {
          "t": "입력 범위",
          "d": "폭·편평비·림 지름 중 하나라도 0이거나 비어 있거나 음수이면 결과가 나오지 않습니다. 림 지름에는 15.5처럼 소수도 넣을 수 있습니다."
        },
        {
          "t": "계산상의 값",
          "d": "나오는 바깥지름은 표기된 사이즈로 계산한 값이며 실제 타이어는 제조사와 마모 정도에 따라 조금씩 다를 수 있습니다."
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Tire code — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Tire_code",
      "note": "타이어 사이즈 표기의 폭(mm)·편평비·래디얼(R)·림 지름(인치) 의미"
    },
    {
      "label": "Pounds per square inch — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Pounds_per_square_inch",
      "note": "1psi가 약 6.895kPa라는 설명"
    }
  ]
};

export default c;
