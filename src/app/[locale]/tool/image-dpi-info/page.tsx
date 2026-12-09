import { SITE_URL, pageAlternates } from "@/lib/seo";
import ImageDpiInfo from "./ImageDpiInfoClient";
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
    alternates: pageAlternates(locale, "/tool/image-dpi-info"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/image-dpi-info`,
    },
  };
}

export default async function ImageDpiInfoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="image-dpi-info" />
      <ImageDpiInfo initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="image-dpi-info" />
      <JaCommentary locale={locale} toolId="image-dpi-info" />
      <RelatedTools locale={locale} toolId="image-dpi-info" />
    </>
  );
}
