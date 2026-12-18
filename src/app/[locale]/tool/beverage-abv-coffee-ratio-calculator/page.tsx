import { SITE_URL, pageAlternates } from "@/lib/seo";
import BeverageAbvCoffeeRatioCalculator from "./BeverageAbvCoffeeRatioCalculatorClient";
import { data, type Locale } from "./data";
import ToolBreadcrumbJsonLd from "@/components/ToolBreadcrumbJsonLd";
import KoCommentary from "@/components/KoCommentary";
import JaCommentary from "@/components/JaCommentary";
import RelatedTools from "@/components/RelatedTools";
import EnCommentary from "@/components/EnCommentary";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang = locale as Locale;
  const d = data[lang] ?? data.ko;
  const title = d.title;
  return {
    title,
    description: d.subtitle,
    alternates: pageAlternates(locale, "/tool/beverage-abv-coffee-ratio-calculator"),
    openGraph: { title, description: d.subtitle, url: `${SITE_URL}/${locale}/tool/beverage-abv-coffee-ratio-calculator` },
  };
}

export default async function BeverageAbvCoffeeRatioCalculatorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="beverage-abv-coffee-ratio-calculator" />
      <BeverageAbvCoffeeRatioCalculator initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="beverage-abv-coffee-ratio-calculator" />
      <JaCommentary locale={locale} toolId="beverage-abv-coffee-ratio-calculator" />
      <EnCommentary locale={locale} toolId="beverage-abv-coffee-ratio-calculator" />
      <RelatedTools locale={locale} toolId="beverage-abv-coffee-ratio-calculator" />
    </>
  );
}
