import { SITE_URL, pageAlternates } from "@/lib/seo";
import SubnetCalculator from "./SubnetCalculatorClient";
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
    alternates: pageAlternates(locale, "/tool/subnet-calculator"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/subnet-calculator`,
    },
  };
}

export default async function SubnetCalculatorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="subnet-calculator" />
      <SubnetCalculator initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="subnet-calculator" />
      <JaCommentary locale={locale} toolId="subnet-calculator" />
      <EnCommentary locale={locale} toolId="subnet-calculator" />
      <RelatedTools locale={locale} toolId="subnet-calculator" />
    </>
  );
}
