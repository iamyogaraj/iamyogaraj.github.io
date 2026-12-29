import { useState, type KeyboardEvent } from "react";
import { Github } from "lucide-react";
import { CASE_STUDIES, PROFILE } from "../data/content";
import { SectionHeading } from "./SectionHeading";

export function SystemsCaseStudies() {
  const [index, setIndex] = useState(0);
  const study = CASE_STUDIES[index];

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (index + step + CASE_STUDIES.length) % CASE_STUDIES.length;
    setIndex(next);
    document.getElementById(`tab-${CASE_STUDIES[next].id}`)?.focus();
  };

  const blocks = [
    ["01 · CONSTRAINT", study.constraint, "text-stonebg/70"],
    ["02 · ARCHITECTURE", study.architecture, "text-terracotta-lit"],
    ["03 · TRADE-OFFS", study.tradeoff, "text-stonebg/70"],
    ["04 · VERIFIED RESULT", study.result, "text-alpine-lit"],
  ] as const;

  return (
    <section id="systems" className="screen-only swiss-grid-dark bg-carbon py-24 text-stonebg sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          dark
          eyebrow="02 / Systems & Architecture"
          title={<>Production systems, framed by <em className="text-stonebg/75">architectural trade-offs.</em></>}
          aside={
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="magnetic-btn inline-flex items-center gap-2 rounded border border-stonebg/25 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-stonebg hover:border-terracotta" data-inspect="GITHUB REPOS">
              <Github className="h-4 w-4" aria-hidden="true" /> github.com/iamyogaraj
            </a>
          }
        />

        <div className="reveal-up mb-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="System architecture case studies" onKeyDown={onKeyDown}>
          {CASE_STUDIES.map((s, i) => (
            <button key={s.id} id={`tab-${s.id}`} type="button" role="tab" aria-selected={i === index} aria-controls="case-panel" tabIndex={i === index ? 0 : -1} onClick={() => setIndex(i)}
              className={`rounded-xl border p-5 text-left ${i === index ? "border-terracotta bg-panel" : "border-stonebg/15 bg-panel/60 hover:border-stonebg/40"}`} data-snap="true" data-inspect={`SYSTEM 0${i + 1}`}>
              <span className={`mb-1.5 block font-mono text-[10px] uppercase tracking-widest ${i === index ? "text-terracotta-lit" : "text-stonebg/65"}`}>{s.kicker}</span>
              <span className="block font-semibold">{s.name}</span>
              <span className="mt-1 block text-xs text-stonebg/65">{s.summary}</span>
            </button>
          ))}
        </div>

        <div id="case-panel" role="tabpanel" aria-labelledby={`tab-${study.id}`} tabIndex={0} className="studio-card studio-card-dark reveal-up grid grid-cols-1 gap-8 rounded-2xl border border-stonebg/15 bg-panel p-6 sm:p-9 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <h3 className="font-serif text-3xl sm:text-4xl">{study.title}</h3>
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {blocks.map(([label, text, tone]) => (
                <div key={label} className="rounded-xl border border-stonebg/10 bg-carbon/65 p-4">
                  <dt className={`font-mono text-[10px] font-semibold uppercase tracking-widest ${tone}`}>{label}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-stonebg/85">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="space-y-5 self-start rounded-xl border border-stonebg/10 bg-carbon/85 p-6 lg:col-span-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-stonebg/65">{study.metricLabel}</p>
              <p className="mt-1 font-serif text-4xl">{study.metricValue}</p>
            </div>
            <div className="border-t border-stonebg/10 pt-4">
              <p className="mb-2.5 font-mono text-[10px] uppercase tracking-widest text-stonebg/65">System stack</p>
              <ul className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                {study.stack.map((t) => <li key={t} className="rounded border border-stonebg/10 bg-stonebg/5 px-2.5 py-1 text-stonebg/85">{t}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
