import SectionHead from "../SectionHead";
import ScreenDeck, { type Screen } from "./ScreenDeck";

// Home panel 3: the doc's heading and intro, then the real app screens at the client's request (the drawn mock-ups
// and the 8-module list were replaced, Nov 2026).
// The client's screens in their flow order, with their captions (WhatsApp, 28 Nov 2026).
// The two app screens are wide redraws (ChatGPT) of the client's phone screenshots; the originals are in the Apps section.
// Patient names, phone numbers, emails and the discharge address are blurred in the image files (Nov 2026).
const SCREENS: Screen[] = [
  { caption: "Organization admin dashboard", src: "/screens/organization-admin-dashboard.webp" },
  { caption: "Dynamic roles and forms", src: "/screens/dynamic-roles-and-forms.webp" },
  { caption: "Usage overview", src: "/screens/usage-overview.webp" },
  { caption: "Receptionist module page", src: "/screens/receptionist-module.webp" },
  { caption: "Bed assignment page", src: "/screens/bed-assignment.webp" },
  { caption: "Doctor interface summary page", src: "/screens/doctor-interface-summary.webp" },
  { caption: "Progress notes page", src: "/screens/progress-notes.webp" },
  { caption: "Discharge summary page", src: "/screens/discharge-summary.webp" },
  { caption: "Nurse landing page", src: "/screens/nurse-landing.webp" },
  { caption: "Nurse medication update page", src: "/screens/nurse-medication-update.webp" },
  { caption: "Physio progress scales", src: "/screens/physio-progress-scales.webp" },
  { caption: "Physio (Barthel index) scale", src: "/screens/physio-barthel-index.webp" },
  { caption: "Physio GCS graphical view", src: "/screens/physio-gcs-graph.webp" },
  { caption: "Patient app EMR view", src: "/screens/patient-app-emr-wide.webp" },
  { caption: "Partner app record view", src: "/screens/partner-app-record-wide.webp" },
  { caption: "Doctor partner chat page", src: "/screens/doctor-partner-chat.webp" },
];

export default function PlatformModules() {
  return (
    <section id="platform" className="sec-tight">
      <div className="wrap">
        <SectionHead
          title={
            <>
              One Integrated Platform.
              <br />
              Every Essential Workflow.
            </>
          }
          lede="Bring clinical documentation, patient management, operational workflows and billing together through one configurable healthcare management platform."
        />
        <ScreenDeck screens={SCREENS} />
      </div>
    </section>
  );
}
