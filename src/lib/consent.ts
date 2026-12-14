/**
 * The visitor's cookie choice, kept in this browser's local storage (never
 * sent to the server). The site sets only essential cookies today; anything
 * non-essential added later must check hasFullConsent() before loading.
 */
export type ConsentChoice = "all" | "essential";

export const CONSENT_KEY = "calcnest:cookie-consent";
/** Fired on window after a choice is saved. */
export const CONSENT_CHANGE_EVENT = "calcnest:consent-change";
/** Fired on window to reopen the banner (footer "Cookie settings"). */
export const CONSENT_OPEN_EVENT = "calcnest:consent-open";

export function readConsent(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "all" || value === "essential" ? value : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Storage unavailable: the choice applies to this page view only.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: choice }));
}

export function hasFullConsent(): boolean {
  return readConsent() === "all";
}
