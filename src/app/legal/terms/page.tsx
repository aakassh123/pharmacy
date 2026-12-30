import { LegalPageLayout } from "@/components/LegalPageLayout";

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      subtitle="Rules governing use of the CityCare Pharmacy online pharmacy platform, prescription verification requirements, and safe dispensing standards under the Drugs and Cosmetics Act, 1940 and Drugs Rules, 1945."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Scope of Pharmacy Services",
          body: [
            "CityCare Pharmacy facilitates access to genuine medications, OTC essentials, and health supplements supplied exclusively through licensed brick-and-mortar retail pharmacy premises holding valid State Drug Licenses (Form 20/21).",
            "Content on this website is for general informational purposes only and is not a substitute for professional medical diagnosis, advice, or emergency care.",
          ],
        },
        {
          heading: "2. Mandatory Prescription Requirement (Schedule H / H1)",
          body: [
            "Orders containing prescription-only medicines cannot be finalized until a valid, legible prescription issued by a Registered Medical Practitioner (RMP) is uploaded and verified by our Registered Pharmacist.",
            "We reserve the right to hold, verify, or reject any prescription that appears incomplete, expired, altered, or previously fulfilled beyond permitted refills.",
          ],
        },
        {
          heading: "3. Prohibited & Restricted Substances",
          body: [
            "In strict compliance with applicable drug laws and the NDPS Act, CityCare Pharmacy does NOT sell or dispense narcotic, psychotropic, or habit-forming substances (Schedule X) online.",
          ],
        },
        {
          heading: "4. No Self-Medication & Misleading Claims",
          body: [
            "Pursuant to the Drugs and Magic Remedies (Objectionable Advertisements) Act, 1954, CityCare Pharmacy makes no unverified therapeutic guarantees. Always consult a qualified physician before starting or stopping any medication.",
          ],
        },
      ]}
    />
  );
}
