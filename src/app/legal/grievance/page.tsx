import { LegalPageLayout } from "@/components/LegalPageLayout";
import { PHARMACY } from "@/lib/pharmacyData";

export default function GrievancePage() {
  return (
    <LegalPageLayout
      title="Grievance Officer & Regulatory Disclosures"
      subtitle="Official pharmacy license, registered pharmacist details, and contact disclosures under the Information Technology Rules, Pharmacy Act, 1948, and Drugs and Cosmetics Act, 1940."
      lastUpdated={PHARMACY.lastUpdated}
      sections={[
        {
          heading: "1. Licensed Pharmacy Entity",
          body: [
            `Name of the Pharmacy: ${PHARMACY.name}`,
            `License Holder Name: ${PHARMACY.licenseHolder}`,
            `Pharmacy License Number: ${PHARMACY.licenseNumber}`,
            `License Type: ${PHARMACY.licenseType}`,
            `Issuing Authority: ${PHARMACY.issuingAuthority}`,
            `Issue Date: ${PHARMACY.issueDate} | Valid Until: ${PHARMACY.validUntil}`,
            `Address of Licensed Premises: ${PHARMACY.address}`,
          ],
        },
        {
          heading: "2. Registered Pharmacists Appointed",
          body: PHARMACY.pharmacists.map(
            (p) =>
              `${p.name} (${p.qualification}) — ${p.status} | Registration No.: ${p.registrationNo} | Authority: ${p.authority} | Updated: ${p.updated}`
          ),
        },
        {
          heading: "3. Contact & Grievance Redressal",
          body: [
            `Pharmacy Contact / Helpline: ${PHARMACY.phone}`,
            `Email Address: ${PHARMACY.email}`,
            `Premises Hours: ${PHARMACY.hours}`,
            "Acknowledgement SLA: Within 24 hours of receipt. Resolution target: Within 15 business days.",
          ],
        },
      ]}
    />
  );
}
