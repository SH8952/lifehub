import { SITE_URL, pageAlternates } from "@/lib/seo";
import NumberBaseballGame from "./NumberBaseballGameClient";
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
    alternates: pageAlternates(locale, "/tool/number-baseball-game"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/number-baseball-game`,
    },
  };
}

export default async function NumberBaseballGamePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="number-baseball-game" />
      <NumberBaseballGame initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="number-baseball-game" />
      <JaCommentary locale={locale} toolId="number-baseball-game" />
      <RelatedTools locale={locale} toolId="number-baseball-game" />
    </>
  );
}
