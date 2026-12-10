import { SITE_URL, pageAlternates } from "@/lib/seo";
import Base64Converter from "./Base64ConverterClient";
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
    alternates: pageAlternates(locale, "/tool/base64-converter"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/base64-converter`,
    },
  };
}

export default async function Base64ConverterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="base64-converter" />
      <Base64Converter initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="base64-converter" />
      <JaCommentary locale={locale} toolId="base64-converter" />
      <RelatedTools locale={locale} toolId="base64-converter" />
    </>
  );
}
