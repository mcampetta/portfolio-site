import Link from "next/link";
import { notFound } from "next/navigation";

import { studies } from "@/data/studies";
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
