import { SITE_URL, pageAlternates } from "@/lib/seo";
import UrlEncoder from "./UrlEncoderClient";
import { data, type Locale } from "./data";
import ToolBreadcrumbJsonLd from "@/components/ToolBreadcrumbJsonLd";
import KoCommentary from "@/components/KoCommentary";
import RelatedTools from "@/components/RelatedTools";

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
    alternates: pageAlternates(locale, "/tool/url-encoder"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/url-encoder`,
    },
  };
}

export default async function UrlEncoderPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="url-encoder" />
      <UrlEncoder initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="url-encoder" />
      <RelatedTools locale={locale} toolId="url-encoder" />
    </>
  );
}
