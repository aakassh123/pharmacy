"use client";

import { useState } from "react";
import { UploadCloud, FileCheck2, ShieldCheck, CheckCircle2, AlertCircle } from "lucide-react";
import { PageShell } from "@/components/PageShell";

export default function UploadPrescriptionPage() {
  const [fileName, setFileName] = useState<string | null>(null);
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!fileName || !patientName.trim() || !phone.trim() || !confirmed) return;
    setSubmitted(true);
  }

  return (
    <PageShell>
      <section className="mx-auto max-w-[1100px] px-6 md:px-10 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.9fr] gap-8 items-start">
          {/* Upload Form Card */}
          <div className="rounded-[28px] bg-white border border-[#E2E8F0] p-7 md:p-9 shadow-[0_10px_30px_rgba(24,38,24,0.04)]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F7EF] px-3 py-1 text-[11.5px] font-semibold text-[#16A36A]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Mandatory Rx Verification Gateway
            </span>
            <h1 className="mt-4 text-[clamp(1.75rem,3vw,2.35rem)] font-semibold tracking-[-0.025em] text-[#172B3A]">
              Upload your prescription
            </h1>
            <p className="mt-2 text-[14px] leading-relaxed text-[#64748B]">
              Prescription-only medicines (Schedule H / H1) are dispensed strictly after our Registered Pharmacist verifies a valid prescription issued by a Registered Medical Practitioner.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl bg-[#E8F7EF] border border-[#E2E8F0] p-7 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#16A36A]" />
                <h2 className="mt-3 text-[19px] font-semibold text-[#172B3A]">
                  Prescription received for verification
                </h2>
                <p className="mt-1.5 text-[13.5px] text-[#64748B]">
                  File <span className="font-semibold">{fileName}</span> has been queued for our Registered Pharmacist. We will contact{" "}
                  <span className="font-semibold">{patientName}</span> at{" "}
                  <span className="font-semibold">{phone}</span> once verified.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFileName(null);
                    setPatientName("");
                    setPhone("");
                    setNotes("");
                    setConfirmed(false);
                  }}
                  className="mt-5 rounded-full bg-[#172B3A] px-6 py-2.5 text-[13px] font-medium text-white cursor-pointer"
                >
                  Upload another prescription
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                {/* File Dropzone */}
                <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#E2E8F0] bg-[#F8FAF9] hover:bg-[#E8F7EF] transition-colors px-6 py-9 text-center cursor-pointer">
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  {fileName ? (
                    <>
                      <FileCheck2 className="h-9 w-9 text-[#16A36A]" />
                      <p className="mt-2.5 text-[14px] font-semibold text-[#172B3A]">
                        {fileName}
                      </p>
                      <p className="mt-1 text-[12px] text-[#64748B]">
                        Click to replace file
                      </p>
                    </>
                  ) : (
                    <>
                      <UploadCloud className="h-9 w-9 text-[#64748B]" />
                      <p className="mt-2.5 text-[14px] font-semibold text-[#172B3A]">
                        Click to select prescription (JPG, PNG, or PDF)
                      </p>
                      <p className="mt-1 text-[12px] text-[#64748B]">
                        Ensure doctor name, registration number, date, and medicine list are clearly legible.
                      </p>
                    </>
                  )}
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12.5px] font-medium text-[#64748B] mb-1.5">
                      Patient full name *
                    </label>
                    <input
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Enter patient name"
                      className="w-full rounded-full border border-[#E2E8F0] bg-[#F8FAF9] px-4 py-2.5 text-[13.5px] outline-none focus:border-[#16A36A] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[12.5px] font-medium text-[#64748B] mb-1.5">
                      Mobile number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full rounded-full border border-[#E2E8F0] bg-[#F8FAF9] px-4 py-2.5 text-[13.5px] outline-none focus:border-[#16A36A] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[12.5px] font-medium text-[#64748B] mb-1.5">
                    Notes for pharmacist (optional)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Allergies, preferred dosage pack, or delivery window..."
                    className="w-full rounded-2xl border border-[#E2E8F0] bg-[#F8FAF9] px-4 py-2.5 text-[13.5px] outline-none focus:border-[#16A36A] focus:bg-white"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-[12.5px] text-[#64748B] cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={confirmed}
                    onChange={(e) => setConfirmed(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#16A36A]"
                  />
                  <span>
                    I confirm this prescription is valid, issued by a Registered Medical Practitioner, and does not request restricted Schedule X / narcotic substances.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={!fileName}
                  className="w-full rounded-full py-3 text-[14px] font-medium text-white bg-gradient-to-b from-[#16A36A] to-[#145C45] shadow-[0_6px_18px_rgba(255,165,38,0.30)] hover:brightness-[1.03] disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
                >
                  Submit Prescription for Pharmacist Review
                </button>
              </form>
            )}
          </div>

          {/* Valid Prescription Checklist */}
          <aside className="space-y-5">
            <div className="rounded-[26px] bg-[#F8FAF9] border border-[#E2E8F0] p-6">
              <h2 className="text-[16.5px] font-semibold text-[#172B3A]">
                What makes a valid prescription?
              </h2>
              <ul className="mt-4 space-y-2.5 text-[13px] text-[#64748B]">
                {[
                  "Doctor's name, clinic address & medical registration number",
                  "Date of consultation (within valid refill period)",
                  "Patient's full name matching the order",
                  "Clear medicine names, strength, dosage & duration",
                  "Doctor's signature or verified digital stamp",
                ].map((rule) => (
                  <li key={rule} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#16A36A]" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[26px] bg-[#E8F7EF] border border-[#E2E8F0] p-6 flex items-start gap-3">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-[#145C45]" />
              <div className="text-[12.5px] leading-relaxed text-[#64748B]">
                <p className="font-semibold text-[#172B3A]">Privacy Notice</p>
                <p className="mt-1">
                  Uploaded prescriptions are treated as Sensitive Personal Data (SPDI), encrypted during transit, and never shared with advertisers.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
