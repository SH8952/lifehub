import { SITE_URL, pageAlternates } from "@/lib/seo";
import PdfToTextFile from "./PdfToTextFileClient";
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
    alternates: pageAlternates(locale, "/tool/pdf-to-text-file"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/pdf-to-text-file`,
    },
  };
}

export default async function PdfToTextFilePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="pdf-to-text-file" />
      <PdfToTextFile initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="pdf-to-text-file" />
      <JaCommentary locale={locale} toolId="pdf-to-text-file" />
      <RelatedTools locale={locale} toolId="pdf-to-text-file" />
    </>
  );
}
