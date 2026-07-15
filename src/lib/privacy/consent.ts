export const COOKIE_CONSENT_KEY = "tok9_cookie_consent";

export type ConsentState = "accepted" | "rejected" | null;

export const readStoredConsent = (): ConsentState => {
  if (typeof document === "undefined" || typeof window === "undefined") return null;

  const cookieValue = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${COOKIE_CONSENT_KEY}=`))
    ?.split("=")[1];

  if (cookieValue === "accepted" || cookieValue === "rejected") return cookieValue;

  const storageValue = window.localStorage.getItem(COOKIE_CONSENT_KEY);
  return storageValue === "accepted" || storageValue === "rejected" ? storageValue : null;
};

export const persistConsent = (value: Exclude<ConsentState, null>) => {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE_CONSENT_KEY}=${value}; path=/; max-age=31536000; SameSite=Lax${secure}`;
  window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
  window.dispatchEvent(new CustomEvent("tok9:cookie-consent", { detail: value }));
};
