import { SITE_URL, pageAlternates } from "@/lib/seo";
import RandomNumberGenerator from "./RandomNumberGeneratorClient";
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
    alternates: pageAlternates(locale, "/tool/random-number-generator"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/random-number-generator`,
    },
  };
}

export default async function RandomNumberGeneratorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="random-number-generator" />
      <RandomNumberGenerator initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="random-number-generator" />
      <JaCommentary locale={locale} toolId="random-number-generator" />
      <RelatedTools locale={locale} toolId="random-number-generator" />
    </>
  );
}
