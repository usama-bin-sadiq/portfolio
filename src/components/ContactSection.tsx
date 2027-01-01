"use client";

import { motion } from "framer-motion";
import { FadeUp, AnimatedCard, StaggerContainer, StaggerItem, spring } from "./motion";

const CONTACTS = [
  {
    type: "Email", label: "osama.gormani@gmail.com",
    href: "mailto:osama.gormani@gmail.com?subject=Portfolio%20inquiry", external: false,
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  },
  {
    type: "Mobile", label: "+92 336 761 8300",
    href: "tel:+923367618300", external: false,
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6.6 3.8 9 3.3l2 4.8-2 1.5a15 15 0 0 0 5.4 5.4l1.5-2 4.8 2-.5 2.4a2 2 0 0 1-2 1.6A15.5 15.5 0 0 1 5 5.8a2 2 0 0 1 1.6-2Z"/></svg>,
  },
  {
    type: "LinkedIn", label: "linkedin.com/in/usama-gormani",
    href: "https://www.linkedin.com/in/usama-gormani", external: true,
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M5.2 8.6a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2ZM3.8 10h2.8v9H3.8zm4.8 0h2.7v1.2h.1a3 3 0 0 1 2.7-1.5c2.9 0 3.4 1.9 3.4 4.3V19h-2.8v-4.4c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V19H8.6z"/></svg>,
  },
];

const STACK = [
  { label: "Backend",   value: "NestJS · Node.js · Express.js"           },
  { label: "Frontend",  value: "React · Next.js · Redux Toolkit"          },
  { label: "Languages", value: "TypeScript · JavaScript"                  },
  { label: "Databases", value: "PostgreSQL · MongoDB · Redis"             },
  { label: "Messaging", value: "Kafka · RabbitMQ · BullMQ · SQS"         },
  { label: "Payments",  value: "Stripe · PayPal · Ether.js"               },
  { label: "Infra",     value: "Docker · AWS S3 · GitHub Actions"         },
];

export default function ContactSection() {
  return (
    <>
      <section id="contact" style={{ position: "relative", zIndex: 10 }}>
        <div className="section-wrap">
          <FadeUp>
            <div className="section-head">
              <span className="section-label">05 / Contact</span>
              <h2 className="section-title">Get in touch</h2>
              <span className="section-rule" />
            </div>
          </FadeUp>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 56, alignItems: "start" }} className="contact-grid">
            {/* Left */}
            <StaggerContainer delay={0.1} staggerDelay={0.1} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <StaggerItem>
                <p style={{ color: "var(--text-secondary)", fontSize: "var(--text-lg)", lineHeight: 1.75, marginBottom: 4 }}>
                  I'm open to software engineering roles — remote or on-site. Email is the best way to reach me.
                </p>
              </StaggerItem>

              {CONTACTS.map(({ type, label, href, external, icon }) => (
                <StaggerItem key={type}>
                  <motion.a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="card"
                    style={{
                      display: "flex", alignItems: "center", gap: 16,
                      padding: "16px 20px", textDecoration: "none", color: "inherit",
                    }}
                    whileHover={{ x: 4, transition: spring.snappy }}
                  >
                    <div style={{
                      width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center",
                      background: "var(--gold-dim)", border: "1px solid var(--gold-dark)",
                      borderRadius: "var(--radius-sm)", color: "var(--gold)", flexShrink: 0,
                    }}>
                      {icon}
                    </div>
                    <div>
                      <div style={{
                        fontFamily: "var(--font-dm-mono), monospace", fontSize: "var(--text-xs)",
                        letterSpacing: "2px", textTransform: "uppercase",
                        color: "var(--text-tertiary)", marginBottom: 3,
                      }}>
                        {type}
                      </div>
                      <div style={{ fontSize: "var(--text-base)", color: "var(--text-secondary)", fontWeight: 500 }}>
                        {label}
                      </div>
                    </div>
                    {external && <span style={{ marginLeft: "auto", color: "var(--text-tertiary)" }} aria-hidden="true">↗</span>}
                  </motion.a>
                </StaggerItem>
              ))}

              {/* Location */}
              <StaggerItem>
                <div className="card" style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 20px", cursor: "default" }}>
                  <div style={{
                    width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center",
                    background: "var(--gold-dim)", border: "1px solid var(--gold-dark)",
                    borderRadius: "var(--radius-sm)", color: "var(--gold)", flexShrink: 0,
                  }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>
                    </svg>
                  </div>
                  <div>
                    <div style={{
                      fontFamily: "var(--font-dm-mono), monospace", fontSize: "var(--text-xs)",
                      letterSpacing: "2px", textTransform: "uppercase",
                      color: "var(--text-tertiary)", marginBottom: 3,
                    }}>
                      Location
                    </div>
                    <div style={{ fontSize: "var(--text-base)", color: "var(--text-secondary)", fontWeight: 500 }}>
                      Islamabad, Pakistan · Open to Remote &amp; On-site
                    </div>
                  </div>
                </div>
              </StaggerItem>
            </StaggerContainer>

            {/* Right — stack card */}
            <AnimatedCard delay={0.25} className="card" style={{ padding: "28px 30px", cursor: "default" }}>
              <div style={{
                fontSize: "var(--text-base)", fontWeight: 700, color: "var(--text-primary)",
                letterSpacing: "-0.01em", marginBottom: 20, paddingBottom: 16,
                borderBottom: "1px solid var(--border)",
              }}>
                What I work with
              </div>
              {STACK.map(({ label, value }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...spring.smooth, delay: 0.3 + i * 0.06 }}
                  style={{
                    display: "flex", gap: 16, paddingBottom: 12, marginBottom: 12,
                    borderBottom: i < STACK.length - 1 ? "1px solid var(--border)" : "none",
                    alignItems: "baseline",
                  }}
                >
                  <span style={{
                    fontFamily: "var(--font-dm-mono), monospace", fontSize: "var(--text-xs)",
                    letterSpacing: "1px", color: "var(--gold)", textTransform: "uppercase",
                    minWidth: 76, flexShrink: 0,
                  }}>
                    {label}
                  </span>
                  <span style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                    {value}
                  </span>
                </motion.div>
              ))}
            </AnimatedCard>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 860px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </>
  );
}
