import { useEffect, useRef, useState } from "react";
import { FileDown, Menu, X } from "lucide-react";
import { RESUME_FILE } from "../data/content";
import { asset } from "../lib/asset";
import { Logo } from "./Logo";

const LINKS = [
  ["capabilities", "Capabilities"],
  ["systems", "Systems"],
  ["console", "Console"],
  ["ai-workflow", "AI Velocity"],
  ["experience", "Experience"],
  ["off-clock", "Beyond Code"],
  ["contact", "Contact & Relocation"],
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${Math.min(1, window.scrollY / max)})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="screen-only fixed inset-x-0 top-0 z-40 border-b border-hairline bg-stonebg/95 backdrop-blur-md">
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-2.5" data-inspect="YOGARAJ // HOME">
          <Logo className="h-9 w-9 shrink-0" alt="Yogaraj monogram logo" />
          <span className="leading-tight">
            <span className="block text-sm font-bold tracking-tight">
              YOGARAJ <span className="hidden font-normal text-muted sm:inline">RAMAKRISHNAN</span>
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-widest text-navy sm:block">Software · AI Systems</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 font-mono text-[11px] uppercase tracking-wider text-muted xl:flex">
          {LINKS.slice(0, 6).map(([id, label]) => (
            <a key={id} href={`#${id}`} className="rounded px-2.5 py-1.5 hover:bg-navy/5 hover:text-navy" data-inspect={label.toUpperCase()}>{label}</a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={asset(RESUME_FILE)} download className="hidden items-center gap-1.5 rounded border border-hairline bg-white px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider hover:border-navy sm:inline-flex" data-inspect="DOWNLOAD PDF">
            <FileDown className="h-3.5 w-3.5 text-navy" aria-hidden="true" /> Résumé PDF
          </a>
          <a href="#contact" className="magnetic-btn inline-flex rounded bg-navy px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-stonebg hover:bg-terracotta-ink" data-inspect="HIRE / COLLAB">Hire me</a>
          <button ref={toggleRef} type="button" onClick={() => setOpen((v) => !v)} className="rounded border border-hairline p-2 hover:bg-navy hover:text-stonebg xl:hidden" aria-label="Toggle navigation" aria-expanded={open} aria-controls="mobile-menu">
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="max-h-[calc(100dvh-4rem)] space-y-1 overflow-y-auto border-t border-hairline bg-stonebg px-6 py-4 font-mono text-xs uppercase tracking-wider xl:hidden">
          {LINKS.map(([id, label], i) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block py-2 hover:text-terracotta-ink">
              {String(i + 1).padStart(2, "0")}. {label}
            </a>
          ))}
          <a href={asset(RESUME_FILE)} download className="block py-2 text-navy sm:hidden">Download résumé PDF</a>
        </nav>
      )}
    </header>
  );
}
