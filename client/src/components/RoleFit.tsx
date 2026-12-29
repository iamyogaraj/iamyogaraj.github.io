import { ArrowUpRight } from "lucide-react";
import { ROLE_FIT } from "../data/content";

export function RoleFit() {
  return (
    <section aria-labelledby="role-fit" className="screen-only border-y border-hairline bg-white">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <h2 id="role-fit" className="font-mono text-xs font-semibold uppercase tracking-widest text-terracotta-ink">Hiring for one of these?</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {ROLE_FIT.map((r) => (
            <li key={r.role}>
              <a href={r.href} className="block h-full rounded-xl border border-hairline bg-stonebg p-5 hover:border-navy" data-snap="true" data-inspect="SEE EVIDENCE">
                <span className="flex items-center justify-between gap-2 font-serif text-2xl">
                  {r.role} <ArrowUpRight className="h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                </span>
                <span className="mt-2 block text-sm text-muted">{r.proof}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
