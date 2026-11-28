import SectionHead from "../SectionHead";
import { Tick } from "../icons";
import VoiceDemo from "../screens/VoiceDemo";

// Home panel 4 (copy from the client's doc, Nov 2026)
const CAPABILITIES = [
  "Voice-assisted clinical documentation",
  "Rapid EMR summaries",
  "AI-assisted document drafting",
  "Automated care-plan tasks and reminders",
  "Configurable treatment and medication workflows",
  "Session notifications and billing triggers",
];

export default function AiFeatures() {
  return (
    <section id="ai" className="purple sec-tight">
      <div className="wrap">
        <SectionHead
          title={<>Less Time Spent Documenting.<br />More Clarity in Coordinating Care.</>}
          lede="Bring intelligent automation into everyday healthcare operations. CURENGO combines AI-assisted productivity with structured workflows to reduce repetitive administrative effort."
        />
        <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] items-center gap-[clamp(2.5rem,5vw,6rem)] max-[860px]:grid-cols-1 max-[860px]:gap-8">
          <div data-reveal>
            <h3 className="text-2xl leading-tight font-semibold text-heading">Key Capabilities</h3>
            <ul className="mt-6 grid gap-3">
              {CAPABILITIES.map((c) => <Tick key={c}>{c}</Tick>)}
            </ul>
            <p className="mt-8 border-t border-line pt-5 text-sm leading-relaxed text-faint">
              Designed to assist healthcare professionals, AI-generated outputs remain subject to appropriate clinical review, verification and authorisation.
            </p>
          </div>
          <VoiceDemo />
        </div>
      </div>
    </section>
  );
}
