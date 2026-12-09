import { SITE_URL, pageAlternates } from "@/lib/seo";
import PdfPageCount from "./PdfPageCountClient";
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
    alternates: pageAlternates(locale, "/tool/pdf-page-count"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/pdf-page-count`,
    },
  };
}

export default async function PdfPageCountPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="pdf-page-count" />
      <PdfPageCount initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="pdf-page-count" />
      <JaCommentary locale={locale} toolId="pdf-page-count" />
      <RelatedTools locale={locale} toolId="pdf-page-count" />
    </>
  );
}
