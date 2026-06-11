"use client";

import DemoWidget from "./demo/DemoWidget";
import LanguagesSection from "./LanguagesSection";
import PricingPreviewSection from "./PricingPreviewSection";
import UseCasesSection from "./UseCasesSection";

function LandingPagePrimarySections({
  activeLang,
  setActiveLang,
  activeUC,
  setActiveUC,
  setCallModal,
  setUCCallModal,
}) {
  return (
    <>
      {/* DEMO */}
      <section className="demo-section" id="demo">
        <div className="demo-copy">
          <p className="demo-eyebrow reveal">Live Demo</p>
          <p className="demo-headline reveal">
            Experience Agni in <em>50 languages.</em>
          </p>
          <p className="demo-body reveal">
            Talk to Agni right now. In Hinglish, Hindi, or English.
            <br />
            No signup. No waiting. Just tap and talk.
          </p>
        </div>
        <div className="demo-widget-wrap reveal">
          <DemoWidget />
        </div>
      </section>

      <div className="divider" />

      <LanguagesSection
        activeLang={activeLang}
        setActiveLang={setActiveLang}
        setCallModal={setCallModal}
      />

      <div className="divider" />

      {/* FEATURES */}
      {/* Disabled during current homepage redesign. Preserve copy for later review. */}

      <div className="divider" />

      <UseCasesSection
        activeUC={activeUC}
        setActiveUC={setActiveUC}
        setUCCallModal={setUCCallModal}
      />

      {/* SPLINE BREAK */}
      {/* Disabled during current homepage redesign. */}

      {/* INTEGRATIONS */}
      {/* <IntegrationsSection /> */}

      {/* DEVELOPERS */}
      {/* <DevSection /> */}

      <div className="divider" />

      <PricingPreviewSection />
    </>
  );
}

export { default as BenchCharts } from "./benchmark/BenchCharts";
export { default as BenchmarkSection } from "./benchmark/BenchmarkSection";
export { default as CapabilitiesSection } from "./capabilities/CapabilitiesSection";
export { default as CompareRow } from "./shared/CompareRow";
export { default as DemoWidget } from "./demo/DemoWidget";
export { default as DemoWidgetScript } from "./demo/DemoWidgetScript";
export { default as DevSection } from "./dev/DevSection";
export { default as IntegrationsSection } from "./integrations/IntegrationsSection";
export { LandingPagePrimarySections };
export {
  LangCallModal,
  LangDemoBtn,
  UCCallModal,
  UCTestBtn,
} from "./LandingPageCallSections";
