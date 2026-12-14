import type { Locale } from "@/i18n/config";
import { AUTHORS, type Author } from "./authors";
import { absoluteUrl, SITE } from "./site";

/*
 * Structured data (schema.org JSON-LD). Entities that appear on many pages
 * have stable @ids so search engines can join the blocks on a page:
 *
 *   site-wide (layout): Organization, WebSite, Person (one per author)
 *   every page:         WebPage / CollectionPage / AboutPage → isPartOf WebSite
 *   tool pages:         WebApplication (author → Person, publisher → Organization), FAQPage, HowTo
 *   listing pages:      ItemList (mainEntity of the CollectionPage)
 *   pages with a trail: BreadcrumbList (breadcrumb of the page)
 */

const CONTEXT = "https://schema.org";
const HOME = `${absoluteUrl("/")}/`;
export const ORGANIZATION_ID = `${HOME}#organization`;
export const WEBSITE_ID = `${HOME}#website`;
export const personId = (author: Author) => `${HOME}#${author.id}`;

/** @id helpers for nodes that belong to one page (path is the public, localized path). */
export const pageIds = (path: string) => {
  const url = absoluteUrl(path);
  return { url, page: `${url}#webpage`, breadcrumb: `${url}#breadcrumb`, itemList: `${url}#itemlist`, app: `${url}#app`, faq: `${url}#faq`, howTo: `${url}#howto` };
};

export interface Crumb {
  name: string;
  /** Public (already localized) path. */
  href: string;
}

/** BreadcrumbList; its @id is derived from the last crumb (the current page). */
export function breadcrumbJsonLd(crumbs: readonly Crumb[]) {
  const current = crumbs[crumbs.length - 1];
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    ...(current ? { "@id": pageIds(current.href).breadcrumb } : {}),
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.href),
    })),
  };
}

function personNode(author: Author) {
  return {
    "@type": "Person",
    "@id": personId(author),
    name: author.name,
    url: HOME,
    jobTitle: author.jobTitle,
    ...(author.image ? { image: absoluteUrl(author.image) } : {}),
    worksFor: { "@id": ORGANIZATION_ID },
    ...(author.profiles?.length || author.profilePage
      ? { sameAs: [...(author.profilePage ? [author.profilePage] : []), ...(author.profiles ?? []).map((profile) => profile.url)] }
      : {}),
    ...(author.knowsAbout?.length ? { knowsAbout: author.knowsAbout } : {}),
  };
}

/** Organization, WebSite and the authors, rendered once per page from the layout. */
export function siteJsonLd(options: { locale: Locale; description: string }) {
  return {
    "@context": CONTEXT,
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: SITE.name,
        url: HOME,
        logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png"), width: 512, height: 512 },
        founder: AUTHORS.map((author) => ({ "@id": personId(author) })),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE.name,
        url: HOME,
        description: options.description,
        inLanguage: options.locale,
        publisher: { "@id": ORGANIZATION_ID },
      },
      ...AUTHORS.map(personNode),
    ],
  };
}

/** The page itself: WebPage, CollectionPage (listings) or AboutPage. */
export function webPageJsonLd(options: {
  type: "WebPage" | "CollectionPage" | "AboutPage";
  /** Public, localized path. */
  path: string;
  name: string;
  description: string;
  locale: Locale;
  /** Whether the page renders a BreadcrumbList. */
  breadcrumb?: boolean;
  /** @id of the page's main entity (an ItemList or WebApplication). */
  mainEntity?: string;
  /** @id the page is about (the homepage is about the Organization). */
  about?: string;
  /** Reference the site's authors (the Person nodes in the site graph) as the page's authors. */
  authors?: boolean;
}) {
  const ids = pageIds(options.path);
  return {
    "@context": CONTEXT,
    "@type": options.type,
    "@id": ids.page,
    url: ids.url,
    name: options.name,
    description: options.description,
    inLanguage: options.locale,
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORGANIZATION_ID },
    ...(options.breadcrumb ? { breadcrumb: { "@id": ids.breadcrumb } } : {}),
    ...(options.mainEntity ? { mainEntity: { "@id": options.mainEntity } } : {}),
    ...(options.about ? { about: { "@id": options.about } } : {}),
    ...(options.authors ? { author: AUTHORS.map((author) => ({ "@id": personId(author) })) } : {}),
  };
}

export function faqJsonLd(path: string, faqs: readonly { question: string; answer: string }[]) {
  return {
    "@context": CONTEXT,
    "@type": "FAQPage",
    "@id": pageIds(path).faq,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function howToJsonLd(options: { path: string; name: string; steps: readonly string[]; locale: Locale }) {
  return {
    "@context": CONTEXT,
    "@type": "HowTo",
    "@id": pageIds(options.path).howTo,
    name: options.name,
    inLanguage: options.locale,
    step: options.steps.map((text, index) => ({ "@type": "HowToStep", position: index + 1, text })),
  };
}

/** WebApplication for one calculator or converter page. */
export function calculatorJsonLd(options: { name: string; description: string; path: string; category: string; locale: Locale }) {
  const ids = pageIds(options.path);
  return {
    "@context": CONTEXT,
    "@type": "WebApplication",
    "@id": ids.app,
    name: options.name,
    description: options.description,
    url: ids.url,
    applicationCategory: options.category,
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    inLanguage: options.locale,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: AUTHORS.map((author) => ({ "@id": personId(author) })),
    publisher: { "@id": ORGANIZATION_ID },
    mainEntityOfPage: { "@id": ids.page },
  };
}

/** ItemList of the tools on a listing page (path is the listing page's public path). */
export function itemListJsonLd(path: string, name: string, items: readonly { name: string; href: string }[]) {
  return {
    "@context": CONTEXT,
    "@type": "ItemList",
    "@id": pageIds(path).itemList,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.href),
    })),
  };
}

/** Serializes JSON-LD safely for inline <script> tags. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
