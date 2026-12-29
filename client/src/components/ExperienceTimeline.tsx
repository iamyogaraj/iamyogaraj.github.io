import { useState } from "react";
import { EDUCATION, ROLES, SKILLS, type ExperienceTag } from "../data/content";
import { SectionHeading } from "./SectionHeading";

const FILTERS: [ExperienceTag | "all", string][] = [
  ["all", "All"],
  ["ai", "AI & ML"],
  ["infra", "Systems & OS"],
  ["data", "Data Quality"],
];

export function ExperienceTimeline() {
  const [filter, setFilter] = useState<ExperienceTag | "all">("all");

  return (
    <section id="experience" className="screen-only mx-auto max-w-7xl border-t border-hairline px-5 py-24 sm:px-8 sm:py-28">
      <SectionHeading
        eyebrow="05 / Experience & Foundations"
        title={<>Verified production <em className="text-terracotta">track record.</em></>}
        aside={
          <div className="flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-wider" role="group" aria-label="Filter experience">
            {FILTERS.map(([id, label]) => (
              <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}
                className={`rounded px-3.5 py-2 ${filter === id ? "bg-navy text-stonebg" : "border border-hairline bg-white text-slateink hover:border-navy"}`} data-inspect={`FILTER · ${label.toUpperCase()}`}>
                {label}
              </button>
            ))}
          </div>
        }
      />
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="space-y-7 lg:col-span-8">
          {ROLES.map((role) => {
            const items = role.items.filter((i) => filter === "all" || i.tags.includes(filter));
            if (!items.length) return null;
            return (
              <article key={role.company} className="rounded-2xl border border-hairline bg-white p-6 shadow-sm sm:p-9">
                <div className="flex flex-col justify-between gap-3 border-b border-hairline pb-5 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-serif text-3xl">{role.company}</h3>
                      {role.badges.map((b) => <span key={b} className="rounded bg-navy/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-navy">{b}</span>)}
                    </div>
                    <p className="mt-1 text-sm font-semibold text-navy sm:text-base">{role.title}</p>
                  </div>
                  <p className="font-mono text-xs text-muted sm:text-right">
                    <span className="block font-semibold text-slateink">{role.period}</span>
                    {role.place}
                  </p>
                </div>
                <ul className="mt-6 grid grid-cols-1 gap-3.5 text-sm leading-relaxed md:grid-cols-2">
                  {items.map((item, i) => (
                    <li key={item.text} className="flex gap-2.5 rounded-xl border border-hairline bg-stonebg p-3.5">
                      <span className="mt-0.5 font-mono text-xs font-semibold text-navy">{String(i + 1).padStart(2, "0")}</span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="space-y-6 lg:col-span-4">
          <div className="space-y-3 rounded-2xl border border-hairline bg-white p-6 shadow-sm" data-snap="true" data-inspect="EDUCATION">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-terracotta-ink">Academic Foundation</p>
            <h3 className="font-semibold leading-snug">{EDUCATION.degree}</h3>
            <p className="text-xs text-muted">{EDUCATION.school}</p>
            <p className="flex justify-between border-t border-hairline pt-3 font-mono text-xs">
              <span className="text-muted">{EDUCATION.period}</span>
              <span className="font-semibold text-alpine">CGPA: {EDUCATION.cgpa}</span>
            </p>
          </div>
          <div className="space-y-4 rounded-2xl bg-carbon p-6 text-stonebg" data-snap="true" data-inspect="FULL-STACK MATRIX">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-terracotta-lit">Full-Stack Technical Arsenal</p>
            <dl className="space-y-3.5 text-xs">
              {SKILLS.map((s) => (
                <div key={s.group}>
                  <dt className="font-mono text-[10px] uppercase text-stonebg/65">{s.group}</dt>
                  <dd className="mt-0.5">{s.list}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
