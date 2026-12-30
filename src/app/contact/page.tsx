"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { PHARMACY } from "@/lib/pharmacyData";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <PageShell>
      {/* Top Banner */}
      <section className="w-full medical-banner-bg border-b border-[#d5e7f7]">
        <div className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-10 md:py-12">
          <h1 className="text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-[-0.025em] text-[#09315e]">
            Contact Us
          </h1>
          <p className="mt-1.5 text-[14.5px] sm:text-[15px] text-[#415c76] max-w-[600px]">
            Visit our licensed medical store or contact our pharmacist desk for
            medicine stock checks, prescription refill timing, and dosage queries.
          </p>
          <nav aria-label="Breadcrumb" className="mt-4 text-[13px] text-[#5c758f]">
            <Link href="/" className="text-[#0b62b8] font-medium hover:underline">
              Home
            </Link>
            <span className="mx-2">›</span>
            <span>Contact Us</span>
          </nav>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-10 md:py-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl bg-white border border-[#dbe8f5] p-6 shadow-sm space-y-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf3fc] text-[#0b62b8]">
              <MapPin className="h-5 w-5" />
            </span>
            <p className="text-[15px] font-bold text-[#09315e] pt-1">Visit Our Store</p>
            <p className="text-[13.5px] text-[#4c6680] leading-relaxed">{PHARMACY.address}</p>
          </div>

          <div className="rounded-2xl bg-white border border-[#dbe8f5] p-6 shadow-sm space-y-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf7ee] text-[#1ea84c]">
              <Phone className="h-5 w-5" />
            </span>
            <p className="text-[15px] font-bold text-[#09315e] pt-1">Call or Email</p>
            <a href={`tel:${PHARMACY.phoneHref}`} className="block text-[15px] font-semibold text-[#0b62b8] tabular-nums">
              {PHARMACY.phone}
            </a>
            <a href={`mailto:${PHARMACY.email}`} className="block text-[13px] text-[#4c6680] break-all">
              {PHARMACY.email}
            </a>
          </div>

          <div className="rounded-2xl bg-white border border-[#dbe8f5] p-6 shadow-sm space-y-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf3fc] text-[#0b62b8]">
              <Clock className="h-5 w-5" />
            </span>
            <p className="text-[15px] font-bold text-[#09315e] pt-1">Opening Hours</p>
            <p className="text-[13.5px] text-[#4c6680]">{PHARMACY.hours}</p>
            <p className="text-[13.5px] text-[#4c6680]">{PHARMACY.sundayHours}</p>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#dbe8f5] p-7 md:p-8 shadow-sm max-w-[780px]">
          <h2 className="flex items-center gap-2 text-[20px] font-bold text-[#09315e]">
            <Building2 className="h-5 w-5 text-[#0b62b8]" />
            Send a Message
          </h2>
          {sent ? (
            <div className="mt-5 rounded-xl bg-[#edf9f1] border border-[#cdebd7] p-6 text-center">
              <CheckCircle2 className="mx-auto h-9 w-9 text-[#1ea84c]" />
              <p className="mt-2 text-[15px] font-semibold text-[#09315e]">
                Enquiry submitted!
              </p>
              <p className="mt-1 text-[13px] text-[#455e78]">
                Thank you, {name}. We will contact you shortly on {phone}.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (name && phone && message) setSent(true);
              }}
              className="mt-5 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="rounded-xl border border-[#d0e1f2] px-4 py-2.5 text-[14px] outline-none focus:border-[#0b62b8]"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number"
                  className="rounded-xl border border-[#d0e1f2] px-4 py-2.5 text-[14px] outline-none focus:border-[#0b62b8]"
                />
              </div>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your medicine enquiry or message..."
                className="w-full rounded-xl border border-[#d0e1f2] px-4 py-2.5 text-[14px] outline-none focus:border-[#0b62b8]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#0b62b8] px-7 py-3 text-[14px] font-semibold text-white hover:bg-[#084b90] cursor-pointer"
              >
                <Send className="h-4 w-4" />
                Submit Enquiry
              </button>
            </form>
          )}
        </div>
      </section>
    </PageShell>
  );
}
