import { ContactSection } from "@/components/contact-section";
import { EngineeringGuidesSection } from "@/components/engineering-guides-section";
import { ExperienceSection } from "@/components/experience-section";
import { FocusSection } from "@/components/focus-section";
import { HeroSection } from "@/components/hero-section";
import { LabWorkSection } from "@/components/lab-work-section";
import { ProjectsSection } from "@/components/projects-section";
import { RecoveryPracticeSection } from "@/components/recovery-practice-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { siteContent } from "@/data/site";

import Link from "next/link";
import { SectionShell } from "@/components/section-shell";

const records = [
  ["Sunday · 6:15 PM", "Are we still on for lunch in Rochester tomorrow?", "Message 01 · outgoing"],
  ["Sunday · 6:19 PM", "Yes, see you at noon.", "Message 02 · incoming"],
  ["Monday · 9:10 AM", "I need to stay at the gallery. Can we do Thursday instead?", "Message 03 · outgoing"],
  ["Monday · 9:14 AM", "Thursday works for me.", "Message 04 · incoming"],
];

const choices = [
  ["They met in Rochester.", "The first two messages show an agreement. Look at the later exchange before drawing a conclusion."],
  ["They agreed to reschedule.", "Correct. Messages 03 and 04 show a proposed change and an acceptance. The thread alone cannot place either person at noon."],
  ["The sender was at the gallery at noon.", "The sender described a plan in the morning. You would need independent evidence to establish a location at noon."],
];

function RecentWork() {
  return (
    <SectionShell id="investigations" eyebrow="Recent engineering work" title="AI and digital investigations" compactTop>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <article id="okb" className="scroll-mt-24 border border-white/10 bg-black/30 p-6 sm:p-8">
          <p className="eyebrow">Ontrack Knowledgebase</p>
          <h3 className="mt-4 text-2xl font-semibold text-white">Which drive does the evidence describe?</h3>
          <p className="section-copy mt-4">I work on data recovery cases and build software for the engineers who handle them. One question guided my design for the OKB investigation assistant. If two drives arrive under one job number, how do we keep a finding about one from becoming an answer about the other?</p>
          <p className="section-copy mt-4">I designed the retrieval and review workflow around the device the engineer is asking about. The engineer can follow an answer back to its sources and review a proposed case note before approving it.</p>
          <details className="mt-5 border-t border-white/10 pt-4">
            <summary className="cursor-pointer font-semibold text-[color:var(--color-accent)]">How I would test a misleading citation</summary>
            <p className="section-copy mt-3">In a fictional two-drive case, move the only record of a successful recovery from drive A to drive B. Ask the same question about A again. If the assistant still says A was recovered, the citation may point to a real record while the answer is wrong.</p>
          </details>
        </article>
        <article id="ai-engineering" className="scroll-mt-24 border border-white/10 bg-black/30 p-6 sm:p-8">
          <p className="eyebrow">AI engineering</p>
          <h3 className="mt-4 text-2xl font-semibold text-white">The agent finished. Did the change pass?</h3>
          <p className="section-copy mt-4">I sketch the decisions on a whiteboard, work through implementation with Codex in small steps and write my own validation checks. In a separate coding-agent pilot, I used a five-line document to test a handoff between agents.</p>
          <p className="section-copy mt-4">The file matched exactly. The validator finished successfully, yet two of its twelve checks failed. The main branch had moved, and Git could read only part of the expected commit metadata.</p>
          <details className="mt-5 border-t border-white/10 pt-4">
            <summary className="cursor-pointer font-semibold text-[color:var(--color-accent)]">What I learned from the audit</summary>
            <p className="section-copy mt-3">I want three separate answers from an agent. Did the check run? Did the change meet the requirements? What still needs a person to decide? Here the audit established where the branch pointed. It could not establish who moved it or why.</p>
          </details>
        </article>
      </div>
      <article id="last-exhibition" className="mt-6 scroll-mt-24 border border-white/10 bg-black/30 p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="eyebrow">iOS Backup Manager · Personal project</p>
            <h3 className="mt-4 text-3xl font-semibold text-white">The Last Exhibition</h3>
            <p className="section-copy mt-4">I built iOS Backup Manager to help examiners browse backups, inspect individual records and export selected evidence. The prototype website brings the examiner guide and training exercises together.</p>
            <p className="section-copy mt-4">Try this short adaptation of my training case. A witness says they met a friend for lunch in Rochester on Monday. Read the fictional messages and decide what the thread supports.</p>
            <Link href="/projects/ios-backup-manager/" className="anchor-link mt-5 inline-block">Explore iOS Backup Manager</Link>
          </div>
          <div className="border border-white/10 bg-black/30 px-5">
            {records.map(([time, message, source]) => (
              <div key={source} className="border-b border-white/10 py-4 last:border-0">
                <p className="text-xs text-[color:var(--color-accent)]">{time} · {source}</p>
                <p className="mt-2 text-base text-white">{message}</p>
              </div>
            ))}
          </div>
        </div>
        <fieldset className="mt-7">
          <legend className="text-lg font-semibold text-white">Which conclusion can you defend?</legend>
          <div className="mt-4 grid gap-3 lg:grid-cols-3">
            {choices.map(([answer, feedback], i) => (
              <div key={answer} className="relative">
                <input id={`answer-${i}`} type="radio" name="lunch-evidence" className="peer absolute left-4 top-5 accent-[#88d3c6]" />
                <label htmlFor={`answer-${i}`} className="block cursor-pointer border border-white/20 py-4 pr-4 pl-10 text-white peer-checked:border-[#88d3c6] peer-focus-visible:outline-2">{answer}</label>
                <p className="mt-3 hidden leading-7 text-[color:var(--color-text-strong)] peer-checked:block" role="status">{feedback}</p>
              </div>
            ))}
          </div>
        </fieldset>
      </article>
    </SectionShell>
  );
}

export default function Home() {
  return (
    <>
      <HeroSection content={siteContent} />
      <RecentWork />
      <LabWorkSection items={siteContent.labWork} />
      <RecoveryPracticeSection items={siteContent.recoveryPracticeVideos} />
      <EngineeringGuidesSection item={siteContent.engineeringGuide} />
      <ExperienceSection items={siteContent.experience} />
      <ProjectsSection items={siteContent.projects} githubCta={siteContent.githubCta} />
      <TestimonialsSection items={siteContent.testimonials} />
      <FocusSection items={siteContent.skills} />
      <ContactSection contact={siteContent.contact} />
    </>
  );
}
