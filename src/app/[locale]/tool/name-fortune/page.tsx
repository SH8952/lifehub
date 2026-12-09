import { SITE_URL, pageAlternates } from "@/lib/seo";
import NameFortune from "./NameFortuneClient";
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
    alternates: pageAlternates(locale, "/tool/name-fortune"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/name-fortune`,
    },
  };
}

export default async function NameFortunePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="name-fortune" />
      <NameFortune initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="name-fortune" />
      <JaCommentary locale={locale} toolId="name-fortune" />
      <RelatedTools locale={locale} toolId="name-fortune" />
    </>
  );
}
