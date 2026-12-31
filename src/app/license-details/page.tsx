import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  CalendarCheck2,
  UserCheck,
  Clock,
  CheckCircle2,
  FileText,
  Phone,
  SearchCheck,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { LicenseCards } from "@/components/LicenseCards";
import { PHARMACY } from "@/lib/pharmacyData";

const summaryStats = [
  {
    icon: ShieldCheck,
    label: "Active Licences",
    value: "2 Valid (Form 20 & 21)",
    tone: "bg-[#eaf3fc] text-[#0b62b8]",
  },
  {
    icon: CalendarCheck2,
    label: "Valid Until",
    value: PHARMACY.validUntil,
    tone: "bg-[#eaf7ee] text-[#1ea84c]",
  },
  {
    icon: UserCheck,
    label: "On-Duty Pharmacists",
    value: `${PHARMACY.pharmacists.length} Registered`,
    tone: "bg-[#eaf3fc] text-[#0b62b8]",
  },
  {
    icon: Clock,
    label: "Records Updated",
    value: PHARMACY.lastUpdated,
    tone: "bg-[#eaf7ee] text-[#1ea84c]",
  },
];

const visitorGuide = [
  {
    step: "1",
    icon: SearchCheck,
    title: "Check Licence Number",
    text: "Click 'Copy ID' on either licence card above to verify the store number directly with your State Drug Control portal.",
  },
  {
    step: "2",
    icon: FileText,
    title: "Prescription Safety",
    text: "Everyday OTC items are sold freely, while Schedule H & H1 medicines are dispensed only with a valid doctor's prescription.",
  },
  {
    step: "3",
    icon: Phone,
    title: "Ask Our Pharmacist",
    text: `Have a question about a medicine, dosage, or bill? Call ${PHARMACY.phone} during opening hours or visit our store.`,
  },
];

export default function LicenseDetailsPage() {
  return (
    <PageShell>
      {/* Top Banner */}
      <section className="w-full medical-banner-bg border-b border-[#d5e7f7]">
        <div className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-10 md:py-12">
          <nav aria-label="Breadcrumb" className="text-[13px] text-[#5c758f]">
            <Link href="/" className="text-[#0b62b8] font-medium hover:underline">
              Home
            </Link>
            <span className="mx-2">›</span>
            <span>Licence Details</span>
          </nav>
          <h1 className="mt-2 text-[clamp(1.9rem,3.6vw,2.75rem)] font-bold tracking-[-0.025em] text-[#09315e]">
            Pharmacy Licence &amp; Pharmacist Details
          </h1>
          <p className="mt-2 max-w-[660px] text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#3f5973]">
            Simple, transparent proof that {PHARMACY.name} is properly licensed,
            regularly updated, and supervised by qualified pharmacists.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-10 md:py-12 space-y-12">
        {/* STEP 1: At-a-Glance Quick Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {summaryStats.map(({ icon: Icon, label, value, tone }) => (
            <div
              key={label}
              className="rounded-2xl bg-white border border-[#dbe8f5] p-5 shadow-[0_6px_20px_rgba(9,49,94,0.035)] flex items-center gap-3.5"
            >
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tone}`}>
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[12px] font-medium text-[#5f7892]">{label}</p>
                <p className="text-[15px] font-bold text-[#09315e] truncate">
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* STEP 2: Official Licences (Side-by-Side, Plain-English Cards) */}
        <div className="space-y-5">
          <div>
            <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0b62b8]">
              Part 1 • Government Approvals
            </span>
            <h2 className="mt-1 text-[clamp(1.5rem,2.8vw,2.1rem)] font-bold tracking-[-0.02em] text-[#09315e]">
              Active Retail Drug Licences
            </h2>
            <p className="mt-1 text-[14px] text-[#506a84]">
              Every medical shop must hold Form 20 (general medicines) and Form 21 (vaccines &amp; special drugs).
            </p>
          </div>
          <LicenseCards />
        </div>

        {/* STEP 3: Registered Pharmacists on Duty */}
        <div className="space-y-5">
          <div>
            <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0b62b8]">
              Part 2 • Qualified Supervision
            </span>
            <h2 className="mt-1 text-[clamp(1.5rem,2.8vw,2.1rem)] font-bold tracking-[-0.02em] text-[#09315e]">
              Registered Pharmacists on Duty
            </h2>
            <p className="mt-1 text-[14px] text-[#506a84]">
              Licensed professionals who check prescriptions, verify medicines, and explain safe dosage to every customer.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {PHARMACY.pharmacists.map((ph) => (
              <div
                key={ph.registrationNo}
                className="hover-lift rounded-[22px] bg-white border border-[#dbe8f5] p-6 shadow-[0_8px_24px_rgba(9,49,94,0.04)] flex flex-col sm:flex-row items-start gap-5"
              >
                <div className="relative h-[160px] w-[140px] shrink-0 overflow-hidden rounded-2xl border border-[#d6e4f2] bg-[#edf5fc]">
                  <Image
                    src={ph.photo}
                    alt={`${ph.name} — Registered Pharmacist`}
                    fill
                    sizes="150px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-[19px] font-bold text-[#09315e]">
                    {ph.name}
                  </h3>
                  <p className="text-[13.5px] text-[#55708a]">{ph.qualification}</p>

                  <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#e6f7ec] px-3 py-1 text-[12px] font-bold text-[#0c7a49]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {ph.status}
                  </span>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px] rounded-xl bg-[#f7fafd] border border-[#e6eff7] p-3">
                    <div>
                      <p className="text-[11.5px] text-[#6c8196]">Council Reg. No.</p>
                      <p className="font-bold text-[#09315e] break-all tabular-nums">
                        {ph.registrationNo}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11.5px] text-[#6c8196]">Registered With</p>
                      <p className="font-bold text-[#09315e]">{ph.authority}</p>
                    </div>
                  </div>

                  <p className="mt-3 text-[12px] text-[#6c8196]">
                    Last Verified:{" "}
                    <span className="font-bold text-[#09315e]">{ph.updated}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* STEP 4: Easy 3-Point Citizen Guide */}
        <div className="rounded-[24px] bg-[#f4f9ff] border border-[#d6e7f7] p-6 sm:p-8">
          <h2 className="text-[20px] sm:text-[22px] font-bold text-[#09315e]">
            What This Means For You
          </h2>
          <p className="mt-1 text-[14px] text-[#4c6680]">
            Three simple checks to help you buy medicines safely and confidently:
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {visitorGuide.map(({ step, icon: Icon, title, text }) => (
              <div
                key={step}
                className="rounded-2xl bg-white border border-[#dce8f5] p-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf3fc] text-[#0b62b8]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6c8196]">
                    Step {step}
                  </span>
                </div>
                <h3 className="mt-4 text-[16px] font-bold text-[#09315e]">
                  {title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4f6780]">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
