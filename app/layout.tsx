import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

// Set the opening state before the first paint on a direct homepage visit.
const openingScript = `
(() => {
  const homePath = document.currentScript.dataset.homePath;
  const path = location.pathname.endsWith("/") ? location.pathname.slice(0, -1) : location.pathname;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  if (path !== homePath || location.hash || reducedMotion.matches) return;

  try {
    const key = "visualcamp:opening-seen";
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    return;
  }

  const root = document.documentElement;
  const listeners = new AbortController();
  const options = { capture: true, passive: true, signal: listeners.signal };
  const dismiss = () => {
    root.removeAttribute("data-vc-opening");
    listeners.abort();
  };

  for (const event of ["pointerdown", "keydown", "wheel", "pagehide"]) {
    window.addEventListener(event, dismiss, options);
  }
  window.addEventListener("scroll", () => {
    if (window.scrollY !== 0) dismiss();
  }, options);
  reducedMotion.addEventListener("change", dismiss, options);
  document.addEventListener("animationend", event => {
    if (event.animationName === "vc-opening-exit") dismiss();
  }, options);
  root.setAttribute("data-vc-opening", "");
})();`;

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  // Next includes the configured basePath in the generated image URL.
  metadataBase: process.env.GITHUB_REPOSITORY_OWNER && process.env.GITHUB_PAGES_BASE_PATH !== undefined
    ? new URL(`https://${process.env.GITHUB_REPOSITORY_OWNER}.github.io`)
    : undefined,
  title: "VisualCamp | Eye Tracking Technology",
  description: "Meet VisualCamp, a Seoul-based eye tracking company. Explore its history, mobile eye tracking technology, and reading tools for educators.",
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script data-home-path={process.env.GITHUB_PAGES_BASE_PATH ?? ""} dangerouslySetInnerHTML={{ __html: openingScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
