import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { PROFILE } from "../data/content";
import { asset } from "../lib/asset";
import { ContactForm } from "./ContactForm";
import { Logo } from "./Logo";

const CHIP = "magnetic-btn inline-flex items-center gap-2 rounded border border-hairline bg-stonebg px-4 py-3 text-sm font-medium hover:border-navy";

export function ContactFooter({ onCopy }: { onCopy: (value: string, label: string) => void }) {
  return (
    <footer id="contact" className="screen-only mx-auto max-w-7xl border-t border-hairline px-5 py-24 sm:px-8 sm:py-28">
      <div className="reveal-up grid grid-cols-1 items-start gap-10 rounded-3xl border border-hairline bg-white p-6 shadow-sm sm:p-12 lg:grid-cols-12">
        <div className="min-w-0 space-y-6 lg:col-span-7">
          <p className="inline-flex rounded bg-navy/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-navy">{PROFILE.relocation}</p>
          <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
            Ready to build <em className="text-navy">high-reliability software</em> with your team.
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Targeting <strong className="font-semibold text-slateink">Software Engineering, AI Systems, and SDET / Quality Architecture</strong> roles globally. Open to sponsorship-based relocation and flexible across time zones, with experience shipping at a YC-backed company.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${PROFILE.email}`} className="magnetic-btn inline-flex max-w-full items-center gap-2 rounded bg-navy px-5 py-3 text-sm font-medium text-stonebg hover:bg-terracotta-ink" data-inspect="SEND EMAIL">
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> <span className="truncate">{PROFILE.email}</span>
            </a>
            <button type="button" onClick={() => onCopy(PROFILE.phone, "Phone number")} className={CHIP} data-inspect="COPY PHONE">
              <Phone className="h-4 w-4 text-navy" aria-hidden="true" /> {PROFILE.phone}
            </button>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className={CHIP} data-inspect="LINKEDIN">
              <Linkedin className="h-4 w-4 text-navy" aria-hidden="true" /> LinkedIn
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className={CHIP} data-inspect="GITHUB">
              <Github className="h-4 w-4" aria-hidden="true" /> GitHub
            </a>
          </div>
          <ContactForm />
        </div>

        <figure className="portrait-frame rounded-2xl border border-hairline bg-stonebg p-2.5 lg:col-span-5" data-snap="true" data-inspect="CONNECT · 04/04">
          <div className="aspect-[4/4.6] w-full overflow-hidden rounded-xl bg-carbon">
            <img src={asset("assets/profile_standing.jpg")} width={768} height={1024} loading="lazy" alt="Yogaraj Ramakrishnan standing beside a glass office partition in a charcoal suit" className="portrait-img h-full w-full object-cover object-[center_16%]" />
          </div>
          <figcaption className="flex justify-between gap-3 px-1.5 pb-0.5 pt-2.5 font-mono text-[10px] uppercase tracking-wider text-muted">
            <span>Technical interviews welcome</span>
            <span className="font-semibold text-navy">04 / 04</span>
          </figcaption>
        </figure>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-hairline pt-6 text-center font-mono text-[11px] text-muted sm:flex-row sm:text-left">
        <p className="flex items-center gap-2.5">
          <Logo className="h-6 w-6 shrink-0" />
          <span>© {new Date().getFullYear()} {PROFILE.name} · Software, AI Systems &amp; Quality Architecture</span>
        </p>
        <p>
          All rights reserved · <a href={asset("privacy.html")} className="underline hover:text-navy">Privacy &amp; Copyright</a> · Zero templates harmed in the making
        </p>
      </div>
    </footer>
  );
}
