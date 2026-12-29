"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";
import {
  CountUpMetric,
  LiveHarvestPreviewCard,
  RevealOnScroll,
} from "@/components/LandingMotion";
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
    title: "Verified Seller Badges",
    description: "Admin-reviewed farm profiles and moderated buyer reviews.",
    icon: "/assets/figma/8a286ccfd16dcfd7.svg",
  },
  {
    title: "Protected Contact Data",
    description: "Role-scoped permissions with full order-status audit logs.",
    icon: "/assets/figma/a6e84d72ddc9db68.svg",
  },
  {
    title: "Low-Bandwidth Ready",
    description: "Compressed produce photos and fast, paginated search.",
    icon: "/assets/figma/04732c76e1a66869.svg",
  },
  {
    title: "Instant Order Alerts",
    description: "In-app and SMS notifications for pickup confirmations.",
    icon: "/assets/figma/bd7b46c0e6450849.svg",
  },
];

const HUB_GUIDANCE: Record<string, string> = {
  "Ejisu Collection Hub": "Optimal dry loading window through 15:30.",
  "Kumasi Central Market":
    "Cover open tomato & pepper crates before 16:00 showers.",
  "Techiman Produce Yard": "Clear breeze; ideal for bulk plantain & yam loading.",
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
  const [selectedHub, setSelectedHub] = useState<string>(
    WEATHER_HUBS[1].name
  );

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
      {/* Top Site Navigation */}
      <header
        className={`sticky top-0 z-30 w-full border-b border-[#becabc] transition-all duration-300 ${
          scrolled
            ? "bg-white/95 shadow-[0_4px_20px_rgba(0,0,0,0.06)] backdrop-blur-md"
            : "bg-white"
        }`}
      >
        <div className="mx-auto flex h-[80px] max-w-[1280px] items-center justify-between px-6">
          <Link
            href="/"
            className="group flex items-center gap-2 rounded-[8px] transition-transform active:scale-[0.98]"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-[#00652c] transition-transform duration-300 group-hover:scale-105">
              <img
                src="/assets/figma/99c2f18bc8660db2.svg"
                alt="Agrilink"
                width={22}
                height={22}
                className="h-[22px] w-[22px]"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-[20px] font-semibold leading-[20px] text-[#1a1c19]">
                Agrilink
              </span>
              <span className="text-[12px] font-semibold leading-[14px] tracking-[0.3px] text-[#3f493f]">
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

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="rounded-full px-4 py-2.5 text-[13px] font-semibold tracking-[0.2px] text-[#1a1c19] transition-all hover:bg-[#f4f4ef] active:scale-[0.98]"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="rounded-full border border-[#becabc] bg-white px-6 py-2.5 text-[13px] font-semibold tracking-[0.2px] text-[#1a1c19] transition-all hover:bg-[#f4f4ef] active:scale-[0.98]"
            >
              Sign Up
            </Link>
            <Link
              href="/buyer/browse"
              className="hidden rounded-full bg-[#00652c] px-6 py-2.5 text-[13px] font-semibold tracking-[0.2px] text-white transition-all hover:bg-[#005223] active:scale-[0.98] sm:inline-flex"
            >
              Browse Produce
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex w-full flex-col items-center bg-[#22c88e1a] py-16">
        {/* Section 1: Editorial Split Hero */}
        <section className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 px-6 pb-16 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-6 lg:col-span-6">
            <div className="animate-ag-fade-up inline-flex items-center gap-2 rounded-[8px] bg-[#c4edc6] px-3 py-1.5">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00652c] opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-[#00652c]" />
              </span>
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

            <h1
              style={{ animationDelay: "70ms" }}
              className="animate-ag-fade-up font-display text-[40px] font-bold leading-[48px] tracking-[-0.75px] text-[#1a1c19] sm:text-[52px] sm:leading-[58px]"
            >
              Fresh harvests, direct from verified local farms.
            </h1>

            <p
              style={{ animationDelay: "140ms" }}
              className="animate-ag-fade-up max-w-[560px] text-[18px] leading-[28px] text-[#3f493f]"
            >
              Skip scattered phone calls and guesswork. Browse standardized
              produce listings, reserve confirmed farm-gate pickup slots, and
              plan around live weather alerts in one fast, low-bandwidth
              platform.
            </p>

            <div
              style={{ animationDelay: "210ms" }}
              className="animate-ag-fade-up flex flex-wrap items-center gap-4 pt-1"
            >
              <Link
                href="/buyer/browse"
                className="group inline-flex items-center gap-2 rounded-full bg-[#00652c] px-8 py-3.5 text-[15px] font-semibold tracking-[0.1px] text-white transition-all hover:bg-[#005223] hover:shadow-md active:scale-[0.98]"
              >
                <span>Browse Fresh Produce</span>
                <img
                  src="/assets/figma/e57d47dae8d82e14.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/signup?role=farmer"
                className="inline-flex items-center justify-center rounded-full border border-[#becabc] bg-white px-8 py-3.5 text-[15px] font-semibold tracking-[0.1px] text-[#1a1c19] transition-all hover:bg-[#f4f4ef] active:scale-[0.98]"
              >
                List Your Harvest
              </Link>
            </div>

            <div
              style={{ animationDelay: "280ms" }}
              className="animate-ag-fade-up w-full pt-2"
            >
              <div className="grid grid-cols-3 gap-4 border-t border-[#becabc] pt-6">
                <div className="flex flex-col gap-1">
                  <span className="font-mono-num text-[24px] font-semibold leading-[30px] tracking-[-0.1px] text-[#00652c]">
                    <CountUpMetric target={148} />
                  </span>
                  <span className="text-[13px] leading-[18px] tracking-[0.1px] text-[#3f493f]">
                    Verified smallholder farms
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-mono-num text-[24px] font-semibold leading-[30px] tracking-[-0.1px] text-[#00652c]">
                    <CountUpMetric target={96} suffix="%" />
                  </span>
                  <span className="text-[13px] leading-[18px] tracking-[0.1px] text-[#3f493f]">
                    On-time pickup rate
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-mono-num text-[24px] font-semibold leading-[30px] tracking-[-0.1px] text-[#9f3000]">
                    <CountUpMetric target={24} suffix="h" />
                  </span>
                  <span className="text-[13px] leading-[18px] tracking-[0.1px] text-[#3f493f]">
                    Live weather alerts
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div
            style={{ animationDelay: "160ms" }}
            className="animate-ag-fade-up lg:col-span-6"
          >
            <div className="overflow-hidden rounded-[20px] border border-[#becabc] bg-[#f4f4ef] p-px shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              <div className="group relative h-[340px] w-full overflow-hidden rounded-[19px] sm:h-[440px]">
                <img
                  src="/assets/figma/ebe7ec1f2aaa0ef1.png"
                  alt="Farm workers harvesting cassava"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/35 to-transparent" />
                <LiveHarvestPreviewCard />
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Featured Produce Listings Strip */}
        <section id="market" className="w-full border-t border-[#becabc]">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-6 pb-16 pt-24">
            <RevealOnScroll>
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div className="flex max-w-[672px] flex-col gap-2">
                  <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-[12px] font-semibold text-[#00652c] ring-1 ring-[#becabc]">
                    <span className="size-2 animate-pulse rounded-full bg-[#00652c]" />
                    <span>Live farm-gate inventory • Updated today</span>
                  </div>
                  <h2 className="font-display text-[34px] font-semibold leading-[40px] tracking-[-0.25px] text-[#1a1c19]">
                    Today&apos;s standardized listings
                  </h2>
                  <p className="text-[15px] leading-[22px] text-[#3f493f]">
                    Every listing uses standard weights, clear crate pricing,
                    and verified seller ratings so buyers can compare quality at
                    a glance.
                  </p>
                </div>

                <div
                  className="flex flex-wrap items-center gap-2"
                  role="group"
                  aria-label="Filter produce by category"
                >
                  {CATEGORIES.map((category) => {
                    const active = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={`rounded-full px-4 py-2 text-[13px] font-semibold tracking-[0.2px] transition-all active:scale-[0.97] ${
                          active
                            ? "bg-[#00652c] text-white shadow-sm"
                            : "border border-[#becabc] bg-white text-[#1a1c19] hover:bg-[#f4f4ef]"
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
                  className="rounded-full bg-[#00652c] px-5 py-2.5 text-[13px] font-semibold text-white transition-all hover:bg-[#005223] active:scale-[0.98]"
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
                    delayMs={idx * 90}
                    className="h-full"
                  >
                    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-[16px] border border-[#becabc] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#00652c]/45 hover:shadow-[0_12px_28px_rgba(0,101,44,0.08)]">
                      <div>
                        <div className="relative h-[224px] w-full overflow-hidden bg-[#f4f4ef]">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                          {item.rating && (
                            <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 shadow-[0_1px_1px_rgba(0,0,0,0.05)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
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

                        <div className="flex flex-col gap-1 p-6">
                          <h3 className="font-display text-[20px] font-semibold leading-[26px] text-[#1a1c19] transition-colors group-hover:text-[#00652c]">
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

                      <div className="flex items-center justify-between border-t border-[#becabc] px-6 py-4">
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

        {/* Section 3: 3-Step Listing-to-Pickup Flow */}
        <section
          id="how-it-works"
          className="w-full border-y border-[#becabc] bg-[#f4f4ef] py-16"
        >
          <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-6">
            <RevealOnScroll>
              <div className="flex max-w-[672px] flex-col gap-2">
                <h2 className="font-display text-[34px] font-semibold leading-[40px] tracking-[-0.25px] text-[#1a1c19]">
                  One structured flow from listing to pickup
                </h2>
                <p className="text-[15px] leading-[22px] text-[#3f493f]">
                  Built for clarity and low-bandwidth speed, replacing
                  fragmented phone calls and informal market visits.
                </p>
              </div>
            </RevealOnScroll>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {FLOW_STEPS.map((step, idx) => (
                <RevealOnScroll
                  key={step.title}
                  delayMs={idx * 110}
                  className="h-full"
                >
                  <article className="group flex h-full flex-col gap-4 rounded-[12px] border border-[#becabc] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#00652c]/45 hover:shadow-md">
                    <div
                      className={`flex size-11 items-center justify-center rounded-[8px] transition-transform duration-300 group-hover:scale-110 ${
                        step.accent === "terracotta"
                          ? "bg-[#c5430f]"
                          : "bg-[#c4edc6]"
                      }`}
                    >
                      <img
                        src={step.icon}
                        alt=""
                        width={22}
                        height={22}
                        className="h-[22px] w-[22px]"
                      />
                    </div>
                    <h3 className="font-display text-[20px] font-semibold leading-[26px] text-[#1a1c19]">
                      {step.title}
                    </h3>
                    <p className="text-[15px] leading-[22px] text-[#3f493f]">
                      {step.description}
                    </p>
                  </article>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Trust, Security & Weather Alert Spotlight */}
        <section
          id="weather-alerts"
          className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start gap-8 px-6 py-16 lg:grid-cols-12"
        >
          <div className="flex flex-col gap-6 lg:col-span-6">
            <RevealOnScroll>
              <div className="flex flex-col gap-2">
                <h2 className="font-display text-[34px] font-semibold leading-[40px] tracking-[-0.25px] text-[#1a1c19]">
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
                <RevealOnScroll key={feat.title} delayMs={idx * 80}>
                  <div className="group flex h-full flex-col gap-1 rounded-[12px] border border-[#becabc] bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00652c]/50 hover:shadow-sm">
                    <img
                      src={feat.icon}
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px] transition-transform duration-300 group-hover:scale-110"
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

          <RevealOnScroll delayMs={120} className="lg:col-span-6">
            <div className="flex flex-col gap-6 rounded-[20px] border border-[#becabc] bg-white p-8 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold leading-[14px] tracking-[0.3px] text-[#9f3000]">
                    <span className="size-2 animate-pulse rounded-full bg-[#c5430f]" />
                    Weather-Informed Planning
                  </span>
                  <h3 className="font-display text-[24px] font-semibold leading-[30px] tracking-[-0.1px] text-[#1a1c19]">
                    Regional Harvest &amp; Pickup Outlook
                  </h3>
                </div>
                <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#c5430f] shadow-sm">
                  <img
                    src="/assets/figma/9185892984e84dc2.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6"
                  />
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-[12px] bg-[#c5430f] p-4 shadow-sm">
                <img
                  src="/assets/figma/b60ee1547bfe9fd6.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="mt-0.5 h-[22px] w-[22px] shrink-0 animate-pulse"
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

              <div className="divide-y divide-[#becabc] border-t border-[#becabc]">
                {WEATHER_HUBS.map((hub) => {
                  const isSelected = selectedHub === hub.name;
                  return (
                    <button
                      key={hub.name}
                      type="button"
                      onClick={() => setSelectedHub(hub.name)}
                      className={`flex w-full flex-col gap-1.5 rounded-[10px] px-2.5 py-3 text-left transition-colors ${
                        isSelected ? "bg-[#f4f4ef]" : "hover:bg-[#f4f4ef]/60"
                      }`}
                    >
                      <div className="flex w-full flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <img
                            src={hub.icon}
                            alt=""
                            width={20}
                            height={20}
                            className="h-5 w-5"
                          />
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
                      {isSelected && (
                        <p className="animate-ag-card-pop pl-7 text-[12px] font-medium text-[#00652c]">
                          {HUB_GUIDANCE[hub.name]}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </RevealOnScroll>
        </section>

        {/* Section 5: Agriculture Newsletter & Digest */}
        <section id="newsletter" className="mx-auto w-full max-w-[1280px] px-6">
          <RevealOnScroll>
            <div className="grid grid-cols-1 items-center gap-8 rounded-[20px] bg-[#00652c] p-8 shadow-sm sm:p-12 lg:grid-cols-12">
              <div className="flex flex-col gap-2 lg:col-span-7">
                <span className="text-[12px] font-semibold leading-[14px] tracking-[0.3px] text-[#d3ffd5]">
                  Agriculture News &amp; Market Updates
                </span>
                <h2 className="font-display text-[32px] font-semibold leading-[38px] tracking-[-0.5px] text-white sm:text-[40px] sm:leading-[46px]">
                  Get weekly harvest prices
                  <br />
                  and weather notices.
                </h2>
                <p className="max-w-[560px] text-[15px] leading-[22px] text-[#d3ffd5]">
                  Join local farmers and market buyers receiving plain-language
                  crop price summaries, seasonal planting tips, and
                  severe-weather alerts.
                </p>
              </div>

              <form
                onSubmit={handleSubscribe}
                className="flex flex-col gap-2 lg:col-span-5"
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
                        onChange={(e) => {
                          setNewsletterEmail(e.target.value);
                          if (subscribed) setSubscribed(false);
                        }}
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
                {subscribed ? (
                  <p className="animate-ag-card-pop inline-flex items-center gap-1.5 text-[13px] font-medium text-[#d3ffd5]">
                    <Check className="h-4 w-4" />
                    Subscribed! Your first Monday market digest is on the way.
                  </p>
                ) : (
                  <p className="text-[13px] leading-[18px] tracking-[0.1px] text-[#d3ffd5]">
                    One concise digest every Monday morning. Unsubscribe
                    anytime.
                  </p>
                )}
              </form>
            </div>
          </RevealOnScroll>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-[#becabc] bg-[#f4f4ef] pb-20 pt-px">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-[8px] bg-[#00652c]">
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

          <div className="flex flex-wrap items-center gap-6 text-[13px] tracking-[0.1px] text-[#3f493f]">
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

      {/* Quick Request Order Modal */}
      {activeRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]">
          <div className="animate-ag-card-pop w-full max-w-[440px] rounded-[20px] border border-[#becabc] bg-white p-6 shadow-xl">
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
              <div className="mt-5 flex flex-col gap-4 rounded-[12px] bg-[#e4f5ea] p-4">
                <p className="text-[14px] font-semibold text-[#00652c]">
                  Order request prepared for {requestQty} units (
                  {activeRequest.pickupWindow}).
                </p>
                <p className="text-[13px] text-[#3f493f]">
                  Sign in as a buyer to reserve your farm-gate handover PIN and
                  track status updates.
                </p>
                <div className="flex gap-2">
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
                  className="w-full rounded-full bg-[#00652c] py-3 text-[14px] font-semibold text-white hover:bg-[#005223]"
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
