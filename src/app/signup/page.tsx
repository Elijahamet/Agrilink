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
import { useAgrilink } from "@/components/AgrilinkStore";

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
  const {
    signInAs,
    farmerProfile,
    saveFarmerProfile,
    buyerProfile,
    saveBuyerProfile,
  } = useAgrilink();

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
  const [farmerAllCrops, setFarmerAllCrops] =
    useState<string[]>(FARMER_CATEGORIES);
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
    if (role === "farmer") {
      saveFarmerProfile({
        ...farmerProfile,
        farmName: farmName.trim() || farmerProfile.farmName,
        contactName: fullName.trim() || farmerProfile.contactName,
        phone: phone.trim() || farmerProfile.phone,
        region: farmerRegion || farmerProfile.region,
        landmark:
          farmLocation.trim() || `${collectionHub} (${farmerRegion})`,
        crops:
          farmerSelectedCrops.length > 0
            ? farmerSelectedCrops
            : farmerProfile.crops,
        rainSms: farmerAlerts,
      });
    } else {
      saveBuyerProfile({
        ...buyerProfile,
        businessName: businessName.trim() || buyerProfile.businessName,
        buyerName: fullName.trim() || buyerProfile.buyerName,
        phone: phone.trim() || buyerProfile.phone,
        marketZone: buyerLocation.trim() || buyerRegion || buyerProfile.marketZone,
        preferredHub: buyerType || buyerProfile.preferredHub,
        sourcedProduce:
          buyerSelectedProduce.length > 0
            ? buyerSelectedProduce
            : buyerProfile.sourcedProduce,
        orderAlerts: buyerAlerts,
        weatherAlerts: buyerAlerts,
      });
    }
    signInAs(role);
    router.push(role === "farmer" ? "/farmer" : "/buyer");
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4ef] text-[#1a1c19] lg:grid lg:grid-cols-2">
      {/* Left Bold Brand Split Panel */}
      <aside className="relative flex flex-col justify-between overflow-hidden bg-[#00652c] px-4 py-5 text-white transition-colors duration-300 sm:px-10 sm:py-8 lg:px-14 lg:py-12">
        <svg
          aria-hidden="true"
          viewBox="0 0 22 22"
          fill="none"
          className="animate-ag-leaf-drift pointer-events-none absolute -bottom-10 -right-10 hidden h-64 w-64 text-[#c4edc6] opacity-[0.08] lg:block"
        >
          <path
            d="M10.3 20.1C7.2 19.7 2.8 17 2.8 12.8c0-4.2 3.8-7.4 15.4-8 .3 6.2-.5 10.6-2.5 13-1.4 1.6-3.3 2.3-5.4 2.3Z"
            fill="currentColor"
          />
        </svg>

        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-[10px] bg-white/15 sm:size-9">
              <img
                src="/assets/figma/99c2f18bc8660db2.svg"
                alt="Agrilink"
                width={18}
                height={18}
                className="h-4.5 w-4.5"
              />
            </div>
            <span className="font-display text-[18px] font-bold tracking-[-0.02em] text-white sm:text-[20px]">
              Agrilink<span className="text-[#c4edc6]">.</span>
            </span>
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="rounded-full bg-[#c4edc6] px-2.5 py-1 font-mono-num text-[11px] font-bold text-[#1a1c19] sm:px-3">
              Step {step} of 2
            </span>
            {step === 2 ? (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-white/25 sm:px-3.5 sm:text-[12px]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Step 1</span>
              </button>
            ) : (
              <Link
                href="/"
                className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-white/25 sm:px-3.5 sm:text-[12px]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Home</span>
              </Link>
            )}
          </div>
        </div>

        {/* Center Hero Headline */}
        <div className="relative z-10 my-4 max-w-[440px] lg:my-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-[#c4edc6] sm:px-3.5 sm:text-[12px]">
            {role === "farmer" ? (
              <Tractor className="h-3.5 w-3.5" />
            ) : (
              <ShoppingBasket className="h-3.5 w-3.5" />
            )}
            {step === 1
              ? "Step 1 · Role & Account"
              : role === "farmer"
              ? "Step 2 · Farm Profile"
              : "Step 2 · Buyer Preferences"}
          </span>

          <h1 className="mt-3 font-display text-[32px] font-extrabold leading-[1.03] tracking-[-0.03em] text-white sm:mt-4 sm:text-[52px] lg:text-[58px]">
            {step === 1 ? (
              <>
                Grow &amp; trade
                <br />
                <span className="text-[#c4edc6]">direct.</span>
              </>
            ) : role === "farmer" ? (
              <>
                Finish your
                <br />
                <span className="text-[#c4edc6]">farm gate.</span>
              </>
            ) : (
              <>
                Tailored to
                <br />
                <span className="text-[#c4edc6]">your market.</span>
              </>
            )}
          </h1>

          <p className="mt-4 hidden max-w-[390px] text-[15px] leading-[23px] text-white/85 lg:block">
            {step === 1
              ? "Create your free Agrilink account to publish standardized harvests or source directly from verified farms."
              : role === "farmer"
              ? "Select your primary collection hub, crops grown, and rain SMS alert preferences."
              : "Choose what produce you source most and preferred collection hubs for instant availability alerts."}
          </p>
        </div>

        <p className="relative z-10 hidden text-[12px] text-white/70 lg:block">
          Phone &amp; farm coordinates stay private until an order is confirmed.
        </p>
      </aside>

      {/* Right Warm-Cream Form Panel */}
      <section className="flex flex-1 flex-col justify-center bg-[#f4f4ef] px-4 py-6 sm:px-10 sm:py-10 lg:px-14">
        <div className="mx-auto w-full max-w-[520px]">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-1 text-[12px]">
              <span
                className={
                  step === 1
                    ? "font-bold text-[#00652c]"
                    : "font-semibold text-[#3f493f]"
                }
              >
                Step 1 · Role &amp; account
              </span>
              <span
                className={
                  step === 2
                    ? "font-bold text-[#00652c]"
                    : "font-medium text-[#6f7a6e]"
                }
              >
                Step 2 ·{" "}
                {role === "farmer" ? "Farm profile" : "Sourcing preferences"}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-1.5 rounded-full bg-[#00652c]" />
              <div
                className={`h-1.5 rounded-full transition-colors ${
                  step === 2 ? "bg-[#00652c]" : "bg-[#d8dfd6]"
                }`}
              />
            </div>
          </div>

          {step === 1 ? (
            <form onSubmit={handleStep1Submit} className="space-y-5">
              <div>
                <h2 className="font-display text-[24px] font-extrabold tracking-[-0.02em] text-[#1a1c19] sm:text-[32px]">
                  Create your account
                </h2>
                <p className="mt-1 text-[14px] text-[#3f493f]">
                  Pick your account role and enter your sign-in credentials.
                </p>
              </div>

              {/* 1. Role cards */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setRole("farmer")}
                  className={`flex flex-col rounded-[20px] p-4 text-left transition-all ${
                    role === "farmer"
                      ? "bg-[#c4edc6] ring-2 ring-[#00652c]"
                      : "bg-white hover:bg-[#e4f5ea]/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex size-9 items-center justify-center rounded-[10px] ${
                        role === "farmer"
                          ? "bg-[#00652c] text-white"
                          : "bg-[#f4f4ef] text-[#00652c]"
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
                  <p className="mt-3 font-display text-[17px] font-bold text-[#1a1c19]">
                    I am a Farmer
                  </p>
                  <p className="mt-1 text-[12px] leading-[17px] text-[#3f493f]">
                    Publish harvest crates, confirm orders, and manage pickup
                    PINs.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setRole("buyer")}
                  className={`flex flex-col rounded-[20px] p-4 text-left transition-all ${
                    role === "buyer"
                      ? "bg-[#c4edc6] ring-2 ring-[#00652c]"
                      : "bg-white hover:bg-[#e4f5ea]/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex size-9 items-center justify-center rounded-[10px] ${
                        role === "buyer"
                          ? "bg-[#00652c] text-white"
                          : "bg-[#f4f4ef] text-[#00652c]"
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
                  <p className="mt-3 font-display text-[17px] font-bold text-[#1a1c19]">
                    I am a Buyer
                  </p>
                  <p className="mt-1 text-[12px] leading-[17px] text-[#3f493f]">
                    Search verified farms, submit crate orders, and track hub
                    slots.
                  </p>
                </button>
              </div>

              {/* 2. Account details */}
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
                    className="rounded-[14px] border border-[#1a1c19] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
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
                    className="rounded-[14px] border border-[#1a1c19] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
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
                      className="w-full rounded-[14px] border border-[#1a1c19] bg-white py-2.5 pl-9 pr-3.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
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
                      className="w-full rounded-[14px] border border-[#1a1c19] bg-white py-2.5 pl-3.5 pr-10 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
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

              <div className="flex items-start gap-2.5 rounded-[14px] bg-white px-4 py-3 text-[12px] leading-[18px] text-[#3f493f] shadow-xs">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#00652c]" />
                <p>
                  {role === "farmer"
                    ? "Your phone number and exact farm coordinates stay hidden until you accept an order request."
                    : "Your contact details stay private until a farmer confirms your crate reservation."}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-[13px] text-[#3f493f]">
                  Already registered?{" "}
                  <Link
                    href={`/login?role=${role}`}
                    className="font-semibold text-[#00652c] hover:underline"
                  >
                    Log in
                  </Link>
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#00652c] px-6 py-3 text-[14px] font-semibold text-white transition-all hover:bg-[#005223] active:scale-[0.98]"
                >
                  <span>
                    {role === "farmer"
                      ? "Continue to Farm Setup"
                      : "Continue to Buyer Setup"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleStep2Submit} className="space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-display text-[26px] font-extrabold tracking-[-0.02em] text-[#1a1c19] sm:text-[30px]">
                    {role === "farmer" ? "Complete farm profile" : "Sourcing preferences"}
                  </h2>
                  <p className="mt-0.5 text-[13px] text-[#3f493f]">
                    Switch role anytime before finishing setup.
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Account setup role"
                  className="inline-flex shrink-0 self-start rounded-full bg-white p-1 shadow-xs"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={role === "farmer"}
                    onClick={() => setRole("farmer")}
                    className={`rounded-full px-3.5 py-1 text-[12px] font-semibold transition-colors ${
                      role === "farmer"
                        ? "bg-[#00652c] text-white"
                        : "text-[#3f493f] hover:text-[#1a1c19]"
                    }`}
                  >
                    Farmer
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={role === "buyer"}
                    onClick={() => setRole("buyer")}
                    className={`rounded-full px-3.5 py-1 text-[12px] font-semibold transition-colors ${
                      role === "buyer"
                        ? "bg-[#00652c] text-white"
                        : "text-[#3f493f] hover:text-[#1a1c19]"
                    }`}
                  >
                    Buyer
                  </button>
                </div>
              </div>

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
                        className="rounded-[14px] border border-[#1a1c19] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="text-[12px] font-semibold text-[#1a1c19]">
                        Primary collection hub
                      </span>
                      <select
                        value={collectionHub}
                        onChange={(e) => setCollectionHub(e.target.value)}
                        className="rounded-[14px] border border-[#1a1c19] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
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
                                ? "bg-[#00652c] text-white"
                                : "bg-white text-[#3f493f] hover:bg-[#e4f5ea]"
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
                        placeholder="Add another crop (e.g. Cassava, Okra)"
                        className="min-w-0 flex-1 rounded-full border border-[#1a1c19] bg-white px-4 py-2 text-[13px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                      />
                      <button
                        type="button"
                        onClick={addCustomFarmerCrop}
                        className="inline-flex shrink-0 items-center justify-center gap-1 rounded-full bg-[#00652c] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#005223]"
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
                        className="rounded-[14px] border border-[#1a1c19] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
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
                        className="rounded-[14px] border border-[#1a1c19] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                      />
                    </label>
                  </div>

                  <div className="divide-y divide-[#f4f4ef] rounded-[16px] bg-white px-4 py-2 text-[12px] shadow-xs">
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
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#c5430f]" />
                      <span>
                        Verification badges are reviewed within 24 hours.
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
                        className="rounded-[14px] border border-[#1a1c19] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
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
                        className="rounded-[14px] border border-[#1a1c19] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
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
                                ? "bg-[#00652c] text-white"
                                : "bg-white text-[#3f493f] hover:bg-[#e4f5ea]"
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
                        placeholder="Add another item (e.g. Ginger, Sweet Potato)"
                        className="min-w-0 flex-1 rounded-full border border-[#1a1c19] bg-white px-4 py-2 text-[13px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                      />
                      <button
                        type="button"
                        onClick={addCustomBuyerProduce}
                        className="inline-flex shrink-0 items-center justify-center gap-1 rounded-full bg-[#00652c] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#005223]"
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
                        className="rounded-[14px] border border-[#1a1c19] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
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
                        className="rounded-[14px] border border-[#1a1c19] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                      />
                    </label>
                  </div>

                  <div className="divide-y divide-[#f4f4ef] rounded-[16px] bg-white px-4 py-2 text-[12px] shadow-xs">
                    <label className="flex cursor-pointer items-center gap-2.5 py-2 text-[#1a1c19]">
                      <input
                        type="checkbox"
                        checked={buyerAlerts}
                        onChange={(e) => setBuyerAlerts(e.target.checked)}
                        className="h-4 w-4 accent-[#00652c]"
                      />
                      <span>
                        Notify me via SMS &amp; in-app when farms confirm or
                        rain affects pickup windows.
                      </span>
                    </label>
                    <div className="flex items-center gap-2.5 py-2 text-[#3f493f]">
                      <AlertCircle className="h-4 w-4 shrink-0 text-[#c5430f]" />
                      <span>
                        Direct pickup coordination: farmers confirm availability
                        before dispatch.
                      </span>
                    </div>
                  </div>
                </>
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="rounded-full border border-[#1a1c19] bg-white px-6 py-2.5 text-[14px] font-semibold text-[#1a1c19] hover:bg-[#e4f5ea]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#00652c] px-6 py-3 text-[14px] font-semibold text-white transition-all hover:bg-[#005223] active:scale-[0.98]"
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
          )}
        </div>
      </section>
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
        <div className="flex min-h-screen items-center justify-center bg-[#f4f4ef] text-sm font-medium text-[#3f493f]">
          Loading Agrilink onboarding...
        </div>
      }
    >
      <SignupFlowInner />
    </Suspense>
  );
}
