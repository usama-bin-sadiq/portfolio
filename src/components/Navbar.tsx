"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { TooltipRoot, TooltipTrigger, TooltipContent } from "@heroui/react";
import { spring } from "./motion";

const NAV_LINKS = [
  { href: "#about",      label: "About"      },
  { href: "#experience", label: "Experience" },
  { href: "#skills",     label: "Skills"     },
  { href: "#projects",   label: "Projects"   },
  { href: "#contact",    label: "Contact"    },
];

const SunIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4"/>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
  </svg>
);

const MoonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted,  setMounted]  = useState(false);
  const { theme, setTheme }     = useTheme();

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => { setMenuOpen(false); document.body.style.overflow = ""; };
  const toggleMenu = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    document.body.style.overflow = next ? "hidden" : "";
  };
  const scrollTo = (e: React.MouseEvent, href: string) => {
    e.preventDefault(); closeMenu();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };
  const isDark = theme === "dark";

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ ...spring.smooth, delay: 0.05 }}
        style={{
          position: "fixed", inset: "0 0 auto 0", zIndex: 1000,
          height: "var(--nav-height)",
          backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)",
          background: scrolled ? "var(--nav-bg-scroll)" : "var(--nav-bg)",
          borderBottom: `1px solid ${scrolled ? "var(--border-hover)" : "var(--border)"}`,
          transition: "background var(--dur-base) var(--ease), border-color var(--dur-base) var(--ease)",
        }}
      >
        <div style={{
          maxWidth: "var(--max-width)", margin: "0 auto",
          padding: "0 var(--gutter)", height: "100%",
          display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24,
        }}>
          {/* Logo */}
          <motion.a
            href="#hero" onClick={(e) => scrollTo(e, "#hero")}
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "var(--text-lg)", fontWeight: 700, letterSpacing: "-0.01em",
              color: "var(--gold)", textDecoration: "none", whiteSpace: "nowrap", flexShrink: 0,
            }}
            whileHover={{ scale: 1.02 }} transition={spring.snappy}
          >
            Usama{" "}
            <span style={{ color: "var(--text-secondary)", fontWeight: 400 }}>Bin Sadiq</span>
          </motion.a>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="desktop-nav">
            <ul style={{ display: "flex", gap: 32, listStyle: "none", margin: 0, padding: 0 }}>
              {NAV_LINKS.map(({ href, label }, i) => (
                <motion.li
                  key={href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...spring.smooth, delay: 0.15 + i * 0.07 }}
                >
                  <a
                    href={href} onClick={(e) => scrollTo(e, href)}
                    className="nav-link"
                    style={{
                      fontSize: "var(--text-xs)", letterSpacing: "1.5px", textTransform: "uppercase",
                      color: "var(--text-secondary)", textDecoration: "none",
                      fontFamily: "var(--font-dm-mono), monospace",
                      padding: "4px 0", position: "relative",
                    }}
                  >
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            {/* Theme toggle */}
            {mounted && (
              <TooltipRoot>
                <TooltipTrigger>
                  <motion.button
                    aria-label="Toggle theme"
                    onClick={() => setTheme(isDark ? "light" : "dark")}
                    style={{
                      width: 38, height: 38,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: "var(--bg-raised)", border: "1px solid var(--border)",
                      borderRadius: "var(--radius-sm)", color: "var(--text-secondary)", cursor: "pointer",
                    }}
                    whileHover={{ scale: 1.08, borderColor: "var(--gold)", color: "var(--gold)" }}
                    whileTap={{ scale: 0.93 }}
                    transition={spring.snappy}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={isDark ? "sun" : "moon"}
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        style={{ display: "flex" }}
                      >
                        {isDark ? <SunIcon /> : <MoonIcon />}
                      </motion.span>
                    </AnimatePresence>
                  </motion.button>
                </TooltipTrigger>
                <TooltipContent>
                  {isDark ? "Switch to light mode" : "Switch to dark mode"}
                </TooltipContent>
              </TooltipRoot>
            )}

            {/* Hire Me */}
            <motion.a
              href="#contact" onClick={(e) => scrollTo(e, "#contact")}
              className="desktop-nav"
              style={{
                fontSize: "var(--text-xs)", fontFamily: "var(--font-dm-mono), monospace",
                fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase",
                textDecoration: "none", color: "var(--bg-base)", background: "var(--gold)",
                padding: "9px 22px", borderRadius: "var(--radius-sm)", whiteSpace: "nowrap",
              }}
              whileHover={{ scale: 1.04, background: "var(--gold-light)" }}
              whileTap={{ scale: 0.96 }}
              transition={spring.snappy}
            >
              Hire Me
            </motion.a>

            {/* Hamburger */}
            <motion.button
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={toggleMenu}
              className="mobile-menu-btn"
              style={{
                display: "none", alignItems: "center", justifyContent: "center",
                width: 38, height: 38, background: "var(--bg-raised)",
                border: "1px solid var(--border)", borderRadius: "var(--radius-sm)",
                color: "var(--text-secondary)", cursor: "pointer",
              }}
              whileTap={{ scale: 0.93 }}
              transition={spring.snappy}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {menuOpen ? (
                  <>
                    <line x1="18" y1="6"  x2="6"  y2="18" />
                    <line x1="6"  y1="6"  x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="7"  x2="21" y2="7"  />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="17" x2="21" y2="17" />
                  </>
                )}
              </svg>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={spring.smooth}
            style={{
              position: "fixed", inset: "var(--nav-height) 0 0 0", zIndex: 999,
              background: "var(--bg-base)", display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: 36,
              backdropFilter: "blur(20px)",
            }}
          >
            {NAV_LINKS.map(({ href, label }, i) => (
              <motion.a
                key={href}
                href={href} onClick={(e) => scrollTo(e, href)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...spring.smooth, delay: i * 0.07 }}
                style={{
                  fontSize: "var(--text-xl)", letterSpacing: "3px", textTransform: "uppercase",
                  color: "var(--text-secondary)", textDecoration: "none",
                  fontFamily: "var(--font-dm-mono), monospace",
                }}
                whileHover={{ color: "var(--gold)", x: 4, transition: spring.snappy }}
              >
                {label}
              </motion.a>
            ))}
            <motion.a
              href="#contact" onClick={(e) => scrollTo(e, "#contact")}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring.smooth, delay: NAV_LINKS.length * 0.07 }}
              style={{
                fontSize: "var(--text-xs)", fontFamily: "var(--font-dm-mono), monospace",
                fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase",
                textDecoration: "none", color: "var(--bg-base)", background: "var(--gold)",
                padding: "14px 48px", marginTop: 8, borderRadius: "var(--radius-sm)",
              }}
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            >
              Hire Me
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav     { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        .nav-link::after {
          content: ""; position: absolute; bottom: -2px; left: 0;
          width: 0; height: 1px; background: var(--gold);
          transition: width var(--dur-base) var(--ease);
        }
        .nav-link:hover { color: var(--gold) !important; }
        .nav-link:hover::after { width: 100%; }
      `}</style>
    </>
  );
}
