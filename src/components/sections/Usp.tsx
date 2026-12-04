import Image from "next/image";

// Home, right after the ABDM section: the two headline numbers (client ask, Dec 2026).
// Layout follows the reference the user sent: two tinted halves split on a diagonal, a stat on each side,
// a tilted dashboard + phone in the middle (real Curengo screens), and a small legend underneath.
// Purple = medical side, teal = patient side (Curengo's two brand colours).

const purpleTint = "color-mix(in srgb, var(--brand-purple) 9%, var(--surface))";
const purpleTint2 = "color-mix(in srgb, var(--brand-purple) 20%, var(--surface))";
const tealTint = "color-mix(in srgb, var(--brand-teal) 9%, var(--surface))";
const tealTint2 = "color-mix(in srgb, var(--brand-teal) 22%, var(--surface))";

function Stat({ kicker, value, label, line, side }: { kicker: string; value: string; label: string; line: string; side: "medical" | "patient" }) {
  const right = side === "patient";
  const tone = right ? "text-[#0b6f7d] dark:text-[#5fd6e6]" : "text-[#4b3f87] dark:text-[#b3a9e0]";
  return (
    <div className={`relative z-10 ${right ? "text-right max-[860px]:text-left" : ""}`}>
      <p className={`m-0 text-xs font-semibold tracking-[0.14em] uppercase ${tone}`}>{kicker}</p>
      <p className={`m-0 mt-3 text-[clamp(4rem,2.5rem+5vw,7.5rem)] leading-[0.9] font-semibold tracking-[-0.05em] tabular-nums ${tone}`}>{value}</p>
      <p className={`m-0 mt-4 text-[clamp(1.125rem,1rem+0.4vw,1.375rem)] font-semibold ${tone}`}>{label}</p>
      <p className="m-0 mt-1.5 text-[0.9375rem] text-muted">{line}</p>
    </div>
  );
}

export default function Usp() {
  return (
    <section id="usp" className="sec-tight">
      <div className="wrap">
        <div data-reveal className="mx-auto mb-[clamp(2rem,1.5rem+1.5vw,3rem)] max-w-5xl text-center">
          <h2 className="m-0 text-[clamp(2.25rem,1.2rem+3.4vw,4.5rem)] leading-[1.08] font-medium tracking-[-0.03em] text-heading max-[620px]:text-[7vw]">
            {/* always exactly two lines, phones included: each line stays whole and the size follows the screen width on phones */}
            <span className="whitespace-nowrap">Thousands of journeys.</span>
            <br />
            <span className="whitespace-nowrap">One connected ecosystem.</span>
          </h2>
          <p className="mt-4 text-[1.0625rem] leading-[1.7] text-muted">Bringing medical expertise and patient care closer together, and counting.</p>
        </div>

        {/* the stage: purple half / teal half on a diagonal */}
        <div
          data-reveal
          className="relative isolate flex h-[clamp(22rem,14rem+17vw,31rem)] justify-between overflow-hidden rounded-3xl p-[clamp(1.75rem,1rem+2.5vw,3.5rem)] max-[860px]:h-auto max-[860px]:flex-col max-[860px]:gap-[22rem]"
          style={{ background: `linear-gradient(135deg, ${purpleTint}, ${purpleTint2})` }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 [clip-path:polygon(65.6%_0,100%_0,100%_100%,37.6%_100%)] max-[860px]:[clip-path:polygon(0_62%,100%_52%,100%_100%,0_100%)]"
            style={{ background: `linear-gradient(135deg, ${tealTint}, ${tealTint2})` }}
          />
          {/* soft contour lines, one set per side (as in the reference) */}
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full max-[860px]:hidden" viewBox="0 0 704 264" preserveAspectRatio="none" fill="none">
            <path d="M-58 217Q107 55 267 257M-68 237Q107 75 267 277M-78 257Q107 95 267 297" stroke="var(--brand-purple)" strokeOpacity=".16" />
            <path d="M542 0Q652 112 747 27M562 0Q662 92 757 7M582 0Q672 72 767-13" stroke="var(--brand-teal)" strokeOpacity=".35" />
          </svg>

          <Stat side="medical" kicker="Medical expertise" value="575+" label="Medical Professionals" line="Knowledge at the heart of care." />

          {/* the real screens: RMIS dashboard + patient app, tilted, cut off by the stage edge */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 max-[860px]:inset-x-0 max-[860px]:top-[13rem] max-[860px]:bottom-auto max-[860px]:h-[24rem]">
            <div className="absolute top-[24%] left-[44%] w-[31%] -translate-x-1/2 -rotate-[8deg] overflow-hidden rounded-xl border border-line bg-white shadow-[0_18px_36px_-12px_rgba(50,35,70,0.3)] max-[860px]:top-[12%] max-[860px]:left-[42%] max-[860px]:w-[66%]">
              <div className="flex h-5 items-center gap-1 border-b border-black/5 bg-[#f9f7fc] px-2.5">
                <i className="size-1.5 rounded-full bg-black/15" /><i className="size-1.5 rounded-full bg-black/15" /><i className="size-1.5 rounded-full bg-black/15" />
              </div>
              <div className="relative aspect-[206/128]"><Image src="/screens/organization-admin-dashboard.webp" alt="" fill unoptimized className="object-cover object-left-top" /></div>
            </div>
            <div className="absolute top-[12%] left-[57%] aspect-[9/19] w-[14%] -translate-x-1/2 rotate-[9deg] overflow-hidden rounded-[1.4rem] border-[5px] border-[#292333] bg-white shadow-[0_18px_36px_-12px_rgba(50,35,70,0.35)] max-[860px]:top-[6%] max-[860px]:left-[70%] max-[860px]:w-[34%]">
              <Image src="/screens/patient-app.webp" alt="" fill unoptimized className="object-cover object-top" />
            </div>
          </div>

          <Stat side="patient" kicker="Patient care" value="4,850+" label="Patients" line="People at the centre of it all." />
        </div>

        <ul className="m-0 mt-5 flex list-none justify-center gap-8 p-0 text-sm text-muted">
          <li className="flex items-center gap-2"><i className="size-2 rounded-full bg-brand-purple" />Medical community</li>
          <li className="flex items-center gap-2"><i className="size-2 rounded-full bg-[var(--brand-teal)]" />Patient community</li>
        </ul>
      </div>
    </section>
  );
}
