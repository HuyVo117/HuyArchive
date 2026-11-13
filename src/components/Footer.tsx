import { profile } from "@/content/profile";
import { localizedPath, type Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  return <footer className="footer wrap"><a className="logo" href={localizedPath(locale)}>H<span>{"//"}</span>ARCHIVE</a><span>© {new Date().getUTCFullYear()} {profile.name}</span><span className="sys">HUY // ARCHIVE</span></footer>;
}
