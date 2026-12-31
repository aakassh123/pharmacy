"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  UserCheck,
  Pill,
  HeartHandshake,
} from "lucide-react";

const trustBadges = [
  {
    icon: ShieldCheck,
    title: "Licensed Pharmacy",
    sub: "As per Govt. Rules",
    color: "text-[#16A36A] bg-[#E8F7EF]",
  },
  {
    icon: UserCheck,
    title: "Qualified Pharmacist",
    sub: "Expert Guidance",
    color: "text-[#145C45] bg-[#E8F7EF]",
  },
  {
    icon: Pill,
    title: "Genuine Medicines",
    sub: "Quality Assured",
    color: "text-[#16A36A] bg-[#E8F7EF]",
  },
  {
    icon: HeartHandshake,
    title: "Patient Support",
    sub: "Always Here for You",
    color: "text-[#145C45] bg-[#E8F7EF]",
  },
];

export function HeroSection() {
  return (
    <section className="w-full bg-transparent">
      {/* Main Soft Green-White Hero Banner */}
      <div className="relative w-full medical-hero-bg overflow-hidden border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 pt-10 md:pt-12 pb-0">
          <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] items-center gap-8 lg:gap-6">
            {/* Left Copy */}
            <div className="pb-8 sm:pb-10 lg:pb-14">
              <span className="animate-fade-up inline-block text-[11.5px] sm:text-[12px] font-bold uppercase tracking-[0.12em] text-[#16A36A]">
                Your Health, Our Priority
              </span>
              <h1 className="animate-fade-up animate-delay-1 mt-2.5 text-[clamp(1.95rem,5vw,3.85rem)] font-extrabold tracking-[-0.025em] leading-[1.09] text-[#172B3A] break-words">
                Trusted Pharmacy
                <br />
                for a <span className="text-[#16A36A]">Healthier Life</span>
              </h1>
              <p className="animate-fade-up animate-delay-2 mt-4 max-w-[500px] text-[clamp(0.92rem,1.4vw,1rem)] leading-[1.65] text-[#64748B]">
                Dispensing genuine prescription medications, verified OTC essentials,
                and temperature-controlled healthcare supplies under registered
                pharmacist supervision for safe family care.
              </p>

              <div className="animate-fade-up animate-delay-3 mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <Link
                  href="/medicines"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#16A36A] px-7 py-3 text-[14px] font-semibold text-white shadow-[0_8px_22px_rgba(22,163,106,0.22)] hover:bg-[#145C45] transition-all"
                >
                  <span>Explore Medicines</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/pharmacy"
                  className="inline-flex items-center justify-center rounded-full border border-[#E2E8F0] bg-white px-7 py-3 text-[14px] font-semibold text-[#172B3A] hover:bg-[#E8F7EF] hover:border-[#16A36A] hover:text-[#145C45] transition-all"
                >
                  Visit Our Pharmacy
                </Link>
              </div>
            </div>

            {/* Right Framed Pharmacist Visual */}
            <div className="animate-fade-in animate-delay-2 relative flex justify-center lg:justify-end self-end">
              <div className="relative w-full max-w-[470px] aspect-[4/3.6] overflow-hidden rounded-t-[130px] sm:rounded-t-[200px] border-[6px] sm:border-8 border-white shadow-[0_18px_48px_rgba(23,43,58,0.12)] bg-white">
                <Image
                  src="/images/store-2.jpg"
                  alt="Licensed pharmacist assisting a customer at the counter"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 470px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Trust Badges Strip */}
      <div className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 rounded-2xl bg-white border border-[#E2E8F0] p-4 shadow-[0_6px_24px_rgba(23,43,58,0.04)]">
          {trustBadges.map(({ icon: Icon, title, sub, color }) => (
            <div key={title} className="hover-lift flex items-center gap-3 rounded-xl px-2.5 py-2 hover:bg-[#F8FAF9]">
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${color}`}>
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[13.5px] font-bold text-[#172B3A] truncate">
                  {title}
                </p>
                <p className="text-[12px] text-[#64748B] truncate">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
