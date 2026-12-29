"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Megaphone, Plus, X } from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useAgrilink } from "@/components/AgrilinkStore";

type DashboardTab = "orders" | "harvests" | "pickups";

export default function FarmerOverviewPage() {
  const {
    farmerOrders,
    farmerHarvests,
    farmerPickups,
    farmGateOpen,
    updateFarmerOrderStatus,
    toggleFarmGate,
    addFarmerHarvest,
  } = useAgrilink();

  const [activeTab, setActiveTab] = useState<DashboardTab>("orders");
  const [alertSent, setAlertSent] = useState(false);
  const [newHarvestOpen, setNewHarvestOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState<
    "Vegetables" | "Plantains & Tubers" | "Leafy Greens"
  >("Vegetables");
  const [newPrice, setNewPrice] = useState(120);
  const [newStock, setNewStock] = useState(20);
  const [newHub, setNewHub] = useState("Aburi Hub");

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
      pickupSlot: "Today, 15:00",
      image: "/assets/figma/628d8cd885e2527a.png",
    });
    setNewName("");
    setNewHarvestOpen(false);
  };

  return (
    <PortalShell role="farmer">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[26px] font-bold leading-[32px] tracking-[-0.4px] text-[#1a1c19] sm:text-[32px] sm:leading-[38px]">
            Today&apos;s overview
          </h1>
          <p className="mt-1 text-[14px] leading-[20px] text-[#3f493f]">
            Focus on pending buyer orders and today&apos;s Aburi pickup slots.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setNewHarvestOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00652c] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
        >
          <Plus className="h-4 w-4" />
          <span>New Harvest</span>
        </button>
      </div>

      {/* Key Metrics */}
      <section className="mt-5 grid grid-cols-1 divide-y divide-[#becabc] rounded-[16px] border border-[#becabc] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:mt-7 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="p-4 sm:p-6">
          <p className="text-[13px] text-[#3f493f]">Earned This Month</p>
          <p className="mt-1.5 font-mono-num text-[22px] font-semibold leading-[28px] text-[#1a1c19] sm:text-[26px] sm:leading-[32px]">
            GH₵ 14,820
          </p>
        </div>
        <div className="p-4 sm:p-6">
          <p className="text-[13px] text-[#3f493f]">Live Harvest Stock</p>
          <p className="mt-1.5 font-mono-num text-[22px] font-semibold leading-[28px] text-[#1a1c19] sm:text-[26px] sm:leading-[32px]">
            {totalLiveCrates} crates
          </p>
        </div>
        <div className="p-4 sm:p-6">
          <p className="text-[13px] text-[#3f493f]">Next Pickup</p>
          <p className="mt-1.5 font-mono-num text-[22px] font-semibold leading-[28px] text-[#00652c] sm:text-[26px] sm:leading-[32px]">
            Today, 14:00
          </p>
        </div>
      </section>

      {/* Single Focused Tabbed Action Card */}
      <section className="mt-6 rounded-[16px] border border-[#becabc] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-6">
        <div
          role="tablist"
          aria-label="Dashboard sections"
          className="flex flex-wrap gap-x-5 gap-y-2 border-b border-[#becabc] sm:gap-6"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "orders"}
            onClick={() => setActiveTab("orders")}
            className={`border-b-2 pb-3 text-[13px] font-semibold transition-colors ${
              activeTab === "orders"
                ? "border-[#00652c] text-[#00652c]"
                : "border-transparent text-[#3f493f] hover:text-[#1a1c19]"
            }`}
          >
            Orders to Confirm ({pendingOrders.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "harvests"}
            onClick={() => setActiveTab("harvests")}
            className={`border-b-2 pb-3 text-[13px] font-semibold transition-colors ${
              activeTab === "harvests"
                ? "border-[#00652c] text-[#00652c]"
                : "border-transparent text-[#3f493f] hover:text-[#1a1c19]"
            }`}
          >
            Live Harvests ({liveHarvests.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "pickups"}
            onClick={() => setActiveTab("pickups")}
            className={`border-b-2 pb-3 text-[13px] font-semibold transition-colors ${
              activeTab === "pickups"
                ? "border-[#00652c] text-[#00652c]"
                : "border-transparent text-[#3f493f] hover:text-[#1a1c19]"
            }`}
          >
            Pickup Slots ({upcomingPickups.length})
          </button>
        </div>

        <div className="divide-y divide-[#becabc] pt-2">
          {activeTab === "orders" &&
            (pendingOrders.length === 0 ? (
              <p className="py-6 text-[14px] text-[#3f493f]">
                All pending orders have been reviewed. View full order history in{" "}
                <Link
                  href="/farmer/orders"
                  className="font-semibold text-[#00652c] hover:underline"
                >
                  Orders
                </Link>
                .
              </p>
            ) : (
              pendingOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={order.image}
                      alt={order.produce}
                      className="size-12 shrink-0 rounded-[10px] object-cover"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[15px] font-semibold text-[#1a1c19]">
                          {order.buyerName}
                        </span>
                        <span className="rounded-full bg-[#f4f4ef] px-2.5 py-0.5 text-[11px] font-semibold text-[#3f493f]">
                          {order.status}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[13px] text-[#3f493f]">
                        {order.quantityLabel} {order.produce} • Pickup{" "}
                        {order.scheduleLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                    <span className="font-mono-num text-[15px] font-semibold text-[#1a1c19]">
                      GH₵ {order.amountGhs.toLocaleString()}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateFarmerOrderStatus(order.id, "Completed")
                        }
                        className="rounded-full border border-[#becabc] bg-white px-4 py-1.5 text-[12px] font-semibold text-[#1a1c19] hover:bg-[#f4f4ef]"
                      >
                        Decline
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateFarmerOrderStatus(order.id, "Confirmed")
                        }
                        className="rounded-full bg-[#00652c] px-4 py-1.5 text-[12px] font-semibold text-white hover:bg-[#005223]"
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
                className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="size-12 shrink-0 rounded-[10px] object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[15px] font-semibold text-[#1a1c19]">
                        {item.name}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          item.status === "Low Stock"
                            ? "bg-[#fff1ed] text-[#9f3000]"
                            : "bg-[#c4edc6] text-[#496d4d]"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[13px] text-[#3f493f]">
                      {item.grade} • {item.unitLabel} • {item.hub}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="font-mono-num text-[14px] font-semibold text-[#00652c]">
                    GH₵ {item.priceGhs} / {item.unitPlural.replace("s", "")}
                  </span>
                  <span className="font-mono-num text-[13px] text-[#3f493f]">
                    {item.stock} {item.unitPlural} left
                  </span>
                </div>
              </div>
            ))}

          {activeTab === "pickups" &&
            upcomingPickups.map((pickup) => (
              <div
                key={pickup.id}
                className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-14 shrink-0 flex-col items-center justify-center rounded-[10px] bg-[#f4f4ef]">
                    <span className="font-mono-num text-[13px] font-semibold text-[#1a1c19]">
                      {pickup.time}
                    </span>
                    <span className="text-[11px] text-[#3f493f]">
                      {pickup.day}
                    </span>
                  </div>
                  <div>
                    <p className="text-[15px] font-semibold text-[#1a1c19]">
                      {pickup.counterparty}
                    </p>
                    <p className="text-[13px] text-[#3f493f]">{pickup.summary}</p>
                  </div>
                </div>

                <Link
                  href="/farmer/pickups"
                  className="inline-flex items-center justify-center rounded-full border border-[#becabc] bg-white px-4 py-1.5 font-mono-num text-[12px] font-semibold text-[#1a1c19] hover:bg-[#f4f4ef]"
                >
                  PIN {pickup.pin}
                </Link>
              </div>
            ))}
        </div>
      </section>

      {/* Bottom 2-Column Row: Fresh on the market + Aburi Farm Gate */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-[16px] border border-[#becabc] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[20px] font-semibold text-[#1a1c19]">
              Fresh on the market
            </h2>
            <Link
              href="/farmer/harvests"
              className="text-[13px] font-semibold text-[#00652c] hover:underline"
            >
              Manage all
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {farmerHarvests.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-[12px] border border-[#becabc] bg-white"
              >
                <div className="h-[110px] w-full overflow-hidden bg-[#f4f4ef]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-3">
                  <p className="text-[14px] font-semibold text-[#1a1c19]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 font-mono-num text-[12px] text-[#3f493f]">
                    GH₵ {item.priceGhs} /{" "}
                    {item.unitLabel.toLowerCase().includes("basket")
                      ? "basket"
                      : "crate"}
                  </p>
                  <p className="mt-2 font-mono-num text-[12px] font-medium text-[#00652c]">
                    {item.stock} {item.unitPlural} left
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="overflow-hidden rounded-[16px] border border-[#becabc] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] lg:col-span-5">
          <div className="relative h-[136px] w-full overflow-hidden">
            <img
              src="/images/farmer-portrait.png"
              alt="Aburi Farm Gate"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/15" />
            <span
              className={`absolute right-3.5 top-3.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                farmGateOpen
                  ? "bg-white text-[#00652c]"
                  : "bg-[#fff1ed] text-[#9f3000]"
              }`}
            >
              {farmGateOpen ? "Open" : "Paused"}
            </span>
            <div className="absolute bottom-3.5 left-4 text-white">
              <p className="font-display text-[17px] font-semibold">
                Aburi Farm Gate
              </p>
              <p className="text-[12px] text-white/90">
                Dry window until 16:00
              </p>
            </div>
          </div>

          <div className="p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[14px] font-semibold text-[#1a1c19]">
                  Farm Gate Pickups
                </p>
                <p className="text-[12px] text-[#3f493f]">
                  {farmGateOpen
                    ? "Allow buyers to book today's slots"
                    : "New slot bookings temporarily paused"}
                </p>
              </div>
              <button
                type="button"
                onClick={toggleFarmGate}
                className="shrink-0 rounded-full border border-[#becabc] bg-white px-4 py-1.5 text-[12px] font-semibold text-[#1a1c19] hover:bg-[#f4f4ef]"
              >
                {farmGateOpen ? "Pause Gate" : "Open Gate"}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setAlertSent(true)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#c4edc6] py-2.5 text-[13px] font-semibold text-[#1a1c19] transition-colors hover:bg-[#b2e2b5]"
            >
              <Megaphone className="h-4 w-4 text-[#00652c]" />
              <span>Broadcast Harvest Alert</span>
            </button>

            {alertSent && (
              <p className="mt-2.5 text-center text-[12px] font-medium text-[#00652c]">
                Harvest alert sent to 6 saved regional buyers.
              </p>
            )}
          </div>
        </section>
      </div>

      {/* Add Harvest Modal */}
      {newHarvestOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90dvh] w-full max-w-[440px] overflow-y-auto rounded-[20px] border border-[#becabc] bg-white p-5 shadow-xl sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[20px] font-semibold text-[#1a1c19]">
                New Harvest Listing
              </h2>
              <button
                type="button"
                onClick={() => setNewHarvestOpen(false)}
                className="rounded-full p-1 text-[#3f493f] hover:bg-[#f4f4ef]"
              >
                <X className="h-5 w-5" />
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
                  className="rounded-[10px] border border-[#becabc] px-3 py-2 text-[14px]"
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
                    className="rounded-[10px] border border-[#becabc] px-3 py-2 text-[14px]"
                  >
                    <option>Vegetables</option>
                    <option>Plantains & Tubers</option>
                    <option>Leafy Greens</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Hub</span>
                  <select
                    value={newHub}
                    onChange={(e) => setNewHub(e.target.value)}
                    className="rounded-[10px] border border-[#becabc] px-3 py-2 text-[14px]"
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
                    className="rounded-[10px] border border-[#becabc] px-3 py-2 font-mono-num text-[14px]"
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
                    className="rounded-[10px] border border-[#becabc] px-3 py-2 font-mono-num text-[14px]"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#00652c] py-2.5 text-[14px] font-semibold text-white hover:bg-[#005223]"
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
