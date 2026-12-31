"use client";

import React, { useEffect, useRef, useState } from "react";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

interface RevealOnScrollProps {
  children: React.ReactNode;
  variant?:
    | "fade-up"
    | "sprout"
    | "slide-left"
    | "clip-arch"
    | "flip-up"
    | "tilt-in"
    | "depth-pop";
  delayMs?: number;
  className?: string;
  repeat?: boolean;
  onReveal?: () => void;
  onExit?: () => void;
}

/**
 * Progressively animates elements when entering the viewport while keeping
 * initial SSR/no-JS HTML completely visible (opacity: 1).
 * Supports bi-directional scroll replay plus Solare-inspired 3D perspective reveals.
 */
export function RevealOnScroll({
  children,
  variant = "fade-up",
  delayMs = 0,
  className = "",
  repeat = true,
  onReveal,
  onExit,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const onRevealRef = useRef(onReveal);
  const onExitRef = useRef(onExit);

  useEffect(() => {
    onRevealRef.current = onReveal;
  }, [onReveal]);

  useEffect(() => {
    onExitRef.current = onExit;
  }, [onExit]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      prefersReducedMotion() ||
      typeof IntersectionObserver === "undefined" ||
      typeof el.animate !== "function"
    ) {
      onRevealRef.current?.();
      return;
    }

    const rect = el.getBoundingClientRect();
    const isInitiallyBelowFold = rect.top > window.innerHeight * 0.94;
    if (isInitiallyBelowFold && variant !== "clip-arch") {
      el.style.opacity = "0";
    }

    const keyframes: Keyframe[] =
      variant === "clip-arch"
        ? [
            {
              opacity: 0.72,
              clipPath: "inset(4% 3% 0% 3% round 46px)",
              transform: "translate3d(0, 22px, 0) scale(0.98)",
            },
            {
              opacity: 1,
              clipPath: "inset(0% 0% 0% 0% round 28px)",
              transform: "translate3d(0, 0, 0) scale(1)",
            },
          ]
        : variant === "flip-up"
        ? [
            {
              opacity: 0,
              transform:
                "perspective(1100px) rotateX(18deg) translate3d(0, 26px, -24px)",
            },
            {
              opacity: 1,
              transform:
                "perspective(1100px) rotateX(0deg) translate3d(0, 0, 0)",
            },
          ]
        : variant === "tilt-in"
        ? [
            {
              opacity: 0,
              transform:
                "perspective(1200px) rotateY(-14deg) rotateX(10deg) translate3d(-16px, 22px, -36px)",
            },
            {
              opacity: 1,
              transform:
                "perspective(1200px) rotateY(0deg) rotateX(0deg) translate3d(0, 0, 0)",
            },
          ]
        : variant === "depth-pop"
        ? [
            {
              opacity: 0,
              transform:
                "perspective(1200px) translate3d(0, 24px, -90px) scale(0.92) rotateX(10deg)",
            },
            {
              opacity: 1,
              transform:
                "perspective(1200px) translate3d(0, 0, 0) scale(1) rotateX(0deg)",
            },
          ]
        : variant === "sprout"
        ? [
            { opacity: 0, transform: "translateY(22px) scale(0.96)" },
            { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
          ]
        : variant === "slide-left"
        ? [
            { opacity: 0, transform: "translateX(24px)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ]
        : [
            { opacity: 0, transform: "translateY(18px)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);

          const anim = el.animate(keyframes, {
            duration: variant === "clip-arch" ? 850 : 750,
            delay: delayMs,
            easing: "cubic-bezier(0.19, 1, 0.22, 1)",
            fill: "both",
          });

          anim.onfinish = () => {
            el.style.opacity = "";
            anim.cancel();
          };
          onRevealRef.current?.();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [variant, delayMs]);

  return (
    <div
      ref={ref}
      data-ag-repeat={repeat ? "true" : "false"}
      style={
        variant === "sprout" || variant === "flip-up" || variant === "tilt-in" || variant === "depth-pop"
          ? { transformOrigin: "bottom center" }
          : undefined
      }
      className={className}
    >
      {children}
    </div>
  );
}

interface Tilt3DProps {
  children: React.ReactNode;
  maxDeg?: number;
  className?: string;
}

/**
 * Lightweight 3D perspective card tilt driven by pointer coordinates
 * on desktop fine pointers. Keeps touch scrolling zero-overhead.
 */
export function Tilt3D({ children, maxDeg = 6, className = "" }: Tilt3DProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-py * maxDeg * 2).toFixed(2);
    const ry = (px * maxDeg * 2).toFixed(2);
    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);
  };

  const handlePointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`ag-tilt-card ${className}`}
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

/**
 * Renders the real target value in SSR/no-JS HTML, then counts up smoothly
 * once scrolled into view.
 */
export function CountUpMetric({
  target,
  suffix = "",
  durationMs = 950,
}: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(target);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (typeof IntersectionObserver === "undefined") return;

    let rafId = 0;

    const runCount = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / durationMs);
        const eased = 1 - Math.pow(1 - progress, 4);
        setDisplay(Math.round(eased * target));
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.unobserve(entry.target);
            runCount();
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, durationMs]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}
