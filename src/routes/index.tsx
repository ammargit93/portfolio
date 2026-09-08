import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  ArrowUpRight,
  MapPin,
  Copy,
  Check,
  Cpu,
  Database,
  Cloud,
  Award,
  GraduationCap,
  Layers,
  Sparkles,
  GitPullRequest,
  CheckCircle2,
  Bot,
  Terminal,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "opensource", label: "Open Source" },
  { id: "achievements", label: "Achievements" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const EXPERIENCE = [
  {
    company: "MeMeraki Retail and Tech",
    role: "Software Developer Intern",
    location: "Remote",
    period: "March 2026 — July 2026",
    badge: "Cloud & Backend Infrastructure",
    points: [
      "Built a serverless GCP Cloud Run pipeline to synchronize 500+ Shopify collections with Typesense on a scheduled basis.",
      "Designed an inventory synchronization pipeline for 12,000+ Shopify products using GraphQL APIs, reducing manual updates through scheduled Cloud Run jobs.",
      "Built event-driven order and inventory workflows keeping downstream systems synchronized in near real time.",
      "Reduced inventory validation pipeline execution time from 2+ hours to 8 minutes by leveraging HTTP connection pooling.",
      "Deployed Cloudflare Workers with secure environment configuration and KV storage for production API workloads.",
    ],
    tags: ["GCP Cloud Run", "Typesense", "GraphQL", "Python", "HTTP Pooling", "Cloudflare Workers", "KV Storage"],
  },
  {
    company: "Heeddata Inc.",
    role: "Backend Engineer Intern",
    location: "Remote",
    period: "May 2024 — Aug 2024",
    badge: "AI & RAG Systems",
    points: [
      "Built an intent-based AWS-billing chatbot in Rasa using YAML-defined workflows.",
      "Built a RAG pipeline with LangChain, AWS Bedrock (Claude), and Titan embeddings for semantic document search, served via Flask.",
      "Engineered semantic document chunking and vector retrieval workflows for accurate contextual Q&A.",
    ],
    tags: ["LangChain", "AWS Bedrock", "Claude", "Titan Embeddings", "Flask", "Rasa", "Python", "Vector Search"],
  },
];

const FLAGSHIP_PROJECTS = [
  {
    id: "glasspane",
    name: "Glasspane",
    subtitle: "LLM Observability Platform",
    tagline:
      "Asynchronous LLM observability proxy and real-time analytics engine capturing token counts, latency metrics, and semantic drift.",
    category: "AI Infrastructure & Observability",
    href: "https://github.com/ammargit93/Glasspane",
    stack: ["Python", "FastAPI", "Redis Streams", "ClickHouse", "React", "Docker"],
    metrics: [
      { label: "Latency Overhead Reduction", value: "99.9%", detail: "1,027ms → 1.1ms" },
      { label: "Ingestion Scale", value: "90x", detail: "10 rps → 900+ rps" },
      { label: "Evaluation", value: "LLM-as-Judge", detail: "Groq semantic scoring" },
      { label: "Storage & Analytics", value: "ClickHouse", detail: "Real-time trace timelines" },
    ],
    points: [
      "Built an asynchronous LLM observability proxy in FastAPI that intercepts chat completions, parsing and reconstructing standard and Server-Sent Event (SSE) responses to capture token counts, latencies, and request payloads.",
      "Decoupled ingestion from backend logging using Redis Streams and consumer groups, reducing proxy latency overhead by 99.9% (from 1,027ms to 1.1ms) and scaling ingestion throughput by 90x (from 10 rps to 900+ rps).",
      "Engineered an LLM-as-a-judge quality evaluator using Groq to score response relevance and hallucination, persisting traces, latency metrics, token usage, and quality scores in ClickHouse for high-performance analytics and semantic drift analysis.",
      "Shipped a real-time budgeting alert system that dispatches instant emails on cost thresholds, paired with a React dashboard displaying quality timelines and detailed trace metrics.",
    ],
  },
  {
    id: "reviewbot",
    name: "ReviewBot",
    subtitle: "AI-Powered Code Review System",
    tagline:
      "Autonomous RAG-powered code auditor and multi-agent vulnerability analysis system over large software repositories.",
    category: "AI Agents & RAG Systems",
    href: "https://github.com/ammargit93/ReviewBot",
    stack: ["Python", "FastAPI", "LangChain", "LangGraph", "ChromaDB", "SQLite", "TortoiseORM", "Llama"],
    metrics: [
      { label: "Batch Indexing Pipeline", value: "24 → 1", detail: "Sequential to batched call" },
      { label: "Incremental Cache", value: "100%", detail: "Skips unchanged files on re-index" },
      { label: "Retrieval Accuracy", value: "Top-4", detail: "Syntax-aware AST chunking" },
      { label: "Architecture", value: "LangGraph", detail: "Session-isolated agent memory" },
    ],
    points: [
      "Built RAG-powered code auditor using LangChain, LangGraph, and ChromaDB with syntax-aware chunking, boosting retrieval accuracy via top-4 relevant segment queries.",
      "Designed a concurrent batched indexing pipeline reducing 24 sequential API calls to 1 batched request, minimizing network round-trip overhead for remote embedding APIs.",
      "Designed incremental embedding cache using hashing and SQLite, skipping up to 100% of unchanged files on re-index, cutting redundant compute.",
      "Built a FastAPI backend with session-isolated agent orchestration, codebase retrieval, web search integration, and automated vulnerability report generation.",
    ],
  },
];

const OTHER_PROJECTS = [
  {
    name: "EmberDB",
    tagline: "Persistent Key-Value Database Engine in Go",
    category: "Systems & Storage",
    stack: ["Golang", "WAL", "Concurrency", "CLI Engine"],
    points: [
      "Persistent KV store with Write-Ahead Logging and snapshot-based crash recovery.",
      "Namespace-isolated data with in-memory indexing and durable storage engine.",
      "Concurrent-safe read/write paths via mutexes and background WAL compaction.",
    ],
    href: "https://github.com/ammargit93/EmberDB",
  },
  {
    name: "SecretsVault",
    tagline: "Cloud-Native Secrets Management Service",
    category: "Security & Cloud Infrastructure",
    stack: ["Golang", "Fiber", "PostgreSQL", "AWS KMS", "Docker"],
    points: [
      "Multi-tenant secrets service with AWS KMS envelope encryption (KEKs/DEKs and AES-256-GCM).",
      "Role-Based Access Control (RBAC) with JWT authorization and async audit log channels.",
    ],
    href: "https://github.com/ammargit93/secretsvault",
  },
];

const SKILL_CATEGORIES = [
  {
    title: "AI & LLM Systems",
    icon: Sparkles,
    skills: ["LangChain", "LangGraph", "HuggingFace", "AWS Bedrock (Claude, Titan)", "RAG Pipelines", "LLM-as-a-Judge", "Vector Databases", "Prompt Engineering"],
  },
  {
    title: "Backend & Frameworks",
    icon: Cpu,
    skills: ["FastAPI", "Flask", "REST APIs", "WebSockets", "Rasa", "Asynchronous Systems", "Connection Pooling", "Microservices"],
  },
  {
    title: "Databases & Analytics",
    icon: Database,
    skills: ["PostgreSQL", "ChromaDB", "ClickHouse", "Redis & Redis Streams", "MongoDB", "SQLite3", "Typesense"],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: ["AWS (EC2, S3, DynamoDB, Lambda, IAM)", "GCP (Cloud Run)", "Cloudflare Workers & KV", "Docker", "GitHub Actions", "Git"],
  },
  {
    title: "Languages",
    icon: Terminal,
    skills: ["Python", "Golang", "JavaScript", "Java", "SQL", "HTML/CSS"],
  },
];

const ACHIEVEMENTS = [
  {
    title: "International Pitch Event, Ohio State University",
    date: "Mar 2026",
    description: "Pitched a backend & cloud architecture project as part of a 4-member team to international judges.",
    badge: "International Event",
    icon: Award,
  },
  {
    title: "Oracle Cloud Infrastructure (OCI) 2024",
    date: "2024",
    description: "Generative AI Professional Certification covering enterprise LLMs, vector search, and OCI AI clusters.",
    badge: "Certification",
    icon: CheckCircle2,
  },
  {
    title: "Foundation: Introduction to LangChain",
    date: "LangChain Fundamentals",
    description: "Core architectures for chain orchestration, retrieval-augmented generation, memory, and tool invocation.",
    badge: "Certification",
    icon: Layers,
  },
  {
    title: "HuggingFace Agents Course",
    date: "AI Agents",
    description: "In-depth course on building autonomous AI agents, multi-agent systems, tool integration, and reasoning loops.",
    badge: "Certification",
    icon: Bot,
  },
];

function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/20 selection:text-primary">
      <Nav />
      <Hero />
      <main className="mx-auto max-w-5xl px-6 sm:px-8 space-y-24 sm:space-y-32">
        <About />
        <Experience />
        <Projects />
        <OpenSource />
        <Achievements />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl transition-all">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2 text-mono text-sm font-semibold tracking-tight">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
          </span>
          ammar.ansari <span className="text-muted-foreground font-normal">/ ai & backend</span>
        </a>
        <nav className="hidden gap-6 text-sm text-muted-foreground md:flex">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="transition-colors hover:text-foreground">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="mailto:ammar.ice98@gmail.com"
            className="text-mono inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-all hover:border-primary/60 hover:text-primary"
          >
            Get in touch <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("ammar.ice98@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="top" className="relative overflow-hidden pt-20 pb-20 sm:pt-28 sm:pb-24">
      <div className="absolute inset-0 grid-bg" aria-hidden />
      <div
        className="absolute inset-x-0 top-0 h-[650px] pointer-events-none"
        style={{ background: "var(--gradient-radial)" }}
        aria-hidden
      />
      
      <div className="relative mx-auto max-w-5xl px-6 sm:px-8">
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <div className="text-mono inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-medium text-primary shadow-[0_0_15px_-3px_oklch(0.78_0.16_160_/_0.25)]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            AI & Backend Engineer · 2026
          </div>
          <div className="text-mono inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/60 px-3 py-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3 text-muted-foreground" /> Mumbai, India
          </div>
        </div>

        <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl leading-[1.1]">
          Ammar Ansari.
          <br />
          <span className="text-muted-foreground">Engineering intelligent</span>{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-400 to-teal-300">
            agents & resilient backends.
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-balance text-base sm:text-lg leading-relaxed text-muted-foreground">
          Building production RAG pipelines, autonomous AI agents, LLM observability proxies, and high-throughput backend infrastructure. Experienced with Python, FastAPI, Redis Streams, ClickHouse, LangChain, and Cloud Platforms.
        </p>

        {/* Quick Highlights Bar */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl">
          <div className="rounded-lg border border-border bg-surface/80 p-3">
            <div className="text-xs text-muted-foreground text-mono">Proxy Latency</div>
            <div className="text-xl font-bold text-primary">99.9% ↓</div>
            <div className="text-[11px] text-muted-foreground">1,027ms to 1.1ms</div>
          </div>
          <div className="rounded-lg border border-border bg-surface/80 p-3">
            <div className="text-xs text-muted-foreground text-mono">Ingestion Scale</div>
            <div className="text-xl font-bold text-foreground">90x ↑</div>
            <div className="text-[11px] text-muted-foreground">900+ rps with Redis</div>
          </div>
          <div className="rounded-lg border border-border bg-surface/80 p-3">
            <div className="text-xs text-muted-foreground text-mono">Open Source</div>
            <div className="text-xl font-bold text-primary">34k ★</div>
            <div className="text-[11px] text-muted-foreground">Poetry Contributor</div>
          </div>
          <div className="rounded-lg border border-border bg-surface/80 p-3">
            <div className="text-xs text-muted-foreground text-mono">Academic CGPA</div>
            <div className="text-xl font-bold text-foreground">8.76 / 10</div>
            <div className="text-[11px] text-muted-foreground">VESIT Computer Eng.</div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="text-mono inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-95 hover:shadow-[0_0_20px_-3px_oklch(0.78_0.16_160_/_0.5)]"
          >
            View Projects <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="#experience"
            className="text-mono inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
          >
            Work Experience
          </a>
          <button
            onClick={copyEmail}
            className="text-mono inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-border hover:text-foreground"
          >
            {copiedEmail ? (
              <>
                <Check className="h-4 w-4 text-primary" /> Copied Email
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" /> Copy Email
              </>
            )}
          </button>
        </div>

        <div className="text-mono mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-muted-foreground border-t border-border/60 pt-6">
          <a href="mailto:ammar.ice98@gmail.com" className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Mail className="h-3.5 w-3.5 text-primary" /> ammar.ice98@gmail.com
          </a>
          <a href="tel:+918369788706" className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Phone className="h-3.5 w-3.5 text-primary" /> +91 83697 88706
          </a>
          <a href="https://github.com/ammargit93" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Github className="h-3.5 w-3.5 text-primary" /> github.com/ammargit93
          </a>
          <a href="https://www.linkedin.com/in/mohammed-ammar-ansari-03a4a9287/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Linkedin className="h-3.5 w-3.5 text-primary" /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ index, title, subtitle }: { index: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-10 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-border pb-4">
      <div className="flex items-baseline gap-3">
        <span className="text-mono text-sm text-primary font-semibold">{index}</span>
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl text-foreground">{title}</h2>
      </div>
      {subtitle && <span className="text-mono text-xs text-muted-foreground">{subtitle}</span>}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-20">
      <SectionHeading index="01 /" title="About & Focus" subtitle="Dual focus: AI Engineering & Backend Systems" />
      <div className="grid gap-8 md:grid-cols-5">
        <div className="md:col-span-3 space-y-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
          <p>
            I am an <span className="text-foreground font-medium">AI & Backend Engineer</span> and final-year Computer Engineering student at{" "}
            <span className="text-foreground font-medium">VES Institute of Technology, Mumbai</span> (CGPA: 8.76).
          </p>
          <p>
            My engineering work bridges the gap between <span className="text-primary font-medium">autonomous AI systems</span> (RAG, agent orchestration with LangGraph, LLM observability, vector search) and <span className="text-primary font-medium">scalable backend infrastructure</span> (asynchronous proxies, Redis streaming queues, ClickHouse analytics, and GCP Cloud Run pipelines).
          </p>
          <p>
            Whether synchronizing 12,000+ products under tight rate limits at MeMeraki, engineering low-overhead proxies that drop latency by 99.9% in Glasspane, or contributing upstream fixes to <span className="text-foreground font-medium">Python Poetry</span> (34k★), I prioritize building durable, high-throughput software.
          </p>
        </div>

        <aside className="text-mono md:col-span-2 rounded-xl border border-border bg-surface p-6 text-sm flex flex-col justify-between" style={{ boxShadow: "var(--shadow-card)" }}>
          <div>
            <div className="flex items-center gap-2 mb-3 text-xs uppercase tracking-widest text-primary font-semibold">
              <GraduationCap className="h-4 w-4" /> Education
            </div>
            <div className="font-semibold text-foreground text-base">VES Institute of Technology</div>
            <div className="text-muted-foreground text-xs mt-0.5">Mumbai, India</div>
            <div className="mt-2 text-sm text-foreground">B.E. Computer Engineering</div>
            <div className="mt-3 flex items-center justify-between text-xs rounded-md bg-surface-2 px-3 py-2 border border-border/80">
              <span className="text-muted-foreground">Sep 2022 — May 2026</span>
              <span className="font-semibold text-primary">CGPA: 8.76</span>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-border">
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2.5 font-medium">
              Core Technical Focus
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["RAG Pipelines", "AI Agents", "LLM Observability", "FastAPI / Python", "Redis Streams", "ClickHouse", "GCP Cloud Run"].map((tag) => (
                <span key={tag} className="text-[11px] rounded bg-surface-2 px-2 py-1 text-muted-foreground border border-border/70">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="scroll-mt-20">
      <SectionHeading index="02 /" title="Work Experience" subtitle="Production Cloud & AI Systems" />
      <div className="space-y-6">
        {EXPERIENCE.map((job) => (
          <article
            key={job.company}
            className="group relative rounded-xl border border-border bg-surface p-6 sm:p-8 transition-all hover:border-primary/50"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl font-bold text-foreground">
                    {job.role}
                  </h3>
                  <span className="text-primary font-semibold">@ {job.company}</span>
                </div>
                <div className="text-mono mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{job.location}</span>
                  <span>•</span>
                  <span>{job.period}</span>
                </div>
              </div>
              <span className="text-mono rounded-full border border-primary/30 bg-primary/10 px-3 py-0.5 text-xs text-primary font-medium">
                {job.badge}
              </span>
            </div>

            <ul className="mt-6 space-y-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
              {job.points.map((p, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border/60 pt-4">
              {job.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-mono rounded border border-border bg-surface-2 px-2.5 py-0.5 text-xs text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="scroll-mt-20">
      <SectionHeading index="03 /" title="Flagship Projects" subtitle="AI Observability, Agents & Scalable Engines" />
      
      <div className="space-y-8">
        {FLAGSHIP_PROJECTS.map((project, idx) => (
          <div
            key={project.id}
            className="group relative rounded-2xl border border-border bg-surface p-6 sm:p-8 transition-all hover:border-primary/60"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="text-mono text-xs text-primary font-semibold">
                    PROJECT / 0{idx + 1}
                  </span>
                  <span className="text-mono rounded bg-surface-2 px-2 py-0.5 text-[11px] text-muted-foreground border border-border">
                    {project.category}
                  </span>
                </div>
                <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">
                  {project.name}
                  <span className="text-muted-foreground font-normal text-lg sm:text-xl ml-2">
                    — {project.subtitle}
                  </span>
                </h3>
                <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
                  {project.tagline}
                </p>
              </div>

              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="text-mono inline-flex items-center gap-2 self-start rounded-md border border-border bg-surface-2 px-3.5 py-2 text-xs font-semibold text-foreground transition-all hover:border-primary hover:text-primary shrink-0"
              >
                <Github className="h-4 w-4" /> Source Code <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Project Key Metrics Grid */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {project.metrics.map((m, mIdx) => (
                <div key={mIdx} className="rounded-lg border border-border/80 bg-surface-2/60 p-3">
                  <div className="text-[11px] text-muted-foreground text-mono truncate">{m.label}</div>
                  <div className="text-lg font-bold text-primary mt-0.5">{m.value}</div>
                  <div className="text-[11px] text-muted-foreground truncate">{m.detail}</div>
                </div>
              ))}
            </div>

            {/* Bullets */}
            <ul className="mt-6 space-y-2.5 text-sm sm:text-base leading-relaxed text-muted-foreground">
              {project.points.map((pt, pIdx) => (
                <li key={pIdx} className="flex items-start gap-3">
                  <span className="text-mono text-primary font-bold">›</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            {/* Stack Badges */}
            <div className="mt-6 flex flex-wrap gap-2 border-t border-border/60 pt-5">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="text-mono rounded border border-border bg-surface-2 px-2.5 py-1 text-xs text-foreground/90 font-medium"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Secondary Systems Projects */}
      <div className="mt-12">
        <h3 className="text-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
          Additional Systems & Storage Projects
        </h3>
        <div className="grid gap-5 md:grid-cols-2">
          {OTHER_PROJECTS.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="group rounded-xl border border-border bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-primary/50 flex flex-col justify-between"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-mono text-[11px] text-primary">{p.category}</span>
                    <h4 className="text-lg font-bold text-foreground mt-1">{p.name}</h4>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{p.tagline}</p>
                <ul className="mt-4 space-y-2 text-xs text-muted-foreground">
                  {p.points.map((pt, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-primary/70">›</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border/60 pt-4">
                {p.stack.map((s) => (
                  <span key={s} className="text-mono rounded bg-surface-2 px-2 py-0.5 text-[10px] text-muted-foreground border border-border">
                    {s}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function OpenSource() {
  return (
    <section id="opensource" className="scroll-mt-20">
      <SectionHeading index="04 /" title="Open Source Contributions" subtitle="Upstream Python Ecosystem" />
      <a
        href="https://github.com/python-poetry/poetry/pull/10679"
        target="_blank"
        rel="noreferrer"
        className="group block rounded-2xl border border-border bg-surface p-6 sm:p-8 transition-all hover:border-primary/50"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-2 text-primary border border-primary/20">
              <GitPullRequest className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                python-poetry / <span className="text-primary">poetry</span>
              </h3>
              <span className="text-mono text-xs text-muted-foreground">Pull Request #10679 · Merged into master</span>
            </div>
          </div>
          <span className="text-mono rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs text-primary font-semibold">
            34,000+ ★ Project
          </span>
        </div>

        <p className="mt-5 text-sm sm:text-base leading-relaxed text-muted-foreground">
          Fixed <span className="text-foreground font-medium">Issue #10217</span> in Poetry's{" "}
          <code className="text-mono text-xs rounded bg-surface-2 px-1.5 py-0.5 text-primary border border-border">init</code> and{" "}
          <code className="text-mono text-xs rounded bg-surface-2 px-1.5 py-0.5 text-primary border border-border">new</code> commands, resolving installation failures for newly scaffolded projects. Updated existing tests that encoded the previous behavior, added comprehensive test coverage for the fix, and collaborated with Poetry core maintainers through review until merged.
        </p>

        <div className="mt-6 flex items-center gap-2 text-mono text-xs text-primary font-medium">
          View Pull Request on GitHub <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </a>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-20">
      <SectionHeading index="05 /" title="Achievements & Certifications" subtitle="Competitions & Verified Credentials" />
      <div className="grid gap-4 sm:grid-cols-2">
        {ACHIEVEMENTS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="rounded-xl border border-border bg-surface p-5 transition-all hover:border-primary/40 flex flex-col justify-between"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="rounded-lg bg-primary/10 p-2 text-primary border border-primary/20">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-mono text-[11px] rounded bg-surface-2 px-2 py-0.5 text-muted-foreground border border-border">
                    {item.badge}
                  </span>
                </div>
                <h4 className="mt-3 font-semibold text-foreground text-base leading-snug">{item.title}</h4>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/60 text-mono text-[11px] text-primary">
                {item.date}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="scroll-mt-20">
      <SectionHeading index="06 /" title="Technical Skills & Stack" subtitle="Comprehensive Toolkit" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <div
              key={cat.title}
              className="rounded-xl border border-border bg-surface p-5 transition-all hover:border-primary/40"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="flex items-center gap-2 mb-3.5">
                <Icon className="h-4 w-4 text-primary" />
                <h3 className="text-mono text-xs uppercase tracking-wider font-semibold text-foreground">
                  {cat.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-mono rounded border border-border bg-surface-2 px-2 py-1 text-xs text-foreground/90 transition-colors hover:border-primary/60 hover:text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("ammar.ice98@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="scroll-mt-20 pt-8">
      <SectionHeading index="07 /" title="Contact & Collaboration" />
      <div
        className="rounded-2xl border border-border bg-surface p-8 sm:p-14 text-center relative overflow-hidden"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{ background: "radial-gradient(circle at 50% 50%, oklch(0.78 0.16 160 / 0.15), transparent 70%)" }}
        />
        
        <div className="relative z-10">
          <div className="text-mono text-xs uppercase tracking-widest text-primary font-semibold">
            Let's Connect
          </div>
          <h3 className="mt-3 text-balance text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Building AI agents or high-scale backends?
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-muted-foreground leading-relaxed">
            I am actively open to AI Engineering and Backend Infrastructure opportunities. Feel free to reach out directly via email or phone.
          </p>

          <div className="mt-8 flex flex-wrap justify-center items-center gap-3">
            <a
              href="mailto:ammar.ice98@gmail.com"
              className="text-mono inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:opacity-95 shadow-[0_0_25px_-5px_oklch(0.78_0.16_160_/_0.5)]"
            >
              <Mail className="h-4 w-4" /> ammar.ice98@gmail.com
            </a>
            <button
              onClick={copyEmail}
              className="text-mono inline-flex items-center gap-2 rounded-md border border-border bg-surface-2 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/60"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-primary" /> Copied Address
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" /> Copy Email
                </>
              )}
            </button>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <SocialLink href="https://github.com/ammargit93" icon={<Github className="h-4 w-4" />} label="GitHub" />
            <SocialLink href="https://www.linkedin.com/in/mohammed-ammar-ansari-03a4a9287/" icon={<Linkedin className="h-4 w-4" />} label="LinkedIn" />
            <SocialLink href="tel:+918369788706" icon={<Phone className="h-4 w-4" />} label="+91 83697 88706" />
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-mono inline-flex items-center gap-2 rounded-md border border-border bg-surface-2 px-4 py-2 text-xs text-foreground transition-all hover:border-primary/60 hover:text-primary"
    >
      {icon}
      {label}
    </a>
  );
}

function Footer() {
  return (
    <footer className="mt-32 border-t border-border/60 py-10 bg-background/50">
      <div className="text-mono mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-muted-foreground sm:px-8">
        <div>
          <span className="font-semibold text-foreground">Ammar Ansari</span> · AI & Backend Engineer
        </div>
        <div>
          Built with React · Vite · TanStack Router · Tailwind CSS
        </div>
      </div>
    </footer>
  );
}
