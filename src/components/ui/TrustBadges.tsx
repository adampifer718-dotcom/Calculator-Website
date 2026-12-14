import { getTranslations } from "next-intl/server";

type Badge = "free" | "private" | "sources" | "updated";

function BadgeIcon({ badge }: { badge: Badge }) {
  const paths: Record<Badge, string> = {
    free: "M10 2.5 3.5 5v4.6c0 4 2.8 7.2 6.5 8.4 3.7-1.2 6.5-4.4 6.5-8.4V5L10 2.5Zm-2.2 8.3 1.6 1.6 3.4-3.6",
    private: "M6.5 9V6.8a3.5 3.5 0 0 1 7 0V9M5.5 9h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1Z",
    sources: "M5 3.5h7l3 3v10H5v-13Zm2.5 6h5m-5 3h5",
    updated: "M10 4.5a5.5 5.5 0 1 0 5.2 3.7M10 7v3.2l2 1.3M15.5 3.5v3h-3",
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0">
      <path d={paths[badge]} />
    </svg>
  );
}

/**
 * Factual trust signals under a tool's title. Each badge states something
 * true for every page that shows it: the sources badge appears only when the
 * page lists sources.
 */
export async function TrustBadges({ hasSources, updated, updatedIso }: { hasSources: boolean; updated?: string; updatedIso?: string }) {
  const t = await getTranslations("trust");
  const badges: { key: Badge; label: React.ReactNode }[] = [
    { key: "free", label: t("free") },
    { key: "private", label: t("private") },
    ...(hasSources ? [{ key: "sources" as const, label: t("sources") }] : []),
    ...(updated && updatedIso ? [{ key: "updated" as const, label: <time dateTime={updatedIso}>{t("updated", { date: updated })}</time> }] : []),
  ];
  return (
    <ul aria-label={t("label")} className="mt-4 flex flex-wrap gap-2">
      {badges.map((badge) => (
        <li key={badge.key} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-neutral-700 ring-1 ring-line">
          <span className="text-brand-700">
            <BadgeIcon badge={badge.key} />
          </span>
          {badge.label}
        </li>
      ))}
    </ul>
  );
}
