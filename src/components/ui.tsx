import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function MetaLabel({ children, marker = false }: { children: ReactNode; marker?: boolean }) {
  return <span className={marker ? "eyebrow" : "sys"}>{marker && <b aria-hidden="true" />}{children}</span>;
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="tag">{children}</span>;
}

export function CTAButton({ children, variant = "primary", className = "", ...props }: ComponentProps<typeof Link> & { variant?: "primary" | "secondary" }) {
  return <Link {...props} className={`button ${variant} ${className}`}>{children}<span aria-hidden="true">↗</span></Link>;
}

export function Section({ id, label, title, emphasis, stackTitle = false, description, children, className = "" }: {
  id: string; label: string; title: string; emphasis?: string; stackTitle?: boolean; description?: string; children: ReactNode; className?: string;
}) {
  return <section id={id} aria-labelledby={`${id}-title`} tabIndex={-1} className={`section wrap ${className}`}>
    <div className="section-heading" data-reveal="section"><MetaLabel marker>{label}</MetaLabel><h2 id={`${id}-title`}>{title}{emphasis && <>{stackTitle ? <br /> : " "}<em>{emphasis}</em></>}</h2>{description && <p>{description}</p>}</div>
    {children}
  </section>;
}

export function EmptyState({ label, title, description, children, headingLevel = 3 }: { label?: string; title: string; description: string; children?: ReactNode; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return <div className="empty-state">{label && <MetaLabel>{label}</MetaLabel>}<Heading className="empty-title">{title}</Heading><p>{description}</p>{children}</div>;
}
