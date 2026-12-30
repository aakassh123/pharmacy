"use client";

import Link from "next/link";
import { ShieldCheck, CheckCircle2, FileBadge2, Download, Printer } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { PHARMACY } from "@/lib/pharmacyData";

const rows = [
  ["Licence Holder", PHARMACY.licenseHolder],
  ["Drug Licence No.", PHARMACY.licenseNumber],
  ["Licence Type", PHARMACY.licenseType],
  ["Issued By", PHARMACY.issuingAuthority],
  ["Valid From", PHARMACY.issueDate],
  ["Valid Upto", PHARMACY.validUntil],
];

export default function LicenseDetailsPage() {
  return (
    <PageShell>
      {/* Top Banner */}
      <section className="w-full medical-banner-bg border-b border-[#d5e7f7]">
        <div className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-10 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-[-0.025em] text-[#09315e]">
              Licence Details
            </h1>
            <p className="mt-1.5 text-[15px] text-[#415c76]">
              Our Authorized Drug Licence &amp; Legal Information
            </p>
            <nav aria-label="Breadcrumb" className="mt-4 text-[13px] text-[#5c758f]">
              <Link href="/" className="text-[#0b62b8] font-medium hover:underline">
                Home
              </Link>
              <span className="mx-2">›</span>
              <span>Licence Details</span>
            </nav>
          </div>
          <div className="hidden md:flex h-24 w-44 items-center justify-center rounded-2xl bg-white/80 border border-[#cfe2f5] shadow-sm">
            <div className="text-center">
              <FileBadge2 className="mx-auto h-9 w-9 text-[#0b62b8]" />
              <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-[#09315e]">
                Drug Licence
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-10 md:py-12 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 items-stretch">
          {/* Left: Drug Licence Information Table */}
          <div className="rounded-2xl bg-white border border-[#dbe8f5] p-6 md:p-8 shadow-[0_6px_22px_rgba(9,49,94,0.04)]">
            <h2 className="flex items-center gap-2 text-[20px] font-bold text-[#09315e] pb-4 border-b border-[#e8f0f8]">
              <FileBadge2 className="h-5 w-5 text-[#0b62b8]" />
              Drug Licence Information
            </h2>

            <dl className="mt-4 divide-y divide-[#eef3f8]">
              {rows.map(([label, value]) => (
                <div
                  key={label}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-[190px_1fr] gap-1 sm:gap-4 text-[14px]"
                >
                  <dt className="font-semibold text-[#314b66] text-[12.5px] sm:text-[14px] uppercase sm:normal-case tracking-wide sm:tracking-normal">
                    {label}
                  </dt>
                  <dd className="text-[#09315e] font-medium break-words">
                    <span className="hidden sm:inline mr-1">:</span>
                    {value}
                  </dd>
                </div>
              ))}
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[190px_1fr] gap-1.5 sm:gap-4 text-[14px] items-start sm:items-center">
                <dt className="font-semibold text-[#314b66] text-[12.5px] sm:text-[14px] uppercase sm:normal-case tracking-wide sm:tracking-normal">
                  Status
                </dt>
                <dd className="flex items-center gap-2">
                  <span className="hidden sm:inline">:</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f7ec] px-3 py-1 text-[12px] font-bold text-[#14853b]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {PHARMACY.status}
                  </span>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: Licence Certificate Preview Card */}
          <div className="rounded-2xl bg-white border border-[#dbe8f5] p-6 md:p-8 shadow-[0_6px_22px_rgba(9,49,94,0.04)] flex flex-col items-center justify-between">
            <div className="w-full">
              <h2 className="flex items-center gap-2 text-[20px] font-bold text-[#09315e] pb-4 border-b border-[#e8f0f8]">
                <ShieldCheck className="h-5 w-5 text-[#0b62b8]" />
                Licence Certificate
              </h2>
            </div>

            {/* Clean Framed Certificate Visual */}
            <div className="my-6 w-full max-w-[290px] rounded-lg border-[6px] border-[#b79c63] bg-[#fdfbf4] p-6 text-center shadow-[0_10px_24px_rgba(9,49,94,0.08)]">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#09315e]/10 text-[#09315e]">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#4b5c6e]">
                State Food &amp; Drug Administration
              </p>
              <p className="mt-2 text-[20px] font-bold text-[#09315e]">
                Drug Licence
              </p>
              <p className="text-[12.5px] font-semibold text-[#314b66]">
                ({PHARMACY.licenseType})
              </p>
              <div className="mt-4 pt-3 border-t border-[#e5dcc3] text-[11px] text-[#5c5340]">
                Licence No.: <span className="font-bold">{PHARMACY.licenseNumber}</span>
                <br />
                Placeholder Preview — Upload PDF Copy
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="w-full max-w-[290px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0b62b8] px-6 py-3 text-[13.5px] font-semibold text-white hover:bg-[#084b90] transition-colors cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>View / Download Certificate</span>
              <Printer className="h-3.5 w-3.5 opacity-80" />
            </button>
          </div>
        </div>

        {/* Bottom Statutory Compliance Callout */}
        <div className="rounded-2xl bg-[#edf9f1] border border-[#cdebd7] px-6 py-4 flex items-center gap-3 text-[14px] text-[#174e2c]">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1ea84c]" />
          <p>
            We are a legally authorized pharmacy, operating in compliance with the{" "}
            <span className="font-semibold">Drugs and Cosmetics Act, 1940</span> and{" "}
            <span className="font-semibold">Rules, 1945</span>.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
