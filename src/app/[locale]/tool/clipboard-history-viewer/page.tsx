import { SITE_URL, pageAlternates } from "@/lib/seo";
import ClipboardHistoryViewer from "./ClipboardHistoryViewerClient";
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
    alternates: pageAlternates(locale, "/tool/clipboard-history-viewer"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/clipboard-history-viewer`,
    },
  };
}

export default async function ClipboardHistoryViewerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="clipboard-history-viewer" />
      <ClipboardHistoryViewer initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="clipboard-history-viewer" />
      <JaCommentary locale={locale} toolId="clipboard-history-viewer" />
      <RelatedTools locale={locale} toolId="clipboard-history-viewer" />
    </>
  );
}
