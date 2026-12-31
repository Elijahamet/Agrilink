"use client";

import React, { useEffect, useRef, useState } from "react";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

interface RevealOnScrollProps {
  children: React.ReactNode;
  variant?: "fade-up" | "sprout" | "slide-left" | "clip-arch";
  delayMs?: number;
  className?: string;
  onReveal?: () => void;
}

/**
 * Progressively animates elements when entering the viewport while keeping
 * initial SSR/no-JS HTML completely visible (opacity: 1).
 * Uses Solare-inspired exponential ease curves and aperture clip-paths.
 */
export function RevealOnScroll({
  children,
  variant = "fade-up",
  delayMs = 0,
  className = "",
  onReveal,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const onRevealRef = useRef(onReveal);

  useEffect(() => {
    onRevealRef.current = onReveal;
  }, [onReveal]);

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
            duration: variant === "clip-arch" ? 850 : 720,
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
      style={variant === "sprout" ? { transformOrigin: "bottom center" } : undefined}
      className={className}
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
