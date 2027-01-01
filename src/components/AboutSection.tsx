"use client";

import { StaggerContainer, StaggerItem, FadeUp, AnimatedCard } from "./motion";

const FACTS = [
  {
    label: "Product work",
    value: "Multi-tenant SaaS and e-commerce",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>,
  },
  {
    label: "Integrations",
    value: "Payments, queues and blockchain APIs",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>,
  },
  {
    label: "Based in",
    value: "Islamabad, Pakistan · Open to remote",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>,
  },
];

export default function AboutSection() {
  return (
    <>
      <section id="about" style={{ position: "relative", zIndex: 10 }}>
        <div className="section-wrap">
          <FadeUp>
            <div className="section-head">
              <span className="section-label">01 / About</span>
              <h2 className="section-title">A little about my work</h2>
              <span className="section-rule" />
            </div>
          </FadeUp>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 56, alignItems: "start" }} className="about-grid">

            {/* Left */}
            <StaggerContainer delay={0.1} staggerDelay={0.12}>
              <StaggerItem>
                <div style={{ display: "flex", flexDirection: "column", gap: 18, marginBottom: 36 }}>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.82, fontSize: "var(--text-base)" }}>
                    I'm a software engineer with{" "}
                    <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>4+ years of professional experience</strong>
                    , working across frontend and backend. My day-to-day tools include{" "}
                    <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                      TypeScript, React, Node.js, NestJS and PostgreSQL
                    </strong>.
                  </p>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.82, fontSize: "var(--text-base)" }}>
                    I've built features for a multi-tenant commerce platform, integrated payment
                    providers, and developed APIs that interact with Ethereum smart contracts. I've also
                    worked with asynchronous messaging including Kafka and RabbitMQ.
                  </p>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.82, fontSize: "var(--text-base)" }}>
                    Based in Islamabad — open to remote or on-site roles.
                  </p>
                </div>
              </StaggerItem>

              {/* Education card */}
              <StaggerItem>
                <AnimatedCard className="card" style={{ padding: "24px 26px", cursor: "default" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                    <div style={{
                      width: 42, height: 42, display: "flex", alignItems: "center", justifyContent: "center",
                      background: "var(--gold-dim)", border: "1px solid var(--gold-dark)",
                      borderRadius: "var(--radius-sm)", color: "var(--gold)", flexShrink: 0, marginTop: 2,
                    }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                        <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                      </svg>
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "var(--text-base)", color: "var(--text-primary)", marginBottom: 4 }}>
                        Bachelor of Science in Computer Science
                      </div>
                      <div style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)", marginBottom: 10 }}>
                        National University of Computer and Emerging Sciences (FAST-NUCES), Pakistan
                      </div>
                      <div style={{ fontSize: "var(--text-sm)", color: "var(--text-tertiary)", lineHeight: 1.7, marginBottom: 10 }}>
                        Web Programming · Data Structures · Algorithms · Database Systems ·
                        Software Engineering · Machine Learning
                      </div>
                      <span style={{
                        fontFamily: "var(--font-dm-mono), monospace",
                        fontSize: "var(--text-xs)", color: "var(--gold)", letterSpacing: "1px",
                      }}>
                        // 2018 — July 2022
                      </span>
                    </div>
                  </div>
                </AnimatedCard>
              </StaggerItem>
            </StaggerContainer>

            {/* Right — fact cards */}
            <StaggerContainer delay={0.2} staggerDelay={0.15} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {FACTS.map(({ label, value, icon }) => (
                <StaggerItem key={label}>
                  <AnimatedCard className="card" style={{ padding: "18px 20px", cursor: "default" }}>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                      <div style={{
                        width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center",
                        background: "var(--gold-dim)", border: "1px solid var(--gold-dark)",
                        borderRadius: "var(--radius-sm)", color: "var(--gold)", flexShrink: 0,
                      }}>
                        {icon}
                      </div>
                      <div>
                        <span style={{
                          display: "block", fontFamily: "var(--font-dm-mono), monospace",
                          fontSize: "var(--text-xs)", letterSpacing: "2px", textTransform: "uppercase",
                          color: "var(--text-tertiary)", marginBottom: 4,
                        }}>
                          {label}
                        </span>
                        <strong style={{ fontSize: "var(--text-sm)", color: "var(--text-primary)", fontWeight: 500 }}>
                          {value}
                        </strong>
                      </div>
                    </div>
                  </AnimatedCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <style>{`
        @media (max-width: 860px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </>
  );
}
