import type { Project, ProjectGroup } from "../types/project";

export type { Project, ProjectGroup, ProjectLink } from "../types/project";

// The nine projects on the site, in Work order: by group, then as listed.
// Case study paragraphs come from the earlier project text and the matching
// article; a section with nothing to say is left out. Earlier course projects
// stay on GitHub only.

export const projectGroups: ProjectGroup[] = [
  "running",
  "measured",
  "built-once",
];

export const projectGroupLabels: Record<ProjectGroup, string> = {
  running: "Running today",
  measured: "Measured results",
  "built-once": "Built once",
};

export const projects: Project[] = [
  // Running today
  {
    slug: "infraradar",
    name: "InfraRadar",
    group: "running",
    meta: "Started 2026, built and operated by me",
    summary:
      "Tracks large infrastructure projects across 14 regions, with data pulled from five development banks.",
    lead: "A platform that tracks large infrastructure projects across 14 regions. It pulls project data from five development banks. I built it and I operate it.",
    stack: [
      "React",
      "TypeScript",
      "Supabase",
      "Deno Edge Functions",
      "LangGraph",
    ],
    status: "Live, started January 2026",
    live: true,
    myPart: "I built it and I operate it.",
    links: [{ label: "Open infradarai.com", href: "https://infradarai.com" }],
    built: [
      "Project data is collected automatically from development bank feeds, among them the World Bank and AfDB.",
      "30+ Deno Edge Functions run the data collection and the AI research agents. The agents use LangGraph workflows to reason over the project data.",
    ],
    aside: {
      title: "Running it",
      items: [
        "An ingestion job once stalled for nine days and no alert fired.",
      ],
    },
    selected: 1,
  },
  {
    slug: "ket-academy",
    name: "KET Academy",
    group: "running",
    meta: "Founder",
    summary:
      "An e-learning platform for secondary and high school students in Cameroon that reached 700+ active students.",
    lead: "An e-learning platform for secondary and high school students in Cameroon that reached 700+ active students.",
    stack: ["React", "Firebase"],
    status: "Running",
    live: true,
    myPart: "Founder and lead developer.",
    links: [
      { label: "Open ket.academy", href: "https://ket.academy/" },
      { label: "Read the write-up", href: "/blog/ket_academy_journey" },
    ],
    problem: [
      "Secondary and high school students in crisis-affected regions of Cameroon have few academic resources, and many live in areas with limited internet connectivity.",
    ],
    built: [
      "An e-learning platform with academic resources for students preparing for national examinations, built with React and Firebase on an offline-first architecture.",
      "I led a team of volunteers. The platform also trains youth ambassadors in educational technology.",
    ],
    result: ["The platform reached 700+ active students."],
  },
  {
    slug: "deepblock",
    name: "Deepblock",
    group: "running",
    meta: "2026",
    summary: "A daily planner built around time blocks for focused work.",
    lead: "A daily planner built around time blocks for focused work.",
    stack: ["React", "TypeScript", "Supabase"],
    status: "Live",
    live: true,
    myPart: "I built it.",
    links: [
      {
        label: "Open the Deepblock app",
        href: "https://ket-deepwork.vercel.app/",
      },
      {
        label: "Source on GitHub",
        href: "https://github.com/9117KET/ket_deepwork",
      },
      { label: "Read the write-up", href: "/blog/deepblock-journey" },
    ],
    built: [
      "A planner that splits each day into sections: three must-dos, a morning routine, high, medium and low priority tasks, and a night routine.",
      "Tasks have a start time and an optional duration and are highlighted while they run. A day can be filled by copying yesterday or the last same weekday, without duplicate tasks.",
    ],
  },

  // Measured results
  {
    slug: "physics-tutor",
    name: "Ontology-grounded physics tutor",
    group: "measured",
    meta: "Bachelor thesis, 2025",
    summary:
      "Hallucination rate fell from 26.7% to 6.7% when the tutor looked facts up in a physics ontology first.",
    lead: "An LLM tutor that looks facts up in a formal model of Newtonian mechanics before it answers. The hallucination rate fell from 26.7% to 6.7%.",
    stack: ["Python", "Flask", "Claude 3 Opus", "OWL/RDF", "Owlready2"],
    status: "Finished December 2025. The live demo is offline.",
    myPart: "All of it",
    links: [
      {
        label: "View the source on GitHub",
        href: "https://github.com/9117KET/ai-avatar-ontology-integration-poc",
      },
      { label: "Read the write-up", href: "/blog/ontology-physics-tutor" },
    ],
    problem: [
      "A language model that tutors physics will sometimes state a wrong formula or agree with a student's mistake. A student who is still learning the topic cannot tell when the answer is wrong.",
    ],
    built: [
      "I wrote an ontology of Newtonian mechanics in OWL: 30+ concepts with their prerequisites, formulas and the misconceptions students commonly hold about each.",
      "When a student asks a question, the app finds the concepts involved, pulls their facts from the ontology and gives them to Claude 3 Opus together with the question. It also keeps a record of which concepts the student has seen and which misconceptions have come up.",
    ],
    result: [
      "The hallucination rate was 26.7% without the ontology and 6.7% with it.",
      "I measured both versions against the Force Concept Inventory, a standard test of how well someone understands Newtonian mechanics. The effect size was Cohen's d = 0.53.",
    ],
    aside: {
      title: "What the ontology holds",
      items: [
        "30+ concepts of Newtonian mechanics",
        "The prerequisites of each concept",
        "Formulas",
        "Misconceptions students commonly hold",
      ],
    },
    selected: 3,
  },
  {
    slug: "bmw-causal-ml",
    name: "BMW causal ML hackathon",
    group: "measured",
    meta: "2024, team of four, 48 hours",
    summary:
      "We narrowed 370+ production sensors to about 40 signals. BMW engineers confirmed two of the root-cause pathways we found.",
    lead: "Causal machine learning on BMW production data, to find what decides the quality of a car part. Built by a team of four in 48 hours.",
    stack: ["Python", "DoWhy", "Streamlit"],
    status: "Finished, 29 November to 1 December 2024",
    myPart: "One of a team of four.",
    links: [],
    problem: [
      "BMW production data held readings from 370+ sensors. The task was to find which factors decide whether a car part passes its quality check.",
    ],
    built: [
      "We cleaned and prepared the sensor data, built causal models with DoWhy and made a Streamlit dashboard to explore the results.",
    ],
    result: [
      "We narrowed 370+ production sensors to about 40 signals. BMW engineers confirmed two of the root-cause pathways we found.",
    ],
  },
  {
    slug: "forecast-ladder",
    name: "forecast-ladder",
    group: "measured",
    meta: "Public repository",
    summary:
      "Compares eight forecasting models on 300 retail sales series, from simple baselines to a zero-shot foundation model. 112 tests.",
    lead: "Compares eight forecasting models on 300 retail sales series, from simple baselines to a zero-shot foundation model. 112 tests.",
    stack: ["Python", "statsforecast", "LightGBM", "N-HiTS", "Chronos-Bolt"],
    status: "Finished",
    myPart: "",
    links: [
      {
        label: "Source on GitHub",
        href: "https://github.com/9117KET/forecast-ladder",
      },
    ],
  },

  // Built once
  {
    slug: "bedrock-document-qa",
    name: "Document Q&A on AWS Bedrock",
    group: "built-once",
    meta: "2025, capstone of the AWS AI/ML Nanodegree",
    summary:
      "Question answering over a set of documents, built on a Bedrock Knowledge Base. The whole stack is set up to run on Terraform.",
    lead: "A question-and-answer system over a set of documents, built on a Bedrock Knowledge Base. The whole stack is set up to run on Terraform.",
    stack: [
      "Terraform",
      "Bedrock",
      "Aurora PostgreSQL",
      "pgvector",
      "S3",
      "Claude 3",
    ],
    status: "Built once in November 2025. Not running.",
    myPart: "",
    links: [
      {
        label: "Source on GitHub",
        href: "https://github.com/9117KET/RAG_document_Query_bedrock",
      },
      { label: "Read the write-up", href: "/blog/aws_bedrock_rag" },
    ],
    built: [
      "A question-answering assistant over a set of internal documents, built on a Bedrock Knowledge Base with Claude 3.",
      "Documents are stored in S3. Bedrock splits and embeds them, the vectors go into Aurora PostgreSQL with pgvector, and Claude 3 answers from the matching passages. Terraform sets up the whole stack.",
    ],
    aside: {
      title: "How a question is answered",
      ordered: true,
      items: [
        "Documents are stored in S3.",
        "Bedrock splits and embeds them.",
        "Vectors go into Aurora with pgvector.",
        "Claude 3 answers from the matching passages.",
      ],
    },
    selected: 2,
  },
  {
    slug: "rate-my-professor",
    name: "Rate My Professor",
    group: "built-once",
    meta: "2024, tested with 25 students",
    summary:
      "Students ask about professors in plain language and get answers drawn from student reviews. I also wrote up the GDPR problem it raised.",
    lead: "Students ask about professors in plain language and get answers drawn from student reviews. I also wrote up the GDPR problem it raised.",
    stack: ["Next.js", "TypeScript", "GPT-4", "Pinecone", "Prisma"],
    status: "Built December 2024. Not public.",
    myPart: "",
    links: [
      {
        label: "Source on GitHub",
        href: "https://github.com/9117KET/rate-my-professor",
      },
      { label: "Read how I built it", href: "/blog/rate_professor_journey" },
      { label: "Read the GDPR write-up", href: "/blog/rate-professor-legal" },
    ],
    problem: [
      "Students choosing between courses had no easy way to learn from each other about professors. The existing review system collected feedback once, at the end of the semester.",
    ],
    built: [
      "A chat interface where students ask about professors in plain language. Reviews are turned into vectors and stored in Pinecone, and GPT-4 answers from the matching reviews, streaming its reply.",
    ],
    result: [
      "Tested with 25 students.",
      "The project raised a GDPR problem, which I wrote up in a separate article.",
    ],
  },
  {
    slug: "paraquake",
    name: "ParaQuake",
    group: "built-once",
    meta: "Public repository",
    summary:
      "A parametric earthquake trigger and pricing model that uses USGS earthquake data.",
    lead: "A parametric earthquake trigger and pricing model that uses USGS earthquake data.",
    stack: ["Python", "LangGraph"],
    status: "Repository only",
    myPart: "",
    links: [
      {
        label: "Source on GitHub",
        href: "https://github.com/9117KET/paraquake",
      },
    ],
  },
];

export function projectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Every group, in order, with its projects in Work order. */
export function projectsByGroup(): Record<ProjectGroup, Project[]> {
  const groups: Record<ProjectGroup, Project[]> = {
    running: [],
    measured: [],
    "built-once": [],
  };
  for (const project of projects) groups[project.group].push(project);
  return groups;
}

/** The three projects on Home, in their order there. */
export function selectedProjects(): Project[] {
  return projects
    .filter((project) => project.selected !== undefined)
    .sort((a, b) => (a.selected ?? 0) - (b.selected ?? 0));
}
