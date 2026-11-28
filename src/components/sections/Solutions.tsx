import SectionHead from "../SectionHead";

// Home panel 2: the care settings Curengo is made for (copy from the client's doc, Nov 2026)
const SOLUTIONS = [
  ["Inpatient Rehabilitation & Transitional Care", "Streamline admissions, multidisciplinary documentation, care coordination and discharge workflows."],
  ["Post-hospitalisation & Recovery Care", "Manage recovery protocols, care plans, progress tracking and patient-family engagement."],
  ["Physiotherapy & Multi-therapy Clinics", "Simplify appointments, therapy sessions, reassessments and outcome tracking."],
  ["Home Healthcare & Elder-care", "Coordinate care visits, documentation and communication."],
  ["Independent Practitioners", "Simplify outpatient documentation and patient management."],
  ["Multi-location Healthcare Networks", "Enable centralised visibility and scalable operations across facilities."],
];

export default function Solutions() {
  return (
    <section id="solutions" className="teal sec">
      <div className="wrap">
        <SectionHead
          title="Technology Designed Around Every Care Setting"
          lede="From specialised rehabilitation centres to independent therapy practices, CURENGO adapts to the unique workflows of different healthcare providers."
        />
        <ul className="grid grid-cols-3 gap-5 max-[960px]:grid-cols-2 max-[620px]:grid-cols-1">
          {SOLUTIONS.map(([title, text]) => (
            <li key={title} data-reveal className="rounded-2xl border border-line bg-surface p-7 transition-[transform,translate,border-color] duration-300 hover:-translate-y-[3px] hover:border-accent-line">
              <h3 className="mb-2 text-[1.1875rem] leading-snug font-semibold text-heading">{title}</h3>
              <p className="leading-[1.65] text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
