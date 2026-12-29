import { CASE_STUDIES, EDUCATION, PROFILE, ROLES, SKILLS } from "../data/content";

const H = "mb-1.5 mt-4 border-b border-hairline pb-1 font-mono text-[9pt] font-semibold uppercase tracking-widest text-navy";

/** The one-click PDF résumé: rendered only for print. */
export function PrintDossier() {
  return (
    <div className="print-only text-[9.5pt] leading-snug" data-testid="dossier">
      <h1 className="font-serif text-[24pt] leading-none">{PROFILE.name}</h1>
      <p className="mt-1 font-semibold">{PROFILE.headline}</p>
      <p>{PROFILE.location} · {PROFILE.relocation}</p>
      <p>{PROFILE.email} · {PROFILE.phone} · {PROFILE.linkedin.replace("https://", "")} · {PROFILE.github.replace("https://", "")}</p>

      <h2 className={H}>Experience</h2>
      {ROLES.map((r) => (
        <div key={r.company} className="mb-2">
          <p className="font-semibold">{r.title} — {r.company}{r.badges.includes("YC '21") ? " (YC '21)" : ""} <span className="font-normal">· {r.period} · {r.place}</span></p>
          <ul className="list-disc pl-4">{r.items.map((i) => <li key={i.text}>{i.text}</li>)}</ul>
        </div>
      ))}

      <h2 className={H}>Selected Systems</h2>
      {CASE_STUDIES.map((c) => (
        <p key={c.id} className="mb-1 break-inside-avoid"><strong>{c.title}.</strong> {c.architecture} <em>Stack: {c.stack.join(", ")}.</em></p>
      ))}

      <h2 className={H}>Technical Skills</h2>
      {SKILLS.map((s) => <p key={s.group}><strong>{s.group}:</strong> {s.list}</p>)}

      <h2 className={H}>Education</h2>
      <p><strong>{EDUCATION.degree}</strong> — {EDUCATION.school} · {EDUCATION.period} · CGPA {EDUCATION.cgpa}</p>
    </div>
  );
}
