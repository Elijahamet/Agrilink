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
            <h1 className="font-display text-[26px] font-bold leading-[32px] tracking-[-0.4px] text-[#1a1c19] sm:text-[32px] sm:leading-[38px]">
              Pickup schedule
            </h1>
            <span className="rounded-full bg-white px-3 py-1 font-mono-num text-[12px] font-medium text-[#3f493f]">
              Mon, Dec 21
            </span>
          </div>
          <p className="mt-1 text-[14px] leading-[20px] text-[#3f493f]">
            View ready crate pickups, share your 4-digit handover PIN, and
            track hub arrivals.
          </p>
        </div>

        <Link
          href="/buyer/orders"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00652c] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
        >
          <ClipboardCheck className="h-4 w-4" />
          <span>My Orders</span>
        </Link>
      </div>

      {/* Two-Column Operations Grid */}
      <div className="mt-7 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left 8 Cols: Next Ready Pickup + Schedule */}
        <div className="flex flex-col gap-6 lg:col-span-8">
          {spotlight && (
            <section className="rounded-[16px] border border-[#becabc] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#00652c]">
                  <span className="size-2 rounded-full bg-[#00652c]" />
                  {spotlight.bay || "Ready for Pickup • Bay 2"}
                </span>
                <span className="rounded-full bg-[#c4edc6] px-3 py-0.5 font-mono-num text-[12px] font-semibold text-[#496d4d]">
                  Aburi Hub • {spotlight.time}
                </span>
              </div>

              <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-4">
                  <img
                    src={spotlight.image}
                    alt={spotlight.counterparty}
                    className="size-16 shrink-0 rounded-[12px] object-cover"
                  />
                  <div>
                    <h2 className="font-display text-[20px] font-semibold text-[#1a1c19]">
                      {spotlight.counterparty}
                    </h2>
                    <p className="mt-0.5 text-[13px] text-[#3f493f]">
                      {spotlight.summary}
                    </p>
                    <div className="mt-2 flex flex-col gap-1 text-[12px] text-[#3f493f]">
                      {spotlight.driverName && (
                        <span className="inline-flex items-center gap-1.5">
                          <Truck className="h-3.5 w-3.5" />
                          {spotlight.driverName} • {spotlight.plate}
                        </span>
                      )}
                      {spotlight.phone && (
                        <span className="inline-flex items-center gap-1.5 font-mono-num">
                          <Phone className="h-3.5 w-3.5" />
                          {spotlight.phone}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:shrink-0">
                  <a
                    href={`tel:${spotlight.phone || "0244128890"}`}
                    className="flex-1 rounded-full border border-[#becabc] bg-white px-4 py-2 text-center text-[13px] font-semibold text-[#1a1c19] hover:bg-[#f4f4ef] sm:flex-none"
                  >
                    Call Hub
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedPin(spotlight.pin)}
                    className="flex-1 rounded-full bg-[#00652c] px-4 py-2 text-center text-[13px] font-semibold text-white hover:bg-[#005223] sm:flex-none"
                  >
                    Show PIN {spotlight.pin}
                  </button>
                </div>
              </div>
            </section>
          )}

          <section>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-[18px] font-semibold text-[#1a1c19]">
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
                      className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                        active
                          ? "bg-[#00652c] text-white"
                          : "border border-[#becabc] bg-white text-[#1a1c19] hover:bg-[#f4f4ef]"
                      }`}
                    >
                      {status} ({counts[status]})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 divide-y divide-[#becabc] rounded-[16px] border border-[#becabc] bg-white px-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:px-6">
              {filtered.map((pickup) => (
                <article
                  key={pickup.id}
                  className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-[52px] w-14 shrink-0 flex-col items-center justify-center rounded-[10px] bg-[#f4f4ef]">
                      <span className="font-mono-num text-[14px] font-semibold text-[#1a1c19]">
                        {pickup.time}
                      </span>
                      <span className="text-[11px] text-[#3f493f]">
                        {pickup.day}
                      </span>
                    </div>

                    <img
                      src={pickup.image}
                      alt={pickup.counterparty}
                      className="size-11 shrink-0 rounded-[10px] object-cover"
                    />

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[15px] font-semibold text-[#1a1c19]">
                          {pickup.counterparty}
                        </h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            pickup.status === "Ready"
                              ? "bg-[#c4edc6] text-[#496d4d]"
                              : pickup.status === "Scheduled"
                              ? "bg-[#fff1ed] text-[#9f3000]"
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
                    <span className="text-[12px] font-semibold text-[#00652c]">
                      Collected
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedPin(pickup.pin)}
                      className="shrink-0 rounded-full border border-[#becabc] bg-white px-3.5 py-1 font-mono-num text-[12px] font-semibold text-[#1a1c19] hover:bg-[#f4f4ef]"
                    >
                      PIN {pickup.pin}
                    </button>
                  )}
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Right 4 Cols: Active Handover PIN + Hubs & driver */}
        <aside className="flex flex-col gap-6 lg:col-span-4">
          <section className="rounded-[16px] border border-[#becabc] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[17px] font-semibold text-[#1a1c19]">
                Active handover PIN
              </h2>
              <KeyRound className="h-5 w-5 text-[#00652c]" />
            </div>

            <div className="mt-4 rounded-[12px] bg-[#f4f4ef] p-4 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.6px] text-[#3f493f]">
                4-Digit Pickup Code
              </p>
              <p className="mt-1 font-mono-num text-[32px] font-semibold leading-[40px] tracking-[4px] text-[#1a1c19]">
                {selectedPin}
              </p>
              <p className="mt-1 text-[12px] font-medium text-[#00652c]">
                Aburi Hub • Bay 2
              </p>
              <p className="mt-2 text-[12px] leading-[18px] text-[#3f493f]">
                Present this PIN at collection after inspecting your produce
                crates.
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyPin}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#00652c] py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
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

          <section className="rounded-[16px] border border-[#becabc] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-6">
            <h2 className="font-display text-[17px] font-semibold text-[#1a1c19]">
              Hubs &amp; driver
            </h2>

            <div className="mt-3 divide-y divide-[#becabc]">
              {BUYER_HUBS_DIRECTORY.map((entry) => (
                <div
                  key={entry.name}
                  className="flex items-start justify-between gap-2 py-3"
                >
                  <div>
                    <p className="text-[13px] font-semibold text-[#1a1c19]">
                      {entry.name}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#3f493f]">
                      {entry.detail}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#c4edc6] px-2.5 py-0.5 text-[11px] font-semibold text-[#496d4d]">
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
