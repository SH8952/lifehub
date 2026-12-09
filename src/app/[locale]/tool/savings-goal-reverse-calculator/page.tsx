import { SITE_URL, pageAlternates } from "@/lib/seo";
import SavingsGoalReverseCalculator from "./SavingsGoalReverseCalculatorClient";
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
    alternates: pageAlternates(locale, "/tool/savings-goal-reverse-calculator"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/savings-goal-reverse-calculator`,
    },
  };
}

export default async function SavingsGoalReverseCalculatorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="savings-goal-reverse-calculator" />
      <SavingsGoalReverseCalculator initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="savings-goal-reverse-calculator" />
      <JaCommentary locale={locale} toolId="savings-goal-reverse-calculator" />
      <RelatedTools locale={locale} toolId="savings-goal-reverse-calculator" />
    </>
  );
}
