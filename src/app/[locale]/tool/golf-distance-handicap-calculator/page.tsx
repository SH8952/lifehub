import { SITE_URL, pageAlternates } from "@/lib/seo";
import GolfDistanceHandicapCalculator from "./GolfDistanceHandicapCalculatorClient";
import { data, type Locale } from "./data";
import ToolBreadcrumbJsonLd from "@/components/ToolBreadcrumbJsonLd";
import RelatedTools from "@/components/RelatedTools";
import KoCommentary from "@/components/KoCommentary";
import JaCommentary from "@/components/JaCommentary";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang = locale as Locale;
  const d = data[lang] ?? data.ko;
  const title = d.title;
  return {
    title,
    description: d.subtitle,
    alternates: pageAlternates(locale, "/tool/golf-distance-handicap-calculator"),
    openGraph: { title, description: d.subtitle, url: `${SITE_URL}/${locale}/tool/golf-distance-handicap-calculator` },
  };
}

export default async function GolfDistanceHandicapCalculatorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="golf-distance-handicap-calculator" />
      <GolfDistanceHandicapCalculator initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="golf-distance-handicap-calculator" />
      <JaCommentary locale={locale} toolId="golf-distance-handicap-calculator" />
      <RelatedTools locale={locale} toolId="golf-distance-handicap-calculator" />
    </>
  );
}
