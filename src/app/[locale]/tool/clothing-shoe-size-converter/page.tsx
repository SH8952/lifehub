import { SITE_URL, pageAlternates } from "@/lib/seo";
import ClothingShoeSizeConverter from "./ClothingShoeSizeConverterClient";
import { data, type Locale } from "./data";
import ToolBreadcrumbJsonLd from "@/components/ToolBreadcrumbJsonLd";
import KoCommentary from "@/components/KoCommentary";
import JaCommentary from "@/components/JaCommentary";
import RelatedTools from "@/components/RelatedTools";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang = locale as Locale;
  const d = data[lang] ?? data.ko;
  const title = d.title;
  return {
    title,
    description: d.subtitle,
    alternates: pageAlternates(locale, "/tool/clothing-shoe-size-converter"),
    openGraph: { title, description: d.subtitle, url: `${SITE_URL}/${locale}/tool/clothing-shoe-size-converter` },
  };
}

export default async function ClothingShoeSizeConverterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="clothing-shoe-size-converter" />
      <ClothingShoeSizeConverter initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="clothing-shoe-size-converter" />
      <JaCommentary locale={locale} toolId="clothing-shoe-size-converter" />
      <RelatedTools locale={locale} toolId="clothing-shoe-size-converter" />
    </>
  );
}
