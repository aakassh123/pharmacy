"use client";

import { Phone, MessageCircle } from "lucide-react";
import { PHARMACY } from "@/lib/pharmacyData";

const whatsappDigits = PHARMACY.phoneHref.replace(/\D/g, "");
const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
  `Hello ${PHARMACY.name}, I would like to enquire about medicine availability.`
)}`;

export function FloatingContactButtons() {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3"
    >
      {/* WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group inline-flex items-center gap-2 rounded-full bg-[#16A36A] px-4 py-3 text-[13.5px] font-semibold text-white shadow-[0_8px_24px_rgba(22,163,106,0.34)] hover:bg-[#145C45] hover:-translate-y-0.5 active:scale-95 transition-all"
      >
        <MessageCircle className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Direct Call Button */}
      <a
        href={`tel:${PHARMACY.phoneHref}`}
        aria-label={`Call ${PHARMACY.name}`}
        className="group inline-flex items-center gap-2 rounded-full bg-[#145C45] px-4 py-3 text-[13.5px] font-semibold text-white shadow-[0_8px_24px_rgba(20,92,69,0.34)] hover:bg-[#16A36A] hover:-translate-y-0.5 active:scale-95 transition-all"
      >
        <Phone className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline">Call Now</span>
      </a>
    </div>
  );
}
