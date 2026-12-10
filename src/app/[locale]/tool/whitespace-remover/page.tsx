import { SITE_URL, pageAlternates } from "@/lib/seo";
import WhitespaceRemover from "./WhitespaceRemoverClient";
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
    alternates: pageAlternates(locale, "/tool/whitespace-remover"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/whitespace-remover`,
    },
  };
}

export default async function WhitespaceRemoverPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="whitespace-remover" />
      <WhitespaceRemover initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="whitespace-remover" />
      <JaCommentary locale={locale} toolId="whitespace-remover" />
      <RelatedTools locale={locale} toolId="whitespace-remover" />
    </>
  );
}
