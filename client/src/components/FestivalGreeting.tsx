import { useState, type CSSProperties } from "react";
import { X } from "lucide-react";
import { festivalOn } from "../lib/festivals";

/** `?date=YYYY-MM-DD` previews any day. */
function visitDate(): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(new URLSearchParams(window.location.search).get("date") ?? "");
  return match ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])) : new Date();
}

export function FestivalGreeting() {
  const [festival] = useState(() => festivalOn(visitDate()));
  const [closed, setClosed] = useState(false);
  if (!festival || closed) return null;
  const icons = [...new Intl.Segmenter().segment(festival.icons)].map((s) => s.segment);

  return (
    <div className="screen-only">
      <div className="festival-rain" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => (
          <span key={i} style={{ left: `${(i * 37) % 97}%`, animationDelay: `${(i % 8) * 0.45}s`, fontSize: `${14 + (i % 4) * 5}px` } as CSSProperties}>
            {icons[i % icons.length]}
          </span>
        ))}
      </div>
      <aside aria-label="Festival greeting" className="fixed bottom-4 left-4 right-4 z-50 flex items-center gap-3 rounded-2xl border border-terracotta bg-navy px-5 py-4 text-stonebg shadow-2xl sm:right-auto sm:max-w-md">
        <span className="text-2xl" aria-hidden="true">{icons[0]}</span>
        <p>
          <span className="block font-serif text-2xl leading-tight">{festival.greeting}!</span>
          <span className="mt-1 block font-mono text-[11px] uppercase tracking-wider text-stonebg/80">Warm wishes from Yogaraj</span>
        </p>
        <button type="button" onClick={() => setClosed(true)} aria-label="Close greeting" className="ml-auto rounded p-1.5 hover:bg-stonebg/10">
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </aside>
    </div>
  );
}
