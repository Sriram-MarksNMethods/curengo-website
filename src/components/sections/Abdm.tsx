import SectionHead from "../SectionHead";
import AbhaScreen from "../screens/AbhaScreen";

// Home: ABDM in one section (it had its own page before Nov 2026). Curengo is ABDM compliant (3 Dec 2026): never say "in progress".
const HOW = [
  ["The patient shares their ABHA", "At admission, the front desk links the patient’s ABHA to their Curengo record."],
  ["Records arrive with consent", "With the patient’s consent, hospital records reach the care team before the first round."],
  ["The summary goes back", "At discharge, the signed summary is added to the patient’s health record for their next doctor."],
];

export default function Abdm() {
  return (
    <section id="abdm" className="sec-tight bg-sunken">
      <div className="wrap">
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-center gap-[clamp(2.5rem,5vw,6rem)] max-[900px]:grid-cols-1 max-[900px]:gap-8">
          <div>
            <SectionHead
              title="ABDM integration"
              lede="Curengo is compliant with the Ayushman Bharat Digital Mission (ABDM), so patients can share their records with your centre using their ABHA."
            />
            <p data-reveal className="leading-[1.7] text-muted">
              With an ABHA (Ayushman Bharat Health Account), patients control their own health records and choose who sees them. For a rehab centre, that means hospital records that arrive with the patient, and a discharge summary they can take to their next doctor.
            </p>
            <p data-reveal className="mt-6 w-fit rounded-xl border border-accent-line bg-accent-wash px-6 py-4 text-[clamp(1.125rem,1rem+0.5vw,1.375rem)] leading-[1.4] font-semibold text-heading">
              Curengo is ABDM compliant.
            </p>
          </div>
          <AbhaScreen />
        </div>
        <ol className="mt-[clamp(2.5rem,1.5rem+3vw,4rem)] grid grid-cols-3 gap-8 max-[820px]:grid-cols-1">
          {HOW.map(([title, text]) => (
            <li key={title} data-reveal className="border-t-2 border-accent pt-5">
              <h3 className="mb-2 text-lg font-semibold text-heading">{title}</h3>
              <p className="leading-[1.65] text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
