"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@heroui/react";
import { FadeUp, AnimatedCard, StaggerContainer, StaggerItem, spring } from "./motion";

const PROJECTS = [
  { title: "EventFlow — Ticketing Platform",   desc: "White-label, microservices event ticketing platform. Express.js + Sequelize + DDD + Clean Architecture. Database-per-service, Redis event bus, real-time check-in analytics.",  tags: [{ label: "Express.js", p: true }, { label: "Sequelize" }, { label: "Chakra UI" }, { label: "Redis" }, { label: "Docker" }],               repo: "https://github.com/usama-bin-sadiq/eventflow-ticketing" },
  { title: "RAGFlow AI — RAG Chatbot",         desc: "Self-hosted RAG chatbot with document upload, pgvector embeddings, and citation-backed answers. NestJS + pgvector + shadcn/ui. Private by default.",                          tags: [{ label: "NestJS", p: true }, { label: "pgvector" }, { label: "OpenAI" }, { label: "shadcn/ui" }, { label: "Zustand" }],                    repo: "https://github.com/usama-bin-sadiq/ragflow-ai-chatbot" },
  { title: "NestAI — Agent Platform",          desc: "Multi-agent orchestration platform with task delegation, shared memory, and tool use. NestJS + TypeORM + pgvector. Chakra UI + Jotai.",                                      tags: [{ label: "NestJS", p: true }, { label: "TypeORM" }, { label: "pgvector" }, { label: "Chakra UI" }, { label: "Jotai" }],                    repo: "https://github.com/usama-bin-sadiq/nestai-agent-platform" },
  { title: "InvoiceFlow — B2B SaaS",           desc: "Multi-tenant invoicing SaaS. NestJS + Prisma + shadcn/ui. Stripe, JWT, RBAC, PDF generation, revenue analytics.",                                                           tags: [{ label: "NestJS", p: true }, { label: "Prisma" }, { label: "Stripe" }, { label: "shadcn/ui" }, { label: "Zustand" }],                    repo: "https://github.com/usama-bin-sadiq/invoiceflow-saas" },
  { title: "ShortStack — URL Shortener",       desc: "High-throughput URL shortener with real-time analytics. Express.js + TypeORM + MUI. Redis caching, rate limiting, BullMQ aggregation.",                                     tags: [{ label: "Express.js", p: true }, { label: "TypeORM" }, { label: "MUI v5" }, { label: "BullMQ" }, { label: "Redis" }],                   repo: "https://github.com/usama-bin-sadiq/shortstack-api" },
  { title: "DocFlow — Real-time Docs",         desc: "Real-time collaborative document editing. NestJS + Prisma + WebSocket. MUI v5 + Redux Toolkit. Presence, comments, version history.",                                      tags: [{ label: "NestJS", p: true }, { label: "Prisma" }, { label: "WebSocket" }, { label: "MUI v5" }, { label: "Redis" }],                    repo: "https://github.com/usama-bin-sadiq/docflow-collab" },
  { title: "AuthFlow — Identity Platform",     desc: "Secure authentication with OAuth2, SSO, MFA, and user management. Express.js + MikroORM + Ant Design + MobX + TanStack Query.",                                           tags: [{ label: "Express.js", p: true }, { label: "MikroORM" }, { label: "Ant Design" }, { label: "MobX" }, { label: "JWT" }],                  repo: "https://github.com/usama-bin-sadiq/authflow-identity" },
  { title: "FileFlow — File Sharing",          desc: "Secure file sharing with access controls, expiration, and audit logs. Express.js + Prisma + MUI v5 + Redux Toolkit + SWR.",                                                tags: [{ label: "Express.js", p: true }, { label: "Prisma" }, { label: "MUI v5" }, { label: "S3" }, { label: "Redux Toolkit" }],               repo: "https://github.com/usama-bin-sadiq/fileflow-sharing" },
  { title: "ChatFlow — Real-time Chat",        desc: "Real-time chat with rooms, direct messages, and presence. NestJS + TypeORM + Chakra UI + Jotai + SWR. WebSocket + Redis pub/sub.",                                         tags: [{ label: "NestJS", p: true }, { label: "TypeORM" }, { label: "WebSocket" }, { label: "Chakra UI" }, { label: "Redis" }],                 repo: "https://github.com/usama-bin-sadiq/chatflow-realtime" },
  { title: "BlogFlow — CMS",                   desc: "Content management for blogging. NestJS + Sequelize + shadcn/ui + Zustand + TanStack Query. Draft/publish, categories, SEO.",                                              tags: [{ label: "NestJS", p: true }, { label: "Sequelize" }, { label: "shadcn/ui" }, { label: "Zustand" }],                                    repo: "https://github.com/usama-bin-sadiq/blogflow-cms" },
  { title: "PayFlow — Payments",               desc: "Payment processing with Stripe. Express.js + Sequelize + shadcn/ui + Zustand + TanStack Query. Invoice generation and payment tracking.",                                  tags: [{ label: "Express.js", p: true }, { label: "Stripe" }, { label: "shadcn/ui" }, { label: "Zustand" }],                                   repo: "https://github.com/usama-bin-sadiq/payflow-payments" },
  { title: "MonitorFlow — Uptime",             desc: "Website/API uptime monitoring with alerts and status pages. Express.js + TypeORM + Chakra UI + Jotai + SWR + Redis.",                                                      tags: [{ label: "Express.js", p: true }, { label: "TypeORM" }, { label: "Chakra UI" }, { label: "Redis" }],                                    repo: "https://github.com/usama-bin-sadiq/monitorflow-uptime" },
  { title: "FlowHub — Analytics",              desc: "Self-hosted analytics platform. NestJS + MikroORM + Ant Design + MobX + TanStack Query. Event tracking, funnels, retention, export.",                                      tags: [{ label: "NestJS", p: true }, { label: "MikroORM" }, { label: "Ant Design" }, { label: "MobX" }],                                      repo: "https://github.com/usama-bin-sadiq/flowhub-analytics" },
  { title: "DocuFlow AI — Document Q&A",       desc: "AI-powered document Q&A with source citations. Express.js + Pinecone + MUI v5 + Redux Toolkit + SWR. Multi-format upload.",                                               tags: [{ label: "Express.js", p: true }, { label: "Pinecone" }, { label: "OpenAI" }, { label: "MUI v5" }],                                    repo: "https://github.com/usama-bin-sadiq/docuflow-ai-qa" },
  { title: "TaskFlow — Task Manager",          desc: "Task management with categories, priorities, due dates and completion tracking. Express.js + MikroORM + Ant Design + MobX + SWR.",                                         tags: [{ label: "Express.js", p: true }, { label: "MikroORM" }, { label: "Ant Design" }, { label: "MobX" }, { label: "SWR" }],                 repo: "https://github.com/usama-bin-sadiq/taskflow-taskmanager" },
];

const BATCH = 6;

export default function ProjectsSection() {
  const [visible, setVisible] = useState(BATCH);

  return (
    <>
      <section id="projects" className="alt-section" style={{ position: "relative", zIndex: 10 }}>
        <div className="section-wrap">
          <FadeUp>
            <div className="section-head">
              <span className="section-label">04 / Projects</span>
              <h2 className="section-title">Engineering portfolio</h2>
              <span className="section-rule" />
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <p style={{ margin: "-8px 0 36px", maxWidth: "64ch", color: "var(--text-secondary)", fontSize: "var(--text-base)", lineHeight: 1.78 }}>
              15 production-ready projects across NestJS and Express.js — each with a unique
              combination of ORM, UI library, and state management. All deployable with Docker,
              zero{" "}
              <code style={{
                fontFamily: "var(--font-dm-mono), monospace", fontSize: "0.85em",
                color: "var(--gold)", background: "var(--gold-dim)", padding: "1px 6px", borderRadius: 3,
              }}>
                any
              </code>{" "}
              types, full PRD + system design on every repo.
            </p>
          </FadeUp>

          <StaggerContainer
            staggerDelay={0.07}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: 14, marginBottom: 36,
            }}
          >
            <AnimatePresence initial={false}>
              {PROJECTS.slice(0, visible).map((proj) => (
                <StaggerItem key={proj.title}>
                  <AnimatedCard
                    className="card"
                    style={{ padding: "22px 24px", display: "flex", flexDirection: "column", gap: 14, height: "100%" }}
                  >
                    <div style={{ fontSize: "var(--text-base)", fontWeight: 700, color: "var(--text-primary)", letterSpacing: "-0.01em" }}>
                      {proj.title}
                    </div>

                    <p style={{ fontSize: "var(--text-sm)", color: "var(--text-tertiary)", lineHeight: 1.72, flex: 1 }}>
                      {proj.desc}
                    </p>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {proj.tags.map((tag) => (
                        <motion.span key={tag.label} className={`badge${tag.p ? " badge-primary" : ""}`}
                          whileHover={{ scale: 1.06 }} transition={spring.bouncy}>
                          {tag.label}
                        </motion.span>
                      ))}
                    </div>

                    <motion.a
                      href={proj.repo} target="_blank" rel="noopener noreferrer"
                      style={{
                        display: "inline-flex", alignItems: "center", gap: 5,
                        fontFamily: "var(--font-dm-mono), monospace",
                        fontSize: "var(--text-xs)", letterSpacing: "1px", textTransform: "uppercase",
                        color: "var(--gold)", textDecoration: "none",
                      }}
                      whileHover={{ x: 4 }} transition={spring.snappy}
                    >
                      View repository <span aria-hidden="true">→</span>
                    </motion.a>
                  </AnimatedCard>
                </StaggerItem>
              ))}
            </AnimatePresence>
          </StaggerContainer>

          {visible < PROJECTS.length && (
            <FadeUp style={{ textAlign: "center" }}>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={spring.snappy} style={{ display: "inline-block" }}>
                <Button
                  variant="ghost"
                  onPress={() => setVisible((v) => Math.min(v + BATCH, PROJECTS.length))}
                  style={{
                    border: "1px solid var(--border-hover)", color: "var(--text-secondary)",
                    fontFamily: "var(--font-dm-mono), monospace", fontSize: "var(--text-xs)",
                    letterSpacing: "1.5px", textTransform: "uppercase",
                    borderRadius: "var(--radius-sm)", background: "transparent",
                    padding: "12px 36px", height: "auto", cursor: "pointer",
                  }}
                >
                  Load more ({PROJECTS.length - visible} remaining)
                </Button>
              </motion.div>
            </FadeUp>
          )}
        </div>
      </section>

      <div className="section-divider" />
    </>
  );
}
