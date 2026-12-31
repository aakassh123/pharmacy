import { Building2 } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { LicenseAndPharmacistsSection } from "@/components/LicenseAndPharmacistsSection";
import { PHARMACY } from "@/lib/pharmacyData";

export default function AboutPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-12 pt-10 pb-6">
        <div className="rounded-[28px] bg-[#16A36A] text-white p-8 md:p-11">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-[12px] font-semibold text-[#E8F7EF]">
            <Building2 className="h-3.5 w-3.5" />
            Official Pharmacy Credentials
          </span>
          <h1 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] font-semibold tracking-[-0.025em] max-w-[780px] leading-[1.12]">
            {PHARMACY.name} — Licensed Retail &amp; Online Pharmacy
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-white/85 max-w-[720px]">
            Operating from verified licensed retail premises under active license{" "}
            <span className="font-semibold text-white">{PHARMACY.licenseNumber}</span>{" "}
            (valid until {PHARMACY.validUntil}) with {PHARMACY.pharmacists.length} registered D Pharma pharmacists currently appointed.
          </p>
        </div>
      </section>

      <LicenseAndPharmacistsSection />
    </PageShell>
  );
}
