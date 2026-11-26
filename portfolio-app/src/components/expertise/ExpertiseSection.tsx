"use client";

import { Cloud, Layers, ShieldCheck, Check } from "lucide-react";
import { SectionHead } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Motion";

interface Pillar {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  headline: string;
  description: string;
  points: string[];
  tools: string[];
}

const PILLARS: Pillar[] = [
  {
    id: "engineering",
    icon: Layers,
    label: "Product engineering",
    headline: "Systems built end to end",
    description:
      "Architecture, backend, interface and brand — the whole product in one pair of hands, from schema to shipped screen.",
    points: [
      "Go, Java/Spring Boot and TypeScript services",
      "Next.js web apps and React Native mobile",
      "PostgreSQL schema design, migrations and query tuning",
      "Multi-tenant SaaS, billing and payment integrations",
    ],
    tools: ["Go", "Next.js", "TypeScript", "PostgreSQL", "Prisma"],
  },
  {
    id: "cloud",
    icon: Cloud,
    label: "Cloud & platform",
    headline: "Deployed, automated, observable",
    description:
      "I run the infrastructure my products live on — containers, pipelines, storage and Linux hosts that stay up without a babysitter.",
    points: [
      "Docker and Compose for reproducible environments",
      "CI/CD with GitHub Actions and automated builds",
      "Cloudflare — DNS, Workers, R2 object storage",
      "Linux server administration, reverse proxies and backups",
    ],
    tools: ["Docker", "Cloudflare", "GitHub Actions", "Linux", "Vercel"],
  },
  {
    id: "security",
    icon: ShieldCheck,
    label: "Security & ethical hacking",
    headline: "Test it like an attacker, build it like a defender",
    description:
      "Offensive practice applied defensively: I probe my own products for the flaws real attackers look for, then fix the root cause.",
    points: [
      "Web application testing against the OWASP Top 10",
      "Reconnaissance and enumeration with Nmap and Burp Suite",
      "API security, authentication and RBAC design",
      "Linux hardening, secrets handling and least-privilege access",
    ],
    tools: ["Kali Linux", "Burp Suite", "Nmap", "OWASP", "RBAC"],
  },
];

const PRACTICE = [
  "Threat-model before launch, not after",
  "Least-privilege access by default",
  "Secrets in the environment, never in the repo",
  "Backups and monitoring on every deployment",
];

export function ExpertiseSection() {
  return (
    <section id="expertise" className="relative scroll-mt-24 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          eyebrow="02 — Expertise"
          title={
            <>
              Engineering, <span className="serif-accent">cloud</span> and security.
            </>
          }
          note="Three disciplines, one engineer. I build the product, run the infrastructure it lives on, and test it the way an attacker would."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.id} delay={i * 90}>
                <article className="spot-card group flex h-full flex-col rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-[var(--line-strong)] hover:shadow-glass md:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--glass-strong)] text-[var(--glow-accent)]">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ink-faint)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ink-faint)]">
                    {pillar.label}
                  </p>
                  <h3 className="mt-2 font-display text-[17px] font-semibold leading-snug tracking-tight text-[var(--ink)] md:text-lg">
                    {pillar.headline}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--ink-softer)]">
                    {pillar.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {pillar.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-[13px] leading-relaxed text-[var(--ink-muted)]">
                        <Check className="mt-[3px] h-3.5 w-3.5 shrink-0 text-[var(--glow-accent)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {pillar.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-[var(--line)] bg-[var(--glass-strong)] px-2 py-0.5 font-mono text-[10px] tracking-[0.04em] text-[var(--ink-muted)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120} className="mt-4 md:mt-5">
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5 backdrop-blur-xl md:px-6">
            <p className="eyebrow mb-4 flex items-center gap-3">
              <span className="h-px w-6 bg-[var(--line-strong)]" />
              Working practice
            </p>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
              {PRACTICE.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[13px] leading-relaxed text-[var(--ink-softer)]"
                >
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[var(--glow-accent)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
