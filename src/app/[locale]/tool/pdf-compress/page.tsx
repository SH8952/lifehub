import { SITE_URL, pageAlternates } from "@/lib/seo";
import PdfCompress from "./PdfCompressClient";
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
    alternates: pageAlternates(locale, "/tool/pdf-compress"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/pdf-compress`,
    },
  };
}

export default async function PdfCompressPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="pdf-compress" />
      <PdfCompress initialLocale={locale as Locale} />
      <RelatedTools locale={locale} toolId="pdf-compress" />
      <KoCommentary locale={locale} toolId="pdf-compress" />
      <JaCommentary locale={locale} toolId="pdf-compress" />
    </>
  );
}
