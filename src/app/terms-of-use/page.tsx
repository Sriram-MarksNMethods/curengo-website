import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/site";
import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { TERMS } from "@/content/terms-of-use";

export const metadata: Metadata = pageMeta("/terms-of-use", "Terms of Use", "The terms that govern access to and use of the Curengo platform, operated by PACCS Healthcare Private Limited.");

// The text lives in content/terms-of-use.ts (word for word from Curengo's document). This page only numbers and lays it out:
// section 1, clause 1.1, list item (a), as in the document (clause 14.4 refers to "Clause 13").
const SECTIONS: LegalSection[] = TERMS.map((section, i) => ({
  id: `clause-${i + 1}`,
  title: `${i + 1}. ${section.title}`,
  body: (
    <ol className="grid gap-3.5">
      {section.clauses.map((clause, j) => (
        <li key={j} className="grid grid-cols-[2.75rem_minmax(0,1fr)] leading-[1.75]">
          <span className="text-faint tabular-nums">{i + 1}.{j + 1}</span>
          <div>
            {clause.text}
            {clause.items && (
              <ol className="mt-2.5 grid gap-1.5 pl-6 [list-style-type:lower-alpha] marker:text-faint">
                {clause.items.map((item) => (
                  <li key={item} className="pl-1.5">{item}</li>
                ))}
              </ol>
            )}
          </div>
        </li>
      ))}
    </ol>
  ),
}));

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd("Terms of Use", "/terms-of-use")} />
      <LegalPage title="Terms of Use" tone="purple" sections={SECTIONS} />
    </>
  );
}
