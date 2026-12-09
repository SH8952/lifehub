import { SITE_URL, pageAlternates } from "@/lib/seo";
import ImageMemeMaker from "./ImageMemeMakerClient";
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
    alternates: pageAlternates(locale, "/tool/image-meme-maker"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/image-meme-maker`,
    },
  };
}

export default async function ImageMemeMakerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="image-meme-maker" />
      <ImageMemeMaker initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="image-meme-maker" />
      <JaCommentary locale={locale} toolId="image-meme-maker" />
      <RelatedTools locale={locale} toolId="image-meme-maker" />
    </>
  );
}
