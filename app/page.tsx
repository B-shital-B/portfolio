"use client";

import React, { useState } from "react";
import { PORTFOLIO, Category } from "@/data/portfolio";

const CATEGORIES: Category[] = ["All", "AI & Vision", "Data Analytics", "Systems & Web"];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [copied, setCopied] = useState(false);

  const filteredProjects =
    selectedCategory === "All"
      ? PORTFOLIO.projects
      : PORTFOLIO.projects.filter((project) => project.category === selectedCategory);

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(PORTFOLIO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen selection:bg-sky-500/30">
      <header className="sticky top-0 z-10 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="font-mono text-sm font-semibold text-sky-400">
            {PORTFOLIO.name}
          </a>
          <div className="flex gap-6 text-sm text-slate-400">
            <a href="#projects" className="hover:text-slate-100">Projects</a>
            <a href="#skills" className="hover:text-slate-100">Skills</a>
            <a href="#experience" className="hover:text-slate-100">Background</a>
            <a href="#contact" className="hover:text-slate-100">Contact</a>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl space-y-24 px-6 py-16">
        <section className="space-y-6">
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
                        className="text-slate-300 hover:underline"
                      >
                        Live Demo →
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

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

        <section
          id="contact"
          className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-800 bg-slate-900/50 p-8 sm:flex-row sm:items-center"
        >
          <div className="space-y-1">
            <h2 className="text-xl font-bold">Get in Touch</h2>
            <p className="text-sm text-slate-400">
              Reach out directly for engineering roles, data projects, or collaborations.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <code className="rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-2 text-sm text-slate-200">
              {PORTFOLIO.email}
            </code>
            <button
              onClick={handleCopyEmail}
              className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-slate-100 transition hover:bg-slate-700"
            >
              {copied ? "Copied!" : "Copy Email"}
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}