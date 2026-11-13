"use client";

import { usePathname } from "next/navigation";
import { locales, switchLocalePath, type Locale } from "@/lib/i18n";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  return <nav className="locale" aria-label={label}>{locales.map((target, index) => <span className="locale-option" key={target}>
    {index > 0 && <span className="slash" aria-hidden="true">/</span>}
    <a href={switchLocalePath(pathname, target)} hrefLang={target} lang={target} aria-label={target === "vi" ? "Tiếng Việt" : "English"} aria-current={locale === target ? "page" : undefined}
      onClick={(event) => { event.currentTarget.href = switchLocalePath(window.location.pathname + window.location.search + window.location.hash, target); }}>{target.toUpperCase()}</a>
  </span>)}</nav>;
}
