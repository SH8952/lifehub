// 한국어 도구 해설(KoCommentary) 데이터 형식.
// 내용은 도구마다 직접 작성하고, 제목·순서·표시 형태는 도구 id 해시로 달라진다(KoCommentary.tsx).
export type SectionKind = "concept" | "example" | "caution" | "usecase";

export interface Section {
  kind: SectionKind;
  /** 도구 맞춤 제목(선택). 없으면 종류별 제목 후보 중에서 고른다. */
  title?: string;
  /** true면 title을 항상 사용한다(계산기가 아닌 도구 등 공통 제목 후보가 어울리지 않을 때). */
  forceTitle?: boolean;
  paras?: string[];
  items?: { t?: string; d: string }[];
  rows?: [string, string][];
  note?: string;
}

export interface Source {
  label: string;
  url: string;
  /** 이 자료가 뒷받침하는 내용을 한 줄로(선택). */
  note?: string;
}

export interface Commentary {
  sections: Section[];
  /** 사실·수치·표준을 다루는 도구에만 붙이는 외부 참고 자료. 열어서 확인한 자료만 넣는다. */
  sources?: Source[];
}
