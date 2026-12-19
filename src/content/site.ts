/**
 * All site content lives in this one file.
 * Edit the text here and the whole site updates. Every fact comes from Radha's resume.
 */

export const site = {
  url: "https://radha-portfolio.vercel.app", // change to your real domain after deploying
  name: "Mydukuri Radha Komalidevi",
  shortName: "Radha Komalidevi",
  initials: "RK",
  role: "Software Engineer, Generative AI and Agentic AI",
  location: "Hyderabad, India",
  email: "mrkomalidevi03@gmail.com",
  resume: "/Radha_Komalidevi_Resume.pdf",
  status: "Open to AI Engineer roles",
  links: {
    linkedin: "https://www.linkedin.com/in/radha-komalidevi-m-11280722b/",
    github: "https://github.com/komali03",
    leetcode: "https://leetcode.com/u/radha_komali_03/",
  },
  seo: {
    title: "Radha Komalidevi · AI Engineer building RAG and multi-agent systems",
    description:
      "Software Engineer specializing in Generative AI, Agentic AI and enterprise search. Production RAG pipelines, ontology-driven multi-agent platforms and LLM evaluation services.",
  },
};

export const hero = {
  greeting: "Hi, I'm Radha.",
  headline: "I build RAG and multi‑agent systems that hold up in production.",
  intro:
    "Software Engineer working across Generative AI, Agentic AI, enterprise search and backend engineering. Most recently at LTM, on enterprise knowledge retrieval, agent orchestration and LLM evaluation.",
  proof: [
    { value: "75%", label: "less indexing time on an enterprise RAG pipeline" },
    { value: "91%", label: "fewer LLM calls in a structured-data QA system" },
    { value: "5.9×", label: "faster processing on 100K-row datasets" },
    { value: "2nd", label: "and 3rd company-wide on the LTIMindtree AI Leaderboard" },
  ],
};

/** The hero map: KLAV, her supervisor agent and its five specialist agents. */
export const agentMap = {
  title: "KLAV · agentic cybersecurity system",
  supervisor: {
    id: "klav",
    label: "KLAV",
    detail: "Supervisor agent. Routes each case to the right specialist, scores confidence and sends uncertain cases down a recheck path.",
  },
  agents: [
    { id: "phishing", label: "Phishing", detail: "Specialist agent with its own Agentic RAG pipeline for phishing threats." },
    { id: "malware", label: "Malware", detail: "Specialist agent with its own Agentic RAG pipeline for malware threats." },
    { id: "network", label: "Network", detail: "Specialist agent with its own Agentic RAG pipeline for network attacks." },
    { id: "datatheft", label: "Data theft", detail: "Specialist agent with its own Agentic RAG pipeline for data theft." },
    { id: "applayer", label: "App layer", detail: "Specialist agent with its own Agentic RAG pipeline for application-layer attacks." },
  ],
  footnote: "2nd place, company-wide hackathon · LangChain, MCP tools, BlueVerse",
};

export const about = {
  paragraphs: [
    "I'm a Software Engineer who builds the retrieval, orchestration and evaluation layers that make AI useful inside an enterprise. At LTM I worked on ServiceNow knowledge ingestion for RAG, an Excel question-answering pipeline, a DeepEval evaluation service, and OGI, an ontology-driven agentic platform for SDLC workflows.",
    "Much of my impact came from engineering details: deterministic IDs, retries and circuit breakers, batched LLM calls and cleaner message routing.",
  ],
  education: {
    school: "VIT-AP University",
    degree: "B.Tech in Computer Science and Engineering, specialization in AI and ML",
    years: "2021–2025",
    score: "CGPA 8.62/10",
  },
  achievements: [
    "Ranked 2nd & 3rd company-wide on the LTIMindtree AI Leaderboard, Nov 2025–Feb 2026",
    "2nd place in the company-wide Game of Agents Hackathon with KLAV, among 150+ teams and 400+ participants, 2025",
    "Selected for Innomatics' Advanced GenAI Internship from 14,000 applicants, with a Letter of Recommendation",
    "AIR 147 among 140,000 candidates in CodeKaze 2024 by Coding Ninjas",
    "250+ LeetCode problems solved in Java, and a 5-star HackerRank rating",
    "JEE Main 94.58 percentile, AIR 48K among 620,000 candidates, 2021",
  ],
};

export type Role = {
  company: string;
  title: string;
  period: string;
  location?: string;
  summary: string;
  workstreams: { name: string; points: string[] }[];
};

export const experience: Role[] = [
  {
    company: "LTM (formerly LTIMindtree)",
    title: "Software Engineer",
    period: "Jun 2025 – Dec 2026",
    summary: "Enterprise AI platforms: knowledge ingestion for RAG, structured-data QA, LLM evaluation and agent orchestration.",
    workstreams: [
      {
        name: "iRun Platform",
        points: [
          "Designed and maintained ServiceNow KB ingestion for historical and real-time sync with Kafka and Dapr.",
          "Built the OpenSearch pipeline that normalizes, chunks, enriches, embeds and indexes KB articles.",
          "Cut indexing time by 75% and raised ingestion reliability by 80% with async bulk, multi-index processing.",
          "Reduced cross-service message interference by 80% by redesigning Kafka consumer routing.",
        ],
      },
      {
        name: "Enterprise Structured Data QA",
        points: [
          "Turned Excel workbooks into searchable knowledge with hybrid vector and BM25 retrieval.",
          "Cut embedding calls by up to 80% and total LLM calls by up to 91%.",
          "Reached up to 5.9× faster processing on 100K-row datasets with streaming statistics and sampling.",
        ],
      },
      {
        name: "Knowledge Fabric Evaluation Service",
        points: ["Built a DeepEval REST microservice with 8 GenAI evaluation metrics and automated metric selection."],
      },
      {
        name: "Organizational General Intelligence (OGI)",
        points: [
          "Core contributor to an ontology-driven Agentic AI platform for SDLC workflows.",
          "Designed ArangoDB ontologies and REST APIs with graph checks that prevent cyclic execution paths.",
          "Built ReAct creator agents for features, user stories and code, with matching MCP tools.",
        ],
      },
    ],
  },
  {
    company: "Innomatics Research Labs",
    title: "Data Science with Generative AI Intern",
    period: "Jan 2025 – Mar 2025",
    summary: "LangChain applications, selected from 14,000 applicants.",
    workstreams: [
      {
        name: "LangChain applications",
        points: [
          "Built a multi-turn conversational RAG chatbot, an AI travel planner and an AI code reviewer.",
          "Built a RAG system that identifies movies and TV series from dialogue snippets.",
        ],
      },
    ],
  },
  {
    company: "SmartInternz",
    title: "AI/ML Intern",
    period: "Aug 2023 – Nov 2023",
    summary: "Machine learning for healthcare.",
    workstreams: [
      {
        name: "Fetal Health Monitoring",
        points: ["Built a fetal health monitoring system with 95% accuracy, focused on reducing type II errors."],
      },
    ],
  },
];

export type CaseStudy = {
  id: string;
  name: string;
  context: string;
  tags: string[];
  problem: string;
  approach: string[];
  impact: { value: string; label: string }[];
  note?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "irun",
    name: "Knowledge ingestion for RAG",
    context: "iRun Platform · LTM",
    tags: ["Kafka", "Dapr", "OpenSearch", "BGE-M3", "PostgreSQL"],
    problem:
      "ServiceNow knowledge articles, historical and real-time, had to become reliable, searchable input for semantic search and RAG.",
    approach: [
      "Kafka and Dapr workflows for historical and real-time article sync.",
      "An OpenSearch pipeline to normalize, chunk, enrich, embed and index, covering FAQ, HOWTO, Known Error and standard templates.",
      "Async bulk and multi-index processing with deterministic IDs, retries and circuit breakers.",
      "BGE-M3 embeddings and connector-based metadata traceability across OpenSearch and PostgreSQL.",
    ],
    impact: [
      { value: "75%", label: "less indexing time" },
      { value: "80%", label: "better ingestion reliability" },
      { value: "50%", label: "less troubleshooting time" },
      { value: "100%", label: "coverage of supported schemas" },
    ],
  },
  {
    id: "sdqa",
    name: "Question answering over Excel data",
    context: "Enterprise Structured Data QA · LTM",
    tags: ["Doc2Text", "OpenSearch", "BM25 + vector", "PostgreSQL", "LLM SQL"],
    problem: "Answering business questions from Excel workbooks meant finding the right tables and columns, then turning large SQL results into short, clear answers.",
    approach: [
      "Workbooks turned into searchable knowledge assets with Doc2Text, OpenSearch and PostgreSQL.",
      "Hybrid vector and BM25 retrieval with schema-aware filtering to find the right tables and columns.",
      "Batched embeddings, and SQL for all relevant top-K tables generated in a single LLM call, with validation and execution-safety controls.",
      "10K+ rows summarized in ML code batches, then condensed by the LLM into business-friendly answers.",
    ],
    impact: [
      { value: "91%", label: "fewer LLM calls" },
      { value: "80%", label: "fewer embedding calls" },
      { value: "5.9×", label: "faster on 100K-row datasets" },
    ],
  },
  {
    id: "klav",
    name: "KLAV, agentic cybersecurity",
    context: "Hackathon project · 2nd place",
    tags: ["Multi-agent", "Agentic RAG", "LangChain", "MCP tools", "BlueVerse"],
    problem: "Users facing phishing, malware, network, data-theft and application-layer threats needed one place to detect, understand and respond.",
    approach: [
      "Led the build of a supervisor agent coordinating 5 specialist security agents.",
      "5 Agentic RAG pipelines with dynamic routing and explainable recommendations.",
      "Confidence scoring that sends uncertain cases through a recheck path before the user acts.",
      "Multilingual responses with 4 guided actions: Proceed, Ignore, Learn more and Recheck.",
    ],
    impact: [
      { value: "2nd", label: "place among 150+ teams" },
      { value: "5", label: "specialist agents" },
      { value: "4", label: "automated response stages" },
    ],
    note: "Built on a company laptop, so there is no public repository.",
  },
  {
    id: "ogi",
    name: "OGI, ontology-driven agents",
    context: "OGI · LTM · core contributor",
    tags: ["ArangoDB", "ReAct agents", "MCP", "REST APIs", "Graphs"],
    problem: "SDLC workflows needed multi-agent orchestration that stays deterministic and never loops.",
    approach: [
      "Ontology structures in ArangoDB for entities, relationships, execution dependencies and allowed workflow paths.",
      "REST APIs for ontology CRUD and workflow validation, with graph checks that prevent cyclic execution.",
      "ReAct creator agents for features, user stories and code, with matching MCP tools.",
      "Research and proofs of concept on Context Graph architectures.",
    ],
    impact: [
      { value: "3", label: "kinds of ReAct creator agent" },
    ],
  },
  {
    id: "eval",
    name: "LLM evaluation service",
    context: "Knowledge Fabric APIs · LTM",
    tags: ["DeepEval", "REST", "Microservices"],
    problem: "Quality benchmarking across the Knowledge Fabric APIs needed one standard service.",
    approach: ["A DeepEval-based REST microservice with automated metric selection, input validation and KQS response extraction."],
    impact: [{ value: "8", label: "GenAI evaluation metrics" }],
  },
];

/** Public projects on GitHub. Add a repo link to each one when ready. */
export const sideProjects = [
  { name: "Movie and series finder", detail: "RAG that names a movie or TV series from a dialogue snippet, using embeddings and vector search.", href: site.links.github },
  { name: "AI code reviewer", detail: "LangChain app that reviews code with an LLM.", href: site.links.github },
  { name: "AI travel planner", detail: "LangChain app that plans trips with an LLM.", href: site.links.github },
  { name: "Fetal health monitoring", detail: "ML and DL models at 95% accuracy, tuned to cut type II errors.", href: site.links.github },
];

export const skills = [
  { group: "Agentic AI & GenAI", items: ["Agentic AI", "Multi-agent systems", "LangChain", "RAG", "LLMs", "MCP tools", "Prompt engineering", "DeepEval"] },
  { group: "Search & data", items: ["OpenSearch", "Vector search", "Hybrid retrieval", "PostgreSQL", "MySQL", "ArangoDB", "SQL optimization"] },
  { group: "Backend & messaging", items: ["REST APIs", "FastAPI", "Microservices", "Kafka", "Dapr", "CRUD systems"] },
  { group: "Languages & CS", items: ["Python", "Java", "SQL", "Data structures & algorithms", "OOP", "Design patterns", "LLD", "DBMS"] },
  { group: "AI/ML", items: ["Machine learning", "Deep learning", "NLP", "Vector embeddings"] },
  { group: "Tools", items: ["Git", "Postman"] },
];

export const certifications = [
  { name: "Microsoft Certified: Azure AI Fundamentals (AI-900)", date: "Sep 2025" },
  { name: "Google Cloud Skills Boost: Build Search and Recommendation Applications with AI", date: "Nov 2025" },
  { name: "Innomatics Advanced GenAI Internship Certificate and Letter of Recommendation", date: "Mar 2025" },
  { name: "SmartInternz AI/ML Internship Certificate of Completion and Merit", date: "Nov 2023" },
  { name: "Teachnook Advanced Python and AI Internship Certificate", date: "Feb 2023" },
];

export const nav = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
