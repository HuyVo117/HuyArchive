import { socialLinks } from "@/content/profile";

export function SocialLinks({ label }: { label: string }) {
  return <nav className="socials" aria-label={label}>{socialLinks.map((social) => <a key={social.label} href={social.href}>{social.label} <span aria-hidden="true">↗</span></a>)}</nav>;
}
