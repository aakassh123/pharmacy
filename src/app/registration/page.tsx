import Image from "next/image";
import Link from "next/link";
import { UserCheck, CheckCircle2, FileText } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { PHARMACY } from "@/lib/pharmacyData";

export default function RegistrationPage() {
  const lead = PHARMACY.pharmacists[0];

  return (
    <PageShell>
      {/* Top Banner */}
      <section className="w-full medical-banner-bg border-b border-[#d5e7f7]">
        <div className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-10 md:py-12">
          <h1 className="text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-[-0.025em] text-[#09315e]">
            Pharmacist Registration
          </h1>
          <p className="mt-1.5 text-[15px] text-[#415c76]">
            Details of Our Registered Pharmacist
          </p>
          <nav aria-label="Breadcrumb" className="mt-4 text-[13px] text-[#5c758f]">
            <Link href="/" className="text-[#0b62b8] font-medium hover:underline">
              Home
            </Link>
            <span className="mx-2">›</span>
            <span>Registration</span>
          </nav>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-10 md:py-12 space-y-6">
        {/* Primary Registered Pharmacist Card matching mockup */}
        <div className="rounded-2xl bg-white border border-[#dbe8f5] p-6 md:p-8 shadow-[0_6px_22px_rgba(9,49,94,0.04)] grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8 items-center">
          <div className="relative h-[260px] w-full overflow-hidden rounded-2xl border border-[#dce8f5] bg-[#edf5fc]">
            <Image
              src={lead.photo}
              alt={lead.name}
              fill
              sizes="260px"
              className="object-cover object-top"
            />
          </div>

          <div>
            <h2 className="flex items-center gap-2 text-[20px] font-bold text-[#09315e] pb-4 border-b border-[#e8f0f8]">
              <UserCheck className="h-5 w-5 text-[#0b62b8]" />
              Registered Pharmacist Details
            </h2>

            <dl className="mt-4 divide-y divide-[#eef3f8] text-[14.5px]">
              <div className="py-3 grid grid-cols-1 sm:grid-cols-[210px_1fr] gap-1 sm:gap-4">
                <dt className="font-semibold text-[#314b66] text-[12.5px] sm:text-[14.5px] uppercase sm:normal-case tracking-wide sm:tracking-normal">Pharmacist Name</dt>
                <dd className="font-semibold text-[#09315e]"><span className="hidden sm:inline mr-1">:</span>{lead.name}</dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-[210px_1fr] gap-1 sm:gap-4">
                <dt className="font-semibold text-[#314b66] text-[12.5px] sm:text-[14.5px] uppercase sm:normal-case tracking-wide sm:tracking-normal">Qualification</dt>
                <dd className="text-[#09315e]"><span className="hidden sm:inline mr-1">:</span>{lead.qualification}</dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-[210px_1fr] gap-1 sm:gap-4">
                <dt className="font-semibold text-[#314b66] text-[12.5px] sm:text-[14.5px] uppercase sm:normal-case tracking-wide sm:tracking-normal">Registration No.</dt>
                <dd className="font-medium text-[#09315e] tabular-nums"><span className="hidden sm:inline mr-1">:</span>{lead.registrationNo}</dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-[210px_1fr] gap-1 sm:gap-4">
                <dt className="font-semibold text-[#314b66] text-[12.5px] sm:text-[14.5px] uppercase sm:normal-case tracking-wide sm:tracking-normal">State Pharmacy Council</dt>
                <dd className="text-[#09315e]"><span className="hidden sm:inline mr-1">:</span>{lead.authority}</dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-[210px_1fr] gap-1.5 sm:gap-4 items-start sm:items-center">
                <dt className="font-semibold text-[#314b66] text-[12.5px] sm:text-[14.5px] uppercase sm:normal-case tracking-wide sm:tracking-normal">Registration Status</dt>
                <dd className="flex items-center gap-2">
                  <span className="hidden sm:inline">:</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f7ec] px-3 py-1 text-[12px] font-bold text-[#14853b]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {lead.status}
                  </span>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Two Certificate PDF Download Cards matching mockup */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            {
              title: "Pharmacist Registration Certificate",
              sub: "View / Download (PDF)",
            },
            {
              title: "Qualification Certificate",
              sub: "View / Download (PDF)",
            },
          ].map((doc) => (
            <Link
              key={doc.title}
              href="/license-details"
              className="group rounded-2xl bg-[#f7fbff] border border-[#dce8f5] p-5 flex items-center gap-4 hover:border-[#9ec4ea] hover:shadow-md transition-all"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fef0f0] text-[#d94141]">
                <FileText className="h-6 w-6" />
              </span>
              <div>
                <p className="text-[15px] font-bold text-[#09315e] group-hover:text-[#0b62b8]">
                  {doc.title}
                </p>
                <p className="text-[13px] font-medium text-[#0b62b8]">
                  {doc.sub}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Additional Pharmacist Card */}
        {PHARMACY.pharmacists[1] && (
          <div className="rounded-2xl bg-white border border-[#dbe8f5] p-6 shadow-[0_6px_22px_rgba(9,49,94,0.03)] flex flex-col sm:flex-row items-center gap-5">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-[#dce8f5]">
              <Image
                src={PHARMACY.pharmacists[1].photo}
                alt={PHARMACY.pharmacists[1].name}
                fill
                sizes="96px"
                className="object-cover object-top"
              />
            </div>
            <div className="text-center sm:text-left">
              <p className="text-[17px] font-bold text-[#09315e]">
                {PHARMACY.pharmacists[1].name}
              </p>
              <p className="text-[13.5px] text-[#455e78]">
                {PHARMACY.pharmacists[1].qualification} • Reg. No.{" "}
                <span className="font-semibold">{PHARMACY.pharmacists[1].registrationNo}</span>
              </p>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#e6f7ec] px-3 py-0.5 text-[11.5px] font-bold text-[#14853b]">
                <CheckCircle2 className="h-3 w-3" />
                {PHARMACY.pharmacists[1].status}
              </span>
            </div>
          </div>
        )}
      </section>
    </PageShell>
  );
}
