import { SITE_URL, pageAlternates } from "@/lib/seo";
import MorseCodeConverter from "./MorseCodeConverterClient";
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
    alternates: pageAlternates(locale, "/tool/morse-code-converter"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/morse-code-converter`,
    },
  };
}

export default async function MorseCodeConverterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="morse-code-converter" />
      <MorseCodeConverter initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="morse-code-converter" />
      <JaCommentary locale={locale} toolId="morse-code-converter" />
      <RelatedTools locale={locale} toolId="morse-code-converter" />
    </>
  );
}
