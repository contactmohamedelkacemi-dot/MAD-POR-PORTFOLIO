import type { ReactNode } from "react";
import { site } from "@/data/site";

export function Eyebrow({ children, index }: { children: ReactNode; index?: string }) {
  return <p className="eyebrow"><span className="eyebrow-dash" />{index && <span>{index} / </span>}{children}</p>;
}

export function SectionTitle({ children, index, label, id }: { children: ReactNode; index: string; label: string; id?: string }) {
  return <div className="section-heading reveal"><Eyebrow index={index}>{label}</Eyebrow><h2 id={id}>{children}</h2></div>;
}

export function ArrowLink({ href, children, secondary = false, download = false }: { href: string; children: ReactNode; secondary?: boolean; download?: boolean }) {
  return <a className={`action ${secondary ? "action-secondary" : ""}`} href={href} download={download || undefined} data-magnetic><span>{children}</span><span aria-hidden="true">{download ? "↓" : "↘"}</span></a>;
}

export function SocialLinks({ className = "" }: { className?: string }) {
  return <div className={`social-links ${className}`}>{site.socials.map(link => <a href={link.href} key={link.label} target="_blank" rel="noopener noreferrer">{link.label}<span aria-hidden="true">↗</span></a>)}</div>;
}
