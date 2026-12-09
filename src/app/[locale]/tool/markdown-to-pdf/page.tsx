import { SITE_URL, pageAlternates } from "@/lib/seo";
import MarkdownToPdf from "./MarkdownToPdfClient";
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
    alternates: pageAlternates(locale, "/tool/markdown-to-pdf"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/markdown-to-pdf`,
    },
  };
}

export default async function MarkdownToPdfPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="markdown-to-pdf" />
      <MarkdownToPdf initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="markdown-to-pdf" />
      <JaCommentary locale={locale} toolId="markdown-to-pdf" />
      <RelatedTools locale={locale} toolId="markdown-to-pdf" />
    </>
  );
}
