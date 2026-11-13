import type { Dictionary } from "@/content/dictionaries";
import { localizedPath, type Locale } from "@/lib/i18n";

export interface NavigationItem { href: string; label: string; key: string }

export function getNavigation(locale: Locale, labels: Dictionary["nav"], home: boolean): NavigationItem[] {
  return ([
    ["projects", labels.projects, "projects"], ["about", labels.about, "about"],
    ["lab", labels.lab, "lab"], ["gaming", labels.personal, "personal"], ["contact", labels.contact, "contact"],
  ] as const).map(([key, label, anchor]) => ({ key, label, href: home ? `${localizedPath(locale)}#${anchor}` : localizedPath(locale, key) }));
}

export function Navigation({ items, label, className = "", currentKey, onNavigate }: {
  items: readonly NavigationItem[]; label: string; className?: string; currentKey?: string; onNavigate?: () => void;
}) {
  return <nav aria-label={label} className={className}>{items.map((item) => <a key={item.key} href={item.href} aria-current={currentKey === item.key ? "page" : item.key === "about" && ["skills", "timeline"].includes(currentKey ?? "") ? "location" : undefined} onClick={onNavigate}>{item.label}</a>)}</nav>;
}
