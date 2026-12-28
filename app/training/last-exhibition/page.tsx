import Link from "next/link";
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

export const metadata = { title: "The Last Exhibition | Martin Campetta" };
export default function Training() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-28 pb-16">
      <Link className="anchor-link" href="/#investigations">Back to case studies</Link>
      <article id="last-exhibition" className="mt-6 scroll-mt-24 border border-white/10 bg-black/30 p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="eyebrow">iOS Backup Manager · Personal project</p>
            <h1 className="mt-4 text-3xl font-semibold text-white">The Last Exhibition</h1>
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
    </div>
  );
}
