import JsonLd from "@/components/JsonLd";
import Abdm from "@/components/sections/Abdm";
import AiFeatures from "@/components/sections/AiFeatures";
import Apps from "@/components/sections/Apps";
import GetStarted from "@/components/sections/GetStarted";
import Hero from "@/components/sections/Hero";
import Integrations from "@/components/sections/Integrations";
import PlatformModules from "@/components/sections/PlatformModules";
import Solutions from "@/components/sections/Solutions";
import { softwareLd } from "@/lib/site";

// Panels in the order of the client's copy doc (Nov 2026), plus the ABDM section that replaced the /abdm page
export default function HomePage() {
  return (
    <>
      <JsonLd data={softwareLd} />
      <Hero />
      <Solutions />
      <PlatformModules />
      <AiFeatures />
      <Apps />
      <Integrations />
      <Abdm />
      {/* Testimonials hidden until Curengo sends real quotes: add back `<Testimonials />` (components/sections/Testimonials.tsx) */}
      <GetStarted />
    </>
  );
}
