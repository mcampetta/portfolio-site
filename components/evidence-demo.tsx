"use client";

import { useState } from "react";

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

export function EvidenceDemo() {
  const [selected, setSelected] = useState(2);
  const [time, message, source] = records[selected];
  return (
    <div className="min-w-0 rounded-lg border border-white/15 bg-[#101923] p-4 sm:p-6">
      <p className="eyebrow">Interactive example · Fictional data</p>
      <h4 className="mt-3 mb-4 text-xl font-semibold text-white">Messages</h4>
      <div className="space-y-2">
        {records.map(([when, text, id], i) => (
          <button type="button" key={id} aria-pressed={i === selected} onClick={() => setSelected(i)}
            className="block w-full rounded-lg border border-white/10 px-4 py-3 text-left text-sm text-white hover:border-white/40 aria-pressed:border-[#88d3c6] aria-pressed:bg-[#88d3c6]/10">
            <span className="mb-1 block text-xs text-[#88d3c6]">{when}</span>{text}
          </button>
        ))}
      </div>
      <div className="mt-5 border-t border-white/15 pt-4 font-mono text-sm text-white" aria-live="polite">
        <p className="text-[#88d3c6]">sms.db / message / row {selected + 1}</p>
        <p className="my-2 text-xs">{source} · {time}</p>
        <p>{message}</p>
      </div>
    </div>
  );
}

export function Exercise() {
  return (
      <article className="mt-6 scroll-mt-24 border border-white/10 bg-black/30 p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="eyebrow">iOS Backup Manager · Personal project</p>
            <h4 className="mt-4 text-3xl font-semibold text-white">The Last Exhibition</h4>
            <p className="section-copy mt-4">I built iOS Backup Manager to help examiners browse backups, inspect individual records and export selected evidence. The prototype website brings the examiner guide and training exercises together.</p>
            <p className="section-copy mt-4">A witness says they met a friend for lunch in Rochester on Monday. Read the fictional messages and decide what the thread supports.</p>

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
  );
}
