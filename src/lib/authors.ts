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
  /** Stable slug for the structured-data @id, e.g. "ali-saif" → https://…/#ali-saif. */
  id: string;
  name: string;
  /** Job title in structured data (English, like the names). */
  jobTitle: string;
  /** Topics the person works on, for the Person knowsAbout property. */
  knowsAbout?: readonly string[];
  /** Two letters shown in the avatar when there is no photo. */
  initials: string;
  /** Optional photo under /public, e.g. "/authors/ali-saif.jpg". */
  image?: string;
  /** Main public profile (LinkedIn), linked from the name. */
  url?: string;
  /** Author page on the company site, linked as "View profile" and listed in sameAs. */
  profilePage?: string;
  /** Public social profiles, shown as icon links and listed as sameAs in structured data. */
  profiles?: readonly AuthorProfile[];
}

export type SocialNetwork = "LinkedIn" | "Facebook" | "Instagram" | "Pinterest";

export interface AuthorProfile {
  network: SocialNetwork;
  url: string;
}

export const AUTHOR_COMPANY = "Rankbrain";

// TODO(owner): a personal focus line for Ali Saif, like Muzammal's `experts.focusMuzammal`
// (taken from rankbrain.net/about/muzammal-hussain). Both cards share `experts.bio`.
export const AUTHORS: readonly Author[] = [
  {
    id: "muzammal-hussain",
    name: "Muzammal Hussain",
    // Title, focus and topics from https://rankbrain.net/about/muzammal-hussain.
    jobTitle: "Paid Search & AI Search Strategist and Co-Founder",
    knowsAbout: [
      "Google Ads",
      "Paid Acquisition",
      "AI Search Optimization",
      "Answer Engine Optimization",
      "Generative Engine Optimization",
      "Meta Ads",
      "Lead Generation",
    ],
    initials: "MH",
    image: "/authors/muzammal-hussain.jpg",
    url: "https://www.linkedin.com/in/muzammalhussain-bd",
    profilePage: "https://rankbrain.net/about/muzammal-hussain",
    profiles: [{ network: "LinkedIn", url: "https://www.linkedin.com/in/muzammalhussain-bd" }],
  },
  {
    id: "ali-saif",
    name: "Ali Saif",
    jobTitle: "SEO Specialist and Co-Founder",
    knowsAbout: [
      "Search Engine Optimization",
      "Technical SEO",
      "Local SEO",
      "Google Business Profile Optimization",
      "AI SEO",
      "Generative Engine Optimization",
      "Answer Engine Optimization",
      "Keyword Research",
      "Content Strategy",
      "Search Visibility",
    ],
    initials: "AS",
    image: "/authors/ali-saif.jpg",
    url: "https://www.linkedin.com/in/seo-specialist-ali-saif",
    profilePage: "https://rankbrain.net/about/ali-saif",
    profiles: [
      { network: "LinkedIn", url: "https://www.linkedin.com/in/seo-specialist-ali-saif" },
      { network: "Facebook", url: "https://www.facebook.com/saifali.seo" },
      { network: "Instagram", url: "https://www.instagram.com/aliseo_consultant" },
      { network: "Pinterest", url: "https://www.pinterest.com/alisaifullah6004/" },
    ],
  },
];
