"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Plus,
  ShoppingBasket,
  Tractor,
} from "lucide-react";

type Role = "farmer" | "buyer";

const FARMER_CATEGORIES = [
  "Tomatoes & Vegetables",
  "Plantains & Yams",
  "Leafy Greens",
  "Grains & Legumes",
];

const BUYER_CATEGORIES = [
  "Tomatoes & Peppers",
  "Plantains & Yams",
  "Leafy Greens",
  "Grains & Legumes",
];

function SignupFlowContent({
  initialRole,
  initialStep,
}: {
  initialRole: Role;
  initialStep: 1 | 2;
}) {
  const router = useRouter();

  const [role, setRole] = useState<Role>(initialRole);
  const [step, setStep] = useState<1 | 2>(initialStep);

  // Step 1 fields
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Step 2 Farmer fields
  const [farmName, setFarmName] = useState("");
  const [collectionHub, setCollectionHub] = useState("Ejisu Collection Hub");
  const [farmerSelectedCrops, setFarmerSelectedCrops] = useState<string[]>([
    "Tomatoes & Vegetables",
    "Plantains & Yams",
  ]);
  const [farmerAllCrops, setFarmerAllCrops] = useState<string[]>(FARMER_CATEGORIES);
  const [customCrop, setCustomCrop] = useState("");
  const [farmerRegion, setFarmerRegion] = useState("Ashanti Region");
  const [farmLocation, setFarmLocation] = useState("");
  const [farmerAlerts, setFarmerAlerts] = useState(true);

  // Step 2 Buyer fields
  const [buyerType, setBuyerType] = useState("Market Trader / Wholesaler");
  const [businessName, setBusinessName] = useState("");
  const [buyerSelectedProduce, setBuyerSelectedProduce] = useState<string[]>([
    "Tomatoes & Peppers",
  ]);
  const [buyerAllProduce, setBuyerAllProduce] =
    useState<string[]>(BUYER_CATEGORIES);
  const [customProduce, setCustomProduce] = useState("");
  const [buyerRegion, setBuyerRegion] = useState("Ashanti Region");
  const [buyerLocation, setBuyerLocation] = useState("");
  const [buyerAlerts, setBuyerAlerts] = useState(true);

  const toggleItem = (
    item: string,
    selected: string[],
    setSelected: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const addCustomFarmerCrop = () => {
    const clean = customCrop.trim();
    if (!clean) return;
    if (!farmerAllCrops.includes(clean)) {
      setFarmerAllCrops((prev) => [...prev, clean]);
    }
    if (!farmerSelectedCrops.includes(clean)) {
      setFarmerSelectedCrops((prev) => [...prev, clean]);
    }
    setCustomCrop("");
  };

  const addCustomBuyerProduce = () => {
    const clean = customProduce.trim();
    if (!clean) return;
    if (!buyerAllProduce.includes(clean)) {
      setBuyerAllProduce((prev) => [...prev, clean]);
    }
    if (!buyerSelectedProduce.includes(clean)) {
      setBuyerSelectedProduce((prev) => [...prev, clean]);
    }
    setCustomProduce("");
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(role === "farmer" ? "/farmer" : "/buyer");
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1a1c19]">
      {/* Minimal Onboarding Header */}
      <header className="border-b border-[#becabc] bg-white">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-4 sm:h-[72px] sm:px-6">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-[10px] bg-[#00652c] sm:size-9">
              <img
                src="/assets/figma/99c2f18bc8660db2.svg"
                alt="Agrilink"
                width={20}
                height={20}
                className="h-4.5 w-4.5 sm:h-5 sm:w-5"
              />
            </div>
            <span className="font-display text-[18px] font-semibold text-[#1a1c19] sm:text-[20px]">
              Agrilink
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-4">
            <span className="rounded-full bg-[#c4edc6] px-2.5 py-1 font-mono-num text-[11px] font-medium text-[#496d4d] sm:px-3.5 sm:text-[12px]">
              Step {step} of 2
            </span>
            {step === 1 ? (
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#3f493f] hover:text-[#00652c]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#3f493f] hover:text-[#00652c]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Step 1
              </button>
            )}
          </div>
        </div>
      </header>

      {step === 1 ? (
        /* STEP 1: Image Left, Form Right (Screens 158:264 & 158:388) */
        <main className="grid flex-1 grid-cols-1 lg:grid-cols-2">
          <aside className="relative hidden min-h-[540px] overflow-hidden lg:block">
            <img
              src={
                role === "farmer"
                  ? "/assets/figma/628d8cd885e2527a.png"
                  : "/assets/figma/af25a009cd835a8f.png"
              }
              alt={
                role === "farmer"
                  ? "Fresh vine-ripened red tomatoes harvested for regional market exchange"
                  : "Freshly harvested green, yellow, and red peppers ready for wholesale pickup"
              }
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/10" />
            <div className="relative z-10 flex h-full flex-col justify-between p-10">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#1a1c19] shadow-sm">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#00652c]" />
                  {role === "farmer"
                    ? "Farm-Direct Exchange"
                    : "Verified Regional Sourcing"}
                </span>
              </div>
              <div className="max-w-[440px] text-white">
                <h2 className="font-display text-[28px] font-semibold leading-tight">
                  {role === "farmer"
                    ? "Direct from farm to market"
                    : "Source fresh harvests directly"}
                </h2>
                <p className="mt-2 text-[14px] leading-relaxed text-white/90">
                  {role === "farmer"
                    ? "List standardized produce crates, lock in fair regional pricing, and coordinate weather-safe pickups with verified buyers."
                    : "Browse standardized crates from local growers, lock in transparent prices, and book reliable pickup windows."}
                </p>
              </div>
            </div>
          </aside>

          <section className="flex flex-col justify-center bg-[#e4f5ea] px-4 py-7 sm:px-12 sm:py-10 lg:px-16">
            <div className="mx-auto w-full max-w-[500px]">
              {/* Step Progress Bar */}
              <div className="mb-6">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-1 text-[12px]">
                  <span className="font-semibold text-[#00652c]">
                    {role === "farmer"
                      ? "Account & Role Selection"
                      : "Buyer Account & Role Selection"}
                  </span>
                  <span className="text-[#3f493f]">
                    {role === "farmer"
                      ? "Next: Farm or Buyer Preferences"
                      : "Next: Buyer Sourcing & Pickup Setup"}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#becabc]/60">
                  <div className="h-full w-1/2 rounded-full bg-[#00652c]" />
                </div>
              </div>

              <h1 className="font-display text-[32px] font-bold tracking-[-0.4px] text-[#1a1c19]">
                {role === "farmer"
                  ? "Join the Produce Exchange"
                  : "Join Agrilink as a Buyer"}
              </h1>
              <p className="mt-2 text-[15px] leading-[22px] text-[#3f493f]">
                {role === "farmer"
                  ? "Choose how you will use Agrilink. Your role sets your dashboard, permissions, and privacy controls."
                  : "Create your buyer account to browse verified local harvests, submit order requests, and reserve pickup windows."}
              </p>

              <form onSubmit={handleStep1Submit} className="mt-7 space-y-6">
                {/* 1. Select your role */}
                <div>
                  <p className="mb-3 text-[13px] font-semibold text-[#1a1c19]">
                    1. Select your role
                  </p>
                  <div
                    role="radiogroup"
                    aria-label="Select your account role"
                    className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                  >
                    <button
                      type="button"
                      role="radio"
                      aria-checked={role === "farmer"}
                      onClick={() => setRole("farmer")}
                      className={`relative flex flex-col items-start rounded-[14px] border p-4 text-left transition-all ${
                        role === "farmer"
                          ? "border-[#00652c] bg-white ring-1 ring-[#00652c]"
                          : "border-[#becabc] bg-white/85 hover:bg-white"
                      }`}
                    >
                      <div className="flex w-full items-start justify-between">
                        <div
                          className={`flex size-9 items-center justify-center rounded-[10px] ${
                            role === "farmer"
                              ? "bg-[#00652c] text-white"
                              : "bg-[#c4edc6] text-[#00652c]"
                          }`}
                        >
                          <Tractor className="h-4 w-4" />
                        </div>
                        <span
                          className={`flex size-5 items-center justify-center rounded-full border ${
                            role === "farmer"
                              ? "border-[#00652c] bg-[#00652c] text-white"
                              : "border-[#becabc] bg-white"
                          }`}
                        >
                          {role === "farmer" && <Check className="h-3 w-3" />}
                        </span>
                      </div>
                      <p className="mt-3 font-display text-[17px] font-semibold text-[#1a1c19]">
                        I am a Farmer
                      </p>
                      <p className="mt-1 text-[12px] leading-[17px] text-[#3f493f]">
                        Publish produce listings, manage pickup slots, and get
                        harvest weather alerts.
                      </p>
                    </button>

                    <button
                      type="button"
                      role="radio"
                      aria-checked={role === "buyer"}
                      onClick={() => setRole("buyer")}
                      className={`relative flex flex-col items-start rounded-[14px] border p-4 text-left transition-all ${
                        role === "buyer"
                          ? "border-[#00652c] bg-white ring-1 ring-[#00652c]"
                          : "border-[#becabc] bg-white/85 hover:bg-white"
                      }`}
                    >
                      <div className="flex w-full items-start justify-between">
                        <div
                          className={`flex size-9 items-center justify-center rounded-[10px] ${
                            role === "buyer"
                              ? "bg-[#00652c] text-white"
                              : "bg-[#c4edc6] text-[#00652c]"
                          }`}
                        >
                          <ShoppingBasket className="h-4 w-4" />
                        </div>
                        <span
                          className={`flex size-5 items-center justify-center rounded-full border ${
                            role === "buyer"
                              ? "border-[#00652c] bg-[#00652c] text-white"
                              : "border-[#becabc] bg-white"
                          }`}
                        >
                          {role === "buyer" && <Check className="h-3 w-3" />}
                        </span>
                      </div>
                      <p className="mt-3 font-display text-[17px] font-semibold text-[#1a1c19]">
                        I am a Buyer
                      </p>
                      <p className="mt-1 text-[12px] leading-[17px] text-[#3f493f]">
                        Search verified farms, submit order requests, and book
                        pickup windows.
                      </p>
                    </button>
                  </div>
                </div>

                {/* 2. Create your account details */}
                <div>
                  <p className="mb-3 text-[13px] font-semibold text-[#1a1c19]">
                    2. Create your account details
                  </p>
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-[12px] font-semibold text-[#1a1c19]">
                        Full name
                      </span>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={
                          role === "farmer"
                            ? "e.g. Kofi Mensah"
                            : "e.g. Adwoa Boateng"
                        }
                        className="rounded-[12px] border border-[#becabc] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="text-[12px] font-semibold text-[#1a1c19]">
                        Phone number
                      </span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+233 24 000 0000"
                        className="rounded-[12px] border border-[#becabc] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="text-[12px] font-semibold text-[#1a1c19]">
                        Email (optional)
                      </span>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6f7a6e]" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-[12px] border border-[#becabc] bg-white py-2.5 pl-9 pr-3.5 text-[14px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                        />
                      </div>
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="text-[12px] font-semibold text-[#1a1c19]">
                        Password
                      </span>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="At least 8 characters"
                          className="w-full rounded-[12px] border border-[#becabc] bg-white py-2.5 pl-3.5 pr-10 text-[14px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6f7a6e] hover:text-[#1a1c19]"
                          aria-label="Toggle password visibility"
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Privacy note */}
                <div className="flex items-start gap-2.5 rounded-[12px] border border-[#becabc] bg-[#f4f4ef] px-4 py-3 text-[12px] leading-[18px] text-[#3f493f]">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#00652c]" />
                  <p>
                    {role === "farmer"
                      ? "Your phone number and exact farm coordinates stay hidden until you accept an order request. You can update your role preferences anytime."
                      : "Your phone number and delivery details stay private until a farmer confirms your order request. You can update your sourcing preferences anytime."}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-[13px] text-[#3f493f]">
                    Already registered?{" "}
                    <Link
                      href={`/login?role=${role}`}
                      className="font-semibold text-[#00652c] hover:underline"
                    >
                      Sign In
                    </Link>
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#00652c] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#005223]"
                  >
                    <span>
                      {role === "farmer"
                        ? "Continue to Profile Setup"
                        : "Continue to Buyer Setup"}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </section>
        </main>
      ) : (
        /* STEP 2: Form Left, Image Right (Screens 158:513 & 158:641) */
        <main className="grid flex-1 grid-cols-1 lg:grid-cols-2">
          <section className="flex flex-col justify-center bg-[#e4f5ea] px-4 py-7 sm:px-12 sm:py-10 lg:px-16">
            <div className="mx-auto w-full max-w-[520px]">
              {/* Progress Bar */}
              <div className="mb-6">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-1 text-[12px]">
                  <span className="font-semibold text-[#00652c]">
                    {role === "farmer"
                      ? "Role-Specific Operational Setup"
                      : "Buyer Sourcing & Pickup Setup"}
                  </span>
                  <span className="text-[#3f493f]">
                    {role === "farmer" ? "Almost done" : "Final step"}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#00652c]" />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div>
                  <h1 className="font-display text-[26px] font-bold leading-[32px] tracking-[-0.4px] text-[#1a1c19] sm:text-[32px] sm:leading-[38px]">
                    {role === "farmer"
                      ? "Set up your farm profile"
                      : "Set up your buyer profile"}
                  </h1>
                  <p className="mt-2 text-[14px] leading-[21px] text-[#3f493f]">
                    {role === "farmer"
                      ? "Choose your collection hub, crops, and default pickup windows."
                      : "Tell us what you source and where you collect orders so Agrilink shows relevant local harvests first."}
                  </p>
                </div>

                {role === "farmer" ? (
                  <div
                    role="tablist"
                    aria-label="Preview onboarding role"
                    className="inline-flex shrink-0 rounded-full border border-[#becabc] bg-white p-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={true}
                      onClick={() => setRole("farmer")}
                      className="rounded-full bg-[#00652c] px-3 py-1 text-[12px] font-semibold text-white"
                    >
                      Farmer
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={false}
                      onClick={() => setRole("buyer")}
                      className="rounded-full px-3 py-1 text-[12px] font-semibold text-[#3f493f] hover:text-[#1a1c19]"
                    >
                      Buyer
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setRole("farmer")}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#becabc] bg-[#c4edc6] px-3 py-1.5 text-[12px] font-semibold text-[#496d4d] hover:opacity-90"
                    title="Click to preview Farmer setup"
                  >
                    <ShoppingBasket className="h-3.5 w-3.5" />
                    Buyer Account
                  </button>
                )}
              </div>

              <form onSubmit={handleStep2Submit} className="mt-6 space-y-5">
                {role === "farmer" ? (
                  <>
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <label className="flex flex-col gap-1.5">
                        <span className="text-[12px] font-semibold text-[#1a1c19]">
                          Farm or cooperative name
                        </span>
                        <input
                          type="text"
                          value={farmName}
                          onChange={(e) => setFarmName(e.target.value)}
                          placeholder="e.g. Green Valley Growers"
                          className="rounded-[12px] border border-[#becabc] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                        />
                      </label>
                      <label className="flex flex-col gap-1.5">
                        <span className="text-[12px] font-semibold text-[#1a1c19]">
                          Primary collection hub
                        </span>
                        <select
                          value={collectionHub}
                          onChange={(e) => setCollectionHub(e.target.value)}
                          className="rounded-[12px] border border-[#becabc] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                        >
                          <option>Ejisu Collection Hub</option>
                          <option>Aburi Hub • Bay 2</option>
                          <option>Nsawam Roadside Drop</option>
                          <option>Techiman Produce Yard</option>
                        </select>
                      </label>
                    </div>

                    <div>
                      <p className="mb-2 text-[12px] font-semibold text-[#1a1c19]">
                        Produce categories you grow
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {farmerAllCrops.map((crop) => {
                          const active = farmerSelectedCrops.includes(crop);
                          return (
                            <button
                              key={crop}
                              type="button"
                              onClick={() =>
                                toggleItem(
                                  crop,
                                  farmerSelectedCrops,
                                  setFarmerSelectedCrops
                                )
                              }
                              className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                                active
                                  ? "border border-[#00652c] bg-[#c4edc6] text-[#1a1c19]"
                                  : "border border-[#becabc] bg-white text-[#3f493f] hover:bg-[#f4f4ef]"
                              }`}
                            >
                              {crop}
                            </button>
                          );
                        })}
                      </div>
                      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                        <input
                          type="text"
                          value={customCrop}
                          onChange={(e) => setCustomCrop(e.target.value)}
                          placeholder="Add another crop (e.g. Cassava, Okra, Pineapple)"
                          className="min-w-0 flex-1 rounded-full border border-[#becabc] bg-white px-4 py-2 text-[13px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                        />
                        <button
                          type="button"
                          onClick={addCustomFarmerCrop}
                          className="inline-flex shrink-0 items-center justify-center gap-1 rounded-full border border-[#becabc] bg-white px-4 py-2 text-[13px] font-semibold text-[#1a1c19] hover:bg-[#f4f4ef]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Add Produce
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <label className="flex flex-col gap-1.5">
                        <span className="text-[12px] font-semibold text-[#1a1c19]">
                          Region
                        </span>
                        <select
                          value={farmerRegion}
                          onChange={(e) => setFarmerRegion(e.target.value)}
                          className="rounded-[12px] border border-[#becabc] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                        >
                          <option>Ashanti Region</option>
                          <option>Eastern Region</option>
                          <option>Greater Accra</option>
                          <option>Bono East</option>
                        </select>
                      </label>
                      <label className="flex flex-col gap-1.5">
                        <span className="text-[12px] font-semibold text-[#1a1c19]">
                          Farm or pickup location
                        </span>
                        <input
                          type="text"
                          value={farmLocation}
                          onChange={(e) => setFarmLocation(e.target.value)}
                          placeholder="e.g. Ejisu-Juaben Road, Plot 14"
                          className="rounded-[12px] border border-[#becabc] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                        />
                      </label>
                    </div>

                    <div className="divide-y divide-[#becabc] rounded-[12px] border border-[#becabc] bg-[#f4f4ef] px-4 py-2 text-[12px]">
                      <label className="flex cursor-pointer items-center gap-2.5 py-2 text-[#1a1c19]">
                        <input
                          type="checkbox"
                          checked={farmerAlerts}
                          onChange={(e) => setFarmerAlerts(e.target.checked)}
                          className="h-4 w-4 accent-[#00652c]"
                        />
                        <span>
                          Send me SMS &amp; in-app severe-weather alerts and new
                          order notifications.
                        </span>
                      </label>
                      <div className="flex items-center gap-2.5 py-2 text-[#3f493f]">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#9f3000]" />
                        <span>
                          Verification badges are reviewed by an administrator
                          within 24 hours.
                        </span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <label className="flex flex-col gap-1.5">
                        <span className="text-[12px] font-semibold text-[#1a1c19]">
                          Buyer type
                        </span>
                        <select
                          value={buyerType}
                          onChange={(e) => setBuyerType(e.target.value)}
                          className="rounded-[12px] border border-[#becabc] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                        >
                          <option>Market Trader / Wholesaler</option>
                          <option>Restaurant / Kitchen</option>
                          <option>Grocery Store / Supermarket</option>
                          <option>Export Aggregator</option>
                        </select>
                      </label>
                      <label className="flex flex-col gap-1.5">
                        <span className="text-[12px] font-semibold text-[#1a1c19]">
                          Business or kitchen name (optional)
                        </span>
                        <input
                          type="text"
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          placeholder="e.g. Adwoa Fresh Mart"
                          className="rounded-[12px] border border-[#becabc] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                        />
                      </label>
                    </div>

                    <div>
                      <p className="mb-2 text-[12px] font-semibold text-[#1a1c19]">
                        Produce you source most often
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {buyerAllProduce.map((item) => {
                          const active = buyerSelectedProduce.includes(item);
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() =>
                                toggleItem(
                                  item,
                                  buyerSelectedProduce,
                                  setBuyerSelectedProduce
                                )
                              }
                              className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                                active
                                  ? "border border-[#00652c] bg-[#c4edc6] text-[#1a1c19]"
                                  : "border border-[#becabc] bg-white text-[#3f493f] hover:bg-[#f4f4ef]"
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                        <input
                          type="text"
                          value={customProduce}
                          onChange={(e) => setCustomProduce(e.target.value)}
                          placeholder="Add another produce item (e.g. Ginger, Sweet Potato)"
                          className="min-w-0 flex-1 rounded-full border border-[#becabc] bg-white px-4 py-2 text-[13px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                        />
                        <button
                          type="button"
                          onClick={addCustomBuyerProduce}
                          className="inline-flex shrink-0 items-center justify-center gap-1 rounded-full border border-[#becabc] bg-white px-4 py-2 text-[13px] font-semibold text-[#1a1c19] hover:bg-[#f4f4ef]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Add Produce
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <label className="flex flex-col gap-1.5">
                        <span className="text-[12px] font-semibold text-[#1a1c19]">
                          Region
                        </span>
                        <select
                          value={buyerRegion}
                          onChange={(e) => setBuyerRegion(e.target.value)}
                          className="rounded-[12px] border border-[#becabc] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                        >
                          <option>Ashanti Region</option>
                          <option>Greater Accra</option>
                          <option>Eastern Region</option>
                          <option>Bono East</option>
                        </select>
                      </label>
                      <label className="flex flex-col gap-1.5">
                        <span className="text-[12px] font-semibold text-[#1a1c19]">
                          Delivery or pickup location
                        </span>
                        <input
                          type="text"
                          value={buyerLocation}
                          onChange={(e) => setBuyerLocation(e.target.value)}
                          placeholder="e.g. Adum Central Market, Stall 12"
                          className="rounded-[12px] border border-[#becabc] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                        />
                      </label>
                    </div>

                    <div className="divide-y divide-[#becabc] rounded-[12px] border border-[#becabc] bg-[#f4f4ef] px-4 py-2 text-[12px]">
                      <label className="flex cursor-pointer items-center gap-2.5 py-2 text-[#1a1c19]">
                        <input
                          type="checkbox"
                          checked={buyerAlerts}
                          onChange={(e) => setBuyerAlerts(e.target.checked)}
                          className="h-4 w-4 accent-[#00652c]"
                        />
                        <span>
                          Notify me via SMS &amp; in-app when a farmer confirms
                          my order or rain affects my pickup slot.
                        </span>
                      </label>
                      <div className="flex items-center gap-2.5 py-2 text-[#3f493f]">
                        <AlertCircle className="h-4 w-4 shrink-0 text-[#9f3000]" />
                        <span>
                          Direct pickup coordination: farmers confirm crate
                          availability before you travel to the hub.
                        </span>
                      </div>
                    </div>
                  </>
                )}

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="rounded-full border border-[#becabc] bg-white px-6 py-2.5 text-[14px] font-semibold text-[#1a1c19] hover:bg-[#f4f4ef]"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#00652c] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#005223]"
                  >
                    <span>
                      {role === "farmer"
                        ? "Complete Farmer Setup"
                        : "Complete Buyer Setup"}
                    </span>
                    <Check className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </section>

          <aside className="relative hidden min-h-[540px] overflow-hidden lg:block">
            <img
              src={
                role === "farmer"
                  ? "/images/fresh-carrots.png"
                  : "/images/bell-peppers.png"
              }
              alt={
                role === "farmer"
                  ? "Freshly harvested carrots"
                  : "Colorful bell peppers"
              }
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/10" />
            <div className="relative z-10 flex h-full flex-col justify-between p-10">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#1a1c19] shadow-sm">
                  {role === "farmer" ? (
                    <Tractor className="h-3.5 w-3.5 text-[#00652c]" />
                  ) : (
                    <ShoppingBasket className="h-3.5 w-3.5 text-[#00652c]" />
                  )}
                  {role === "farmer"
                    ? "Fresh Harvest Profile"
                    : "Buyer Sourcing Profile"}
                </span>
              </div>
              <div className="max-w-[440px] text-white">
                <h2 className="font-display text-[28px] font-semibold leading-tight">
                  {role === "farmer"
                    ? "Tailored to your harvest"
                    : "Fresh harvests matched to you"}
                </h2>
                <p className="mt-2 text-[14px] leading-relaxed text-white/90">
                  {role === "farmer"
                    ? "Set your collection hub, crops, and pickup windows so regional buyers can find and reserve your produce fast."
                    : "Pick your preferred collection hubs, produce categories, and pickup windows so local growers come to you first."}
                </p>
              </div>
            </div>
          </aside>
        </main>
      )}
    </div>
  );
}

function SignupFlowInner() {
  const searchParams = useSearchParams();
  const initialRole: Role =
    searchParams.get("role") === "buyer" ? "buyer" : "farmer";
  const initialStep: 1 | 2 = searchParams.get("step") === "2" ? 2 : 1;
  return (
    <SignupFlowContent
      key={`${initialRole}-${initialStep}`}
      initialRole={initialRole}
      initialStep={initialStep}
    />
  );
}

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#e4f5ea] text-sm font-medium text-[#3f493f]">
          Loading Agrilink onboarding...
        </div>
      }
    >
      <SignupFlowInner />
    </Suspense>
  );
}
