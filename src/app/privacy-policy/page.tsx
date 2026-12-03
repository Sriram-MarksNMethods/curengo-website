import JsonLd from "@/components/JsonLd";
import { REGISTERED_OFFICE, EMAIL, PHONE, breadcrumbLd, pageMeta } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = pageMeta("/privacy-policy", "Privacy Policy", "How Curengo handles personal data on this website.");

// Written 3 Dec 2026 from the DPDP Act 2023 + DPDP Rules 2025 notice points and the IT Rules 2011 (Rule 4).
// Facts checked against the code: the form sends name, email, phone, message (api/demo); no analytics or cookies;
// the browser only keeps the theme (localStorage) and scroll position / first name / floating button state (sessionStorage).
// Still from Curengo: how long enquiries are kept, and the grievance officer's name. Legal review before launch.
const mail = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

const SECTIONS: LegalSection[] = [
  {
    id: "who",
    title: "Who we are",
    body: (
      <p>
        This policy explains how PACCS Healthcare Pvt. Ltd. (“Curengo”, “we”, “us”) handles your personal data when you visit this website or contact us through it. Our registered office is at {REGISTERED_OFFICE}.
      </p>
    ),
  },
  {
    id: "collect",
    title: "What we collect",
    body: (
      <>
        <p>When you fill in the contact form, we collect:</p>
        <ul>
          <li>Your name</li>
          <li>Your email address</li>
          <li>Your phone number, with country code</li>
          <li>Anything you write in the message box</li>
        </ul>
        <p>We do not ask for health information on this website. Please do not include patient details in your message.</p>
        <p>When you visit the site, our hosting provider records basic technical data, such as your IP address, browser type and the pages you request, to deliver the site and keep it secure.</p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and browser storage",
    body: (
      <>
        <p>This website does not use advertising or analytics cookies. It keeps a few small settings in your own browser:</p>
        <ul>
          <li>Your light or dark theme choice, so the site looks the same on your next visit</li>
          <li>Your scroll position, so refreshing a page brings you back to the same place</li>
          <li>Your first name after you send the form, so the thank-you page can greet you</li>
        </ul>
        <p>These stay on your device and are not sent to us. Everything except the theme choice is cleared when you close the tab.</p>
      </>
    ),
  },
  {
    id: "use",
    title: "How we use it",
    body: (
      <>
        <ul>
          <li>To contact you about the demo or pricing you asked for</li>
          <li>To answer your questions about Curengo</li>
          <li>To keep a record of our conversations with you</li>
          <li>To keep this website working and secure</li>
        </ul>
        <p>We do not sell your personal data, and we do not use it for advertising.</p>
      </>
    ),
  },
  {
    id: "consent",
    title: "Your consent",
    body: (
      <p>
        By sending the form, you agree to us using your details for the purposes above. You can withdraw your consent at any time by writing to {mail}. Withdrawing consent does not affect anything we did with your data before that.
      </p>
    ),
  },
  {
    id: "share",
    title: "Who we share it with",
    body: (
      <>
        <p>We share your data only with service providers who help us run this website and handle enquiries, such as our website host and the email and enquiry management systems our team uses. They may use it only to provide their service to us.</p>
        <p>Some of these providers may store data on servers outside India. We transfer data only as Indian law allows. We may also disclose data when the law requires us to.</p>
      </>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    body: (
      <p>
        We follow reasonable security practices to protect your data. The website is served over a secure (HTTPS) connection, form details travel from our server straight to our enquiry system, and only the team members who need your details to respond to you can see them.
      </p>
    ),
  },
  {
    id: "keep",
    title: "How long we keep it",
    body: (
      <p>
        We keep enquiry details for <span className="ph">[period]</span> after our last conversation with you, and then delete them, unless the law requires us to keep them longer or your centre becomes a Curengo client.
      </p>
    ),
  },
  {
    id: "patient",
    title: "Patient data in the Curengo platform",
    body: (
      <p>
        This policy covers this website only. Patient health records held in the Curengo platform are processed on behalf of the centres that use it, under a separate agreement with each centre that sets out how that data is protected.
      </p>
    ),
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <>
        <p>Under the Digital Personal Data Protection Act, 2023, you can:</p>
        <ul>
          <li>Ask for a summary of the personal data we hold about you and how we use it</li>
          <li>Ask us to correct, complete or update it</li>
          <li>Ask us to delete it</li>
          <li>Withdraw your consent</li>
          <li>Name another person to use these rights for you if you are unable to</li>
          <li>Raise a complaint with us</li>
        </ul>
        <p>To use any of these rights, write to {mail}. We may ask you to confirm your identity first. We will reply as soon as we can, and within 90 days at the latest.</p>
      </>
    ),
  },
  {
    id: "grievance",
    title: "Grievance officer",
    body: (
      <>
        <p>If you have a concern about how we handle your data, contact our grievance officer:</p>
        <p>
          <span className="ph">[Name, designation]</span>
          <br />
          PACCS Healthcare Pvt. Ltd.
          <br />
          {REGISTERED_OFFICE}
          <br />
          Email: {mail}
          <br />
          Phone: <a href={PHONE.href}>{PHONE.display}</a>
        </p>
        <p>If you are not satisfied with our response, you can complain to the Data Protection Board of India.</p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: <p>This website is meant for healthcare professionals and organisations. It is not aimed at children, and we do not knowingly collect personal data from anyone under 18.</p>,
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We will post any changes on this page and update the date at the top. If you have questions about this policy, <Link href="/book-a-demo">contact us</Link>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd("Privacy Policy", "/privacy-policy")} />
      <LegalPage title="Privacy Policy" kind="policy" tone="purple" updated="3 December 2026" sections={SECTIONS} />
    </>
  );
}
