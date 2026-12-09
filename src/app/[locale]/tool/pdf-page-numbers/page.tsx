import { SITE_URL, pageAlternates } from "@/lib/seo";
import PdfPageNumbers from "./PdfPageNumbersClient";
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
    alternates: pageAlternates(locale, "/tool/pdf-page-numbers"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/pdf-page-numbers`,
    },
  };
}

export default async function PdfPageNumbersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="pdf-page-numbers" />
      <PdfPageNumbers initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="pdf-page-numbers" />
      <JaCommentary locale={locale} toolId="pdf-page-numbers" />
      <RelatedTools locale={locale} toolId="pdf-page-numbers" />
    </>
  );
}
