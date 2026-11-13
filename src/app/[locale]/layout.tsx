import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, isLocale } from "@/lib/i18n";
import { getDictionary } from "@/content/dictionaries";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MotionScope } from "@/components/MotionScope";
import "@/styles/globals.css";

export const metadata: Metadata = { applicationName: "HUY // ARCHIVE", icons: { icon: "/icon.svg" }, robots: { index: false, follow: false } };
export const dynamicParams = false;
export function generateStaticParams() { return locales.map((locale) => ({ locale })); }

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return <html lang={locale} data-theme="dark"><body><a className="skip-link" href="#main-content">{t.skip}</a><Header locale={locale} labels={t.nav} /><main id="main-content" tabIndex={-1}><MotionScope>{children}</MotionScope></main><Footer locale={locale} /></body></html>;
}
