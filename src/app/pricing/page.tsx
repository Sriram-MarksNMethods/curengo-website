import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/site";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import Faq from "@/components/sections/Faq";
import GetStarted from "@/components/sections/GetStarted";
import { Icon } from "@/components/icons";
import { btnPrimary } from "@/components/ui";

export const metadata: Metadata = pageMeta(
  "/pricing",
  "Pricing",
  "From independent practitioners to large rehabilitation facilities, explore CURENGO pricing models designed around different healthcare operations.",
);

// Copy and prices from the client's doc (Nov 2026).
// OP prices are public. IP prices are gated: they are deliberately NOT in the code, so they can't be read from the
// page source. Visitors request them through the contact form and the team calls back.
const OP_PLANS = [
  ["Independent Practitioner", "Individual", "₹500"],
  ["Clinic Plan", "1–5", "₹1,299"],
  ["Clinic Plan", "6–10", "₹3,000"],
  ["Clinic Plan", "More than 10", "₹5,000"],
];
const IP_SETUP = ["Under 30 beds", "31–50 beds", "Above 50 beds"];
const IP_PERIODS = ["Days 1–90", "Day 91 onwards"];

const th = "border-b border-line py-3.5 pr-4 text-left font-semibold text-heading last:pr-0 last:text-right";
const td = "border-b border-line py-3.5 pr-4 last:pr-0 last:text-right";

/** A hidden price: a blurred stand-in and a lock (screen readers hear "Price on request") */
function Locked() {
  return (
    <span className="inline-flex items-center gap-2 text-faint">
      <span aria-hidden="true" className="blur-[5px] select-none">₹00,000</span>
      <Icon className="size-4" strokeWidth={2}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></Icon>
      <span className="sr-only">Price on request</span>
    </span>
  );
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div data-reveal className="overflow-x-auto rounded-2xl border border-line bg-surface px-6 pt-2 pb-1">
      <table className="w-full border-collapse text-[0.9375rem]">
        <thead>
          <tr>{head.map((h) => <th key={h} className={th}>{h}</th>)}</tr>
        </thead>
        <tbody className="[&_tr:last-child_td]:border-b-0">
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j} className={`${td} ${j === 0 ? "font-semibold text-heading" : ""}`}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd("Pricing", "/pricing")} />
      <PageHero
        tone="teal"
        title={<>Flexible Plans.<br />Connected Healthcare.</>}
        lede="From independent practitioners to large rehabilitation facilities, explore CURENGO pricing models designed around different healthcare operations."
      />

      <section id="op-plans" className="sec-tight">
        <div className="wrap max-w-5xl">
          <SectionHead title="OP Management Plans" />
          <Table head={["Plan", "Users", "Monthly Price"]} rows={OP_PLANS} />
          <div data-reveal className="mt-5 rounded-xl border border-accent-line bg-accent-wash px-6 py-4 leading-[1.6]">
            <b className="font-semibold text-heading">Annual Subscription</b>
            <span className="text-muted"> · 12 months of access for 10 months of payment, subject to applicable terms.</span>
          </div>
        </div>
      </section>

      <section id="ip-plans" className="sec-tight bg-sunken">
        <div className="wrap max-w-5xl">
          <div className="grid grid-cols-2 items-start gap-x-6 gap-y-12 max-[760px]:grid-cols-1">
            <div>
              <h2 data-reveal className="mb-5 text-[clamp(1.375rem,1.1rem+0.6vw,1.625rem)] font-medium tracking-[-0.015em] text-heading">IP Management Plans</h2>
              <Table head={["Facility Capacity", "Setup Charges"]} rows={IP_SETUP.map((r) => [r, <Locked key={r} />])} />
            </div>
            <div>
              <h2 data-reveal className="mb-5 text-[clamp(1.375rem,1.1rem+0.6vw,1.625rem)] font-medium tracking-[-0.015em] text-heading">IP Transaction-based Pricing</h2>
              <Table head={["Billing Period", "Working Price"]} rows={IP_PERIODS.map((r) => [r, <Locked key={r} />])} />
            </div>
          </div>
          <div data-reveal className="mt-8 flex justify-center">
            <Link href="/book-a-demo" className={btnPrimary}>Request IP pricing</Link>
          </div>
        </div>
      </section>

      <Faq />
      <GetStarted />
    </>
  );
}
