"use client";

import React, { useState } from "react";
import { Minus, Plus, Search, X } from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useAgrilink } from "@/components/AgrilinkStore";
import { HarvestItem } from "@/data/agrilink";

type HarvestFilter = "All" | HarvestItem["status"];

export default function FarmerHarvestsPage() {
  const {
    farmerHarvests,
    adjustHarvestStock,
    toggleHarvestPause,
    addFarmerHarvest,
  } = useAgrilink();

  const [filter, setFilter] = useState<HarvestFilter>("All");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const [newName, setNewName] = useState("");
  const [newGrade, setNewGrade] = useState("Grade A");
  const [newUnit, setNewUnit] = useState("Crate (25 kg)");
  const [newHub, setNewHub] = useState("Aburi Hub");
  const [newPrice, setNewPrice] = useState(140);
  const [newStock, setNewStock] = useState(25);

  const counts = {
    All: farmerHarvests.length,
    Live: farmerHarvests.filter((h) => h.status === "Live").length,
    "Low Stock": farmerHarvests.filter((h) => h.status === "Low Stock").length,
    Paused: farmerHarvests.filter((h) => h.status === "Paused").length,
  };

  const filtered = farmerHarvests.filter((h) => {
    const matchesFilter = filter === "All" || h.status === filter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      h.name.toLowerCase().includes(q) ||
      h.grade.toLowerCase().includes(q) ||
      h.hub.toLowerCase().includes(q);
    return matchesStatusAndSearch(matchesFilter, matchesSearch);
  });

  function matchesStatusAndSearch(a: boolean, b: boolean) {
    return a && b;
  }

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    addFarmerHarvest({
      name: newName.trim(),
      category: "Vegetables",
      grade: newGrade,
      unitLabel: newUnit,
      unitPlural: newUnit.toLowerCase().includes("basket")
        ? "baskets"
        : "crates",
      weightKg: 25,
      hub: newHub,
      priceGhs: newPrice,
      stock: newStock,
      status: newStock === 0 ? "Paused" : newStock <= 8 ? "Low Stock" : "Live",
      pickupSlot: "Today, 15:00",
      image: "/assets/figma/628d8cd885e2527a.png",
    });
    setNewName("");
    setModalOpen(false);
  };

  return (
    <PortalShell role="farmer">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[26px] font-bold leading-[32px] tracking-[-0.4px] text-[#1a1c19] sm:text-[32px] sm:leading-[38px]">
            My harvests
          </h1>
          <p className="mt-1 text-[14px] leading-[20px] text-[#3f493f]">
            Update stock quantities, adjust farm-gate prices, or pause listings
            anytime.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00652c] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
        >
          <Plus className="h-4 w-4" />
          <span>Add Harvest</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div
          role="group"
          aria-label="Filter harvests by status"
          className="flex flex-wrap gap-2"
        >
          {(["All", "Live", "Low Stock", "Paused"] as HarvestFilter[]).map(
            (status) => {
              const active = filter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                    active
                      ? "bg-[#00652c] text-white"
                      : "border border-[#becabc] bg-white text-[#1a1c19] hover:bg-[#f4f4ef]"
                  }`}
                >
                  {status} ({counts[status]})
                </button>
              );
            }
          )}
        </div>

        <label className="relative w-full sm:w-[256px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6f7a6e]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search crop or grade..."
            className="w-full rounded-full border border-[#becabc] bg-white py-2 pl-10 pr-4 text-[13px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
          />
        </label>
      </div>

      {/* Harvest Cards Grid */}
      <section className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="overflow-hidden rounded-[16px] border border-[#becabc] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
          >
            <div className="relative h-[160px] w-full overflow-hidden bg-[#f4f4ef]">
              <img
                src={item.image}
                alt={item.name}
                className={`h-full w-full object-cover ${
                  item.status === "Paused" ? "opacity-75 grayscale-[20%]" : ""
                }`}
              />
              <span
                className={`absolute left-3 top-3 rounded-full px-3 py-0.5 text-[11px] font-semibold shadow-sm ${
                  item.status === "Live"
                    ? "bg-[#c4edc6] text-[#1a1c19]"
                    : item.status === "Low Stock"
                    ? "bg-[#9f3000] text-white"
                    : "bg-[#3f493f] text-white"
                }`}
              >
                {item.status}
              </span>
            </div>

            <div className="p-4 sm:p-5">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-[17px] font-semibold text-[#1a1c19]">
                  {item.name}
                </h2>
                <span className="shrink-0 font-mono-num text-[15px] font-semibold text-[#00652c]">
                  GH₵ {item.priceGhs}
                </span>
              </div>
              <p className="mt-1 text-[12px] text-[#3f493f]">
                {item.grade} • {item.unitLabel} • {item.hub}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#becabc] pt-3.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => adjustHarvestStock(item.id, -1)}
                    aria-label={`Decrease ${item.name} stock`}
                    className="flex size-7 items-center justify-center rounded-full border border-[#becabc] bg-white text-[#1a1c19] hover:bg-[#f4f4ef]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span
                    className={`min-w-[72px] text-center font-mono-num text-[12px] font-semibold sm:min-w-[82px] ${
                      item.status === "Low Stock"
                        ? "text-[#9f3000]"
                        : "text-[#1a1c19]"
                    }`}
                  >
                    {item.stock} {item.unitPlural}
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustHarvestStock(item.id, 1)}
                    aria-label={`Increase ${item.name} stock`}
                    className="flex size-7 items-center justify-center rounded-full border border-[#becabc] bg-white text-[#1a1c19] hover:bg-[#f4f4ef]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleHarvestPause(item.id)}
                  className={`rounded-full px-3.5 py-1 text-[12px] font-semibold transition-colors ${
                    item.status === "Paused"
                      ? "bg-[#00652c] text-white hover:bg-[#005223]"
                      : "border border-[#becabc] bg-white text-[#1a1c19] hover:bg-[#f4f4ef]"
                  }`}
                >
                  {item.status === "Paused" ? "Resume" : "Pause"}
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90dvh] w-full max-w-[440px] overflow-y-auto rounded-[20px] border border-[#becabc] bg-white p-5 shadow-xl sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[20px] font-semibold text-[#1a1c19]">
                Add Harvest Listing
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-1 text-[#3f493f] hover:bg-[#f4f4ef]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAdd} className="mt-4 space-y-4">
              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold">Crop name</span>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Garden Eggs"
                  className="rounded-[10px] border border-[#becabc] px-3 py-2 text-[14px]"
                />
              </label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Grade</span>
                  <input
                    type="text"
                    value={newGrade}
                    onChange={(e) => setNewGrade(e.target.value)}
                    className="rounded-[10px] border border-[#becabc] px-3 py-2 text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Unit</span>
                  <input
                    type="text"
                    value={newUnit}
                    onChange={(e) => setNewUnit(e.target.value)}
                    className="rounded-[10px] border border-[#becabc] px-3 py-2 text-[14px]"
                  />
                </label>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Hub</span>
                  <select
                    value={newHub}
                    onChange={(e) => setNewHub(e.target.value)}
                    className="rounded-[10px] border border-[#becabc] px-2.5 py-2 text-[13px]"
                  >
                    <option>Aburi Hub</option>
                    <option>Nsawam Drop</option>
                    <option>Farm Gate</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Price (GH₵)</span>
                  <input
                    type="number"
                    min={1}
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value) || 1)}
                    className="rounded-[10px] border border-[#becabc] px-3 py-2 font-mono-num text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Stock</span>
                  <input
                    type="number"
                    min={0}
                    value={newStock}
                    onChange={(e) => setNewStock(Number(e.target.value) || 0)}
                    className="rounded-[10px] border border-[#becabc] px-3 py-2 font-mono-num text-[14px]"
                  />
                </label>
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-[#00652c] py-2.5 text-[14px] font-semibold text-white hover:bg-[#005223]"
              >
                Save Harvest Listing
              </button>
            </form>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
