"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  ClipboardCheck,
  Copy,
  KeyRound,
  Phone,
  Truck,
} from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useAgrilink } from "@/components/AgrilinkStore";
import { BUYER_HUBS_DIRECTORY } from "@/data/agrilink";

type BuyerPickupFilter = "All" | "Ready" | "Scheduled" | "Collected";

export default function BuyerPickupsPage() {
  const { buyerPickups } = useAgrilink();
  const [filter, setFilter] = useState<BuyerPickupFilter>("All");
  const [selectedPin, setSelectedPin] = useState("4829");
  const [copied, setCopied] = useState(false);

  const spotlight =
    buyerPickups.find((p) => p.status === "Ready") || buyerPickups[0];

  const counts = {
    All: buyerPickups.length,
    Ready: buyerPickups.filter((p) => p.status === "Ready").length,
    Scheduled: buyerPickups.filter((p) => p.status === "Scheduled").length,
    Collected: buyerPickups.filter((p) => p.status === "Collected").length,
  };

  const filtered = buyerPickups.filter(
    (p) => filter === "All" || p.status === filter
  );

  const handleCopyPin = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(selectedPin).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PortalShell role="buyer">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#1a1c19] min-[380px]:text-[30px] sm:text-[38px]">
              Pickup schedule
            </h1>
            <span className="rounded-full bg-white px-3 py-1 font-mono-num text-[12px] font-semibold text-[#3f493f]">
              Mon, Dec 21
            </span>
          </div>
          <p className="mt-1 text-[14px] text-[#3f493f]">
            Present your 4-digit handover PIN after inspecting produce crates.
          </p>
        </div>

        <Link
          href="/buyer/orders"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00652c] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
        >
          <ClipboardCheck className="h-4 w-4 text-[#c4edc6]" />
          <span>My Orders</span>
        </Link>
      </div>

      {/* Operations Grid */}
      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-8">
          {/* Split Perforated Buyer Pickup Ticket Pass (Page 7 Inspired) */}
          {spotlight && (
            <section className="grid grid-cols-1 overflow-hidden rounded-[24px] shadow-[0_14px_34px_rgba(13,34,22,0.12)] md:grid-cols-12">
              {/* Left Mint Stub */}
              <div className="flex flex-col justify-between border-b-2 border-dashed border-[#00652c]/30 bg-[#c4edc6] p-4 text-[#1a1c19] sm:p-6 md:col-span-7 md:border-b-0 md:border-r-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#00652c] px-3 py-1 text-[11px] font-semibold text-white">
                    <span className="size-1.5 rounded-full bg-[#c4edc6]" />
                    {spotlight.bay || "Ready for Pickup • Bay 2"}
                  </span>
                  <span className="font-mono-num text-[12px] font-semibold text-[#00652c]">
                    Aburi Hub • {spotlight.time}
                  </span>
                </div>

                <div className="mt-5 flex items-start gap-4">
                  <img
                    src={spotlight.image}
                    alt={spotlight.counterparty}
                    className="size-16 shrink-0 rounded-[14px] object-cover"
                  />
                  <div>
                    <h2 className="font-display text-[22px] font-extrabold leading-tight text-[#1a1c19]">
                      {spotlight.counterparty}
                    </h2>
                    <p className="mt-1 text-[13px] font-medium text-[#3f493f]">
                      {spotlight.summary}
                    </p>
                    <div className="mt-2.5 flex flex-col gap-1 text-[12px] text-[#1a1c19]">
                      {spotlight.driverName && (
                        <span className="inline-flex items-center gap-1.5 font-semibold">
                          <Truck className="h-3.5 w-3.5 text-[#00652c]" />
                          {spotlight.driverName} • {spotlight.plate}
                        </span>
                      )}
                      {spotlight.phone && (
                        <span className="inline-flex items-center gap-1.5 font-mono-num">
                          <Phone className="h-3.5 w-3.5 text-[#00652c]" />
                          {spotlight.phone}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Emerald PIN Half */}
              <div className="flex flex-col justify-between bg-[#00652c] p-4 text-white sm:p-6 md:col-span-5">
                <div>
                  <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[#c4edc6]">
                    ACTIVE PASS PIN
                  </span>
                  <p className="mt-1 font-mono-num text-[32px] font-bold leading-none tracking-[3px] text-white sm:text-[40px]">
                    {spotlight.pin}
                  </p>
                </div>

                <div className="mt-5 flex flex-col gap-2 min-[360px]:flex-row">
                  <a
                    href={`tel:${spotlight.phone || "0244128890"}`}
                    className="flex-1 rounded-full bg-white/15 px-4 py-2 text-center text-[12px] font-semibold text-white hover:bg-white/25"
                  >
                    Call Hub
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedPin(spotlight.pin)}
                    className="flex-1 rounded-full bg-[#c4edc6] px-4 py-2 text-center text-[12px] font-bold text-[#1a1c19] hover:bg-white"
                  >
                    Select PIN
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Collection Schedule */}
          <section>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-[19px] font-bold text-[#1a1c19]">
                Collection schedule
              </h2>
              <div
                role="group"
                aria-label="Filter pickups by status"
                className="flex flex-wrap gap-1.5"
              >
                {(
                  ["All", "Ready", "Scheduled", "Collected"] as BuyerPickupFilter[]
                ).map((status) => {
                  const active = filter === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setFilter(status)}
                      className={`rounded-full px-3.5 py-1 text-[12px] font-semibold transition-colors ${
                        active
                          ? "bg-[#00652c] text-white"
                          : "bg-white text-[#1a1c19] hover:bg-[#e4f5ea]"
                      }`}
                    >
                      {status} ({counts[status]})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {filtered.map((pickup) => (
                <article
                  key={pickup.id}
                  className="flex flex-col justify-between gap-3 rounded-[20px] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:px-5"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-14 shrink-0 flex-col items-center justify-center rounded-[12px] bg-[#00652c] text-white">
                      <span className="font-mono-num text-[13px] font-semibold text-[#c4edc6]">
                        {pickup.time}
                      </span>
                      <span className="text-[10px] text-white/75">
                        {pickup.day}
                      </span>
                    </div>

                    <img
                      src={pickup.image}
                      alt={pickup.counterparty}
                      className="size-11 shrink-0 rounded-[12px] object-cover"
                    />

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[15px] font-bold text-[#1a1c19]">
                          {pickup.counterparty}
                        </h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            pickup.status === "Ready"
                              ? "bg-[#c4edc6] text-[#1a1c19]"
                              : pickup.status === "Scheduled"
                              ? "bg-[#c5430f] text-white"
                              : "bg-[#f4f4ef] text-[#3f493f]"
                          }`}
                        >
                          {pickup.status}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[12px] text-[#3f493f]">
                        {pickup.summary}
                      </p>
                    </div>
                  </div>

                  {pickup.status === "Collected" ? (
                    <span className="rounded-full bg-[#c4edc6] px-3.5 py-1 text-[12px] font-semibold text-[#00652c]">
                      Collected
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedPin(pickup.pin)}
                      className={`shrink-0 rounded-full px-4 py-1.5 font-mono-num text-[12px] font-semibold transition-colors ${
                        selectedPin === pickup.pin
                          ? "bg-[#00652c] text-white"
                          : "bg-[#f4f4ef] text-[#00652c] hover:bg-[#c4edc6]"
                      }`}
                    >
                      PIN {pickup.pin}
                    </button>
                  )}
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Right 4 Cols */}
        <aside className="flex flex-col gap-6 lg:col-span-4">
          <section className="rounded-[24px] bg-white p-5 shadow-xs sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[17px] font-bold text-[#1a1c19]">
                Active handover PIN
              </h2>
              <KeyRound className="h-5 w-5 text-[#00652c]" />
            </div>

            <div className="mt-4 rounded-[18px] bg-[#00652c] p-5 text-center text-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.6px] text-[#c4edc6]">
                4-Digit Pickup Code
              </p>
              <p className="mt-1.5 font-mono-num text-[34px] font-bold leading-none tracking-[4px] text-white">
                {selectedPin}
              </p>
              <p className="mt-2 text-[12px] font-medium text-[#c4edc6]">
                Aburi Hub • Bay 2
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyPin}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#00652c] py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Handover PIN Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Handover PIN</span>
                </>
              )}
            </button>
          </section>

          <section className="rounded-[24px] bg-white p-5 shadow-xs sm:p-6">
            <h2 className="font-display text-[17px] font-bold text-[#1a1c19]">
              Hubs &amp; driver
            </h2>

            <div className="mt-3 divide-y divide-[#f4f4ef]">
              {BUYER_HUBS_DIRECTORY.map((entry) => (
                <div
                  key={entry.name}
                  className="flex items-start justify-between gap-2 py-3"
                >
                  <div>
                    <p className="text-[13px] font-semibold text-[#1a1c19]">
                      {entry.name}
                    </p>
                    <p className="text-[12px] text-[#3f493f]">{entry.detail}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      entry.badge === "Active"
                        ? "bg-[#c4edc6] text-[#00652c]"
                        : "bg-[#f4f4ef] text-[#3f493f]"
                    }`}
                  >
                    {entry.badge}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </PortalShell>
  );
}
