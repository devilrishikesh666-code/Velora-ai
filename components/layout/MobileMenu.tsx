"use client";
import Link from "next/link";
import { NAV_LINKS } from "./Nav";
export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <nav className="vl-mobile-menu" aria-label="Mobile">
      {NAV_LINKS.map((l) => <Link key={l.href} href={l.href} onClick={onClose}>{l.label}</Link>)}
      <Link href="/chat" onClick={onClose}>Chat with Velora</Link>
      <Link href="/owner" onClick={onClose}>Owner</Link>
    </nav>
  );
}
