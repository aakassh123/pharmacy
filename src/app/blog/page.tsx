import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/PageShell";

const posts = [
  {
    tag: "Medication Safety",
    date: "December 2026",
    title: "Why Checking Batch Numbers and Expiry Dates Matters on Every Delivery",
    excerpt:
      "A quick two-minute habit to verify sealed packaging, invoice batch records, and proper storage temperatures when your order arrives.",
  },
  {
    tag: "Prescription Guide",
    date: "November 2026",
    title: "OTC vs. Schedule H Medicines: Understanding When a Doctor’s Note Is Required",
    excerpt:
      "Learn why licensed online pharmacies separate everyday wellness items from prescription medications that require pharmacist verification.",
  },
  {
    tag: "Storage Tips",
    date: "October 2026",
    title: "How to Store Heat-Sensitive and Refrigerated Medicines Safely at Home",
    excerpt:
      "Simple temperature rules for insulin, probiotics, and eye drops — and why bathroom cabinets are rarely the best place for tablets.",
  },
];

export default function BlogPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-[1160px] px-6 md:px-10 py-10 md:py-14">
        <div className="max-w-[700px]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F7EF] px-3.5 py-1 text-[12px] font-semibold text-[#16A36A]">
            <BookOpen className="h-3.5 w-3.5" />
            Health Guides &amp; Safety
          </span>
          <h1 className="mt-4 text-[clamp(2rem,3.4vw,2.85rem)] font-semibold tracking-[-0.025em] text-[#172B3A]">
            Practical pharmacy insights, reviewed carefully.
          </h1>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[#64748B]">
            Educational articles focused on safe medication habits, storage guidance, and digital pharmacy literacy. Informational only — always consult your physician for personal medical advice.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article
              key={post.title}
              className="rounded-[26px] bg-white border border-[#E2E8F0] p-6 shadow-[0_6px_22px_rgba(24,38,24,0.03)] flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 text-[11.5px]">
                <span className="rounded-full bg-[#E8F7EF] px-2.5 py-1 font-semibold text-[#145C45]">
                  {post.tag}
                </span>
                <span className="text-[#64748B]">{post.date}</span>
              </div>
              <h2 className="mt-4 text-[17.5px] font-semibold text-[#172B3A] leading-snug">
                {post.title}
              </h2>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#64748B] flex-1">
                {post.excerpt}
              </p>
              <Link
                href="/upload-prescription"
                className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#16A36A] hover:underline"
              >
                Ask a pharmacist <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
