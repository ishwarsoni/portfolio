"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import EmberCanvas from "./EmberCanvas";

/**
 * Homepage ported verbatim from the approved Wukong preview HTML
 * (artifact wukong-portfolio-preview, current live version).
 * Copy, section order, stats and links below match that preview.
 * No monkey, no game assets — the hero artwork is the preview's own
 * ink-landscape image (public/hero-ink.webp).
 */

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#chapters" },
  { label: "Skills", href: "#abilities" },
  { label: "Experience", href: "#journey" },
  { label: "Certifications", href: "#relics" },
  { label: "Contact", href: "#contact" },
];

const MARQUEE_ITEMS = [
  "RAG Systems",
  "LLM Applications",
  "Computer Vision",
  "Prompt Engineering",
  "Data Pipelines",
  "Machine Learning",
];

const STATS = [
  { value: 4, suffix: "", label: "Projects Completed" },
  { value: 2, suffix: "", label: "Internships" },
  { value: 2, suffix: "", label: "Certifications" },
  { value: 50, suffix: "+", label: "Datasets Processed" },
];

/**
 * Count-up number: animates 0 -> target once when scrolled into view.
 * rAF + ease-out, transform-free (text only). Under prefers-reduced-motion
 * (or no IntersectionObserver) it renders the final value immediately.
 */
function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const [done, setDone] = useState(false);

  const startedRef = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setValue(target);
      setDone(true);
      return;
    }
    let raf = 0;
    // Slower (1500ms, was 900ms) so the count is actually seen.
    const start = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const startTime = performance.now();
      const duration = 1500;
      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(target * eased));
        if (progress < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          setDone(true);
        }
      };
      raf = requestAnimationFrame(tick);
    };
    // Earlier trigger: threshold 0.15 (was 0.4) so it starts as soon
    // as the stats row peeks into view.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        start();
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    // Fallback: if the observer never fires (slow device, element
    // already in view at mount), start once it is visibly on screen.
    const fallback = window.setTimeout(() => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) start();
    }, 2500);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(fallback);
    };
  }, [target]);

  return (
    <span ref={ref}>
      {value}
      {done || value === target ? suffix : ""}
    </span>
  );
}

const PROJECTS = [
  {
    seal: "一",
    slug: "oncolink",
    title: "OncoLink",
    trial: "Project 01 · RAG Platform",
    hp: "92%",
    oneLine:
      "A retrieval-augmented generation platform for oncology information, with answers grounded in source documents.",
    bullets: [
      "Retrieval over a curated oncology knowledge base, ensuring responses are traceable to source material.",
      "Sentence Transformers embeddings with ChromaDB as the vector store.",
      "NVIDIA Nemotron used for the generation layer.",
    ],
    tags: ["RAG", "Sentence Transformers", "ChromaDB", "NVIDIA Nemotron", "Python"],
    link: {
      label: "View on GitHub →",
      href: "https://github.com/ishwarsoni/oncolink-ai",
      external: true,
    },
  },
  {
    seal: "二",
    slug: "morning-briefing-agent",
    title: "Morning Briefing Agent",
    trial: "Project 02 · Applied AI / Multi-Agent",
    hp: "88%",
    oneLine:
      "My own 7am briefing, used every day — a multi-agent system that picks only the most important AI news and jobs stories.",
    bullets: [
      "Google News RSS (free) → Research, Guardrail (Trust Score), Personalizer and Summarizer agents → Telegram delivery at 7am via GitHub Actions.",
      "Fully automated: the agents fetch, summarize, check and rank; guardrails decide what passes.",
      "38 unit tests, Eval Gemini 2.63/3 vs template 2.16/3, costs ₹0 (RSS free + Gemini free tier).",
    ],
    tags: ["Python", "Multi-Agent", "Gemini", "Telegram", "GitHub Actions"],
    link: {
      label: "View on GitHub →",
      href: "https://github.com/ishwarsoni/morning-briefing-agent",
      external: true,
    },
  },
  {
    seal: "三",
    slug: "motion-processing",
    title: "Motion Processing Pipeline",
    trial: "Project 03 · Computer Vision",
    hp: "88%",
    oneLine: "Processing pipelines for human motion data using parametric body models.",
    bullets: [
      "Worked with SMPL and SMPL-H parametric body models.",
      "Built processing workflows for the AMASS motion-capture dataset.",
      "Developed during the Computer Vision internship at Semantic Labs.",
    ],
    tags: ["Computer Vision", "SMPL / SMPL-H", "AMASS", "Python"],
    link: { label: "View Project →", href: "/work/motion-processing", external: false },
  },
  {
    seal: "四",
    slug: "tunemyemail",
    title: "TuneMyEmail",
    trial: "Project 04 · Product AI",
    hp: "90%",
    oneLine:
      "AI-powered email features — drafting, rewriting, and assistance — integrated into a production application.",
    bullets: [
      "Developed AI email features in React Native / Expo at Cosmos Consultant.",
      "Integrated REST APIs with authentication and session handling.",
      "Applied prompt engineering and structured outputs for reliable AI behaviour.",
    ],
    tags: ["React Native", "Expo", "LLM Integration", "REST APIs"],
    link: { label: "View Project →", href: "/work/tunemyemail", external: false },
  },
];

const SKILL_GROUPS = [
  {
    seal: "智",
    title: "AI & Language Systems",
    description:
      "Retrieval-augmented generation and LLM features for production applications.",
    items: [
      { name: "RAG pipelines", note: "Retrieval + generation" },
      { name: "LLM integration", note: "Applications & APIs" },
      { name: "Prompt engineering", note: "Structured outputs" },
      { name: "NVIDIA NIM", note: "Inference" },
    ],
  },
  {
    seal: "眼",
    title: "Computer Vision",
    description: "Vision systems for human body, pose, and motion analysis.",
    items: [
      { name: "Computer vision", note: "Pipelines" },
      { name: "SMPL / SMPL-H", note: "Body models" },
      { name: "Pose & motion data", note: "AMASS" },
    ],
  },
  {
    seal: "數",
    title: "Data Science & ML",
    description: "Data preparation, modelling, and evaluation.",
    items: [
      { name: "Python", note: "Primary language" },
      { name: "NumPy & Pandas", note: "Data processing" },
      { name: "Scikit-learn", note: "ML models" },
      { name: "Model evaluation", note: "Validation" },
    ],
  },
  {
    seal: "器",
    title: "Development Tools",
    description: "Tools used to build, test, and deliver work.",
    items: [
      { name: "Streamlit", note: "Rapid prototyping" },
      { name: "REST APIs", note: "Integration" },
      { name: "Git & GitHub", note: "Version control" },
      { name: "Jupyter", note: "Experimentation" },
    ],
  },
];

const EXPERIENCE = [
  {
    when: "May 2026 — Present",
    role: "AI Engineer Intern",
    where: "Cosmos Consultant · Jaipur (Hybrid)",
    description:
      "Building AI features for a production email product: drafting and rewriting with LLMs, REST API integrations, authentication and session flows, and the prompt engineering that keeps the AI’s output structured and dependable.",
  },
  {
    when: "Nov 2025 — Jan 2026",
    role: "Computer Vision / Motion Processing Intern",
    where: "Semantic Labs · Remote",
    description:
      "Processed human motion-capture data with SMPL and SMPL-H body models over the AMASS dataset — turning raw movement into clean, usable motion pipelines.",
  },
  {
    when: "2023 — 2027",
    role: "B.Tech, Computer Science",
    where: "Techno India NJR Institute of Technology · Udaipur",
    description:
      "Focus on data structures, algorithms, object-oriented programming, and machine learning fundamentals. CGPA: 7.5.",
  },
];

const CERTIFICATIONS = [
  {
    title: "RAG Agent Development",
    issuer: "NVIDIA",
    description: "Design and development of retrieval-augmented generation agents.",
  },
  {
    title: "Applied Skills — Azure OpenAI",
    issuer: "Microsoft",
    description: "Applied use of Azure OpenAI services in real-world scenarios.",
  },
];

function SectionHead({
  seal,
  title,
  intro,
}: {
  seal: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="wk-reveal mb-10 md:mb-14">
      <span aria-hidden="true" className="wk-cjk block">
        {seal}
      </span>
      <h2 className="mt-2 font-brush text-[clamp(2.1rem,5.5vw,3.2rem)] leading-[1.15] text-bone">
        {title}
      </h2>
      {intro ? (
        <p className="mt-4 max-w-[62ch] text-[17px] leading-[1.7] text-mist">{intro}</p>
      ) : null}
      <div
        aria-hidden="true"
        className="mt-6 h-[2px] w-full bg-gradient-to-r from-gold via-gold/20 to-transparent"
      />
    </div>
  );
}

export default function WukongExperience() {
  const [introDone, setIntroDone] = useState(false);
  const [showIntro, setShowIntro] = useState(false);
  const [activeId, setActiveId] = useState("");
  const progressRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const cloudARef = useRef<HTMLDivElement>(null);
  const cloudBRef = useRef<HTMLDivElement>(null);

  // Intro splash (as in the preview): auto-dismisses after ~2.5s,
  // click dismisses, and it never renders under prefers-reduced-motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // State updates happen inside callbacks only (never synchronously
    // in the effect body) so no cascading render is triggered.
    const raf = window.requestAnimationFrame(() => setShowIntro(true));
    const t = window.setTimeout(() => setIntroDone(true), 2500);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, []);

  // Nav scrollspy: highlight the section currently in view.
  useEffect(() => {
    const ids = ["about", "chapters", "abilities", "journey", "relics", "contact"];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Scroll progress bar + cloud parallax (preview behaviour, rAF-throttled).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY;
        const h = document.documentElement.scrollHeight - window.innerHeight;
        if (progressRef.current) {
          progressRef.current.style.width = `${h > 0 ? (y / h) * 100 : 0}%`;
        }
        // Hero background parallax: all devices (was desktop + fine
        // pointer only, so mobile never saw it). Gentler 0.12x so it
        // stays subtle on small screens. The translate goes on a
        // wrapper so it never fights the bg zoom animation (which
        // animates the inner element's transform).
        if (parallaxRef.current && y < window.innerHeight) {
          parallaxRef.current.style.transform = `translateY(${y * 0.12}px)`;
        }
        if (y < window.innerHeight * 1.2) {
          if (cloudARef.current) {
            cloudARef.current.style.transform = `translateX(${y * 0.02}px)`;
          }
          if (cloudBRef.current) {
            cloudBRef.current.style.transform = `translateX(${-y * 0.035}px)`;
          }
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll reveal (IntersectionObserver + safety fallback so content
  // can never stay invisible if the observer stalls).
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".wk-reveal"));
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      els.forEach((el) => el.classList.add("wk-visible"));
      return;
    }
    // Stagger siblings in the same row (cards in a grid rise one after
    // another, max 240ms). The delay is cleared once the element is
    // visible so hover transitions on cards are never delayed.
    els.forEach((el) => {
      const target = el as HTMLElement;
      const siblings = target.parentElement
        ? Array.from(target.parentElement.querySelectorAll(".wk-reveal"))
        : [target];
      const idx = siblings.indexOf(target);
      target.style.transitionDelay = `${Math.min(Math.max(idx, 0), 3) * 120}ms`;
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.classList.add("wk-visible");
            window.setTimeout(() => {
              target.style.transitionDelay = "0ms";
            }, 800);
            io.unobserve(target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    // Safety fallback: only reveal elements already on screen, so a
    // stalled observer can never hide above-fold content — but
    // below-fold sections keep their reveal for when they scroll in.
    const fallback = window.setTimeout(() => {
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          el.classList.add("wk-visible");
        }
      });
    }, 2500);
    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div className="min-h-screen bg-ink text-bone">
      {showIntro ? (
        <div
          aria-hidden="true"
          className={`wk-intro ${introDone ? "done" : ""}`}
          onClick={() => setIntroDone(true)}
        >
          <div className="wk-ink-name">Ishwar Soni</div>
          <div className="wk-ink-sub">AI Engineer Intern</div>
        </div>
      ) : null}
      <div
        aria-hidden="true"
        ref={progressRef}
        className="wk-progress"
        style={{ width: "0%" }}
      />

      {/* ---------- Top navigation ---------- */}
      <header className="sticky top-0 z-50 border-b border-ink-3 bg-ink/95 backdrop-blur">
        <nav
          aria-label="Portfolio sections"
          className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3 md:px-8"
        >
          <Link href="#top" className="font-serif text-2xl text-bone">
            Ishwar <b>Soni</b>
          </Link>
          <div className="flex flex-1 flex-wrap items-center gap-x-5 gap-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-[15px] font-medium transition-colors hover:text-gold ${
                  activeId === link.href.slice(1)
                    ? "wk-nav-active text-gold"
                    : "text-mist"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      {/* ---------- Hero ---------- */}
      <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden">
        <div aria-hidden="true" ref={parallaxRef} className="wk-hero-parallax">
          <div className="wk-hero-bg" />
        </div>
        <div aria-hidden="true" className="wk-hero-shade" />
        <div aria-hidden="true" className="wk-sun-glow" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(55%_50%_at_30%_20%,rgba(201,162,39,0.12),transparent_70%),radial-gradient(45%_45%_at_85%_75%,rgba(185,28,28,0.08),transparent_70%)]"
        />
        <EmberCanvas className="absolute inset-0 h-full w-full opacity-90" />
        <div
          aria-hidden="true"
          ref={cloudARef}
          className="pointer-events-none absolute left-[6%] top-[18%] w-[300px] max-w-[45vw] opacity-70"
        >
          <svg viewBox="0 0 300 60" fill="none">
            <path
              d="M8 44c26 8 44-2 60-6 22-5 30 8 52 4 18-3 22-16 42-14 16 2 20 12 38 10 22-2 30-12 50-8 14 3 26 2 42-4"
              stroke="rgba(237,230,214,0.5)"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div
          aria-hidden="true"
          ref={cloudBRef}
          className="pointer-events-none absolute right-[4%] top-[38%] w-[300px] max-w-[45vw] opacity-60"
        >
          <svg viewBox="0 0 300 60" fill="none">
            <path
              d="M8 40c30 6 48-4 66-6 20-2 28 8 48 5 20-3 24-14 44-12 18 2 22 10 40 8 20-2 30-10 52-6 12 2 22 1 34-3"
              stroke="rgba(237,230,214,0.4)"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-24 pt-32 md:px-8 md:pb-28">
          <p className="wk-hero-in mb-4 text-[15px] font-medium uppercase tracking-[0.22em] text-gold-light">
            Udaipur, India
          </p>
          <h1 className="wk-hero-in font-brush leading-[1.04] text-bone [font-size:clamp(3.4rem,11.5vw,7.2rem)] [text-shadow:0_4px_34px_rgba(0,0,0,0.85)]" style={{ "--wk-in-delay": "80ms" } as CSSProperties}>
            Ishwar
            <br />
            Soni
          </h1>
          <svg
            aria-hidden="true"
            className="wk-hero-in mt-3 h-[14px] w-[340px] max-w-full" style={{ "--wk-in-delay": "160ms" } as CSSProperties}
            viewBox="0 0 340 14"
            fill="none"
          >
            <path d="M4 9 C 80 3, 180 12, 336 6" stroke="#C9A227" strokeWidth="2" />
          </svg>
          <p className="wk-hero-in mt-4 max-w-[34rem] text-[clamp(1.15rem,2.6vw,1.45rem)] font-semibold leading-snug text-white" style={{ "--wk-in-delay": "240ms" } as CSSProperties}>
            AI Engineer Intern — RAG Systems, LLM Applications &amp; Computer Vision
          </p>
          <p className="wk-hero-in mt-3 max-w-[34rem] text-[18px] leading-[1.7] text-[#cfc6ae]" style={{ "--wk-in-delay": "320ms" } as CSSProperties}>
            B.Tech Computer Science student specialising in retrieval-augmented
            generation, large language model applications, and computer vision.
            Currently interning at Cosmos Consultant, building AI features for a
            production product.
          </p>
          <div className="wk-hero-in mt-8 flex flex-wrap items-center gap-4" style={{ "--wk-in-delay": "400ms" } as CSSProperties}>
            <a href="#chapters" className="btn-primary px-7 py-3.5 text-sm font-bold tracking-wide">
              View Projects
            </a>
            <a href="#contact" className="btn-ghost px-7 py-3.5 text-sm font-semibold tracking-wide">
              Get in Touch
            </a>
            <a
              href="https://github.com/ishwarsoni"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost px-7 py-3.5 text-sm font-semibold tracking-wide"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* Scroll cue: bottom-right only, clear of the CTAs, hidden on phones */}
        <div
          aria-hidden="true"
          className="absolute bottom-6 right-6 z-10 hidden flex-col items-center gap-2 md:flex"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-smoke">
            Scroll
          </span>
          <span className="h-10 w-px bg-gradient-to-b from-gold/70 to-transparent" />
        </div>
      </section>

      {/* ---------- Skills marquee ---------- */}
      <div aria-hidden="true" className="wk-marquee">
        <div className="wk-marquee-track">
          {[0, 1].map((group) => (
            <div key={group} className="flex shrink-0 items-center">
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${group}-${item}`} className="flex items-center">
                  <span className="px-5 font-serif text-xl text-bone md:text-2xl">{item}</span>
                  <span className="text-gold">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <main>
        {/* ---------- About ---------- */}
        <section id="about" aria-label="About Ishwar" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:px-8 md:py-28">
          <SectionHead seal="序" title="About" />
          <p className="wk-reveal max-w-[68ch] font-serif text-[26px] leading-snug text-bone md:text-[30px]">
            I build <em className="italic text-gold">AI systems designed for real-world use</em>{" "}
            — assistants that answer from verified source documents, data pipelines that
            handle messy datasets reliably, and computer vision models that interpret
            human motion accurately.
          </p>
          <p className="wk-reveal mt-6 max-w-[68ch] text-[17px] leading-[1.7] text-mist">
            I am a B.Tech Computer Science student (2023–2027) at Techno India NJR
            Institute of Technology, Udaipur. I currently work as an AI Engineer Intern
            at Cosmos Consultant, and previously completed a Computer Vision internship
            at Semantic Labs. My focus areas are RAG systems, LLM integration, and
            applied machine learning.
          </p>
          <div className="wk-reveal mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-serif text-4xl text-gold md:text-5xl"><CountUp target={stat.value} suffix={stat.suffix} /></p>
                <p className="mt-2 font-mono text-[13px] uppercase tracking-[0.2em] text-mist">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Selected Projects ---------- */}
        <section id="chapters" aria-label="Selected projects" className="scroll-mt-24 border-t border-ink-3 bg-ink-2/40">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <SectionHead
              seal="章"
              title="Selected Projects"
              intro="Four projects across RAG, data engineering, computer vision, and product AI — each addressing a specific, practical problem."
            />
            <div className="space-y-8">
              {PROJECTS.map((project) => (
                <article
                  key={project.slug}
                  className="wk-reveal wk-card border border-ink-3 bg-ink p-6 transition-colors hover:border-gold/50 md:p-9"
                >
                  <div className="flex items-start gap-5">
                    <span aria-hidden="true" className="wk-cjk shrink-0">
                      {project.seal}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-serif text-3xl leading-tight text-bone md:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-mono text-[13px] uppercase tracking-[0.2em] text-gold">
                        {project.trial}
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 max-w-[68ch] text-[17px] leading-[1.7] text-bone">
                    {project.oneLine}
                  </p>
                  <ul className="mt-5 max-w-[68ch] space-y-2.5">
                    {project.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 text-[16px] leading-[1.65] text-mist">
                        <span aria-hidden="true" className="mt-1 shrink-0 text-[11px] text-gold">
                          ◆
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-ink-3 bg-ink/60 px-2.5 py-1 font-mono text-[13px] text-mist"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7">
                    {project.link.external ? (
                      <a
                        href={project.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[14px] font-semibold uppercase tracking-[0.15em] text-gold underline-offset-4 hover:underline"
                      >
                        {project.link.label}
                      </a>
                    ) : (
                      <Link
                        href={project.link.href}
                        className="font-mono text-[14px] font-semibold uppercase tracking-[0.15em] text-gold underline-offset-4 hover:underline"
                      >
                        {project.link.label}
                      </Link>
                    )}
                  </div>
                  <div
                    aria-hidden="true"
                    className="mt-7 h-[3px] bg-gradient-to-r from-gold via-gold/60 to-crimson"
                    style={{ width: project.hp }}
                  />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Technical Skills ---------- */}
        <section id="abilities" aria-label="Technical skills" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:px-8 md:py-28">
          <SectionHead
            seal="術"
            title="Technical Skills"
            intro="Core competencies developed through internships, coursework, and project work."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <article
                key={group.title}
                className="wk-reveal wk-card border border-ink-3 bg-ink-2/60 p-6 transition-colors hover:border-gold/50 md:p-8"
              >
                <span aria-hidden="true" className="wk-cjk">
                  {group.seal}
                </span>
                <h3 className="mt-3 font-serif text-2xl text-bone">{group.title}</h3>
                <p className="mt-2 text-[17px] leading-[1.7] text-mist">{group.description}</p>
                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-baseline justify-between gap-4 border-b border-ink-3 pb-3 text-[16px] leading-[1.6]"
                    >
                      <span className="font-medium text-bone">{item.name}</span>
                      <span className="shrink-0 text-right text-[15px] text-mist">{item.note}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Experience & Education ---------- */}
        <section id="journey" aria-label="Professional experience and education" className="scroll-mt-24 border-t border-ink-3 bg-ink-2/40">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <SectionHead
              seal="旅"
              title="Experience & Education"
              intro="Professional experience and academic background."
            />
            <div className="space-y-10">
              {EXPERIENCE.map((entry) => (
                <article
                  key={entry.role}
                  className="wk-reveal wk-card border border-ink-3 bg-ink p-6 md:p-9"
                >
                  <p className="font-mono text-[14px] tracking-[0.15em] text-gold">{entry.when}</p>
                  <h3 className="mt-2 font-serif text-3xl text-bone">{entry.role}</h3>
                  <p className="mt-2 text-[17px] font-medium text-mist">{entry.where}</p>
                  <p className="mt-4 max-w-[68ch] text-[17px] leading-[1.7] text-bone">
                    {entry.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Certifications ---------- */}
        <section id="relics" aria-label="Certifications" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:px-8 md:py-28">
          <SectionHead seal="寶" title="Certifications" />
          <div className="grid gap-6 md:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.title}
                className="wk-reveal wk-card flex gap-5 border border-ink-3 bg-ink-2/60 p-6 transition-colors hover:border-gold/50 md:p-8"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-4 w-4 shrink-0 rotate-45 border border-gold bg-gradient-to-br from-gold-light to-crimson"
                />
                <div>
                  <h3 className="font-serif text-2xl leading-snug text-bone">{cert.title}</h3>
                  <p className="mt-3 text-[17px] leading-[1.7] text-mist">
                    <span className="font-semibold text-gold">{cert.issuer}</span>
                    {" — "}
                    {cert.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* ---------- Contact / footer ---------- */}
      <footer id="contact" className="scroll-mt-24 border-t border-ink-3 bg-ink-2/40">
        <div className="mx-auto max-w-6xl px-5 py-20 text-center md:px-8 md:py-28">
          <div className="wk-reveal">
            <span aria-hidden="true" className="wk-cjk block">
              終
            </span>
            <h2 className="mt-2 font-brush text-[clamp(2.1rem,5.5vw,3.2rem)] leading-[1.15] text-bone">
              Get in Touch
            </h2>
            <p className="mx-auto mt-5 max-w-[62ch] text-[18px] leading-[1.7] text-mist">
              I am seeking AI engineering opportunities and am available to discuss
              roles, internships, and collaborations. Please feel free to connect
              through the links below.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://github.com/ishwarsoni"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-7 py-3.5 text-sm font-bold tracking-wide"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/ishwar-soni-cs/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-7 py-3.5 text-sm font-semibold tracking-wide"
              >
                LinkedIn
              </a>
              <a
                href="https://ishwarsoni.me"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-7 py-3.5 text-sm font-semibold tracking-wide"
              >
                Portfolio Website
              </a>
            </div>
            <p className="mt-14 font-mono text-[13px] text-mist">
              © Ishwar Soni · Udaipur, Rajasthan, India
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
