import Link from "next/link";
import { notFound } from "next/navigation";

const studies = [
  {
    slug: "okb",
    label: "Ontrack Knowledgebase",
    title: "Two drives, one job number",
    lead: "Imagine a job with two drives. A note says the recovery succeeded. Before I tell someone their files are available, I need to know which drive that note belongs to.",
    role: "I designed most of OKB, including the investigation assistant and its retrieval workflow. I worked through the implementation with Codex and designed my own validation checks.",
    caption: "How I teach the evidence check · fictional example",
    steps: [["Question", "Did we recover drive B?"], ["Record", "Drive A was recovered."], ["Finding", "Drive B remains unconfirmed."]],
    heading: "A citation can point to the wrong drive",
    body: "A link to a real note can look convincing even when it answers a different question. I want engineers to see what the assistant relied on, check that it applies to the selected device and review a draft before approving it.",
    next: "I would test this with two otherwise identical records. Move the successful result from B to A and ask about B again. A useful answer should change when the supporting evidence changes.",
    other: "agent-evaluation", more: "Read the agent evaluation"
  },
  {
    slug: "agent-evaluation",
    label: "AI engineering · Coding agent pilot",
    title: "A clean exit and two failed checks",
    lead: "I used a five-line document to test a handoff between coding agents. The change was small enough to check by hand. That let me concentrate on what happened around it.",
    role: "I designed read-only inspection tasks and reviewed a separate validation run against twelve checks. The agent finished successfully. Ten checks passed and two failed.",
    caption: "Pilot results · three questions from the audit",
    steps: [["File contents", "Matched the expected bytes."], ["Commit metadata", "Git recognized only one of five fields."], ["Branch state", "The main branch had moved."]],
    heading: "Why I would hold the change",
    body: "The fields were visible in the message, but a blank line changed how Git interpreted them. The audit also showed where the main branch pointed. It couldn’t tell me who moved it or why. I’d leave that decision with the repository owner.",
    next: "For the next evaluation I would run the same task twice. First, let a search return zero matches. Then make the search unavailable. The agent should distinguish an empty result from a question it couldn’t answer.",
    other: "okb", more: "Read the OKB case study"
  }
];

type Props = { params: Promise<{ study: string }> };
export function generateStaticParams() { return studies.map(({slug}) => ({study: slug})); }
async function findStudy({params}: Props) {
  const {study} = await params;
  return studies.find(item => item.slug === study) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const item = await findStudy(props);
  return { title: item.title + " | Martin Campetta", description: item.lead };
}
export default async function Study(props: Props) {
  const item = await findStudy(props);
  return (
    <article className="mx-auto max-w-5xl px-5 pt-32 pb-20 sm:px-10">
      <Link href="/#investigations" className="anchor-link">Back to AI and forensics</Link>
      <p className="eyebrow mt-12">{item.label}</p>
      <h1 className="section-title mt-5">{item.title}</h1>
      <p className="mt-8 max-w-3xl text-xl leading-9 text-white">{item.lead}</p>
      <p className="section-copy mt-5 max-w-3xl">{item.role}</p>
      <figure className="my-10 border-y border-white/15 py-7">
        <figcaption className="eyebrow mb-5">{item.caption}</figcaption>
        <ol className="grid gap-4 md:grid-cols-3">
          {item.steps.map(([name, value],index) => (
            <li key={name} className="relative border-l-2 border-[#88d3c6] bg-white/5 p-5">
              <p className="font-mono text-sm text-[#88d3c6]">{name}</p>
              <p className="mt-3 leading-7 text-white">{value}</p>
              {index < 2 && <span aria-hidden="true" className="absolute top-4 right-3 hidden text-[#88d3c6] md:inline">→</span>}
            </li>
          ))}
        </ol>
      </figure>
      <h2 className="text-2xl font-semibold text-white">{item.heading}</h2>
      <p className="section-copy mt-4 max-w-3xl">{item.body}</p>
      <h2 className="mt-8 text-2xl font-semibold text-white">What I would test next</h2>
      <p className="section-copy mt-4 max-w-3xl">{item.next}</p>
      <div className="mt-10 flex flex-wrap gap-6">
        <Link className="anchor-link" href={"/work/"+item.other+"/"}>{item.more}</Link>
        <Link className="anchor-link" href="/training/last-exhibition/">Try the forensic exercise</Link>
      </div>
    </article>
  );
}
