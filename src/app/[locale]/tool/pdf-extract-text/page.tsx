import { SITE_URL, pageAlternates } from "@/lib/seo";
import PdfExtractText from "./PdfExtractTextClient";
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
    alternates: pageAlternates(locale, "/tool/pdf-extract-text"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/pdf-extract-text`,
    },
  };
}

export default async function PdfExtractTextPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="pdf-extract-text" />
      <PdfExtractText initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="pdf-extract-text" />
      <JaCommentary locale={locale} toolId="pdf-extract-text" />
      <RelatedTools locale={locale} toolId="pdf-extract-text" />
    </>
  );
}
