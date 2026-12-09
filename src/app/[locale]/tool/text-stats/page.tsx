import { SITE_URL, pageAlternates } from "@/lib/seo";
import TextStats from "./TextStatsClient";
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
    alternates: pageAlternates(locale, "/tool/text-stats"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/text-stats`,
    },
  };
}

export default async function TextStatsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="text-stats" />
      <TextStats initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="text-stats" />
      <JaCommentary locale={locale} toolId="text-stats" />
      <RelatedTools locale={locale} toolId="text-stats" />
    </>
  );
}
