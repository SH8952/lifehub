import { SITE_URL, pageAlternates } from "@/lib/seo";
import CssAnimationGenerator from "./CssAnimationGeneratorClient";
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
    alternates: pageAlternates(locale, "/tool/css-animation-generator"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/css-animation-generator`,
    },
  };
}

export default async function CssAnimationGeneratorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="css-animation-generator" />
      <CssAnimationGenerator initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="css-animation-generator" />
      <JaCommentary locale={locale} toolId="css-animation-generator" />
      <RelatedTools locale={locale} toolId="css-animation-generator" />
    </>
  );
}
