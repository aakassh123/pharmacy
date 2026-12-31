import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Phone, Mail, MapPin, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PHARMACY } from "@/lib/pharmacyData";

const storeGallery = [
  {
    src: "/images/store-1.jpg",
    title: "Supervised Dispensing Counter",
    caption: "Every prescription is verified before packing.",
    span: "md:col-span-7",
  },
  {
    src: "/images/store-2.jpg",
    title: "Friendly Patient Guidance",
    caption: "Clear dosage and storage counseling at pickup.",
    span: "md:col-span-5",
  },
  {
    src: "/images/store-3.jpg",
    title: "Dedicated Pharmacy Team",
    caption: "Experienced staff committed to authentic care.",
    span: "md:col-span-5",
  },
  {
    src: "/images/store-4.jpg",
    title: "Organized Medicine Inventory",
    caption: "Clean, climate-controlled shelf storage.",
    span: "md:col-span-7",
  },
];

const credentialCards = [
  {
    image: "/images/hero-capsule.png",
    alt: "Glossy white pharmaceutical capsule surrounded by green botanicals",
    title: PHARMACY.licenseNumber,
    role: "primary retail drug license",
    description: `${PHARMACY.licenseType}. Holder: ${PHARMACY.licenseHolder}. Valid until ${PHARMACY.validUntil}.`,
    href: "/license-details",
    badge: "Verified",
    fit: "object-contain bg-white p-3",
  },
  {
    image: "/images/avatar-1.jpg",
    alt: "Registered Pharmacist 1 portrait",
    title: PHARMACY.pharmacists[0].name,
    role: PHARMACY.pharmacists[0].qualification,
    description: `${PHARMACY.pharmacists[0].registrationNo} • ${PHARMACY.pharmacists[0].authority}.`,
    href: "/registered-pharmacists",
    badge: "Currently Appointed",
    fit: "object-cover object-top",
  },
  {
    image: "/images/avatar-2.jpg",
    alt: "Registered Pharmacist 2 portrait",
    title: PHARMACY.pharmacists[1].name,
    role: PHARMACY.pharmacists[1].qualification,
    description: `${PHARMACY.pharmacists[1].registrationNo} • ${PHARMACY.pharmacists[1].authority}.`,
    href: "/registered-pharmacists",
    badge: "Currently Appointed",
    fit: "object-cover object-top",
  },
  {
    image: "/images/avatar-3.jpg",
    alt: "Pharmacy verification and support coordinator portrait",
    title: "LICENSED PREMISES",
    role: "store & verification support",
    description: `${PHARMACY.hours}. Helpline: ${PHARMACY.phone}.`,
    href: "/contact",
    badge: "Open Daily",
    fit: "object-cover object-top",
  },
];

export function LicenseAndPharmacistsSection() {
  return (
    <>
      {/* SECTION 1: Inside Our Pharmacy — Real Photo Gallery (Images 1–4) */}
      <section className="w-full bg-[#F8FAF9] border-t border-[#E2E8F0] py-14 md:py-16">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F7EF] px-3.5 py-1 text-[12px] font-semibold text-[#16A36A]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Real Pharmacy Environment
              </span>
              <h2 className="mt-3 text-[clamp(1.8rem,3vw,2.4rem)] font-bold tracking-[-0.025em] text-[#172B3A]">
                Inside Our Licensed Pharmacy
              </h2>
              <p className="mt-1.5 max-w-[560px] text-[14.5px] text-[#64748B]">
                Authentic care backed by clean storage, trained dispensing staff, and face-to-face guidance for every family.
              </p>
            </div>
            <Link
              href="/medicines"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#16A36A] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#145C45] transition-colors"
            >
              Browse Medicines <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Balanced Editorial 4-Photo Grid */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-5">
            {storeGallery.map((item) => (
              <figure
                key={item.src}
                className={`group relative overflow-hidden rounded-[22px] bg-[#E8F7EF] border border-[#E2E8F0] shadow-[0_8px_24px_rgba(0,60,45,0.06)] h-[260px] sm:h-[300px] ${item.span}`}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#145C45]/82 via-[#145C45]/18 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-[17px] font-semibold tracking-[-0.01em] leading-snug">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-white/80">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: Dark Overlapping-Card License & Registered Pharmacists (Image 5 Style) */}
      <section
        id="pharmacists"
        className="scroll-mt-20 w-full bg-[#145C45] py-16 md:py-20 text-white"
      >
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12">
          <div className="text-center max-w-[660px] mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#E8F7EF]">
              Verified Credentials
            </span>
            <h2 className="mt-4 text-[clamp(1.85rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] text-white">
              Pharmacy License &amp; Registered Pharmacists
            </h2>
            <p className="mt-2 text-[14.5px] text-white/70">
              Transparent licensing and pharmacist supervision aligned with statutory retail pharmacy norms.
            </p>
          </div>

          {/* 2x2 Overlapping White-Card-Over-Photo Grid matching Screenshot 5 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {credentialCards.map((card) => (
              <div
                key={card.title}
                className="group relative flex flex-col sm:flex-row items-center"
              >
                {/* Left Square/Portrait Photo */}
                <div className="relative w-full sm:w-[52%] aspect-[4/4] sm:aspect-square overflow-hidden bg-[#145C45] shadow-[0_14px_34px_rgba(0,0,0,0.32)]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 320px"
                    className={`${card.fit} transition-transform duration-500 group-hover:scale-105`}
                  />
                </div>

                {/* Right Overlapping Crisp White Card */}
                <div className="relative z-10 w-[92%] sm:w-[58%] -mt-10 sm:mt-0 sm:-ml-[10%] bg-white text-[#172B3A] p-7 sm:p-8 shadow-[0_18px_42px_rgba(0,0,0,0.28)] flex flex-col items-center text-center">
                  <h3 className="text-[17px] sm:text-[18px] font-bold uppercase tracking-[0.04em] text-[#172B3A] leading-snug break-words">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-[13px] font-semibold lowercase tracking-[0.02em] text-[#16A36A]">
                    {card.role}
                  </p>
                  <p className="mt-3 text-[12.5px] leading-[1.6] text-[#64748B]">
                    {card.description}
                  </p>

                  {/* Verified Badge + Quick Links Row */}
                  <div className="mt-4 flex items-center justify-center gap-3 text-[#64748B]">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F7EF] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#16A36A]">
                      <CheckCircle2 className="h-3 w-3" />
                      {card.badge}
                    </span>
                    <a
                      href={`tel:${PHARMACY.phone}`}
                      aria-label="Call pharmacy"
                      className="hover:text-[#16A36A] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={`mailto:${PHARMACY.email}`}
                      aria-label="Email pharmacy"
                      className="hover:text-[#16A36A] transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5" />
                    </a>
                    <Link
                      href={card.href}
                      aria-label="View details"
                      className="hover:text-[#16A36A] transition-colors"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Centered LEARN MORE Outline Button matching Screenshot 5 */}
          <div className="mt-12 text-center">
            <Link
              href="/license-details"
              className="inline-flex items-center justify-center border border-white/75 px-9 py-3 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-white hover:text-[#145C45] transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
