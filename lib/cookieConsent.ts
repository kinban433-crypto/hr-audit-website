export type CookiePrefs = {
  necessary: true;
  analytics: boolean;
  functional: boolean;
};

const STORAGE_KEY = "hra-cookie-consent";

export function getCookiePrefs(): CookiePrefs | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return {
      necessary: true,
      analytics: Boolean(parsed.analytics),
      functional: Boolean(parsed.functional),
    };
  } catch {
    return null;
  }
}

export function saveCookiePrefs(prefs: Omit<CookiePrefs, "necessary">) {
  if (typeof window === "undefined") return;
  const value: CookiePrefs = { necessary: true, analytics: prefs.analytics, functional: prefs.functional };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("hra:cookies", { detail: value }));
}
