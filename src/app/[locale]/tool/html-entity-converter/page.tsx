import { SITE_URL, pageAlternates } from "@/lib/seo";
import HtmlEntityConverter from "./HtmlEntityConverterClient";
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
    alternates: pageAlternates(locale, "/tool/html-entity-converter"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/html-entity-converter`,
    },
  };
}

export default async function HtmlEntityConverterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="html-entity-converter" />
      <HtmlEntityConverter initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="html-entity-converter" />
      <JaCommentary locale={locale} toolId="html-entity-converter" />
      <RelatedTools locale={locale} toolId="html-entity-converter" />
    </>
  );
}
