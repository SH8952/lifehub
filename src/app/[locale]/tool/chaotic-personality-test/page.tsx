import { SITE_URL, pageAlternates } from "@/lib/seo";
import ChaoticPersonalityTest from "./ChaoticPersonalityTestClient";
import { data, type Locale } from "./data";
import ToolBreadcrumbJsonLd from "@/components/ToolBreadcrumbJsonLd";
import RelatedTools from "@/components/RelatedTools";
import KoCommentary from "@/components/KoCommentary";
import JaCommentary from "@/components/JaCommentary";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang = locale as Locale;
  const d = data[lang] ?? data.ko;
  const title = d.title;
  return {
    title,
    description: d.subtitle,
    alternates: pageAlternates(locale, "/tool/chaotic-personality-test"),
    openGraph: { title, description: d.subtitle, url: `${SITE_URL}/${locale}/tool/chaotic-personality-test` },
  };
}

export default async function ChaoticPersonalityTestPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="chaotic-personality-test" />
      <ChaoticPersonalityTest initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="chaotic-personality-test" />
      <JaCommentary locale={locale} toolId="chaotic-personality-test" />
      <RelatedTools locale={locale} toolId="chaotic-personality-test" />
    </>
  );
}
