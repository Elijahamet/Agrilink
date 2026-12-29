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
            <h1 className="font-display text-[26px] font-bold leading-[32px] tracking-[-0.4px] text-[#1a1c19] sm:text-[32px] sm:leading-[38px]">
              Pickup &amp; handover
            </h1>
            <span className="rounded-full bg-white px-3 py-1 font-mono-num text-[12px] font-medium text-[#3f493f]">
              Mon, Dec 21
            </span>
          </div>
          <p className="mt-1 text-[14px] leading-[20px] text-[#3f493f]">
            Track incoming drivers, verify 4-digit pickup codes, and manage
            loading windows.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setWindowModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00652c] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
        >
          <Plus className="h-4 w-4" />
          <span>Add Pickup Window</span>
        </button>
      </div>

      {/* Two-Column Operations Grid */}
      <div className="mt-7 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left 8 Cols: Active Arrival + Pickup Queue */}
        <div className="flex flex-col gap-6 lg:col-span-8">
          {/* Next Arriving Driver Card */}
          {activeDriver && (
            <section className="rounded-[16px] border border-[#becabc] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#00652c]">
                  <span className="size-2 rounded-full bg-[#00652c]" />
                  {activeDriver.bay || "Arriving in 15 mins • Bay 2"}
                </span>
                <span className="rounded-full bg-[#c4edc6] px-3 py-0.5 font-mono-num text-[12px] font-semibold text-[#496d4d]">
                  Pickup PIN: {activeDriver.pin}
                </span>
              </div>

              <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-4">
                  <img
                    src={activeDriver.image}
                    alt={activeDriver.counterparty}
                    className="size-16 shrink-0 rounded-[12px] object-cover"
                  />
                  <div>
                    <h2 className="font-display text-[20px] font-semibold text-[#1a1c19]">
                      {activeDriver.counterparty}
                    </h2>
                    <p className="mt-0.5 text-[13px] text-[#3f493f]">
                      {activeDriver.summary}
                    </p>
                    <div className="mt-2 flex flex-col gap-1 text-[12px] text-[#3f493f]">
                      {activeDriver.driverName && (
                        <span className="inline-flex items-center gap-1.5">
                          <Truck className="h-3.5 w-3.5" />
                          {activeDriver.driverName} • {activeDriver.plate}
                        </span>
                      )}
                      {activeDriver.phone && (
                        <span className="inline-flex items-center gap-1.5 font-mono-num">
                          <Phone className="h-3.5 w-3.5" />
                          {activeDriver.phone}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setPinInput(activeDriver.pin);
                      setPinFeedback(null);
                    }}
                    className="flex-1 rounded-full border border-[#becabc] bg-white px-4 py-2 text-center text-[13px] font-semibold text-[#1a1c19] hover:bg-[#f4f4ef] sm:flex-none"
                  >
                    Verify PIN
                  </button>
                  <button
                    type="button"
                    onClick={() => markPickupHandedOver(activeDriver.id)}
                    className="flex-1 rounded-full bg-[#00652c] px-4 py-2 text-center text-[13px] font-semibold text-white hover:bg-[#005223] sm:flex-none"
                  >
                    Hand Over
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Scheduled Pickups */}
          <section>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-[18px] font-semibold text-[#1a1c19]">
                Pickup schedule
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
                              : pickup.status === "En Route"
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
                      Handed Over
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setPinInput(pickup.pin);
                        setPinFeedback(null);
                      }}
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

        {/* Right 4 Cols: Handover PIN + Collection Points */}
        <aside className="flex flex-col gap-6 lg:col-span-4">
          <section className="rounded-[16px] border border-[#becabc] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-[10px] bg-[#c4edc6] text-[#00652c]">
                <KeyRound className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-[15px] font-semibold text-[#1a1c19]">
                  Driver handover
                </h2>
                <p className="text-[12px] text-[#3f493f]">
                  {activeDriver?.counterparty || "Kaneshie Market Co-op"}
                </p>
              </div>
            </div>

            <p className="mt-4 text-[12px] leading-[18px] text-[#3f493f]">
              Ask the driver for their 4-digit Agrilink pickup code before
              releasing crates.
            </p>

            <form onSubmit={handlePinVerify} className="mt-4 space-y-3">
              <input
                type="text"
                maxLength={4}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                aria-label="4-digit pickup code"
                className="w-full rounded-[12px] bg-[#f4f4ef] py-3 text-center font-mono-num text-[22px] font-semibold tracking-[4px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#00652c] py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
              >
                Confirm &amp; Release Crates
              </button>
            </form>

            {pinFeedback && (
              <p
                className={`mt-3 text-[12px] font-medium ${
                  pinFeedback.ok ? "text-[#00652c]" : "text-[#9f3000]"
                }`}
              >
                {pinFeedback.message}
              </p>
            )}
          </section>

          <section className="rounded-[16px] border border-[#becabc] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-6">
            <h2 className="font-display text-[17px] font-semibold text-[#1a1c19]">
              Collection points
            </h2>

            <div className="mt-3 divide-y divide-[#becabc]">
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
                      className={`text-[12px] ${
                        hub.status === "Open"
                          ? "text-[#00652c]"
                          : "text-[#9f3000]"
                      }`}
                    >
                      {hub.status === "Open" ? hub.hours : "Paused"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleFarmerHub(hub.id)}
                    className="shrink-0 rounded-full border border-[#becabc] bg-white px-3.5 py-1 text-[12px] font-semibold text-[#1a1c19] hover:bg-[#f4f4ef]"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90dvh] w-full max-w-[420px] overflow-y-auto rounded-[20px] border border-[#becabc] bg-white p-5 shadow-xl sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[20px] font-semibold text-[#1a1c19]">
                Add Pickup Window
              </h2>
              <button
                type="button"
                onClick={() => setWindowModalOpen(false)}
                className="rounded-full p-1 text-[#3f493f] hover:bg-[#f4f4ef]"
              >
                <X className="h-5 w-5" />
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
                  className="rounded-[10px] border border-[#becabc] px-3 py-2 text-[14px]"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold">Time</span>
                <input
                  type="text"
                  value={windowTime}
                  onChange={(e) => setWindowTime(e.target.value)}
                  className="rounded-[10px] border border-[#becabc] px-3 py-2 font-mono-num text-[14px]"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold">Cargo summary</span>
                <input
                  type="text"
                  value={windowSummary}
                  onChange={(e) => setWindowSummary(e.target.value)}
                  placeholder="10 crates Roma Tomatoes • Aburi Hub"
                  className="rounded-[10px] border border-[#becabc] px-3 py-2 text-[14px]"
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-full bg-[#00652c] py-2.5 text-[14px] font-semibold text-white hover:bg-[#005223]"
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
