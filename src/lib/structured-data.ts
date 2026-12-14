import type { Locale } from "@/i18n/config";
import { AUTHOR_COMPANY, AUTHORS } from "./authors";
import { absoluteUrl, SITE } from "./site";

export interface Crumb {
  name: string;
  /** Public (already localized) path. */
  href: string;
}

export function breadcrumbJsonLd(crumbs: readonly Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.href),
    })),
  };
}

const ORGANIZATION_ID = `${absoluteUrl("/")}#organization`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE.name,
    url: absoluteUrl("/"),
    logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png"), width: 512, height: 512 },
    founder: AUTHORS.map((author) => ({
      "@type": "Person",
      name: author.name,
      ...(author.url ? { url: author.url } : {}),
      ...(author.profiles?.length ? { sameAs: author.profiles.map((profile) => profile.url) } : {}),
    })),
  };
}

export function websiteJsonLd(options: { locale: Locale; path: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: absoluteUrl(options.path),
    description: options.description,
    inLanguage: options.locale,
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function faqJsonLd(faqs: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function howToJsonLd(options: { name: string; steps: readonly string[]; locale: Locale }) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: options.name,
    inLanguage: options.locale,
    step: options.steps.map((text, index) => ({ "@type": "HowToStep", position: index + 1, text })),
  };
}

export function calculatorJsonLd(options: { name: string; description: string; path: string; category: string; locale: Locale }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: options.name,
    description: options.description,
    url: absoluteUrl(options.path),
    applicationCategory: options.category,
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    inLanguage: options.locale,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: AUTHORS.map((author) => ({
      "@type": "Person",
      name: author.name,
      jobTitle: "Co-founder",
      worksFor: { "@type": "Organization", name: AUTHOR_COMPANY },
      ...(author.url ? { url: author.url } : {}),
      ...(author.profiles?.length ? { sameAs: author.profiles.map((profile) => profile.url) } : {}),
    })),
  };
}

export function itemListJsonLd(name: string, items: readonly { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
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
