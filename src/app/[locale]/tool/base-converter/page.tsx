import { SITE_URL, pageAlternates } from "@/lib/seo";
import BaseConverter from "./BaseConverterClient";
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
    alternates: pageAlternates(locale, "/tool/base-converter"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/base-converter`,
    },
  };
}

export default async function BaseConverterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="base-converter" />
      <BaseConverter initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="base-converter" />
      <RelatedTools locale={locale} toolId="base-converter" />
    </>
  );
}
