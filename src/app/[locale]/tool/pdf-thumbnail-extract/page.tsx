import { SITE_URL, pageAlternates } from "@/lib/seo";
import PdfThumbnailExtract from "./PdfThumbnailExtractClient";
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
    alternates: pageAlternates(locale, "/tool/pdf-thumbnail-extract"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/pdf-thumbnail-extract`,
    },
  };
}

export default async function PdfThumbnailExtractPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="pdf-thumbnail-extract" />
      <PdfThumbnailExtract initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="pdf-thumbnail-extract" />
      <JaCommentary locale={locale} toolId="pdf-thumbnail-extract" />
      <RelatedTools locale={locale} toolId="pdf-thumbnail-extract" />
    </>
  );
}
