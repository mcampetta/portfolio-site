export const studies = [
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

