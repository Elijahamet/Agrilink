"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  ShieldCheck,
  ShoppingBasket,
  Tractor,
} from "lucide-react";
import { useAgrilink } from "@/components/AgrilinkStore";

type PortalRole = "farmer" | "buyer" | "admin";

function LoginFormContent({ initialRole }: { initialRole: PortalRole }) {
  const router = useRouter();
  const { signInAs } = useAgrilink();
  const [role, setRole] = useState<PortalRole>(initialRole);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [resetNotice, setResetNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signInAs(role);
    router.push(
      role === "admin" ? "/admin" : role === "farmer" ? "/farmer" : "/buyer"
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4ef] text-[#1a1c19] lg:grid lg:grid-cols-2">
      {/* Left Split Brand Panel */}
      <aside className="relative flex flex-col justify-between overflow-hidden bg-[#00652c] px-4 py-5 text-white transition-colors duration-300 sm:px-10 sm:py-8 lg:px-14 lg:py-12">
        {/* Subtle ambient leaf */}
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

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-white/25"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Home</span>
          </Link>
        </div>

        {/* Center Hero Headline */}
        <div className="relative z-10 my-4 max-w-[440px] lg:my-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c4edc6] px-3 py-1 text-[11px] font-semibold text-[#1a1c19] sm:px-3.5 sm:text-[12px]">
            {role === "farmer" ? (
              <Tractor className="h-3.5 w-3.5" />
            ) : role === "buyer" ? (
              <ShoppingBasket className="h-3.5 w-3.5" />
            ) : (
              <ShieldCheck className="h-3.5 w-3.5" />
            )}
            {role === "farmer"
              ? "Farmer Portal"
              : role === "buyer"
              ? "Buyer Marketplace"
              : "Administrator Oversight"}
          </span>

          <h1 className="mt-3.5 font-display text-[34px] font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:mt-5 sm:text-[56px] lg:text-[64px]">
            Welcome
            <br />
            <span className="text-[#c4edc6]">home.</span>
          </h1>

          <p className="mt-4 hidden max-w-[380px] text-[15px] leading-[23px] text-white/85 lg:block">
            {role === "farmer"
              ? "Check pending orders, update live crates, and confirm pickup PINs right from your farm gate."
              : role === "buyer"
              ? "Browse standardized regional harvests, reserve pickup slots, and track active PINs."
              : "Review cooperative verification, moderate reports, issue weather advisories, and inspect audit logs."}
          </p>
        </div>

        {/* Bottom Caption */}
        <p className="relative z-10 hidden text-[12px] text-white/70 lg:block">
          Agrilink Produce Exchange · Ghana Direct
        </p>
      </aside>

      {/* Right Split Form Panel */}
      <section className="flex flex-1 flex-col justify-center bg-[#f4f4ef] px-4 py-6 sm:px-12 sm:py-12 lg:px-20">
        <div className="mx-auto w-full max-w-[400px]">
          {/* Portal Switcher */}
          <nav
            aria-label="Switch login portal"
            className="mb-7 inline-flex rounded-full bg-white p-1 shadow-xs"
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
            <button
              type="button"
              onClick={() => {
                setRole("admin");
                setResetNotice(false);
              }}
              className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                role === "admin"
                  ? "bg-[#00652c] text-white"
                  : "text-[#3f493f] hover:text-[#1a1c19]"
              }`}
            >
              Admin
            </button>
          </nav>

          <h2 className="font-display text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-[#1a1c19] sm:text-[32px]">
            Log in
          </h2>
          <p className="mt-1.5 text-[14px] leading-[21px] text-[#3f493f]">
            {role === "farmer"
              ? "Access your harvests, pickups, and cooperative profile."
              : role === "buyer"
              ? "Browse harvests and manage confirmed crate pickups."
              : "Access exchange verification, moderation queues, and system logs."}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
                    : role === "buyer"
                    ? "+233 24 000 0000 or buyer@example.com"
                    : "admin@agrilink.gh"
                }
                className="rounded-[14px] border border-[#1a1c19] bg-white px-4 py-3 text-[14px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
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
                  className="w-full rounded-[14px] border border-[#1a1c19] bg-white py-3 pl-4 pr-11 text-[14px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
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
              <div className="rounded-[12px] bg-[#c4edc6] px-3.5 py-2.5 text-[12px] font-medium text-[#1a1c19]">
                A 6-digit SMS reset code will be sent to your registered +233
                phone number once backend auth is connected.
              </div>
            )}

            <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-[13px] text-[#3f493f]">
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
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#00652c] py-3.5 text-[15px] font-semibold text-white transition-all hover:bg-[#005223] active:scale-[0.98]"
            >
              <span>Log in</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-[13px] text-[#3f493f]">
            {role === "admin" ? (
              <>
                Need a farm or buyer account?{" "}
                <Link
                  href="/signup"
                  className="font-semibold text-[#00652c] hover:underline"
                >
                  Sign up
                </Link>
              </>
            ) : (
              <>
                New here?{" "}
                <Link
                  href={`/signup?role=${role}`}
                  className="font-semibold text-[#00652c] hover:underline"
                >
                  Sign up
                </Link>
              </>
            )}
          </p>
        </div>
      </section>
    </div>
  );
}

function LoginFormInner() {
  const searchParams = useSearchParams();
  const roleParam = searchParams.get("role");
  const initialRole: PortalRole =
    roleParam === "admin"
      ? "admin"
      : roleParam === "buyer"
      ? "buyer"
      : "farmer";
  return <LoginFormContent key={initialRole} initialRole={initialRole} />;
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#f4f4ef] text-sm font-medium text-[#3f493f]">
          Loading Agrilink portal sign in...
        </div>
      }
    >
      <LoginFormInner />
    </Suspense>
  );
}
