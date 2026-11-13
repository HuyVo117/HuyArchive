export const locales = ["vi", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "vi";

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export function localizedPath(locale: Locale, path = ""): string {
  const normalized = path.replace(/^\/+|\/+$/g, "");
  return `/${locale}${normalized ? `/${normalized}` : ""}`;
}

/** Only replaces a supported locale prefix; retains slug, query and fragment. */
export function switchLocalePath(path: string, locale: Locale): string {
  const match = path.match(/^\/(vi|en)(?=\/|\?|#|$)/);
  if (!match) return localizedPath(locale);
  return `/${locale}${path.slice(match[0].length)}`;
}
