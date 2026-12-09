import { SITE_URL, pageAlternates } from "@/lib/seo";
import ImageColorPalette from "./ImageColorPaletteClient";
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
    alternates: pageAlternates(locale, "/tool/image-color-palette"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/image-color-palette`,
    },
  };
}

export default async function ImageColorPalettePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="image-color-palette" />
      <ImageColorPalette initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="image-color-palette" />
      <JaCommentary locale={locale} toolId="image-color-palette" />
      <RelatedTools locale={locale} toolId="image-color-palette" />
    </>
  );
}
