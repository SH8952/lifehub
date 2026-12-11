import { SITE_URL, pageAlternates } from "@/lib/seo";
import LastDigitFortune from "./LastDigitFortuneClient";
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
    alternates: pageAlternates(locale, "/tool/last-digit-fortune"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/last-digit-fortune`,
    },
  };
}

export default async function LastDigitFortunePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="last-digit-fortune" />
      <LastDigitFortune initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="last-digit-fortune" />
      <JaCommentary locale={locale} toolId="last-digit-fortune" />
      <RelatedTools locale={locale} toolId="last-digit-fortune" />
    </>
  );
}
