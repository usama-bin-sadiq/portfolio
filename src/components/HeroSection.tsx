"use client";

import { motion } from "framer-motion";
import { Button } from "@heroui/react";
import { spring } from "./motion";

const ARCH_LAYERS = [
  { n: "01", title: "React / Next.js",     sub: "Interface" },
  { n: "02", title: "NestJS / Express.js", sub: "APIs"      },
  { n: "03", title: "BullMQ · SQS",        sub: "Jobs"      },
  { n: "04", title: "PostgreSQL",          sub: "Data"      },
];

const container = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0,  transition: spring.smooth },
};
const cardAnim = {
  hidden: { opacity: 0, x: 40 },
  show:   { opacity: 1, x: 0,  transition: { ...spring.gentle, delay: 0.3 } },
};

export default function HeroSection() {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <section
        id="hero"
        style={{ paddingTop: "var(--nav-height)", position: "relative", zIndex: 10 }}
      >
        <div
          style={{
            maxWidth: "var(--max-width)",
            margin: "0 auto",
            padding: "96px var(--gutter) 112px",
            display: "grid",
            gridTemplateColumns: "1.15fr 0.85fr",
            gap: 72,
            alignItems: "center",
          }}
          className="hero-grid"
        >
          {/* ── Left — staggered entrance ── */}
          <motion.div variants={container} initial="hidden" animate="show">

            {/* Eyebrow */}
            <motion.div variants={item} style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
              <span style={{
                width: 8, height: 8, borderRadius: "50%",
                background: "var(--green)", boxShadow: "0 0 10px var(--green)", flexShrink: 0,
              }} />
              <span style={{
                fontFamily: "var(--font-dm-mono), monospace",
                fontSize: "var(--text-xs)",
                letterSpacing: "2.5px",
                textTransform: "uppercase",
                color: "var(--text-tertiary)",
              }}>
                Software Engineer · Islamabad, Pakistan
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1 variants={item} style={{
              fontSize: "var(--text-hero)",
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: "-0.035em",
              marginBottom: 24,
            }}>
              Usama Bin
              <br />
              <span style={{ color: "var(--gold)" }}>Sadiq</span>
            </motion.h1>

            {/* Role pills */}
            <motion.div variants={item} style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 28 }}>
              {["Node.js", "NestJS", "Express.js"].map((tech) => (
                <motion.span
                  key={tech}
                  className="badge badge-primary"
                  style={{ fontSize: "var(--text-xs)", padding: "5px 14px" }}
                  whileHover={{ scale: 1.05, transition: spring.bouncy }}
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>

            {/* Description */}
            <motion.p variants={item} style={{
              maxWidth: "50ch",
              color: "var(--text-secondary)",
              fontSize: "var(--text-base)",
              lineHeight: 1.8,
              marginBottom: 40,
            }}>
              I build web applications and the services behind them — from React
              interfaces to APIs, databases and background jobs. My recent work spans
              multi-tenant commerce, payment integrations and blockchain APIs.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={item} style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={spring.snappy}>
                <Button
                  onPress={() => scrollTo("#contact")}
                  style={{
                    background: "var(--gold)",
                    color: "var(--bg-base)",
                    fontFamily: "var(--font-dm-mono), monospace",
                    fontSize: "var(--text-xs)",
                    fontWeight: 600,
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    borderRadius: "var(--radius-sm)",
                    padding: "13px 32px",
                    height: "auto",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Get in Touch
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={spring.snappy}>
                <Button
                  onPress={() => scrollTo("#experience")}
                  variant="ghost"
                  style={{
                    border: "1px solid var(--border-hover)",
                    color: "var(--text-secondary)",
                    fontFamily: "var(--font-dm-mono), monospace",
                    fontSize: "var(--text-xs)",
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    borderRadius: "var(--radius-sm)",
                    padding: "13px 32px",
                    height: "auto",
                    background: "transparent",
                    cursor: "pointer",
                  }}
                >
                  View Experience
                </Button>
              </motion.div>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={item}
              style={{
                display: "flex", gap: 40, marginTop: 52,
                paddingTop: 32, borderTop: "1px solid var(--border)", flexWrap: "wrap",
              }}
            >
              {[
                { n: "4+",  label: "Years experience"   },
                { n: "15+", label: "Production projects" },
                { n: "3",   label: "Companies"           },
              ].map(({ n, label }) => (
                <motion.div key={label} whileHover={{ y: -2 }} transition={spring.snappy}>
                  <div style={{
                    fontSize: "2rem",
                    fontWeight: 700,
                    color: "var(--gold)",
                    lineHeight: 1,
                    marginBottom: 6,
                    letterSpacing: "-0.02em",
                  }}>
                    {n}
                  </div>
                  <div style={{
                    fontFamily: "var(--font-dm-mono), monospace",
                    fontSize: "var(--text-xs)",
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    color: "var(--text-tertiary)",
                  }}>
                    {label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right: Architecture card ── */}
          <motion.aside
            variants={cardAnim}
            initial="hidden"
            animate="show"
            className="card hero-card"
            style={{ padding: "30px 32px" }}
            whileHover={{ boxShadow: "0 20px 60px rgba(0,0,0,0.3)", transition: { duration: 0.3 } }}
          >
            <div style={{ marginBottom: 24 }}>
              {ARCH_LAYERS.map(({ n, title, sub }, i) => (
                <motion.div
                  key={n}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ ...spring.smooth, delay: 0.5 + i * 0.1 }}
                  style={{
                    display: "flex", alignItems: "center", gap: 14,
                    padding: "12px 0",
                    borderBottom: i < ARCH_LAYERS.length - 1 ? "1px solid var(--border)" : "none",
                  }}
                >
                  <span style={{
                    fontFamily: "var(--font-dm-mono), monospace",
                    fontSize: "var(--text-xs)",
                    color: "var(--gold)", letterSpacing: "1px", minWidth: 22,
                  }}>
                    {n}
                  </span>
                  <strong style={{ flex: 1, fontSize: "var(--text-sm)", color: "var(--text-primary)", fontWeight: 500 }}>
                    {title}
                  </strong>
                  <span style={{
                    fontFamily: "var(--font-dm-mono), monospace",
                    fontSize: "var(--text-xs)",
                    color: "var(--text-tertiary)", letterSpacing: "1px", textTransform: "uppercase",
                  }}>
                    {sub}
                  </span>
                </motion.div>
              ))}
            </div>

            <p style={{
              fontFamily: "var(--font-dm-mono), monospace",
              fontSize: "var(--text-xs)",
              letterSpacing: "2px", textTransform: "uppercase",
              color: "var(--text-tertiary)", marginBottom: 14,
            }}>
              Areas of work
            </p>

            <ul style={{ listStyle: "none", padding: 0, marginBottom: 24 }}>
              {[
                "Web applications with React and Next.js",
                "APIs and services with Node.js and NestJS",
                "Data, queues and payment integrations",
              ].map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ ...spring.smooth, delay: 0.85 + i * 0.09 }}
                  style={{
                    fontSize: "var(--text-sm)", color: "var(--text-secondary)",
                    lineHeight: 1.9, paddingLeft: 18, position: "relative",
                  }}
                >
                  <span style={{ position: "absolute", left: 0, color: "var(--gold)" }}>›</span>
                  {item}
                </motion.li>
              ))}
            </ul>

            <motion.a
              href="https://www.linkedin.com/in/usama-gormani"
              target="_blank" rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                fontSize: "var(--text-sm)", color: "var(--gold)", textDecoration: "none",
              }}
              whileHover={{ x: 3, transition: spring.snappy }}
            >
              View LinkedIn profile <span aria-hidden="true">↗</span>
            </motion.a>
          </motion.aside>
        </div>
      </section>

      <div className="section-divider" />

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .hero-card { display: none !important; }
        }
      `}</style>
    </>
  );
}
