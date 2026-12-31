"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Rotate3d, ShieldCheck } from "lucide-react";
import { RevealOnScroll } from "@/components/LandingMotion";

/**
 * 3D Kinetic Showcase inspired by Casa di Solare:
 * 1. Left: 3 concentric counter-rotating orbital typography rings over a
 *    pointer-tilted 3D plane with a floating emerald harvest sun centerpiece.
 * 2. Right: Architectural sunlit Arch card that flips 180° in 3D space on
 *    hover or tap to reveal the Ghanaian cooperative harvest sanctuary.
 */
export function SolareStage3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const centerOrbRef = useRef<HTMLDivElement>(null);
  const archScrollRef = useRef<HTMLDivElement>(null);
  const [archFlipped, setArchFlipped] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;

    const updateScroll3D = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const center = rect.top + rect.height / 2;
      const offset = Math.max(-1, Math.min(1, (center - vh / 2) / (vh * 0.85)));
      const centeredness = 1 - Math.abs(offset);

      if (orbitRef.current) {
        orbitRef.current.style.setProperty("--srx", `${(offset * 14).toFixed(2)}deg`);
        orbitRef.current.style.setProperty("--srz", `${(-offset * 9).toFixed(2)}deg`);
      }
      if (centerOrbRef.current) {
        const z = 36 + centeredness * 26;
        centerOrbRef.current.style.transform = `translate3d(0, 0, ${z.toFixed(1)}px)`;
      }
      if (archScrollRef.current) {
        archScrollRef.current.style.setProperty(
          "--arch-srx",
          `${(-offset * 6).toFixed(2)}deg`
        );
        archScrollRef.current.style.setProperty(
          "--arch-sry",
          `${(offset * 7).toFixed(2)}deg`
        );
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScroll3D);
    };

    updateScroll3D();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleOrbitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const el = orbitRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--orx", `${(12 - ny * 16).toFixed(2)}deg`);
    el.style.setProperty("--ory", `${(nx * 18).toFixed(2)}deg`);
  };

  const handleOrbitLeave = () => {
    const el = orbitRef.current;
    if (!el) return;
    el.style.setProperty("--orx", "14deg");
    el.style.setProperty("--ory", "0deg");
  };

  const handleArchMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const el = archScrollRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--arch-px", `${(-ny * 10).toFixed(2)}deg`);
    el.style.setProperty("--arch-py", `${(nx * 12).toFixed(2)}deg`);
  };

  const handleArchLeave = () => {
    setArchFlipped(false);
    const el = archScrollRef.current;
    if (!el) return;
    el.style.setProperty("--arch-px", "0deg");
    el.style.setProperty("--arch-py", "0deg");
  };

  return (
    <section
      ref={sectionRef}
      id="sanctuary-3d"
      className="mx-auto w-full max-w-[1280px] overflow-hidden px-4 py-12 sm:px-6 sm:py-16"
    >
      <RevealOnScroll variant="flip-up">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e4f5ea] px-3 py-1 font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[#00652c]">
              <Rotate3d className="h-3.5 w-3.5" />
              <span>Spatial Exchange Architecture</span>
            </span>
            <h2 className="mt-2.5 font-display text-[28px] font-extrabold leading-[34px] tracking-[-0.03em] text-[#1a1c19] sm:text-[44px] sm:leading-[48px]">
              One living orbit from seed to market.
            </h2>
          </div>
          <p className="max-w-[400px] text-[14px] leading-[21px] text-[#3f493f]">
            Explore Ghana&apos;s connected agricultural corridors or hover and
            tap the arch sanctuary card to step inside the farm gate.
          </p>
        </div>
      </RevealOnScroll>

      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left 7 Cols: 3D Concentric Orbital Typography Rings */}
        <RevealOnScroll variant="depth-pop" className="lg:col-span-7">
          <div
            onPointerMove={handleOrbitMove}
            onPointerLeave={handleOrbitLeave}
            className="ag-orbit-stage ag-perspective-1200 relative flex min-h-[340px] items-center justify-center rounded-[28px] border border-[#becabc]/65 bg-white/80 p-4 shadow-[0_14px_40px_rgba(13,34,22,0.05)] sm:min-h-[500px] sm:p-6"
          >
            {/* Soft horizon background radiance */}
            <div
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(circle, rgba(196,237,198,0.6) 0%, rgba(228,245,234,0.28) 46%, rgba(255,255,255,0) 74%)",
              }}
              className="pointer-events-none absolute inset-6 rounded-full"
            />

            {/* Tilted 3D Orbital Disc */}
            <div
              ref={orbitRef}
              style={{
                transform:
                  "rotateX(calc(var(--orx, 14deg) + var(--srx, 0deg))) rotateY(var(--ory, 0deg)) rotateZ(var(--srz, 0deg))",
                transition: "transform 0.55s cubic-bezier(0.19, 1, 0.22, 1)",
              }}
              className="ag-preserve-3d relative flex aspect-square w-full max-w-[330px] items-center justify-center sm:max-w-[470px]"
            >
              {/* Concentric Orbit Ring Guides */}
              <svg
                viewBox="0 0 540 540"
                className="h-full w-full overflow-visible"
                aria-label="Agrilink concentric crop and regional market orbit"
              >
                <defs>
                  <path
                    id="ag-orbit-outer"
                    d="M 270, 270 m -230, 0 a 230,230 0 1,1 460,0 a 230,230 0 1,1 -460,0"
                  />
                  <path
                    id="ag-orbit-mid"
                    d="M 270, 270 m -170, 0 a 170,170 0 1,1 340,0 a 170,170 0 1,1 -340,0"
                  />
                  <path
                    id="ag-orbit-inner"
                    d="M 270, 270 m -114, 0 a 114,114 0 1,1 228,0 a 114,114 0 1,1 -228,0"
                  />
                </defs>

                {/* Subtle hairline tracks */}
                <circle
                  cx="270"
                  cy="270"
                  r="230"
                  fill="none"
                  stroke="#becabc"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                  opacity="0.55"
                />
                <circle
                  cx="270"
                  cy="270"
                  r="170"
                  fill="none"
                  stroke="#00652c"
                  strokeWidth="1"
                  opacity="0.2"
                />
                <circle
                  cx="270"
                  cy="270"
                  r="114"
                  fill="none"
                  stroke="#c5430f"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                  opacity="0.35"
                />

                {/* Outer Ring Rotating Clockwise */}
                <g
                  style={{ transformOrigin: "270px 270px" }}
                  className="animate-ag-orbit-cw"
                >
                  <text
                    fill="#1a1c19"
                    fontSize="16.5"
                    fontWeight="700"
                    letterSpacing="4.6px"
                    className="font-display uppercase"
                  >
                    <textPath href="#ag-orbit-outer" startOffset="0%">
                      ROMA TOMATOES • APEM PLANTAINS • FRESH OKRA • IRISH
                      POTATOES • BELL PEPPERS •
                    </textPath>
                  </text>
                </g>

                {/* Middle Ring Rotating Counter-Clockwise */}
                <g
                  style={{ transformOrigin: "270px 270px" }}
                  className="animate-ag-orbit-ccw"
                >
                  <text
                    fill="#00652c"
                    fontSize="14.5"
                    fontWeight="700"
                    letterSpacing="4.4px"
                    className="font-mono-num uppercase"
                  >
                    <textPath href="#ag-orbit-mid" startOffset="5%">
                      ABURI HUB • KUMASI CENTRAL • EJISU YARD • TECHIMAN •
                      NSAWAM DROP • ACCRA MAKOLA •
                    </textPath>
                  </text>
                </g>

                {/* Inner Ring Rotating Faster Clockwise */}
                <g
                  style={{ transformOrigin: "270px 270px" }}
                  className="animate-ag-orbit-inner"
                >
                  <text
                    fill="#c5430f"
                    fontSize="12.5"
                    fontWeight="700"
                    letterSpacing="3.8px"
                    className="font-mono-num uppercase"
                  >
                    <textPath href="#ag-orbit-inner" startOffset="0%">
                      15 KG • 25 KG • 50 KG • 4-DIGIT PIN • RAIN ALERTS •
                    </textPath>
                  </text>
                </g>
              </svg>

              {/* Floating 3D Sun / Emerald Centerpiece elevated on Z axis */}
              <div
                ref={centerOrbRef}
                style={{ transform: "translate3d(0, 0, 42px)" }}
                className="pointer-events-none absolute flex size-[110px] flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#00652c] via-[#005223] to-[#1a1c19] p-3 text-center text-white shadow-[0_20px_42px_rgba(0,101,44,0.34)] ring-8 ring-[#e4f5ea]/90 transition-transform duration-300 ease-out sm:size-[138px]"
              >
                <img
                  src="/assets/figma/99c2f18bc8660db2.svg"
                  alt=""
                  width={26}
                  height={26}
                  className="h-6 w-6 animate-ag-leaf-unfurl"
                />
                <span className="mt-1 font-mono-num text-[11px] font-bold uppercase tracking-[0.06em] text-[#c4edc6]">
                  148 Farms
                </span>
                <span className="text-[10px] text-white/80">Direct Trade</span>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Right 5 Cols: Solare Sunlit 3D Flip-to-Reveal Arch Sanctuary */}
        <RevealOnScroll
          variant="tilt-in"
          delayMs={100}
          className="lg:col-span-5"
        >
          <div
            ref={archScrollRef}
            onMouseEnter={() => setArchFlipped(true)}
            onMouseLeave={handleArchLeave}
            onPointerMove={handleArchMove}
            style={{
              transform:
                "perspective(1200px) rotateX(calc(var(--arch-srx, 0deg) + var(--arch-px, 0deg))) rotateY(calc(var(--arch-sry, 0deg) + var(--arch-py, 0deg)))",
              transition: "transform 0.45s cubic-bezier(0.19, 1, 0.22, 1)",
            }}
            className="ag-preserve-3d mx-auto w-full max-w-[400px]"
          >
            <div
              onClick={() => setArchFlipped((f) => !f)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setArchFlipped((f) => !f);
                }
              }}
              aria-pressed={archFlipped}
              aria-label="Interactive 3D Harvest Sanctuary Card — hover or tap to reveal"
              style={{
                transition: "transform 0.9s cubic-bezier(0.19, 1, 0.22, 1)",
              }}
              className={`ag-preserve-3d relative h-[430px] w-full cursor-pointer sm:h-[490px] ${
                archFlipped ? "ag-rotate-y-180" : ""
              }`}
            >
              {/* FRONT FACE: Sunlit Architectural Arch + Stereoscopic Z-Depth Emblem */}
              <div className="ag-backface-hidden ag-preserve-3d absolute inset-0 flex flex-col items-center justify-between rounded-t-[220px] rounded-b-[28px] border border-[#00652c]/30 bg-white p-7 text-center shadow-[0_18px_44px_rgba(13,34,22,0.08)] sm:p-9">
                <div
                  aria-hidden="true"
                  className="ag-solare-blinds pointer-events-none absolute inset-0 overflow-hidden rounded-t-[220px] rounded-b-[28px]"
                />
                <span className="ag-depth-12 relative z-10 mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#e4f5ea] px-3 py-1 font-mono-num text-[10px] font-semibold uppercase tracking-[0.08em] text-[#00652c] shadow-xs">
                  Aburi Ridge · Est. 2026
                </span>

                {/* Oversized Geometric 3D Emblem */}
                <div className="ag-preserve-3d ag-depth-20 relative z-10 flex size-36 items-center justify-center rounded-full border-2 border-dashed border-[#00652c]/35 bg-[#f4f4ef]/85 shadow-inner sm:size-44">
                  <div
                    aria-hidden="true"
                    className="animate-ag-orbit-ccw pointer-events-none absolute inset-1.5 rounded-full border border-dotted border-[#c5430f]/40"
                  />
                  <div className="ag-depth-32 flex size-24 items-center justify-center rounded-full bg-[#00652c] shadow-[0_18px_36px_rgba(0,101,44,0.34)] ring-4 ring-white/90 sm:size-28">
                    <img
                      src="/assets/figma/99c2f18bc8660db2.svg"
                      alt="Agrilink emblem"
                      width={44}
                      height={44}
                      className="h-11 w-11"
                    />
                  </div>
                </div>

                <div className="ag-depth-12 relative z-10">
                  <p className="font-display text-[22px] font-extrabold text-[#1a1c19]">
                    Direct from Farm Gate
                  </p>
                  <p className="mt-2 font-mono-num text-[11px] font-semibold uppercase tracking-[0.12em] text-[#496d4d]">
                    ( Hover or tap to reveal )
                  </p>
                </div>
              </div>

              {/* BACK FACE: Emerald Harvest Field & Direct Market Action */}
              <div className="ag-backface-hidden ag-preserve-3d ag-rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-t-[220px] rounded-b-[28px] bg-[#00652c] p-5 text-white shadow-[0_22px_50px_rgba(0,101,44,0.28)] sm:p-6">
                <div className="ag-depth-20 relative h-[220px] w-full overflow-hidden rounded-t-[200px] rounded-b-[18px] bg-[#005223] shadow-lg sm:h-[260px]">
                  <img
                    src="/images/farmer-portrait.png"
                    alt="Verified Ghanaian farm cooperative"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#c4edc6] px-3 py-1 font-mono-num text-[10px] font-bold uppercase tracking-[0.06em] text-[#00652c]">
                    Verified Smallholder Co-op
                  </span>
                </div>

                <div className="ag-depth-12 px-2 text-center">
                  <h3 className="font-display text-[20px] font-bold leading-tight text-white">
                    Standardized, Verified &amp; Traceable
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[19px] text-[#d3ffd5]">
                    Inspect standardized crates, track pickup windows, and coordinate
                    directly with verified regional farms.
                  </p>
                </div>

                <Link
                  href="/produce"
                  onClick={(e) => e.stopPropagation()}
                  className="solare-btn ag-depth-20 justify-between bg-[#c4edc6] py-1.5 pl-5 pr-1.5 text-[13px] font-semibold text-[#00652c] hover:bg-white"
                >
                  <span className="py-1.5 pr-3">Explore Produce Market</span>
                  <span className="solare-btn__circle size-8 shrink-0 bg-[#00652c] text-white">
                    <ArrowRight className="solare-btn__arrow solare-btn__arrow--primary h-4 w-4" />
                    <ArrowRight
                      aria-hidden="true"
                      className="solare-btn__arrow solare-btn__arrow--secondary h-4 w-4"
                    />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>

      {/* Verification reassurance micro-caption */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-center text-[12px] text-[#3f493f]">
        <ShieldCheck className="h-4 w-4 text-[#00652c]" />
        <span>
          Move your pointer across the 3D orbit or tap the sunlit arch sanctuary
          to inspect Agrilink&apos;s connected corridors.
        </span>
      </div>
    </section>
  );
}
