"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Eye,
  Heart,
  Lock,
  Search,
  ShieldCheck,
  ShoppingBag,
  X,
} from "lucide-react";
import { useAgrilink } from "@/components/AgrilinkStore";
import { ListingDetailModal } from "@/components/ListingDetailModal";
import { QuickOrderModal } from "@/components/QuickOrderModal";
import { HarvestItem } from "@/data/agrilink";

type PublicFilter =
  | "All"
  | "Vegetables"
  | "Plantains & Tubers"
  | "Peppers & Spices"
  | "Leafy Greens";

export default function PublicProducePage() {
  const { authRole, buyerMarketplace, toggleMarketplaceLike } = useAgrilink();
  const [filter, setFilter] = useState<PublicFilter>("All");
  const [search, setSearch] = useState("");
  const [detailItem, setDetailItem] = useState<HarvestItem | null>(null);
  const [gatedItem, setGatedItem] = useState<HarvestItem | null>(null);
  const [quickOrderItem, setQuickOrderItem] = useState<HarvestItem | null>(
    null
  );

  const isSignedIn = authRole !== null;
  const isBuyer = authRole === "buyer";

  const filtered = buyerMarketplace.filter((item) => {
    if (item.status === "Paused") return false;
    const matchesFilter = filter === "All" || item.category === filter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.farm.toLowerCase().includes(q) ||
      item.hub.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  const handleTransactionAttempt = (item: HarvestItem) => {
    if (!isBuyer) {
      setGatedItem(item);
      return;
    }
    setQuickOrderItem(item);
  };

  const handleBookmarkAttempt = (item: HarvestItem) => {
    if (!isBuyer) {
      setGatedItem(item);
      return;
    }
    toggleMarketplaceLike(item.id);
  };

  return (
    <div className="min-h-screen w-full bg-[#f4f4ef] text-[#1a1c19]">
      {/* Standalone Top Header — NO Workspace Sidebar */}
      <header className="sticky top-0 z-30 border-b border-[#becabc]/60 bg-[#f4f4ef]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[64px] max-w-[1280px] items-center justify-between gap-2 px-4 sm:h-[76px] sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex shrink-0 items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-[10px] bg-[#00652c] sm:size-9">
                <img
                  src="/assets/figma/99c2f18bc8660db2.svg"
                  alt="Agrilink"
                  width={18}
                  height={18}
                  className="h-4.5 w-4.5"
                />
              </div>
              <span className="font-display text-[18px] font-bold tracking-[-0.02em] text-[#1a1c19] sm:text-[21px]">
                Agrilink<span className="text-[#00652c]">.</span>
              </span>
            </Link>

            <Link
              href="/"
              className="hidden items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-[#3f493f] transition-colors hover:bg-[#e4f5ea] sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Home</span>
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {isSignedIn && authRole ? (
              <Link
                href={`/${authRole}`}
                className="rounded-full bg-[#00652c] px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#005223] sm:px-5 sm:text-[13px]"
              >
                Open Workspace
              </Link>
            ) : (
              <>
                <Link
                  href="/login?role=buyer"
                  className="rounded-full px-3.5 py-2 text-[12px] font-semibold text-[#1a1c19] transition-colors hover:bg-white sm:px-4 sm:text-[13px]"
                >
                  Log in
                </Link>
                <Link
                  href="/signup?role=buyer"
                  className="rounded-full bg-[#00652c] px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#005223] sm:px-5 sm:text-[13px]"
                >
                  Create account
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Only the Produce Listings (No Side Navigation Bar) */}
      <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 sm:py-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Link
              href="/"
              className="mb-3 inline-flex items-center gap-1 text-[12px] font-semibold text-[#00652c] hover:underline sm:hidden"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </Link>
            <h1 className="font-display text-[30px] font-extrabold leading-tight tracking-[-0.03em] text-[#1a1c19] sm:text-[44px]">
              Produce Market
            </h1>
            <p className="mt-1.5 max-w-[600px] text-[14px] leading-[21px] text-[#3f493f] sm:text-[15px]">
              Compare standardized crates, farm ratings, and live regional
              harvest pricing.{" "}
              {!isSignedIn &&
                "View-only mode — create a free account before reserving crates or paying."}
            </p>
          </div>
        </div>

        {/* Guest View-Only Notice Banner */}
        {!isSignedIn && (
          <div className="mt-5 flex flex-col justify-between gap-3 rounded-[20px] bg-[#c4edc6] p-4 text-[#1a1c19] sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-start gap-3 sm:items-center">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#00652c] text-white">
                <Lock className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[14px] font-bold text-[#1a1c19]">
                  View-only produce browsing
                </p>
                <p className="text-[12px] text-[#3f493f]">
                  Sign up for free to reserve crates, generate 4-digit pickup
                  PINs, and pay via MoMo.
                </p>
              </div>
            </div>
            <Link
              href="/signup?role=buyer"
              className="shrink-0 rounded-full bg-[#00652c] px-5 py-2 text-center text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
            >
              Create free account
            </Link>
          </div>
        )}

        {/* Filters & Search */}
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
                "Leafy Greens",
              ] as PublicFilter[]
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
          </div>

          <label className="relative w-full sm:w-[270px]">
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

        {/* Produce Cards */}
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
                  <div className="relative h-[196px] w-full overflow-hidden rounded-[18px] bg-[#f4f4ef]">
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
                      onClick={() => handleBookmarkAttempt(item)}
                      aria-label={
                        isBuyer
                          ? `Save ${item.name}`
                          : `Buyer account required to save ${item.name}`
                      }
                      className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white/95 shadow-xs transition-transform hover:scale-105"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          isBuyer && item.liked
                            ? "fill-[#c5430f] text-[#c5430f]"
                            : "text-[#3f493f]"
                        }`}
                      />
                    </button>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <h2 className="font-display text-[19px] font-bold text-[#1a1c19]">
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

                  {isBuyer ? (
                    <button
                      type="button"
                      onClick={() => handleTransactionAttempt(item)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#00652c] py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      <span>Order crates</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleTransactionAttempt(item)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#becabc] bg-[#f4f4ef] px-3 py-2.5 text-[12px] font-semibold text-[#1a1c19] transition-colors hover:bg-[#c4edc6]"
                    >
                      <Lock className="h-3.5 w-3.5 text-[#00652c]" />
                      <span>
                        {isSignedIn ? "Buyer account only" : "Create account to order"}
                      </span>
                    </button>
                  )}
                </div>
              </article>
            ))
          )}
        </section>
      </main>

      {/* Account Required Gate Modal (shown to guests attempting any transaction) */}
      {gatedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
          <div className="animate-ag-card-pop max-h-[90dvh] w-full max-w-[420px] overflow-y-auto rounded-[24px] bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={gatedItem.image}
                  alt={gatedItem.name}
                  className="size-12 rounded-[12px] object-cover"
                />
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#c4edc6] px-2.5 py-0.5 text-[10px] font-bold text-[#00652c]">
                    <Lock className="h-3 w-3" />
                    Account Required
                  </span>
                  <h3 className="mt-1 font-display text-[19px] font-bold text-[#1a1c19]">
                    {gatedItem.name}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setGatedItem(null)}
                className="flex size-8 items-center justify-center rounded-full bg-[#f4f4ef] text-[#1a1c19] hover:bg-[#c4edc6]"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-[14px] leading-[21px] text-[#3f493f]">
              {isSignedIn
                ? "Orders can only be placed from a dedicated Buyer account. Log out first if you want to create or log into a buyer account."
                : "You can browse all harvest listings and prices freely, but you need a buyer account before submitting order requests or reserving pickup slots."}
            </p>

            <div className="mt-4 rounded-[14px] bg-[#f4f4ef] p-3.5 text-[12px] text-[#3f493f]">
              <p className="font-semibold text-[#1a1c19]">
                {gatedItem.farm} • {gatedItem.hub}
              </p>
              <p className="mt-0.5 font-mono-num text-[#00652c]">
                GH₵ {gatedItem.priceGhs} / {gatedItem.unitLabel}
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              {isSignedIn && authRole ? (
                <Link
                  href={`/${authRole}`}
                  className="w-full rounded-full bg-[#00652c] py-3 text-center text-[14px] font-semibold text-white transition-colors hover:bg-[#005223]"
                >
                  Return to Workspace
                </Link>
              ) : (
                <>
                  <Link
                    href="/signup?role=buyer"
                    className="w-full rounded-full bg-[#00652c] py-3 text-center text-[14px] font-semibold text-white transition-colors hover:bg-[#005223]"
                  >
                    Create free account
                  </Link>
                  <Link
                    href="/login?role=buyer"
                    className="w-full rounded-full border border-[#1a1c19] bg-white py-2.5 text-center text-[13px] font-semibold text-[#1a1c19] hover:bg-[#e4f5ea]"
                  >
                    I already have an account · Log in
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Listing Detail Modal (Specs, Price Trend, Weather, Reviews & Reporting) */}
      <ListingDetailModal
        item={detailItem}
        isGuest={!isBuyer}
        onClose={() => setDetailItem(null)}
        onOrder={(item) => handleTransactionAttempt(item)}
      />

      {/* Authenticated Transaction Modal */}
      {isBuyer && (
        <QuickOrderModal
          item={quickOrderItem}
          onClose={() => setQuickOrderItem(null)}
        />
      )}
    </div>
  );
}
