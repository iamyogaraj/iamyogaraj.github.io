import { asset } from "../lib/asset";
import { SectionHeading } from "./SectionHeading";

const PHOTOS = [
  { file: "assets/casual_billiards.jpg", w: 883, h: 716, position: "object-[60%_20%]", alt: "Yogaraj Ramakrishnan lining up a shot at a billiards table", caption: "Applied Geometry & Edge-Case Hunting", index: "02 / 04", inspect: "OFF-CLOCK · ANGLES" },
  { file: "assets/casual_swim.jpg", w: 864, h: 666, position: "object-center", alt: "Yogaraj Ramakrishnan resting against the edge of an outdoor swimming pool", caption: "Async Garbage Collection · Occasional Recharge", index: "03 / 04", inspect: "OFF-CLOCK · RECHARGE" },
];

export function BeyondCode() {
  return (
    <section id="off-clock" className="screen-only mx-auto max-w-7xl border-t border-hairline px-5 py-24 sm:px-8 sm:py-28">
      <SectionHeading
        eyebrow="06 / Beyond the Terminal"
        title={<>Where the best ideas <em className="text-navy">actually happen.</em></>}
        aside="Stepping away from the keyboard is a legitimate debugging tool. Some architecture breakthroughs arrive mid-shot at a billiards table, or in a pool, wondering why a race condition only reproduces on Fridays."
      />
      <div className="reveal-up grid grid-cols-1 gap-6 md:grid-cols-2">
        {PHOTOS.map((p) => (
          <figure key={p.file} className="portrait-frame rounded-2xl border border-hairline bg-white p-3 shadow-sm" data-snap="true" data-inspect={p.inspect}>
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-carbon">
              <img src={asset(p.file)} width={p.w} height={p.h} alt={p.alt} loading="lazy" className={`portrait-img h-full w-full object-cover ${p.position}`} />
            </div>
            <figcaption className="flex justify-between gap-3 px-1.5 pb-0.5 pt-3 font-mono text-[10px] uppercase tracking-wider text-muted">
              <span>{p.caption}</span>
              <span className="shrink-0 font-semibold text-navy">{p.index}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
