import { SITE_URL, pageAlternates } from "@/lib/seo";
import ImageSquareThumbnail from "./ImageSquareThumbnailClient";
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
    alternates: pageAlternates(locale, "/tool/image-square-thumbnail"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/image-square-thumbnail`,
    },
  };
}

export default async function ImageSquareThumbnailPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="image-square-thumbnail" />
      <ImageSquareThumbnail initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="image-square-thumbnail" />
      <JaCommentary locale={locale} toolId="image-square-thumbnail" />
      <RelatedTools locale={locale} toolId="image-square-thumbnail" />
    </>
  );
}
