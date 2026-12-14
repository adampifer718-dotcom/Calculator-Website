import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import { localizePath } from "@/i18n/paths";
import { AUTHOR_COMPANY, AUTHORS } from "@/lib/authors";
import { SocialIcon } from "./SocialIcon";

/** "Created and maintained by" box at the end of every tool page. */
export async function AuthorBox({ locale }: { locale: Locale }) {
  const t = await getTranslations("trust");
  return (
    <section aria-labelledby="authors" className="card p-5 sm:p-6">
      <h2 id="authors" className="eyebrow text-accent-700">
        {t("authorHeading")}
      </h2>
      <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-4">
        {AUTHORS.map((author) => (
          <li key={author.name} className="flex items-center gap-3">
            {author.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={author.image} alt="" width={48} height={48} className="size-12 rounded-full object-cover ring-1 ring-line" />
            ) : (
              <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-brand-50 text-sm font-extrabold text-brand-800 ring-1 ring-brand-200">
                {author.initials}
              </span>
            )}
            <span>
              <span className="block font-bold text-ink-900" lang="en" dir="ltr">
                {author.url ? (
                  <a href={author.url} rel="noopener noreferrer me" target="_blank" className="focus-ring rounded hover:underline">
                    {author.name}
                  </a>
                ) : (
                  author.name
                )}
              </span>
              <span className="block text-sm text-neutral-600">{t("role", { company: AUTHOR_COMPANY })}</span>
              {author.profiles?.length ? (
                <span className="mt-1.5 flex flex-wrap gap-1.5">
                  {author.profiles.map((profile) => (
                    <a
                      key={profile.url}
                      href={profile.url}
                      rel="noopener noreferrer me"
                      target="_blank"
                      aria-label={t("profileLink", { name: author.name, network: profile.network })}
                      title={profile.network}
                      className="focus-ring grid size-8 place-items-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition-colors hover:bg-brand-100 hover:text-brand-800"
                    >
                      <SocialIcon network={profile.network} />
                    </a>
                  ))}
                </span>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm leading-relaxed text-neutral-700">{t("bio", { company: AUTHOR_COMPANY })}</p>
      <p className="mt-3 text-sm">
        <Link href={localizePath(locale, "/about")} className="focus-ring rounded font-medium text-brand-700 hover:underline">
          {t("methodology")}
        </Link>
      </p>
    </section>
  );
}
