"use client";

import { useState } from "react";
import {
  ShieldCheck,
  Store,
  UserSquare2,
  MapPin,
  Landmark,
  Copy,
  Check,
  CheckCircle2,
  FileCheck2,
} from "lucide-react";
import { PHARMACY } from "@/lib/pharmacyData";

type ViewMode = "both" | "form20" | "form21";

const formSummaries = [
  "Non-biological drugs (Schedule H, H1 & OTC formulations) under Rule 61(1)",
  "Biological & special products (Schedule C & C(1), vaccines, insulin) under Rule 61(2)",
];

export function LicenseCards() {
  const [view, setView] = useState<ViewMode>("both");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [form20, form21] = PHARMACY.licenses;
  const activeList =
    view === "form20" ? [form20] : view === "form21" ? [form21] : [form20, form21];

  async function handleCopy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(value);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <div className="overflow-hidden rounded-[24px] bg-white border border-[#E2E8F0] shadow-[0_12px_34px_rgba(23,43,58,0.05)]">
      {/* Top Unified Dark Green Header + Segmented View Tabs */}
      <div className="bg-[#145C45] text-white px-6 py-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#E8F7EF]">
            <FileCheck2 className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-[18px] sm:text-[20px] font-bold tracking-[-0.015em]">
              Official Drug Licence Registry
            </h3>
            <p className="text-[12.5px] text-[#E8F7EF]/85">
              Single verified record under Drugs &amp; Cosmetics Rules, 1945
            </p>
          </div>
        </div>

        {/* Clean Segmented Pill Filter */}
        <div className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-white/10 p-1 w-fit">
          {[
            { id: "both", label: "Compare Both" },
            { id: "form20", label: "Form 20" },
            { id: "form21", label: "Form 21" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setView(tab.id as ViewMode)}
              className={`rounded-lg px-3.5 py-1.5 text-[12.5px] font-semibold transition-all cursor-pointer ${
                view === tab.id
                  ? "bg-white text-[#145C45] shadow-sm"
                  : "text-[#E8F7EF] hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile scroll hint when comparing both */}
      {view === "both" && (
        <div className="sm:hidden bg-[#E8F7EF] border-b border-[#E2E8F0] px-4 py-1.5 text-[11.5px] font-semibold text-[#145C45] text-right">
          Swipe horizontally to compare →
        </div>
      )}

      {/* Unified Scannable Comparison Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left border-collapse">
          <thead>
            <tr className="bg-[#E8F7EF] border-b border-[#E2E8F0] text-[13px] font-bold text-[#172B3A]">
              <th className="px-4 py-3.5 sm:px-6 sm:py-4 w-[170px] sm:w-[210px]">Statutory Field</th>
              {activeList.map((lic) => (
                <th key={lic.licenseNumber} className="px-4 py-3.5 sm:px-6 sm:py-4">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#16A36A] shrink-0" />
                    <span>{lic.label}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E2E8F0] text-[13.5px] sm:text-[14px]">
            <tr className="hover:bg-[#F8FAF9]">
              <td className="px-4 py-3.5 sm:px-6 sm:py-4 font-semibold text-[#64748B] align-top">
                Drugs Covered
              </td>
              {activeList.map((lic) => {
                const idx = PHARMACY.licenses.indexOf(lic);
                return (
                  <td key={lic.licenseNumber} className="px-4 py-3.5 sm:px-6 sm:py-4 text-[#172B3A] leading-relaxed">
                    {formSummaries[idx] ?? formSummaries[0]}
                  </td>
                );
              })}
            </tr>

            <tr className="hover:bg-[#F8FAF9]">
              <td className="px-4 py-3.5 sm:px-6 sm:py-4 font-semibold text-[#64748B]">
                Licence Number
              </td>
              {activeList.map((lic) => {
                const isCopied = copiedId === lic.licenseNumber;
                return (
                  <td key={lic.licenseNumber} className="px-4 py-3.5 sm:px-6 sm:py-4">
                    <div className="inline-flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[14.5px] font-bold text-[#172B3A] bg-[#E8F7EF] border border-[#E2E8F0] rounded-lg px-3 py-1">
                        {lic.licenseNumber}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(lic.licenseNumber)}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[12px] font-semibold text-[#16A36A] hover:bg-[#E8F7EF] hover:text-[#145C45] transition-colors cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#16A36A]" />
                            <span className="text-[#145C45]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </td>
                );
              })}
            </tr>

            <tr className="hover:bg-[#F8FAF9]">
              <td className="px-4 py-3.5 sm:px-6 sm:py-4 font-semibold text-[#64748B]">
                Current Status
              </td>
              {activeList.map((lic) => (
                <td key={lic.licenseNumber} className="px-4 py-3.5 sm:px-6 sm:py-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F7EF] border border-[#E2E8F0] px-3 py-1 text-[12px] font-bold text-[#145C45]">
                    <span className="h-2 w-2 rounded-full bg-[#16A36A]" />
                    Active &amp; Valid
                  </span>
                </td>
              ))}
            </tr>

            <tr className="hover:bg-[#F8FAF9]">
              <td className="px-4 py-3.5 sm:px-6 sm:py-4 font-semibold text-[#64748B]">
                Date of Issue
              </td>
              {activeList.map((lic) => (
                <td key={lic.licenseNumber} className="px-4 py-3.5 sm:px-6 sm:py-4 font-semibold text-[#172B3A]">
                  {lic.issueDate}
                </td>
              ))}
            </tr>

            <tr className="hover:bg-[#F8FAF9]">
              <td className="px-4 py-3.5 sm:px-6 sm:py-4 font-semibold text-[#64748B]">
                Valid Until
              </td>
              {activeList.map((lic) => (
                <td key={lic.licenseNumber} className="px-4 py-3.5 sm:px-6 sm:py-4 font-bold text-[#16A36A]">
                  {lic.validUntil}
                </td>
              ))}
            </tr>

            <tr className="hover:bg-[#F8FAF9]">
              <td className="px-4 py-3.5 sm:px-6 sm:py-4 font-semibold text-[#64748B]">
                Last Updated
              </td>
              {activeList.map((lic) => (
                <td key={lic.licenseNumber} className="px-4 py-3.5 sm:px-6 sm:py-4 text-[#64748B]">
                  {lic.lastUpdated}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Single Shared Establishment Info Strip */}
      <div className="bg-[#F8FAF9] border-t border-[#E2E8F0] px-5 py-6 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        <div>
          <p className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
            <Store className="h-3.5 w-3.5 text-[#16A36A]" />
            Licensed Premises Name
          </p>
          <p className="mt-1.5 text-[15px] font-bold text-[#172B3A]">
            {PHARMACY.name}
          </p>
          <span className="mt-1 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#16A36A]">
            <CheckCircle2 className="h-3 w-3" />
            Retail Pharmacy (Schedule H / H1)
          </span>
        </div>

        <div>
          <p className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
            <UserSquare2 className="h-3.5 w-3.5 text-[#16A36A]" />
            Licensee / Proprietor
          </p>
          <p className="mt-1.5 text-[15px] font-bold text-[#172B3A]">
            {PHARMACY.licenseHolder}
          </p>
          <p className="mt-0.5 text-[12px] text-[#64748B]">Authorized Retail Licensee</p>
        </div>

        <div>
          <p className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
            <MapPin className="h-3.5 w-3.5 text-[#16A36A]" />
            Registered Shop Address
          </p>
          <p className="mt-1.5 text-[13px] font-medium leading-relaxed text-[#172B3A] break-words">
            {PHARMACY.address}
          </p>
        </div>

        <div>
          <p className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
            <Landmark className="h-3.5 w-3.5 text-[#16A36A]" />
            Issued By
          </p>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#64748B] break-words">
            {PHARMACY.issuingAuthority}
          </p>
        </div>
      </div>
    </div>
  );
}
