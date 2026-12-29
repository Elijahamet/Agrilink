"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealOnScrollProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}

export function RevealOnScroll({
  children,
  delayMs = 0,
  className = "",
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      const rafId = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface CountUpMetricProps {
  target: number;
  suffix?: string;
  durationMs?: number;
}

export function CountUpMetric({
  target,
  suffix = "",
  durationMs = 900,
}: CountUpMetricProps) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return (
    <>
      {value}
      {suffix}
    </>
  );
}

const TICKER_ITEMS = [
  {
    tag: "Live Harvest • Aburi Hub",
    title: "Roma Tomatoes — 45 crates ready",
    meta: "GHS 65.00 / 25 kg • Pickup 14:00 – 17:00",
    alert: false,
  },
  {
    tag: "Weather Watch • Ashanti Belt",
    title: "Showers expected at Kumasi 16:00",
    meta: "Complete open-crate loading before 14:30",
    alert: true,
  },
  {
    tag: "Verified Dispatch • Techiman",
    title: "Apem Plantains & Yam • 4.8 ★",
    meta: "GHS 110.00 / 50 kg • Abena Osei Co-op",
    alert: false,
  },
];

export function LiveHarvestPreviewCard() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TICKER_ITEMS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  const current = TICKER_ITEMS[index];

  return (
    <div className="animate-ag-float absolute bottom-4 left-4 right-4 z-10 rounded-[14px] border border-white/70 bg-white/92 p-3.5 shadow-lg backdrop-blur-md sm:right-auto sm:max-w-[360px]">
      <div className="flex items-center justify-between gap-3">
        <span
          className={`inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.2px] ${
            current.alert ? "text-[#9f3000]" : "text-[#00652c]"
          }`}
        >
          <span className="relative flex size-2">
            <span
              className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                current.alert ? "bg-[#c5430f]" : "bg-[#00652c]"
              }`}
            />
            <span
              className={`relative inline-flex size-2 rounded-full ${
                current.alert ? "bg-[#c5430f]" : "bg-[#00652c]"
              }`}
            />
          </span>
          {current.tag}
        </span>

        <div className="flex items-center gap-1">
          {TICKER_ITEMS.map((item, idx) => (
            <button
              key={item.tag}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Show live update ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === index ? "w-4 bg-[#00652c]" : "w-1.5 bg-[#becabc]"
              }`}
            />
          ))}
        </div>
      </div>

      <div key={current.tag} className="animate-ag-card-pop mt-1.5">
        <p className="font-display text-[15px] font-semibold leading-tight text-[#1a1c19]">
          {current.title}
        </p>
        <p className="mt-0.5 font-mono-num text-[11.5px] text-[#3f493f]">
          {current.meta}
        </p>
      </div>
    </div>
  );
}
