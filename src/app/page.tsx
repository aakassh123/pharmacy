import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardCheck,
  BriefcaseMedical,
  PlusSquare,
  SearchCheck,
  FileBadge2,
  CheckCircle2,
  MapPin,
  Phone,
  Clock,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { HeroSection } from "@/components/HeroSection";
import { PHARMACY } from "@/lib/pharmacyData";

const homeServices = [
  {
    icon: ClipboardCheck,
    title: "Prescription Medicine Dispensing",
    tone: "bg-[#E8F7EF] text-[#16A36A]",
  },
  {
    icon: BriefcaseMedical,
    title: "OTC & Health Essentials",
    tone: "bg-[#E8F7EF] text-[#16A36A]",
  },
  {
    icon: PlusSquare,
    title: "First Aid & Healthcare Products",
    tone: "bg-[#E8F7EF] text-[#16A36A]",
  },
  {
    icon: SearchCheck,
    title: "Medicine Availability Enquiry",
    tone: "bg-[#E8F7EF] text-[#16A36A]",
  },
];

const whyPoints = [
  "Authorized Retail Drug Licence (Form 20 & 21)",
  "Registered Pharmacist Verification on Every Rx Order",
  "Batch-Tracked, Expiry-Checked Genuine Medicines",
  "Temperature-Controlled Cold-Chain & Shelf Storage",
];

export default function HomePage() {
  return (
    <PageShell>
      <HeroSection />

      {/* About Our Pharmacy Split */}
      <section className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-10">
        <div className="grid grid-cols-1 md:grid-cols-[0.95fr_1.05fr] items-center gap-8 rounded-[24px] bg-[#F8FAF9] border border-[#E2E8F0] p-6 md:p-8">
          <div className="relative h-[240px] md:h-[260px] overflow-hidden rounded-2xl border border-[#E2E8F0]">
            <Image
              src="/images/store-4.jpg"
              alt="Clean organized pharmacy medicine shelves"
              fill
              sizes="(max-width: 768px) 100vw, 48vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-[clamp(1.45rem,3vw,1.9rem)] font-bold tracking-[-0.02em] text-[#172B3A] break-words">
              About Our Medical Store &amp; Pharmacy
            </h2>
            <p className="mt-3 text-[14.5px] sm:text-[15px] leading-[1.65] text-[#64748B]">
              We are a licensed retail pharmacy dedicated to safe dispensing,
              accurate dosage counseling, and authentic medicines. Every batch
              is sourced from authorized distributors and stored under strict
              temperature and hygiene protocols for your family&apos;s health.
            </p>
            <Link
              href="/pharmacy"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#E8F7EF] px-6 py-2.5 text-[13.5px] font-semibold text-[#16A36A] hover:bg-[#E8F7EF] transition-colors"
            >
              Learn More <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Our Pharmacy Services */}
      <section className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-8">
        <h2 className="text-center text-[26px] md:text-[30px] font-bold tracking-[-0.02em] text-[#172B3A]">
          Our Pharmacy Services
        </h2>
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {homeServices.map(({ icon: Icon, title, tone }) => (
            <Link
              key={title}
              href="/pharmacy"
              className="hover-lift group rounded-2xl bg-[#F8FAF9] border border-[#E2E8F0] p-6 text-center hover:border-[#16A36A] hover:shadow-[0_10px_26px_rgba(11,98,184,0.08)]"
            >
              <span className={`mx-auto flex h-12 w-12 items-center justify-center rounded-xl ${tone}`}>
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-[14.5px] font-semibold text-[#172B3A] leading-snug">
                {title}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Blue Licence & Registration Banner */}
      <section className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-8">
        <div className="rounded-[24px] bg-gradient-to-r from-[#16A36A] to-[#145C45] text-white px-6 py-7 sm:px-8 md:px-10 md:py-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-[0_14px_34px_rgba(11,98,184,0.22)]">
          <div className="flex items-start sm:items-center gap-4 sm:gap-5">
            <span className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white">
              <FileBadge2 className="h-8 w-8 sm:h-9 sm:w-9" />
            </span>
            <div>
              <h2 className="text-[20px] sm:text-[22px] md:text-[26px] font-bold leading-tight">
                Drug Licence &amp; Pharmacist Registration
              </h2>
              <p className="mt-1.5 text-[13.5px] sm:text-[14px] text-[#E8F7EF]/90 max-w-[540px] leading-relaxed">
                Authorized under the Drugs and Cosmetics Act, 1940 with active
                registered pharmacist supervision for Schedule H &amp; H1 prescription
                dispensing.
              </p>
            </div>
          </div>
          <Link
            href="/license-details"
            className="w-full sm:w-auto inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-[14px] font-semibold text-[#172B3A] hover:bg-[#E8F7EF] transition-colors"
          >
            View Licence Details <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 rounded-[24px] bg-[#F8FAF9] border border-[#E2E8F0] p-6 md:p-9">
          <div>
            <h2 className="text-[26px] md:text-[30px] font-bold tracking-[-0.02em] text-[#172B3A]">
              Why Choose Us?
            </h2>
            <ul className="mt-5 space-y-3.5">
              {whyPoints.map((pt) => (
                <li key={pt} className="flex items-center gap-3 text-[15px] font-medium text-[#172B3A]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#16A36A]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative h-[230px] md:h-[250px] overflow-hidden rounded-2xl border border-[#E2E8F0]">
            <Image
              src="/images/store-1.jpg"
              alt="Dispensing pharmacist checking prescription medicines"
              fill
              sizes="(max-width: 768px) 100vw, 48vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Bottom 3-Column Contact Strip */}
      <section className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 pt-4 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl bg-[#F8FAF9] border border-[#E2E8F0] p-5 flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#16A36A] shadow-sm">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[14px] font-bold text-[#172B3A]">Visit Our Store</p>
              <p className="mt-0.5 text-[13px] text-[#64748B] break-words">{PHARMACY.address}</p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8FAF9] border border-[#E2E8F0] p-5 flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#16A36A] shadow-sm">
              <Phone className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[14px] font-bold text-[#172B3A]">Call Us</p>
              <a
                href={`tel:${PHARMACY.phoneHref}`}
                className="mt-0.5 block text-[15px] font-semibold text-[#16A36A] hover:underline tabular-nums"
              >
                {PHARMACY.phone}
              </a>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8FAF9] border border-[#E2E8F0] p-5 flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#16A36A] shadow-sm">
              <Clock className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[14px] font-bold text-[#172B3A]">Opening Hours</p>
              <p className="mt-0.5 text-[13px] text-[#64748B]">
                {PHARMACY.hours}
                <br />
                {PHARMACY.sundayHours}
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
