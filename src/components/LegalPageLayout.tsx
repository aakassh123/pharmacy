import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/PageShell";

interface LegalSection {
  heading: string;
  body: string[];
}

export function LegalPageLayout({
  title,
  subtitle,
  lastUpdated,
  sections,
}: {
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
}) {
  return (
    <PageShell>
      <section className="mx-auto max-w-[920px] px-6 md:px-10 py-10 md:py-14">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5a665b] hover:text-[#4fb321] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="mt-6 rounded-[28px] bg-[#f7faf5] border border-[#e3ebd9] p-7 md:p-9">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11.5px] font-semibold text-[#4ea921] border border-[#dbead3]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Regulatory &amp; Policy Disclosure
          </span>
          <h1 className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-[-0.025em] text-[#1e271f]">
            {title}
          </h1>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[#5e6a5f]">
            {subtitle}
          </p>
          <p className="mt-3 text-[12px] text-[#7a847b]">
            Last updated: {lastUpdated}
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {sections.map((section) => (
            <div
              key={section.heading}
              className="rounded-2xl bg-white border border-[#eaeee9] p-6 shadow-[0_4px_18px_rgba(24,38,24,0.025)]"
            >
              <h2 className="text-[18px] font-semibold tracking-[-0.015em] text-[#222c23]">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-2.5 text-[14px] leading-[1.7] text-[#556157]">
                {section.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
