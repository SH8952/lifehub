import { SITE_URL, pageAlternates } from "@/lib/seo";
import ImageVignette from "./ImageVignetteClient";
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
    alternates: pageAlternates(locale, "/tool/image-vignette"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/image-vignette`,
    },
  };
}

export default async function ImageVignettePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="image-vignette" />
      <ImageVignette initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="image-vignette" />
      <JaCommentary locale={locale} toolId="image-vignette" />
      <RelatedTools locale={locale} toolId="image-vignette" />
    </>
  );
}
