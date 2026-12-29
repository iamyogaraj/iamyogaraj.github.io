/** Single source of truth for resume facts (see CLAUDE.md §4). Shared by the UI and the API. */
export const PROFILE = {
  name: "Yogaraj Ramakrishnan",
  headline: "Software & AI Systems Engineer | Test Automation Architect",
  currentRole: "SDET / QA Automation Engineer",
  company: "Pibit.ai (YC '21)",
  location: "Bengaluru, India",
  relocation: "Open to Worldwide Relocation · EU/DACH · UK · US · APAC",
  email: "yogaraj.work@gmail.com",
  phone: "+91-6380539477",
  github: "https://github.com/iamyogaraj",
  linkedin: "https://linkedin.com/in/yogaraj-r",
} as const;

export const METRICS = [
  { value: "-45%", label: "Suite Runtime", tone: "text-navy", inspect: "IMPACT · RUNTIME" },
  { value: "500+", label: "Docs (-35% Effort)", tone: "text-terracotta", inspect: "IMPACT · AUDITS" },
  { value: "10k+", label: "Records (+20% Acc.)", tone: "text-alpine", inspect: "IMPACT · DATA" },
  { value: "8.08", label: "B.Tech AI & DS", tone: "text-slateink", inspect: "ACADEMIC · AI & DS" },
] as const;

export type ExperienceTag = "ai" | "infra" | "data";

export interface Role {
  company: string;
  title: string;
  period: string;
  place: string;
  badges: string[];
  items: { text: string; tags: ExperienceTag[] }[];
}

export const ROLES: Role[] = [
  {
    company: "Pibit.ai",
    title: "SDET / QA Automation Engineer",
    period: "Aug 2024 – Present",
    place: "Bengaluru, India",
    badges: ["YC '21", "CURRENT"],
    items: [
      { tags: ["infra"], text: "Built a test automation framework from scratch (TypeScript, Playwright, Page Object Model), cutting full suite runtime by 45%." },
      { tags: ["ai"], text: "Designed flow-based E2E suites covering full user journeys, orchestrated via AI agents for execution and triage." },
      { tags: ["infra"], text: "Added concurrency testing to expose race conditions and timing defects missed by sequential runs." },
      { tags: ["ai", "data"], text: "Built a bug prediction approach using historical test failures to flag high-risk areas before release." },
      { tags: ["ai", "infra"], text: "Created JARVIS, letting manual testers run automation without coding and receive plain-language results." },
      { tags: ["infra"], text: "Engineered dynamic suite routing with a test registry in GitHub Actions to run only the suites each PR needs." },
      { tags: ["ai"], text: "Built LLM-as-a-Judge quality gates that catch hallucination regressions in document extraction." },
      { tags: ["ai", "infra"], text: "Automated root-cause triage with n8n and Playwright traces, reporting directly to Slack and Jira." },
      { tags: ["data"], text: "Built a Python + RapidFuzz suite that audited 500+ documents, cutting manual verification effort by 35%." },
    ],
  },
  {
    company: "DesiCrew Solutions",
    title: "Data Quality Engineering Intern",
    period: "Dec 2023 – Apr 2024",
    place: "Remote",
    badges: [],
    items: [
      { tags: ["data"], text: "Built validation pipelines for 10,000+ records, improving data accuracy by 20%." },
      { tags: ["data"], text: "Wrote Python and Pandas anomaly-detection and schema validation checks." },
    ],
  },
];

export const EDUCATION = {
  degree: "B.Tech in Artificial Intelligence & Data Science",
  school: "Erode Sengunthar Engineering College, Tamil Nadu, India",
  period: "2020 – 2024",
  cgpa: "8.08",
} as const;

export const SKILLS = [
  { group: "Web & Application Stack", list: "HTML5, CSS3, JavaScript, TypeScript, React, Node.js, Express, REST APIs" },
  { group: "Systems, Languages & Data", list: "Python, C++, SQL, Pandas, RapidFuzz, Linux, Docker, OS Concurrency, System Design" },
  { group: "AI Agents, ML & Agentic Dev", list: "Playwright MCP, LLM-as-a-Judge, RAG (ChromaDB), Bug Prediction, n8n, Claude Code, Cursor, Antigravity" },
  { group: "Quality & CI/CD", list: "Playwright, PyTest, Page Object Model, GitHub Actions, Jira" },
] as const;

export interface CaseStudy {
  id: string;
  kicker: string;
  name: string;
  summary: string;
  title: string;
  constraint: string;
  architecture: string;
  tradeoff: string;
  result: string;
  stack: string[];
  metricLabel: string;
  metricValue: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "jarvis",
    kicker: "01 · INTERNAL PLATFORM",
    name: "JARVIS No-Code Runner",
    summary: "Zero-code automation execution + plain-language verdicts.",
    title: "JARVIS — No-Code Test Execution Engine",
    constraint: "Manual QA engineers depended on developers to trigger Playwright regression suites and interpret raw technical stack traces.",
    architecture: "A self-service orchestration layer wrapping flow-based Playwright suites with natural-language triggers and plain-language summaries.",
    tradeoff: "Curated high-signal user journeys over arbitrary ad-hoc script generation, to preserve deterministic reliability.",
    result: "Manual testers run end-to-end automation without writing code and get a plain-language result.",
    stack: ["TypeScript", "Playwright", "AI Agents", "Page Object Model"],
    metricLabel: "CODE REQUIRED",
    metricValue: "0 Lines",
  },
  {
    id: "routing",
    kicker: "02 · SYSTEM DESIGN & OS",
    name: "Dynamic PR Registry & Concurrency",
    summary: "PR-scoped CI routing + parallel race-condition harness.",
    title: "Dynamic PR Registry & Concurrency Harness",
    constraint: "Monolithic CI runs slowed pull-request feedback, while sequential execution masked concurrency race conditions.",
    architecture: "A test registry in GitHub Actions routes each PR to the suites it needs, paired with parallel tests that target shared state.",
    tradeoff: "Explicit module-to-suite mappings instead of probabilistic test selection, to avoid silent coverage drops.",
    result: "Each PR runs only what it needs; timing defects surface before production. The wider framework cut full suite runtime by 45%.",
    stack: ["GitHub Actions", "TypeScript", "Concurrency Testing", "Linux", "Docker"],
    metricLabel: "FRAMEWORK RUNTIME",
    metricValue: "-45%",
  },
  {
    id: "mcp",
    kicker: "03 · AGENTIC AI",
    name: "Agentic Test Engine",
    summary: "Playwright MCP self-healing + trace-to-bug service.",
    title: "Agentic Test Engine — Self-Healing & Trace-to-Bug",
    constraint: "UI refactors break brittle selectors, and reading Playwright traces by hand to file bugs is slow.",
    architecture: "Playwright MCP agents read the live accessibility tree to heal selectors; LLM APIs turn traces into structured bug reports.",
    tradeoff: "Healing is constrained to semantic roles, and patches stay visible for review rather than silently rewriting specs.",
    result: "A self-healing and trace-to-bug service that shortens the path from failure to actionable report.",
    stack: ["Playwright MCP", "LLM APIs", "Trace Analysis", "TypeScript"],
    metricLabel: "TRIAGE PIPELINE",
    metricValue: "Automated",
  },
  {
    id: "rag",
    kicker: "04 · ML & LLM QUALITY",
    name: "RAG Validation Engine",
    summary: "PyTest + ChromaDB retrieval validation.",
    title: "RAG Validation Engine",
    constraint: "Non-deterministic LLM pipelines can regress silently: a fluent answer is not the same as a grounded one.",
    architecture: "PyTest suites in Python validate retrieval against a ChromaDB store, so answer quality is checked like any other build artifact.",
    tradeoff: "Cheap deterministic checks run first; model-based judgement is reserved for what they cannot decide, keeping cost predictable.",
    result: "Retrieval quality becomes a repeatable test. The same discipline underpins the LLM-as-a-Judge gates built at Pibit.ai.",
    stack: ["Python", "PyTest", "ChromaDB", "RAG Evaluation"],
    metricLabel: "QUALITY GATE",
    metricValue: "Repeatable",
  },
];

export type Tone = "plain" | "dim" | "pass" | "fail";

export interface Scenario {
  id: string;
  code: string;
  tag: string;
  name: string;
  summary: string;
  prompt: string;
  lines: { tone: Tone; text: string }[];
  metrics: { label: string; value: string; tone: Tone }[];
}

/** Illustrative replays of each workflow's shape. They are not live or recorded production logs. */
export const SCENARIOS: Scenario[] = [
  {
    id: "jarvis",
    code: "01 · NO-CODE PLATFORM",
    tag: "JARVIS",
    name: "Plain-Language E2E Execution",
    summary: "Manual QA triggers flow-based Playwright suites with zero code.",
    prompt: "jarvis-runner ~ %",
    lines: [
      { tone: "plain", text: '$ jarvis run "Verify the document intake journey"' },
      { tone: "dim", text: "[JARVIS] Mapping plain-language request to a Playwright POM suite..." },
      { tone: "pass", text: "[REGISTRY] Impacted suites selected." },
      { tone: "dim", text: "[EXEC] Running flow-based user journeys..." },
      { tone: "pass", text: "[PASS] Journeys verified." },
      { tone: "plain", text: "[VERDICT] Plain-language report sent to the QA team." },
    ],
    metrics: [
      { label: "Code needed", value: "0 LINES", tone: "plain" },
      { label: "Report", value: "PLAIN", tone: "plain" },
      { label: "Status", value: "VERIFIED", tone: "pass" },
    ],
  },
  {
    id: "concurrency",
    code: "02 · OS & CONCURRENCY",
    tag: "RACE HARNESS",
    name: "Parallel Timing Defect Detection",
    summary: "Parallel runs expose collisions that sequential runs miss.",
    prompt: "concurrency-harness ~ %",
    lines: [
      { tone: "fail", text: "$ npx playwright test --workers=4 --grep @concurrency" },
      { tone: "dim", text: "[SYNC] Firing parallel state-mutating requests at one record..." },
      { tone: "fail", text: "[RACE] Duplicate write slipped past a sequential-only guard." },
      { tone: "plain", text: "[PREDICT] Failure history marks this module high-risk." },
      { tone: "pass", text: "[TRIAGE] Trace packaged for Slack and Jira." },
    ],
    metrics: [
      { label: "Race defect", value: "DETECTED", tone: "fail" },
      { label: "Sequential", value: "MISSED", tone: "dim" },
      { label: "Risk gate", value: "PRE-RELEASE", tone: "pass" },
    ],
  },
  {
    id: "llmjudge",
    code: "03 · AI / ML EVALUATION",
    tag: "LLM-AS-A-JUDGE",
    name: "Document Extraction Quality Gate",
    summary: "Deterministic matching first, semantic judgement second.",
    prompt: "eval-gate ~ %",
    lines: [
      { tone: "plain", text: "$ pytest evals/ --judge=semantic" },
      { tone: "dim", text: "[MATCH] RapidFuzz compares extracted fields with source documents..." },
      { tone: "dim", text: "[JUDGE] LLM-as-a-Judge reviews the ambiguous cases..." },
      { tone: "fail", text: "[GATE] Unsupported value detected. Build blocked." },
      { tone: "pass", text: "[REPORT] Evidence attached for human review." },
    ],
    metrics: [
      { label: "Docs audited", value: "500+", tone: "plain" },
      { label: "Manual effort", value: "-35%", tone: "pass" },
      { label: "Hallucination", value: "BLOCKED", tone: "fail" },
    ],
  },
  {
    id: "selfheal",
    code: "04 · AGENTIC TRIAGE",
    tag: "PLAYWRIGHT MCP",
    name: "Self-Healing Selectors & Triage",
    summary: "Heals brittle selectors and dispatches traces.",
    prompt: "mcp-agent ~ %",
    lines: [
      { tone: "plain", text: "$ mcp-agent watch --triage=n8n" },
      { tone: "fail", text: '[FAIL] [data-testid="submit"] no longer matches after a UI refactor.' },
      { tone: "pass", text: '[MCP] Accessibility tree read: healed to role=button[name="Submit"].' },
      { tone: "dim", text: "[N8N] Converting Playwright trace into a root-cause report..." },
      { tone: "pass", text: "[DELIVERED] Summary and trace posted to Slack and Jira." },
    ],
    metrics: [
      { label: "Selector", value: "HEALED", tone: "pass" },
      { label: "Triage", value: "N8N + JIRA", tone: "plain" },
      { label: "Review", value: "HUMAN", tone: "plain" },
    ],
  },
];

export const RESUME_FILE = "Yogaraj_Ramakrishnan_Resume.pdf";

/** Recruiter shortcut: target role mapped to evidence already listed above. */
export const ROLE_FIT = [
  { role: "Software Engineer", proof: "Built JARVIS and a TypeScript automation framework from scratch; React, Node.js, Express, Python.", href: "#systems" },
  { role: "AI Systems Engineer", proof: "LLM-as-a-Judge quality gates, Playwright MCP agents, RAG validation with ChromaDB.", href: "#console" },
  { role: "SDET / Quality Architect", proof: "-45% suite runtime, concurrency testing, PR-scoped CI routing in GitHub Actions.", href: "#experience" },
] as const;
