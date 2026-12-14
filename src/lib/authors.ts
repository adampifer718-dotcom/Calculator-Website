/**
 * The people who build and maintain the site's tools, shown in the author box
 * on every calculator and converter page and in each page's structured data.
 *
 * Names and the company name are proper nouns and are not translated. Roles
 * and the bio are translated in the `trust` messages.
 *
 * Only add facts that are true. Do not add professional credentials (medical,
 * financial, legal, engineering) unless the person holds them, and never
 * describe a tool as professionally reviewed unless that review took place.
 */
export interface Author {
  name: string;
  /** Two letters shown in the avatar when there is no photo. */
  initials: string;
  /** Optional photo under /public, e.g. "/authors/ali-saif.jpg". */
  image?: string;
  /** Optional public profile (e.g. LinkedIn), linked from the name. */
  url?: string;
}

export const AUTHOR_COMPANY = "Rankbrain";

export const AUTHORS: readonly Author[] = [
  { name: "Muzammal Hussain", initials: "MH" },
  { name: "Ali Saif", initials: "AS" },
];
