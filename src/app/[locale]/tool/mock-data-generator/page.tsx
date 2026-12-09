import { SITE_URL, pageAlternates } from "@/lib/seo";
import MockDataGenerator from "./MockDataGeneratorClient";
import { data, type Locale } from "./data";
import ToolBreadcrumbJsonLd from "@/components/ToolBreadcrumbJsonLd";
import RelatedTools from "@/components/RelatedTools";
import KoCommentary from "@/components/KoCommentary";
import JaCommentary from "@/components/JaCommentary";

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
    alternates: pageAlternates(locale, "/tool/mock-data-generator"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/mock-data-generator`,
    },
  };
}

export default async function MockDataGeneratorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="mock-data-generator" />
      <MockDataGenerator initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="mock-data-generator" />
      <JaCommentary locale={locale} toolId="mock-data-generator" />
      <RelatedTools locale={locale} toolId="mock-data-generator" />
    </>
  );
}
