import type { ReactNode } from "react";

interface Props {
  eyebrow: string;
  title: ReactNode;
  aside?: ReactNode;
  dark?: boolean;
}

export function SectionHeading({ eyebrow, title, aside, dark }: Props) {
  return (
    <div className="reveal-up mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
      <div>
        <span className={`font-mono text-xs font-semibold uppercase tracking-widest ${dark ? "text-terracotta-lit" : "text-terracotta-ink"}`}>{eyebrow}</span>
        <h2 className={`mt-2 font-serif text-4xl sm:text-5xl ${dark ? "text-stonebg" : "text-slateink"}`}>{title}</h2>
      </div>
      {aside && <div className={`max-w-md text-sm ${dark ? "text-stonebg/70" : "text-muted"}`}>{aside}</div>}
    </div>
  );
}
