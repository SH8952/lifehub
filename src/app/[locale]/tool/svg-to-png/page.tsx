import { SITE_URL, pageAlternates } from "@/lib/seo";
import SvgToPng from "./SvgToPngClient";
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
    alternates: pageAlternates(locale, "/tool/svg-to-png"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/svg-to-png`,
    },
  };
}

export default async function SvgToPngPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="svg-to-png" />
      <SvgToPng initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="svg-to-png" />
      <JaCommentary locale={locale} toolId="svg-to-png" />
      <RelatedTools locale={locale} toolId="svg-to-png" />
    </>
  );
}
