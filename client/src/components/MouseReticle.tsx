import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../lib/asset";

/** Snapping corner reticle, telemetry pill, card specular and magnetic buttons. Uses delegation so re-rendered nodes keep working. */
export function MouseReticle() {
  const reticleRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || prefersReducedMotion()) return;
    const reticle = reticleRef.current!;
    const pill = pillRef.current!;
    let snapped: Element | null = null;
    let magnet: HTMLElement | null = null;

    const place = () => {
      if (!snapped?.isConnected) {
        reticle.classList.remove("active");
        return;
      }
      const r = snapped.getBoundingClientRect();
      reticle.style.width = `${r.width}px`;
      reticle.style.height = `${r.height}px`;
      reticle.style.transform = `translate3d(${r.left}px, ${r.top}px, 0)`;
      reticle.classList.add("active");
    };

    const onMove = (e: MouseEvent) => {
      const target = e.target as Element;
      pill.style.left = `${Math.min(e.clientX + 16, window.innerWidth - pill.offsetWidth - 8)}px`;
      pill.style.top = `${e.clientY + 16}px`;

      const inspect = target.closest<HTMLElement>("[data-inspect]");
      if (inspect) labelRef.current!.textContent = inspect.dataset.inspect ?? "";
      pill.classList.toggle("visible", Boolean(inspect));

      const nextSnap = target.closest('[data-snap="true"]');
      if (nextSnap !== snapped) {
        snapped = nextSnap;
        place();
      }

      const card = target.closest<HTMLElement>(".studio-card");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
        card.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
      }

      const nextMagnet = target.closest<HTMLElement>(".magnetic-btn");
      if (magnet && magnet !== nextMagnet) magnet.style.transform = "";
      magnet = nextMagnet;
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        magnet.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.15}px, ${(e.clientY - r.top - r.height / 2) * 0.15}px)`;
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", place, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", place);
    };
  }, []);

  return (
    <div className="screen-only" aria-hidden="true">
      <div ref={reticleRef} className="snap-reticle">
        <span className="reticle-corner rc-tl" />
        <span className="reticle-corner rc-tr" />
        <span className="reticle-corner rc-bl" />
        <span className="reticle-corner rc-br" />
      </div>
      <div ref={pillRef} className="telemetry flex items-center gap-2 rounded border border-stonebg/15 bg-navy px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-stonebg shadow-lg">
        <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
        <span ref={labelRef} />
      </div>
    </div>
  );
}
