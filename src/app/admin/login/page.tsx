"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { AgrilinkLogo } from "@/components/AgrilinkLogo";
import { useAgrilink } from "@/components/AgrilinkStore";

export default function AdminLoginPage() {
  const router = useRouter();
  const { signInAs } = useAgrilink();
  const [adminId, setAdminId] = useState("");
  const [passcode, setPasscode] = useState("");
  const [showPasscode, setShowPasscode] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signInAs("admin");
    router.push("/admin");
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4ef] text-[#1a1c19] lg:grid lg:grid-cols-2">
      {/* Left Split Brand Panel */}
      <aside className="relative flex flex-col justify-between overflow-hidden bg-[#00652c] px-4 py-5 text-white sm:px-10 sm:py-8 lg:px-14 lg:py-12">
        <div className="relative z-10 flex items-center justify-between gap-3">
          <AgrilinkLogo variant="light" badgeClassName="bg-white/15" />

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-white/25"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Home</span>
          </Link>
        </div>

        <div className="relative z-10 my-4 max-w-[440px] lg:my-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c4edc6] px-3 py-1 text-[11px] font-semibold text-[#1a1c19] sm:px-3.5 sm:text-[12px]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#00652c]" />
            <span>Administrator Portal</span>
          </span>

          <h1 className="mt-3.5 font-display text-[34px] font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:mt-5 sm:text-[54px] lg:text-[60px]">
            Exchange
            <br />
            <span className="text-[#c4edc6]">oversight.</span>
          </h1>

          <p className="mt-4 hidden max-w-[390px] text-[15px] leading-[23px] text-white/85 lg:block">
            Approve cooperative verifications, moderate flagged listings and
            reviews, broadcast route weather warnings, and inspect audit trails.
          </p>
        </div>

        <p className="relative z-10 hidden text-[12px] text-white/70 lg:block">
          Restricted governance route · Authorized staff only
        </p>
      </aside>

      {/* Right Form Panel */}
      <section className="flex flex-1 flex-col justify-center bg-[#f4f4ef] px-4 py-6 sm:px-12 sm:py-12 lg:px-20">
        <div className="mx-auto w-full max-w-[400px]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e4f5ea] px-3 py-1 font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[#00652c]">
            Admin Sign In
          </span>

          <h2 className="mt-4 font-display text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-[#1a1c19] sm:text-[32px]">
            Sign in to Admin
          </h2>
          <p className="mt-1.5 text-[14px] leading-[21px] text-[#3f493f]">
            Enter your administrator email or staff ID to open the exchange
            governance console.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-[#1a1c19]">
                Administrator ID or email
              </span>
              <input
                type="text"
                value={adminId}
                onChange={(e) => setAdminId(e.target.value)}
                placeholder="admin@agrilink.gh"
                className="rounded-[14px] border border-[#1a1c19] bg-white px-4 py-3 text-[14px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-[#1a1c19]">
                Passcode
              </span>
              <div className="relative">
                <input
                  type={showPasscode ? "text" : "password"}
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter admin passcode"
                  className="w-full rounded-[14px] border border-[#1a1c19] bg-white py-3 pl-4 pr-11 text-[14px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
                />
                <button
                  type="button"
                  onClick={() => setShowPasscode((prev) => !prev)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6f7a6e] hover:text-[#1a1c19]"
                  aria-label="Toggle passcode visibility"
                >
                  {showPasscode ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </label>

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#00652c] py-3.5 text-[15px] font-semibold text-white transition-all hover:bg-[#005223] active:scale-[0.98]"
            >
              <span>Open Admin Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-[13px] text-[#3f493f]">
            Looking for Farmer or Buyer login?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#00652c] hover:underline"
            >
              Standard sign in
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
