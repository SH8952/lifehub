import { SITE_URL, pageAlternates } from "@/lib/seo";
import WordFrequency from "./WordFrequencyClient";
import { data, type Locale } from "./data";
import ToolBreadcrumbJsonLd from "@/components/ToolBreadcrumbJsonLd";
import KoCommentary from "@/components/KoCommentary";
import JaCommentary from "@/components/JaCommentary";
import RelatedTools from "@/components/RelatedTools";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = locale as Locale;
  const d = data[lang] ?? data.ko;
  const title = d.title;
  return {
    title,
    description: d.subtitle,
    alternates: pageAlternates(locale, "/tool/word-frequency"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/word-frequency`,
    },
  };
}

export default async function WordFrequencyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="word-frequency" />
      <WordFrequency initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="word-frequency" />
      <JaCommentary locale={locale} toolId="word-frequency" />
      <RelatedTools locale={locale} toolId="word-frequency" />
    </>
  );
}
