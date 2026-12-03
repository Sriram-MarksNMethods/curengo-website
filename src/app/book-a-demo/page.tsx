import JsonLd from "@/components/JsonLd";
import { ADDRESS, breadcrumbLd, pageMeta, PHONE, EMAIL } from "@/lib/site";
import type { Metadata } from "next";
import DemoForm from "@/components/DemoForm";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = pageMeta("/book-a-demo", "Contact Us", "Have questions about CURENGO? Want to explore how an integrated healthcare management platform can support your organisation? We're here to help.");

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd("Contact Us", "/book-a-demo")} />
      <PageHero
        title={<>Let’s Start a Conversation <br className="max-[620px]:hidden" />About Better Care</>}
        lede="Have questions about CURENGO? Want to explore how an integrated healthcare management platform can support your organisation? We’re here to help."
      />
      <section id="book" className="sec pt-0">
        <div className="wrap relative z-2 -mt-[clamp(2rem,3vw,4rem)] grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-start gap-16 max-[900px]:grid-cols-1 max-[900px]:gap-12">
          <DemoForm />
          <div className="pt-[clamp(3rem,2rem+3vw,5rem)] max-[900px]:pt-0">
            <div id="contact">
              <h2 className="mb-4 text-lg font-semibold text-heading">Talk to our team</h2>
              <address className="leading-[1.8] text-muted not-italic">
                <a className="no-underline hover:text-accent" href={PHONE.href}>{PHONE.display}</a>
                <br />
                <a className="no-underline hover:text-accent" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <br />
                {ADDRESS}
              </address>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
