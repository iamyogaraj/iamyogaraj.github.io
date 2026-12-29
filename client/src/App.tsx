import { AiVelocitySection } from "./components/AiVelocitySection";
import { BeyondCode } from "./components/BeyondCode";
import { CapabilitiesMatrix } from "./components/CapabilitiesMatrix";
import { ContactFooter } from "./components/ContactFooter";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { FestivalGreeting } from "./components/FestivalGreeting";
import { Hero3D } from "./components/Hero3D";
import { JarvisConsole } from "./components/JarvisConsole";
import { MouseReticle } from "./components/MouseReticle";
import { Navbar } from "./components/Navbar";
import { RoleFit } from "./components/RoleFit";
import { PrintDossier } from "./components/PrintDossier";
import { SystemsCaseStudies } from "./components/SystemsCaseStudies";
import { useReveal } from "./hooks/useReveal";
import { useToast } from "./hooks/useToast";

export default function App() {
  useReveal();
  const { message, copy } = useToast();

  return (
    <>
      <a href="#main" className="screen-only sr-only z-50 rounded bg-navy px-4 py-2 text-stonebg focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero3D onCopy={copy} />
        <RoleFit />
        <CapabilitiesMatrix />
        <SystemsCaseStudies />
        <JarvisConsole />
        <AiVelocitySection />
        <ExperienceTimeline />
        <BeyondCode />
      </main>
      <ContactFooter onCopy={copy} />
      <PrintDossier />
      <MouseReticle />
      <FestivalGreeting />
      <div role="status" className={`screen-only fixed bottom-6 left-4 right-4 z-50 rounded-lg border border-alpine bg-carbon px-5 py-3 font-mono text-xs text-stonebg shadow-2xl sm:left-auto ${message ? "" : "pointer-events-none opacity-0"}`}>
        {message}
      </div>
    </>
  );
}
