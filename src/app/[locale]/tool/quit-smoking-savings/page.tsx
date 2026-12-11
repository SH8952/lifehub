import { SITE_URL, pageAlternates } from "@/lib/seo";
import QuitSmokingSavings from "./QuitSmokingSavingsClient";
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
    alternates: pageAlternates(locale, "/tool/quit-smoking-savings"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/quit-smoking-savings`,
    },
  };
}

export default async function QuitSmokingSavingsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="quit-smoking-savings" />
      <QuitSmokingSavings initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="quit-smoking-savings" />
      <JaCommentary locale={locale} toolId="quit-smoking-savings" />
      <RelatedTools locale={locale} toolId="quit-smoking-savings" />
    </>
  );
}
