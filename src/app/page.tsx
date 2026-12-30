"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  CloudRain,
  KeyRound,
  Lock,
  Menu,
  Minus,
  Plus,
  Scale,
  ShieldCheck,
  Sprout,
  Store,
  Truck,
  X,
} from "lucide-react";
import { CountUpMetric, RevealOnScroll } from "@/components/LandingMotion";
import { useAgrilink } from "@/components/AgrilinkStore";
import { ThreeStepJourney } from "@/components/ThreeStepJourney";
import {
  LANDING_LISTINGS,
  LandingListing,
  WEATHER_HUBS,
} from "@/data/agrilink";

const CORRIDOR_ROUTES = [
  {
    id: "aburi-accra",
    route: "Aburi -> Accra Makola",
    window: "Early dry load • 07:00 – 11:00",
    hub: "Aburi Collection Hub",
  },
  {
    id: "ejisu-kumasi",
    route: "Ejisu -> Kumasi Central",
    window: "Clear afternoon • 13:30 – 15:30",
    hub: "Ejisu Collection Hub",
  },
  {
    id: "techiman-kumasi",
    route: "Techiman -> Kumasi Yard",
    window: "Dry breeze • Morning dispatch",
    hub: "Techiman Produce Yard",
  },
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
  const [calcRole, setCalcRole] = useState<"farmer" | "buyer">("farmer");
  const [calcCropId, setCalcCropId] = useState<string>("roma-tomatoes");
  const [calcCrates, setCalcCrates] = useState<number>(20);
  const [calcCorridorId, setCalcCorridorId] = useState<string>("aburi-accra");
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

  const selectedCrop =
    LANDING_LISTINGS.find((item) => item.id === calcCropId) ??
    LANDING_LISTINGS[0];
  const selectedCorridor =
    CORRIDOR_ROUTES.find((c) => c.id === calcCorridorId) ?? CORRIDOR_ROUTES[0];
  const totalKg = calcCrates * selectedCrop.weightKg;
  const grossTotal = calcCrates * selectedCrop.priceGhs;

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

        {/* 5. Interactive Farm-Gate Trade & Yield Planner */}
        <section
          id="estimator"
          className="mx-auto flex w-full max-w-[1280px] flex-col gap-7 px-4 py-12 sm:px-6 sm:py-16"
        >
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#e4f5ea] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#00652c]">
                  <span className="animate-ag-live-dot size-2 rounded-full bg-[#00652c]" />
                  Direct Trade Planner
                </span>
                <h2 className="mt-3 font-display text-[28px] font-extrabold leading-[34px] tracking-[-0.03em] text-[#1a1c19] sm:text-[42px] sm:leading-[48px]">
                  Plan every crate before dispatch.
                </h2>
                <p className="mt-2 max-w-[600px] text-[15px] leading-[22px] text-[#3f493f]">
                  Estimate standardized weights, zero-brokerage payouts, and
                  Mobile Money handover slots across Ghana&apos;s corridors.
                </p>
              </div>
              <Link
                href="/produce"
                className="inline-flex self-start items-center gap-1.5 rounded-full border border-[#becabc] bg-white px-5 py-2.5 text-[13px] font-semibold text-[#1a1c19] transition-colors hover:bg-[#e4f5ea] lg:self-auto"
              >
                <span>Open Produce Market</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </RevealOnScroll>

          <RevealOnScroll variant="sprout">
            <div className="rounded-[28px] border border-[#becabc]/65 bg-white p-4 shadow-[0_12px_34px_rgba(13,34,22,0.06)] sm:p-6 lg:p-8">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
                {/* Left Controls: Role, Crop Crate, Quantity, Corridor */}
                <div className="flex flex-col justify-between gap-6 lg:col-span-7">
                  {/* Role Switcher */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div
                      className="grid w-full grid-cols-2 rounded-full border border-[#becabc]/60 bg-[#f4f4ef] p-1 sm:w-auto sm:min-w-[320px]"
                      role="group"
                      aria-label="Select planner perspective"
                    >
                      <button
                        type="button"
                        onClick={() => setCalcRole("farmer")}
                        className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-all ${
                          calcRole === "farmer"
                            ? "bg-[#00652c] text-white shadow-xs"
                            : "text-[#3f493f] hover:text-[#1a1c19]"
                        }`}
                      >
                        <Sprout className="h-4 w-4" />
                        <span>Farmer Payout</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setCalcRole("buyer")}
                        className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-all ${
                          calcRole === "buyer"
                            ? "bg-[#00652c] text-white shadow-xs"
                            : "text-[#3f493f] hover:text-[#1a1c19]"
                        }`}
                      >
                        <Store className="h-4 w-4" />
                        <span>Buyer Order</span>
                      </button>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#496d4d]">
                      <CheckCircle2 className="h-4 w-4 text-[#00652c]" />
                      <span>0% brokerage deduction</span>
                    </span>
                  </div>

                  {/* Standardized Crop Selector */}
                  <div>
                    <span className="block text-[12px] font-semibold uppercase tracking-[0.05em] text-[#3f493f]">
                      1. Select produce &amp; standard crate weight
                    </span>
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {LANDING_LISTINGS.map((crop) => {
                        const active = crop.id === selectedCrop.id;
                        return (
                          <button
                            key={crop.id}
                            type="button"
                            onClick={() => setCalcCropId(crop.id)}
                            className={`flex items-center gap-2.5 rounded-[16px] border p-2.5 text-left transition-all ${
                              active
                                ? "border-[#00652c] bg-[#e4f5ea] ring-1 ring-[#00652c]"
                                : "border-[#becabc]/65 bg-white hover:bg-[#f4f4ef]"
                            }`}
                          >
                            <img
                              src={crop.image}
                              alt={crop.name}
                              className="size-10 shrink-0 rounded-[10px] object-cover"
                            />
                            <div className="min-w-0">
                              <p className="font-display truncate text-[13px] font-bold text-[#1a1c19]">
                                {crop.name}
                              </p>
                              <p className="font-mono-num text-[11px] font-medium text-[#3f493f]">
                                {crop.weightKg} kg · GH₵ {crop.priceGhs}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Crate Quantity Stepper & Slider */}
                  <div className="rounded-[20px] bg-[#f4f4ef] p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor="crate-qty-slider"
                        className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#3f493f]"
                      >
                        2. Crate quantity
                      </label>
                      <span className="font-mono-num rounded-full bg-white px-3 py-1 text-[13px] font-bold text-[#00652c] shadow-2xs">
                        {calcCrates} crates · {totalKg.toLocaleString()} kg
                      </span>
                    </div>

                    <div className="mt-3.5 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setCalcCrates((prev) => Math.max(5, prev - 5))
                        }
                        aria-label="Decrease crate quantity by 5"
                        className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#becabc] bg-white text-[#1a1c19] transition-colors hover:bg-[#e4f5ea]"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <input
                        id="crate-qty-slider"
                        type="range"
                        min={5}
                        max={100}
                        step={5}
                        value={calcCrates}
                        onChange={(e) => setCalcCrates(Number(e.target.value))}
                        className="h-2 w-full cursor-pointer accent-[#00652c]"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setCalcCrates((prev) => Math.min(100, prev + 5))
                        }
                        aria-label="Increase crate quantity by 5"
                        className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#becabc] bg-white text-[#1a1c19] transition-colors hover:bg-[#e4f5ea]"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Collection Corridor */}
                  <div>
                    <span className="block text-[12px] font-semibold uppercase tracking-[0.05em] text-[#3f493f]">
                      3. Choose regional corridor
                    </span>
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {CORRIDOR_ROUTES.map((corridor) => {
                        const active = corridor.id === selectedCorridor.id;
                        return (
                          <button
                            key={corridor.id}
                            type="button"
                            onClick={() => setCalcCorridorId(corridor.id)}
                            className={`rounded-[16px] border p-3 text-left transition-all ${
                              active
                                ? "border-[#00652c] bg-[#e4f5ea] text-[#1a1c19]"
                                : "border-[#becabc]/65 bg-white text-[#3f493f] hover:bg-[#f4f4ef]"
                            }`}
                          >
                            <p className="font-display text-[13px] font-bold text-[#1a1c19]">
                              {corridor.route}
                            </p>
                            <p className="mt-0.5 text-[11px] font-medium text-[#496d4d]">
                              {corridor.window}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right Live Breakdown Summary Panel */}
                <div className="flex flex-col justify-between rounded-[22px] bg-[#00652c] p-5 text-white shadow-[0_14px_32px_rgba(0,101,44,0.18)] sm:p-7 lg:col-span-5">
                  <div>
                    <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#c4edc6]">
                      {calcRole === "farmer"
                        ? "Direct Grower Settlement"
                        : "Buyer Order Estimate"}
                    </span>

                    <div className="mt-5">
                      <p className="text-[12px] font-medium text-[#d3ffd5]">
                        {calcRole === "farmer"
                          ? "Estimated net payout via Mobile Money"
                          : "Estimated direct farm-gate total"}
                      </p>
                      <p className="font-mono-num mt-1.5 font-display text-[36px] font-extrabold leading-none tracking-tight text-white sm:text-[42px]">
                        GH₵ {grossTotal.toLocaleString()}.00
                      </p>
                      <p className="mt-2 text-[13px] text-[#c4edc6]">
                        {calcCrates} × {selectedCrop.weightKg} kg{" "}
                        {selectedCrop.name} ({totalKg.toLocaleString()} kg)
                      </p>
                    </div>

                    <dl className="mt-6 divide-y divide-white/15 border-y border-white/15 text-[13px]">
                      <div className="flex items-center justify-between gap-3 py-3">
                        <dt className="text-[#d3ffd5]">Standard unit rate</dt>
                        <dd className="font-mono-num font-semibold text-white">
                          GH₵ {selectedCrop.priceGhs.toFixed(2)} /{" "}
                          {selectedCrop.weightKg} kg
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3 py-3">
                        <dt className="text-[#d3ffd5]">Middleman fee</dt>
                        <dd className="font-mono-num font-semibold text-[#c4edc6]">
                          GH₵ 0.00 (Direct)
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3 py-3">
                        <dt className="text-[#d3ffd5]">Collection hub</dt>
                        <dd className="text-right font-semibold text-white">
                          {selectedCorridor.hub}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3 py-3">
                        <dt className="text-[#d3ffd5]">Settlement trigger</dt>
                        <dd className="text-right font-semibold text-white">
                          4-Digit Pickup PIN
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <Link
                      href={
                        calcRole === "farmer"
                          ? "/signup?role=farmer"
                          : "/produce"
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c4edc6] px-6 py-3.5 text-center text-[14px] font-bold text-[#00652c] transition-all hover:bg-white active:scale-[0.98]"
                    >
                      <span>
                        {calcRole === "farmer"
                          ? `List ${calcCrates} crates for pickup`
                          : "Browse live produce crates"}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <p className="text-center text-[11px] text-[#d3ffd5]/85">
                      Free to explore pricing. Create an account before
                      confirming handover PINs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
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
