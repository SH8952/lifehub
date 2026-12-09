import { SITE_URL, pageAlternates } from "@/lib/seo";
import BodyFatEstimator from "./BodyFatEstimatorClient";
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
    alternates: pageAlternates(locale, "/tool/body-fat-estimator"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/body-fat-estimator`,
    },
  };
}

export default async function BodyFatEstimatorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="body-fat-estimator" />
      <BodyFatEstimator initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="body-fat-estimator" />
      <JaCommentary locale={locale} toolId="body-fat-estimator" />
      <RelatedTools locale={locale} toolId="body-fat-estimator" />
    </>
  );
}
