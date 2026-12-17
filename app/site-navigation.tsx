"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { ArrowUp, ArrowUpRight, Menu, X } from "lucide-react";
import logo from "./assets/visualcamp-logo.png";

const sections = [
  ["Technology", "#technology"],
  ["Education", "#education"],
  ["Company", "#company"],
] as const;

function Brand({ onHomePage }: { onHomePage: boolean }) {
  const image = <Image src={logo} alt="VisualCamp home" unoptimized />;
  return onHomePage
    ? <a className="vc-brand" href="#top">{image}</a>
    : <Link className="vc-brand" href="/">{image}</Link>;
}

export function SiteHeader({ page }: { page: "home" | "history" | "contact" }) {
  const onHomePage = page === "home";
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setMenuOpen(false);
  const links = <>
    {sections.map(([label, hash]) => onHomePage
      ? <a key={hash} href={hash} onClick={closeMenu}>{label}</a>
      : <Link key={hash} href={`/${hash}`} onClick={closeMenu}>{label}</Link>
    )}
    <Link href="/contactus/" aria-current={page === "contact" ? "page" : undefined} onClick={closeMenu}>
      Contact
    </Link>
  </>;

  return <>
    <a className="vc-skip" href="#main">Skip to content</a>
    <header className="vc-header sticky top-0 z-40 backdrop-blur-xl"
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) closeMenu(); }}>
      <div className="vc-shell vc-header-row">
        <Brand onHomePage={onHomePage} />
        <nav className="vc-desktop-nav" aria-label="Main navigation">{links}</nav>
        <a className="vc-nav-cta" href="https://sdk.eyedid.ai/" onClick={closeMenu}>
          Try the SDK <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <button className="vc-menu-button vc-icon-button" ref={menuButton} aria-expanded={menuOpen}
          aria-controls="mobile-nav" aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)} onKeyDown={event => { if (event.key === "Escape") closeMenu(); }}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <nav id="mobile-nav" className="vc-mobile-nav" hidden={!menuOpen} aria-label="Mobile navigation"
        onKeyDown={event => { if (event.key === "Escape") { closeMenu(); menuButton.current?.focus(); } }}>
        {links}
      </nav>
    </header>
  </>;
}

export function SiteFooter({ onHomePage = false, children }: { onHomePage?: boolean; children?: ReactNode }) {
  return (
    <footer className="vc-footer">
      <div className="vc-shell">
        <Brand onHomePage={onHomePage} />
        {children}
        <a className="vc-footer-top" href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
