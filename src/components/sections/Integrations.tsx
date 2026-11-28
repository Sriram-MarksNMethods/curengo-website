import { Icon } from "../icons";

// Home panel 6 (copy from the client's doc, Nov 2026). The integrations are still being evaluated, so their tiles
// have dashed borders (not "live" cards).
const EVALUATING = [
  { name: "Integration opportunities with laboratory systems", icon: <><path d="M9 3h6" /><path d="M10 3v6.5L4.6 18.2A1.8 1.8 0 0 0 6.1 21h11.8a1.8 1.8 0 0 0 1.5-2.8L14 9.5V3" /><path d="M7.5 15h9" /></> },
  { name: "CRM", icon: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7" /><path d="M18.5 14.5a6.5 6.5 0 0 1 3 5.5" /></> },
  { name: "Accounting platforms", icon: <><rect x="4" y="2.5" width="16" height="19" rx="2" /><path d="M8 7h8" /><path d="M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" /></> },
  { name: "Biomedical devices", icon: <><rect x="2.5" y="4" width="19" height="13" rx="2" /><path d="M6 11h2.5l1.5-3 2.5 6 1.5-3H18" /><path d="M8 21h8M12 17v4" /></> },
  { name: "Wearable", icon: <><rect x="6.5" y="6" width="11" height="12" rx="3" /><path d="M9 6l.6-3.5h4.8L15 6M9 18l.6 3.5h4.8L15 18" /><path d="M12 9.5V12l1.5 1.5" /></> },
];

export default function Integrations() {
  return (
    <section id="integrations" className="purple sec">
      <div className="wrap">
        <div data-reveal className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-end gap-x-[clamp(2.5rem,5vw,6rem)] gap-y-5 max-[900px]:grid-cols-1">
          <h2 className="m-0 text-[clamp(1.875rem,1.1rem+2.2vw,3.25rem)] leading-[1.15] font-medium tracking-[-0.02em] text-balance text-heading">Designed to Adapt to Your Organisation</h2>
          <p className="text-[1.0625rem] leading-[1.7] text-muted">
            Every healthcare organisation has its own processes, priorities and operating requirements. CURENGO offers configurable forms, user roles, service packages, billing workflows, authorisation processes and multi-branch operations to align with different care models.
          </p>
        </div>

        <h3 data-reveal className="mt-[clamp(2.5rem,1.75rem+2.5vw,4rem)] mb-5 flex items-center gap-4 text-base font-semibold text-heading after:h-px after:flex-1 after:bg-line">Potential Evaluation</h3>
        <ul className="grid grid-cols-5 gap-4 max-[1000px]:grid-cols-3 max-[620px]:grid-cols-2">
          {EVALUATING.map((item) => (
            <li
              key={item.name}
              data-reveal
              data-draw-host
              className="flex min-h-40 flex-col justify-between gap-6 rounded-2xl border border-dashed border-white/40 bg-white/5 p-5 transition-[background-color,border-color,translate] duration-300 hover:-translate-y-1 hover:border-solid hover:border-white/70 hover:bg-white/10 max-[620px]:min-h-32 max-[620px]:first:col-span-2"
            >
              <Icon draw className="size-9 text-white" strokeWidth={1.5}>{item.icon}</Icon>
              <span className="text-[1.0625rem] leading-snug font-medium text-heading">{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
