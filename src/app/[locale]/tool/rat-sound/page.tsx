import { SITE_URL, pageAlternates } from "@/lib/seo";
import RatSound from "./RatSoundClient";
import { i18nData, type Locale } from "./data";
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
  const d = i18nData[lang] ?? i18nData.ko;
  const title = d.title;
  return {
    title,
    description: d.subtitle,
    alternates: pageAlternates(locale, "/tool/rat-sound"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/rat-sound`,
    },
  };
}

export default async function RatSoundPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="rat-sound" />
      <RatSound initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="rat-sound" />
      <RelatedTools locale={locale} toolId="rat-sound" />
    </>
  );
}
