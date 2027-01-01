"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeUp, spring } from "./motion";

const JOBS = [
  {
    company: "DoAZ", location: "Seoul, South Korea (Remote)",
    role: "Senior Software Engineer",
    sector: "International E-Commerce · Multi-Tenant SaaS",
    date: "Nov 2024 — Present", current: true,
    summary: "Working on a multi-tenant e-commerce platform, with responsibilities across backend services, integrations and React features.",
    points: [
      "Built REST and GraphQL APIs in NestJS with modules, DI and centralized error handling",
      "Connected services with Kafka and RabbitMQ for asynchronous event processing",
      "Designed PostgreSQL schemas, indexes and transactions for multi-tenant workflows",
      "Added JWT authentication and role-based access with NestJS Guards and Pipes",
      "Implemented AWS S3 uploads using multipart transfers and presigned URLs",
      "Built React features with hooks, Context API and Redux",
    ],
    stack: ["NestJS","Node.js","TypeScript","PostgreSQL","GraphQL","Kafka","RabbitMQ","Redis","Docker","AWS S3","React","Redux"],
  },
  {
    company: "Funavry Technologies", location: "Islamabad, Pakistan",
    role: "Software Engineer",
    sector: "Blockchain · Fintech · Payment Applications",
    date: "Apr 2023 — Nov 2024", current: false,
    summary: "Built backend features for blockchain and payment products, including smart-contract APIs, payment flows and third-party data integrations.",
    points: [
      "Built NestJS APIs for Ethereum smart-contract interactions with Ether.js",
      "Integrated Stripe subscriptions, one-time payments and payment webhooks",
      "Added role-based access controls to payment and blockchain workflows",
      "Collected and normalised data from CoinMarketCap and Molaris APIs",
      "Built React components with hooks and Redux",
    ],
    stack: ["NestJS","Node.js","TypeScript","PostgreSQL","MySQL","MongoDB","Redis","Ether.js","Stripe","PayPal","Docker","React"],
  },
  {
    company: "Devsinc", location: "Islamabad, Pakistan",
    role: "Associate Software Engineer",
    sector: "Full-Stack Web Development",
    date: "Mar 2022 — Dec 2022", current: false,
    summary: "Started out building Node.js APIs and React features as part of a full-stack development team.",
    points: [
      "Developed REST APIs with Node.js and Express.js",
      "Added request validation with Joi and JWT authentication",
      "Investigated production issues using logs and local reproduction",
      "Integrated API endpoints with React features",
      "Built reusable backend services in a shared codebase",
    ],
    stack: ["Node.js","Express.js","JavaScript","React.js","MySQL","Sequelize","JWT","Joi"],
  },
];

const panelVariants = {
  enter:  { opacity: 0, x: 20 },
  center: { opacity: 1, x: 0, transition: spring.smooth },
  exit:   { opacity: 0, x: -20, transition: { duration: 0.15 } },
};

export default function ExperienceSection() {
  const [active, setActive] = useState(0);

  return (
    <>
      <section id="experience" className="alt-section" style={{ position: "relative", zIndex: 10 }}>
        <div className="section-wrap">
          <FadeUp>
            <div className="section-head">
              <span className="section-label">02 / Experience</span>
              <h2 className="section-title">Where I've worked</h2>
              <span className="section-rule" />
            </div>
          </FadeUp>

          <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 32, alignItems: "start" }} className="exp-layout">

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ ...spring.smooth, delay: 0.1 }}
              style={{ display: "flex", flexDirection: "column", gap: 2, position: "sticky", top: "calc(var(--nav-height) + 24px)" }}
              className="exp-sidebar"
            >
              {JOBS.map((job, i) => (
                <motion.button
                  key={job.company}
                  onClick={() => setActive(i)}
                  style={{
                    display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 4,
                    padding: "13px 16px", background: "transparent", border: "none",
                    borderLeft: `2px solid ${active === i ? "var(--gold)" : "var(--border)"}`,
                    borderRadius: `0 var(--radius-sm) var(--radius-sm) 0`,
                    cursor: "pointer", textAlign: "left",
                    backgroundColor: active === i ? "var(--gold-dim)" : "transparent",
                    transition: "background var(--dur-fast), border-color var(--dur-fast)",
                  }}
                  whileHover={{ x: 3 }} transition={spring.snappy}
                >
                  <span style={{
                    fontSize: "var(--text-sm)", fontWeight: 600,
                    color: active === i ? "var(--gold)" : "var(--text-secondary)",
                    transition: "color var(--dur-fast)",
                  }}>
                    {job.company}
                  </span>
                  {job.current && (
                    <span style={{
                      fontFamily: "var(--font-dm-mono), monospace",
                      fontSize: "var(--text-xs)", letterSpacing: "1px", textTransform: "uppercase",
                      color: "var(--green)", background: "var(--green-muted)",
                      padding: "2px 7px", borderRadius: 3,
                    }}>
                      Current
                    </span>
                  )}
                </motion.button>
              ))}
            </motion.div>

            {/* Content panel with AnimatePresence for smooth transitions */}
            <div style={{ minHeight: 400 }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  variants={panelVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  {(() => {
                    const job = JOBS[active];
                    return (
                      <>
                        <div style={{ marginBottom: 24 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 8 }}>
                            <div>
                              <h3 style={{ fontSize: "var(--text-xl)", fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>
                                {job.role}
                              </h3>
                              <div style={{ fontSize: "var(--text-base)", color: "var(--gold)", fontWeight: 600, marginBottom: 4 }}>
                                {job.company}
                              </div>
                              <div style={{
                                fontFamily: "var(--font-dm-mono), monospace",
                                fontSize: "var(--text-xs)", color: "var(--text-tertiary)", letterSpacing: "0.5px",
                              }}>
                                {job.location} · {job.sector}
                              </div>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                              <span style={{
                                fontFamily: "var(--font-dm-mono), monospace",
                                fontSize: "var(--text-xs)", letterSpacing: "0.5px",
                                color: "var(--gold)", background: "var(--gold-dim)",
                                border: "1px solid var(--gold-dark)", padding: "5px 12px",
                                borderRadius: "var(--radius-sm)", whiteSpace: "nowrap",
                              }}>
                                {job.date}
                              </span>
                              {job.current && (
                                <span style={{
                                  fontFamily: "var(--font-dm-mono), monospace",
                                  fontSize: "var(--text-xs)", letterSpacing: "1px", textTransform: "uppercase",
                                  color: "var(--green)", background: "var(--green-muted)",
                                  padding: "3px 10px", borderRadius: "var(--radius-sm)",
                                  display: "flex", alignItems: "center", gap: 6,
                                }}>
                                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--green)", display: "inline-block" }} />
                                  Active
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <p style={{ color: "var(--text-secondary)", fontSize: "var(--text-base)", lineHeight: 1.78, marginBottom: 24 }}>
                          {job.summary}
                        </p>

                        <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px", display: "flex", flexDirection: "column", gap: 10 }}>
                          {job.points.map((pt, i) => (
                            <motion.li
                              key={pt}
                              initial={{ opacity: 0, x: 12 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ ...spring.smooth, delay: 0.05 + i * 0.06 }}
                              style={{ display: "flex", gap: 12, fontSize: "var(--text-sm)", color: "var(--text-secondary)", lineHeight: 1.72 }}
                            >
                              <span style={{ color: "var(--gold)", marginTop: 2, flexShrink: 0 }}>›</span>
                              {pt}
                            </motion.li>
                          ))}
                        </ul>

                        <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                          {job.stack.map((tag, i) => (
                            <motion.span
                              key={tag}
                              className="badge"
                              initial={{ opacity: 0, scale: 0.85 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ ...spring.snappy, delay: 0.3 + i * 0.04 }}
                            >
                              {tag}
                            </motion.span>
                          ))}
                        </div>
                      </>
                    );
                  })()}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <style>{`
        @media (max-width: 768px) {
          .exp-layout { grid-template-columns: 1fr !important; }
          .exp-sidebar {
            flex-direction: row !important; overflow-x: auto;
            position: static !important; gap: 4px !important; padding-bottom: 4px;
          }
          .exp-sidebar button { flex-shrink: 0; border-left: none !important; border-bottom: 2px solid transparent; }
        }
      `}</style>
    </>
  );
}
