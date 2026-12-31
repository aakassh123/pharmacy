"use client";

import { useEffect, useState } from "react";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Fast sub-second preloader (~550ms visible + 250ms fade-out = ~800ms total)
    const fadeTimer = setTimeout(() => setFading(true), 520);
    const hideTimer = setTimeout(() => setVisible(false), 780);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-label="Loading CityCare Pharmacy"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFFFFF] transition-opacity duration-250 ease-out ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-3.5">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F7EF] border border-[#E2E8F0] shadow-[0_6px_20px_rgba(22,163,106,0.16)] animate-pulse">
          <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M12 4h8v8h8v8h-8v8h-8v-8H4v-8h8V4z" fill="#16A36A" />
            <circle cx="16" cy="16" r="3.5" fill="#145C45" />
          </svg>
        </span>
        <div className="w-32 h-1.5 rounded-full bg-[#E8F7EF] overflow-hidden">
          <div className="h-full w-full origin-left bg-[#16A36A] rounded-full animate-[preloaderBar_550ms_ease-out_forwards]" />
        </div>
      </div>
    </div>
  );
}
