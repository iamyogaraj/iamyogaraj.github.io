import { useEffect } from "react";

export function useReveal(): void {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal-up");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      // A ratio threshold would never fire for blocks taller than the viewport.
      { rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
