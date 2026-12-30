"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  ClipboardList,
  Clock,
  CloudRain,
  KeyRound,
  Lock,
  MapPin,
  Menu,
  Scale,
  ShieldCheck,
  Star,
  Truck,
  X,
} from "lucide-react";
import { CountUpMetric, RevealOnScroll } from "@/components/LandingMotion";
import { useAgrilink } from "@/components/AgrilinkStore";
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
    title: "List your harvest",
    description:
      "Add crate weight, farm-gate price, and harvest photos in under two minutes — built for fast mobile uploads.",
    icon: ClipboardList,
    accent: "mint" as const,
  },
  {
    title: "Reserve & pay safely",
    description:
      "Market buyers browse standardized weights, lock pickup windows, and hold funds securely via Mobile Money.",
    icon: ShieldCheck,
    accent: "terracotta" as const,
  },
  {
    title: "Handover with PIN",
    description:
      "Match 4-digit pickup codes at Aburi, Kumasi, or Techiman hubs — weather alerts warn before storms hit.",
    icon: Truck,
    accent: "mint" as const,
  },
];

const FEATURE_CARDS = [
  {
    title: "Standardized crate pricing",
    description: "Fixed 15 kg, 25 kg, and 50 kg weights with instant GH₵ comparison.",
    bg: "bg-[#00652c]",
    text: "text-white",
    muted: "text-[#d3ffd5]",
    icon: Scale,
    iconColor: "text-[#00652c]",
    iconAnim: "animate-ag-icon-shield",
    key: "shield",
  },
  {
    title: "Verified farm gates",
    description: "Trusted smallholder cooperatives rated on quality and timely loading.",
    bg: "bg-[#c4edc6]",
    text: "text-[#1a1c19]",
    muted: "text-[#3f493f]",
    icon: ShieldCheck,
    iconColor: "text-[#00652c]",
    iconAnim: "animate-ag-icon-lock",
    key: "lock",
  },
  {
    title: "4-digit pickup PINs",
    description: "Verify driver arrival offline or online and release payout upon handover.",
    bg: "bg-[#c5430f]",
    text: "text-white",
    muted: "text-[#fff1ed]",
    icon: KeyRound,
    iconColor: "text-[#c5430f]",
    iconAnim: "animate-ag-icon-gauge",
    key: "gauge",
  },
  {
    title: "Live route weather",
    description: "Rain and temperature advisories timed directly to your collection window.",
    bg: "bg-[#b2e7d2]",
    text: "text-[#1a1c19]",
    muted: "text-[#3f493f]",
    icon: CloudRain,
    iconColor: "text-[#00652c]",
    iconAnim: "animate-ag-icon-bell",
    key: "bell",
  },
];

const MARQUEE_ROW_ONE = [
  {
    tag: "TODAY · KUMASI",
    title: "Fresh Roma Tomatoes",
    sub: "GH₵ 65 · 25 kg crate",
    bg: "bg-[#c5430f] text-white",
    subClass: "text-[#fff1ed]",
    image: "/assets/figma/628d8cd885e2527a.png",
    listingId: "roma-tomatoes",
  },
  {
    tag: "SAT · TECHIMAN",
    title: "Apem Plantains & Yam",
    sub: "GH₵ 110 · 50 kg bunch",
    bg: "bg-[#c4edc6] text-[#1a1c19]",
    subClass: "text-[#3f493f]",
    image: "/assets/figma/4e76dfd0c275c45c.png",
    listingId: "apem-plantains",
  },
  {
    tag: "TUE · EJISU",
    title: "Red & Green Pepper",
    sub: "GH₵ 42 · 15 kg crate",
    bg: "bg-[#00652c] text-white",
    subClass: "text-[#d3ffd5]",
    image: "/assets/figma/af25a009cd835a8f.png",
    listingId: "pepper",
  },
  {
    tag: "WED · ABURI HUB",
    title: "Irish Potatoes Grade A",
    sub: "GH₵ 145 · 30 kg basket",
    bg: "bg-[#b2e7d2] text-[#1a1c19]",
    subClass: "text-[#3f493f]",
    image: "/images/irish-potatoes.png",
    listingId: "irish-potatoes",
  },
  {
    tag: "THU · FARM GATE",
    title: "Fresh Picked Okra",
    sub: "GH₵ 95 · 15 kg crate",
    bg: "bg-[#00652c] text-white",
    subClass: "text-[#c4edc6]",
    image: "/images/fresh-okra.png",
    listingId: "fresh-okra",
  },
  {
    tag: "FRI · NSAWAM DROP",
    title: "Green Bell Peppers",
    sub: "GH₵ 130 · 20 kg crate",
    bg: "bg-white text-[#1a1c19] border border-[#becabc]/60",
    subClass: "text-[#3f493f]",
    image: "/images/bell-peppers.png",
    listingId: "pepper",
  },
];

const MARQUEE_ROW_TWO = [
  {
    tag: "ABURI RIDGE",
    title: "Early Dry Window · 14:00",
    sub: "18 farms loading",
    bg: "bg-[#b2e7d2] text-[#1a1c19]",
    subClass: "text-[#3f493f]",
    image: "/images/farmer-portrait.png",
  },
  {
    tag: "KUMASI CENTRAL",
    title: "Wholesale Tomato Slots",
    sub: "Showers after 16:00",
    bg: "bg-[#c5430f] text-white",
    subClass: "text-[#fff1ed]",
    image: "/assets/figma/628d8cd885e2527a.png",
  },
  {
    tag: "MAKOLA MARKET",
    title: "Confirmed Buyer Hub",
    sub: "PIN verified payouts",
    bg: "bg-white text-[#1a1c19] border border-[#becabc]/60",
    subClass: "text-[#3f493f]",
    image: "/images/market-stall.png",
  },
  {
    tag: "TECHIMAN YARD",
    title: "Tuber & Plantain Bay",
    sub: "31°C · Clear breeze",
    bg: "bg-[#e4f5ea] text-[#1a1c19]",
    subClass: "text-[#3f493f]",
    image: "/assets/figma/4e76dfd0c275c45c.png",
  },
  {
    tag: "EJISU HUB",
    title: "Fresh Carrot Sorting",
    sub: "GH₵ escrow active",
    bg: "bg-[#00652c] text-white",
    subClass: "text-[#d3ffd5]",
    image: "/images/fresh-carrots.png",
  },
  {
    tag: "TEMA CORRIDOR",
    title: "Direct Farm Harvest",
    sub: "Daily 07:00 window",
    bg: "bg-[#c4edc6] text-[#1a1c19]",
    subClass: "text-[#3f493f]",
    image: "/assets/figma/ebe7ec1f2aaa0ef1.png",
  },
];

const REGIONAL_PILLS = [
  { name: "Aburi", style: "bg-[#c4edc6] text-[#1a1c19]" },
  { name: "Kumasi", style: "bg-[#c5430f] text-white" },
  { name: "Techiman", style: "bg-[#b2e7d2] text-[#1a1c19]" },
  { name: "Ejisu", style: "bg-white text-[#00652c]" },
  { name: "Accra Makola", style: "bg-[#005223] text-[#c4edc6]" },
  { name: "Nsawam", style: "bg-[#c4edc6] text-[#1a1c19]" },
  { name: "Tema", style: "bg-[#c5430f] text-white" },
  { name: "Sunyani", style: "bg-white text-[#1a1c19]" },
];

const FAQ_ITEMS = [
  {
    q: "How do farmers get paid?",
    a: "Buyers hold payment via MTN Mobile Money when booking crates. Funds release automatically to the farmer's wallet as soon as the 4-digit handover PIN is verified at pickup.",
  },
  {
    q: "How do standardized crate weights work?",
    a: "Every produce category uses standard weights (15 kg, 25 kg, or 50 kg) so market traders can compare per-kilogram value accurately before driving to a hub.",
  },
  {
    q: "How do 4-digit pickup PINs protect orders?",
    a: "Each confirmed order generates a unique 4-digit code. Farmers verify the driver's PIN before loading crates, preventing mix-ups or unconfirmed releases.",
  },
  {
    q: "How do weather alerts help coordinate harvests?",
    a: "Regional forecasts track rain along the Ashanti and Eastern belts, alerting farmers and buyers early so open-crate loads depart during dry windows.",
  },
  {
    q: "Can restaurants and wholesale traders book recurring supply?",
    a: "Yes. Verified buyers can save preferred cooperatives, re-order previous crates in two clicks, and schedule weekly hub slots.",
  },
];

export default function HomePage() {
  const { authRole } = useAgrilink();
  const [selectedCategory, setSelectedCategory] =
    useState<ProduceCategory>("All Produce");
  const [spotlightId, setSpotlightId] = useState<string>("roma-tomatoes");
  const [digestName, setDigestName] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [activeRequest, setActiveRequest] = useState<LandingListing | null>(
    null
  );
  const [requestQty, setRequestQty] = useState(5);
  const [requestSubmitted, setRequestSubmitted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOverlayOpen, setMenuOverlayOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number>(0);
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
    document.fonts?.ready?.then(measureFilterPill).catch(() => {});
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

  useEffect(() => {
    if (!menuOverlayOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOverlayOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOverlayOpen]);

  const visibleListings =
    selectedCategory === "All Produce"
      ? LANDING_LISTINGS
      : LANDING_LISTINGS.filter((item) => item.category === selectedCategory);

  const activeSpotlight =
    visibleListings.find((item) => item.id === spotlightId) ??
    visibleListings[0] ??
    null;

  const openQuickRequestById = (id: string) => {
    const match =
      LANDING_LISTINGS.find((l) => l.id === id) || LANDING_LISTINGS[0];
    setActiveRequest(match);
    setRequestQty(5);
    setRequestSubmitted(false);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setDigestName("");
    setNewsletterEmail("");
  };

  return (
    <div className="min-h-screen w-full bg-[#f4f4ef] text-[#1a1c19]">
      {/* 1. Clean Warm-Cream Navigation Bar */}
      <header
        className={`sticky top-0 z-30 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-[#becabc]/60 bg-[#f4f4ef]/95 shadow-[0_6px_24px_rgba(13,34,22,0.06)] backdrop-blur-md"
            : "bg-[#f4f4ef]"
        }`}
      >
        <div className="mx-auto flex h-[64px] max-w-[1280px] items-center justify-between gap-2 px-4 sm:h-[78px] sm:gap-3 sm:px-6">
          <Link href="/" className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-[10px] bg-[#00652c] shadow-sm sm:size-10 sm:rounded-[11px]">
              <img
                src="/assets/figma/99c2f18bc8660db2.svg"
                alt="Agrilink"
                width={20}
                height={20}
                className="animate-ag-leaf-unfurl h-4.5 w-4.5 sm:h-5 sm:w-5"
              />
            </div>
            <span className="font-display text-[18px] font-bold tracking-[-0.02em] text-[#1a1c19] sm:text-[22px]">
              Agrilink<span className="text-[#00652c]">.</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            <Link
              href="/produce"
              className="text-[14px] font-semibold text-[#3f493f] transition-colors hover:text-[#00652c]"
            >
              Produce Market
            </Link>
            <a
              href="#features"
              className="text-[14px] font-semibold text-[#3f493f] transition-colors hover:text-[#00652c]"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-[14px] font-semibold text-[#3f493f] transition-colors hover:text-[#00652c]"
            >
              How it works
            </a>
            <a
              href="#faq"
              className="text-[14px] font-semibold text-[#3f493f] transition-colors hover:text-[#00652c]"
            >
              FAQ
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <span className="hidden rounded-full border border-[#becabc] bg-white px-3.5 py-1.5 font-mono-num text-[12px] font-semibold text-[#3f493f] md:inline-flex">
              EN · GHS
            </span>
            <Link
              href="/login"
              className="hidden rounded-full px-3.5 py-2 text-[13px] font-semibold text-[#1a1c19] transition-colors hover:bg-white min-[400px]:inline-flex sm:px-4"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="rounded-full bg-[#00652c] px-3.5 py-1.5 text-[12px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#005223] sm:px-5 sm:py-2 sm:text-[13px]"
            >
              Sign up
            </Link>
            <button
              type="button"
              onClick={() => setMenuOverlayOpen(true)}
              aria-label="Open full-screen menu"
              className="inline-flex size-9 items-center justify-center rounded-full border border-[#becabc] bg-white text-[#1a1c19] transition-colors hover:bg-[#c4edc6]"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Emerald Navigation Overlay */}
      {menuOverlayOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="animate-ag-card-pop fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#00652c] px-5 py-5 text-white sm:px-10 sm:py-8"
        >
          <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between">
            <Link
              href="/"
              onClick={() => setMenuOverlayOpen(false)}
              className="font-display text-[22px] font-bold tracking-[-0.02em] text-white"
            >
              Agrilink<span className="text-[#c4edc6]">.</span>
            </Link>

            <div className="flex items-center gap-2.5">
              <span className="hidden rounded-full bg-[#005223] px-3.5 py-1.5 font-mono-num text-[12px] text-[#c4edc6] sm:inline-flex">
                ESC to close
              </span>
              <button
                type="button"
                onClick={() => setMenuOverlayOpen(false)}
                className="rounded-full bg-[#c4edc6] px-5 py-2 text-[13px] font-semibold text-[#1a1c19] transition-transform hover:scale-105"
              >
                Close
              </button>
            </div>
          </div>

          <nav className="mx-auto flex w-full max-w-[1280px] flex-col divide-y divide-white/10">
            {[
              {
                num: "01",
                label: "Produce Market",
                sub: "Standardized daily crates & pricing",
                href: "/produce",
              },
              {
                num: "02",
                label: "Sell a Harvest",
                sub: "List produce & get paid via MoMo",
                href: "/farmer",
              },
              {
                num: "03",
                label: "Pickup Schedule",
                sub: "Hub slots & 4-digit handover PINs",
                href: "/buyer/pickups",
              },
              {
                num: "04",
                label: "Weather & FAQ",
                sub: "Live belt advisories & trade help",
                href: "#regional-weather",
              },
            ].map((item) => (
              <Link
                key={item.num}
                href={item.href}
                onClick={() => setMenuOverlayOpen(false)}
                className="group flex flex-col justify-between gap-1 py-4 transition-colors hover:text-[#c4edc6] sm:flex-row sm:items-baseline sm:py-6"
              >
                <div className="flex items-baseline gap-4 sm:gap-7">
                  <span className="font-mono-num text-[12px] font-medium text-[#b2e7d2]/70">
                    {item.num}
                  </span>
                  <span className="font-display text-[26px] font-bold leading-tight tracking-[-0.03em] min-[380px]:text-[32px] sm:text-[52px]">
                    {item.label}
                  </span>
                </div>
                <span className="pl-7 text-[13px] text-white/70 sm:pl-0 sm:text-[15px]">
                  {item.sub}
                </span>
              </Link>
            ))}
          </nav>

          <div className="mx-auto mt-6 flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5 text-[13px] text-white/75">
            <span>Agrilink · Aburi &amp; Kumasi · EN · GHS</span>
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                onClick={() => setMenuOverlayOpen(false)}
                className="rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#00652c] hover:bg-[#c4edc6]"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                onClick={() => setMenuOverlayOpen(false)}
                className="rounded-full bg-[#c4edc6] px-4 py-2 text-[13px] font-semibold text-[#1a1c19] hover:bg-white"
              >
                Sign up
              </Link>
            </div>
          </div>
        </div>
      )}

      <main className="w-full">
        {/* 2. Hero Split Section with Layered Tilted Harvest Pass Stack */}
        <section className="relative overflow-hidden pb-12 pt-8 sm:pb-16 sm:pt-14">
          {/* Ambient drifting botanical leaves */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <svg
              viewBox="0 0 22 22"
              fill="none"
              style={{ animationDelay: "0s", animationDuration: "9s" }}
              className="animate-ag-leaf-drift absolute left-[3%] top-[10%] h-8 w-8 text-[#00652c] opacity-[0.07]"
            >
              <path
                d="M10.3 20.1C7.2 19.7 2.8 17 2.8 12.8c0-4.2 3.8-7.4 15.4-8 .3 6.2-.5 10.6-2.5 13-1.4 1.6-3.3 2.3-5.4 2.3Z"
                fill="currentColor"
              />
            </svg>
            <svg
              viewBox="0 0 22 22"
              fill="none"
              style={{ animationDelay: "2s", animationDuration: "11s" }}
              className="animate-ag-leaf-drift absolute left-[46%] top-[6%] hidden h-9 w-9 text-[#496d4d] opacity-[0.06] md:block"
            >
              <path
                d="M10.3 20.1C7.2 19.7 2.8 17 2.8 12.8c0-4.2 3.8-7.4 15.4-8 .3 6.2-.5 10.6-2.5 13-1.4 1.6-3.3 2.3-5.4 2.3Z"
                fill="currentColor"
              />
            </svg>
            <svg
              viewBox="0 0 22 22"
              fill="none"
              style={{ animationDelay: "1.2s", animationDuration: "10s" }}
              className="animate-ag-leaf-drift absolute bottom-[12%] right-[6%] h-9 w-9 text-[#00652c] opacity-[0.07]"
            >
              <path
                d="M10.3 20.1C7.2 19.7 2.8 17 2.8 12.8c0-4.2 3.8-7.4 15.4-8 .3 6.2-.5 10.6-2.5 13-1.4 1.6-3.3 2.3-5.4 2.3Z"
                fill="currentColor"
              />
            </svg>
          </div>

          <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="flex flex-col items-start gap-5 sm:gap-6 lg:col-span-6">
              <h1 className="font-display text-[34px] font-extrabold leading-[39px] tracking-[-0.03em] text-[#1a1c19] min-[390px]:text-[40px] min-[390px]:leading-[44px] sm:text-[54px] sm:leading-[58px] lg:text-[62px] lg:leading-[64px]">
                <span className="block overflow-hidden">
                  <span className="animate-ag-line-rise block">
                    Fresh harvests,
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span
                    style={{ animationDelay: "100ms" }}
                    className="animate-ag-line-rise block"
                  >
                    direct from
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span
                    style={{ animationDelay: "200ms" }}
                    className="animate-ag-line-rise block text-[#00652c]"
                  >
                    verified farms.
                  </span>
                </span>
              </h1>

              <p
                style={{ animationDelay: "240ms" }}
                className="animate-ag-fade-up max-w-[500px] text-[16px] leading-[25px] text-[#3f493f] sm:text-[18px] sm:leading-[28px]"
              >
                Skip scattered phone calls and middlemen. Browse standardized
                crates, reserve farm-gate pickups with 4-digit PINs, and plan
                around live regional rain alerts.
              </p>

              <div
                style={{ animationDelay: "300ms" }}
                className="animate-ag-fade-up flex w-full flex-col items-stretch gap-3 pt-1 sm:w-auto sm:flex-row sm:items-center"
              >
                <Link
                  href="/produce"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#00652c] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_6px_18px_rgba(0,101,44,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#005223]"
                >
                  <span>Browse produce</span>
                  <img
                    src="/assets/figma/e57d47dae8d82e14.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px] transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  href="/signup?role=farmer"
                  className="inline-flex items-center justify-center rounded-full border border-[#1a1c19] bg-white px-7 py-3.5 text-[15px] font-semibold text-[#1a1c19] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e4f5ea]"
                >
                  List a harvest
                </Link>
              </div>

              {/* Clean Stats Row */}
              <div
                style={{ animationDelay: "360ms" }}
                className="animate-ag-fade-up grid w-full max-w-[500px] grid-cols-3 gap-2 pt-2 sm:gap-5"
              >
                <div>
                  <span className="font-mono-num text-[19px] font-semibold text-[#00652c] min-[380px]:text-[22px] sm:text-[26px]">
                    <CountUpMetric target={148} />
                  </span>
                  <p className="text-[11px] leading-[15px] text-[#3f493f] min-[380px]:text-[12px] sm:text-[13px]">
                    Verified farms
                  </p>
                </div>
                <div>
                  <span className="font-mono-num text-[19px] font-semibold text-[#00652c] min-[380px]:text-[22px] sm:text-[26px]">
                    <CountUpMetric target={96} suffix="%" />
                  </span>
                  <p className="text-[11px] leading-[15px] text-[#3f493f] min-[380px]:text-[12px] sm:text-[13px]">
                    On-time pickups
                  </p>
                </div>
                <div>
                  <span className="font-mono-num text-[19px] font-semibold text-[#c5430f] min-[380px]:text-[22px] sm:text-[26px]">
                    <CountUpMetric target={24} suffix="h" />
                  </span>
                  <p className="inline-flex items-center gap-1 text-[11px] leading-[15px] text-[#3f493f] min-[380px]:gap-1.5 min-[380px]:text-[12px] sm:text-[13px]">
                    <span className="relative flex size-2 shrink-0" aria-hidden="true">
                      <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c5430f] opacity-75" />
                      <span className="relative inline-flex size-2 rounded-full bg-[#c5430f]" />
                    </span>
                    <span>Weather alerts</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Layered Tilted Harvest Pass Stack (Every Card with Real Sharp Crop Photography) */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto flex min-h-[330px] max-w-[520px] items-center justify-center py-2 sm:min-h-[430px] sm:py-4">
                {/* Left tilted terracotta pass */}
                <button
                  type="button"
                  onClick={() => openQuickRequestById("pepper")}
                  className="absolute left-1 top-2 z-10 w-[148px] -rotate-6 overflow-hidden rounded-[20px] bg-[#c5430f] p-3 text-left text-white shadow-[0_18px_36px_rgba(197,67,15,0.22)] transition-transform duration-300 hover:-translate-y-1.5 hover:-rotate-3 sm:left-2 sm:top-4 sm:w-[225px] sm:rounded-[24px] sm:p-4"
                >
                  <img
                    src="/images/bell-peppers.png"
                    alt="Colorful bell peppers"
                    className="mb-2 h-14 w-full rounded-[12px] object-cover sm:mb-3 sm:h-24 sm:rounded-[14px]"
                  />
                  <span className="font-mono-num text-[10px] font-semibold uppercase tracking-[0.06em] text-[#fff1ed] sm:text-[11px]">
                    TODAY · EJISU
                  </span>
                  <p className="mt-0.5 font-display text-[14px] font-bold leading-tight sm:text-[20px]">
                    Fresh Pepper Crates
                  </p>
                  <p className="mt-0.5 font-mono-num text-[11px] text-[#fff1ed] sm:text-[12px]">
                    GH₵ 42 · 15 kg
                  </p>
                </button>

                {/* Right tilted mint pass */}
                <button
                  type="button"
                  onClick={() => openQuickRequestById("apem-plantains")}
                  className="absolute right-1 top-1 z-10 w-[152px] rotate-6 overflow-hidden rounded-[20px] bg-[#c4edc6] p-3 text-left text-[#1a1c19] shadow-[0_18px_36px_rgba(13,34,22,0.1)] transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-3 sm:right-2 sm:top-3 sm:w-[235px] sm:rounded-[24px] sm:p-4"
                >
                  <img
                    src="/assets/figma/4e76dfd0c275c45c.png"
                    alt="Fresh Apem plantains and yam"
                    className="mb-2 h-14 w-full rounded-[12px] object-cover sm:mb-3 sm:h-24 sm:rounded-[14px]"
                  />
                  <span className="font-mono-num text-[10px] font-semibold uppercase tracking-[0.06em] text-[#00652c] sm:text-[11px]">
                    SAT · TECHIMAN
                  </span>
                  <p className="mt-0.5 font-display text-[14px] font-bold leading-tight sm:text-[20px]">
                    Apem Plantains &amp; Yam
                  </p>
                  <p className="mt-0.5 font-mono-num text-[11px] text-[#3f493f] sm:text-[12px]">
                    GH₵ 110 · 50 kg
                  </p>
                </button>

                {/* Center elevated foreground harvest pass with sharp photograph */}
                <div className="animate-ag-hero-card relative z-20 mt-20 w-[206px] rounded-[22px] border border-[#becabc]/60 bg-white p-3.5 shadow-[0_26px_54px_rgba(13,34,22,0.16)] min-[390px]:w-[228px] sm:mt-24 sm:w-[290px] sm:rounded-[26px] sm:p-5">
                  <div className="relative h-[108px] w-full overflow-hidden rounded-[16px] bg-[#f4f4ef] sm:h-[150px] sm:rounded-[18px]">
                    <img
                      src="/assets/figma/ebe7ec1f2aaa0ef1.png"
                      alt="Farm workers harvesting fresh local produce"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-2 top-2 rounded-full bg-[#00652c]/90 px-2.5 py-0.5 font-mono-num text-[10px] font-medium text-white backdrop-blur-xs sm:left-2.5 sm:top-2.5 sm:text-[11px]">
                      TODAY · KUMASI
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2 sm:mt-3.5">
                    <div>
                      <p className="font-display text-[16px] font-bold leading-tight text-[#1a1c19] sm:text-[21px]">
                        Fresh Roma Tomatoes
                      </p>
                      <p className="mt-1 font-mono-num text-[12px] font-semibold text-[#00652c] sm:text-[13px]">
                        GH₵ 65.00 · 25 kg
                      </p>
                    </div>
                    <img
                      src="/assets/figma/628d8cd885e2527a.png"
                      alt="Roma Tomatoes"
                      className="size-10 shrink-0 rounded-[10px] object-cover sm:size-12"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => openQuickRequestById("roma-tomatoes")}
                    className="mt-2.5 inline-flex items-center rounded-full bg-[#00652c] px-3.5 py-1.5 text-[12px] font-semibold text-white transition-all hover:bg-[#005223] active:scale-95 sm:mt-3.5 sm:px-4 sm:py-2 sm:text-[13px]"
                  >
                    Request crate
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Full-Bleed Dual-Row Harvest & Hub Marquee */}
        <section className="ag-marquee-track w-full overflow-hidden py-4">
          {/* Row 1 scrolling left */}
          <div className="flex w-max animate-ag-marquee-left gap-4 px-2">
            {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE].map((card, i) => (
              <button
                key={`r1-${i}`}
                type="button"
                onClick={() => openQuickRequestById(card.listingId)}
                className={`flex min-w-[215px] flex-col justify-between rounded-[20px] p-4 text-left shadow-xs transition-transform duration-200 hover:-translate-y-1 sm:min-w-[270px] sm:p-5 ${card.bg}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`font-mono-num text-[11px] font-semibold uppercase tracking-[0.04em] ${card.subClass}`}
                  >
                    {card.tag}
                  </span>
                  <img
                    src={card.image}
                    alt={card.title}
                    className="size-11 shrink-0 rounded-[12px] object-cover shadow-xs sm:size-12"
                  />
                </div>
                <div className="mt-4">
                  <p className="font-display text-[18px] font-bold leading-snug sm:text-[19px]">
                    {card.title}
                  </p>
                  <p className={`mt-1 text-[12px] ${card.subClass}`}>
                    {card.sub}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Row 2 scrolling right */}
          <div className="mt-4 flex w-max animate-ag-marquee-right gap-4 px-2">
            {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map((card, i) => (
              <Link
                key={`r2-${i}`}
                href="/produce"
                className={`flex min-w-[215px] flex-col justify-between rounded-[20px] p-4 shadow-xs transition-transform duration-200 hover:-translate-y-1 sm:min-w-[270px] sm:p-5 ${card.bg}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`font-mono-num text-[11px] font-semibold uppercase tracking-[0.04em] ${card.subClass}`}
                  >
                    {card.tag}
                  </span>
                  <img
                    src={card.image}
                    alt={card.title}
                    className="size-11 shrink-0 rounded-[12px] object-cover shadow-xs sm:size-12"
                  />
                </div>
                <div className="mt-4">
                  <p className="font-display text-[18px] font-bold leading-snug sm:text-[19px]">
                    {card.title}
                  </p>
                  <p className={`mt-1 text-[12px] ${card.subClass}`}>
                    {card.sub}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. Everything You Need to Trade (4 Bold Color-Blocked Feature Bento Cards) */}
        <section
          id="features"
          className="mx-auto w-full max-w-[1280px] px-4 pb-10 pt-14 sm:px-6 sm:pb-14 sm:pt-20"
        >
          <RevealOnScroll>
            <h2 className="font-display text-[26px] font-extrabold leading-[32px] tracking-[-0.03em] text-[#1a1c19] sm:text-[42px] sm:leading-[48px]">
              Everything you need to harvest &amp; buy.
            </h2>
          </RevealOnScroll>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURE_CARDS.map((card, idx) => {
              const FeatureIcon = card.icon;
              return (
                <RevealOnScroll
                  key={card.title}
                  delayMs={idx * 90}
                  onReveal={() =>
                    setRevealedTrust((prev) =>
                      prev[card.key] ? prev : { ...prev, [card.key]: true }
                    )
                  }
                >
                  <div
                    className={`group flex h-full min-h-[205px] flex-col justify-between rounded-[24px] p-6 shadow-xs transition-transform duration-300 hover:-translate-y-1.5 ${card.bg} ${card.text}`}
                  >
                    <div className="flex items-start justify-between">
                      <h3 className="font-display text-[22px] font-bold leading-[27px]">
                        {card.title}
                      </h3>
                      <div className="ml-3 flex size-10 shrink-0 items-center justify-center rounded-full bg-white/95 shadow-xs">
                        <FeatureIcon
                          className={`h-5 w-5 ${card.iconColor} ${
                            revealedTrust[card.key] ? card.iconAnim : ""
                          }`}
                          strokeWidth={2.1}
                        />
                      </div>
                    </div>
                    <p className={`mt-5 text-[14px] leading-[21px] ${card.muted}`}>
                      {card.description}
                    </p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </section>

        {/* 5. Today's Standardized Produce Listings (Featured Spotlight + Organized Market Ledger) */}
        <section
          id="market"
          className="mx-auto flex w-full max-w-[1280px] flex-col gap-7 px-4 py-12 sm:px-6 sm:py-16"
        >
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#e4f5ea] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#00652c]">
                  <span className="animate-ag-live-dot size-2 rounded-full bg-[#00652c]" />
                  Live Farm-Gate Board
                </span>
                <h2 className="mt-3 font-display text-[28px] font-extrabold leading-[34px] tracking-[-0.03em] text-[#1a1c19] sm:text-[42px] sm:leading-[48px]">
                  What&apos;s fresh today
                </h2>
                <p className="mt-2 max-w-[580px] text-[15px] leading-[22px] text-[#3f493f]">
                  Standardized weights, verified farm gates, and direct crate
                  rates across Ghana&apos;s regional markets.
                </p>
              </div>

              <div
                ref={filterGroupRef}
                className="relative inline-flex w-full flex-wrap items-center gap-1 rounded-[20px] border border-[#becabc]/70 bg-white p-1.5 shadow-2xs sm:w-auto sm:rounded-full"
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
                  const count =
                    category === "All Produce"
                      ? LANDING_LISTINGS.length
                      : LANDING_LISTINGS.filter(
                          (item) => item.category === category
                        ).length;
                  const fallbackBg =
                    pillRect.width === 0 && active
                      ? "bg-[#00652c]"
                      : active
                      ? "bg-transparent"
                      : "bg-transparent hover:bg-[#e4f5ea]";
                  return (
                    <button
                      key={category}
                      ref={(el) => {
                        filterBtnRefs.current[category] = el;
                      }}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors duration-200 ${fallbackBg} ${
                        active ? "text-white" : "text-[#1a1c19]"
                      }`}
                    >
                      <span>{category}</span>
                      <span
                        className={`font-mono-num rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                          active
                            ? "bg-white/20 text-white"
                            : "bg-[#f4f4ef] text-[#3f493f]"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </RevealOnScroll>

          {visibleListings.length === 0 || !activeSpotlight ? (
            <div className="animate-ag-card-pop flex flex-col items-center justify-between gap-4 rounded-[22px] border border-[#becabc]/60 bg-white p-7 text-center shadow-xs sm:flex-row sm:text-left">
              <div>
                <p className="font-display text-[20px] font-bold text-[#1a1c19]">
                  More {selectedCategory.toLowerCase()} in the live marketplace
                </p>
                <p className="text-[14px] text-[#3f493f]">
                  Open Buyer Marketplace for Fresh Okra, leafy greens, and
                  today&apos;s farm-gate crates.
                </p>
              </div>
              <Link
                href="/produce"
                className="rounded-full bg-[#00652c] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#005223]"
              >
                Open Marketplace
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
              {/* Left: Active Harvest Spotlight Card */}
              <RevealOnScroll
                key={activeSpotlight.id}
                variant="sprout"
                className="lg:col-span-5"
              >
                <article className="group flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-[#becabc]/60 bg-white shadow-[0_10px_28px_rgba(13,34,22,0.06)]">
                  <div>
                    <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#e4f5ea]">
                      <img
                        src={activeSpotlight.image}
                        alt={activeSpotlight.name}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#1a1c19] shadow-xs backdrop-blur-xs">
                        <MapPin className="h-3.5 w-3.5 text-[#00652c]" />
                        <span>{activeSpotlight.location}</span>
                      </div>
                      <div className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 shadow-xs backdrop-blur-xs">
                        {activeSpotlight.rating ? (
                          <>
                            <Star className="h-3.5 w-3.5 fill-[#c5430f] text-[#c5430f]" />
                            <span className="font-mono-num text-[12px] font-semibold text-[#1a1c19]">
                              {activeSpotlight.rating}
                            </span>
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="h-3.5 w-3.5 text-[#00652c]" />
                            <span className="text-[11px] font-semibold text-[#00652c]">
                              Verified Lot
                            </span>
                          </>
                        )}
                      </div>
                      <span className="absolute bottom-3.5 left-3.5 rounded-full bg-[#00652c]/95 px-3 py-1 text-[11px] font-semibold text-white shadow-xs">
                        {activeSpotlight.category}
                      </span>
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#496d4d]">
                            Selected Harvest Lot
                          </p>
                          <h3 className="mt-1 font-display text-[24px] font-bold leading-tight text-[#1a1c19] sm:text-[26px]">
                            {activeSpotlight.name}
                          </h3>
                          <p className="mt-1 text-[13px] font-medium text-[#3f493f]">
                            {activeSpotlight.farm}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 grid grid-cols-3 gap-2 rounded-[18px] bg-[#f4f4ef] p-3">
                        <div className="min-w-0">
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.05em] text-[#6f7a6e]">
                            Crate Rate
                          </span>
                          <span className="font-mono-num mt-0.5 block text-[15px] font-bold text-[#00652c] sm:text-[16px]">
                            GH₵ {activeSpotlight.priceGhs.toFixed(0)}
                          </span>
                        </div>
                        <div className="min-w-0 border-l border-[#becabc]/60 pl-2.5">
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.05em] text-[#6f7a6e]">
                            Std. Weight
                          </span>
                          <span className="font-mono-num mt-0.5 block text-[15px] font-bold text-[#1a1c19] sm:text-[16px]">
                            {activeSpotlight.weightKg} kg
                          </span>
                        </div>
                        <div className="min-w-0 border-l border-[#becabc]/60 pl-2.5">
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.05em] text-[#6f7a6e]">
                            Pickup
                          </span>
                          <span className="font-mono-num mt-0.5 block whitespace-nowrap text-[11px] font-bold tracking-tight text-[#1a1c19] min-[400px]:text-[13px] sm:text-[14px]">
                            {activeSpotlight.pickupWindow.replace("Pickup ", "")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5 border-t border-[#f4f4ef] px-5 py-4 sm:flex-row sm:px-6">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveRequest(activeSpotlight);
                        setRequestQty(5);
                        setRequestSubmitted(false);
                      }}
                      className="flex-1 rounded-full bg-[#00652c] px-5 py-3 text-[14px] font-semibold text-white transition-all hover:bg-[#005223] active:scale-[0.98]"
                    >
                      Request order
                    </button>
                    <Link
                      href="/produce"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#becabc] bg-white px-5 py-3 text-[13px] font-semibold text-[#1a1c19] transition-colors hover:bg-[#e4f5ea]"
                    >
                      <span>View all</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </RevealOnScroll>

              {/* Right: Cleanly Indexed Produce Market Ledger */}
              <div
                key={selectedCategory}
                className="flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#becabc]/60 bg-white shadow-[0_6px_22px_rgba(13,34,22,0.04)] lg:col-span-7"
              >
                <div className="flex items-center justify-between border-b border-[#f4f4ef] bg-[#f4f4ef]/75 px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#3f493f]">
                  <span>Verified Farm-Gate Catalogue</span>
                  <span className="hidden sm:inline">Rate &amp; Booking</span>
                </div>

                <div className="divide-y divide-[#f4f4ef] flex-1">
                  {visibleListings.map((item, idx) => {
                    const isSelected = activeSpotlight.id === item.id;
                    return (
                      <RevealOnScroll
                        key={item.id}
                        variant="sprout"
                        delayMs={idx * 65}
                      >
                        <div
                          className={`flex flex-col gap-3 border-l-4 px-4 py-3.5 transition-colors duration-200 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-4 ${
                            isSelected
                              ? "border-l-[#00652c] bg-[#e4f5ea]/55"
                              : "border-l-transparent hover:bg-[#f4f4ef]/70"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setSpotlightId(item.id)}
                            className="flex min-w-0 flex-1 items-center gap-3.5 text-left focus:outline-none"
                          >
                            <span className="font-mono-num hidden w-5 shrink-0 text-[12px] font-semibold text-[#6f7a6e] sm:inline-block">
                              0{idx + 1}
                            </span>
                            <img
                              src={item.image}
                              alt={item.name}
                              className="size-14 shrink-0 rounded-[14px] bg-[#e4f5ea] object-cover shadow-2xs sm:size-15"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-display truncate text-[16px] font-bold text-[#1a1c19] sm:text-[17px]">
                                  {item.name}
                                </h3>
                                <span className="rounded-full bg-[#c4edc6] px-2 py-0.5 text-[10px] font-semibold text-[#00652c]">
                                  {item.location}
                                </span>
                              </div>
                              <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-[#3f493f]">
                                <span className="truncate font-medium">
                                  {item.farm}
                                </span>
                                <span aria-hidden="true">•</span>
                                <span className="font-mono-num">
                                  {item.weightKg} kg
                                </span>
                                <span
                                  aria-hidden="true"
                                  className="hidden sm:inline"
                                >
                                  •
                                </span>
                                <span className="hidden items-center gap-1 sm:inline-flex">
                                  <Clock className="h-3 w-3 text-[#6f7a6e]" />
                                  {item.pickupWindow}
                                </span>
                              </p>
                            </div>
                          </button>

                          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-[#f4f4ef] pt-2.5 sm:justify-end sm:gap-4 sm:border-t-0 sm:pt-0">
                            <div className="sm:text-right">
                              <p className="font-mono-num text-[15px] font-bold text-[#00652c] sm:text-[16px]">
                                GH₵ {item.priceGhs.toFixed(2)}
                              </p>
                              <p className="text-[11px] text-[#6f7a6e]">
                                per {item.weightKg} kg crate
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setSpotlightId(item.id);
                                setActiveRequest(item);
                                setRequestQty(5);
                                setRequestSubmitted(false);
                              }}
                              className={`rounded-full px-4 py-2 text-[12px] font-semibold transition-all active:scale-95 ${
                                isSelected
                                  ? "bg-[#00652c] text-white hover:bg-[#005223]"
                                  : "border border-[#becabc] bg-white text-[#1a1c19] hover:border-[#00652c] hover:bg-[#00652c] hover:text-white"
                              }`}
                            >
                              Request
                            </button>
                          </div>
                        </div>
                      </RevealOnScroll>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#f4f4ef] bg-[#f4f4ef]/65 px-5 py-3.5">
                  <span className="text-[12px] font-medium text-[#3f493f]">
                    Showing{" "}
                    <strong className="font-mono-num text-[#1a1c19]">
                      {visibleListings.length}
                    </strong>{" "}
                    of {LANDING_LISTINGS.length} daily listings · Click any row
                    to inspect
                  </span>
                  <Link
                    href="/produce"
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#00652c] transition-colors hover:text-[#005223]"
                  >
                    <span>Open full produce market</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* 6. Direct in 3 Steps (Signature Animated Truck Path + Z-Style Numbered Cards) */}
        <section
          id="how-it-works"
          className="mx-auto w-full max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16"
        >
          <RevealOnScroll>
            <h2 className="font-display text-[26px] font-extrabold leading-[32px] tracking-[-0.03em] text-[#1a1c19] sm:text-[42px] sm:leading-[48px]">
              Live in 3 steps.
            </h2>
          </RevealOnScroll>

          <ThreeStepJourney steps={FLOW_STEPS} />
        </section>

        {/* 7. Wide Emerald Showcase Banner + Regional Weather Hubs */}
        <section
          id="regional-weather"
          className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-6 sm:py-14"
        >
          <div className="rounded-[24px] bg-[#00652c] p-5 text-white shadow-[0_18px_40px_rgba(0,101,44,0.18)] sm:rounded-[28px] sm:p-12">
            <div className="mx-auto max-w-[680px] text-center">
              <h2 className="font-display text-[26px] font-extrabold leading-[32px] tracking-[-0.03em] text-white sm:text-[44px] sm:leading-[50px]">
                From Aburi to every market.
              </h2>
              <p className="mt-3 text-[15px] leading-[24px] text-[#d3ffd5] sm:text-[17px]">
                Local farmers, standardized weights, and live Mobile Money
                settlements connected across Ghana&apos;s agricultural corridors.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                {REGIONAL_PILLS.map((hub) => (
                  <span
                    key={hub.name}
                    className={`rounded-full px-4 py-1.5 text-[13px] font-semibold shadow-xs ${hub.style}`}
                  >
                    {hub.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Real Ghanaian Agriculture Corridor Gallery */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                {
                  src: "/images/farmer-portrait.png",
                  label: "Aburi Ridge Farms",
                  cap: "Verified farm-gate packing",
                },
                {
                  src: "/images/fresh-carrots.png",
                  label: "Ejisu & Nsawam Hubs",
                  cap: "Standardized daily crates",
                },
                {
                  src: "/images/market-stall.png",
                  label: "Makola & Kumasi Markets",
                  cap: "Same-day trade handovers",
                },
              ].map((photo) => (
                <div
                  key={photo.label}
                  className="group relative h-[155px] overflow-hidden rounded-[20px] sm:h-[175px]"
                >
                  <img
                    src={photo.src}
                    alt={photo.label}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute bottom-3 left-3.5 right-3.5 text-left">
                    <p className="font-display text-[15px] font-bold text-white">
                      {photo.label}
                    </p>
                    <p className="text-[11px] text-[#c4edc6]">{photo.cap}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Live Weather Hub Outlook */}
            <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {WEATHER_HUBS.map((hub) => (
                <div
                  key={hub.name}
                  className={`flex items-center justify-between gap-3 rounded-[18px] p-4 ${
                    hub.alert
                      ? "bg-[#c5430f] text-white"
                      : "bg-[#005223] text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative flex size-8 shrink-0 items-center justify-center rounded-full bg-white">
                      <img
                        src={hub.icon}
                        alt=""
                        width={18}
                        height={18}
                        className={`h-[18px] w-[18px] ${
                          hub.alert ? "" : "animate-ag-sun-spin-desktop"
                        }`}
                      />
                      {hub.alert && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -bottom-1.5 left-1.5 flex gap-[3px]"
                        >
                          <span className="animate-ag-raindrop h-[4px] w-[1.5px] rounded-full bg-[#fff1ed]" />
                          <span
                            style={{ animationDelay: "0.35s" }}
                            className="animate-ag-raindrop h-[4px] w-[1.5px] rounded-full bg-[#fff1ed]"
                          />
                        </div>
                      )}
                    </div>
                    <div>
                      <p className="text-[14px] font-semibold">{hub.name}</p>
                      <p className="font-mono-num text-[12px] text-white/85">
                        {hub.forecast}
                      </p>
                    </div>
                  </div>
                  {hub.alert && (
                    <span className="shrink-0 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold">
                      Load early
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Split FAQ Accordion + Harvest Digest Card */}
        <section
          id="faq"
          className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12"
        >
          {/* Left 7 cols: Interactive FAQ Accordion */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-[26px] font-extrabold leading-[32px] tracking-[-0.03em] text-[#1a1c19] sm:text-[40px] sm:leading-[46px]">
              Got questions?
            </h2>

            <div className="mt-6 flex flex-col gap-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-[18px] bg-white shadow-[0_2px_8px_rgba(13,34,22,0.04)]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-[15px] font-semibold text-[#1a1c19] transition-colors hover:bg-[#e4f5ea]/40"
                    >
                      <span className="flex items-center gap-2.5">
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 text-[#00652c] transition-transform duration-200 ${
                            isOpen ? "rotate-90" : ""
                          }`}
                        />
                        <span>{item.q}</span>
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pl-11 text-[14px] leading-[21px] text-[#3f493f]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 5 cols: Harvest Digest Card (Page 2 Say Hi Inspiration in Mint/Terracotta) */}
          <div className="relative overflow-hidden rounded-[24px] bg-[#c4edc6] p-5 text-[#1a1c19] shadow-[0_8px_24px_rgba(13,34,22,0.06)] sm:rounded-[26px] sm:p-8 lg:col-span-5">
            <h3 className="font-display text-[24px] font-extrabold leading-tight text-[#1a1c19] sm:text-[26px]">
              Still curious? Get our Monday digest.
            </h3>
            <p className="mt-2 text-[14px] leading-[20px] text-[#3f493f]">
              Weekly regional crate prices and early storm notices straight to
              your inbox.
            </p>

            {subscribed ? (
              <div className="animate-ag-card-pop mt-6 rounded-[18px] bg-[#00652c] p-5 text-white">
                <div className="flex items-center gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#c4edc6] text-[#00652c]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-4.5 w-4.5"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="animate-ag-tick-draw"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="font-display text-[17px] font-bold">
                      Subscribed cleanly!
                    </p>
                    <p className="text-[12px] text-[#c4edc6]">
                      Your Monday market price brief is on the way.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubscribed(false)}
                  className="mt-3 text-[12px] font-semibold text-[#c4edc6] underline-offset-2 hover:underline"
                >
                  Add another email
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-6 space-y-3.5">
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold text-[#1a1c19]">
                    Your name or farm
                  </span>
                  <input
                    type="text"
                    value={digestName}
                    onChange={(e) => setDigestName(e.target.value)}
                    placeholder="Kofi Mensah Farms"
                    className="w-full rounded-[14px] border border-[#1a1c19] bg-white px-4 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold text-[#1a1c19]">
                    Email address
                  </span>
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-[14px] border border-[#1a1c19] bg-white px-4 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                  />
                </label>
                <button
                  type="submit"
                  className="mt-1 w-full rounded-full bg-[#00652c] py-3 text-[14px] font-semibold text-white transition-all hover:bg-[#005223] active:scale-[0.98]"
                >
                  Send &amp; subscribe
                </button>
              </form>
            )}
          </div>
        </section>

        {/* 9. Bottom Emerald CTA Banner */}
        <section className="mx-auto w-full max-w-[1280px] px-4 pb-12 pt-4 sm:px-6 sm:pb-20">
          <div className="rounded-[24px] bg-[#00652c] px-5 py-10 text-center text-white sm:rounded-[28px] sm:px-12 sm:py-16">
            <h2 className="font-display text-[26px] font-extrabold leading-[32px] tracking-[-0.03em] text-white sm:text-[44px] sm:leading-[50px]">
              Ready to harvest &amp; trade direct?
            </h2>
            <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/signup"
                className="rounded-full bg-[#c4edc6] px-7 py-3.5 text-[15px] font-semibold text-[#1a1c19] transition-transform hover:-translate-y-0.5 hover:bg-white"
              >
                Create free account
              </Link>
              <Link
                href="/produce"
                className="rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/20"
              >
                Explore marketplace
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Bold Editorial Footer (Normal Green) */}
      <footer className="w-full bg-[#00652c] py-10 text-white sm:py-16">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-8 px-4 sm:gap-10 sm:px-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-display text-[30px] font-extrabold leading-none tracking-[-0.03em] text-[#c4edc6] sm:text-[54px]">
              See you at pickup.
            </p>
            <p className="mt-3 text-[13px] text-white/75 sm:mt-4">
              Agrilink Produce Exchange · Ghana Direct Farm-to-Market
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 text-[13px] sm:grid-cols-3 sm:gap-12">
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-[#ffb399]">Market</span>
              <Link href="/produce" className="text-white/80 hover:text-white">
                Produce listings
              </Link>
              <Link href="/buyer/pickups" className="text-white/80 hover:text-white">
                Pickup hubs
              </Link>
              <Link href="/signup?role=farmer" className="text-white/80 hover:text-white">
                List a harvest
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-[#c4edc6]">Portals</span>
              <Link href="/farmer" className="text-white/80 hover:text-white">
                Farmer dashboard
              </Link>
              <Link href="/buyer" className="text-white/80 hover:text-white">
                Buyer dashboard
              </Link>
              <Link href="/login" className="text-white/80 hover:text-white">
                Sign in
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-[#b2e7d2]">Support</span>
              <a href="#faq" className="text-white/80 hover:text-white">
                FAQ
              </a>
              <a href="#regional-weather" className="text-white/80 hover:text-white">
                Weather outlook
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Quick Request Order Modal (Animated checkmark on submit) */}
      {activeRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
          <div className="animate-ag-card-pop max-h-[90dvh] w-full max-w-[440px] overflow-y-auto rounded-[24px] bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-[#c4edc6] px-3 py-1 text-[11px] font-semibold text-[#00652c]">
                  {authRole ? "Order Request" : "View-Only Listing"}
                </span>
                <h3 className="mt-2 font-display text-[22px] font-bold text-[#1a1c19]">
                  {activeRequest.name}
                </h3>
                <p className="text-[13px] text-[#3f493f]">
                  {activeRequest.farm} • {activeRequest.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveRequest(null)}
                className="flex size-8 items-center justify-center rounded-full bg-[#f4f4ef] text-[#1a1c19] hover:bg-[#e4f5ea]"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {!authRole ? (
              <div className="mt-5 flex flex-col gap-4">
                <div className="flex items-center justify-between rounded-[14px] bg-[#f4f4ef] p-3.5">
                  <span className="text-[13px] text-[#3f493f]">
                    Unit price ({activeRequest.weightKg} kg)
                  </span>
                  <span className="font-mono-num text-[15px] font-semibold text-[#00652c]">
                    GH₵ {activeRequest.priceGhs.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-start gap-3 rounded-[16px] bg-[#e4f5ea] p-4">
                  <Lock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#00652c]" />
                  <div>
                    <p className="text-[14px] font-semibold text-[#1a1c19]">
                      Create an account to complete transactions
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#3f493f]">
                      You can inspect produce lots, weights, and farm-gate pricing
                      in view-only mode. Sign up or log in to reserve crates and
                      unlock handover PINs.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <Link
                    href="/signup?role=buyer"
                    className="flex-1 rounded-full bg-[#00652c] py-3 text-center text-[14px] font-semibold text-white transition-colors hover:bg-[#005223]"
                  >
                    Create account
                  </Link>
                  <Link
                    href="/login?role=buyer"
                    className="flex-1 rounded-full border border-[#becabc] bg-white py-3 text-center text-[14px] font-semibold text-[#1a1c19] transition-colors hover:bg-[#e4f5ea]"
                  >
                    Log in
                  </Link>
                </div>
              </div>
            ) : requestSubmitted ? (
              <div className="animate-ag-card-pop mt-5 flex flex-col gap-4 rounded-[18px] bg-[#e4f5ea] p-4">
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
                <div className="flex items-center justify-between rounded-[14px] bg-[#f4f4ef] p-3.5">
                  <span className="text-[13px] text-[#3f493f]">
                    Unit price ({activeRequest.weightKg} kg)
                  </span>
                  <span className="font-mono-num text-[15px] font-semibold text-[#00652c]">
                    GH₵ {activeRequest.priceGhs.toFixed(2)}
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
                    className="rounded-[12px] border border-[#1a1c19] px-3.5 py-2.5 font-mono-num text-[15px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                  />
                </label>
                <div className="flex items-center justify-between border-t border-[#f4f4ef] pt-3">
                  <span className="text-[14px] font-medium text-[#3f493f]">
                    Estimated total
                  </span>
                  <span className="font-mono-num text-[18px] font-semibold text-[#00652c]">
                    GH₵ {(activeRequest.priceGhs * requestQty).toFixed(2)}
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
