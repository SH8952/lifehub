import { SITE_URL, pageAlternates } from "@/lib/seo";
import ContrastChecker from "./ContrastCheckerClient";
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
    alternates: pageAlternates(locale, "/tool/contrast-checker"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/contrast-checker`,
    },
  };
}

export default async function ContrastCheckerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="contrast-checker" />
      <ContrastChecker initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="contrast-checker" />
      <JaCommentary locale={locale} toolId="contrast-checker" />
      <RelatedTools locale={locale} toolId="contrast-checker" />
    </>
  );
}
