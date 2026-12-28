"use client";

import { EvidenceDemo, Exercise } from "@/components/evidence-demo";
import { studies } from "@/data/studies";
import { useState } from "react";
import { LightboxImage } from "@/components/lightbox-image";
import { SectionShell } from "@/components/section-shell";
import type { FeaturedProject } from "@/data/site";

type ProjectsSectionProps = {
  items: readonly FeaturedProject[];
  githubCta: {
    title: string;
    copy: string;
    href: string;
    label: string;
  };
};

export function ProjectsSection({ items, githubCta }: ProjectsSectionProps) {
  const [activeSlug, setActiveSlug] = useState(items[0]?.slug ?? "");
  const activeProject = items.find((item) => item.slug === activeSlug) ?? items[0];

  if (!activeProject) {
    return null;
  }

  return (
    <SectionShell
      id="projects"
      eyebrow="Selected Projects"
      title="Featured software work"
      compactTop
    >
      <div className="border-t border-white/10 pt-8">
        <div className="flex flex-wrap gap-3">
          {items.map((item) => {
            const isActive = item.slug === activeProject.slug;

            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => setActiveSlug(item.slug)}
                className={`border px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "border-[color:var(--color-accent)] bg-[color:var(--color-accent-soft)] text-white"
                    : "border-white/10 text-[color:var(--color-text-muted)] hover:border-white/25 hover:text-white"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        <article className="mt-8 border border-white/10 bg-[rgba(10,14,18,0.78)] p-5 sm:p-6 lg:p-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.28fr)_minmax(320px,0.72fr)] lg:items-start lg:gap-10">
            {activeProject.slug === "ios-backup-manager" ? <EvidenceDemo /> : <LightboxImage
              src={activeProject.images[0].src}
              alt={activeProject.images[0].alt}
              width={1600}
              height={1000}
              frameClassName="aspect-[16/10] overflow-hidden border border-white/10 bg-black"
              imageClassName="h-full w-full object-contain"
            />}
            <div className="flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-[1.7rem] leading-tight font-semibold tracking-[-0.04em] text-white">
                    {activeProject.name}
                  </h3>

                </div>

                <p className="mt-4 text-base leading-8 text-[color:var(--color-text-muted)]">
                  {activeProject.summary}
                </p>
                <p className="mt-4 text-[0.98rem] leading-8 text-[color:var(--color-text-muted)]">
                  {activeProject.caseStudy}
                </p>

                <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1">
                  {activeProject.tags.map((tag) => (
                    <li
                      key={tag}
                      className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-[color:var(--color-text-strong)]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <details key={activeSlug} className="border-t border-white/15 pt-4">
                <summary className="cursor-pointer font-semibold text-[#88d3c6]">Project details</summary>
                <h4 className="mt-5 text-xl text-white">{activeProject.detailTitle}</h4>
                {activeProject.detailPoints.map(point => <p key={point} className="mt-3 leading-7 text-[color:var(--color-text-muted)]">{point}</p>)}
              </details>
              <div className="flex flex-wrap gap-5 text-sm font-semibold">
                {activeProject.slug === "ios-backup-manager" && <button type="button" className="anchor-link" onClick={() => {
                  const exercise = document.getElementById("last-exhibition") as HTMLDetailsElement | null;
                  if (exercise) {
                    exercise.open = true;
                    exercise.querySelector("summary")?.focus({preventScroll: true});
                    exercise.scrollIntoView({block:"start"});
                  }
                }}>Try The Last Exhibition</button>}
                {activeProject.github ? (
                  <a className="anchor-link w-fit text-white" href={activeProject.github.href} target="_blank" rel="noreferrer">
                    {activeProject.github.label}
                  </a>
                ) : null}
                {activeProject.demo ? (
                  <a className="anchor-link w-fit text-white" href={activeProject.demo.href} target="_blank" rel="noreferrer">
                    {activeProject.demo.label}
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </article>
      </div>

      <section id="investigations" aria-labelledby="study-title" className="mt-12 scroll-mt-24">
        <h3 id="study-title" className="mb-5 text-2xl font-semibold text-white">AI and forensic case studies</h3>
        <ul className="divide-y divide-white/15 border-y border-white/15">
          {studies.map((item) => (
            <li key={item.slug}>
              <details id={item.slug === "okb" ? "okb" : "ai-engineering"} className="group scroll-mt-24">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-lg font-semibold text-white hover:text-[#88d3c6]">
                  <span>{item.label}<span className="mt-1 block text-sm font-normal text-[color:var(--color-text-muted)]">{item.title}</span></span>
                  <span aria-hidden="true" className="text-2xl text-[#88d3c6] group-open:rotate-45">+</span>
                </summary>
                <div className="pb-8">
                  <p className="section-copy">{item.lead}</p>
                  <p className="section-copy mt-3">{item.role}</p>
                  <figure className="my-6">
                    <figcaption className="eyebrow mb-4">{item.caption}</figcaption>
                    <ol className="grid gap-3 md:grid-cols-3">
                      {item.steps.map(([name,value]) => <li className="border-l-2 border-[#88d3c6] bg-white/5 p-4 text-white" key={name}><span className="mb-2 block text-sm text-[#88d3c6]">{name}</span>{value}</li>)}
                    </ol>
                  </figure>
                  <h4 className="text-xl text-white">{item.heading}</h4>
                  <p className="section-copy mt-3">{item.body}</p>
                  <p className="section-copy mt-3">{item.next}</p>
                </div>
              </details>
            </li>
          ))}
          <li>
            <details id="last-exhibition" className="group scroll-mt-24">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-lg font-semibold text-white hover:text-[#88d3c6]">
                <span>The Last Exhibition<span className="mt-1 block text-sm font-normal text-[color:var(--color-text-muted)]">Try a short iOS investigation</span></span>
                <span aria-hidden="true" className="text-2xl text-[#88d3c6] group-open:rotate-45">+</span>
              </summary>
              <div className="pb-6"><Exercise /></div>
            </details>
          </li>
        </ul>
      </section>

      <aside className="mt-12 border-t border-white/10 pt-10">
        <p className="eyebrow">{githubCta.title}</p>
        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-4xl text-base leading-8 text-[color:var(--color-text-muted)]">
            {githubCta.copy}
          </p>
          <a
            className="anchor-link w-fit text-base font-semibold text-white"
            href={githubCta.href}
            target="_blank"
            rel="noreferrer"
          >
            {githubCta.label}
          </a>
        </div>
      </aside>
    </SectionShell>
  );
}
