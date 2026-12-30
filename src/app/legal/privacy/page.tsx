import { LegalPageLayout } from "@/components/LegalPageLayout";

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="How CityCare Pharmacy collects, encrypts, protects, and handles Sensitive Personal Data or Information (SPDI), prescriptions, and health records in line with the IT Act, DPDP Act, and Google Healthcare Privacy Standards."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Sensitive Personal & Health Data Collected",
          body: [
            "To safely dispense medicines and verify prescriptions, we may collect your name, contact details, delivery address, uploaded prescriptions, and consultation notes provided directly by you or a Registered Medical Practitioner.",
            "We collect only the minimum information required for legal pharmacy record-keeping, safe dispensing, and order fulfillment.",
          ],
        },
        {
          heading: "2. Security & Encryption Standards",
          body: [
            "All website traffic, prescription uploads, and account interactions are transmitted over HTTPS (SSL/TLS) encryption.",
            "Access to uploaded prescriptions is strictly restricted to the licensed Pharmacist-in-Charge and authorized fulfillment staff subject to confidentiality obligations.",
          ],
        },
        {
          heading: "3. No Health-Condition Remarketing or Ad Profiling",
          body: [
            "In accordance with Google’s Healthcare and Medicines policy and applicable data privacy laws, CityCare Pharmacy does NOT sell your health records, build personalized advertising remarketing lists based on medical conditions, or share prescription details with third-party ad networks.",
          ],
        },
        {
          heading: "4. Your Rights (Access, Correction & Deletion)",
          body: [
            "Under the Digital Personal Data Protection (DPDP) Act and IT Rules, you may request access to, correction of, or deletion of your personal data at any time (subject to mandatory statutory retention periods for dispensed prescription logs). Contact our Grievance Officer for data requests.",
          ],
        },
      ]}
    />
  );
}
