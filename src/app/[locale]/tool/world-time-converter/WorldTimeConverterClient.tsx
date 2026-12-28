"use client";

import { useTranslations } from "next-intl";
import { useState, useMemo, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Clock } from "lucide-react";
import { data, type Locale } from "./data";

const CITIES: { tz: string; names: Record<Locale, string> }[] = [
  { tz: "Asia/Seoul", names: { ko: "서울 (Seoul)", en: "Seoul", ja: "ソウル", es: "Seúl" } },
  { tz: "Asia/Tokyo", names: { ko: "도쿄 (Tokyo)", en: "Tokyo", ja: "東京", es: "Tokio" } },
  { tz: "Asia/Shanghai", names: { ko: "베이징 (Beijing)", en: "Beijing", ja: "北京", es: "Pekín" } },
  { tz: "Asia/Bangkok", names: { ko: "방콕 (Bangkok)", en: "Bangkok", ja: "バンコク", es: "Bangkok" } },
  { tz: "Asia/Kolkata", names: { ko: "뉴델리 (New Delhi)", en: "New Delhi", ja: "ニューデリー", es: "Nueva Delhi" } },
  { tz: "Asia/Dubai", names: { ko: "두바이 (Dubai)", en: "Dubai", ja: "ドバイ", es: "Dubái" } },
  { tz: "Europe/Moscow", names: { ko: "모스크바 (Moscow)", en: "Moscow", ja: "モスクワ", es: "Moscú" } },
  { tz: "Europe/London", names: { ko: "런던 (London)", en: "London", ja: "ロンドン", es: "Londres" } },
  { tz: "Europe/Paris", names: { ko: "파리 (Paris)", en: "Paris", ja: "パリ", es: "París" } },
  { tz: "Europe/Berlin", names: { ko: "베를린 (Berlin)", en: "Berlin", ja: "ベルリン", es: "Berlín" } },
  { tz: "America/New_York", names: { ko: "뉴욕 (New York)", en: "New York", ja: "ニューヨーク", es: "Nueva York" } },
  { tz: "America/Chicago", names: { ko: "시카고 (Chicago)", en: "Chicago", ja: "シカゴ", es: "Chicago" } },
  { tz: "America/Los_Angeles", names: { ko: "로스앤젤레스 (Los Angeles)", en: "Los Angeles", ja: "ロサンゼルス", es: "Los Ángeles" } },
  { tz: "America/Sao_Paulo", names: { ko: "상파울루 (Sao Paulo)", en: "São Paulo", ja: "サンパウロ", es: "São Paulo" } },
  { tz: "Australia/Sydney", names: { ko: "시드니 (Sydney)", en: "Sydney", ja: "シドニー", es: "Sídney" } },
  { tz: "Pacific/Auckland", names: { ko: "오클랜드 (Auckland)", en: "Auckland", ja: "オークランド", es: "Auckland" } },
];

const DEFAULT_BASE_TZ = "Asia/Seoul";

// 지정한 도시(시간대)의 현재 시각을 datetime-local 입력값("YYYY-MM-DDTHH:mm")으로 만든다.
// 입력칸의 값은 기준 도시의 현지 시각으로 해석되므로, 기기 시각이 아니라 기준 도시 시각을 넣어야 한다.
function toZonedInputValue(d: Date, tz: string) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: tz,
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(d);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "00";
  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`;
}

export default function WorldTimeConverter({ initialLocale }: { initialLocale: Locale }) {
  const locale: Locale = initialLocale;
  const t = useTranslations("Tools");
  const d = data[locale];

  const [baseCityTz, setBaseCityTz] = useState(DEFAULT_BASE_TZ);
  // 서버 렌더(빌드 시점 시각)와 접속 시점 시각이 달라 하이드레이션 오류(#418)가
  // 나지 않도록, 초기값은 비워 두고 마운트 후에 현재 시각을 채운다.
  const [inputValue, setInputValue] = useState("");
  useEffect(() => {
    const id = setTimeout(() => setInputValue((prev) => prev || toZonedInputValue(new Date(), DEFAULT_BASE_TZ)), 0);
    return () => clearTimeout(id);
  }, []);

  // interpret the naive input datetime as being in baseCityTz
  const utcMs = useMemo(() => {
    const [datePart, timePart] = inputValue.split("T");
    if (!datePart || !timePart) return 0;
    const [y, m, day] = datePart.split("-").map(Number);
    const [h, min] = timePart.split(":").map(Number);

    // Find the UTC timestamp whose representation in baseCityTz matches the naive input
    const guess = Date.UTC(y, m - 1, day, h, min);
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: baseCityTz,
      year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hour12: false,
    });
    const parts = fmt.formatToParts(new Date(guess));
    const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "0";
    const asUTCofGuess = Date.UTC(
      Number(get("year")), Number(get("month")) - 1, Number(get("day")),
      Number(get("hour")) % 24, Number(get("minute"))
    );
    const offset = asUTCofGuess - guess;
    return guess - offset;
  }, [inputValue, baseCityTz]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">{d.title}</h1>
      <p className="mt-2 text-muted-foreground">{d.subtitle}</p>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: d.title,
            description: d.subtitle,
            applicationCategory: "UtilityApplication",
            operatingSystem: "Any",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          }),
        }}
      />

      <div className="h-6" aria-hidden="true" />

      <Card>
        <CardContent className="space-y-4 p-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-1">
              <label className="mb-1 block text-sm font-medium">{d.baseCityLabel}</label>
              <select value={baseCityTz} onChange={(e) => setBaseCityTz(e.target.value)} className="w-full rounded-md border px-3 py-2 text-sm">
                {CITIES.map((c) => (
                  <option key={c.tz} value={c.tz}>
                    {c.names[locale]}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-1">
              <label className="mb-1 block text-sm font-medium">{d.baseTimeLabel}</label>
              <input
                type="datetime-local"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="w-full rounded-md border px-3 py-2 text-sm"
              />
            </div>
            <div className="flex items-end sm:col-span-1">
              <button
                onClick={() => setInputValue(toZonedInputValue(new Date(), baseCityTz))}
                className="w-full rounded-md border px-3 py-2 text-sm hover:bg-muted"
              >
                {d.nowButton}
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="mt-6">
        <p className="mb-3 text-sm font-semibold">{d.cityTimeLabel}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {CITIES.map((c) => {
            const dateObj = new Date(utcMs);
            const hasValue = inputValue.includes("T") && Number.isFinite(utcMs);
            const dateStr = hasValue ? new Intl.DateTimeFormat("en-CA", { timeZone: c.tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(dateObj) : "\u00A0";
            const timeStr = hasValue ? new Intl.DateTimeFormat("en-GB", { timeZone: c.tz, hour: "2-digit", minute: "2-digit", hour12: false }).format(dateObj) : "--:--";
            const isBase = c.tz === baseCityTz;
            return (
              <div key={c.tz} className={`flex items-center justify-between rounded-lg border p-3 ${isBase ? "border-indigo-300 bg-indigo-50" : ""}`}>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{c.names[locale]}</span>
                </div>
                <div className="text-right">
                  <p className="font-mono text-lg font-bold">{timeStr}</p>
                  <p className="text-xs text-muted-foreground">{dateStr}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <section className="mt-12">
        <h2 className="mb-4 text-xl font-semibold">{d.howTitle}</h2>
        <ol className="list-inside list-decimal space-y-2 text-muted-foreground">
          {d.howSteps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-xl font-semibold">{t("faq")}</h2>
        <div className="space-y-4">
          {d.faq.map((faq, i) => (
            <Card key={i} className="border shadow-sm">
              <CardContent className="py-4">
                <p className="mb-2 font-semibold">
                  {i + 1}. {faq.q}
                </p>
                <p className="text-base text-muted-foreground">{faq.a}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <p className="mt-8 text-sm text-muted-foreground">{d.disclaimer}</p>
      <p className="mt-4 text-sm text-muted-foreground">{d.footer}</p>
    </div>
  );
}
