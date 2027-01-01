"use client";

import { motion } from "framer-motion";
import { FadeUp, StaggerContainer, StaggerItem, AnimatedCard, spring } from "./motion";

const SKILL_GROUPS = [
  { title: "Languages",            icon: "{ }",
    tags: [{ label: "TypeScript", p: true }, { label: "JavaScript", p: true }] },
  { title: "Backend & APIs",       icon: "⚙",
    tags: [{ label: "NestJS", p: true }, { label: "Node.js", p: true }, { label: "Express.js", p: true }, { label: "REST APIs" }, { label: "GraphQL" }, { label: "Microservices" }] },
  { title: "Queues & messaging",   icon: "↔",
    tags: [{ label: "Kafka", p: true }, { label: "RabbitMQ", p: true }, { label: "BullMQ" }, { label: "Amazon SQS" }] },
  { title: "Frontend & state",     icon: "◻",
    tags: [{ label: "React", p: true }, { label: "Next.js" }, { label: "Redux" }, { label: "Redux Toolkit" }, { label: "Context API" }, { label: "TanStack Query" }] },
  { title: "Databases & caching",  icon: "◈",
    tags: [{ label: "PostgreSQL", p: true }, { label: "MongoDB", p: true }, { label: "MySQL" }, { label: "Redis" }, { label: "Sequelize ORM" }] },
  { title: "Payments & blockchain",icon: "◎",
    tags: [{ label: "Stripe", p: true }, { label: "PayPal", p: true }, { label: "Ether.js" }, { label: "Smart Contracts" }] },
  { title: "Cloud & DevOps",       icon: "☁",
    tags: [{ label: "Docker", p: true }, { label: "AWS S3", p: true }, { label: "GitHub Actions" }, { label: "Git" }, { label: "Postman" }, { label: "VS Code" }] },
  { title: "Agentic development",  icon: "⟐",
    desc: "I use coding agents to explore codebases and speed up implementation — then review and validate every change before it ships.",
    tags: [{ label: "Claude Code", p: true }, { label: "OpenAI Codex", p: true }, { label: "GitHub Copilot" }, { label: "Cursor" }] },
];

export default function SkillsSection() {
  return (
    <>
      <section id="skills" style={{ position: "relative", zIndex: 10 }}>
        <div className="section-wrap">
          <FadeUp>
            <div className="section-head">
              <span className="section-label">03 / Technologies</span>
              <h2 className="section-title">Tools I use</h2>
              <span className="section-rule" />
            </div>
          </FadeUp>

          <StaggerContainer
            staggerDelay={0.07}
            delay={0.05}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: 14,
            }}
          >
            {SKILL_GROUPS.map((group) => (
              <StaggerItem key={group.title}>
                <AnimatedCard className="card" style={{ padding: "22px 24px", height: "100%" }}>
                  {/* Header */}
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: group.desc ? 12 : 16 }}>
                    <span aria-hidden="true" style={{
                      width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center",
                      background: "var(--gold-dim)", border: "1px solid var(--gold-dark)",
                      borderRadius: "var(--radius-sm)", color: "var(--gold)",
                      fontSize: "var(--text-sm)", fontFamily: "var(--font-dm-mono), monospace", flexShrink: 0,
                    }}>
                      {group.icon}
                    </span>
                    <span style={{ fontSize: "var(--text-base)", fontWeight: 600, color: "var(--text-primary)", letterSpacing: "-0.01em" }}>
                      {group.title}
                    </span>
                  </div>

                  {group.desc && (
                    <p style={{ fontSize: "var(--text-sm)", color: "var(--text-tertiary)", lineHeight: 1.72, marginBottom: 14 }}>
                      {group.desc}
                    </p>
                  )}

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {group.tags.map((tag, i) => (
                      <motion.span
                        key={tag.label}
                        className={`badge${tag.p ? " badge-primary" : ""}`}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ ...spring.snappy, delay: i * 0.05 }}
                        whileHover={{ scale: 1.06 }}
                      >
                        {tag.label}
                      </motion.span>
                    ))}
                  </div>
                </AnimatedCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <div className="section-divider" />
    </>
  );
}
