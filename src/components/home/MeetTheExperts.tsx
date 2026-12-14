import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowIcon, CheckCircleIcon } from "@/components/ui/Icons";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { AUTHOR_COMPANY, AUTHORS, type Author } from "@/lib/authors";

/** Expertise pills shown per card; the full list stays in the structured data. */
const MAX_PILLS = 6;

/** Translated role and personal focus line per author id (see src/lib/authors.ts). */
const ROLE_KEYS: Partial<Record<string, "roleSeo" | "roleStrategist">> = { "ali-saif": "roleSeo", "muzammal-hussain": "roleStrategist" };
const FOCUS_KEYS: Partial<Record<string, "focusMuzammal">> = { "muzammal-hussain": "focusMuzammal" };

/** Brand gradient (navy → peach) used for the photo ring and the card's top line. */
const BRAND_GRADIENT = "bg-[linear-gradient(135deg,#22395C_0%,#4a5f80_45%,#EEB49F_100%)]";

function Avatar({ author }: { author: Author }) {
  return (
    <span aria-hidden="true" className={`block size-24 shrink-0 rounded-full p-[3px] sm:size-28 ${BRAND_GRADIENT}`}>
      <span className="block size-full rounded-full bg-white p-[3px]">
        {author.image ? (
          <Image src={author.image} alt="" width={112} height={112} unoptimized className="size-full rounded-full object-cover" />
        ) : (
          <span className="grid size-full place-items-center rounded-full bg-[radial-gradient(circle_at_30%_25%,#3b5579,#22395C_70%)] text-2xl font-extrabold tracking-wide text-accent-300 sm:text-3xl">
            {author.initials}
          </span>
        )}
      </span>
    </span>
  );
}

/** "Meet the people behind the calculators": large profile cards for the site's authors on the homepage. */
export async function MeetTheExperts() {
  const t = await getTranslations("experts");
  const tt = await getTranslations("trust");
  // Roles follow each author's jobTitle in src/lib/authors.ts, translated here.
  const role = (author: Author) => {
    const key = ROLE_KEYS[author.id];
    return key ? t(key, { company: AUTHOR_COMPANY }) : tt("role", { company: AUTHOR_COMPANY });
  };
  const partnerOf = (author: Author) => AUTHORS.find((other) => other.id !== author.id)?.name.split(" ")[0] ?? "";
  const trustItems = [
    { label: t("trustFormula"), icon: "M4 6h16M4 12h10M4 18h7m9-3-4 4-2-2" },
    { label: t("trustMaintained"), icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8a7 7 0 0 1 14 0" },
    { label: tt("free"), icon: "M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.2l5.9-.9z" },
  ];

  return (
    <section aria-labelledby="experts-heading" className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow text-accent-700">{t("kicker")}</p>
        <h2 id="experts-heading" className="mt-2 text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">
          {t("heading")}
        </h2>
        <p className="mt-3 text-neutral-600">{t("subheading")}</p>
      </div>

      <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
        {AUTHORS.map((author) => (
          <li key={author.id} className="reveal flex">
            <article
              aria-labelledby={`expert-${author.id}`}
              className="relative flex w-full flex-col overflow-hidden rounded-[1.375rem] bg-gradient-to-b from-white to-cream p-6 shadow-[0_1px_2px_rgb(34_57_92/0.06),0_8px_20px_-8px_rgb(34_57_92/0.14),0_28px_56px_-24px_rgb(34_57_92/0.22)] ring-1 ring-line transition-[translate,box-shadow] duration-300 ease-out sm:p-8 motion-safe:hover:-translate-y-1 hover:shadow-[0_2px_4px_rgb(34_57_92/0.07),0_14px_28px_-10px_rgb(34_57_92/0.18),0_36px_72px_-28px_rgb(34_57_92/0.3)]"
            >
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 ${BRAND_GRADIENT}`} />
              <div className="flex flex-col items-center gap-5 text-center min-[420px]:flex-row min-[420px]:items-center min-[420px]:text-start">
                <Avatar author={author} />
                <div className="min-w-0">
                  <h3 id={`expert-${author.id}`} lang="en" className="text-xl font-extrabold tracking-tight text-ink-900 sm:text-2xl">
                    {author.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-brand-700">{role(author)}</p>
                  <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-mint px-2.5 py-1 text-xs font-bold text-success ring-1 ring-success/20">
                    <CheckCircleIcon className="size-3.5" />
                    {t("verified")}
                  </p>
                </div>
              </div>

              <p className="mt-6 leading-relaxed text-neutral-700">{t("bio", { name: author.name.split(" ")[0], company: AUTHOR_COMPANY, partner: partnerOf(author) })}
                {FOCUS_KEYS[author.id] ? ` ${t(FOCUS_KEYS[author.id]!)}` : null}
              </p>

              {author.knowsAbout?.length ? (
                <div className="mt-5">
                  <ul aria-label={t("expertise")} lang="en" className="flex flex-wrap gap-2">
                    {author.knowsAbout.slice(0, MAX_PILLS).map((topic) => (
                      <li key={topic} className="rounded-full bg-white px-3 py-1 text-xs font-bold text-brand-800 ring-1 ring-brand-100">
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {author.profiles?.length || author.profilePage ? (
                <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-3 pt-6">
                  <ul className="flex flex-wrap gap-2">
                    {(author.profiles ?? []).map((profile) => (
                      <li key={profile.url}>
                        <a
                          href={profile.url}
                          rel="noopener noreferrer me"
                          target="_blank"
                          aria-label={tt("profileLink", { name: author.name, network: profile.network })}
                          title={profile.network}
                          className="focus-ring grid size-10 place-items-center rounded-full bg-white text-brand-800 shadow-soft ring-1 ring-line transition-colors hover:bg-brand-900 hover:text-white"
                        >
                          <SocialIcon network={profile.network} className="size-[1.125rem]" />
                        </a>
                      </li>
                    ))}
                  </ul>
                  {author.profilePage ? (
                    <a
                      href={author.profilePage}
                      rel="noopener noreferrer me"
                      target="_blank"
                      className="focus-ring inline-flex items-center gap-1.5 rounded-full text-sm font-bold text-brand-700 hover:text-brand-900 hover:underline"
                    >
                      {t("viewProfile", { company: AUTHOR_COMPANY })}
                      <ArrowIcon className="size-4" />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </article>
          </li>
        ))}
      </ul>

      <ul className="mx-auto mt-8 flex max-w-4xl flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8">
        {trustItems.map((item) => (
          <li key={item.label} className="flex items-center gap-2.5 text-sm font-bold text-ink-900">
            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-100">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={item.icon} />
              </svg>
            </span>
            {item.label}
          </li>
        ))}
      </ul>
    </section>
  );
}
