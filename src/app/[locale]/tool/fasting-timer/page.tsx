import { SITE_URL, pageAlternates } from "@/lib/seo";
import FastingTimer from "./FastingTimerClient";
import { i18nData, type Locale } from "./data";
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
  const d = i18nData[lang] ?? i18nData.ko;
  const title = d.title;
  return {
    title,
    description: d.subtitle,
    alternates: pageAlternates(locale, "/tool/fasting-timer"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/fasting-timer`,
    },
  };
}

export default async function FastingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="fasting-timer" />
      <FastingTimer initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="fasting-timer" />
      <JaCommentary locale={locale} toolId="fasting-timer" />
      <RelatedTools locale={locale} toolId="fasting-timer" />
    </>
  );
}
