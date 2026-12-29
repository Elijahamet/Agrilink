"use client";

import React, { useState } from "react";
import { KeyRound, Phone, Plus, Truck, X } from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useAgrilink } from "@/components/AgrilinkStore";

type PickupFilter = "All" | "Ready" | "En Route" | "Collected";

export default function FarmerPickupsPage() {
  const {
    farmerPickups,
    farmerHubs,
    verifyFarmerPickupPin,
    markPickupHandedOver,
    toggleFarmerHub,
    addFarmerPickupWindow,
  } = useAgrilink();

  const [filter, setFilter] = useState<PickupFilter>("All");
  const [pinInput, setPinInput] = useState("4829");
  const [pinFeedback, setPinFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [windowModalOpen, setWindowModalOpen] = useState(false);
  const [windowBuyer, setWindowBuyer] = useState("");
  const [windowTime, setWindowTime] = useState("15:30");
  const [windowSummary, setWindowSummary] = useState("");

  const activeDriver =
    farmerPickups.find((p) => p.status !== "Collected") || farmerPickups[0];

  const counts = {
    All: farmerPickups.length,
    Ready: farmerPickups.filter((p) => p.status === "Ready").length,
    "En Route": farmerPickups.filter((p) => p.status === "En Route").length,
    Collected: farmerPickups.filter((p) => p.status === "Collected").length,
  };

  const filtered = farmerPickups.filter(
    (p) => filter === "All" || p.status === filter
  );

  const handlePinVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const res = verifyFarmerPickupPin(pinInput);
    setPinFeedback(res);
  };

  const handleAddWindow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!windowBuyer.trim()) return;
    addFarmerPickupWindow({
      time: windowTime,
      day: "Today",
      counterparty: windowBuyer.trim(),
      status: "Ready",
      summary:
        windowSummary.trim() || "10 crates Roma Tomatoes • Aburi Hub • Bay 2",
      pin: String(Math.floor(1000 + Math.random() * 9000)),
      image: "/assets/figma/628d8cd885e2527a.png",
    });
    setWindowBuyer("");
    setWindowSummary("");
    setWindowModalOpen(false);
  };

  return (
    <PortalShell role="farmer">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#1a1c19] min-[380px]:text-[30px] sm:text-[38px]">
              Pickups &amp; handover
            </h1>
            <span className="rounded-full bg-white px-3 py-1 font-mono-num text-[12px] font-semibold text-[#3f493f]">
              Mon, Dec 21
            </span>
          </div>
          <p className="mt-1 text-[14px] text-[#3f493f]">
            Verify 4-digit pickup passes and release crates to arriving hub
            drivers.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setWindowModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00652c] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
        >
          <Plus className="h-4 w-4" />
          <span>Add pickup window</span>
        </button>
      </div>

      {/* Operations Grid */}
      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-8">
          {/* Split Perforated Driver Ticket Pass (Page 7 Inspired in Mint & Deep Forest) */}
          {activeDriver && (
            <section className="grid grid-cols-1 overflow-hidden rounded-[24px] shadow-[0_14px_34px_rgba(13,34,22,0.12)] md:grid-cols-12">
              {/* Left Mint Ticket Stub */}
              <div className="flex flex-col justify-between border-b-2 border-dashed border-[#00652c]/30 bg-[#c4edc6] p-4 text-[#1a1c19] sm:p-6 md:col-span-7 md:border-b-0 md:border-r-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#00652c] px-3 py-1 text-[11px] font-semibold text-white">
                    <span className="size-1.5 rounded-full bg-[#c4edc6]" />
                    {activeDriver.bay || "Arriving in 15 mins • Bay 2"}
                  </span>
                </div>

                <div className="mt-5 flex items-start gap-4">
                  <img
                    src={activeDriver.image}
                    alt={activeDriver.counterparty}
                    className="size-16 shrink-0 rounded-[14px] object-cover"
                  />
                  <div>
                    <h2 className="font-display text-[22px] font-extrabold leading-tight text-[#1a1c19]">
                      {activeDriver.counterparty}
                    </h2>
                    <p className="mt-1 text-[13px] font-medium text-[#3f493f]">
                      {activeDriver.summary}
                    </p>
                    <div className="mt-2.5 flex flex-col gap-1 text-[12px] text-[#1a1c19]">
                      {activeDriver.driverName && (
                        <span className="inline-flex items-center gap-1.5 font-semibold">
                          <Truck className="h-3.5 w-3.5 text-[#00652c]" />
                          {activeDriver.driverName} • {activeDriver.plate}
                        </span>
                      )}
                      {activeDriver.phone && (
                        <span className="inline-flex items-center gap-1.5 font-mono-num">
                          <Phone className="h-3.5 w-3.5 text-[#00652c]" />
                          {activeDriver.phone}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Emerald PIN Pass Half */}
              <div className="flex flex-col justify-between bg-[#00652c] p-4 text-white sm:p-6 md:col-span-5">
                <div>
                  <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[#c4edc6]">
                    HANDOVER PIN · {activeDriver.time}
                  </span>
                  <p className="mt-1 font-mono-num text-[32px] font-bold leading-none tracking-[3px] text-white sm:text-[40px]">
                    {activeDriver.pin}
                  </p>
                </div>

                <div className="mt-5 flex flex-col gap-2 min-[360px]:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setPinInput(activeDriver.pin);
                      setPinFeedback(null);
                    }}
                    className="flex-1 rounded-full bg-[#c4edc6] px-4 py-2 text-center text-[12px] font-bold text-[#1a1c19] hover:bg-white"
                  >
                    Verify PIN
                  </button>
                  <button
                    type="button"
                    onClick={() => markPickupHandedOver(activeDriver.id)}
                    className="flex-1 rounded-full bg-[#c5430f] px-4 py-2 text-center text-[12px] font-bold text-white hover:bg-[#9f3000]"
                  >
                    Hand Over
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Scheduled Pickups Queue */}
          <section>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-[19px] font-bold text-[#1a1c19]">
                Pickup queue
              </h2>
              <div
                role="group"
                aria-label="Filter pickups by status"
                className="flex flex-wrap gap-1.5"
              >
                {(
                  ["All", "Ready", "En Route", "Collected"] as PickupFilter[]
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
                              : pickup.status === "En Route"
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
                      Handed Over
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setPinInput(pickup.pin);
                        setPinFeedback(null);
                      }}
                      className="shrink-0 rounded-full bg-[#f4f4ef] px-4 py-1.5 font-mono-num text-[12px] font-semibold text-[#00652c] hover:bg-[#c4edc6]"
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
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-[12px] bg-[#c4edc6] text-[#00652c]">
                <KeyRound className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-[17px] font-bold text-[#1a1c19]">
                  Verify driver PIN
                </h2>
                <p className="text-[12px] text-[#3f493f]">
                  {activeDriver?.counterparty || "Kaneshie Market Co-op"}
                </p>
              </div>
            </div>

            <p className="mt-4 text-[12px] leading-[18px] text-[#3f493f]">
              Confirm the driver&apos;s 4-digit handover code before releasing
              crates.
            </p>

            <form onSubmit={handlePinVerify} className="mt-4 space-y-3">
              <input
                type="text"
                maxLength={4}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                aria-label="4-digit pickup code"
                className="w-full rounded-[14px] border border-[#1a1c19] bg-[#f4f4ef] py-3 text-center font-mono-num text-[24px] font-semibold tracking-[4px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#00652c] py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
              >
                Confirm &amp; Release Crates
              </button>
            </form>

            {pinFeedback && (
              <p
                className={`mt-3 rounded-[12px] px-3 py-2 text-[12px] font-semibold ${
                  pinFeedback.ok
                    ? "bg-[#c4edc6] text-[#1a1c19]"
                    : "bg-[#fff1ed] text-[#9f3000]"
                }`}
              >
                {pinFeedback.message}
              </p>
            )}
          </section>

          <section className="rounded-[24px] bg-white p-5 shadow-xs sm:p-6">
            <h2 className="font-display text-[17px] font-bold text-[#1a1c19]">
              Collection points
            </h2>

            <div className="mt-3 divide-y divide-[#f4f4ef]">
              {farmerHubs.map((hub) => (
                <div
                  key={hub.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div>
                    <p className="text-[13px] font-semibold text-[#1a1c19]">
                      {hub.name}
                    </p>
                    <p
                      className={`text-[12px] font-medium ${
                        hub.status === "Open"
                          ? "text-[#00652c]"
                          : "text-[#c5430f]"
                      }`}
                    >
                      {hub.status === "Open" ? hub.hours : "Paused"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleFarmerHub(hub.id)}
                    className={`shrink-0 rounded-full px-3.5 py-1 text-[12px] font-semibold transition-colors ${
                      hub.status === "Open"
                        ? "bg-[#f4f4ef] text-[#1a1c19] hover:bg-[#fff1ed]"
                        : "bg-[#00652c] text-white"
                    }`}
                  >
                    {hub.status === "Open" ? "Pause" : "Open"}
                  </button>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>

      {windowModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
          <div className="animate-ag-card-pop max-h-[90dvh] w-full max-w-[420px] overflow-y-auto rounded-[24px] bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[20px] font-bold text-[#1a1c19]">
                Add Pickup Window
              </h2>
              <button
                type="button"
                onClick={() => setWindowModalOpen(false)}
                className="flex size-8 items-center justify-center rounded-full bg-[#f4f4ef] text-[#1a1c19]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleAddWindow} className="mt-4 space-y-4">
              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold">Buyer / Market</span>
                <input
                  type="text"
                  required
                  value={windowBuyer}
                  onChange={(e) => setWindowBuyer(e.target.value)}
                  placeholder="e.g. Makola Fresh Wholesale"
                  className="rounded-[12px] border border-[#1a1c19] px-3 py-2 text-[14px]"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold">Time</span>
                <input
                  type="text"
                  value={windowTime}
                  onChange={(e) => setWindowTime(e.target.value)}
                  className="rounded-[12px] border border-[#1a1c19] px-3 py-2 font-mono-num text-[14px]"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold">Cargo summary</span>
                <input
                  type="text"
                  value={windowSummary}
                  onChange={(e) => setWindowSummary(e.target.value)}
                  placeholder="10 crates Roma Tomatoes • Aburi Hub"
                  className="rounded-[12px] border border-[#1a1c19] px-3 py-2 text-[14px]"
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-full bg-[#00652c] py-3 text-[14px] font-semibold text-white hover:bg-[#005223]"
              >
                Schedule Pickup Window
              </button>
            </form>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
