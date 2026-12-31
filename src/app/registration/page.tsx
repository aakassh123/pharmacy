import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Info } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { PHARMACY } from "@/lib/pharmacyData";

export default function RegistrationPage() {
  return (
    <PageShell>
      {/* Top Banner matching Screenshot 3 */}
      <section className="relative w-full overflow-hidden medical-banner-bg border-b border-[#d5e7f7]">
        <svg
          aria-hidden="true"
          viewBox="0 0 200 200"
          className="pointer-events-none absolute right-[-20px] md:right-[4%] top-1/2 -translate-y-1/2 h-[220px] w-[220px] text-[#0b62b8]/[0.07]"
          fill="currentColor"
        >
          <path d="M72 18h56v54h54v56h-54v54H72v-54H18V72h54V18z" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-10 md:py-12">
          <nav aria-label="Breadcrumb" className="text-[13px] text-[#5c758f]">
            <Link href="/" className="text-[#0b62b8] font-medium hover:underline">
              Home
            </Link>
            <span className="mx-2">›</span>
            <span>Registered Pharmacists</span>
          </nav>

          <h1 className="mt-2 text-[clamp(1.9rem,3.6vw,2.8rem)] font-bold tracking-[-0.025em] leading-[1.12] text-[#09315e] max-w-[680px]">
            Registered Pharmacists Appointed at Our Pharmacy
          </h1>
          <p className="mt-2 text-[14.5px] sm:text-[15px] text-[#415c76]">
            Only pharmacists whose appointment is currently active are listed on this page.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-10 md:py-12 space-y-6">
        {/* 2-Column Horizontal Pharmacist Cards matching Screenshot 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PHARMACY.pharmacists.map((ph) => (
            <div
              key={ph.registrationNo}
              className="hover-lift rounded-[20px] bg-white border border-[#dbe8f5] p-6 shadow-[0_6px_22px_rgba(9,49,94,0.04)] flex flex-col sm:flex-row items-start gap-5"
            >
              <div className="relative h-[165px] w-[144px] shrink-0 overflow-hidden rounded-2xl border border-[#d6e4f2] bg-[#edf5fc]">
                <Image
                  src={ph.photo}
                  alt={`${ph.name} — Registered Pharmacist`}
                  fill
                  sizes="150px"
                  className="object-cover object-top"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h2 className="text-[20px] font-bold text-[#09315e]">
                  {ph.name}
                </h2>
                <p className="text-[14px] text-[#55708a]">{ph.qualification}</p>

                <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#e6f7ec] px-3 py-1 text-[12px] font-bold text-[#0c7a49]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {ph.status}
                </span>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
                  <div>
                    <p className="text-[#6c8196]">Registration No.</p>
                    <p className="font-bold text-[#09315e] break-all tabular-nums">
                      {ph.registrationNo}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#6c8196]">Registration Authority</p>
                    <p className="font-bold text-[#09315e]">{ph.authority}</p>
                  </div>
                </div>

                <p className="mt-3.5 text-[12px] text-[#6c8196]">
                  Information Updated:{" "}
                  <span className="font-bold text-[#09315e]">{ph.updated}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Info Banner matching Screenshot 3 */}
        <div className="rounded-xl bg-[#edf5fc] border border-[#d4e5f7] px-5 py-4 flex items-start gap-3 text-[13.5px] text-[#284562]">
          <Info className="h-4.5 w-4.5 shrink-0 mt-0.5 text-[#0b62b8]" />
          <p>
            Registration details can be verified with the State Pharmacy Council or registration authority shown on each profile.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
