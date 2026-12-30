"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CloudRain,
  Megaphone,
  PackageCheck,
  Plus,
  Truck,
  X,
} from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useAgrilink } from "@/components/AgrilinkStore";

type DashboardTab = "orders" | "harvests" | "pickups";

export default function FarmerDashboardPage() {
  const {
    farmerOrders,
    farmerHarvests,
    farmerPickups,
    farmerProfile,
    farmGateOpen,
    updateFarmerOrderStatus,
    addFarmerHarvest,
    toggleFarmGate,
  } = useAgrilink();

  const [activeTab, setActiveTab] = useState<DashboardTab>("orders");
  const [newHarvestOpen, setNewHarvestOpen] = useState(false);
  const [alertSent, setAlertSent] = useState(false);

  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState<
    "Vegetables" | "Plantains & Tubers" | "Leafy Greens"
  >("Vegetables");
  const [newHub, setNewHub] = useState("Aburi Hub");
  const [newPrice, setNewPrice] = useState(140);
  const [newStock, setNewStock] = useState(18);

  const pendingOrders = farmerOrders.filter((o) => o.status === "Pending");
  const liveHarvests = farmerHarvests.filter((h) => h.status !== "Paused");
  const upcomingPickups = farmerPickups.filter((p) => p.status !== "Collected");
  const totalLiveCrates = liveHarvests.reduce((sum, h) => sum + h.stock, 0);

  const handleAddHarvest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    addFarmerHarvest({
      name: newName.trim(),
      category: newCategory,
      grade: "Grade A",
      unitLabel: "Crate (25 kg)",
      unitPlural: "crates",
      weightKg: 25,
      hub: newHub,
      priceGhs: newPrice,
      stock: newStock,
      status: newStock <= 8 ? "Low Stock" : "Live",
      pickupSlot: "Tomorrow",
      image: "/assets/figma/628d8cd885e2527a.png",
    });
    setNewName("");
    setNewHarvestOpen(false);
  };

  return (
    <PortalShell role="farmer">
      {/* Bold Header (Page 16 Inspired) */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.08em] text-[#496d4d]">
            FARMER WORKSPACE
          </span>
          <h1 className="mt-1 font-display text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#1a1c19] min-[380px]:text-[30px] sm:text-[40px]">
            Hey, {farmerProfile.contactName}
            <span className="text-[#00652c]">.</span>
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setNewHarvestOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00652c] px-5 py-2.5 text-[13px] font-semibold text-white transition-all hover:bg-[#005223] active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" />
          <span>New harvest</span>
        </button>
      </div>

      {/* Top Asymmetric Hero Bento Row */}
      <section className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Giant Emerald Earnings Card */}
        <div className="flex flex-col justify-between rounded-[24px] bg-[#00652c] p-5 text-white shadow-[0_14px_34px_rgba(0,101,44,0.18)] sm:p-7 lg:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d3ffd5]">
              EARNED THIS MONTH
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-[#c4edc6]">
              <span className="size-1.5 rounded-full bg-[#c4edc6]" />
              MoMo Active
            </span>
          </div>

          <p className="mt-5 font-mono-num text-[30px] font-semibold leading-none tracking-[-0.02em] text-white min-[380px]:text-[36px] sm:text-[48px]">
            GH₵ 14,820
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setNewHarvestOpen(true)}
              className="rounded-full bg-[#c4edc6] px-4 py-2 text-[13px] font-semibold text-[#1a1c19] transition-colors hover:bg-white"
            >
              + List harvest
            </button>
            <Link
              href="/farmer/orders"
              className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-white/20"
            >
              Review orders
            </Link>
          </div>
        </div>

        {/* Emerald Pickup + Gate Control Card */}
        <div className="flex flex-col justify-between rounded-[24px] bg-[#005223] p-5 text-white sm:p-7 lg:col-span-5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.08em] text-[#c4edc6]">
              NEXT FARM PICKUP
            </span>
            <button
              type="button"
              onClick={toggleFarmGate}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                farmGateOpen
                  ? "bg-[#c4edc6] text-[#1a1c19]"
                  : "bg-[#c5430f] text-white"
              }`}
            >
              Gate {farmGateOpen ? "Open" : "Paused"}
            </button>
          </div>

          <div className="mt-5">
            <p className="font-display text-[26px] font-bold leading-tight text-white sm:text-[34px]">
              Today, 14:00
            </p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-[13px] text-[#fff1ed]">
              <CloudRain className="h-4 w-4 text-[#ffb399]" />
              <span>Aburi Farm Gate • Dry window until 16:00</span>
            </p>
          </div>

          <Link
            href="/farmer/pickups"
            className="mt-6 inline-flex items-center justify-between rounded-[14px] bg-[#00652c] px-4 py-2.5 text-[13px] font-semibold text-[#c4edc6] transition-colors hover:bg-[#00461d]"
          >
            <span>Open pickup pass &amp; PINs</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 3 Colorful KPI Bento Tiles (Page 16 Inspired) */}
      <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-[22px] bg-[#c5430f] p-5 text-white">
          <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[#fff1ed]">
            PENDING ORDERS
          </span>
          <p className="mt-2 font-mono-num text-[32px] font-bold leading-none">
            {pendingOrders.length}
          </p>
        </div>

        <div className="rounded-[22px] bg-[#c4edc6] p-5 text-[#1a1c19]">
          <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[#00652c]">
            LIVE HARVEST CRATES
          </span>
          <p className="mt-2 font-mono-num text-[32px] font-bold leading-none">
            {totalLiveCrates}
          </p>
        </div>

        <div className="rounded-[22px] bg-[#b2e7d2] p-5 text-[#1a1c19]">
          <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[#3f493f]">
            ACTIVE SLOTS TODAY
          </span>
          <p className="mt-2 font-mono-num text-[32px] font-bold leading-none">
            {upcomingPickups.length}
          </p>
        </div>
      </section>

      {/* Quick Actions 4-Color Row */}
      <section className="mt-6">
        <h2 className="font-display text-[17px] font-bold text-[#1a1c19]">
          Quick actions
        </h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <button
            type="button"
            onClick={() => setNewHarvestOpen(true)}
            className="flex flex-col items-center justify-center gap-2 rounded-[18px] bg-[#00652c] p-4 text-white transition-transform hover:-translate-y-0.5"
          >
            <Plus className="h-5 w-5" />
            <span className="text-[12px] font-semibold">New harvest</span>
          </button>

          <Link
            href="/farmer/orders"
            className="flex flex-col items-center justify-center gap-2 rounded-[18px] bg-[#c5430f] p-4 text-white transition-transform hover:-translate-y-0.5"
          >
            <PackageCheck className="h-5 w-5" />
            <span className="text-[12px] font-semibold">Confirm orders</span>
          </Link>

          <Link
            href="/farmer/pickups"
            className="flex flex-col items-center justify-center gap-2 rounded-[18px] bg-[#b2e7d2] p-4 text-[#1a1c19] transition-transform hover:-translate-y-0.5"
          >
            <Truck className="h-5 w-5" />
            <span className="text-[12px] font-semibold">Verify PIN</span>
          </Link>

          <button
            type="button"
            onClick={() => setAlertSent(true)}
            className="flex flex-col items-center justify-center gap-2 rounded-[18px] bg-[#c4edc6] p-4 text-[#1a1c19] transition-transform hover:-translate-y-0.5"
          >
            <Megaphone className="h-5 w-5" />
            <span className="text-[12px] font-semibold">Broadcast alert</span>
          </button>
        </div>
        {alertSent && (
          <p className="animate-ag-card-pop mt-3 rounded-[14px] bg-[#c4edc6] px-4 py-2.5 text-[13px] font-semibold text-[#1a1c19]">
            Harvest alert sent to 6 saved regional buyers.
          </p>
        )}
      </section>

      {/* Bottom 2-Column Split: Focused Tabs + Market Preview Cards */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-[22px] bg-white p-5 shadow-xs sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-[19px] font-bold text-[#1a1c19]">
              Today&apos;s activity
            </h2>
            <div
              role="tablist"
              aria-label="Dashboard sections"
              className="flex flex-wrap gap-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "orders"}
                onClick={() => setActiveTab("orders")}
                className={`rounded-full px-3.5 py-1 text-[12px] font-semibold transition-colors ${
                  activeTab === "orders"
                    ? "bg-[#00652c] text-white"
                    : "bg-[#f4f4ef] text-[#3f493f] hover:text-[#1a1c19]"
                }`}
              >
                Orders ({pendingOrders.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "harvests"}
                onClick={() => setActiveTab("harvests")}
                className={`rounded-full px-3.5 py-1 text-[12px] font-semibold transition-colors ${
                  activeTab === "harvests"
                    ? "bg-[#00652c] text-white"
                    : "bg-[#f4f4ef] text-[#3f493f] hover:text-[#1a1c19]"
                }`}
              >
                Harvests ({liveHarvests.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "pickups"}
                onClick={() => setActiveTab("pickups")}
                className={`rounded-full px-3.5 py-1 text-[12px] font-semibold transition-colors ${
                  activeTab === "pickups"
                    ? "bg-[#00652c] text-white"
                    : "bg-[#f4f4ef] text-[#3f493f] hover:text-[#1a1c19]"
                }`}
              >
                Pickups ({upcomingPickups.length})
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {activeTab === "orders" &&
              (pendingOrders.length === 0 ? (
                <p className="rounded-[16px] bg-[#f4f4ef] p-5 text-[14px] text-[#3f493f]">
                  All pending orders reviewed. Open{" "}
                  <Link
                    href="/farmer/orders"
                    className="font-semibold text-[#00652c] hover:underline"
                  >
                    Orders
                  </Link>{" "}
                  for history.
                </p>
              ) : (
                pendingOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-col justify-between gap-3 rounded-[18px] bg-[#f4f4ef] p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3.5">
                      <img
                        src={order.image}
                        alt={order.produce}
                        className="size-12 shrink-0 rounded-[12px] object-cover"
                      />
                      <div>
                        <p className="text-[14px] font-bold text-[#1a1c19]">
                          {order.buyerName}
                        </p>
                        <p className="text-[12px] text-[#3f493f]">
                          {order.quantityLabel} {order.produce} •{" "}
                          {order.scheduleLabel}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
                      <span className="font-mono-num text-[14px] font-semibold text-[#00652c]">
                        GH₵ {order.amountGhs.toLocaleString()}
                      </span>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateFarmerOrderStatus(
                              order.id,
                              "Declined",
                              "Unavailable for the requested slot."
                            )
                          }
                          className="rounded-full bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#c5430f] hover:bg-[#fff1ed]"
                        >
                          Decline
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateFarmerOrderStatus(order.id, "Confirmed")
                          }
                          className="rounded-full bg-[#00652c] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-[#005223]"
                        >
                          Confirm
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ))}

            {activeTab === "harvests" &&
              liveHarvests.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-3 rounded-[18px] bg-[#f4f4ef] p-4 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="size-12 shrink-0 rounded-[12px] object-cover"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-[14px] font-bold text-[#1a1c19]">
                          {item.name}
                        </p>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                            item.status === "Low Stock"
                              ? "bg-[#c5430f] text-white"
                              : "bg-[#c4edc6] text-[#1a1c19]"
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#3f493f]">
                        {item.grade} • {item.hub}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-mono-num text-[13px] font-semibold text-[#00652c]">
                      GH₵ {item.priceGhs}
                    </span>
                    <span className="font-mono-num text-[12px] text-[#3f493f]">
                      {item.stock} {item.unitPlural}
                    </span>
                  </div>
                </div>
              ))}

            {activeTab === "pickups" &&
              upcomingPickups.map((pickup) => (
                <div
                  key={pickup.id}
                  className="flex flex-col justify-between gap-3 rounded-[18px] bg-[#f4f4ef] p-4 sm:flex-row sm:items-center"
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
                    <div>
                      <p className="text-[14px] font-bold text-[#1a1c19]">
                        {pickup.counterparty}
                      </p>
                      <p className="text-[12px] text-[#3f493f]">
                        {pickup.summary}
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/farmer/pickups"
                    className="inline-flex items-center justify-center rounded-full bg-white px-4 py-1.5 font-mono-num text-[12px] font-semibold text-[#00652c] shadow-xs hover:bg-[#c4edc6]"
                  >
                    PIN {pickup.pin}
                  </Link>
                </div>
              ))}
          </div>
        </section>

        {/* Right Card: Fresh on the market */}
        <section className="rounded-[22px] bg-white p-5 shadow-xs sm:p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[19px] font-bold text-[#1a1c19]">
              Fresh listings
            </h2>
            <Link
              href="/farmer/harvests"
              className="text-[12px] font-semibold text-[#00652c] hover:underline"
            >
              Manage all
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {farmerHarvests.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-[16px] bg-[#f4f4ef] p-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="size-12 shrink-0 rounded-[12px] object-cover"
                  />
                  <div>
                    <p className="text-[14px] font-bold text-[#1a1c19]">
                      {item.name}
                    </p>
                    <p className="font-mono-num text-[12px] text-[#3f493f]">
                      GH₵ {item.priceGhs}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#c4edc6] px-2.5 py-1 font-mono-num text-[11px] font-semibold text-[#1a1c19]">
                  {item.stock} left
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Add Harvest Modal */}
      {newHarvestOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
          <div className="animate-ag-card-pop max-h-[90dvh] w-full max-w-[440px] overflow-y-auto rounded-[24px] bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[20px] font-bold text-[#1a1c19]">
                New Harvest Listing
              </h2>
              <button
                type="button"
                onClick={() => setNewHarvestOpen(false)}
                className="flex size-8 items-center justify-center rounded-full bg-[#f4f4ef] text-[#1a1c19]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddHarvest} className="mt-4 space-y-4">
              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold">Crop name</span>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Sweet Cassava"
                  className="rounded-[12px] border border-[#1a1c19] px-3 py-2 text-[14px]"
                />
              </label>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Category</span>
                  <select
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(
                        e.target.value as
                          | "Vegetables"
                          | "Plantains & Tubers"
                          | "Leafy Greens"
                      )
                    }
                    className="rounded-[12px] border border-[#1a1c19] px-3 py-2 text-[14px]"
                  >
                    <option>Vegetables</option>
                    <option>Plantains &amp; Tubers</option>
                    <option>Leafy Greens</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Hub</span>
                  <select
                    value={newHub}
                    onChange={(e) => setNewHub(e.target.value)}
                    className="rounded-[12px] border border-[#1a1c19] px-3 py-2 text-[14px]"
                  >
                    <option>Aburi Hub</option>
                    <option>Nsawam Drop</option>
                    <option>Farm Gate</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">
                    Price (GH₵ / crate)
                  </span>
                  <input
                    type="number"
                    min={1}
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value) || 1)}
                    className="rounded-[12px] border border-[#1a1c19] px-3 py-2 font-mono-num text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">
                    Quantity (crates)
                  </span>
                  <input
                    type="number"
                    min={1}
                    value={newStock}
                    onChange={(e) => setNewStock(Number(e.target.value) || 1)}
                    className="rounded-[12px] border border-[#1a1c19] px-3 py-2 font-mono-num text-[14px]"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#00652c] py-3 text-[14px] font-semibold text-white hover:bg-[#005223]"
              >
                Publish Harvest
              </button>
            </form>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
