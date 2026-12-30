"use client";

import { Plus, X } from "lucide-react";

interface FeatureCalloutProps {
  id: string;
  label: string;
  detail: string;
  side: "left" | "right";
  isActive: boolean;
  onToggle: (id: string) => void;
}

export function FeatureCallout({
  id,
  label,
  detail,
  side,
  isActive,
  onToggle,
}: FeatureCalloutProps) {
  const isLeft = side === "left";

  return (
    <div className="relative flex flex-col items-center">
      <button
        type="button"
        onClick={() => onToggle(id)}
        aria-expanded={isActive}
        className={`group relative flex items-center cursor-pointer transition-transform duration-300 hover:-translate-y-0.5 focus:outline-none ${
          isLeft ? "flex-row" : "flex-row-reverse"
        }`}
      >
        {/* Warm cream organic pill */}
        <span
          className={`relative z-10 flex items-center whitespace-nowrap rounded-full bg-[#fcf3e2] px-5 py-2.5 text-[12.5px] font-medium tracking-[-0.01em] text-[#9b7a45] shadow-[0_6px_18px_rgba(194,148,68,0.08)] transition-colors group-hover:bg-[#fdf6e8] ${
            isLeft ? "pr-6" : "pl-6"
          }`}
        >
          {label}
        </span>

        {/* Smooth organic cream bridge neck */}
        <span
          aria-hidden="true"
          className={`relative z-0 -mx-2.5 h-[22px] w-7 bg-[#fcf3e2] transition-colors group-hover:bg-[#fdf6e8]`}
          style={{
            clipPath:
              "polygon(0% 18%, 22% 28%, 50% 34%, 78% 28%, 100% 18%, 100% 82%, 78% 72%, 50% 66%, 22% 72%, 0% 82%)",
          }}
        />

        {/* Circular warm-cream halo around the glowing amber '+' button */}
        <span className="relative z-10 flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#fcf3e2] shadow-[0_6px_18px_rgba(194,148,68,0.10)] transition-colors group-hover:bg-[#fdf6e8]">
          <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-gradient-to-b from-[#ffc94d] to-[#ff981e] text-white shadow-[0_4px_12px_rgba(255,156,30,0.40)] transition-transform duration-300 group-hover:scale-105">
            {isActive ? (
              <X className="h-3.5 w-3.5" strokeWidth={2.5} />
            ) : (
              <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
            )}
          </span>
        </span>
      </button>

      {/* Subtle detail popover on click */}
      {isActive && (
        <div
          className={`absolute top-full mt-2.5 z-30 w-56 rounded-2xl bg-white/95 backdrop-blur-md border border-[#ebe6db] p-3.5 text-left shadow-[0_14px_34px_rgba(32,42,32,0.12)] ${
            isLeft ? "left-0" : "right-0"
          }`}
        >
          <p className="text-[12.5px] font-semibold text-[#1f2920]">{label}</p>
          <p className="mt-1 text-[11.5px] leading-relaxed text-[#5e685f]">
            {detail}
          </p>
        </div>
      )}
    </div>
  );
}
