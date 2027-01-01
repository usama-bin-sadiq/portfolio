"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { spring } from "./motion";

const LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/usama-gormani" },
  { label: "GitHub",   href: "https://github.com/usama-bin-sadiq"        },
];

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => { setYear(new Date().getFullYear()); }, []);

  return (
    <footer style={{
      position: "relative", zIndex: 10,
      borderTop: "1px solid var(--border)", background: "var(--bg-surface)",
      transition: "background var(--dur-base) var(--ease)",
    }}>
      <div style={{
        maxWidth: "var(--max-width)", margin: "0 auto",
        padding: "28px var(--gutter)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        flexWrap: "wrap", gap: 14,
      }}>
        <span style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontSize: "var(--text-base)", fontWeight: 700, color: "var(--gold)" }}>
          Usama Bin Sadiq
        </span>

        <span style={{
          fontFamily: "var(--font-dm-mono), monospace", fontSize: "var(--text-xs)",
          letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--text-tertiary)",
        }}>
          © {year ?? "——"} · Software Engineer · Islamabad
        </span>

        <div style={{ display: "flex", gap: 20 }}>
          {LINKS.map(({ label, href }) => (
            <motion.a
              key={label} href={href} target="_blank" rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-dm-mono), monospace", fontSize: "var(--text-xs)",
                letterSpacing: "1px", textTransform: "uppercase",
                color: "var(--text-tertiary)", textDecoration: "none",
              }}
              whileHover={{ color: "var(--gold)", y: -1 }}
              transition={spring.snappy}
            >
              {label} ↗
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}
