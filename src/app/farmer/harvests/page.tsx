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
    return matchesFilter && matchesSearch;
  });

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
          <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#1a1c19] min-[380px]:text-[30px] sm:text-[38px]">
            Harvests
          </h1>
          <p className="mt-1 text-[14px] text-[#3f493f]">
            Adjust crate counts, update farm-gate prices, or pause listings
            anytime.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00652c] px-5 py-2.5 text-[13px] font-semibold text-white transition-all hover:bg-[#005223] active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" />
          <span>Add harvest</span>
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
                      : "bg-white text-[#1a1c19] hover:bg-[#e4f5ea]"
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
            placeholder="Search crop or hub..."
            className="w-full rounded-full border border-[#becabc] bg-white py-2 pl-10 pr-4 text-[13px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
          />
        </label>
      </div>

      {/* Color-Coded Bento Harvest Cards (Page 12 + Crop Photo Blend) */}
      <section className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const surfaceClass =
            item.status === "Low Stock"
              ? "bg-[#c5430f] text-white"
              : item.status === "Paused"
              ? "bg-[#005223] text-white"
              : "bg-white text-[#1a1c19]";
          const subTextClass =
            item.status === "Live" ? "text-[#3f493f]" : "text-white/80";
          return (
            <article
              key={item.id}
              className={`flex flex-col justify-between overflow-hidden rounded-[24px] p-4 shadow-[0_4px_16px_rgba(13,34,22,0.06)] transition-transform duration-200 hover:-translate-y-1 sm:p-5 ${surfaceClass}`}
            >
              <div>
                <div className="relative h-[160px] w-full overflow-hidden rounded-[18px] bg-[#f4f4ef]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className={`h-full w-full object-cover ${
                      item.status === "Paused" ? "opacity-75 grayscale-[25%]" : ""
                    }`}
                  />
                  <span
                    className={`absolute left-3 top-3 rounded-full px-3 py-0.5 text-[11px] font-semibold shadow-xs ${
                      item.status === "Live"
                        ? "bg-[#c4edc6] text-[#1a1c19]"
                        : item.status === "Low Stock"
                        ? "bg-[#005223] text-white"
                        : "bg-white text-[#1a1c19]"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="mt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-display text-[19px] font-bold">
                      {item.name}
                    </h2>
                    <span
                      className={`shrink-0 font-mono-num text-[15px] font-semibold ${
                        item.status === "Live"
                          ? "text-[#00652c]"
                          : "text-[#c4edc6]"
                      }`}
                    >
                      GH₵ {item.priceGhs}
                    </span>
                  </div>
                  <p className={`mt-1 text-[12px] ${subTextClass}`}>
                    {item.grade} • {item.unitLabel} • {item.hub}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => adjustHarvestStock(item.id, -1)}
                    aria-label={`Decrease ${item.name} stock`}
                    className="flex size-8 items-center justify-center rounded-full bg-white text-[#1a1c19] shadow-xs transition-transform active:scale-95"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[74px] text-center font-mono-num text-[12px] font-semibold">
                    {item.stock} {item.unitPlural}
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustHarvestStock(item.id, 1)}
                    aria-label={`Increase ${item.name} stock`}
                    className="flex size-8 items-center justify-center rounded-full bg-white text-[#1a1c19] shadow-xs transition-transform active:scale-95"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleHarvestPause(item.id)}
                  className={`rounded-full px-4 py-1.5 text-[12px] font-semibold transition-colors ${
                    item.status === "Paused"
                      ? "bg-[#c4edc6] text-[#1a1c19] hover:bg-white"
                      : item.status === "Low Stock"
                      ? "bg-white text-[#1a1c19] hover:bg-[#c4edc6]"
                      : "bg-[#f4f4ef] text-[#1a1c19] hover:bg-[#c4edc6]"
                  }`}
                >
                  {item.status === "Paused" ? "Resume" : "Pause"}
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
          <div className="animate-ag-card-pop max-h-[90dvh] w-full max-w-[440px] overflow-y-auto rounded-[24px] bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[20px] font-bold text-[#1a1c19]">
                Add Harvest Listing
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex size-8 items-center justify-center rounded-full bg-[#f4f4ef] text-[#1a1c19]"
              >
                <X className="h-4 w-4" />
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
                  className="rounded-[12px] border border-[#1a1c19] px-3 py-2 text-[14px]"
                />
              </label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Grade</span>
                  <input
                    type="text"
                    value={newGrade}
                    onChange={(e) => setNewGrade(e.target.value)}
                    className="rounded-[12px] border border-[#1a1c19] px-3 py-2 text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Unit</span>
                  <input
                    type="text"
                    value={newUnit}
                    onChange={(e) => setNewUnit(e.target.value)}
                    className="rounded-[12px] border border-[#1a1c19] px-3 py-2 text-[14px]"
                  />
                </label>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Hub</span>
                  <select
                    value={newHub}
                    onChange={(e) => setNewHub(e.target.value)}
                    className="rounded-[12px] border border-[#1a1c19] px-2.5 py-2 text-[13px]"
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
                    className="rounded-[12px] border border-[#1a1c19] px-3 py-2 font-mono-num text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold">Stock</span>
                  <input
                    type="number"
                    min={0}
                    value={newStock}
                    onChange={(e) => setNewStock(Number(e.target.value) || 0)}
                    className="rounded-[12px] border border-[#1a1c19] px-3 py-2 font-mono-num text-[14px]"
                  />
                </label>
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-[#00652c] py-3 text-[14px] font-semibold text-white hover:bg-[#005223]"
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
