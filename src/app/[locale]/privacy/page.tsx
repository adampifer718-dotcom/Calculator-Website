import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { readyLocales } from "@/calculators/localize";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LOCALE_COOKIE, LOCALE_INFO } from "@/i18n/config";
import { localizePath } from "@/i18n/paths";
import { currentLocale } from "@/i18n/server";
import { PRIVACY_UPDATED } from "@/lib/privacy";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { webPageJsonLd } from "@/lib/structured-data";
import { JsonLd } from "@/components/ui/JsonLd";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await currentLocale();
  const t = await getTranslations("meta");
  return pageMetadata({ locale, title: t("privacyTitle"), description: t("privacyDescription", { site: SITE.name }), path: "/privacy", locales: readyLocales() });
}

const SECTIONS = ["calc", "storage", "hosting", "links", "choices", "changes"] as const;
const H2 = "mb-3 text-xl font-extrabold tracking-tight text-ink-900";

export default async function PrivacyPage() {
  const locale = await currentLocale();
  const t = await getTranslations("privacy");
  const tc = await getTranslations("common");
  const tm = await getTranslations("meta");
  const href = (path: string) => localizePath(locale, path);
  const updated = new Intl.DateTimeFormat(LOCALE_INFO[locale].intl, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(
    new Date(`${PRIVACY_UPDATED}T00:00:00Z`),
  );
  const section = (key: (typeof SECTIONS)[number]) => (
    <section key={key} aria-labelledby={`privacy-${key}`}>
      <h2 id={`privacy-${key}`} className={H2}>
        {t(`${key}Heading`)}
      </h2>
      <p>{t(`${key}Body`)}</p>
    </section>
  );
  return (
    <div className="mx-auto max-w-3xl px-4 pt-6 sm:px-6">
      <Breadcrumbs
        crumbs={[
          { name: tc("home"), href: href("/") },
          { name: t("title"), href: href("/privacy") },
        ]}
      />
      <h1 className="mt-5 text-3xl font-extrabold tracking-[-0.025em] text-ink-900 sm:text-4xl">{t("title")}</h1>
      <p className="mt-2 text-sm text-neutral-600">
        <time dateTime={PRIVACY_UPDATED}>{t("updated", { date: updated })}</time>
      </p>
      <div className="prose-calc card mt-6 space-y-8 p-6 sm:p-8">
        <p>{t("intro", { site: SITE.name })}</p>
        {section("calc")}
        <section aria-labelledby="privacy-cookies">
          <h2 id="privacy-cookies" className={H2}>
            {t("cookiesHeading")}
          </h2>
          <p>{t("cookiesBody")}</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead>
                <tr className="border-b border-neutral-200 text-ink-900">
                  <th scope="col" className="py-2 pe-4 text-start font-bold">{t("colName")}</th>
                  <th scope="col" className="py-2 pe-4 text-start font-bold">{t("colPurpose")}</th>
                  <th scope="col" className="py-2 text-start font-bold">{t("colDuration")}</th>
                </tr>
              </thead>
              <tbody>
                <tr className="align-top">
                  <td className="py-2 pe-4">
                    <code dir="ltr">{LOCALE_COOKIE}</code>
                  </td>
                  <td className="py-2 pe-4">{t("localeCookiePurpose")}</td>
                  <td className="py-2">{t("localeCookieDuration")}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4">{t("noTracking")}</p>
        </section>
        {SECTIONS.slice(1).map(section)}
      </div>
      <JsonLd
        data={webPageJsonLd({ type: "WebPage", path: href("/privacy"), name: tm("privacyTitle"), description: tm("privacyDescription", { site: SITE.name }), locale, breadcrumb: true })}
      />
    </div>
  );
}
