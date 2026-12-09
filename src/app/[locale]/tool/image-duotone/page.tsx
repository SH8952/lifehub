import { SITE_URL, pageAlternates } from "@/lib/seo";
import ImageDuotone from "./ImageDuotoneClient";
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
    alternates: pageAlternates(locale, "/tool/image-duotone"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/image-duotone`,
    },
  };
}

export default async function ImageDuotonePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="image-duotone" />
      <ImageDuotone initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="image-duotone" />
      <JaCommentary locale={locale} toolId="image-duotone" />
      <RelatedTools locale={locale} toolId="image-duotone" />
    </>
  );
}
