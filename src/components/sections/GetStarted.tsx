import Link from "next/link";
import { btnLight } from "../ui";
import { ADDRESS, PHONE, EMAIL } from "@/lib/site";

/** Closing call to action: the last section before the footer on every page except Contact (copy from the client's doc, Nov 2026) */
export default function GetStarted() {
  return (
    <section id="get-started" className="purple sec-tight">
      <div className="wrap grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-center gap-[clamp(2rem,5vw,6rem)] max-[860px]:grid-cols-1">
        <div data-reveal>
          <h2 className="m-0 text-[clamp(1.875rem,1.1rem+2.2vw,3.25rem)] leading-[1.15] font-medium tracking-[-0.02em] text-balance text-heading">
            Ready to Make Your <br className="max-[620px]:hidden" />
            Care Operations More Connected?
          </h2>
          <p className="mt-4 max-w-2xl text-[1.0625rem] leading-[1.7] text-muted">
            Discover how CURENGO can simplify your workflows, connect your teams and support better-managed recovery journeys.
          </p>
          <Link href="/book-a-demo" className={`${btnLight} mt-8`}>Book a Demo</Link>
        </div>
        <address data-reveal className="rounded-2xl border border-white/30 bg-white/10 p-8 leading-[1.9] not-italic">
          <a className="text-inherit no-underline hover:underline" href={PHONE.href}>{PHONE.display}</a>
          <br />
          <a className="text-inherit no-underline hover:underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <br />
          {ADDRESS}
        </address>
      </div>
    </section>
  );
}
