"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  FileText,
  ArrowRight,
  CheckCircle2,
  Pill,
  SunMedium,
  PlusSquare,
  Activity,
  Baby,
  Sparkles,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { PHARMACY } from "@/lib/pharmacyData";

type Availability = "In stock" | "Limited stock" | "Out of stock";

interface MedicineItem {
  name: string;
  category: string;
  availability: Availability;
  quantity: number;
  mrp: number;
  offerPrice: number;
  rx: boolean;
}

const categories = [
  {
    title: "General Medicines",
    desc: "Commonly used medicines (as per prescription)",
    icon: Pill,
    tone: "bg-[#eaf3fc] text-[#0b62b8]",
  },
  {
    title: "Vitamins & Supplements",
    desc: "Daily nutrition & immunity support",
    icon: SunMedium,
    tone: "bg-[#fff6e5] text-[#d48200]",
  },
  {
    title: "First Aid Essentials",
    desc: "Bandages, antiseptic & more",
    icon: PlusSquare,
    tone: "bg-[#fef0f0] text-[#d94141]",
  },
  {
    title: "Healthcare Devices",
    desc: "BP Monitor, Glucometer, Thermometer",
    icon: Activity,
    tone: "bg-[#eaf3fc] text-[#0b62b8]",
  },
  {
    title: "Baby Care",
    desc: "Baby hygiene & care products",
    icon: Baby,
    tone: "bg-[#fef4f7] text-[#c73c76]",
  },
  {
    title: "Personal Care",
    desc: "Daily hygiene & wellness products",
    icon: Sparkles,
    tone: "bg-[#eaf7ee] text-[#1ea84c]",
  },
];

const MEDICINES: MedicineItem[] = [
  { name: "TAB PARACETAMOL 500MG 1*15", category: "General Medicines", availability: "In stock", quantity: 142, mrp: 24.5, offerPrice: 20.0, rx: false },
  { name: "CAP AMOXICILLIN 500MG 1*10", category: "General Medicines", availability: "In stock", quantity: 68, mrp: 98.0, offerPrice: 84.0, rx: true },
  { name: "CAP VITAMIN D3 60000 IU 1*4", category: "Vitamins & Supplements", availability: "In stock", quantity: 72, mrp: 138.0, offerPrice: 118.0, rx: false },
  { name: "TAB CETIRIZINE 10MG 1*10", category: "General Medicines", availability: "In stock", quantity: 120, mrp: 22.0, offerPrice: 18.5, rx: false },
  { name: "CAP OMEPRAZOLE 20MG 1*15", category: "General Medicines", availability: "In stock", quantity: 86, mrp: 68.0, offerPrice: 56.0, rx: true },
  { name: "CREAM ANTISEPTIC FIRST AID 25G", category: "First Aid Essentials", availability: "In stock", quantity: 40, mrp: 65.0, offerPrice: 55.0, rx: false },
  { name: "DIGITAL THERMOMETER FLEXI", category: "Healthcare Devices", availability: "In stock", quantity: 18, mrp: 295.0, offerPrice: 249.0, rx: false },
  { name: "BABY GENTLE WIPES 72 PCS", category: "Baby Care", availability: "In stock", quantity: 36, mrp: 199.0, offerPrice: 169.0, rx: false },
  { name: "MOISTURIZING LOTION 200ML", category: "Personal Care", availability: "In stock", quantity: 29, mrp: 310.0, offerPrice: 265.0, rx: false },
  { name: "TAB AZITHROMYCIN 500MG 1*5", category: "General Medicines", availability: "Limited stock", quantity: 5, mrp: 119.5, offerPrice: 102.0, rx: true },
  { name: "MULTIVITAMIN DAILY 1*15", category: "Vitamins & Supplements", availability: "In stock", quantity: 64, mrp: 185.0, offerPrice: 158.0, rx: false },
  { name: "STERILE BANDAGE ROLL 10CM", category: "First Aid Essentials", availability: "In stock", quantity: 55, mrp: 45.0, offerPrice: 38.0, rx: false },
  { name: "BP MONITOR AUTOMATIC", category: "Healthcare Devices", availability: "Limited stock", quantity: 3, mrp: 1999.0, offerPrice: 1699.0, rx: false },
  { name: "BABY RASH CREAM 50G", category: "Baby Care", availability: "In stock", quantity: 22, mrp: 145.0, offerPrice: 122.0, rx: false },
  { name: "HAND SANITIZER GEL 100ML", category: "Personal Care", availability: "In stock", quantity: 80, mrp: 50.0, offerPrice: 42.0, rx: false },
  { name: "TAB METFORMIN 500MG SR 1*15", category: "General Medicines", availability: "In stock", quantity: 112, mrp: 52.0, offerPrice: 44.0, rx: true },
  { name: "SYP ORAL REHYDRATION (ORS) 200ML", category: "General Medicines", availability: "In stock", quantity: 54, mrp: 35.0, offerPrice: 30.0, rx: false },
  { name: "TAB CALCIUM & VITAMIN D3 1*15", category: "Vitamins & Supplements", availability: "In stock", quantity: 88, mrp: 128.0, offerPrice: 108.0, rx: false },
  { name: "DROP SALINE NASAL 10ML", category: "Baby Care", availability: "In stock", quantity: 36, mrp: 58.0, offerPrice: 49.0, rx: false },
  { name: "INHALER SALBUTAMOL 100MCG", category: "General Medicines", availability: "Limited stock", quantity: 2, mrp: 158.0, offerPrice: 139.0, rx: true },
];

const PAGE_SIZE = 10;

export default function MedicinesPage() {
  const [searchInput, setSearchInput] = useState("");
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [availability, setAvailability] = useState<"All" | Availability>("All");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MEDICINES.filter((item) => {
      const matchQ = !q || item.name.toLowerCase().includes(q);
      const matchCat = selectedCategory === "All" || item.category === selectedCategory;
      const matchAvail = availability === "All" || item.availability === availability;
      return matchQ && matchCat && matchAvail;
    });
  }, [query, selectedCategory, availability]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function selectCat(cat: string) {
    setSelectedCategory(cat);
    setPage(1);
    document.getElementById("inventory-table")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <PageShell>
      {/* Top Banner */}
      <section className="w-full medical-banner-bg border-b border-[#d5e7f7]">
        <div className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-10 md:py-12">
          <h1 className="text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-[-0.025em] text-[#09315e]">
            Medicines &amp; Healthcare Products
          </h1>
          <p className="mt-1.5 text-[14.5px] sm:text-[15px] text-[#415c76] max-w-[620px]">
            Browse prescription medicines, OTC remedies, clinical nutrition,
            surgical first aid, and home diagnostic devices stocked under
            pharmacist supervision.
          </p>
          <nav aria-label="Breadcrumb" className="mt-4 text-[13px] text-[#5c758f]">
            <Link href="/" className="text-[#0b62b8] font-medium hover:underline">
              Home
            </Link>
            <span className="mx-2">›</span>
            <span>Medicines</span>
          </nav>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-10 md:py-12 space-y-10">
        {/* 3x2 Healthcare Category Grid matching mockup */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map(({ title, desc, icon: Icon, tone }) => {
            const active = selectedCategory === title;
            return (
              <div
                key={title}
                className={`rounded-2xl bg-white border p-6 shadow-[0_6px_22px_rgba(9,49,94,0.04)] transition-all ${
                  active ? "border-[#0b62b8] ring-2 ring-[#0b62b8]/10" : "border-[#dbe8f5]"
                }`}
              >
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${tone}`}>
                  <Icon className="h-7 w-7" />
                </span>
                <h2 className="mt-4 text-[17.5px] font-bold text-[#09315e]">
                  {title}
                </h2>
                <p className="mt-1 text-[13.5px] text-[#536c85]">{desc}</p>
                <button
                  type="button"
                  onClick={() => selectCat(title)}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#eaf3fc] px-4 py-1.5 text-[12.5px] font-semibold text-[#0b62b8] hover:bg-[#d8eafa] transition-colors cursor-pointer"
                >
                  View Details <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Compliance Note matching mockup */}
        <div className="rounded-2xl bg-[#edf9f1] border border-[#cdebd7] px-6 py-4 flex items-start gap-3 text-[13.5px] text-[#174e2c]">
          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-[#1ea84c]" />
          <p>
            <span className="font-semibold">Note:</span> Prescription medicines
            (e.g., Schedule H, H1, X drugs) will be dispensed only as per valid
            prescription and applicable Government of India regulations. Call{" "}
            <a href={`tel:${PHARMACY.phoneHref}`} className="font-semibold text-[#0b62b8] underline">
              {PHARMACY.phone}
            </a>{" "}
            to confirm live availability.
          </p>
        </div>

        {/* Live Searchable Medicines Table */}
        <div id="inventory-table" className="scroll-mt-24 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-[22px] font-bold text-[#09315e]">
              Medicine Stock Lookup
            </h2>
            {selectedCategory !== "All" && (
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className="w-fit text-[13px] font-semibold text-[#0b62b8] hover:underline cursor-pointer"
              >
                Clear category filter ({selectedCategory}) ×
              </button>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setQuery(searchInput);
              setPage(1);
            }}
            className="rounded-2xl bg-white border border-[#dbe8f5] p-4 grid grid-cols-1 md:grid-cols-[1fr_180px_140px] gap-3 shadow-[0_4px_16px_rgba(9,49,94,0.03)]"
          >
            <div className="flex items-center rounded-xl border border-[#d0e1f2] overflow-hidden">
              <span className="flex h-[42px] w-[42px] items-center justify-center border-r border-[#e4edf7] text-[#5c758f]">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="e.g. Paracetamol, vitamin, thermometer"
                className="w-full h-[42px] px-3 text-[13.5px] outline-none"
              />
            </div>

            <select
              value={availability}
              onChange={(e) => {
                setAvailability(e.target.value as "All" | Availability);
                setPage(1);
              }}
              className="h-[42px] rounded-xl border border-[#d0e1f2] bg-white px-3 text-[13.5px] outline-none cursor-pointer"
            >
              <option value="All">All Status</option>
              <option value="In stock">In stock</option>
              <option value="Limited stock">Limited stock</option>
              <option value="Out of stock">Out of stock</option>
            </select>

            <button
              type="submit"
              className="h-[42px] rounded-xl bg-[#0b62b8] text-[13.5px] font-semibold text-white hover:bg-[#084b90] cursor-pointer"
            >
              Search
            </button>
          </form>

          <p className="text-[13px] text-[#56708a] tabular-nums flex items-center justify-between gap-2">
            <span>{filtered.length} of {MEDICINES.length} items</span>
            <span className="sm:hidden text-[11.5px] text-[#0b62b8] font-medium">
              Swipe table →
            </span>
          </p>

          <div className="overflow-x-auto rounded-2xl border border-[#dbe8f5] bg-white shadow-[0_6px_22px_rgba(9,49,94,0.03)]">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="bg-[#edf5fc] text-[#09315e] text-[13px] font-semibold">
                  <th className="px-5 py-3.5">Medicine / Product</th>
                  <th className="px-5 py-3.5">Availability</th>
                  <th className="px-5 py-3.5 text-right">Qty</th>
                  <th className="px-5 py-3.5 text-right">MRP</th>
                  <th className="px-5 py-3.5 text-right">Offer Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef3f8] text-[13.5px]">
                {pageItems.map((item) => (
                  <tr key={item.name} className="hover:bg-[#f6fafe]">
                    <td className="px-5 py-3.5 font-medium text-[#09315e]">
                      <div className="flex items-center gap-2">
                        <span>{item.name}</span>
                        {item.rx && (
                          <Link
                            href="/upload-prescription"
                            className="inline-flex items-center gap-1 rounded-full bg-[#fff3dc] px-2 py-0.5 text-[10px] font-bold text-[#b86700]"
                          >
                            <FileText className="h-2.5 w-2.5" /> Rx
                          </Link>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${
                          item.availability === "In stock"
                            ? "bg-[#e6f7ec] text-[#14853b]"
                            : item.availability === "Limited stock"
                            ? "bg-[#fff4e0] text-[#b86a00]"
                            : "bg-[#f1f3f5] text-[#6c7680]"
                        }`}
                      >
                        {item.availability}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right tabular-nums">{item.quantity}</td>
                    <td className="px-5 py-3.5 text-right text-[#56708a] tabular-nums">
                      ₹{item.mrp.toFixed(2)}
                    </td>
                    <td className="px-5 py-3.5 text-right font-semibold text-[#09315e] tabular-nums">
                      ₹{item.offerPrice.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="pt-2 flex items-center justify-center gap-1.5">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#d0e1f2] bg-white px-3 text-[13px] font-medium disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" /> Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  className={`h-9 min-w-[36px] rounded-lg px-2.5 text-[13px] font-medium cursor-pointer ${
                    n === safePage
                      ? "bg-[#0b62b8] text-white"
                      : "border border-[#d0e1f2] bg-white text-[#29435c]"
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#d0e1f2] bg-white px-3 text-[13px] font-medium disabled:opacity-40 cursor-pointer"
              >
                Next <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
