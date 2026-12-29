import { Cpu, Layers, Sparkles, Zap } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const PILLARS = [
  { icon: Layers, label: "01 · Software & System Design", title: "Modular Systems Architecture", body: "Full-stack platforms from zero: React and TypeScript interfaces, Node.js/Express and Python APIs, dynamic CI/CD test registries and event-driven automation.", tags: ["HTML5 / CSS3 / JS", "React / TS", "Node / Express", "Python / C++ / SQL"] },
  { icon: Cpu, label: "02 · OS & Concurrency", title: "Race Conditions & Systems Rigor", body: "Operating-system fundamentals (concurrency, process isolation, locking, Linux and Docker runtime behavior) applied to expose timing defects sequential pipelines miss.", tags: ["Concurrency", "Linux", "Docker"] },
  { icon: Sparkles, label: "03 · AI Agents & ML Systems", title: "Agentic Orchestration & Evals", body: "Playwright MCP self-healing agents, LLM-as-a-Judge semantic gates, ChromaDB RAG evaluation and failure-history bug prediction, grounded in an AI & Data Science degree.", tags: ["MCP Agents", "RAG / ChromaDB", "LLM Evals"] },
  { icon: Zap, label: "04 · AI-Native Engineering", title: "Spec-Driven Agentic Delivery", body: "Claude Code, Cursor and Antigravity with explicit specs, automated verification loops and CI quality gates, to build meaningful systems faster.", tags: ["Claude Code", "Cursor", "Antigravity"] },
];

export function CapabilitiesMatrix() {
  return (
    <section id="capabilities" className="screen-only mx-auto max-w-7xl border-t border-hairline px-5 py-24 sm:px-8 sm:py-28">
      <SectionHeading
        eyebrow="01 / Engineering Capabilities"
        title={<>Built across the <em className="text-navy">full computer science</em> stack.</>}
        aside="My title says SDET. The practice spans system design, concurrency mechanics, AI/ML evaluation and full-stack delivery."
      />
      <div className="reveal-up grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((p, i) => (
          <article key={p.label} className="studio-card flex flex-col justify-between rounded-2xl border border-hairline bg-white p-6" data-snap="true" data-inspect={`PILLAR 0${i + 1}`}>
            <div>
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-navy/10 text-navy">
                <p.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-terracotta-ink">{p.label}</p>
              <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">{p.body}</p>
            </div>
            <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-hairline pt-4 font-mono text-[10px]">
              {p.tags.map((t) => <li key={t} className="rounded bg-stonebg px-2 py-0.5">{t}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
