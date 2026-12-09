import { SITE_URL, pageAlternates } from "@/lib/seo";
import BalanceGameMatch from "./BalanceGameMatchClient";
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
    alternates: pageAlternates(locale, "/tool/balance-game-match"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/balance-game-match`,
    },
  };
}

export default async function BalanceGameMatchPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="balance-game-match" />
      <BalanceGameMatch initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="balance-game-match" />
      <JaCommentary locale={locale} toolId="balance-game-match" />
      <RelatedTools locale={locale} toolId="balance-game-match" />
    </>
  );
}
