import Link from "next/link";
import { MapPin, Phone, Mail, Facebook, Instagram, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/Navbar";
import { PHARMACY } from "@/lib/pharmacyData";

export function Footer() {
  return (
    <footer className="w-full bg-[#145C45] text-white">
      <div className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-10 py-11 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div>
            <BrandLogo light />
            <p className="mt-4 text-[13px] leading-relaxed text-[#E8F7EF]/85 max-w-[260px]">
              A licensed and trusted pharmacy providing quality medicines and healthcare services with professional guidance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[14px] font-semibold text-white mb-3.5">
              Quick Links
            </h3>
            <ul className="space-y-2 text-[13px] text-[#E8F7EF]/85">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/license-details" className="hover:text-white transition-colors">Licence Details</Link></li>
              <li><Link href="/registration" className="hover:text-white transition-colors">Registration</Link></li>
              <li><Link href="/pharmacy" className="hover:text-white transition-colors">Pharmacy</Link></li>
              <li><Link href="/medicines" className="hover:text-white transition-colors">Medicines</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-[14px] font-semibold text-white mb-3.5">
              Contact Us
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#E8F7EF]/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#E8F7EF]" />
                <span>{PHARMACY.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#E8F7EF]" />
                <a href={`tel:${PHARMACY.phoneHref}`} className="hover:text-white tabular-nums">
                  {PHARMACY.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#E8F7EF]" />
                <a href={`mailto:${PHARMACY.email}`} className="hover:text-white break-all">
                  {PHARMACY.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="text-[14px] font-semibold text-white mb-3.5">
              Follow Us
            </h3>
            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                aria-label="Connect on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#16A36A] transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                aria-label="Connect on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#16A36A] transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${PHARMACY.phoneHref}`}
                aria-label="WhatsApp / Call"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#16A36A] text-white hover:bg-white hover:text-[#145C45] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-[12px] text-[#E8F7EF]/80">
              {PHARMACY.hours}
              <br />
              {PHARMACY.sundayHours}
            </p>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-9 pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#E8F7EF]/80">
          <p>© {new Date().getFullYear()} {PHARMACY.name}. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/legal/privacy" className="hover:text-white">Privacy Policy</Link>
            <span className="opacity-40">|</span>
            <Link href="/legal/terms" className="hover:text-white">Terms &amp; Conditions</Link>
            <span className="opacity-40">|</span>
            <Link href="/legal/grievance" className="hover:text-white">Medical Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
