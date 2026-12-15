"use client";

import React, { useState } from "react";
import { PORTFOLIO, Category } from "@/data/portfolio";

const CATEGORIES: Category[] = ["All", "AI & Vision", "Data Analytics", "Systems & Web"];

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Background", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formFeedback, setFormFeedback] = useState("");

  const filteredProjects =
    selectedCategory === "All"
      ? PORTFOLIO.projects
      : PORTFOLIO.projects.filter((project) => project.category === selectedCategory);

  const scrollToHome = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(null, "", "/");
  };

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(PORTFOLIO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("submitting");
    setFormFeedback("");

    const accessKey = PORTFOLIO.web3formsAccessKey;

    if (!accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      );
      window.location.href = `mailto:${PORTFOLIO.email}?subject=${subject}&body=${body}`;
      setFormStatus("success");
      setFormFeedback("Opened your email client with a pre-filled message.");
      setFormData({ name: "", email: "", message: "" });
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Portfolio Message from ${formData.name}`,
          from_name: formData.name,
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setFormStatus("success");
        setFormFeedback("Thanks! Your message has been sent directly to my inbox.");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setFormStatus("error");
        setFormFeedback("Something went wrong. Please email me directly using the address on the left.");
      }
    } catch {
      setFormStatus("error");
      setFormFeedback("Network error. Please copy my email address on the left to reach out.");
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col selection:bg-sky-500/30">
      {/* Responsive Sticky Header */}
      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a
            href="/"
            onClick={scrollToHome}
            className="font-mono text-sm font-semibold text-sky-400 transition hover:text-sky-300"
          >
            {PORTFOLIO.name}
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 text-sm text-slate-400 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href === "#home" ? "/" : link.href}
                onClick={link.href === "#home" ? scrollToHome : undefined}
                className="transition hover:text-slate-100"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PORTFOLIO.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-sky-500/40 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-400 transition hover:bg-sky-500/20"
            >
              Resume ↗
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex items-center justify-center rounded-lg border border-slate-800 p-2 text-slate-300 transition hover:bg-slate-900 hover:text-white md:hidden"
          >
            {mobileMenuOpen ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </nav>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-800 bg-slate-950 px-6 py-4 md:hidden">
            <div className="flex flex-col space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href === "#home" ? "/" : link.href}
                  onClick={(e) => {
                    if (link.href === "#home") {
                      scrollToHome(e);
                    } else {
                      setMobileMenuOpen(false);
                    }
                  }}
                  className="rounded-lg px-2 py-1.5 text-slate-300 transition hover:bg-slate-900 hover:text-sky-400"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PORTFOLIO.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-block rounded-lg bg-sky-500 px-4 py-2 text-center font-semibold text-slate-950"
              >
                Download Resume (PDF)
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 space-y-24 px-6 py-16">
        {/* Hero */}
        <section id="home" className="space-y-6">
          <p className="font-mono text-sm text-sky-400">{PORTFOLIO.availability}</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {PORTFOLIO.name}
          </h1>
          <p className="text-xl font-medium text-slate-300">{PORTFOLIO.headline}</p>
          <p className="max-w-2xl leading-relaxed text-slate-400">{PORTFOLIO.bio}</p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={PORTFOLIO.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Download Resume (PDF)
            </a>
            <a
              href={PORTFOLIO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-900"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-900"
            >
              LinkedIn
            </a>
          </div>
        </section>

        {/* Filterable Projects */}
        <section id="projects" className="space-y-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="text-2xl font-bold tracking-tight">Featured Projects</h2>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    selectedCategory === category
                      ? "bg-sky-500 text-slate-950"
                      : "bg-slate-900 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-slate-700"
              >
                <div className="space-y-3">
                  <span className="inline-block rounded bg-sky-500/10 px-2.5 py-0.5 font-mono text-xs text-sky-400">
                    {project.category}
                  </span>
                  <h3 className="text-lg font-semibold text-slate-100">{project.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{project.summary}</p>
                  <p className="font-mono text-xs text-emerald-400">↳ {project.metric}</p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4 border-t border-slate-800 pt-3 text-sm font-medium">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-400 hover:underline"
                    >
                      Source Code →
                    </a>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-400 hover:underline"
                      >
                        {project.demoUrl.includes("youtube.com") ||
                        project.demoUrl.includes("youtu.be")
                          ? "Video Demo →"
                          : "Live Demo →"}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section id="skills" className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight">Technical Stack</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {Object.entries(PORTFOLIO.skills).map(([group, items]) => (
              <div
                key={group}
                className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/40 p-5"
              >
                <h3 className="font-mono text-sm font-semibold text-sky-400">{group}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-700/80 bg-slate-950 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight">Experience & Education</h2>
          <div className="space-y-4 border-l border-slate-800 pl-6">
            {PORTFOLIO.timeline.map((item) => (
              <div key={`${item.role}-${item.organization}`} className="relative space-y-1">
                <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-sky-400" />
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                  <h3 className="font-semibold text-slate-100">
                    {item.role} · <span className="text-sky-400">{item.organization}</span>
                  </h3>
                  <span className="font-mono text-xs text-slate-400">{item.period}</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-400">{item.details}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section with Working Form */}
        <section
          id="contact"
          className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8"
        >
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Direct Contact Info */}
            <div className="flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <h2 className="text-2xl font-bold tracking-tight">Get in Touch</h2>
                <p className="text-sm leading-relaxed text-slate-400">
                  Interested in hiring for Software Development, Data Analytics, or AI/HPC roles—or collaborating on a technical project? Send a message or reach out directly.
                </p>
              </div>

              <div className="space-y-4">
                <div className="text-sm text-slate-400">
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    Location
                  </span>
                  <p className="mt-1 text-slate-200">{PORTFOLIO.location}</p>
                </div>

                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    Direct Email
                  </span>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
                    <code className="rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-2 text-sm text-slate-200">
                      {PORTFOLIO.email}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="rounded-lg bg-slate-800 px-3.5 py-2 text-sm font-medium text-slate-100 transition hover:bg-slate-700"
                    >
                      {copied ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Message Form */}
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-slate-300">
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Jane Doe"
                  className="mt-1.5 w-full rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-medium text-slate-300">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="jane@company.com"
                  className="mt-1.5 w-full rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about the role, team, or project..."
                  className="mt-1.5 w-full rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={formStatus === "submitting"}
                className="w-full rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-60"
              >
                {formStatus === "submitting" ? "Sending..." : "Send Message"}
              </button>

              {formFeedback && (
                <p
                  className={`text-xs ${
                    formStatus === "error" ? "text-rose-400" : "text-emerald-400"
                  }`}
                >
                  {formFeedback}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* Structured Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="font-mono text-sm font-semibold text-slate-200">{PORTFOLIO.name}</p>
            <p className="text-xs text-slate-400">
              © 2026 · Built with Next.js, TypeScript & Tailwind CSS
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-400">
            <a
              href={PORTFOLIO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-sky-400"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-sky-400"
            >
              LinkedIn
            </a>
            <a
              href={PORTFOLIO.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-sky-400"
            >
              Resume
            </a>
            <a
              href="/"
              onClick={scrollToHome}
              className="rounded-md border border-slate-800 px-2.5 py-1 text-slate-300 transition hover:border-slate-600 hover:text-white"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}