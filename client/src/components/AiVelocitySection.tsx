import { SectionHeading } from "./SectionHeading";

const TOOLS = [
  ["01 · AGENTIC CLI", "Claude Code", "Multi-file refactoring, test synthesis and terminal-driven root-cause debugging."],
  ["02 · AI-NATIVE IDE", "Cursor", "Context-aware design iteration, TypeScript/Python prototyping and tight review loops."],
  ["03 · ORCHESTRATION", "Antigravity", "Parallel agent workflows for planning, verification and delivery."],
];

const LOOP = [
  ["01 · Spec", "Constraints and acceptance checks written first"],
  ["02 · Build", "Agent-assisted implementation, human-owned design"],
  ["03 · Verify", "Typecheck · Playwright · PyTest · LLM-as-a-Judge"],
];

export function AiVelocitySection() {
  return (
    <section id="ai-workflow" className="screen-only mx-auto max-w-7xl border-t border-hairline px-5 py-24 sm:px-8 sm:py-28">
      <SectionHeading
        eyebrow="04 / AI-Native Engineering Velocity"
        title={<>Spec-driven delivery with <em className="text-navy">AI coding agents.</em></>}
        aside="AI tools multiply output only when paired with computer science fundamentals and strict verification gates. Velocity never gets to skip review."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="reveal-up grid content-start gap-4 sm:grid-cols-3 lg:col-span-7">
          {TOOLS.map(([kicker, name, body]) => (
            <article key={name} className="studio-card rounded-xl border border-hairline bg-white p-5" data-snap="true" data-inspect={`TOOL · ${name.toUpperCase()}`}>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-terracotta-ink">{kicker}</p>
              <h3 className="mt-1.5 font-semibold">{name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{body}</p>
            </article>
          ))}
        </div>
        <div className="reveal-up space-y-4 rounded-2xl bg-carbon p-7 text-stonebg shadow-xl lg:col-span-5">
          <p className="flex justify-between border-b border-stonebg/10 pb-4 font-mono text-[11px] uppercase tracking-widest">
            <span className="font-semibold text-terracotta-lit">Engineering Loop</span>
            <span>No vibe-coding</span>
          </p>
          <ol className="space-y-3 font-mono text-xs">
            {LOOP.map(([step, text]) => (
              <li key={step} className="rounded-xl border border-stonebg/10 bg-panel p-3.5">
                <p className="text-[10px] uppercase text-stonebg/65">{step}</p>
                <p className="mt-1">{text}</p>
              </li>
            ))}
          </ol>
          <p className="border-t border-stonebg/10 pt-3 text-xs italic text-stonebg/70">“Because ‘it works on my machine’ is a punchline, not an SLA.”</p>
        </div>
      </div>
    </section>
  );
}
