"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X } from "lucide-react";
import { PHARMACY } from "@/lib/pharmacyData";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Licence Details", href: "/license-details" },
  { label: "Registration", href: "/registration" },
  { label: "Pharmacy", href: "/pharmacy" },
  { label: "Medicines", href: "/medicines" },
  { label: "Contact Us", href: "/contact" },
];

export function BrandLogo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 group select-none shrink-0">
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${
          light
            ? "bg-white/15 border-white/25"
            : "bg-[#E8F7EF] border-[#E2E8F0] shadow-[0_2px_10px_rgba(22,163,106,0.12)]"
        }`}
      >
        <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M12 4h8v8h8v8h-8v8h-8v-8H4v-8h8V4z"
            fill={light ? "#FFFFFF" : "#16A36A"}
          />
          <circle cx="16" cy="16" r="3" fill={light ? "#145C45" : "#145C45"} />
        </svg>
      </span>
      <div className="leading-tight">
        <span
          className={`block text-[17px] font-bold tracking-[-0.02em] ${
            light ? "text-white" : "text-[#172B3A]"
          }`}
        >
          {PHARMACY.name}
        </span>
        <span
          className={`block text-[10.5px] font-medium ${
            light ? "text-[#E8F7EF]" : "text-[#64748B]"
          }`}
        >
          {PHARMACY.tagline}
        </span>
      </div>
    </Link>
  );
}

export function Navbar({ onOpenAuth: _onOpenAuth }: { onOpenAuth?: () => void }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  function isItemActive(href: string) {
    if (href === "/") return pathname === "/";
    if (href === "/registration") {
      return pathname === "/registration" || pathname === "/registered-pharmacists";
    }
    if (href === "/medicines") {
      return pathname === "/medicines" || pathname === "/products";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-[#E2E8F0] shadow-[0_2px_14px_rgba(23,43,58,0.04)]">
      <div className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 h-[72px] flex items-center justify-between gap-4">
        <BrandLogo />

        {/* Center Nav with green active underline */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => {
            const active = isItemActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative py-2 text-[14px] font-medium transition-colors whitespace-nowrap ${
                  active
                    ? "text-[#16A36A] font-semibold"
                    : "text-[#172B3A] hover:text-[#16A36A]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#16A36A]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Primary Green Phone Pill CTA */}
        <a
          href={`tel:${PHARMACY.phoneHref}`}
          className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#16A36A] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_6px_16px_rgba(22,163,106,0.22)] hover:bg-[#145C45] transition-colors shrink-0 tabular-nums"
        >
          <Phone className="h-4 w-4" />
          <span>{PHARMACY.phone}</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F7EF] text-[#145C45] cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E2E8F0] bg-white px-5 py-4 shadow-lg">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isItemActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-[14.5px] font-medium ${
                    active
                      ? "bg-[#E8F7EF] text-[#16A36A] font-semibold"
                      : "text-[#172B3A] hover:bg-[#F8FAF9]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={`tel:${PHARMACY.phoneHref}`}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#16A36A] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#145C45]"
            >
              <Phone className="h-4 w-4" />
              {PHARMACY.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
