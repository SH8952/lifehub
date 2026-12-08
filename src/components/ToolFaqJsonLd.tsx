import { faqLoaders } from "@/lib/faq-jsonld-loaders";

// 도구 페이지의 FAQPage 구조화 데이터(JSON-LD). 서버 컴포넌트라 클라이언트 JS는 늘지 않는다.
// 화면의 FAQ 영역이 쓰는 data.ts의 faq를 그대로 읽으므로 보이는 내용과 일치한다.
// 로더에 없는 도구(이미 페이지 안에 직접 넣어 둔 도구 등)는 아무것도 출력하지 않는다.
export default async function ToolFaqJsonLd({ locale, toolId }: { locale: string; toolId: string }) {
  const load = faqLoaders[toolId];
  if (!load) return null;
  const faq = await load(locale);
  const items = (faq ?? []).filter((f) => f && typeof f.q === "string" && typeof f.a === "string" && f.q && f.a);
  if (items.length === 0) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      }}
    />
  );
}
