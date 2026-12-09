import { SITE_URL, pageAlternates } from "@/lib/seo";
import MbtiSimpleTest from "./MbtiSimpleTestClient";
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
    alternates: pageAlternates(locale, "/tool/mbti-simple-test"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/mbti-simple-test`,
    },
  };
}

export default async function MbtiSimpleTestPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="mbti-simple-test" />
      <MbtiSimpleTest initialLocale={locale as Locale} />
      <RelatedTools locale={locale} toolId="mbti-simple-test" />
      <KoCommentary locale={locale} toolId="mbti-simple-test" />
      <JaCommentary locale={locale} toolId="mbti-simple-test" />
    </>
  );
}
