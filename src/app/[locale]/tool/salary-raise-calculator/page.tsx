import { SITE_URL, pageAlternates } from "@/lib/seo";
import SalaryRaiseCalculator from "./SalaryRaiseCalculatorClient";
import { data, type Locale } from "./data";
import ToolBreadcrumbJsonLd from "@/components/ToolBreadcrumbJsonLd";
import RelatedTools from "@/components/RelatedTools";
import KoCommentary from "@/components/KoCommentary";
import JaCommentary from "@/components/JaCommentary";
import EnCommentary from "@/components/EnCommentary";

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
    alternates: pageAlternates(locale, "/tool/salary-raise-calculator"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/salary-raise-calculator`,
    },
  };
}

export default async function SalaryRaiseCalculatorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="salary-raise-calculator" />
      <SalaryRaiseCalculator initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="salary-raise-calculator" />
      <JaCommentary locale={locale} toolId="salary-raise-calculator" />
      <EnCommentary locale={locale} toolId="salary-raise-calculator" />
      <RelatedTools locale={locale} toolId="salary-raise-calculator" />
    </>
  );
}
