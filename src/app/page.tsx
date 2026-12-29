"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { CountUpMetric, RevealOnScroll } from "@/components/LandingMotion";
import { ThreeStepJourney } from "@/components/ThreeStepJourney";
import {
  LANDING_LISTINGS,
  LandingListing,
  ProduceCategory,
  WEATHER_HUBS,
} from "@/data/agrilink";

const CATEGORIES: ProduceCategory[] = [
  "All Produce",
  "Vegetables",
  "Plantains & Tubers",
  "Leafy Greens",
];

const FLOW_STEPS = [
  {
    title: "Publish standardized listings",
    description:
      "Farmers enter harvest quantity, crate weight, price, and photos using a simple guided form that loads fast on any connection.",
    icon: "/assets/figma/6ab4225d8db646ce.svg",
    accent: "mint" as const,
  },
  {
    title: "Submit & confirm order requests",
    description:
      "Buyers review verified farm badges and past ratings, send structured order requests, and receive instant status updates.",
    icon: "/assets/figma/e203c15af43965e2.svg",
    accent: "mint" as const,
  },
  {
    title: "Schedule weather-safe pickups",
    description:
      "Reserve a farmer-approved pickup slot with automatic severe-weather alerts so produce stays fresh from farm gate to market.",
    icon: "/assets/figma/6a519489a3cf66ab.svg",
    accent: "terracotta" as const,
  },
];

const TRUST_FEATURES = [
  {
    key: "shield" as const,
    title: "Verified Seller Badges",
    description: "Admin-reviewed farm profiles and moderated buyer reviews.",
    icon: "/assets/figma/8a286ccfd16dcfd7.svg",
  },
  {
    key: "lock" as const,
    title: "Protected Contact Data",
    description: "Role-scoped permissions with full order-status audit logs.",
    icon: "/assets/figma/a6e84d72ddc9db68.svg",
  },
  {
    key: "gauge" as const,
    title: "Low-Bandwidth Ready",
    description: "Compressed produce photos and fast, paginated search.",
    icon: "/assets/figma/04732c76e1a66869.svg",
  },
  {
    key: "bell" as const,
    title: "Instant Order Alerts",
    description: "In-app and SMS notifications for pickup confirmations.",
    icon: "/assets/figma/bd7b46c0e6450849.svg",
  },
];

const ICON_REVEAL_CLASS: Record<(typeof TRUST_FEATURES)[number]["key"], string> =
  {
    shield: "animate-ag-icon-shield",
    lock: "animate-ag-icon-lock",
    gauge: "animate-ag-icon-gauge",
    bell: "animate-ag-icon-bell",
  };

const ICON_HOVER_CLASS: Record<(typeof TRUST_FEATURES)[number]["key"], string> =
  {
    shield: "group-hover-shield",
    lock: "group-hover-lock",
    gauge: "group-hover-gauge",
    bell: "group-hover-bell",
  };

export default function LandingPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProduceCategory>("All Produce");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [activeRequest, setActiveRequest] = useState<LandingListing | null>(
    null
  );
  const [requestQty, setRequestQty] = useState(5);
  const [requestSubmitted, setRequestSubmitted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [revealedTrust, setRevealedTrust] = useState<Record<string, boolean>>(
    {}
  );

  // Sliding highlight pill measurement for category filters
  const filterGroupRef = useRef<HTMLDivElement>(null);
  const filterBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pillRect, setPillRect] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
  });

  const measureFilterPill = useCallback(() => {
    const activeBtn = filterBtnRefs.current[selectedCategory];
    if (!activeBtn) return;
    setPillRect({
      left: activeBtn.offsetLeft,
      top: activeBtn.offsetTop,
      width: activeBtn.offsetWidth,
      height: activeBtn.offsetHeight,
    });
  }, [selectedCategory]);

  useEffect(() => {
    const rafId = requestAnimationFrame(measureFilterPill);
    window.addEventListener("resize", measureFilterPill);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", measureFilterPill);
    };
  }, [measureFilterPill]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visibleListings =
    selectedCategory === "All Produce"
      ? LANDING_LISTINGS
      : LANDING_LISTINGS.filter((item) => item.category === selectedCategory);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <div
      className="min-h-screen w-full text-[#1a1c19]"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(34, 200, 142, 0.2) 0%, rgba(34, 200, 142, 0.2) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)",
      }}
    >
      {/* 1. Navbar */}
      <header
        className={`sticky top-0 z-30 w-full border-b border-[#becabc] transition-all duration-300 ${
          scrolled
            ? "bg-white/90 shadow-[0_4px_18px_rgba(0,0,0,0.06)] backdrop-blur-md"
            : "bg-white"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-2 px-4 sm:h-[80px] sm:px-6">
          <Link href="/" className="flex min-w-0 items-center gap-2 rounded-[8px]">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-[12px] bg-[#00652c] sm:size-10">
              <img
                src="/assets/figma/99c2f18bc8660db2.svg"
                alt="Agrilink"
                width={22}
                height={22}
                className="animate-ag-leaf-unfurl h-5 w-5 sm:h-[22px] sm:w-[22px]"
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="font-display text-[18px] font-semibold leading-[19px] text-[#1a1c19] sm:text-[20px] sm:leading-[20px]">
                Agrilink
              </span>
              <span className="hidden text-[11px] font-semibold leading-[14px] tracking-[0.3px] text-[#3f493f] min-[380px]:block sm:text-[12px]">
                Produce Exchange
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            <a
              href="#market"
              className="text-[15px] font-semibold tracking-[0.1px] text-[#3f493f] transition-colors hover:text-[#00652c]"
            >
              Produce Market
            </a>
            <a
              href="#how-it-works"
              className="text-[15px] font-semibold tracking-[0.1px] text-[#3f493f] transition-colors hover:text-[#00652c]"
            >
              How It Works
            </a>
            <a
              href="#weather-alerts"
              className="text-[15px] font-semibold tracking-[0.1px] text-[#3f493f] transition-colors hover:text-[#00652c]"
            >
              Weather Alerts
            </a>
            <a
              href="#newsletter"
              className="text-[15px] font-semibold tracking-[0.1px] text-[#3f493f] transition-colors hover:text-[#00652c]"
            >
              Newsletter
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Link
              href="/login"
              className="rounded-full px-3 py-2 text-[12px] font-semibold tracking-[0.2px] text-[#1a1c19] transition-colors hover:bg-[#f4f4ef] sm:px-4 sm:py-2.5 sm:text-[13px]"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="rounded-full border border-[#becabc] bg-white px-3.5 py-2 text-[12px] font-semibold tracking-[0.2px] text-[#1a1c19] transition-colors hover:bg-[#f4f4ef] sm:px-6 sm:py-2.5 sm:text-[13px]"
            >
              Sign Up
            </Link>
            <Link
              href="/buyer/browse"
              className="hidden rounded-full bg-[#00652c] px-6 py-2.5 text-[13px] font-semibold tracking-[0.2px] text-white transition-all hover:-translate-y-0.5 hover:bg-[#005223] sm:inline-flex"
            >
              Browse Produce
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex size-9 items-center justify-center rounded-[10px] border border-[#becabc] bg-white text-[#1a1c19] transition-colors hover:bg-[#f4f4ef] lg:hidden"
              aria-label={
                mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="h-4.5 w-4.5" />
              ) : (
                <Menu className="h-4.5 w-4.5" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#becabc] bg-white px-4 py-3 shadow-sm lg:hidden">
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-1"
            >
              {[
                { href: "#market", label: "Produce Market" },
                { href: "#how-it-works", label: "How It Works" },
                { href: "#weather-alerts", label: "Weather Alerts" },
                { href: "#newsletter", label: "Newsletter" },
              ].map((navItem) => (
                <a
                  key={navItem.href}
                  href={navItem.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-[10px] px-3 py-2.5 text-[14px] font-semibold text-[#1a1c19] transition-colors hover:bg-[#f4f4ef]"
                >
                  {navItem.label}
                </a>
              ))}
              <Link
                href="/buyer/browse"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[#00652c] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#005223] sm:hidden"
              >
                Browse Produce
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex w-full flex-col items-center bg-[#22c88e1a] py-10 sm:py-16">
        {/* 2. Editorial Split Hero & 3. Stats */}
        <section className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-8 px-4 pb-12 sm:gap-12 sm:px-6 sm:pb-16 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-5 sm:gap-6 lg:col-span-6">
            <div className="animate-ag-fade-up inline-flex items-center gap-1.5 rounded-[8px] bg-[#c4edc6] px-3 py-1.5">
              <img
                src="/assets/figma/5280dbf8dea41a94.svg"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4"
              />
              <span className="text-[12px] font-semibold leading-[14px] tracking-[0.3px] text-[#496d4d]">
                Direct Farm-to-Market Exchange
              </span>
            </div>

            <h1 className="font-display text-[32px] font-bold leading-[40px] tracking-[-0.75px] text-[#1a1c19] sm:text-[44px] sm:leading-[52px] lg:text-[52px] lg:leading-[58px]">
              <span className="block overflow-hidden">
                <span className="animate-ag-line-rise block">
                  Fresh harvests, direct
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span
                  style={{ animationDelay: "120ms" }}
                  className="animate-ag-line-rise block"
                >
                  from{" "}
                  <span className="relative inline-block">
                    verified local farms.
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 320 16"
                      fill="none"
                      className="pointer-events-none absolute -bottom-1.5 left-0 h-[13px] w-full overflow-visible"
                    >
                      <path
                        d="M 3 10 Q 88 3, 172 10 T 308 7"
                        stroke="#00652c"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        className="animate-ag-vine-draw"
                      />
                      <path
                        d="M 308 7 C 312 2, 318 3, 316 9 C 312 10, 309 9, 308 7 Z"
                        fill="#00652c"
                        className="animate-ag-bud-pop"
                      />
                      <path
                        d="M 297 9 C 294 14, 289 14, 291 9 C 294 8, 296 8, 297 9 Z"
                        fill="#496d4d"
                        className="animate-ag-bud-pop"
                      />
                    </svg>
                  </span>
                </span>
              </span>
            </h1>

            <p
              style={{ animationDelay: "200ms" }}
              className="animate-ag-fade-up max-w-[560px] text-[15px] leading-[24px] text-[#3f493f] sm:text-[18px] sm:leading-[28px]"
            >
              Skip scattered phone calls and guesswork. Browse standardized
              produce listings, reserve confirmed farm-gate pickup slots, and
              plan around live weather alerts in one fast, low-bandwidth
              platform.
            </p>

            <div
              style={{ animationDelay: "270ms" }}
              className="animate-ag-fade-up flex w-full flex-col items-stretch gap-3 pt-1 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <Link
                href="/buyer/browse"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#00652c] px-6 py-3 text-[15px] font-semibold tracking-[0.1px] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#005223] hover:shadow-md active:translate-y-0 sm:px-8 sm:py-3.5"
              >
                <span>Browse Fresh Produce</span>
                <img
                  src="/assets/figma/e57d47dae8d82e14.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1.5"
                />
              </Link>
              <Link
                href="/signup?role=farmer"
                className="inline-flex items-center justify-center rounded-full border border-[#becabc] bg-white px-6 py-3 text-[15px] font-semibold tracking-[0.1px] text-[#1a1c19] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f4f4ef] hover:shadow-sm active:translate-y-0 sm:px-8 sm:py-3.5"
              >
                List Your Harvest
              </Link>
            </div>

            {/* 3. Stats */}
            <div
              style={{ animationDelay: "340ms" }}
              className="animate-ag-fade-up w-full pt-2"
            >
              <div className="grid grid-cols-3 gap-2.5 border-t border-[#becabc] pt-5 sm:gap-4 sm:pt-6">
                <div className="flex flex-col gap-1">
                  <span className="font-mono-num text-[20px] font-semibold leading-[26px] tracking-[-0.1px] text-[#00652c] sm:text-[24px] sm:leading-[30px]">
                    <CountUpMetric target={148} />
                  </span>
                  <span className="text-[11.5px] leading-[16px] tracking-[0.1px] text-[#3f493f] sm:text-[13px] sm:leading-[18px]">
                    Verified smallholder farms
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-mono-num text-[20px] font-semibold leading-[26px] tracking-[-0.1px] text-[#00652c] sm:text-[24px] sm:leading-[30px]">
                    <CountUpMetric target={96} suffix="%" />
                  </span>
                  <span className="text-[11.5px] leading-[16px] tracking-[0.1px] text-[#3f493f] sm:text-[13px] sm:leading-[18px]">
                    On-time pickup rate
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-mono-num text-[20px] font-semibold leading-[26px] tracking-[-0.1px] text-[#9f3000] sm:text-[24px] sm:leading-[30px]">
                    <CountUpMetric target={24} suffix="h" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11.5px] leading-[16px] tracking-[0.1px] text-[#3f493f] sm:text-[13px] sm:leading-[18px]">
                    <span className="relative flex size-2 shrink-0" aria-hidden="true">
                      <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c5430f] opacity-75" />
                      <span className="relative inline-flex size-2 rounded-full bg-[#c5430f]" />
                    </span>
                    <span>Live weather alerts</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[20px] border border-[#becabc] bg-[#f4f4ef] p-px shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              <div className="animate-ag-leaf-reveal relative h-[280px] w-full overflow-hidden rounded-[19px] sm:h-[400px] lg:h-[440px]">
                <img
                  src="/assets/figma/ebe7ec1f2aaa0ef1.png"
                  alt="Farm workers harvesting cassava"
                  className="animate-ag-hero-zoom-desktop h-full w-full object-cover will-change-transform"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Featured Produce Listings Strip */}
        <section id="market" className="w-full border-t border-[#becabc]">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 pb-12 pt-14 sm:gap-8 sm:px-6 sm:pb-16 sm:pt-24">
            <RevealOnScroll>
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div className="flex max-w-[672px] flex-col gap-2">
                  <h2 className="font-display text-[26px] font-semibold leading-[32px] tracking-[-0.25px] text-[#1a1c19] sm:text-[34px] sm:leading-[40px]">
                    Today&apos;s standardized listings
                  </h2>
                  <p className="text-[15px] leading-[22px] text-[#3f493f]">
                    Every listing uses standard weights, clear crate pricing,
                    and verified seller ratings so buyers can compare quality at
                    a glance.
                  </p>
                </div>

                {/* Category Filter Group with Sliding Highlight */}
                <div
                  ref={filterGroupRef}
                  className="relative flex flex-wrap items-center gap-2"
                  role="group"
                  aria-label="Filter produce by category"
                >
                  {pillRect.width > 0 && (
                    <span
                      aria-hidden="true"
                      style={{
                        width: `${pillRect.width}px`,
                        height: `${pillRect.height}px`,
                        transform: `translate3d(${pillRect.left}px, ${pillRect.top}px, 0)`,
                      }}
                      className="pointer-events-none absolute left-0 top-0 z-0 rounded-full bg-[#00652c] transition-all duration-300 ease-out"
                    />
                  )}
                  {CATEGORIES.map((category) => {
                    const active = selectedCategory === category;
                    const fallbackBg =
                      pillRect.width === 0 && active
                        ? "bg-[#00652c]"
                        : active
                        ? "bg-transparent"
                        : "border border-[#becabc] bg-white hover:bg-[#f4f4ef]";
                    return (
                      <button
                        key={category}
                        ref={(el) => {
                          filterBtnRefs.current[category] = el;
                        }}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={`relative z-10 rounded-full px-4 py-2 text-[13px] font-semibold tracking-[0.2px] transition-colors duration-200 ${fallbackBg} ${
                          active ? "text-white" : "text-[#1a1c19]"
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>
            </RevealOnScroll>

            {visibleListings.length === 0 ? (
              <div className="animate-ag-card-pop flex flex-col items-center justify-between gap-4 rounded-[16px] border border-[#becabc] bg-white p-8 text-center sm:flex-row sm:text-left">
                <div>
                  <p className="font-display text-[20px] font-semibold text-[#1a1c19]">
                    No featured {selectedCategory.toLowerCase()} in today&apos;s
                    strip
                  </p>
                  <p className="text-[14px] text-[#3f493f]">
                    Open the live buyer marketplace to see Fresh Okra and more
                    seasonal harvests across regional hubs.
                  </p>
                </div>
                <Link
                  href="/buyer/browse"
                  className="rounded-full bg-[#00652c] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#005223]"
                >
                  Open Marketplace
                </Link>
              </div>
            ) : (
              <div
                key={selectedCategory}
                className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                {visibleListings.map((item, idx) => (
                  <RevealOnScroll
                    key={item.id}
                    variant="sprout"
                    delayMs={idx * 110}
                    className="h-full"
                  >
                    <article className="animate-ag-card-pop group flex h-full flex-col justify-between overflow-hidden rounded-[16px] border border-[#becabc] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_28px_rgba(0,101,44,0.08)]">
                      <div>
                        <div className="relative h-[200px] w-full overflow-hidden bg-[#f4f4ef] sm:h-[224px]">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                          {item.rating && (
                            <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                              <img
                                src="/assets/figma/c99e63842e1e62fd.svg"
                                alt=""
                                width={14}
                                height={14}
                                className="h-[14px] w-[14px]"
                              />
                              <span className="font-mono-num text-[12px] font-medium leading-4 tracking-[0.1px] text-[#1a1c19]">
                                {item.rating}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col gap-1 p-4 sm:p-6">
                          <h3 className="font-display text-[20px] font-semibold leading-[26px] text-[#1a1c19]">
                            {item.name}
                          </h3>
                          <p className="text-[13px] leading-[18px] tracking-[0.1px] text-[#3f493f]">
                            {item.farm} • {item.location}
                          </p>
                          <div className="flex items-center justify-between pt-2">
                            <span className="font-mono-num text-[14px] font-medium leading-5 text-[#00652c]">
                              GHS {item.priceGhs.toFixed(2)} / {item.weightKg}{" "}
                              kg
                            </span>
                            {item.verified && (
                              <span className="inline-flex items-center gap-1 rounded-[8px] bg-[#c4edc6] px-2.5 py-1">
                                <img
                                  src="/assets/figma/44d4fbf57677130e.svg"
                                  alt=""
                                  width={14}
                                  height={14}
                                  className="h-[14px] w-[14px]"
                                />
                                <span className="text-[12px] font-semibold leading-[14px] tracking-[0.3px] text-[#496d4d]">
                                  Verified
                                </span>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#becabc] px-4 py-3.5 sm:px-6 sm:py-4">
                        <span className="text-[13px] leading-[18px] tracking-[0.1px] text-[#3f493f]">
                          {item.pickupWindow}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveRequest(item);
                            setRequestQty(5);
                            setRequestSubmitted(false);
                          }}
                          className="rounded-full bg-[#00652c] px-4 py-1.5 text-[13px] font-semibold leading-[18px] tracking-[0.2px] text-white transition-all hover:bg-[#005223] active:scale-[0.97]"
                        >
                          Request Order
                        </button>
                      </div>
                    </article>
                  </RevealOnScroll>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 5. Three-Step Listing-to-Pickup Flow (Signature Scroll Effect) */}
        <section
          id="how-it-works"
          className="w-full border-y border-[#becabc] bg-[#f4f4ef] py-12 sm:py-16"
        >
          <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 sm:px-6">
            <RevealOnScroll>
              <div className="flex max-w-[672px] flex-col gap-2">
                <h2 className="font-display text-[26px] font-semibold leading-[32px] tracking-[-0.25px] text-[#1a1c19] sm:text-[34px] sm:leading-[40px]">
                  One structured flow from listing to pickup
                </h2>
                <p className="text-[15px] leading-[22px] text-[#3f493f]">
                  Built for clarity and low-bandwidth speed, replacing
                  fragmented phone calls and informal market visits.
                </p>
              </div>
            </RevealOnScroll>

            <ThreeStepJourney steps={FLOW_STEPS} />
          </div>
        </section>

        {/* 6. Trust Feature Cards & 7. Weather Panel */}
        <section
          id="weather-alerts"
          className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12"
        >
          <div className="flex flex-col gap-6 lg:col-span-6">
            <RevealOnScroll>
              <div className="flex flex-col gap-2">
                <h2 className="font-display text-[26px] font-semibold leading-[32px] tracking-[-0.25px] text-[#1a1c19] sm:text-[34px] sm:leading-[40px]">
                  Built for accountability
                  <br />
                  and farmer privacy
                </h2>
                <p className="text-[15px] leading-[22px] text-[#3f493f]">
                  Role-based access protects personal contact and farm location
                  details until an order is confirmed, while admin moderation
                  keeps ratings fair.
                </p>
              </div>
            </RevealOnScroll>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {TRUST_FEATURES.map((feat, idx) => (
                <RevealOnScroll
                  key={feat.title}
                  delayMs={idx * 90}
                  onReveal={() =>
                    setRevealedTrust((prev) =>
                      prev[feat.key] ? prev : { ...prev, [feat.key]: true }
                    )
                  }
                >
                  <div className="group flex h-full flex-col gap-1 rounded-[12px] border border-[#becabc] bg-white p-4 transition-colors hover:border-[#00652c]/50">
                    <img
                      src={feat.icon}
                      alt=""
                      width={22}
                      height={22}
                      className={`h-[22px] w-[22px] ${
                        revealedTrust[feat.key]
                          ? ICON_REVEAL_CLASS[feat.key]
                          : ""
                      } ${ICON_HOVER_CLASS[feat.key]}`}
                    />
                    <h3 className="text-[16px] font-semibold leading-[24px] text-[#1a1c19]">
                      {feat.title}
                    </h3>
                    <p className="text-[13px] leading-[18px] tracking-[0.1px] text-[#3f493f]">
                      {feat.description}
                    </p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          {/* 7. Weather Panel */}
          <div className="flex flex-col gap-5 rounded-[20px] border border-[#becabc] bg-white p-5 shadow-[0_1px_1px_rgba(0,0,0,0.05)] sm:gap-6 sm:p-8 lg:col-span-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold leading-[14px] tracking-[0.3px] text-[#9f3000]">
                  Weather-Informed Planning
                </span>
                <h3 className="font-display text-[21px] font-semibold leading-[28px] tracking-[-0.1px] text-[#1a1c19] sm:text-[24px] sm:leading-[30px]">
                  Regional Harvest &amp; Pickup Outlook
                </h3>
              </div>
              <div className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-[#c5430f] sm:size-11">
                <img
                  src="/assets/figma/9185892984e84dc2.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="h-5 w-5 sm:h-6 sm:w-6"
                />
              </div>
            </div>

            <RevealOnScroll variant="slide-left">
              <div className="flex items-start gap-3 rounded-[12px] bg-[#c5430f] p-3.5 sm:gap-4 sm:p-4">
                <img
                  src="/assets/figma/b60ee1547bfe9fd6.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="mt-0.5 h-[22px] w-[22px] shrink-0"
                />
                <div className="flex flex-col gap-1 text-[#fff1ed]">
                  <p className="text-[16px] font-semibold leading-6">
                    Afternoon Rain Advisory • Ashanti Belt
                  </p>
                  <p className="text-[13px] leading-[18px] tracking-[0.1px]">
                    Moderate showers expected between 16:00 and 18:30. Farmers
                    and buyers are advised to complete open-crate pickups before
                    14:30.
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <div className="divide-y divide-[#becabc] border-t border-[#becabc]">
              {WEATHER_HUBS.map((hub) => (
                <div
                  key={hub.name}
                  className="flex flex-wrap items-center justify-between gap-2 py-3"
                >
                  <div className="flex items-center gap-2">
                    <div className="relative flex size-5 items-center justify-center">
                      <img
                        src={hub.icon}
                        alt=""
                        width={20}
                        height={20}
                        className={`h-5 w-5 ${
                          hub.alert ? "" : "animate-ag-sun-spin-desktop"
                        }`}
                      />
                      {hub.alert && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -bottom-1.5 left-0.5 flex gap-[3px]"
                        >
                          <span className="animate-ag-raindrop h-[4px] w-[1.5px] rounded-full bg-[#9f3000]" />
                          <span
                            style={{ animationDelay: "0.35s" }}
                            className="animate-ag-raindrop h-[4px] w-[1.5px] rounded-full bg-[#9f3000]"
                          />
                          <span
                            style={{ animationDelay: "0.7s" }}
                            className="animate-ag-raindrop h-[4px] w-[1.5px] rounded-full bg-[#9f3000]"
                          />
                        </div>
                      )}
                    </div>
                    <span className="text-[16px] font-semibold leading-6 text-[#1a1c19]">
                      {hub.name}
                    </span>
                  </div>
                  <span
                    className={`font-mono-num text-[12px] font-medium leading-4 tracking-[0.1px] ${
                      hub.alert ? "text-[#9f3000]" : "text-[#3f493f]"
                    }`}
                  >
                    {hub.forecast}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Agriculture Newsletter & Digest */}
        <section id="newsletter" className="mx-auto w-full max-w-[1280px] px-4 sm:px-6">
          <div className="relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[20px] bg-[#00652c] p-6 sm:gap-8 sm:p-12 lg:grid-cols-12">
            {/* Soft floating background leaves */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <svg
                viewBox="0 0 22 22"
                fill="none"
                className="animate-ag-leaf-drift absolute left-[8%] top-[14%] h-9 w-9 text-[#d3ffd5] opacity-[0.09]"
              >
                <path
                  d="M10.3 20.1C7.2 19.7 2.8 17 2.8 12.8c0-4.2 3.8-7.4 15.4-8 .3 6.2-.5 10.6-2.5 13-1.4 1.6-3.3 2.3-5.4 2.3Z"
                  fill="currentColor"
                />
              </svg>
              <svg
                viewBox="0 0 22 22"
                fill="none"
                style={{ animationDelay: "2s", animationDuration: "10s" }}
                className="animate-ag-leaf-drift absolute bottom-[12%] left-[44%] hidden h-12 w-12 text-[#d3ffd5] opacity-[0.08] sm:block"
              >
                <path
                  d="M10.3 20.1C7.2 19.7 2.8 17 2.8 12.8c0-4.2 3.8-7.4 15.4-8 .3 6.2-.5 10.6-2.5 13-1.4 1.6-3.3 2.3-5.4 2.3Z"
                  fill="currentColor"
                />
              </svg>
              <svg
                viewBox="0 0 22 22"
                fill="none"
                style={{ animationDelay: "3.5s", animationDuration: "9s" }}
                className="animate-ag-leaf-drift absolute right-[12%] top-[16%] h-8 w-8 text-[#d3ffd5] opacity-[0.1]"
              >
                <path
                  d="M10.3 20.1C7.2 19.7 2.8 17 2.8 12.8c0-4.2 3.8-7.4 15.4-8 .3 6.2-.5 10.6-2.5 13-1.4 1.6-3.3 2.3-5.4 2.3Z"
                  fill="currentColor"
                />
              </svg>
              <svg
                viewBox="0 0 22 22"
                fill="none"
                style={{ animationDelay: "1.2s", animationDuration: "11s" }}
                className="animate-ag-leaf-drift absolute bottom-[10%] right-[6%] hidden h-10 w-10 text-[#d3ffd5] opacity-[0.08] sm:block"
              >
                <path
                  d="M10.3 20.1C7.2 19.7 2.8 17 2.8 12.8c0-4.2 3.8-7.4 15.4-8 .3 6.2-.5 10.6-2.5 13-1.4 1.6-3.3 2.3-5.4 2.3Z"
                  fill="currentColor"
                />
              </svg>
            </div>

            <div className="relative z-10 flex flex-col gap-2 lg:col-span-7">
              <span className="text-[12px] font-semibold leading-[14px] tracking-[0.3px] text-[#d3ffd5]">
                Agriculture News &amp; Market Updates
              </span>
              <h2 className="font-display text-[26px] font-semibold leading-[32px] tracking-[-0.5px] text-white sm:text-[40px] sm:leading-[46px]">
                Get weekly harvest prices
                <br />
                and weather notices.
              </h2>
              <p className="max-w-[560px] text-[15px] leading-[22px] text-[#d3ffd5]">
                Join local farmers and market buyers receiving plain-language
                crop price summaries, seasonal planting tips, and severe-weather
                alerts.
              </p>
            </div>

            <div className="relative z-10 lg:col-span-5">
              {subscribed ? (
                <div className="animate-ag-card-pop flex items-start gap-3.5 rounded-[16px] border border-[#c4edc6]/45 bg-[#004e22] p-5 text-white shadow-sm">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#c4edc6] text-[#00652c]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="animate-ag-tick-draw"
                      />
                    </svg>
                  </span>
                  <div className="flex-1">
                    <p className="font-display text-[17px] font-semibold leading-tight text-white">
                      You&apos;re subscribed!
                    </p>
                    <p className="mt-1 text-[13px] leading-[18px] text-[#d3ffd5]">
                      Your first Monday morning harvest price &amp; weather
                      digest is on the way.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubscribed(false)}
                      className="mt-2.5 text-[12px] font-semibold text-[#c4edc6] underline-offset-2 hover:underline"
                    >
                      Add another email address
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col gap-2"
                >
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-semibold leading-[18px] tracking-[0.2px] text-white">
                      Email address
                    </span>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                      <div className="relative flex-1">
                        <img
                          src="/assets/figma/521ff9c19e4e9f19.svg"
                          alt=""
                          width={20}
                          height={20}
                          className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2"
                        />
                        <input
                          type="email"
                          required
                          value={newsletterEmail}
                          onChange={(e) => setNewsletterEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-full border border-[#becabc] bg-white py-3.5 pl-11 pr-4 text-[15px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#c4edc6]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="rounded-full bg-[#9f3000] px-6 py-3.5 text-[15px] font-semibold leading-5 tracking-[0.1px] text-white transition-all hover:bg-[#822700] active:scale-[0.98]"
                      >
                        Subscribe
                      </button>
                    </div>
                  </label>
                  <p className="text-[13px] leading-[18px] tracking-[0.1px] text-[#d3ffd5]">
                    One concise digest every Monday morning. Unsubscribe
                    anytime.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-[#becabc] bg-[#f4f4ef] pb-12 pt-px sm:pb-20">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-4 py-8 sm:flex-row sm:items-center sm:px-6 sm:py-10">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-[#00652c]">
              <img
                src="/assets/figma/9fc26512be9393e0.svg"
                alt="Agrilink"
                width={18}
                height={18}
                className="h-[18px] w-[18px]"
              />
            </div>
            <span className="font-display text-[16px] font-semibold text-[#1a1c19]">
              Agrilink
            </span>
            <span className="text-[13px] tracking-[0.1px] text-[#3f493f]">
              • Farm-to-Market Produce Exchange
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[13px] tracking-[0.1px] text-[#3f493f] sm:gap-6">
            <Link href="/buyer/browse" className="hover:text-[#00652c]">
              Produce Listings
            </Link>
            <Link href="/buyer/pickups" className="hover:text-[#00652c]">
              Pickup Scheduling
            </Link>
            <Link href="/signup?role=farmer" className="hover:text-[#00652c]">
              Seller Verification
            </Link>
            <a href="#weather-alerts" className="hover:text-[#00652c]">
              Weather Digest
            </a>
          </div>
        </div>
      </footer>

      {/* Quick Request Order Modal (Animated tick ONLY on successful submission) */}
      {activeRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]">
          <div className="animate-ag-card-pop max-h-[90dvh] w-full max-w-[440px] overflow-y-auto rounded-[20px] border border-[#becabc] bg-white p-5 shadow-xl sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-[8px] bg-[#c4edc6] px-2.5 py-1 text-[12px] font-semibold text-[#496d4d]">
                  Order Request
                </span>
                <h3 className="mt-2 font-display text-[22px] font-semibold text-[#1a1c19]">
                  {activeRequest.name}
                </h3>
                <p className="text-[13px] text-[#3f493f]">
                  {activeRequest.farm} • {activeRequest.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveRequest(null)}
                className="rounded-full p-1.5 text-[#3f493f] hover:bg-[#f4f4ef]"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {requestSubmitted ? (
              <div className="animate-ag-card-pop mt-5 flex flex-col gap-4 rounded-[12px] bg-[#e4f5ea] p-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#00652c] text-white">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="animate-ag-tick-draw"
                      />
                    </svg>
                  </span>
                  <p className="text-[14px] font-semibold text-[#00652c]">
                    Order request submitted for {requestQty} units (
                    {activeRequest.pickupWindow}).
                  </p>
                </div>
                <p className="text-[13px] text-[#3f493f]">
                  Sign in as a buyer to reserve your farm-gate handover PIN and
                  track status updates.
                </p>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Link
                    href="/buyer/orders"
                    className="flex-1 rounded-full bg-[#00652c] py-2.5 text-center text-[13px] font-semibold text-white hover:bg-[#005223]"
                  >
                    Go to Buyer Orders
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActiveRequest(null)}
                    className="rounded-full border border-[#becabc] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#1a1c19]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-5 flex flex-col gap-4">
                <div className="flex items-center justify-between rounded-[12px] bg-[#f4f4ef] p-3.5">
                  <span className="text-[13px] text-[#3f493f]">
                    Unit price ({activeRequest.weightKg} kg)
                  </span>
                  <span className="font-mono-num text-[15px] font-semibold text-[#00652c]">
                    GHS {activeRequest.priceGhs.toFixed(2)}
                  </span>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-[#1a1c19]">
                    Quantity (crates / units)
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={requestQty}
                    onChange={(e) =>
                      setRequestQty(Math.max(1, Number(e.target.value) || 1))
                    }
                    className="rounded-[10px] border border-[#becabc] px-3.5 py-2.5 font-mono-num text-[15px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                  />
                </label>
                <div className="flex items-center justify-between border-t border-[#becabc] pt-3">
                  <span className="text-[14px] font-medium text-[#3f493f]">
                    Estimated total
                  </span>
                  <span className="font-mono-num text-[18px] font-semibold text-[#00652c]">
                    GHS {(activeRequest.priceGhs * requestQty).toFixed(2)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setRequestSubmitted(true)}
                  className="w-full rounded-full bg-[#00652c] py-3 text-[14px] font-semibold text-white transition-all hover:bg-[#005223] active:scale-[0.98]"
                >
                  Confirm Request
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
