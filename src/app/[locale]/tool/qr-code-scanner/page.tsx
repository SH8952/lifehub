import { SITE_URL, pageAlternates } from "@/lib/seo";
import QrCodeScanner from "./QrCodeScannerClient";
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
    alternates: pageAlternates(locale, "/tool/qr-code-scanner"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/qr-code-scanner`,
    },
  };
}

export default async function QrCodeScannerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="qr-code-scanner" />
      <QrCodeScanner initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="qr-code-scanner" />
      <JaCommentary locale={locale} toolId="qr-code-scanner" />
      <RelatedTools locale={locale} toolId="qr-code-scanner" />
    </>
  );
}
