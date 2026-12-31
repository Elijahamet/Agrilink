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

    let activeAnim: Animation | null = null;
    let hasRevealed = false;
    let lastOutsideEdge: "top" | "bottom" = "bottom";

    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const isInitiallyOffscreen = rect.top > vh * 0.95 || rect.bottom < 0;
    if (rect.bottom < 0) {
      lastOutsideEdge = "top";
    }
    if (isInitiallyOffscreen && variant !== "clip-arch") {
      el.style.opacity = "0";
    }

    const buildKeyframes = (fromTop: boolean): Keyframe[] => {
      const sign = fromTop ? -1 : 1;
      if (variant === "clip-arch") {
        return [
          {
            opacity: 0.72,
            clipPath: "inset(4% 3% 0% 3% round 46px)",
            transform: `perspective(1200px) rotateX(${sign * 8}deg) translate3d(0, ${
              sign * 22
            }px, -16px) scale(0.98)`,
          },
          {
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0% round 28px)",
            transform:
              "perspective(1200px) rotateX(0deg) translate3d(0, 0, 0) scale(1)",
          },
        ];
      }
      if (variant === "flip-up") {
        return [
          {
            opacity: 0,
            transform: `perspective(1100px) rotateX(${
              sign * 18
            }deg) translate3d(0, ${sign * 26}px, -28px)`,
          },
          {
            opacity: 1,
            transform:
              "perspective(1100px) rotateX(0deg) translate3d(0, 0, 0)",
          },
        ];
      }
      if (variant === "tilt-in") {
        return [
          {
            opacity: 0,
            transform: `perspective(1200px) rotateY(${
              sign * -14
            }deg) rotateX(${sign * 10}deg) translate3d(${
              sign * -16
            }px, ${sign * 22}px, -36px)`,
          },
          {
            opacity: 1,
            transform:
              "perspective(1200px) rotateY(0deg) rotateX(0deg) translate3d(0, 0, 0)",
          },
        ];
      }
      if (variant === "depth-pop") {
        return [
          {
            opacity: 0,
            transform: `perspective(1200px) translate3d(0, ${
              sign * 24
            }px, -90px) scale(0.92) rotateX(${sign * 10}deg)`,
          },
          {
            opacity: 1,
            transform:
              "perspective(1200px) translate3d(0, 0, 0) scale(1) rotateX(0deg)",
          },
        ];
      }
      if (variant === "sprout") {
        return [
          {
            opacity: 0,
            transform: `translate3d(0, ${sign * 22}px, 0) scale(0.96)`,
          },
          { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
        ];
      }
      if (variant === "slide-left") {
        return [
          {
            opacity: 0,
            transform: `perspective(1000px) translate3d(${
              sign * 24
            }px, 0, -12px) rotateY(${sign * -6}deg)`,
          },
          {
            opacity: 1,
            transform:
              "perspective(1000px) translate3d(0, 0, 0) rotateY(0deg)",
          },
        ];
      }
      return [
        { opacity: 0, transform: `translate3d(0, ${sign * 18}px, 0)` },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ];
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (hasRevealed) continue;
            if (entry.intersectionRatio < 0.04 && entry.boundingClientRect.height < (window.innerHeight || 800)) {
              continue;
            }
            if (!repeat) {
              observer.unobserve(entry.target);
            }

            const enteringFromTop = lastOutsideEdge === "top";
            el.style.transformOrigin = enteringFromTop
              ? "top center"
              : "bottom center";

            activeAnim?.cancel();
            const anim = el.animate(buildKeyframes(enteringFromTop), {
              duration: variant === "clip-arch" ? 850 : 750,
              delay: enteringFromTop ? Math.min(delayMs, 160) : delayMs,
              easing: "cubic-bezier(0.19, 1, 0.22, 1)",
              fill: "both",
            });
            activeAnim = anim;
            hasRevealed = true;

            anim.onfinish = () => {
              if (activeAnim === anim) {
                el.style.opacity = "";
                anim.cancel();
                activeAnim = null;
              }
            };
            onRevealRef.current?.();
          } else if (repeat) {
            const b = entry.boundingClientRect;
            const vhNow = window.innerHeight || 800;
            lastOutsideEdge = b.top + b.height / 2 < vhNow / 2 ? "top" : "bottom";
            activeAnim?.cancel();
            activeAnim = null;
            if (variant !== "clip-arch") {
              el.style.opacity = "0";
            }
            if (hasRevealed) {
              hasRevealed = false;
              onExitRef.current?.();
            }
          }
        }
      },
      { threshold: [0, 0.06] }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      activeAnim?.cancel();
      el.style.opacity = "";
    };
  }, [variant, delayMs, repeat]);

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
  elevatePx?: number;
  sheen?: boolean;
  className?: string;
}

/**
 * Lightweight 3D perspective card tilt driven by pointer coordinates
 * on desktop fine pointers with optional specular sheen & Z lift.
 */
export function Tilt3D({
  children,
  maxDeg = 6,
  elevatePx = 10,
  sheen = true,
  className = "",
}: Tilt3DProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const px = nx - 0.5;
    const py = ny - 0.5;
    const rx = (-py * maxDeg * 2).toFixed(2);
    const ry = (px * maxDeg * 2).toFixed(2);
    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);
    el.style.setProperty("--tz", `${elevatePx}px`);
    if (sheen) {
      el.style.setProperty("--glare-x", `${(nx * 100).toFixed(1)}%`);
      el.style.setProperty("--glare-y", `${(ny * 100).toFixed(1)}%`);
    }
  };

  const handlePointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--tz", "0px");
    if (sheen) {
      el.style.setProperty("--glare-x", "50%");
      el.style.setProperty("--glare-y", "50%");
    }
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`ag-tilt-card ${sheen ? "ag-sheen-card" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

interface CountUpMetricProps {
  target: number;
  suffix?: string;
  durationMs?: number;
  repeat?: boolean;
}

/**
 * Renders the real target value in SSR/no-JS HTML, then counts up smoothly
 * once scrolled into view (replaying smoothly on scroll up/down when repeat=true).
 */
export function CountUpMetric({
  target,
  suffix = "",
  durationMs = 950,
  repeat = true,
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
      if (rafId) cancelAnimationFrame(rafId);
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
            if (!repeat) {
              observer.unobserve(entry.target);
            }
            runCount();
          } else if (repeat) {
            hasAnimatedRef.current = false;
            if (rafId) cancelAnimationFrame(rafId);
            setDisplay(0);
          }
        }
      },
      { threshold: [0, 0.25] }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, durationMs, repeat]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

interface ScrollDepth3DProps {
  children: React.ReactNode;
  tiltXDeg?: number;
  tiltYDeg?: number;
  shiftY?: number;
  depthZ?: number;
  className?: string;
}

/**
 * Continuous scroll-driven 3D parallax container.
 * Maps viewport midpoint offset (-1..1) onto CSS custom properties via
 * requestAnimationFrame so scrolling down and back up smoothly pitches
 * and elevates child 3D layers with zero React re-renders.
 */
export function ScrollDepth3D({
  children,
  tiltXDeg = 5,
  tiltYDeg = 0,
  shiftY = 14,
  depthZ = 18,
  className = "",
}: ScrollDepth3DProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const center = rect.top + rect.height / 2;
      const raw = (center - vh / 2) / (vh * 0.85);
      const offset = Math.max(-1, Math.min(1, raw));
      const centeredness = 1 - Math.abs(offset);

      el.style.setProperty("--sd-rx", `${(-offset * tiltXDeg).toFixed(2)}deg`);
      el.style.setProperty("--sd-ry", `${(offset * tiltYDeg).toFixed(2)}deg`);
      el.style.setProperty("--sd-ty", `${(offset * shiftY).toFixed(1)}px`);
      el.style.setProperty("--sd-tz", `${(centeredness * depthZ).toFixed(1)}px`);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [tiltXDeg, tiltYDeg, shiftY, depthZ]);

  return (
    <div ref={ref} className={`ag-scroll-depth-track ${className}`}>
      {children}
    </div>
  );
}
