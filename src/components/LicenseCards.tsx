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
  "Everyday prescription & OTC medicines (tablets, syrups, capsules)",
  "Special biological & temperature-sensitive drugs (vaccines, insulin, injections)",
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
    <div className="overflow-hidden rounded-[24px] bg-white border border-[#d4e3f2] shadow-[0_12px_34px_rgba(9,49,94,0.06)]">
      {/* Top Unified Header + Segmented View Tabs */}
      <div className="bg-[#09315e] text-white px-6 py-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#66e393]">
            <FileCheck2 className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-[18px] sm:text-[20px] font-bold tracking-[-0.015em]">
              Official Drug Licence Registry
            </h3>
            <p className="text-[12.5px] text-blue-100/85">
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
                  ? "bg-white text-[#09315e] shadow-sm"
                  : "text-blue-100 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Unified Scannable Comparison Table (No duplicate wall of cards!) */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[580px] text-left border-collapse">
          <thead>
            <tr className="bg-[#f2f7fd] border-b border-[#dde8f5] text-[13px] font-bold text-[#09315e]">
              <th className="px-6 py-4 w-[210px]">Detail</th>
              {activeList.map((lic) => (
                <th key={lic.licenseNumber} className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#0b62b8] shrink-0" />
                    <span>{lic.label}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#ebf1f8] text-[14px]">
            {/* Plain-English Purpose */}
            <tr className="hover:bg-[#f9fcff]">
              <td className="px-6 py-4 font-semibold text-[#4f6882] align-top">
                What It Covers
              </td>
              {activeList.map((lic) => {
                const idx = PHARMACY.licenses.indexOf(lic);
                return (
                  <td key={lic.licenseNumber} className="px-6 py-4 text-[#1e3852] leading-relaxed">
                    {formSummaries[idx] ?? formSummaries[0]}
                  </td>
                );
              })}
            </tr>

            {/* License Number + Inline Copy */}
            <tr className="hover:bg-[#f9fcff]">
              <td className="px-6 py-4 font-semibold text-[#4f6882]">
                Licence Number
              </td>
              {activeList.map((lic) => {
                const isCopied = copiedId === lic.licenseNumber;
                return (
                  <td key={lic.licenseNumber} className="px-6 py-4">
                    <div className="inline-flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[14.5px] font-bold text-[#09315e] bg-[#edf5fc] border border-[#d6e5f5] rounded-lg px-3 py-1">
                        {lic.licenseNumber}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(lic.licenseNumber)}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[12px] font-semibold text-[#0b62b8] hover:bg-[#edf5fc] transition-colors cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#1ea84c]" />
                            <span className="text-[#0c7a49]">Copied</span>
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

            {/* Status */}
            <tr className="hover:bg-[#f9fcff]">
              <td className="px-6 py-4 font-semibold text-[#4f6882]">
                Current Status
              </td>
              {activeList.map((lic) => (
                <td key={lic.licenseNumber} className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f7ec] border border-[#bce8ca] px-3 py-1 text-[12px] font-bold text-[#0c7a49]">
                    <span className="h-2 w-2 rounded-full bg-[#1ea84c]" />
                    Active &amp; Valid
                  </span>
                </td>
              ))}
            </tr>

            {/* Dates */}
            <tr className="hover:bg-[#f9fcff]">
              <td className="px-6 py-4 font-semibold text-[#4f6882]">
                Date of Issue
              </td>
              {activeList.map((lic) => (
                <td key={lic.licenseNumber} className="px-6 py-4 font-semibold text-[#09315e]">
                  {lic.issueDate}
                </td>
              ))}
            </tr>

            <tr className="hover:bg-[#f9fcff]">
              <td className="px-6 py-4 font-semibold text-[#4f6882]">
                Valid Until
              </td>
              {activeList.map((lic) => (
                <td key={lic.licenseNumber} className="px-6 py-4 font-bold text-[#0c7a49]">
                  {lic.validUntil}
                </td>
              ))}
            </tr>

            <tr className="hover:bg-[#f9fcff]">
              <td className="px-6 py-4 font-semibold text-[#4f6882]">
                Last Updated
              </td>
              {activeList.map((lic) => (
                <td key={lic.licenseNumber} className="px-6 py-4 text-[#2e4863]">
                  {lic.lastUpdated}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Single Shared Establishment Info Strip (Zero Duplicate Text!) */}
      <div className="bg-[#f6fafe] border-t border-[#dde8f5] px-6 py-6 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div>
          <p className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#5c758f]">
            <Store className="h-3.5 w-3.5 text-[#0b62b8]" />
            Pharmacy Name
          </p>
          <p className="mt-1.5 text-[15px] font-bold text-[#09315e]">
            {PHARMACY.name}
          </p>
          <span className="mt-1 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#0c7a49]">
            <CheckCircle2 className="h-3 w-3" />
            Verified Retail Store
          </span>
        </div>

        <div>
          <p className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#5c758f]">
            <UserSquare2 className="h-3.5 w-3.5 text-[#0b62b8]" />
            Licence Holder
          </p>
          <p className="mt-1.5 text-[15px] font-bold text-[#09315e]">
            {PHARMACY.licenseHolder}
          </p>
          <p className="mt-0.5 text-[12px] text-[#607994]">Proprietor / Authorized Person</p>
        </div>

        <div>
          <p className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#5c758f]">
            <MapPin className="h-3.5 w-3.5 text-[#0b62b8]" />
            Registered Shop Address
          </p>
          <p className="mt-1.5 text-[13px] font-medium leading-relaxed text-[#09315e] break-words">
            {PHARMACY.address}
          </p>
        </div>

        <div>
          <p className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#5c758f]">
            <Landmark className="h-3.5 w-3.5 text-[#0b62b8]" />
            Issued By
          </p>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#253f59] break-words">
            {PHARMACY.issuingAuthority}
          </p>
        </div>
      </div>
    </div>
  );
}
