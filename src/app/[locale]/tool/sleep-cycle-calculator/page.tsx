import { SITE_URL, pageAlternates } from "@/lib/seo";
import SleepCycleCalculator from "./SleepCycleCalculatorClient";
import { data, type Locale } from "./data";
import ToolBreadcrumbJsonLd from "@/components/ToolBreadcrumbJsonLd";
import KoCommentary from "@/components/KoCommentary";
import JaCommentary from "@/components/JaCommentary";
import RelatedTools from "@/components/RelatedTools";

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
    alternates: pageAlternates(locale, "/tool/sleep-cycle-calculator"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/sleep-cycle-calculator`,
    },
  };
}

export default async function SleepCycleCalculatorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="sleep-cycle-calculator" />
      <SleepCycleCalculator initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="sleep-cycle-calculator" />
      <JaCommentary locale={locale} toolId="sleep-cycle-calculator" />
      <RelatedTools locale={locale} toolId="sleep-cycle-calculator" />
    </>
  );
}
