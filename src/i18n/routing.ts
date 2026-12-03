import { defineRouting } from "next-intl/routing";

export const locales = ["en", "es", "ja", "ko"] as const;
export type Locale = (typeof locales)[number];

export const localeLabels: Record<Locale, string> = {
  en: "EN",
  es: "ES",
  ja: "JA",
  ko: "KO",
};

export const routing = defineRouting({
  locales,
  defaultLocale: "ko",
  localePrefix: "always",
  // 브라우저 Accept-Language 기반 자동 감지를 끔 — 이게 꺼져 있지 않으면
  // 순수 도메인(/) 접속 시 접속자의 브라우저 언어 설정에 따라 다른 언어로
  // 리다이렉트될 수 있음. 꺼두면 "/"는 항상 defaultLocale(ko)인 "/ko"로
  // 리다이렉트됨 (URL 구조 자체는 변경 없음 — 기존 /ko, /en, /es, /ja 그대로 유지).
  localeDetection: false,
  // next-intl 미들웨어가 응답 헤더(Link)에 hreflang 대체 링크를 자동으로 붙이는데,
  // localePrefix: "always" 환경에서는 x-default가 접두사 없는 주소(/tool/…)를 가리켜
  // 307 리디렉션되는 주소가 색인 대상으로 잡힘. 각 페이지 <head>의 hreflang
  // (src/lib/seo.ts: x-default → /ko/…)이 이미 정확하므로 헤더 쪽은 끈다.
  alternateLinks: false,
});
