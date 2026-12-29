import { useEffect, useRef } from "react";
import { ArrowDownRight, Copy, FileDown, Terminal } from "lucide-react";
import { METRICS, PROFILE, RESUME_FILE } from "../data/content";
import { asset } from "../lib/asset";
import { startLattice, startSculpture } from "../lib/heroScenes";

export function Hero3D({ onCopy }: { onCopy: (value: string, label: string) => void }) {
  const latticeRef = useRef<HTMLCanvasElement>(null);
  const sculptureRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stopLattice = startLattice(latticeRef.current!);
    const stopSculpture = startSculpture(sculptureRef.current!);
    return () => {
      stopLattice();
      stopSculpture();
    };
  }, []);

  return (
    <section id="top" className="screen-only swiss-grid relative flex min-h-screen items-center overflow-hidden pb-20 pt-24">
      <canvas ref={latticeRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
      <canvas ref={sculptureRef} className="pointer-events-none absolute inset-0 h-full w-full opacity-70" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 space-y-6 lg:col-span-7">
          <p className="inline-flex flex-wrap items-center gap-2.5 rounded border border-hairline bg-white px-3.5 py-1.5 font-mono text-[11px] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-alpine" aria-hidden="true" />
            <span className="font-semibold">{PROFILE.company}</span>
            <span className="font-medium text-navy">{PROFILE.relocation}</span>
          </p>

          <h1 className="font-serif text-[2.75rem] leading-[1.02] tracking-tight sm:text-6xl xl:text-[4.35rem]">
            Reliable <em className="text-navy">AI systems</em>,<br />
            resilient architecture,<br />
            autonomous <span className="text-terracotta">quality.</span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            I am <strong className="font-semibold text-slateink">{PROFILE.name}</strong>, a Software &amp; AI Systems Engineer and Test Automation Architect, currently SDET at{" "}
            <strong className="font-medium text-slateink">{PROFILE.company}</strong>. I build across system design, concurrency, AI agents and LLM evaluation, and ship quickly with{" "}
            <strong className="font-medium text-navy">Claude Code, Cursor and Antigravity</strong> behind strict verification gates.
          </p>

          <ul className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4">
            {METRICS.map((m) => (
              <li key={m.label} className="rounded-xl border border-hairline bg-white p-3.5 shadow-sm" data-snap="true" data-inspect={m.inspect}>
                <p className={`font-serif text-3xl leading-none ${m.tone}`}>{m.value}</p>
                <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">{m.label}</p>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center [&>*]:justify-center">
            <a href="#systems" className="magnetic-btn inline-flex items-center gap-2 rounded bg-navy px-6 py-3.5 text-sm font-medium text-stonebg shadow-sm hover:bg-terracotta-ink" data-inspect="VIEW CASE STUDIES">
              Explore Systems <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={asset(RESUME_FILE)} download className="magnetic-btn inline-flex items-center gap-2 rounded border border-navy/25 bg-white px-6 py-3.5 text-sm font-medium text-navy hover:border-navy" data-inspect="DOWNLOAD PDF">
              <FileDown className="h-4 w-4 text-terracotta" aria-hidden="true" /> Download Résumé
            </a>
            <a href="#console" className="magnetic-btn inline-flex items-center gap-2 rounded border border-hairline bg-white px-4 py-3.5 text-sm font-medium hover:border-navy" data-inspect="DEMO">
              <Terminal className="h-4 w-4 text-navy" aria-hidden="true" /> Run Console
            </a>
            <button type="button" onClick={() => onCopy(PROFILE.email, "Email address")} className="magnetic-btn inline-flex max-w-full items-center gap-2 rounded border border-hairline bg-white px-4 py-3.5 font-mono text-xs hover:border-navy" data-inspect="COPY EMAIL">
              <Copy className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" /> <span className="truncate">{PROFILE.email}</span>
            </button>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <figure className="portrait-frame w-full max-w-[405px] rounded-2xl border border-hairline bg-white p-3 shadow-xl shadow-navy/5" data-snap="true" data-inspect="EXECUTIVE PROFILE">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-carbon">
              <img src={asset("assets/hero_executive.jpg")} width={768} height={1024} alt="Yogaraj Ramakrishnan seated at a conference desk in a charcoal suit" className="portrait-img h-full w-full object-cover object-[center_20%]" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-carbon/85 to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between text-stonebg">
                <p>
                  <span className="block text-sm font-semibold leading-tight">{PROFILE.name}</span>
                  <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-wider text-stonebg/85">SWE · AI Systems · SDET</span>
                </p>
                <span className="rounded bg-alpine px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider">Global Mobility</span>
              </div>
            </div>
            <figcaption className="flex justify-between px-1.5 pb-1 pt-3 font-mono text-[10px] uppercase tracking-wider text-muted">
              <span>Bengaluru, IN · Open Worldwide</span>
              <span className="font-semibold text-navy">01 / 04</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
