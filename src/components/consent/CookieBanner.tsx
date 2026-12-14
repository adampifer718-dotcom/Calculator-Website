"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import { localizePath } from "@/i18n/paths";
import { CONSENT_OPEN_EVENT, readConsent, saveConsent, type ConsentChoice } from "@/lib/consent";

/**
 * Cookie notice shown until the visitor makes a choice, and again from the
 * footer's "Cookie settings". Fixed to the bottom of the viewport because it
 * appears after hydration and must not shift the page.
 */
export function CookieBanner({ locale }: { locale: Locale }) {
  const t = useTranslations("cookies");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads a browser-only choice after hydration
    if (readConsent() === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  if (!open) return null;
  const choose = (choice: ConsentChoice) => {
    saveConsent(choice);
    setOpen(false);
  };

  return (
    <div role="region" aria-label={t("label")} className="fixed inset-x-0 bottom-0 z-50 bg-brand-900 text-white shadow-[0_-8px_24px_-12px_rgb(23_40_67/0.5)]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 text-sm sm:px-6">
        <p className="min-w-0 flex-1 basis-80 leading-relaxed text-brand-50">
          {t("message")}{" "}
          <Link href={localizePath(locale, "/privacy")} className="focus-ring-light rounded font-semibold text-white underline underline-offset-2">
            {t("policy")}
          </Link>
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => choose("essential")} className="focus-ring-light rounded-full px-4 py-1.5 font-semibold text-brand-100 ring-1 ring-white/30 hover:bg-white/10 hover:text-white">
            {t("essential")}
          </button>
          <button type="button" onClick={() => choose("all")} className="focus-ring-light rounded-full bg-accent-400 px-4 py-1.5 font-bold text-ink-900 hover:bg-accent-300">
            {t("accept")}
          </button>
        </div>
      </div>
    </div>
  );
}
