"use client";

import { useState } from "react";
import { ArrowUpRight, Instagram, Facebook } from "lucide-react";

const satisfactionPoints = [
  { year: "2020", label: "58%", x: 16, y: 66 },
  { year: "2021", label: "72%", x: 70, y: 49 },
  { year: "2022", label: "72%", x: 124, y: 50 },
  { year: "2023", label: "80%", x: 178, y: 41 },
  { year: "2024", label: "88%", x: 234, y: 31 },
];

export function BottomDashboard() {
  const [hoveredYear, setHoveredYear] = useState<string | null>(null);

  return (
    <section className="relative w-full mt-0 pt-0 overflow-hidden">
      {/* Smooth organic curved gray/sage background matching the reference wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-0"
      >
        {/* Base neutral cool-gray/sage fill across bottom */}
        <svg
          viewBox="0 0 1440 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="bottom-wave-fill" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#e8eae8" />
              <stop offset="28%" stopColor="#e4e7e3" />
              <stop offset="44%" stopColor="#becbb2" />
              <stop offset="50%" stopColor="#93a782" />
              <stop offset="56%" stopColor="#bccab0" />
              <stop offset="72%" stopColor="#e4e7e3" />
              <stop offset="100%" stopColor="#e8eae8" />
            </linearGradient>
            <radialGradient id="center-botanical-glow" cx="50%" cy="62%" r="36%">
              <stop offset="0%" stopColor="#6f875e" stopOpacity="0.65" />
              <stop offset="58%" stopColor="#a7b99a" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#e7e9e7" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path
            d="M0 98C0 48 36 16 96 16H332C382 16 408 42 440 82C462 110 492 126 544 126H896C948 126 978 110 1000 82C1032 42 1058 16 1108 16H1344C1404 16 1440 48 1440 98V280H0V98Z"
            fill="url(#bottom-wave-fill)"
          />
          <rect x="0" y="0" width="1440" height="280" fill="url(#center-botanical-glow)" opacity="0.55" />
        </svg>
      </div>

      {/* Foreground 3-column dashboard strip */}
      <div className="relative z-10 mx-auto max-w-[1380px] px-6 md:px-10 lg:px-12 pt-10 pb-8 md:pt-11 md:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,335px)_1fr_minmax(0,335px)] items-end gap-6 lg:gap-8">
          {/* LEFT CARD: Evolving Health Solutions */}
          <div className="rounded-[26px] bg-white px-7 py-6 shadow-[0_12px_34px_rgba(25,38,25,0.06)] border border-white/80">
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-[16.5px] font-medium tracking-[-0.015em] text-[#283329]">
                Evolving Health Solutions
              </h2>
              <button
                type="button"
                aria-label="View evolving health solutions report"
                className="text-[#4a564b] hover:text-[#1e271f] transition-transform hover:translate-x-0.5 hover:-translate-y-0.5 cursor-pointer"
              >
                <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={1.7} />
              </button>
            </div>

            <div className="mt-4 flex items-end justify-between gap-4">
              <p className="text-[11.5px] leading-[1.45] text-[#7c857d]">
                Increase in online pharmacy
                <br />
                users globally in 2024
              </p>
              <span className="text-[28px] font-normal leading-none tracking-[-0.03em] text-[#2e382f] tabular-nums">
                +12%
              </span>
            </div>

            {/* Yellow-to-lime-green progress bar */}
            <div className="mt-4">
              <div className="h-[11px] w-full rounded-full bg-[#eef0ee] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: "89%",
                    background:
                      "linear-gradient(90deg, #ffe033 0%, #c8e529 45%, #4ed225 100%)",
                  }}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[10.5px] font-medium text-[#b5bdb6] tabular-nums">
                <span>0</span>
                <span>50</span>
                <span>100</span>
              </div>
            </div>
          </div>

          {/* CENTER: Community Copy & Social Icons */}
          <div className="flex flex-col items-center justify-end text-center px-4 pb-1 pt-4 lg:pt-12">
            <p className="max-w-[440px] text-[14.5px] md:text-[15.5px] leading-[1.42] font-normal text-white drop-shadow-[0_1px_6px_rgba(32,48,26,0.22)]">
              Join Our Community and Stay Updated: Follow Us on Social
              <br className="hidden sm:inline" /> Media for the Latest Health Tips and Updates!
            </p>

            {/* Translucent dock with 3 golden-amber circular social buttons */}
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-black/10 backdrop-blur-sm px-2.5 py-2 border border-white/15">
              <a
                href="#instagram"
                aria-label="Follow Healium on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-b from-[#ffc442] to-[#ff981e] text-white shadow-[0_6px_14px_rgba(255,152,30,0.34)] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105"
              >
                <Instagram className="h-[18px] w-[18px]" strokeWidth={1.9} />
              </a>
              <a
                href="#facebook"
                aria-label="Follow Healium on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-b from-[#ffc442] to-[#ff981e] text-white shadow-[0_6px_14px_rgba(255,152,30,0.34)] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105"
              >
                <Facebook className="h-[18px] w-[18px]" strokeWidth={1.9} />
              </a>
              <a
                href="#x"
                aria-label="Follow Healium on X"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-b from-[#ffc442] to-[#ff981e] text-white shadow-[0_6px_14px_rgba(255,152,30,0.34)] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-[15px] w-[15px] fill-current"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* RIGHT CARD: Customers satisfaction */}
          <div className="rounded-[26px] bg-white px-7 py-6 shadow-[0_12px_34px_rgba(25,38,25,0.06)] border border-white/80">
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-[16.5px] font-medium tracking-[-0.015em] text-[#283329]">
                Customers satisfaction
              </h2>
              <button
                type="button"
                aria-label="View customer satisfaction report"
                className="text-[#4a564b] hover:text-[#1e271f] transition-transform hover:translate-x-0.5 hover:-translate-y-0.5 cursor-pointer"
              >
                <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={1.7} />
              </button>
            </div>

            <div className="mt-3 relative flex items-stretch gap-2">
              {/* Y-Axis Labels */}
              <div className="flex flex-col justify-between pb-5 pt-1 text-[10.5px] font-medium text-[#b5bdb6] tabular-nums select-none">
                <span>100%</span>
                <span>60%</span>
                <span>20%</span>
              </div>

              {/* Area Chart */}
              <div className="relative flex-1">
                {/* Floating +10% badge above 2023 */}
                <span className="pointer-events-none absolute right-[20%] top-[1px] z-10 rounded-full bg-gradient-to-b from-[#7ce338] to-[#58c424] px-2 py-0.5 text-[10px] font-semibold text-white shadow-[0_4px_10px_rgba(92,198,38,0.35)]">
                  +10%
                </span>

                <svg
                  viewBox="0 0 250 100"
                  className="w-full h-[84px] overflow-visible"
                  preserveAspectRatio="none"
                  aria-label="Customer satisfaction trend from 2020 to 2024"
                >
                  <defs>
                    <linearGradient id="satisfaction-fill" x1="0" y1="24" x2="0" y2="96" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#ffaa2c" stopOpacity="0.92" />
                      <stop offset="55%" stopColor="#ffc866" stopOpacity="0.58" />
                      <stop offset="100%" stopColor="#fff7e8" stopOpacity="0.08" />
                    </linearGradient>
                  </defs>

                  {/* Smooth filled area matching screenshot curve */}
                  <path
                    d="M 10 64 Q 36 58, 70 46 Q 100 41, 128 45 Q 158 49, 182 37 Q 208 26, 238 28 L 238 92 L 10 92 Z"
                    fill="url(#satisfaction-fill)"
                  />

                  {/* Subtle bright top highlight line */}
                  <path
                    d="M 10 64 Q 36 58, 70 46 Q 100 41, 128 45 Q 158 49, 182 37 Q 208 26, 238 28"
                    fill="none"
                    stroke="#ffa11f"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />

                  {/* Interactive hover hotspots */}
                  {satisfactionPoints.map((pt) => (
                    <g
                      key={pt.year}
                      onMouseEnter={() => setHoveredYear(pt.year)}
                      onMouseLeave={() => setHoveredYear(null)}
                      className="cursor-pointer"
                    >
                      <circle cx={pt.x} cy={pt.y} r="10" fill="transparent" />
                      {hoveredYear === pt.year && (
                        <>
                          <line
                            x1={pt.x}
                            y1={pt.y}
                            x2={pt.x}
                            y2="92"
                            stroke="#ff9f24"
                            strokeWidth="1"
                            strokeDasharray="2 2"
                            opacity="0.7"
                          />
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="4"
                            fill="#ffffff"
                            stroke="#ff981e"
                            strokeWidth="2"
                          />
                        </>
                      )}
                    </g>
                  ))}
                </svg>

                {/* Hover readout */}
                {hoveredYear && (
                  <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-2 rounded-full bg-[#243025] px-2.5 py-0.5 text-[10px] font-medium text-white shadow-sm">
                    {hoveredYear}:{" "}
                    {satisfactionPoints.find((p) => p.year === hoveredYear)?.label}
                  </div>
                )}

                {/* X-Axis Years */}
                <div className="mt-1 flex items-center justify-between px-1 text-[10.5px] font-medium text-[#707971] tabular-nums">
                  {satisfactionPoints.map((pt) => (
                    <span
                      key={pt.year}
                      className={
                        hoveredYear === pt.year ? "text-[#1e271f] font-semibold" : ""
                      }
                    >
                      {pt.year}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
