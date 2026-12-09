import { SITE_URL, pageAlternates } from "@/lib/seo";
import PdfDuplicatePage from "./PdfDuplicatePageClient";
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
    alternates: pageAlternates(locale, "/tool/pdf-duplicate-page"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/pdf-duplicate-page`,
    },
  };
}

export default async function PdfDuplicatePagePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="pdf-duplicate-page" />
      <PdfDuplicatePage initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="pdf-duplicate-page" />
      <JaCommentary locale={locale} toolId="pdf-duplicate-page" />
      <RelatedTools locale={locale} toolId="pdf-duplicate-page" />
    </>
  );
}
