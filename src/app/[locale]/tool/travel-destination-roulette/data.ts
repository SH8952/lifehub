export type Locale = "ko" | "en" | "ja" | "es";

export interface FaqItem {
  q: string;
  a: string;
}

export interface i18nData {
  title: string;
  subtitle: string;
  spinBtn: string;
  themeLabel: string;
  reasonLabel: string;
  howTitle: string;
  howSteps: string[];
  faq: FaqItem[];
  disclaimer: string;
  footer: string;
  /** 한국어 전용 조건 선택(계절·동행·예산) 문구. 없으면 필터 UI가 나타나지 않는다. */
  filters?: {
    seasonLabel: string;
    companionLabel: string;
    budgetLabel: string;
    any: string;
    tagsLabel: string;
    /** {list}는 조건을 뺀 항목 이름으로 바뀐다. */
    relaxedNote: string;
  };
}

export const data: Record<Locale, i18nData> = {
  ko: {
    title: "여행지 추천 룰렛",
    subtitle: "계절·동행·예산을 고르고 룰렛을 돌려 지금 떠나기 좋은 여행 분위기와 테마를 추천받아 보세요.",
    spinBtn: "룰렛 돌리기",
    themeLabel: "추천 여행 테마",
    reasonLabel: "추천 이유",
    howTitle: "사용 방법",
    howSteps: [
      "원하면 계절·동행·예산을 고릅니다. 고르지 않으면 「상관없음」으로 두고 15가지 테마 전체에서 뽑습니다.",
      "\"룰렛 돌리기\" 버튼을 누릅니다.",
      "조건에 맞는 테마 중 하나가 무작위로 선택되어 테마 이름, 추천 이유, 어울리는 조건이 함께 표시됩니다.",
      "추천받은 테마에 어울리는 구체적인 여행지를 직접 검색해보세요.",
      "검색할 때 여행 가능 기간과 세부 예산을 더하면 후보를 더 좁힐 수 있습니다.",
    ],
    faq: [
      { q: "특정 지역이나 국가를 추천해주나요?", a: "아니요, 특정 장소가 아닌 여행의 분위기와 테마를 추천합니다. 추천받은 테마로 원하는 지역을 직접 검색해보세요." },
      { q: "같은 결과가 반복되나요?", a: "무작위 선택이므로 같은 결과가 다시 나올 수도 있습니다. 다시 돌려 새로운 테마를 받아보세요." },
      { q: "총 몇 가지 테마가 나올 수 있나요?", a: "15가지 여행 테마가 준비되어 있습니다. 조건을 고르지 않으면 15가지 전체에서, 조건을 고르면 그 조건에 맞는 테마만 후보가 되어 후보 수가 줄어듭니다." },
      { q: "예산이나 계절도 고려해서 추천하나요?", a: "네, 계절(봄·여름·가을·겨울), 동행(혼자·연인·부부·친구·가족), 예산(알뜰·보통·여유)을 고를 수 있습니다. 세 가지 모두 선택 사항이며, 실제 날씨나 요금, 여행 기간은 반영하지 않습니다." },
      { q: "조건에 맞는 테마가 없으면 어떻게 되나요?", a: "현재 테마 구성에서는 어떤 조건 조합을 골라도 최소 2개의 테마가 후보로 남습니다. 만약 후보가 하나도 없으면 예산, 동행, 계절 순서로 조건을 하나씩 빼면서 찾고, 어떤 조건을 뺐는지 결과 위에 안내합니다." },
      { q: "계절·동행·예산 표시는 어떤 기준인가요?", a: "각 테마의 분위기를 기준으로 이 사이트가 붙인 가벼운 분류입니다. 실제 날씨, 비용, 운영 여부를 확인한 정보가 아니므로 예약 전에는 최신 정보를 직접 확인해 주세요." },
      { q: "여행지를 못 정하고 있을 때 도움이 되나요?", a: "네, 선택지가 너무 많아 고민될 때 방향성 하나를 무작위로 제시해주므로 결정을 시작하는 계기로 활용하기 좋습니다." },
    ],
    disclaimer: "이 도구는 특정 지역을 추천하지 않으며 여행 테마만 재미로 제안합니다.",
    footer: "모든 처리는 로컬에서 즉시 이루어집니다.",
    filters: {
      seasonLabel: "계절",
      companionLabel: "동행",
      budgetLabel: "예산",
      any: "상관없음",
      tagsLabel: "어울리는 조건",
      relaxedNote: "조건에 딱 맞는 테마가 없어 {list} 조건을 빼고 골랐습니다.",
    },
  },
  en: {
    title: "Travel Mood Roulette",
    subtitle: "Spin the roulette to get a travel mood and theme recommendation for your next trip.",
    spinBtn: "Spin the Roulette",
    themeLabel: "Recommended Travel Theme",
    reasonLabel: "Why This Fits",
    howTitle: "How to Use",
    howSteps: [
      "Click \"Spin the Roulette.\"",
      "One of 15 travel themes is randomly selected and shown.",
      "Search for a specific destination that fits the recommended theme.",
      "Narrow things down further by searching the recommended theme alongside your budget, travel dates, and season.",
    ],
    faq: [
      { q: "Does it recommend specific regions or countries?", a: "No, it recommends a travel mood and theme rather than a specific place. Use the theme to search for a destination you like." },
      { q: "Can the same result repeat?", a: "Since it's random, the same result can appear again. Spin again for a new theme." },
      { q: "How many total themes are possible?", a: "There are 15 travel themes in the pool, so spinning repeatedly introduces you to a variety of travel moods." },
      { q: "Does it consider my budget or the season?", a: "No, this tool only randomly suggests a mood and theme. Please factor in your own budget, season, and trip length based on the recommended theme." },
      { q: "Does this help when I can't decide where to go?", a: "Yes, when there are too many options to consider, getting a single random direction can be a helpful starting point for making a decision." },
    ],
    disclaimer: "This tool does not recommend specific regions and only suggests a travel theme for fun.",
    footer: "All processing happens instantly, locally in your browser.",
  },
  ja: {
    title: "旅行先ムードルーレット",
    subtitle: "ルーレットを回して今行くのに良い旅行の雰囲気とテーマのおすすめを受け取りましょう。",
    spinBtn: "ルーレットを回す",
    themeLabel: "おすすめ旅行テーマ",
    reasonLabel: "おすすめの理由",
    howTitle: "使用方法",
    howSteps: [
      "「ルーレットを回す」ボタンを押します。",
      "15種類の旅行テーマの中から1つがランダムに選ばれて表示されます。",
      "おすすめされたテーマに合う具体的な旅行先を自分で検索してみてください。",
      "おすすめされたテーマに予算や旅行可能期間、季節を加えて検索すると、より具体的な旅行先に絞り込めます。",
    ],
    faq: [
      { q: "特定の地域や国をおすすめしてくれますか？", a: "いいえ、特定の場所ではなく旅行の雰囲気とテーマをおすすめします。おすすめされたテーマで希望の地域を自分で検索してみてください。" },
      { q: "同じ結果が繰り返されますか？", a: "ランダム選択なので同じ結果が再び出ることもあります。もう一度回して新しいテーマを受け取ってみてください。" },
      { q: "全部で何通りのテーマがありますか？", a: "15種類の旅行テーマが用意されており、何度も回すことで様々な旅行の雰囲気に出会えます。" },
      { q: "予算や季節も考慮して推薦してくれますか？", a: "いいえ、このツールは旅行の雰囲気とテーマのみをランダムに提案します。予算・季節・旅行期間は、おすすめされたテーマを基にご自身で検討してください。" },
      { q: "旅行先を決められないときに役立ちますか？", a: "はい、選択肢が多すぎて迷っているときに、方向性を一つランダムに提示してくれるため、決断を始めるきっかけとして活用できます。" },
    ],
    disclaimer: "このツールは特定の地域を推薦せず、旅行テーマのみを楽しく提案します。",
    footer: "すべての処理はローカルで即座に行われます。",
  },
  es: {
    title: "Ruleta de Ambiente de Viaje",
    subtitle: "Gira la ruleta para obtener una recomendación de ambiente y tema de viaje para tu próxima escapada.",
    spinBtn: "Girar la Ruleta",
    themeLabel: "Tema de Viaje Recomendado",
    reasonLabel: "Por Qué Encaja",
    howTitle: "Cómo Usar",
    howSteps: [
      "Haz clic en \"Girar la Ruleta.\"",
      "Se selecciona y muestra al azar uno de 15 temas de viaje.",
      "Busca un destino específico que encaje con el tema recomendado.",
      "Reduce aún más las opciones buscando el tema recomendado junto con tu presupuesto, fechas de viaje y la temporada.",
    ],
    faq: [
      { q: "¿Recomienda regiones o países específicos?", a: "No, recomienda un ambiente y tema de viaje en lugar de un lugar específico. Usa el tema para buscar un destino que te guste." },
      { q: "¿Puede repetirse el mismo resultado?", a: "Como es aleatorio, el mismo resultado puede aparecer de nuevo. Gira otra vez para un nuevo tema." },
      { q: "¿Cuántos temas totales son posibles?", a: "Hay 15 temas de viaje en el conjunto, así que girar repetidamente te presenta una variedad de ambientes de viaje." },
      { q: "¿Considera mi presupuesto o la temporada?", a: "No, esta herramienta solo sugiere al azar un ambiente y tema. Ten en cuenta tu propio presupuesto, temporada y duración del viaje según el tema recomendado." },
      { q: "¿Ayuda cuando no puedo decidir a dónde ir?", a: "Sí, cuando hay demasiadas opciones que considerar, obtener una sola dirección aleatoria puede ser un buen punto de partida para tomar una decisión." },
    ],
    disclaimer: "Esta herramienta no recomienda regiones específicas y solo sugiere un tema de viaje por diversión.",
    footer: "Todo el procesamiento ocurre instantáneamente, de forma local.",
  },
};
