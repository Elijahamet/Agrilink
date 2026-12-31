"use client";

import React, { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { RevealOnScroll, Tilt3D } from "@/components/LandingMotion";

export interface FlowStepItem {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: "mint" | "terracotta";
}

interface ThreeStepJourneyProps {
  steps: FlowStepItem[];
}

/**
 * Signature scroll-driven journey for the 3-step listing-to-pickup section:
 * - Desktop: curved horizontal dotted path with a travelling truck above the 3 cards.
 * - Mobile: vertical dotted rail connecting the 3 stacked cards.
 * - All 3 cards remain visible even if JavaScript fails or reduced motion is enabled.
 */
export function ThreeStepJourney({ steps }: ThreeStepJourneyProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const svgPathRef = useRef<SVGPathElement>(null);
  const clipRectRef = useRef<SVGRectElement>(null);
  const truckRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const mobileTruckRef = useRef<HTMLDivElement>(null);
  const routePlaneRef = useRef<HTMLDivElement>(null);

  const [arrivedIndex, setArrivedIndex] = useState(-1);
  const arrivedRef = useRef(-1);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      if (clipRectRef.current) clipRectRef.current.setAttribute("width", "1000");
      if (mobileTrackRef.current) {
        mobileTrackRef.current.style.transform = "scaleY(1)";
      }
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Progress 0 when section top reaches 82% of viewport, 1 when bottom reaches 65%
      const startY = vh * 0.82;
      const span = Math.max(260, rect.height * 0.72);
      const raw = (startY - rect.top) / span;
      const progress = Math.max(0, Math.min(1, raw));

      // Desktop horizontal curve
      const path = svgPathRef.current;
      const clipRect = clipRectRef.current;
      const truck = truckRef.current;
      if (path && clipRect && truck) {
        const total = path.getTotalLength();
        const pt = path.getPointAtLength(progress * total);
        const ahead = path.getPointAtLength(
          Math.min(total, progress * total + 4)
        );
        const angle =
          (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;

        clipRect.setAttribute("width", String(pt.x));
        truck.style.left = `${(pt.x / 1000) * 100}%`;
        truck.style.top = `${(pt.y / 56) * 100}%`;
        truck.style.transform = `translate3d(-50%, -62%, 18px) rotate(${angle.toFixed(
          1
        )}deg)`;
        truck.style.opacity = progress > 0.02 ? "1" : "0.75";
      }

      if (routePlaneRef.current) {
        const tilt = 16 - progress * 24;
        routePlaneRef.current.style.transform = `perspective(1100px) rotateX(${tilt.toFixed(
          1
        )}deg)`;
      }

      // Mobile vertical rail
      if (mobileTrackRef.current) {
        mobileTrackRef.current.style.transform = `scaleY(${progress})`;
      }
      if (mobileTruckRef.current) {
        mobileTruckRef.current.style.top = `${progress * 100}%`;
      }

      // Step arrival thresholds sync bi-directionally (scroll down and scroll up)
      const nextStep =
        progress >= 0.88 ? 2 : progress >= 0.45 ? 1 : progress >= 0.08 ? 0 : -1;
      if (nextStep !== arrivedRef.current) {
        arrivedRef.current = nextStep;
        setArrivedIndex(nextStep);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={sectionRef} className="relative">
      {/* Desktop horizontal curved dotted route */}
      <div
        ref={routePlaneRef}
        aria-hidden="true"
        className="ag-preserve-3d relative mb-3 hidden h-[56px] w-full select-none transition-transform duration-150 ease-out md:block"
      >
        <svg
          viewBox="0 0 1000 56"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
        >
          <defs>
            <clipPath id="ag-journey-clip">
              <rect ref={clipRectRef} x="0" y="0" width="1000" height="56" />
            </clipPath>
          </defs>

          {/* Subtle base dotted guide */}
          <path
            d="M 166 44 Q 333 10, 500 30 T 834 24"
            fill="none"
            stroke="#becabc"
            strokeWidth="2.5"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />

          {/* Active drawn dotted route */}
          <path
            ref={svgPathRef}
            d="M 166 44 Q 333 10, 500 30 T 834 24"
            fill="none"
            stroke="#00652c"
            strokeWidth="2.5"
            strokeDasharray="6 6"
            strokeLinecap="round"
            clipPath="url(#ag-journey-clip)"
          />

          {/* Waypoint nodes above each card */}
          <circle
            cx="166"
            cy="44"
            r="5"
            fill={arrivedIndex >= 0 ? "#00652c" : "#ffffff"}
            stroke="#00652c"
            strokeWidth="2"
          />
          <circle
            cx="500"
            cy="30"
            r="5"
            fill={arrivedIndex >= 1 ? "#00652c" : "#ffffff"}
            stroke="#00652c"
            strokeWidth="2"
          />
          <circle
            cx="834"
            cy="24"
            r="5"
            fill={arrivedIndex >= 2 ? "#c5430f" : "#ffffff"}
            stroke="#c5430f"
            strokeWidth="2"
          />
        </svg>

        {/* Travelling Delivery Truck */}
        <div
          ref={truckRef}
          style={{
            left: "16.6%",
            top: "78%",
            transform: "translate(-50%, -62%)",
          }}
          className="pointer-events-none absolute flex size-8 items-center justify-center rounded-full border border-[#00652c]/30 bg-white shadow-sm will-change-transform"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-[18px] w-[18px]"
            aria-hidden="true"
          >
            <path
              d="M3 7h11v8H3V7Zm11 2h4l3 3v3h-7V9Z"
              fill="#00652c"
              stroke="#00652c"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <circle cx="7" cy="17" r="2" fill="#1a1c19" />
            <circle cx="17.5" cy="17" r="2" fill="#1a1c19" />
          </svg>
        </div>
      </div>

      {/* Cards Wrapper (Mobile includes vertical dotted path rail on the left) */}
      <div className="relative pl-7 sm:pl-8 md:pl-0">
        <div
          aria-hidden="true"
          className="absolute bottom-6 left-2.5 top-6 w-[2px] sm:left-3 md:hidden"
        >
          <div className="h-full w-full border-l-2 border-dashed border-[#becabc]" />
          <div
            ref={mobileTrackRef}
            style={{ transform: "scaleY(1)", transformOrigin: "top" }}
            className="absolute inset-0 w-full border-l-2 border-dashed border-[#00652c] will-change-transform"
          />
          <div
            ref={mobileTruckRef}
            style={{ top: "0%" }}
            className="absolute left-0 flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#00652c]/30 bg-white shadow-sm"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-3.5 w-3.5"
              aria-hidden="true"
            >
              <path
                d="M3 7h11v8H3V7Zm11 2h4l3 3v3h-7V9Z"
                fill="#00652c"
                stroke="#00652c"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <circle cx="7" cy="17" r="2" fill="#1a1c19" />
              <circle cx="17.5" cy="17" r="2" fill="#1a1c19" />
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((step, idx) => {
            const arrived = arrivedIndex >= idx;
            const StepIcon = step.icon;
            const numberColor =
              idx === 0
                ? "text-[#00652c]"
                : idx === 1
                ? "text-[#c5430f]"
                : "text-[#496d4d]";
            return (
              <RevealOnScroll
                key={step.title}
                variant="tilt-in"
                delayMs={idx * 90}
                className="h-full"
              >
                <Tilt3D maxDeg={6} className="h-full rounded-[22px]">
                  <article className="ag-preserve-3d group flex h-full flex-col justify-between gap-4 rounded-[22px] bg-white p-6 shadow-[0_2px_10px_rgba(13,34,22,0.04)] transition-all duration-300 hover:shadow-[0_18px_36px_rgba(13,34,22,0.1)] sm:p-7">
                    <div className="ag-preserve-3d">
                      <div className="ag-preserve-3d ag-depth-20 mb-4 flex items-center justify-between">
                        <span
                          className={`font-display text-[36px] font-extrabold leading-none ${numberColor} ${
                            arrived ? "animate-ag-step-pop" : ""
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <div
                          className={`flex size-10 items-center justify-center rounded-[12px] shadow-xs transition-transform duration-300 group-hover:scale-110 ${
                            step.accent === "terracotta"
                              ? "bg-[#c5430f] text-white"
                              : "bg-[#c4edc6] text-[#00652c]"
                          } ${arrived ? "animate-ag-step-pop" : ""}`}
                        >
                          <StepIcon className="h-5 w-5" strokeWidth={2.1} />
                        </div>
                      </div>
                      <h3 className="ag-depth-12 font-display text-[20px] font-bold leading-[26px] text-[#1a1c19]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[21px] text-[#3f493f]">
                        {step.description}
                      </p>
                    </div>
                  </article>
                </Tilt3D>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </div>
  );
}
