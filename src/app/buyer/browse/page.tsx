"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ClipboardCheck,
  Eye,
  Heart,
  Search,
  ShieldCheck,
} from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useAgrilink } from "@/components/AgrilinkStore";
import { ListingDetailModal } from "@/components/ListingDetailModal";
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
  const [detailItem, setDetailItem] = useState<HarvestItem | null>(null);
  const [quickOrderItem, setQuickOrderItem] = useState<HarvestItem | null>(
    null
  );

  const activeOrderCount = buyerOrders.filter(
    (o) => o.status === "Ready for Pickup" || o.status === "Confirmed"
  ).length;

  const filtered = buyerMarketplace.filter((item) => {
    if (item.status === "Paused") return false;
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
          <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.08em] text-[#496d4d]">
            EXPLORE • BOOK • PICK UP
          </span>
          <h1 className="mt-1 font-display text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#1a1c19] min-[380px]:text-[30px] sm:text-[38px]">
            Produce Market
          </h1>
        </div>

        <Link
          href="/buyer/orders"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00652c] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
        >
          <ClipboardCheck className="h-4 w-4 text-[#c4edc6]" />
          <span>My Orders ({activeOrderCount})</span>
        </Link>
      </div>

      {/* Z.Events Page 9 Hero Bento Showcase in Agrilink Colors */}
      <section className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-[24px] bg-[#00652c] p-5 text-white sm:p-7 lg:col-span-8">
          <span className="inline-flex w-fit items-center rounded-full bg-[#005223] px-3 py-1 font-mono-num text-[10px] font-semibold uppercase tracking-[0.08em] text-[#c4edc6]">
            AGRILINK LIVE
          </span>
          <div className="mt-5 sm:mt-6">
            <h2 className="font-display text-[24px] font-extrabold leading-[1.06] tracking-[-0.02em] text-white min-[380px]:text-[28px] sm:text-[38px]">
              DISCOVER
              <br />
              <span className="text-[#c4edc6]">FRESH HARVESTS.</span>
            </h2>
            <p className="mt-2 max-w-[440px] text-[13px] text-[#d3ffd5]">
              Standardized crates, verified farm ratings, and live regional
              windows in one place.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          <div className="flex flex-col justify-between rounded-[22px] bg-[#c4edc6] p-5 text-[#1a1c19]">
            <span className="font-mono-num text-[10px] font-semibold uppercase tracking-[0.08em] text-[#00652c]">
              THIS WEEK
            </span>
            <div>
              <p className="mt-2 font-mono-num text-[30px] font-bold leading-none">
                {buyerMarketplace.length}
              </p>
              <p className="mt-1 text-[12px] font-medium text-[#3f493f]">
                verified lots near you
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[22px] bg-[#c5430f] p-5 text-white">
            <span className="font-mono-num text-[10px] font-semibold uppercase tracking-[0.08em] text-[#fff1ed]">
              COLLECTION HUBS
            </span>
            <div>
              <p className="mt-2 font-mono-num text-[30px] font-bold leading-none">
                3
              </p>
              <p className="mt-1 text-[12px] text-[#fff1ed]">
                Aburi, Ejisu &amp; Kumasi
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter Row */}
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
                    : "bg-white text-[#1a1c19] hover:bg-[#e4f5ea]"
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
                : "bg-white text-[#1a1c19] hover:bg-[#e4f5ea]"
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 ${
                filter === "Saved" ? "fill-[#c4edc6] text-[#c4edc6]" : "text-[#c5430f]"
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

      {/* Marketplace Cards */}
      <section className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.length === 0 ? (
          <div className="col-span-full rounded-[22px] bg-white py-10 text-center text-[14px] text-[#3f493f] shadow-xs">
            No produce listings match your current filters.
          </div>
        ) : (
          filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between overflow-hidden rounded-[24px] bg-white p-4 shadow-[0_4px_16px_rgba(13,34,22,0.05)] transition-transform duration-200 hover:-translate-y-1 sm:p-5"
            >
              <div>
                <div className="relative h-[180px] w-full overflow-hidden rounded-[18px] bg-[#f4f4ef]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                  <span
                    className={`absolute left-3 top-3 rounded-full px-3 py-0.5 font-mono-num text-[11px] font-semibold shadow-xs ${
                      item.stock <= 8
                        ? "bg-[#c5430f] text-white"
                        : "bg-[#c4edc6] text-[#1a1c19]"
                    }`}
                  >
                    {item.stock} {item.unitPlural}
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleMarketplaceLike(item.id)}
                    aria-label={`Like ${item.name}`}
                    className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white/95 shadow-xs transition-transform hover:scale-105"
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        item.liked
                          ? "fill-[#c5430f] text-[#c5430f]"
                          : "text-[#3f493f]"
                      }`}
                    />
                  </button>
                </div>

                <div className="mt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-display text-[18px] font-bold text-[#1a1c19]">
                      {item.name}
                    </h2>
                    <span className="shrink-0 rounded-full bg-[#e4f5ea] px-2.5 py-0.5 font-mono-num text-[13px] font-semibold text-[#00652c]">
                      GH₵ {item.priceGhs}
                    </span>
                  </div>
                  <p className="mt-1 flex flex-wrap items-center gap-1.5 text-[12px] font-medium text-[#3f493f]">
                    <span>{item.farm}</span>
                    {item.verified && (
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-[#e4f5ea] px-2 py-0.5 text-[10px] font-semibold text-[#00652c]">
                        <ShieldCheck className="h-3 w-3" />
                        Verified
                      </span>
                    )}
                    <span>• {item.rating} ★</span>
                  </p>
                  <p className="mt-1 text-[12px] text-[#6f7a6e]">
                    {item.unitLabel} • {item.hub} • {item.pickupSlot}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => setDetailItem(item)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#becabc] bg-white px-3.5 py-2.5 text-[12px] font-semibold text-[#1a1c19] transition-colors hover:bg-[#e4f5ea]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Details</span>
                </button>
                <button
                  type="button"
                  onClick={() => setQuickOrderItem(item)}
                  className="flex-1 rounded-full bg-[#00652c] py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
                >
                  Quick order
                </button>
              </div>
            </article>
          ))
        )}
      </section>

      <ListingDetailModal
        item={detailItem}
        onClose={() => setDetailItem(null)}
        onOrder={(item) => setQuickOrderItem(item)}
      />

      <QuickOrderModal
        item={quickOrderItem}
        onClose={() => setQuickOrderItem(null)}
      />
    </PortalShell>
  );
}
