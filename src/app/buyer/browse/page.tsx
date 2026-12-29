"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ClipboardCheck, Heart, Search } from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useAgrilink } from "@/components/AgrilinkStore";
import { QuickOrderModal } from "@/components/QuickOrderModal";
import { HarvestItem } from "@/data/agrilink";

type MarketplaceFilter =
  | "All"
  | "Vegetables"
  | "Plantains & Tubers"
  | "Peppers & Spices"
  | "Saved";

export default function BuyerBrowsePage() {
  const { buyerMarketplace, buyerOrders, toggleMarketplaceLike } =
    useAgrilink();
  const [filter, setFilter] = useState<MarketplaceFilter>("All");
  const [search, setSearch] = useState("");
  const [quickOrderItem, setQuickOrderItem] = useState<HarvestItem | null>(
    null
  );

  const activeOrderCount = buyerOrders.filter(
    (o) => o.status === "Ready for Pickup" || o.status === "Confirmed"
  ).length;

  const filtered = buyerMarketplace.filter((item) => {
    const matchesFilter =
      filter === "All"
        ? true
        : filter === "Saved"
        ? Boolean(item.liked)
        : filter === "Vegetables"
        ? item.category === "Vegetables" || item.category === "Leafy Greens"
        : item.category === filter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.farm.toLowerCase().includes(q) ||
      item.hub.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  return (
    <PortalShell role="buyer">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[26px] font-bold leading-[32px] tracking-[-0.4px] text-[#1a1c19] sm:text-[32px] sm:leading-[38px]">
            Browse produce
          </h1>
          <p className="mt-1 text-[14px] leading-[20px] text-[#3f493f]">
            Compare standardized crates, farm ratings, and collection windows
            across regional hubs.
          </p>
        </div>

        <Link
          href="/buyer/orders"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00652c] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
        >
          <ClipboardCheck className="h-4 w-4" />
          <span>My Orders ({activeOrderCount})</span>
        </Link>
      </div>

      {/* Category Filters & Search Bar */}
      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div
          role="group"
          aria-label="Filter produce by category"
          className="flex flex-wrap gap-2"
        >
          {(
            [
              "All",
              "Vegetables",
              "Plantains & Tubers",
              "Peppers & Spices",
            ] as MarketplaceFilter[]
          ).map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                  active
                    ? "bg-[#00652c] text-white"
                    : "border border-[#becabc] bg-white text-[#1a1c19] hover:bg-[#f4f4ef]"
                }`}
              >
                {cat}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setFilter("Saved")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
              filter === "Saved"
                ? "bg-[#00652c] text-white"
                : "border border-[#becabc] bg-white text-[#1a1c19] hover:bg-[#f4f4ef]"
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 ${
                filter === "Saved" ? "fill-white" : "text-[#9f3000]"
              }`}
            />
            <span>Saved</span>
          </button>
        </div>

        <label className="relative w-full sm:w-[256px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6f7a6e]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search crop, farm, or hub..."
            className="w-full rounded-full border border-[#becabc] bg-white py-2 pl-10 pr-4 text-[13px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
          />
        </label>
      </div>

      {/* Available Produce Listings */}
      <section className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.length === 0 ? (
          <p className="col-span-full rounded-[16px] border border-[#becabc] bg-white py-10 text-center text-[14px] text-[#3f493f]">
            No produce listings match your current filters.
          </p>
        ) : (
          filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between overflow-hidden rounded-[16px] border border-[#becabc] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
            >
              <div>
                <div className="relative h-[192px] w-full overflow-hidden bg-[#f4f4ef]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                  <span
                    className={`absolute left-3 top-3 rounded-full px-3 py-0.5 font-mono-num text-[11px] font-semibold shadow-sm ${
                      item.stock <= 8
                        ? "bg-[#9f3000] text-white"
                        : "bg-[#c4edc6] text-[#1a1c19]"
                    }`}
                  >
                    {item.stock} {item.unitPlural}
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleMarketplaceLike(item.id)}
                    aria-label={`Like ${item.name}`}
                    className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white/95 shadow-sm transition-transform hover:scale-105"
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        item.liked
                          ? "fill-[#9f3000] text-[#9f3000]"
                          : "text-[#3f493f]"
                      }`}
                    />
                  </button>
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
                    {item.farm} • {item.rating} ★
                  </p>
                  <p className="mt-1 text-[12px] text-[#3f493f]">
                    {item.unitLabel} • {item.hub} • {item.pickupSlot}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 sm:px-5 sm:pb-5">
                <button
                  type="button"
                  onClick={() => setQuickOrderItem(item)}
                  className="w-full rounded-full bg-[#00652c] py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
                >
                  Quick Order
                </button>
              </div>
            </article>
          ))
        )}
      </section>

      <QuickOrderModal
        item={quickOrderItem}
        onClose={() => setQuickOrderItem(null)}
      />
    </PortalShell>
  );
}
