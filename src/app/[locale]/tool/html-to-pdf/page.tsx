import { SITE_URL, pageAlternates } from "@/lib/seo";
import HtmlToPdf from "./HtmlToPdfClient";
import { data, type Locale } from "./data";
import ToolBreadcrumbJsonLd from "@/components/ToolBreadcrumbJsonLd";
import KoCommentary from "@/components/KoCommentary";
import RelatedTools from "@/components/RelatedTools";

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
    alternates: pageAlternates(locale, "/tool/html-to-pdf"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/html-to-pdf`,
    },
  };
}

export default async function HtmlToPdfPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="html-to-pdf" />
      <HtmlToPdf initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="html-to-pdf" />
      <RelatedTools locale={locale} toolId="html-to-pdf" />
    </>
  );
}
