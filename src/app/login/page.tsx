"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  ShoppingBasket,
  Tractor,
} from "lucide-react";

type PortalRole = "farmer" | "buyer";

function LoginFormContent({ initialRole }: { initialRole: PortalRole }) {
  const router = useRouter();

  const [role, setRole] = useState<PortalRole>(initialRole);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [resetNotice, setResetNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(role === "farmer" ? "/farmer" : "/buyer");
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1a1c19]">
      {/* Minimal Auth Header */}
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
            <span className="rounded-full bg-[#c4edc6] px-2.5 py-1 text-[11px] font-semibold text-[#496d4d] sm:px-3.5 sm:text-[12px]">
              {role === "farmer" ? "Farmer Portal" : "Buyer Portal"}
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#3f493f] hover:text-[#00652c] sm:text-[13px]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span className="hidden min-[380px]:inline">Back to Home</span>
              <span className="min-[380px]:hidden">Home</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="grid flex-1 grid-cols-1 lg:grid-cols-2">
        {/* Left Side: Full-Bleed Visual (Screens 160:769 & 160:850) */}
        <aside className="relative hidden min-h-[540px] overflow-hidden lg:block">
          <img
            src={
              role === "farmer"
                ? "/images/farmer-portrait.png"
                : "/images/market-stall.png"
            }
            alt={
              role === "farmer"
                ? "Farmer inspecting freshly harvested green peppers"
                : "Vibrant local market stall with fresh produce"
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
                {role === "farmer" ? "Farmer Sign In" : "Buyer Sign In"}
              </span>
            </div>

            <div className="max-w-[440px] text-white">
              <h2 className="font-display text-[28px] font-semibold leading-tight">
                {role === "farmer"
                  ? "Welcome back, grower"
                  : "Welcome back, buyer"}
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-white/90">
                {role === "farmer"
                  ? "Manage your active harvest crates, confirm buyer pickup slots, and check regional rain alerts."
                  : "Browse fresh regional harvests, track your order requests, and coordinate pickup windows."}
              </p>
            </div>
          </div>
        </aside>

        {/* Right Side: Login Form */}
        <section className="flex flex-col justify-center bg-[#e4f5ea] px-4 py-8 sm:px-12 sm:py-12 lg:px-20">
          <div className="mx-auto w-full max-w-[420px]">
            {/* Portal Switcher */}
            <nav
              aria-label="Switch login portal"
              className="mb-8 inline-flex rounded-full border border-[#becabc] bg-white p-1"
            >
              <button
                type="button"
                onClick={() => {
                  setRole("farmer");
                  setResetNotice(false);
                }}
                className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                  role === "farmer"
                    ? "bg-[#00652c] text-white"
                    : "text-[#3f493f] hover:text-[#1a1c19]"
                }`}
              >
                Farmer
              </button>
              <button
                type="button"
                onClick={() => {
                  setRole("buyer");
                  setResetNotice(false);
                }}
                className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                  role === "buyer"
                    ? "bg-[#00652c] text-white"
                    : "text-[#3f493f] hover:text-[#1a1c19]"
                }`}
              >
                Buyer
              </button>
            </nav>

            <h1 className="font-display text-[26px] font-bold leading-[32px] tracking-[-0.4px] text-[#1a1c19] sm:text-[32px] sm:leading-[38px]">
              {role === "farmer"
                ? "Sign in to your farm account"
                : "Sign in to your buyer account"}
            </h1>
            <p className="mt-2 text-[15px] leading-[22px] text-[#3f493f]">
              {role === "farmer"
                ? "Enter your registered phone number or email to open your harvest portal."
                : "Enter your registered phone number or email to browse local harvests and manage orders."}
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold text-[#1a1c19]">
                  Phone number or email
                </span>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={
                    role === "farmer"
                      ? "+233 24 000 0000 or farm@example.com"
                      : "+233 24 000 0000 or buyer@example.com"
                  }
                  className="rounded-[12px] border border-[#becabc] bg-white px-4 py-3 text-[14px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                />
              </label>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-[#1a1c19]">
                    Password
                  </span>
                  <button
                    type="button"
                    onClick={() => setResetNotice(true)}
                    className="text-[12px] font-semibold text-[#00652c] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-[12px] border border-[#becabc] bg-white py-3 pl-4 pr-11 text-[14px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6f7a6e] hover:text-[#1a1c19]"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {resetNotice && (
                <div className="rounded-[10px] border border-[#becabc] bg-white px-3.5 py-2.5 text-[12px] text-[#00652c]">
                  A 6-digit SMS reset code will be sent to your registered +233
                  phone number once backend auth is connected.
                </div>
              )}

              <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-[#3f493f]">
                <input
                  type="checkbox"
                  checked={keepSignedIn}
                  onChange={(e) => setKeepSignedIn(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#00652c]"
                />
                <span>Keep me signed in</span>
              </label>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#00652c] py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#005223]"
              >
                <span>
                  {role === "farmer"
                    ? "Sign In to Farmer Portal"
                    : "Sign In to Buyer Market"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <p className="mt-6 text-center text-[13px] text-[#3f493f]">
              New to Agrilink?{" "}
              <Link
                href={`/signup?role=${role}`}
                className="font-semibold text-[#00652c] hover:underline"
              >
                {role === "farmer"
                  ? "Create a Farmer account"
                  : "Create a Buyer account"}
              </Link>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

function LoginFormInner() {
  const searchParams = useSearchParams();
  const initialRole: PortalRole =
    searchParams.get("role") === "buyer" ? "buyer" : "farmer";
  return <LoginFormContent key={initialRole} initialRole={initialRole} />;
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#e4f5ea] text-sm font-medium text-[#3f493f]">
          Loading Agrilink portal sign in...
        </div>
      }
    >
      <LoginFormInner />
    </Suspense>
  );
}
