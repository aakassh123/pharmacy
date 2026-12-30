import { LegalPageLayout } from "@/components/LegalPageLayout";

export default function ShippingPolicyPage() {
  return (
    <LegalPageLayout
      title="Shipping, Delivery & Cold-Chain Policy"
      subtitle="Safe, tamper-evident, and temperature-monitored medication delivery timelines across serviceable licensed jurisdictions."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Serviceable Jurisdictions",
          body: [
            "Deliveries are fulfilled strictly within jurisdictions permitted by our underlying licensed retail pharmacy premises. Service availability is verified by PIN code before checkout.",
          ],
        },
        {
          heading: "2. Packaging & Tamper-Evident Safety",
          body: [
            "All medicines are packed in discreet, opaque, tamper-evident pouches accompanied by a GST-compliant pharmacy invoice listing batch number, expiry date, and supervising pharmacist details.",
          ],
        },
        {
          heading: "3. Cold-Chain Storage & Transit",
          body: [
            "Temperature-sensitive products requiring refrigeration (2°C–8°C) are dispatched in validated insulated containers with gel packs. Please inspect cold-chain packages immediately upon delivery and refrigerate promptly.",
          ],
        },
        {
          heading: "4. Delivery Timelines",
          body: [
            "Standard OTC and verified prescription orders are typically delivered within 24–72 hours depending on location. Delivery begins only after pharmacist verification is completed.",
          ],
        },
      ]}
    />
  );
}
