"use client";
import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Nav from "./Nav";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="vl-header">
      <div className="vl-container vl-header__inner">
        <Link href="/" className="vl-logo" aria-label="Velora home">
          <Icon name="logo" size={30} />
          <span>Velora</span>
        </Link>
        <Nav />
        <div className="vl-header__actions">
          <Link href="/owner" className="vl-owner-link" style={{ color: "var(--vl-muted)", fontSize: ".92rem" }}>Owner</Link>
          <Link href="/chat" className="vl-btn vl-btn--gold vl-btn--sm">Chat</Link>
          <button type="button" className="vl-menu-btn" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>
        </div>
      </div>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  );
}
