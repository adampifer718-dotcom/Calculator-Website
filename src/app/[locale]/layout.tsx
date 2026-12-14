import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { Noto_Naskh_Arabic, Plus_Jakarta_Sans } from "next/font/google";
import { calculatorLocales, readyLocales } from "@/calculators/localize";
import { CALCULATORS } from "@/calculators/registry";
import { CookieBanner } from "@/components/consent/CookieBanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { LocaleSuggestion } from "@/components/layout/LocaleSuggestion";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { converterLocales } from "@/converters/catalog";
import { ALL_CONVERTERS } from "@/converters/specs";
import { LOCALE_INFO, type Locale } from "@/i18n/config";
import { converterKey } from "@/i18n/switch";
import { layoutLocale } from "@/i18n/server";
import { SHARE_IMAGE, SITE, SITE_INDEXABLE, SITE_URL } from "@/lib/site";
import { siteJsonLd } from "@/lib/structured-data";
import "../globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

// Urdu and Arabic. Not preloaded, so LTR pages never download it.
const notoArabic = Noto_Naskh_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  // "optional" avoids a layout shift when the font arrives late; the system Arabic font is used instead.
  display: "optional",
  preload: false,
});

export function generateStaticParams() {
  return readyLocales().map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await layoutLocale();
  const t = await getTranslations("meta");
  return {
    metadataBase: new URL(SITE_URL),
    // No brand suffix: the site name is long and search engines show it from the WebSite structured data.
    title: { default: `${SITE.name} – ${t("tagline")}`, template: "%s" },
    description: t("siteDescription"),
    applicationName: SITE.name,
    openGraph: { type: "website", siteName: SITE.name, locale: LOCALE_INFO[locale].og, images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", images: [SHARE_IMAGE] },
    formatDetection: { telephone: false },
    // Hostinger's CDN rewrites the Referrer-Policy header, so set the policy in the page too.
    referrer: "strict-origin-when-cross-origin",
    // Vercel preview deployments must never be indexed (their canonicals point to production).
    robots: SITE_INDEXABLE
      ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
      : { index: false, follow: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#2c4a75",
  width: "device-width",
  initialScale: 1,
};

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await layoutLocale();
  const { dir } = LOCALE_INFO[locale];
  const messages = await getMessages();
  const t = await getTranslations("common");
  const tm = await getTranslations("meta");
  // Which locales each calculator and converter page exists in, so the language selector never links to a missing page.
  const availability = Object.fromEntries([
    ...CALCULATORS.map((c) => [c.slug, calculatorLocales(c)]),
    ...ALL_CONVERTERS.filter((c) => !c.calculatorSlug).map((c) => [converterKey(c.slug), converterLocales(c)]),
  ]) as Record<string, Locale[]>;

  return (
    <html lang={LOCALE_INFO[locale].lang} dir={dir} className={`${jakarta.variable} ${dir === "rtl" ? notoArabic.variable : ""} antialiased`}>
      <body className="flex min-h-screen flex-col bg-cream font-sans">
        <NextIntlClientProvider locale={locale} messages={messages} timeZone="UTC">
          <a
            href="#main"
            className="sr-only z-50 rounded-md bg-white px-4 py-2 font-medium text-brand-700 shadow focus:not-sr-only focus:fixed focus:start-3 focus:top-3"
          >
            {t("skipToContent")}
          </a>
          <SiteHeader locale={locale} availability={availability} />
          <LocaleSuggestion locale={locale} availability={availability} readyLocales={readyLocales()} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter locale={locale} availability={availability} />
          <JsonLd data={siteJsonLd({ locale, description: tm("siteDescription") })} />
          <CookieBanner locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
