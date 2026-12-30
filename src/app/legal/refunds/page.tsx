import { LegalPageLayout } from "@/components/LegalPageLayout";

export default function RefundsPolicyPage() {
  return (
    <LegalPageLayout
      title="Return, Refund & Cancellation Policy"
      subtitle="Clear, pharmacy-compliant guidelines for order cancellations, returns of eligible non-prescription products, and handling damaged or recalled items."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Prescription Medicine Returns",
          body: [
            "For patient safety and regulatory compliance, once dispensed, prescription medications (Schedule H / H1) and cold-chain/temperature-sensitive products (such as insulin or vaccines) cannot be returned or restocked.",
          ],
        },
        {
          heading: "2. Eligible Return Exceptions",
          body: [
            "You may request a replacement or full refund within 7 days of delivery if an item arrives damaged in transit, expired or near-expiry (less than minimum shelf life disclosed at checkout), incorrect (wrong strength/item delivered), or subject to a manufacturer/regulatory recall.",
          ],
        },
        {
          heading: "3. Order Cancellation Before Dispatch",
          body: [
            "Orders may be cancelled without fee at any time prior to pharmacist verification and dispatch. If a prescription cannot be verified, the order will be automatically cancelled and refunded to the original payment method.",
          ],
        },
        {
          heading: "4. Refund Processing Time",
          body: [
            "Approved refunds are initiated within 3–5 business days back to the original payment source. Bank settlement may take an additional 2–5 business days depending on your provider.",
          ],
        },
      ]}
    />
  );
}
