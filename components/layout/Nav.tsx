import Link from "next/link";
export const NAV_LINKS = [
  { href: "/#features", label: "Features" },
  { href: "/#modes", label: "Modes" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
] as const;
export default function Nav() {
  return (
    <nav className="vl-nav" aria-label="Primary">
      {NAV_LINKS.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
    </nav>
  );
}
