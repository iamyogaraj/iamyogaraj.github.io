import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { SCENARIOS, type Tone } from "../data/content";
import { prefersReducedMotion } from "../lib/asset";
import { SectionHeading } from "./SectionHeading";

const TONE: Record<Tone, string> = {
  plain: "text-stonebg",
  dim: "text-stonebg/65",
  pass: "text-alpine-lit",
  fail: "text-terracotta-lit",
};

export function JarvisConsole() {
  const [index, setIndex] = useState(0);
  const [run, setRun] = useState(0);
  const [shown, setShown] = useState(0);
  const scenario = SCENARIOS[index];

  useEffect(() => {
    if (prefersReducedMotion()) {
      setShown(scenario.lines.length);
      return;
    }
    setShown(0);
    let count = 0;
    const timer = window.setInterval(() => {
      count += 1;
      setShown(count);
      if (count >= scenario.lines.length) window.clearInterval(timer);
    }, 190);
    return () => window.clearInterval(timer);
  }, [scenario, run]);

  return (
    <section id="console" className="screen-only mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
      <SectionHeading
        eyebrow="03 / Interactive Workbench"
        title={<>Systems &amp; <em className="text-terracotta">agent execution console.</em></>}
        aside="Illustrative replays of how each workflow behaves. Scripted for this page, not live production telemetry."
      />
      <div className="reveal-up grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-5">
          {SCENARIOS.map((s, i) => (
            <button key={s.id} type="button" aria-pressed={i === index} onClick={() => { setIndex(i); setRun((r) => r + 1); }}
              className={`rounded-xl border p-5 text-left ${i === index ? "border-navy bg-white shadow-sm" : "border-hairline bg-white/70 hover:bg-white"}`} data-snap="true" data-inspect={`RUN · ${s.tag}`}>
              <span className="mb-1 flex justify-between gap-2 font-mono text-[11px] font-semibold text-navy"><span>{s.code}</span><span>{s.tag}</span></span>
              <span className="block font-semibold">{s.name}</span>
              <span className="mt-1 block text-xs text-muted">{s.summary}</span>
            </button>
          ))}
        </div>

        <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl bg-carbon text-stonebg shadow-xl lg:col-span-7">
          <div className="flex items-center justify-between gap-3 border-b border-stonebg/10 bg-panel px-5 py-3.5">
            <span className="truncate font-mono text-xs text-stonebg/75">{scenario.prompt}</span>
            <button type="button" onClick={() => setRun((r) => r + 1)} className="flex shrink-0 items-center gap-1.5 rounded bg-stonebg/10 px-3 py-1 font-mono text-[11px] uppercase hover:bg-terracotta-ink" data-inspect="REPLAY">
              <RotateCcw className="h-3 w-3" aria-hidden="true" /> Re-run
            </button>
          </div>
          <div role="log" aria-label="Console output" className="min-h-[290px] flex-1 space-y-2.5 break-words p-6 font-mono text-xs leading-relaxed sm:text-[13px]">
            {scenario.lines.slice(0, shown).map((line, i) => (
              <p key={`${scenario.id}-${i}`} className={TONE[line.tone]}>
                {line.text}
                {i === scenario.lines.length - 1 && <span className="cursor-blink ml-1 inline-block h-4 w-2 bg-alpine align-middle" aria-hidden="true" />}
              </p>
            ))}
          </div>
          <dl className="grid grid-cols-3 gap-4 border-t border-stonebg/10 bg-panel px-6 py-4 font-mono text-xs">
            {scenario.metrics.map((m) => (
              <div key={m.label} className="min-w-0">
                <dt className="text-[10px] uppercase text-stonebg/65">{m.label}</dt>
                <dd className={`mt-0.5 break-words font-semibold sm:text-base ${TONE[m.tone]}`}>{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
