import Link from "next/link";
import { Stethoscope, RefreshCcw, Truck, AlertTriangle, ArrowRight, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/PageShell";

const services = [
  {
    icon: Stethoscope,
    title: "Online Consultations",
    subtitle: "Speak with licensed pharmacists & clinicians",
    points: [
      "Dosage guidance and potential drug-interaction checks",
      "Clear explanation of OTC vs. prescription-only options",
      "Escalation to Registered Medical Practitioners when diagnosis is needed",
    ],
  },
  {
    icon: RefreshCcw,
    title: "Prescription Verification & Refills",
    subtitle: "Compliant Schedule H / H1 handling",
    points: [
      "Upload a legible prescription once per valid course",
      "Manual verification by our Registered Pharmacist prior to dispatch",
      "Optional refill reminders with fresh prescription checks when required",
    ],
  },
  {
    icon: Truck,
    title: "Cold-Chain Medication Delivery",
    subtitle: "Temperature-safe, tamper-evident shipping",
    points: [
      "2°C–8°C insulated gel-pack containers for sensitive medicines",
      "Discreet sealed pouches with GST invoice, batch & expiry log",
      "Delivery restricted to licensed serviceable PIN codes",
    ],
  },
];

export default function ServicesPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-[1200px] px-6 md:px-10 py-10 md:py-14">
        <div className="text-center max-w-[720px] mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F7EF] px-3.5 py-1 text-[12px] font-semibold text-[#16A36A]">
            Pharmacy Services
          </span>
          <h1 className="mt-4 text-[clamp(2rem,3.5vw,3rem)] font-semibold tracking-[-0.025em] text-[#172B3A]">
            Clinical care meets doorstep convenience.
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#64748B]">
            Every service follows strict safety checks so you receive authentic medications, accurate counseling, and timely delivery.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, subtitle, points }) => (
            <div
              key={title}
              className="rounded-[28px] bg-white border border-[#E2E8F0] p-7 shadow-[0_8px_28px_rgba(24,38,24,0.03)] flex flex-col"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F7EF] text-[#16A36A]">
                <Icon className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-[19px] font-semibold text-[#172B3A]">{title}</h2>
              <p className="mt-1 text-[13px] text-[#64748B]">{subtitle}</p>
              <ul className="mt-5 space-y-2.5 text-[13.5px] text-[#64748B] flex-1">
                {points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#16A36A]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/upload-prescription"
                className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#16A36A] hover:underline"
              >
                Start with a prescription <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>

        {/* Prohibited / Restricted Drug Compliance Notice */}
        <div className="mt-10 rounded-[26px] bg-[#E8F7EF] border border-[#E2E8F0] p-6 md:p-8 flex flex-col sm:flex-row items-start gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F7EF] text-[#145C45]">
            <AlertTriangle className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-[16px] font-semibold text-[#172B3A]">
              Strict Restriction on Habit-Forming &amp; Controlled Drugs
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#64748B]">
              In compliance with the NDPS Act and CDSCO guidelines, CityCare Pharmacy does not accept online orders for narcotic, psychotropic, or Schedule X substances. Emergency medical situations should always be directed to the nearest hospital or emergency helpline.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
