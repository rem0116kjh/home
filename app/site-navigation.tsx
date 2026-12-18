"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUp, ArrowUpRight, Menu, X } from "lucide-react";
import logo from "./assets/visualcamp-logo.png";
import { classroomProducts, sdkUrl } from "./products";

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
  const header = useRef<HTMLElement>(null);
  const [location, setLocation] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!onHomePage) return;
    const targets = sections.map(([, hash]) => document.querySelector(hash)!);
    let observer: IntersectionObserver;
    function observeSections() {
      observer?.disconnect();
      // Use a narrow strip below the header so only one section is current.
      const height = document.documentElement.clientHeight;
      const top = Math.max(84, Math.round(height * .28));
      observer = new IntersectionObserver(() => {
        const current = targets.find(target => {
          const rect = target.getBoundingClientRect();
          return rect.top <= top && rect.bottom > top;
        });
        setLocation(current ? `#${current.id}` : null);
      }, { rootMargin: `-${top}px 0px -${Math.max(0, height - top - 1)}px` });
      targets.forEach(target => observer.observe(target));
    }
    observeSections();
    window.addEventListener("resize", observeSections);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observeSections);
    };
  }, [onHomePage]);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) closeMenu();
    };
    const desktop = window.matchMedia("(min-width: 640px)");
    desktop.addEventListener("change", closeMenu);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      desktop.removeEventListener("change", closeMenu);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  const links = <>
    {sections.map(([label, hash]) => onHomePage
      ? <a key={hash} href={hash} aria-current={location === hash ? "location" : undefined} onClick={closeMenu}>{label}</a>
      : <Link key={hash} href={`/${hash}`} aria-current={page === "history" && hash === "#company" ? "location" : undefined} onClick={closeMenu}>{label}</Link>
    )}
    <Link href="/contactus/" aria-current={page === "contact" ? "page" : undefined} onClick={closeMenu}>
      Contact
    </Link>
  </>;

  return <>
    <a className="vc-skip" href="#main">Skip to content</a>
    <header ref={header} className="vc-header sticky top-0 z-40 backdrop-blur-xl"
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) closeMenu(); }}>
      <div className="vc-shell vc-header-row">
        <Brand onHomePage={onHomePage} />
        <nav className="vc-desktop-nav" aria-label="Main navigation">{links}</nav>
        <a className="vc-nav-cta" href={sdkUrl} onClick={closeMenu}>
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
      <nav className="vc-shell vc-footer-links" aria-label="Footer">
        <div>
          <a href={sdkUrl}>Eyedid SDK <ArrowUpRight size={14} aria-hidden="true" /></a>
          {classroomProducts.map(product => (
            <a key={product.key} href={product.homepage}>{product.short} <ArrowUpRight size={14} aria-hidden="true" /></a>
          ))}
        </div>
        <div>
          <Link href="/contactus/">Contact</Link>
          <a href="https://visual.camp/privacy/">Privacy policy <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </nav>
    </footer>
  );
}
