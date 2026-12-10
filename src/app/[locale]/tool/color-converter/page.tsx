import { SITE_URL, pageAlternates } from "@/lib/seo";
import ColorConverter from "./ColorConverterClient";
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
    alternates: pageAlternates(locale, "/tool/color-converter"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/color-converter`,
    },
  };
}

export default async function ColorConverterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="color-converter" />
      <ColorConverter initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="color-converter" />
      <JaCommentary locale={locale} toolId="color-converter" />
      <RelatedTools locale={locale} toolId="color-converter" />
    </>
  );
}
