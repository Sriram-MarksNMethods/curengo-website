import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/site";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import GetStarted from "@/components/sections/GetStarted";
import { Tick } from "@/components/icons";

export const metadata: Metadata = pageMeta(
  "/about",
  "About",
  "An integrated healthcare management platform built around the evolving needs of post-hospitalisation, rehabilitation and recovery care.",
);

// copy from the client's doc (Nov 2026)
const AIMS = [
  { label: "Our Mission", title: "Making Every Care Journey More Connected", text: "To help rehabilitation and recovery-care providers deliver more coordinated, transparent and efficient care through practical digital workflows and responsible automation." },
  { label: "Our Vision", title: "A More Connected Future for Recovery Care", text: "To be a trusted digital operating layer connecting care teams, patients and families across the post-hospitalisation recovery journey." },
];

const WHY = [
  "Rehabilitation-first approach",
  "Connected clinical and operational workflows",
  "Task-based care coordination",
  "Reduced repetitive administrative effort",
  "Responsible AI-assisted productivity",
  "Flexible and configurable operations",
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd("About", "/about")} />
      <PageHero
        title="Technology That Moves Care Forward"
        lede="An integrated healthcare management platform built around the evolving needs of post-hospitalisation, rehabilitation and recovery care."
      />

      <section id="who-we-are" className="sec">
        <div className="wrap grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] items-start gap-[clamp(2rem,5vw,6rem)] max-[900px]:grid-cols-1">
          <div data-reveal>
            <h2 className="mb-4 text-lg font-semibold text-heading">Who We Are</h2>
            <p className="m-0 text-[clamp(1.875rem,1.1rem+2.2vw,3.25rem)] leading-[1.15] font-medium tracking-[-0.02em] text-balance text-heading">Bringing Healthcare &amp; Technology Closer</p>
          </div>
          <div data-reveal className="grid gap-5 text-[1.0625rem] leading-[1.75] text-muted">
            <p>CURENGO.ai is a healthcare technology offering under PACCS Healthcare Pvt. Ltd., developed with an understanding of the complexities of rehabilitation, transitional and post-hospitalisation care.</p>
            <p>We bring clinical documentation, multidisciplinary coordination, patient engagement and operational management together through one configurable digital platform.</p>
            <p>Our focus is to simplify everyday healthcare workflows and enable more connected recovery journeys.</p>
          </div>
        </div>
      </section>

      <section id="mission" className="teal sec-tight">
        <div className="wrap grid grid-cols-2 gap-6 max-[820px]:grid-cols-1">
          {AIMS.map((a) => (
            <article key={a.label} data-reveal className="rounded-2xl border border-line bg-surface p-[clamp(1.75rem,3vw,2.75rem)]">
              <h2 className="text-base font-semibold text-heading">{a.label}</h2>
              <p className="mt-4 text-[clamp(1.375rem,1.1rem+0.9vw,1.875rem)] leading-tight font-medium tracking-[-0.015em] text-heading">{a.title}</p>
              <p className="mt-4 leading-[1.7] text-muted">{a.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="why" className="sec">
        <div className="wrap">
          <SectionHead title="Why CURENGO?" />
          <ul data-reveal className="grid grid-cols-3 gap-x-10 gap-y-5 text-[1.0625rem] max-[860px]:grid-cols-2 max-[560px]:grid-cols-1">
            {WHY.map((w) => <Tick key={w}>{w}</Tick>)}
          </ul>
        </div>
      </section>

      <GetStarted />
    </>
  );
}
