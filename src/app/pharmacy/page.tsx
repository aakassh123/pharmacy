import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ClipboardCheck,
  BriefcaseMedical,
  PlusSquare,
  HeartPulse,
  ArrowRight,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { PHARMACY } from "@/lib/pharmacyData";

const services = [
  {
    icon: ClipboardCheck,
    title: "Prescription Medicine Dispensing",
    tone: "bg-[#E8F7EF] text-[#16A36A]",
  },
  {
    icon: BriefcaseMedical,
    title: "OTC & Daily Health Needs",
    tone: "bg-[#E8F7EF] text-[#16A36A]",
  },
  {
    icon: PlusSquare,
    title: "First Aid & Emergency Care",
    tone: "bg-[#E8F7EF] text-[#16A36A]",
  },
  {
    icon: HeartPulse,
    title: "Health & Wellness Products",
    tone: "bg-[#E8F7EF] text-[#16A36A]",
  },
];

const extraProducts = [
  {
    name: "Nasal Inhaler",
    category: "Respiratory Care",
    image: "/images/extra-inhaler.jpg",
    note: "Pocket mentholated inhaler for quick temporary relief from blocked nose and nasal congestion.",
    badge: "OTC",
  },
  {
    name: "Cough Syrup",
    category: "Cold & Relief",
    image: "/images/extra-syrup.jpg",
    note: "Soothing oral syrup with measuring cap for dry and productive cough support. Follow label dosage.",
    badge: "OTC / Rx",
  },
  {
    name: "Digital Thermometer",
    category: "Home Diagnostics",
    image: "/images/extra-thermometer.jpg",
    note: "Fast, flexible-tip clinical thermometer for accurate oral or underarm body temperature readings.",
    badge: "Device",
  },
  {
    name: "Daily Health Supplement",
    category: "Vitamins & Nutrition",
    image: "/images/product-quamtrax.png",
    note: "Quality daily dietary supplement to support hydration, joint comfort, and overall nutritional balance.",
    badge: "Wellness",
  },
];

export default function PharmacyPage() {
  return (
    <PageShell>
      {/* Top Banner */}
      <section className="w-full medical-banner-bg border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-10 md:py-12">
          <h1 className="text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-[-0.025em] text-[#172B3A]">
            Our Pharmacy
          </h1>
          <p className="mt-1.5 text-[15px] text-[#64748B]">
            About Our Medical Store, Dispensing Services &amp; Everyday Essentials
          </p>
          <nav aria-label="Breadcrumb" className="mt-4 text-[13px] text-[#64748B]">
            <Link href="/" className="text-[#16A36A] font-medium hover:underline">
              Home
            </Link>
            <span className="mx-2">›</span>
            <span>Pharmacy</span>
          </nav>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-10 md:py-12 space-y-12">
        {/* About Our Pharmacy Split */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 items-center rounded-2xl bg-white border border-[#E2E8F0] p-6 md:p-8 shadow-[0_6px_22px_rgba(9,49,94,0.04)]">
          <div className="relative h-[220px] sm:h-[280px] md:h-[320px] overflow-hidden rounded-2xl border border-[#E2E8F0]">
            <Image
              src="/images/store-3.jpg"
              alt="Our licensed retail pharmacy counter and staff"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <h2 className="text-[26px] font-bold text-[#172B3A]">
              About Our Pharmacy
            </h2>
            <p className="mt-3 text-[14.5px] sm:text-[15px] leading-[1.65] text-[#64748B]">
              {PHARMACY.name} is an authorized retail medical store supplying
              prescription medicines, over-the-counter essentials, surgical
              dressings, and preventive healthcare devices. Every medication is
              dispensed with dosage guidance, batch verification, and proper
              cold-chain storage compliance.
            </p>
            <ul className="mt-5 space-y-3">
              {[
                "Licensed Pharmacist Dosage & Interaction Counseling",
                "Temperature-Controlled Storage (15°C–25°C & 2°C–8°C Cold Chain)",
                "Authorized Distributor Sourcing with Batch & Expiry Checks",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-[14.5px] sm:text-[15px] font-medium text-[#172B3A]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#16A36A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Our Services Grid */}
        <div>
          <h2 className="text-center text-[26px] md:text-[30px] font-bold text-[#172B3A]">
            Our Services
          </h2>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map(({ icon: Icon, title, tone }) => (
              <div
                key={title}
                className="rounded-2xl bg-[#F8FAF9] border border-[#E2E8F0] p-6 text-center shadow-[0_4px_18px_rgba(9,49,94,0.03)]"
              >
                <span className={`mx-auto flex h-12 w-12 items-center justify-center rounded-xl ${tone}`}>
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-[14.5px] font-semibold text-[#172B3A]">
                  {title}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* NEW SECTION: Extra Medical & Pharmacy Shop Products */}
        <div className="pt-2">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-block text-[12px] font-bold uppercase tracking-[0.1em] text-[#16A36A]">
                Over-The-Counter &amp; Shelf Essentials
              </span>
              <h2 className="mt-1.5 text-[24px] sm:text-[26px] md:text-[30px] font-bold tracking-[-0.02em] text-[#172B3A]">
                Medical &amp; Pharmacy Shop Products
              </h2>
              <p className="mt-1 text-[14.5px] text-[#64748B] max-w-[600px]">
                Everyday relief items, syrups, nasal inhalers, and home diagnostic tools available at our counter.
              </p>
            </div>
            <Link
              href="/medicines"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#E8F7EF] px-5 py-2.5 text-[13px] font-semibold text-[#16A36A] hover:bg-[#E8F7EF] transition-colors w-fit"
            >
              View All Medicines <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {extraProducts.map((product) => (
              <div
                key={product.name}
                className="hover-lift group rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden shadow-[0_6px_22px_rgba(9,49,94,0.04)] hover:border-[#16A36A] hover:shadow-[0_12px_30px_rgba(11,98,184,0.10)] flex flex-col"
              >
                <div className="relative w-full aspect-[4/3] bg-[#F8FAF9] overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[10.5px] font-bold text-[#16A36A] shadow-sm border border-[#E2E8F0]">
                    {product.badge}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-[11.5px] font-semibold text-[#16A36A] uppercase tracking-[0.04em]">
                    {product.category}
                  </p>
                  <h3 className="mt-1 text-[17px] font-bold text-[#172B3A]">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#64748B] flex-1">
                    {product.note}
                  </p>
                  <Link
                    href="/medicines"
                    className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#16A36A] hover:underline"
                  >
                    Check Availability <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
