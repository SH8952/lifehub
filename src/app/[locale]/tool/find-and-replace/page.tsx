import { SITE_URL, pageAlternates } from "@/lib/seo";
import FindAndReplace from "./FindAndReplaceClient";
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
    alternates: pageAlternates(locale, "/tool/find-and-replace"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/find-and-replace`,
    },
  };
}

export default async function FindAndReplacePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="find-and-replace" />
      <FindAndReplace initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="find-and-replace" />
      <JaCommentary locale={locale} toolId="find-and-replace" />
      <RelatedTools locale={locale} toolId="find-and-replace" />
    </>
  );
}
