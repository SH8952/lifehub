import { SITE_URL, pageAlternates } from "@/lib/seo";
import TimerStopwatch from "./TimerStopwatchClient";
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
    alternates: pageAlternates(locale, "/tool/timer-stopwatch"),
    openGraph: {
      title,
      description: d.subtitle,
      url: `${SITE_URL}/${locale}/tool/timer-stopwatch`,
    },
  };
}

export default async function TimerStopwatchPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ToolBreadcrumbJsonLd locale={locale} toolId="timer-stopwatch" />
      <TimerStopwatch initialLocale={locale as Locale} />
      <KoCommentary locale={locale} toolId="timer-stopwatch" />
      <JaCommentary locale={locale} toolId="timer-stopwatch" />
      <RelatedTools locale={locale} toolId="timer-stopwatch" />
    </>
  );
}
