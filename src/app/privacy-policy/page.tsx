import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/site";
import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { PRIVACY_POLICY } from "@/content/privacy-policy";

export const metadata: Metadata = pageMeta("/privacy-policy", "Privacy Policy", "How PACCS Healthcare collects, uses, stores and protects information processed through the Curengo platform.");

// The text lives in content/privacy-policy.ts (word for word from Curengo's document). This page only lays it out.
// The document has no clause numbers, so none are added. Email addresses in the text become mailto links.
const withMailto = (text: string) =>
  text.split(/(\S+@\S+\.\w+)/).map((part, k) => (k % 2 ? <a key={k} href={`mailto:${part}`}>{part}</a> : part));

const SECTIONS: LegalSection[] = PRIVACY_POLICY.map((section, i) => ({
  id: `section-${i + 1}`,
  title: section.title,
  body: section.paragraphs.map((p) => <p key={p}>{withMailto(p)}</p>),
}));

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd("Privacy Policy", "/privacy-policy")} />
      <LegalPage title="Privacy Policy" tone="purple" sections={SECTIONS} />
    </>
  );
}
