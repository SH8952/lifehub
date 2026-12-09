import { SITE_URL, pageAlternates } from "@/lib/seo";
import PdfFormFill from "./PdfFormFillClient";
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
    alternates: pageAlternates(locale, "/tool/pdf-form-fill"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/pdf-form-fill`,
    },
  };
}

export default async function PdfFormFillPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="pdf-form-fill" />
      <PdfFormFill initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="pdf-form-fill" />
      <JaCommentary locale={locale} toolId="pdf-form-fill" />
      <RelatedTools locale={locale} toolId="pdf-form-fill" />
    </>
  );
}
