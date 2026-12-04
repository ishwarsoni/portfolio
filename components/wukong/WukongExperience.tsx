"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteData } from "@/data/site";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { education } from "@/data/education";
import { certifications } from "@/data/certifications";
import { capabilities } from "@/data/capabilities";
import { aboutData } from "@/data/about";
import EmberCanvas from "./EmberCanvas";
import InkMountains from "./InkMountains";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="wk-reveal mb-10 md:mb-14">
      <p className="mb-3 font-mono text-[13px] font-medium uppercase tracking-[0.3em] text-gold">
        {eyebrow}
      </p>
      <h2 className="font-serif text-4xl leading-tight text-bone md:text-5xl">{title}</h2>
      <div aria-hidden="true" className="mt-6 h-px w-24 bg-gold/70" />
    </div>
  );
}

export default function WukongExperience() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".wk-reveal"));
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      els.forEach((el) => el.classList.add("wk-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("wk-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    // Safety net: never leave content invisible if the observer stalls.
    const fallback = window.setTimeout(
      () => els.forEach((el) => el.classList.add("wk-visible")),
      2500,
    );
    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  const datacleanr = projects.find((p) => p.slug === "datacleanr");
  const datasetsValidated =
    datacleanr?.metrics.find((m) => m.label === "Datasets Validated")?.value ?? "50";

  return (
    <div className="min-h-screen bg-ink text-bone">
      {/* ---------- Top navigation ---------- */}
      <header className="sticky top-0 z-50 border-b border-ink-3 bg-ink/95 backdrop-blur">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3 md:px-8"
        >
          <Link href="#top" className="font-display text-2xl tracking-wide text-bone">
            IS <span className="text-gold">·</span> SONI
          </Link>
          <div className="flex flex-1 flex-wrap items-center gap-x-5 gap-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[15px] font-medium text-mist transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href={siteData.resumeUrl}
            className="btn-ghost px-4 py-2 text-xs tracking-[0.15em] uppercase"
          >
            Résumé
          </a>
        </nav>
      </header>

      {/* ---------- Hero ---------- */}
      <section id="top" className="relative overflow-hidden">
        {/* ink-wash backdrop: glow, embers, mountains — all decorative */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(55%_50%_at_30%_20%,rgba(201,162,39,0.14),transparent_70%),radial-gradient(45%_45%_at_85%_75%,rgba(185,28,28,0.10),transparent_70%)]"
        />
        <EmberCanvas className="absolute inset-0 h-full w-full opacity-70" />
        <InkMountains className="absolute bottom-0 left-0 h-[280px] w-full md:h-[340px]" />

        <div className="relative z-10 mx-auto grid max-w-6xl gap-12 px-5 pb-32 pt-16 md:px-8 md:pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="wk-hero-in mb-5 font-mono text-[13px] font-medium uppercase tracking-[0.35em] text-gold">
              {siteData.location}
            </p>
            <h1 className="wk-hero-in font-display leading-[0.9] text-bone [animation-delay:80ms] [font-size:clamp(3.5rem,9vw,7rem)]">
              ISHWAR
              <br />
              SONI
            </h1>
            <p className="wk-hero-in mt-4 font-serif text-3xl text-gold [animation-delay:160ms] md:text-4xl">
              {siteData.title}
            </p>
            <p className="wk-hero-in mt-6 max-w-xl text-[18px] leading-[1.7] text-bone [animation-delay:240ms]">
              {siteData.heroStatement}
            </p>
            <p className="wk-hero-in mt-4 max-w-xl text-[17px] leading-[1.7] text-mist [animation-delay:320ms]">
              {siteData.heroSubtext}
            </p>
            <div className="wk-hero-in mt-9 flex flex-wrap items-center gap-4 [animation-delay:400ms]">
              <a href="#work" className="btn-primary px-7 py-3.5 text-sm font-bold tracking-wide">
                View Projects
              </a>
              <a
                href={siteData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-7 py-3.5 text-sm font-semibold tracking-wide"
              >
                GitHub
              </a>
              <a
                href={siteData.resumeUrl}
                className="btn-ghost px-7 py-3.5 text-sm font-semibold tracking-wide"
              >
                Download Résumé
              </a>
            </div>
          </div>

          <div className="wk-hero-in relative mx-auto w-full max-w-[420px] [animation-delay:200ms]">
            <div className="border border-gold/40 bg-ink-2 p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src="/ishwar-pro.jpg"
                  alt="Portrait of Ishwar Soni"
                  fill
                  sizes="(max-width: 1024px) 420px, 420px"
                  className="object-cover"
                  priority
                />
              </div>
              <p className="mt-3 text-center font-mono text-[13px] tracking-[0.2em] text-mist">
                ISHWAR SONI — AI ENGINEER
              </p>
            </div>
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

      {/* ---------- Stats ---------- */}
      <section aria-label="At a glance" className="border-y border-ink-3 bg-ink-2/60">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-10 md:grid-cols-4 md:px-8">
          {[
            { value: String(projects.length), label: "Selected projects" },
            { value: String(experiences.length), label: "Internships" },
            { value: String(certifications.length), label: "Certifications" },
            { value: datasetsValidated, label: "Datasets validated" },
          ].map((stat) => (
            <div key={stat.label} className="wk-reveal text-center">
              <p className="font-serif text-4xl text-gold md:text-5xl">{stat.value}</p>
              <p className="mt-2 font-mono text-[13px] uppercase tracking-[0.2em] text-mist">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- About ---------- */}
      <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:px-8 md:py-28">
        <SectionHeading eyebrow="About" title="Building reliable AI systems" />
        <div className="wk-reveal max-w-[68ch]">
          <p className="text-[18px] leading-[1.75] text-bone">{aboutData.intro}</p>
          <blockquote className="mt-8 border-l-2 border-gold pl-5 font-serif text-2xl italic leading-snug text-gold">
            {aboutData.quote}
          </blockquote>
          <p className="mt-8 text-[17px] leading-[1.7] text-mist">{aboutData.currentFocus}</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {aboutData.principles.map((principle) => (
            <article
              key={principle}
              className="wk-reveal border border-ink-3 bg-ink-2/60 p-6 transition-colors hover:border-gold/50"
            >
              <p className="text-[17px] leading-[1.7] text-bone">{principle}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Projects ---------- */}
      <section
        id="work"
        className="scroll-mt-24 border-t border-ink-3 bg-ink-2/40"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <SectionHeading eyebrow="Selected work" title="Selected Projects" />
          <div className="space-y-8">
            {projects.map((project, index) => (
              <article
                key={project.slug}
                className="wk-reveal border border-ink-3 bg-ink p-6 transition-colors hover:border-gold/50 md:p-9"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[13px] tracking-[0.25em] text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[13px] uppercase tracking-[0.2em] text-mist">
                    {project.category}
                  </span>
                  <span className="font-mono text-[13px] text-smoke">{project.period}</span>
                </div>
                <h3 className="mt-4 font-serif text-3xl leading-tight text-bone md:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-2 text-[17px] leading-[1.6] text-mist">{project.subtitle}</p>
                <p className="mt-5 max-w-[68ch] text-[17px] leading-[1.7] text-bone">
                  {project.challenge}
                </p>
                <ol className="mt-6 space-y-2">
                  {project.process.slice(0, 3).map((step) => (
                    <li key={step.step} className="flex items-baseline gap-3 text-[16px] leading-[1.6] text-mist">
                      <span className="shrink-0 font-mono text-[13px] text-gold">
                        {String(step.step).padStart(2, "0")}
                      </span>
                      <span>{step.title}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                  {project.metrics.slice(0, 2).map((metric) => (
                    <p key={metric.label} className="text-[15px] leading-[1.5]">
                      <span className="font-mono font-bold text-gold">{metric.value}</span>{" "}
                      <span className="text-mist">{metric.label}</span>
                    </p>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="border border-ink-3 bg-ink/60 px-2.5 py-1 font-mono text-[13px] text-mist"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-ink-3 pt-6">
                  <Link
                    href={`/work/${project.slug}`}
                    className="btn-primary px-5 py-2.5 text-xs font-bold tracking-[0.15em] uppercase"
                  >
                    Case Study
                  </Link>
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost px-5 py-2.5 text-xs font-semibold tracking-[0.15em] uppercase"
                    >
                      GitHub
                    </a>
                  )}
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost px-5 py-2.5 text-xs font-semibold tracking-[0.15em] uppercase"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Skills ---------- */}
      <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:px-8 md:py-28">
        <SectionHeading eyebrow="What I work with" title="Skills" />
        <div className="space-y-8">
          {capabilities.map((category) => (
            <div key={category.title} className="wk-reveal">
              <h3 className="font-serif text-2xl text-bone">{category.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {category.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-ink-3 bg-ink-2/60 px-3.5 py-2 text-[15px] leading-none text-bone transition-colors hover:border-gold/50 hover:text-gold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Experience ---------- */}
      <section
        id="experience"
        className="scroll-mt-24 border-t border-ink-3 bg-ink-2/40"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <SectionHeading eyebrow="Where I have worked" title="Experience" />
          <div className="space-y-10">
            {experiences.map((job) => (
              <article
                key={job.company}
                className="wk-reveal border border-ink-3 bg-ink p-6 md:p-9"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-serif text-3xl text-bone">{job.company}</h3>
                  <p className="font-mono text-[14px] text-gold">{job.period}</p>
                </div>
                <p className="mt-2 text-[17px] font-medium text-mist">
                  {job.role} · {job.employmentType} · {job.location}
                </p>
                <p className="mt-4 max-w-[68ch] text-[17px] leading-[1.7] text-bone">
                  {job.description}
                </p>
                <ul className="mt-5 max-w-[68ch] space-y-2.5">
                  {job.achievements.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-[16px] leading-[1.65] text-mist"
                    >
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {job.domain.slice(0, 6).map((tag) => (
                    <span
                      key={tag}
                      className="border border-ink-3 bg-ink/60 px-2.5 py-1 font-mono text-[13px] text-mist"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="wk-reveal mt-10 border border-ink-3 bg-ink p-6 md:p-8">
            <p className="font-mono text-[13px] uppercase tracking-[0.3em] text-gold">
              Education
            </p>
            <h3 className="mt-3 font-serif text-2xl text-bone">
              {education.degree} — {education.field}
            </h3>
            <p className="mt-2 text-[17px] leading-[1.7] text-mist">
              {education.institution} · {education.period}
              {education.location ? ` · ${education.location}` : ""}
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Certifications ---------- */}
      <section
        id="certifications"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:px-8 md:py-28"
      >
        <SectionHeading eyebrow="Verified" title="Certifications" />
        <div className="grid gap-6 md:grid-cols-2">
          {certifications.map((cert) => (
            <article
              key={cert.title}
              className="wk-reveal flex flex-col border border-ink-3 bg-ink-2/60 p-6 transition-colors hover:border-gold/50 md:p-8"
            >
              <p className="font-mono text-[13px] uppercase tracking-[0.25em] text-gold">
                {cert.issuer} · {cert.date} · {cert.type}
              </p>
              <h3 className="mt-3 font-serif text-2xl leading-snug text-bone">{cert.title}</h3>
              {cert.description && (
                <p className="mt-3 flex-1 text-[17px] leading-[1.7] text-mist">
                  {cert.description}
                </p>
              )}
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 font-mono text-[13px] uppercase tracking-[0.2em] text-gold underline-offset-4 hover:underline"
              >
                Verify credential →
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section
        id="contact"
        className="scroll-mt-24 border-t border-ink-3 bg-ink-2/40"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 text-center md:px-8 md:py-28">
          <div className="wk-reveal">
            <p className="mb-3 font-mono text-[13px] font-medium uppercase tracking-[0.3em] text-gold">
              Contact
            </p>
            <h2 className="font-serif text-4xl leading-tight text-bone md:text-5xl">
              Get in Touch
            </h2>
            <p className="mx-auto mt-5 max-w-[62ch] text-[18px] leading-[1.7] text-mist">
              {"Want to talk about applied AI, RAG, or reliable ML systems? My inbox is open."}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${siteData.email}`}
                className="btn-primary px-7 py-3.5 text-sm font-bold tracking-wide"
              >
                Email Me
              </a>
              <a
                href={siteData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-7 py-3.5 text-sm font-semibold tracking-wide"
              >
                GitHub
              </a>
              <a
                href={siteData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-7 py-3.5 text-sm font-semibold tracking-wide"
              >
                LinkedIn
              </a>
              <a
                href={siteData.resumeUrl}
                className="btn-ghost px-7 py-3.5 text-sm font-semibold tracking-wide"
              >
                Download Résumé
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-ink-3">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 md:px-8">
          <p className="font-mono text-[13px] text-mist">
            © 2026 {siteData.name} · {siteData.location}
          </p>
          <p className="font-mono text-[13px] text-smoke">Built with Next.js</p>
        </div>
      </footer>
    </div>
  );
}
