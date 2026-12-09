import { SITE_URL, pageAlternates } from "@/lib/seo";
import PdfRedact from "./PdfRedactClient";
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
    alternates: pageAlternates(locale, "/tool/pdf-redact"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/pdf-redact`,
    },
  };
}

export default async function PdfRedactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="pdf-redact" />
      <PdfRedact initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="pdf-redact" />
      <JaCommentary locale={locale} toolId="pdf-redact" />
      <RelatedTools locale={locale} toolId="pdf-redact" />
    </>
  );
}
