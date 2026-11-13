"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/content/dictionaries";
import { localizedPath, type Locale } from "@/lib/i18n";
import { Navigation, getNavigation } from "./Navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header({ locale, labels }: { locale: Locale; labels: Dictionary["nav"] }) {
  const pathname = usePathname();
  const home = pathname === localizedPath(locale);
  const items = getNavigation(locale, labels, home);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const previousOverflow = useRef("");
  const [open, setOpen] = useState(false);
  const currentKey = pathname.split("/")[2];

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const resize = () => { if (query.matches) dialog.current?.close(); };
    query.addEventListener("change", resize);
    return () => { query.removeEventListener("change", resize); document.body.style.overflow = previousOverflow.current; };
  }, []);

  function openMenu() {
    previousOverflow.current = document.body.style.overflow;
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
    setOpen(true);
  }

  function onClose() {
    document.body.style.overflow = previousOverflow.current;
    setOpen(false);
  }

  function trapFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const controls = dialog.current?.querySelectorAll<HTMLButtonElement | HTMLAnchorElement>("button:not([disabled]), a[href]");
    if (!controls?.length) return;
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }

  return <header className="site-header"><div className="header wrap">
    <a className="logo" href={localizedPath(locale)} aria-label="HUY Archive">H<span>{"//"}</span>ARCHIVE</a>
    <Navigation items={items.filter((item) => ["projects", "about", "contact"].includes(item.key))} label={labels.label} className="desktop-nav" currentKey={currentKey} />
    <LanguageSwitcher locale={locale} label={labels.language} />
    <button className="menu-trigger" ref={trigger} type="button" aria-label={labels.open} aria-expanded={open} aria-controls="mobile-navigation" aria-haspopup="dialog" onClick={openMenu}>{labels.menu}</button>
    <dialog ref={dialog} id="mobile-navigation" aria-label={labels.label} onClose={onClose} onKeyDown={trapFocus} className="mobile-menu">
      <div className="menu-heading"><span className="sys">H//ARCHIVE</span><button type="button" className="menu-close" onClick={() => { dialog.current?.close(); trigger.current?.focus(); }} autoFocus>{labels.close} <span aria-hidden="true">×</span></button></div>
      <Navigation items={items} label={labels.label} currentKey={currentKey} className="mobile-nav" onNavigate={() => dialog.current?.close()} />
    </dialog>
  </div><noscript><style>{`.menu-trigger{display:none!important}`}</style><Navigation items={items} label={labels.label} className="nojs-nav wrap" /></noscript></header>;
}
