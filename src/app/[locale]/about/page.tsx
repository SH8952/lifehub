import { getTranslations, setRequestLocale } from "next-intl/server";
import { SITE_URL, pageAlternates } from "@/lib/seo";
import { BackLink } from "@/components/back-link";

type Locale = "ko" | "en" | "ja" | "es";

interface Section {
  heading: string;
  body: string;
}

interface PageContent {
  title: string;
  subtitle: string;
  sections: Section[];
}

const pageMeta: Record<Locale, { title: string; description: string }> = {
  ko: { title: "LifeHub 소개", description: "LifeHub가 어떤 서비스인지 소개합니다" },
  en: { title: "About LifeHub", description: "Learn about what LifeHub is and why we built it" },
  ja: { title: "LifeHubについて", description: "LifeHubがどのようなサービスかをご紹介します" },
  es: { title: "Acerca de LifeHub", description: "Descubre qué es LifeHub y por qué lo creamos" },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = locale as Locale;
  const m = pageMeta[lang] ?? pageMeta.ko;
  const title = `${m.title} | LifeHub`;
  return {
    title,
    description: m.description,
    alternates: pageAlternates(locale, "/about"),
    openGraph: {
      title,
      description: m.description,
      url: `${SITE_URL}/${locale}/about`,
    },
  };
}

const content: Record<Locale, PageContent> = {
  ko: {
    title: "LifeHub 소개",
    subtitle: "일상에 필요한 도구를 한곳에",
    sections: [
      {
        heading: "LifeHub란",
        body: "LifeHub는 일상 생활에서 자주 필요한 계산기와 유틸리티 도구를 한곳에 모아둔 무료 서비스입니다. 건강·재무·여행·생활 전반에 걸친 다양한 도구를 회원가입 없이 바로 이용하실 수 있습니다.",
      },
      {
        heading: "왜 LifeHub인가요",
        body: "많은 계산기 서비스가 광고나 회원가입, 복잡한 절차로 이용을 불편하게 만듭니다. LifeHub는 필요한 도구를 검색하거나 카테고리에서 찾아 바로 사용할 수 있도록 만들어졌으며, 대부분의 계산은 서버 전송 없이 브라우저에서 직접 처리되어 더 빠르고 프라이버시 친화적입니다.",
      },
      {
        heading: "다양한 언어 지원",
        body: "한국어, 영어, 일본어, 스페인어 4개 언어로 서비스를 제공하고 있으며, 전 세계 사용자가 자신의 언어로 편리하게 이용할 수 있도록 계속 확장해 나가고 있습니다.",
      },
      {
        heading: "운영자 안내",
        body: "LifeHub는 개인 개발자 한 명이 기획부터 개발, 도구 해설 작성, 운영까지 직접 맡고 있는 서비스입니다. 도구 주제는 날짜 계산, 대출 이자, 사이즈 변환처럼 일상에서 실제로 마주치는 계산과 확인 작업에서 고르고, 직접 값을 넣어 보며 결과를 확인합니다.\n\n도구 해설과 예시는 AI 도구의 도움을 받아 작성하며, 운영자가 계산식과 수치, 표현을 확인한 뒤 게시합니다. 틀린 내용이나 오류를 발견하시면 아래 이메일로 알려 주세요. 확인한 뒤 해당 페이지를 수정합니다. 새로운 도구 제안이나 개선 의견도 언제든 환영합니다.",
      },
      {
        heading: "광고와 무료 운영 안내",
        body: "LifeHub는 전적으로 무료로 제공되며, 서비스 운영 비용은 페이지에 노출되는 광고를 통해 충당하고 있습니다. 광고는 콘텐츠 이용을 방해하지 않는 선에서 최소한으로 배치하려 노력하고 있으며, 입력하신 계산 데이터 자체는 광고 목적으로 수집되지 않습니다.",
      },
      {
        heading: "앞으로의 계획",
        body: "현재도 새로운 계산기와 유틸리티 도구를 꾸준히 추가하고 있으며, 기존 도구의 정확도와 사용성을 개선하는 작업도 함께 진행하고 있습니다. 사용자분들이 제안해 주시는 아이디어는 다음 업데이트의 우선순위를 정하는 데 큰 도움이 됩니다.",
      },
      {
        heading: "기술적으로 어떻게 만들어졌나요",
        body: "LifeHub는 Next.js 기반으로 제작되었으며, 대부분의 계산 로직은 서버가 아닌 사용자의 브라우저에서 자바스크립트로 직접 실행됩니다. 이 방식 덕분에 서버 부하 없이도 많은 사용자가 동시에 이용할 수 있고, 응답 속도도 더 빠릅니다.",
      },
      {
        heading: "계산 결과의 정확도는 어떻게 확인하나요",
        body: "각 도구를 출시하기 전에 공식 자료(세법, 공공기관 고시 요율 등)와 여러 참고 사례를 바탕으로 계산 로직을 검증합니다. 다만 세법이나 정책은 수시로 바뀔 수 있으므로, 중요한 의사결정 전에는 반드시 최신 공식 정보와 전문가 확인을 함께 거치시길 권장드립니다.",
      },
      {
        heading: "문의하기",
        body: "궁금한 점이나 제안하고 싶은 아이디어가 있으시면 아래 이메일로 편하게 연락해 주세요.\n\nskysmoga@gmail.com",
      },
    ],
  },
  en: {
    title: "About LifeHub",
    subtitle: "Everyday tools, all in one place",
    sections: [
      {
        heading: "What is LifeHub",
        body: "LifeHub is a free service that brings together the calculators and utility tools people need in everyday life. From health and finance to travel and daily living, a wide range of tools is available instantly, with no sign-up required.",
      },
      {
        heading: "Why LifeHub",
        body: "Many calculator sites are cluttered with intrusive requirements like mandatory sign-ups or complicated steps. LifeHub is built so you can search for or browse to the tool you need and use it right away — and because most calculations run directly in your browser rather than on a server, it's both faster and more privacy-friendly.",
      },
      {
        heading: "Multiple Languages",
        body: "LifeHub is available in Korean, English, Japanese, and Spanish, and we continue to expand so that users around the world can use it comfortably in their own language.",
      },
      {
        heading: "About the Operator",
        body: "LifeHub is run by a single independent developer who handles everything from planning and development to writing the tool guides. Tool topics come from calculations and checks people actually run into in daily life, such as date math, loan interest, and size conversion, and each result is checked by entering real values by hand.\n\nThe guides and examples are written with the help of AI tools, and the operator checks the formulas, figures, and wording before publishing. If you find a mistake, please tell us at the email address below and we will review and correct the page. Suggestions for new tools or improvements are always welcome.",
      },
      {
        heading: "Free & Ad-Supported",
        body: "LifeHub is completely free to use. Running the service is funded through ads shown on the pages, which we try to keep minimal and unobtrusive. The calculation data you enter is never collected for advertising purposes.",
      },
      {
        heading: "What's Next",
        body: "We're continuously adding new calculators and utility tools, while also improving the accuracy and usability of existing ones. Ideas suggested by users play a big role in shaping what gets prioritized in future updates.",
      },
      {
        heading: "How It's Built",
        body: "LifeHub is built on Next.js, and most of the calculation logic runs directly in your browser as JavaScript rather than on a server. This keeps response times fast and lets many users use the site at once without placing load on our servers.",
      },
      {
        heading: "How We Verify Calculation Accuracy",
        body: "Before releasing each tool, we build its calculation logic against official sources (tax law, publicly announced rate schedules, and similar references) and cross-check it against multiple examples. Because tax law and policy can change, we recommend double-checking against the latest official information — and a professional — before any important decision.",
      },
      {
        heading: "Get in Touch",
        body: "If you have a question or an idea you'd like to share, feel free to reach out at:\n\nskysmoga@gmail.com",
      },
    ],
  },
  ja: {
    title: "LifeHubについて",
    subtitle: "日常に必要なツールを一箇所に",
    sections: [
      {
        heading: "LifeHubとは",
        body: "LifeHubは、日常生活でよく必要とされる計算機やユーティリティツールを一箇所にまとめた無料サービスです。健康・財務・旅行・生活全般にわたる多彩なツールを、会員登録なしですぐにご利用いただけます。",
      },
      {
        heading: "LifeHubが選ばれる理由",
        body: "多くの計算機サービスは、広告や会員登録、複雑な手順によって利用しづらくなっています。LifeHubは、必要なツールを検索またはカテゴリから見つけてすぐに使えるように作られており、ほとんどの計算はサーバーに送信せずブラウザ内で直接処理されるため、より高速でプライバシーに配慮された設計になっています。",
      },
      {
        heading: "多言語対応",
        body: "韓国語・英語・日本語・スペイン語の4言語でサービスを提供しており、世界中のユーザーが自分の言語で快適に利用できるよう、今後も拡張を続けていきます。",
      },
      {
        heading: "運営者について",
        body: "LifeHubは、個人開発者1人が企画・開発からツール解説の執筆、運営までを担っているサービスです。ツールのテーマは、日付の計算、ローン金利、サイズ変換など、日常で実際に出会う計算や確認作業から選び、自分で値を入力して結果を確かめています。\n\nツールの解説や例はAIツールの助けを借りて作成し、運営者が計算式・数値・表現を確認したうえで公開しています。誤りを見つけた場合は、下記のメールアドレスまでお知らせください。確認のうえ、該当ページを修正します。新しいツールの提案や改善のご意見もいつでも歓迎いたします。",
      },
      {
        heading: "無料運営と広告について",
        body: "LifeHubは完全に無料でご利用いただけます。サービスの運営費用はページに表示される広告によって賄われており、コンテンツの利用を妨げない範囲で最小限に配置するよう努めています。入力いただいた計算データ自体が広告目的で収集されることはありません。",
      },
      {
        heading: "今後の予定",
        body: "現在も新しい計算機やユーティリティツールを継続的に追加しており、既存ツールの精度や使いやすさの改善も並行して進めています。ユーザーの皆様からいただくアイデアは、今後のアップデートの優先順位を決める上で大きな助けになっています。",
      },
      {
        heading: "技術的にどのように作られていますか",
        body: "LifeHubはNext.jsをベースに構築されており、ほとんどの計算ロジックはサーバーではなくユーザーのブラウザ内でJavaScriptとして直接実行されます。この方式により、サーバーに負荷をかけることなく多くのユーザーが同時に利用でき、応答速度も高速です。",
      },
      {
        heading: "計算結果の正確性はどのように確認していますか",
        body: "各ツールをリリースする前に、公式資料（税法、公的機関が告示する料率など）と複数の参照事例を基に計算ロジックを検証しています。ただし税法や政策は随時変更される可能性があるため、重要な意思決定の前には必ず最新の公式情報と専門家の確認を併せて行うことをおすすめします。",
      },
      {
        heading: "お問い合わせ",
        body: "ご不明な点やご提案がございましたら、お気軽に下記メールアドレスまでご連絡ください。\n\nskysmoga@gmail.com",
      },
    ],
  },
  es: {
    title: "Acerca de LifeHub",
    subtitle: "Las herramientas del día a día, todas en un solo lugar",
    sections: [
      {
        heading: "Qué es LifeHub",
        body: "LifeHub es un servicio gratuito que reúne las calculadoras y herramientas de utilidad que la gente necesita en su vida diaria. Desde salud y finanzas hasta viajes y vida cotidiana, una amplia variedad de herramientas está disponible al instante, sin necesidad de registrarse.",
      },
      {
        heading: "Por qué LifeHub",
        body: "Muchos sitios de calculadoras están saturados de requisitos molestos, como registros obligatorios o pasos complicados. LifeHub está diseñado para que puedas buscar o explorar la herramienta que necesitas y usarla de inmediato; y como la mayoría de los cálculos se ejecutan directamente en tu navegador en lugar de en un servidor, es más rápido y respeta más tu privacidad.",
      },
      {
        heading: "Varios idiomas",
        body: "LifeHub está disponible en coreano, inglés, japonés y español, y seguimos ampliándolo para que usuarios de todo el mundo puedan utilizarlo cómodamente en su propio idioma.",
      },
      {
        heading: "Sobre el operador",
        body: "LifeHub lo gestiona un único desarrollador independiente, que se encarga de todo, desde la planificación y el desarrollo hasta la redacción de las guías de cada herramienta. Los temas salen de cálculos y comprobaciones que la gente realmente necesita en el día a día, como operaciones con fechas, intereses de préstamos o conversión de tallas, y cada resultado se verifica introduciendo valores reales a mano.\n\nLas guías y los ejemplos se redactan con ayuda de herramientas de IA, y el operador revisa las fórmulas, las cifras y la redacción antes de publicarlas. Si encuentras un error, avísanos en el correo que aparece más abajo y revisaremos y corregiremos la página. Las sugerencias de nuevas herramientas o mejoras siempre son bienvenidas.",
      },
      {
        heading: "Gratuito y con publicidad",
        body: "LifeHub es completamente gratuito. El funcionamiento del servicio se financia mediante anuncios que se muestran en las páginas, que intentamos mantener mínimos y poco intrusivos. Los datos que introduces en los cálculos nunca se recopilan con fines publicitarios.",
      },
      {
        heading: "Próximos pasos",
        body: "Seguimos añadiendo continuamente nuevas calculadoras y herramientas de utilidad, además de mejorar la precisión y usabilidad de las existentes. Las ideas que sugieren los usuarios tienen un papel importante en definir qué se prioriza en futuras actualizaciones.",
      },
      {
        heading: "Cómo Está Construido",
        body: "LifeHub está construido sobre Next.js, y la mayoría de la lógica de cálculo se ejecuta directamente en tu navegador como JavaScript en lugar de en un servidor. Esto mantiene los tiempos de respuesta rápidos y permite que muchos usuarios utilicen el sitio a la vez sin sobrecargar nuestros servidores.",
      },
      {
        heading: "Cómo Verificamos la Precisión de los Cálculos",
        body: "Antes de publicar cada herramienta, construimos su lógica de cálculo basándonos en fuentes oficiales (legislación fiscal, tablas de tasas publicadas oficialmente y referencias similares) y la contrastamos con varios ejemplos. Como la legislación fiscal y las políticas pueden cambiar, recomendamos verificar siempre con la información oficial más reciente y un profesional antes de tomar decisiones importantes.",
      },
      {
        heading: "Ponte en contacto",
        body: "Si tienes una pregunta o una idea que quieras compartir, no dudes en escribir a:\n\nskysmoga@gmail.com",
      },
    ],
  },
};

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const lang = locale as Locale;
  const c = content[lang] ?? content.ko;
  // 홈에서 옮겨 온 질문형 소개 8개 항목(번역 파일 Home.aboutHeading1~8 / aboutBody1~8 재사용) — 마지막 「문의하기」 앞에 배치
  const tHome = await getTranslations("Home");
  const introSections: Section[] = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({
    heading: tHome(`aboutHeading${n}`),
    body: tHome(`aboutBody${n}`),
  }));
  const sections = [
    ...c.sections.slice(0, -1),
    ...introSections,
    c.sections[c.sections.length - 1],
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <BackLink to="home" className="mb-4" />
      <h1 className="text-3xl font-bold tracking-tight">{c.title}</h1>
      <p className="mt-2 text-muted-foreground">{c.subtitle}</p>
      <div className="mt-8 space-y-8">
        {sections.map((s, i) => (
          <section key={i}>
            <h2 className="text-xl font-semibold">{s.heading}</h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
              {s.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
