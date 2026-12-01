"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";

const links = [
  { href: "/",        label: "Home"    },
  { href: "/about",   label: "About"   },
  { href: "/work",    label: "My Work" },
  { href: "/contact", label: "Contact" },
];

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1"  x2="12" y2="3"/>
      <line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22"  x2="5.64" y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3"  y2="12"/>
      <line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}

export default function Navbar() {
  const pathname            = usePathname();
  const { theme, toggle }   = useTheme();
  const [mounted,  setMounted]  = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  const isDark = theme === "dark";

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background:     scrolled ? "color-mix(in srgb, var(--surface) 85%, transparent)" : "transparent",
        backdropFilter: scrolled ? "blur(16px) saturate(180%)" : "none",
        borderBottom:   scrolled ? "1px solid var(--border)" : "1px solid transparent",
      }}
    >
      <nav className="mx-auto flex h-16 max-w-[1100px] items-center justify-between px-6">

        <Link
          href="/"
          className="text-[0.95rem] font-semibold tracking-tight"
          style={{ color: "var(--accent)" }}
        >
          Paul O&apos;Connell
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className="relative px-3 py-1.5 text-sm rounded-md transition-colors duration-200"
                style={{ color: isActive ? "var(--foreground)" : "var(--muted)", fontWeight: isActive ? 500 : 400 }}
                onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.color = "var(--foreground)"; }}
                onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.color = "var(--muted)"; }}
              >
                {label}
                <span
                  className="absolute bottom-0 left-3 right-3 h-px rounded-full"
                  style={{ background: isActive ? "var(--accent)" : "transparent" }}
                />
              </Link>
            );
          })}

          {mounted && (
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="ml-3 flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-200"
              style={{ border: "1px solid var(--border)", background: "var(--surface-raised)", color: "var(--muted)" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "var(--foreground)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--muted)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "var(--muted)";      (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; }}
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>
          )}
        </div>

        {/* Mobile: theme toggle + hamburger */}
        <div className="flex md:hidden items-center gap-2">
          {mounted && (
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="flex h-8 w-8 items-center justify-center rounded-lg"
              style={{ border: "1px solid var(--border)", background: "var(--surface-raised)", color: "var(--muted)" }}
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>
          )}
          <button
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
            className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 rounded-lg"
            style={{ border: "1px solid var(--border)", background: "var(--surface-raised)" }}
          >
            <span className="block h-px w-4 transition-all duration-200" style={{ background: "var(--muted)", transform: menuOpen ? "rotate(45deg) translate(2px, 2px)" : "none" }} />
            <span className="block h-px w-4 transition-all duration-200" style={{ background: "var(--muted)", opacity: menuOpen ? 0 : 1 }} />
            <span className="block h-px w-4 transition-all duration-200" style={{ background: "var(--muted)", transform: menuOpen ? "rotate(-45deg) translate(2px, -2px)" : "none" }} />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-4 flex flex-col gap-1"
          style={{ borderTop: "1px solid var(--border)", background: "color-mix(in srgb, var(--surface) 95%, transparent)", backdropFilter: "blur(16px)" }}
        >
          {links.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className="py-2.5 px-3 rounded-md text-sm font-medium transition-colors duration-200"
                style={{
                  color:      isActive ? "var(--accent)" : "var(--muted)",
                  background: isActive ? "color-mix(in srgb, var(--accent) 10%, transparent)" : "transparent",
                }}
              >
                {label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
