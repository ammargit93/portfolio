import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, Github, Linkedin, ArrowUpRight, MapPin } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ammar Ansari — Backend Engineer" },
      {
        name: "description",
        content:
          "Backend engineer specializing in scalable APIs, distributed systems, and cloud-native infrastructure with Python, Go, PostgreSQL and GCP.",
      },
    ],
  }),
  component: Portfolio,
});

const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const EXPERIENCE = [
  {
    company: "Memeraki",
    role: "Software Developer Intern",
    location: "Remote · Gurugram, India",
    period: "Mar 2026 — Present",
    points: [
      "Built a serverless GCP Cloud Run pipeline syncing 500+ Shopify collections with Typesense on a schedule.",
      "Managed inventory workflows for 12,000+ products via Python and Shopify GraphQL, updating collection membership by stock.",
      "Developed event-driven workflows for order tagging and inventory updates with real-time data consistency.",
      "Added monitoring, Google Chat alerts, and endpoint validation to improve observability and reliability.",
    ],
  },
  {
    company: "Heeddata Inc.",
    role: "Backend Engineer Intern",
    location: "Remote · Hyderabad, India",
    period: "May 2024 — Aug 2024",
    points: [
      "Built an intent-based chatbot in Rasa with YAML workflows for handling AWS billing queries.",
      "Integrated LangChain to build a RAG pipeline for document-based QA.",
      "Used AWS Bedrock (Claude) and Titan embeddings for semantic search over chunked documents.",
      "Shipped a Flask API demonstrating document ingestion, embedding, and contextual query responses.",
    ],
  },
];

const PROJECTS = [
  {
    name: "EmberDB",
    tagline: "Persistent Key-Value Database Engine",
    stack: ["Go", "WAL", "Concurrency", "CLI"],
    points: [
      "Persistent KV store with Write-Ahead Logging and snapshot-based crash recovery.",
      "Namespace-isolated data with in-memory indexing and durable storage.",
      "Concurrent-safe read/write paths via mutexes and background WAL processing.",
      "Go SDK enabling programmatic access for external services.",
    ],
    href: "https://github.com/ammargit93/EmberDB",
  },
  {
    name: "ReviewBot",
    tagline: "AI-Powered Code Review System",
    stack: ["Python", "FastAPI", "LangChain", "ChromaDB", "Llama"],
    points: [
      "LLM-powered code review and repository analysis over large codebases.",
      "Concurrent indexing pipeline with Chroma — up to 2× faster processing.",
      "RAG architecture enabling semantic search and conversational repo Q&A.",
      "Session-based chats with per-session memory to preserve context.",
    ],
    href: "https://github.com/ammargit93/ReviewBot",
  },
  {
    name: "SecretsVault",
    tagline: "Secure Secrets Management Service",
    stack: ["Go", "Fiber", "PostgreSQL", "AWS KMS", "Docker", "JWT"],
    points: [
      "Multi-tenant secrets service in Go + Fiber + PostgreSQL.",
      "AWS KMS envelope encryption with KEKs, DEKs, and AES-256-GCM at rest.",
      "JWT auth and RBAC (RD, WR, RDWR) for fine-grained service authorization.",
      "In-memory caching and async audit logging with Go channels; Dockerized Postgres.",
    ],
    href: "https://github.com/ammargit93/secretsvault",
  },
];

const SKILLS: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["Python", "Go", "Java", "JavaScript"] },
  {
    label: "Backend",
    items: ["FastAPI", "Flask", "Django", "Gin", "Fiber", "REST", "WebSockets"],
  },
  { label: "Cloud & DevOps", items: ["GCP Cloud Run", "AWS (EC2, S3, Lambda, IAM)", "Docker", "Git"] },
  { label: "Databases", items: ["PostgreSQL", "MongoDB", "SQLite", "SQL"] },
  { label: "AI / LLM", items: ["LangChain", "HuggingFace", "RAG", "Bedrock"] },
  { label: "Concepts", items: ["Concurrency", "OOP", "DBMS", "Distributed Systems"] },
];

function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Nav />
      <Hero />
      <main className="mx-auto max-w-5xl px-6 sm:px-8">
        <About />
        <Experience />
        <Projects />
        <OpenSource />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2 text-mono text-sm font-semibold">
          <span className="inline-block h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
          ammar.dev
        </a>
        <nav className="hidden gap-7 text-sm text-muted-foreground md:flex">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="transition-colors hover:text-foreground">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="mailto:ammar.ice98@gmail.com"
          className="text-mono inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
        >
          get in touch <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg" aria-hidden />
      <div
        className="absolute inset-x-0 top-0 h-[600px]"
        style={{ background: "var(--gradient-radial)" }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-24 sm:px-8 sm:pt-32">
        <div className="text-mono mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-xs text-muted-foreground">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
          Available for backend roles · 2026
        </div>
        <h1 className="text-balance text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
          Ammar Ansari.
          <br />
          <span className="text-muted-foreground">Backend engineer building</span>{" "}
          <span className="text-primary">resilient systems.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground">
          I design and ship scalable APIs, distributed systems, and cloud-native infrastructure —
          with a particular love for Go, Python, PostgreSQL, and the quiet reliability of well-built
          backends.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="text-mono inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            style={{ boxShadow: "var(--shadow-glow)" }}
          >
            View projects <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="text-mono inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/60"
          >
            Contact
          </a>
        </div>
        <div className="text-mono mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> Mumbai, India
          </span>
          <a href="mailto:ammar.ice98@gmail.com" className="inline-flex items-center gap-1.5 hover:text-foreground">
            <Mail className="h-3.5 w-3.5" /> ammar.ice98@gmail.com
          </a>
          <a href="tel:+918369788706" className="inline-flex items-center gap-1.5 hover:text-foreground">
            <Phone className="h-3.5 w-3.5" /> +91 83697 88706
          </a>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-10 flex items-baseline gap-4 border-b border-border pb-4">
      <span className="text-mono text-sm text-primary">{index}</span>
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <SectionHeading index="01 /" title="About" />
      <div className="grid gap-10 md:grid-cols-5">
        <div className="md:col-span-3 space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            I'm a final-year Computer Engineering student at{" "}
            <span className="text-foreground">VES Institute of Technology, Mumbai</span>, focused on
            backend engineering and distributed systems.
          </p>
          <p>
            I've shipped production pipelines that sync thousands of products across third-party
            APIs, built RAG systems on top of AWS Bedrock, and authored open-source contributions
            to <span className="text-foreground">Python Poetry</span> (34k★).
          </p>
          <p>
            Lately I've been writing more Go — building databases, secret managers, and the kind of
            infrastructure I'd want to maintain at 3am.
          </p>
        </div>
        <aside className="text-mono md:col-span-2 rounded-lg border border-border bg-surface p-6 text-sm">
          <div className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">
            Education
          </div>
          <div className="font-semibold text-foreground">VES Institute of Technology</div>
          <div className="text-muted-foreground">B.E. Computer Engineering</div>
          <div className="mt-3 flex justify-between text-xs text-muted-foreground">
            <span>2022 — 2026</span>
            <span className="text-primary">CGPA 8.75</span>
          </div>
          <div className="mt-6 mb-3 text-xs uppercase tracking-widest text-muted-foreground">
            Certifications
          </div>
          <ul className="space-y-1.5 text-xs text-muted-foreground">
            <li>· OCI 2024 — Generative AI Professional</li>
            <li>· CNCF — Introduction to Kubernetes</li>
            <li>· LangChain — Python Foundations</li>
          </ul>
        </aside>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <SectionHeading index="02 /" title="Experience" />
      <div className="space-y-6">
        {EXPERIENCE.map((job) => (
          <article
            key={job.company}
            className="group rounded-lg border border-border bg-surface p-6 transition-colors hover:border-primary/40 sm:p-8"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-semibold">
                {job.role}{" "}
                <span className="text-primary">@ {job.company}</span>
              </h3>
              <span className="text-mono text-xs text-muted-foreground">{job.period}</span>
            </div>
            <div className="text-mono mt-1 text-xs text-muted-foreground">{job.location}</div>
            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
              {job.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-primary/70" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28">
      <SectionHeading index="03 /" title="Selected Projects" />
      <div className="grid gap-5 md:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <a
            key={p.name}
            href={p.href}
            target="_blank"
            rel="noreferrer"
            className={`group relative flex flex-col rounded-lg border border-border bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-primary/50 sm:p-7 ${i === 0 ? "md:col-span-2" : ""
              }`}
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-mono text-xs text-primary">project / {String(i + 1).padStart(2, "0")}</div>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
            </div>
            <ul className="mt-5 space-y-2 text-sm leading-relaxed text-muted-foreground">
              {p.points.map((pt) => (
                <li key={pt} className="flex gap-2.5">
                  <span className="text-mono text-primary/60">›</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <span
                  key={s}
                  className="text-mono rounded border border-border bg-surface-2 px-2 py-0.5 text-[11px] text-muted-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function OpenSource() {
  return (
    <section className="py-20 sm:py-28">
      <SectionHeading index="04 /" title="Open Source" />
      <a
        href="https://github.com/python-poetry/poetry/pull/10679"
        target="_blank"
        rel="noreferrer"
        className="group block rounded-lg border border-border bg-surface p-6 transition-colors hover:border-primary/50 sm:p-8"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="text-xl font-semibold">
            python-poetry / <span className="text-primary">poetry</span>
          </h3>
          <span className="text-mono text-xs text-muted-foreground">34k ★ · PR #10679 merged</span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Fixed Issue #10217 by modifying the <span className="text-mono text-foreground">init</span>{" "}
          and <span className="text-mono text-foreground">new</span> commands to prevent
          installation failures for new projects. Added tests, maintained backward compatibility,
          collaborated with maintainers through review until merge.
        </p>
      </a>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28">
      <SectionHeading index="05 /" title="Skills & Stack" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((group) => (
          <div
            key={group.label}
            className="rounded-lg border border-border bg-surface p-5"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <div className="text-mono mb-3 text-xs uppercase tracking-widest text-primary">
              {group.label}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((s) => (
                <span
                  key={s}
                  className="text-mono rounded border border-border bg-surface-2 px-2 py-1 text-xs text-foreground/90"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-32">
      <SectionHeading index="06 /" title="Contact" />
      <div className="rounded-xl border border-border bg-surface p-8 text-center sm:p-14" style={{ boxShadow: "var(--shadow-card)" }}>
        <div className="text-mono text-xs uppercase tracking-widest text-primary">Let's build</div>
        <h3 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Have a backend problem worth solving?
        </h3>
        <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
          I'm open to backend engineering and infrastructure roles. The fastest way to reach me is
          email.
        </p>
        <a
          href="mailto:ammar.ice98@gmail.com"
          className="text-mono mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          style={{ boxShadow: "var(--shadow-glow)" }}
        >
          <Mail className="h-4 w-4" /> ammar.ice98@gmail.com
        </a>
        <div className="mt-8 flex justify-center gap-3">
          <SocialLink href="https://github.com/ammargit93" icon={<Github className="h-4 w-4" />} label="GitHub" />
          <SocialLink href="https://www.linkedin.com/in/mohammed-ammar-ansari-03a4a9287/" icon={<Linkedin className="h-4 w-4" />} label="LinkedIn" />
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
      className="text-mono inline-flex items-center gap-2 rounded-md border border-border bg-surface-2 px-4 py-2 text-xs text-foreground transition-colors hover:border-primary/60 hover:text-primary"
    >
      {icon}
      {label}
    </a>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 py-10">
      <div className="text-mono mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 text-xs text-muted-foreground sm:px-8">
        <span>© {new Date().getFullYear()} Ammar Ansari</span>
        <span>Built with care · Go · Python · TypeScript · TanStack Router</span>
      </div>
    </footer>
  );
}
