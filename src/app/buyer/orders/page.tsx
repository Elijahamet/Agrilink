"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Lock, MapPin, Phone, Search, Star, X } from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useAgrilink } from "@/components/AgrilinkStore";
import { QuickOrderModal } from "@/components/QuickOrderModal";
import { BuyerOrderItem, HarvestItem } from "@/data/agrilink";

type BuyerOrderFilter =
  | "All"
  | "Confirmed"
  | "Pending"
  | "Completed"
  | "Declined";

export default function BuyerOrdersPage() {
  const {
    buyerOrders,
    buyerMarketplace,
    cancelBuyerOrder,
    submitBuyerReview,
  } = useAgrilink();
  const [filter, setFilter] = useState<BuyerOrderFilter>("All");
  const [search, setSearch] = useState("");
  const [reorderItem, setReorderItem] = useState<HarvestItem | null>(null);
  const [reviewOrder, setReviewOrder] = useState<BuyerOrderItem | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  const counts = {
    All: buyerOrders.length,
    Confirmed: buyerOrders.filter(
      (o) => o.status === "Ready for Pickup" || o.status === "Confirmed"
    ).length,
    Pending: buyerOrders.filter((o) => o.status === "Pending Approval").length,
    Completed: buyerOrders.filter((o) => o.status === "Completed").length,
    Declined: buyerOrders.filter((o) => o.status === "Declined").length,
  };

  const filtered = buyerOrders.filter((o) => {
    const matchesStatus =
      filter === "All"
        ? true
        : filter === "Confirmed"
        ? o.status === "Ready for Pickup" || o.status === "Confirmed"
        : filter === "Pending"
        ? o.status === "Pending Approval"
        : o.status === filter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      o.farmName.toLowerCase().includes(q) ||
      o.produce.toLowerCase().includes(q) ||
      o.orderCode.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const handleReorder = (produceName: string) => {
    const match =
      buyerMarketplace.find((m) => m.name === produceName) ||
      buyerMarketplace[0];
    setReorderItem(match);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewOrder || !reviewComment.trim()) return;
    submitBuyerReview({
      orderId: reviewOrder.id,
      harvestId:
        reviewOrder.harvestId ||
        buyerMarketplace.find((m) => m.name === reviewOrder.produce)?.id ||
        "h-tomatoes",
      farmName: reviewOrder.farmName,
      produce: reviewOrder.produce,
      rating: reviewRating,
      comment: reviewComment,
    });
    setReviewComment("");
    setReviewOrder(null);
  };

  return (
    <PortalShell role="buyer">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#1a1c19] min-[380px]:text-[30px] sm:text-[38px]">
            My Orders
          </h1>
          <p className="mt-1 text-[14px] text-[#3f493f]">
            Track farmer responses, unlock farm contact details upon
            confirmation, and rate completed deliveries.
          </p>
        </div>

        <label className="relative w-full sm:w-[288px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6f7a6e]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search farm, crop, or order #..."
            className="w-full rounded-full border border-[#becabc] bg-white py-2.5 pl-10 pr-4 text-[13px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
          />
        </label>
      </div>

      {/* Filter Pills */}
      <div
        role="group"
        aria-label="Filter orders by status"
        className="mt-6 flex flex-wrap gap-2"
      >
        {(
          [
            "All",
            "Confirmed",
            "Pending",
            "Completed",
            "Declined",
          ] as BuyerOrderFilter[]
        ).map((status) => {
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
        })}
      </div>

      {/* Orders List */}
      <section className="mt-6 space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-[20px] bg-white py-10 text-center text-[14px] text-[#3f493f] shadow-xs">
            No orders match your filter.
          </div>
        ) : (
          filtered.map((order) => {
            const contactUnlocked =
              order.status === "Ready for Pickup" ||
              order.status === "Confirmed" ||
              order.status === "Completed";
            return (
              <article
                key={order.id}
                className="flex flex-col justify-between gap-4 rounded-[20px] bg-white p-4 shadow-[0_2px_10px_rgba(13,34,22,0.04)] sm:flex-row sm:items-center sm:px-6 sm:py-4"
              >
                <div className="flex items-start gap-3.5">
                  <img
                    src={order.image}
                    alt={order.produce}
                    className="size-12 shrink-0 rounded-[12px] object-cover"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-[15px] font-bold text-[#1a1c19]">
                        {order.farmName}
                      </h2>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          order.status === "Ready for Pickup" ||
                          order.status === "Confirmed"
                            ? "bg-[#c4edc6] text-[#1a1c19]"
                            : order.status === "Pending Approval"
                            ? "bg-[#c5430f] text-white"
                            : order.status === "Declined"
                            ? "bg-[#fff1ed] text-[#9f3000]"
                            : "bg-[#b2e7d2] text-[#1a1c19]"
                        }`}
                      >
                        {order.status}
                      </span>
                      <span className="font-mono-num text-[11px] text-[#6f7a6e]">
                        {order.orderCode}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[13px] text-[#3f493f]">
                      {order.quantityLabel} • {order.pickupWindow} • {order.hub}
                    </p>

                    {order.farmerFeedback && (
                      <p className="mt-1 text-[12px] font-medium text-[#496d4d]">
                        Farmer note: &ldquo;{order.farmerFeedback}&rdquo;
                      </p>
                    )}

                    {/* Contact Privacy Protection */}
                    {contactUnlocked ? (
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] font-medium text-[#00652c]">
                        {order.farmerPhone && (
                          <span className="inline-flex items-center gap-1 font-mono-num">
                            <Phone className="h-3 w-3" />
                            {order.farmerPhone}
                          </span>
                        )}
                        {order.farmerLandmark && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {order.farmerLandmark}
                          </span>
                        )}
                      </div>
                    ) : (
                      <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-[#6f7a6e]">
                        <Lock className="h-3 w-3" />
                        <span>
                          Contact &amp; pickup coordinates hidden until farmer
                          confirms
                        </span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                  <span className="font-mono-num text-[15px] font-semibold text-[#1a1c19]">
                    GH₵ {order.amountGhs.toLocaleString()}
                  </span>

                  {(order.status === "Ready for Pickup" ||
                    order.status === "Confirmed") && (
                    <Link
                      href="/buyer/pickups"
                      className={`rounded-full px-4 py-1.5 font-mono-num text-[12px] font-semibold ${
                        order.status === "Ready for Pickup"
                          ? "bg-[#00652c] text-white hover:bg-[#005223]"
                          : "bg-[#f4f4ef] text-[#00652c] hover:bg-[#c4edc6]"
                      }`}
                    >
                      PIN {order.pin}
                    </Link>
                  )}

                  {order.status === "Pending Approval" && (
                    <button
                      type="button"
                      onClick={() => cancelBuyerOrder(order.id)}
                      className="rounded-full bg-[#f4f4ef] px-4 py-1.5 text-[12px] font-semibold text-[#1a1c19] hover:bg-[#fff1ed]"
                    >
                      Cancel
                    </button>
                  )}

                  {order.status === "Completed" && (
                    <div className="flex items-center gap-2">
                      {!order.reviewed && (
                        <button
                          type="button"
                          onClick={() => {
                            setReviewOrder(order);
                            setReviewRating(5);
                            setReviewComment("");
                          }}
                          className="inline-flex items-center gap-1 rounded-full border border-[#00652c] bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#00652c] hover:bg-[#e4f5ea]"
                        >
                          <Star className="h-3.5 w-3.5" />
                          <span>Rate farm</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleReorder(order.produce)}
                        className="rounded-full bg-[#00652c] px-4 py-1.5 text-[12px] font-semibold text-white hover:bg-[#005223]"
                      >
                        Reorder
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })
        )}
      </section>

      <QuickOrderModal
        item={reorderItem}
        onClose={() => setReorderItem(null)}
      />

      {/* Submit Rating & Review Modal */}
      {reviewOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
          <div className="animate-ag-card-pop w-full max-w-[440px] rounded-[24px] bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[20px] font-bold text-[#1a1c19]">
                Rate Completed Order
              </h2>
              <button
                type="button"
                onClick={() => setReviewOrder(null)}
                className="flex size-8 items-center justify-center rounded-full bg-[#f4f4ef]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1.5 text-[13px] text-[#3f493f]">
              {reviewOrder.farmName} • {reviewOrder.produce}
            </p>
            <form onSubmit={handleReviewSubmit} className="mt-4 space-y-4">
              <div>
                <span className="block text-[12px] font-semibold text-[#1a1c19]">
                  Rating (1–5 stars)
                </span>
                <div className="mt-2 flex gap-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setReviewRating(num)}
                      className={`flex size-10 items-center justify-center rounded-full border font-mono-num text-[14px] font-bold transition-colors ${
                        reviewRating >= num
                          ? "border-[#c5430f] bg-[#c5430f] text-white"
                          : "border-[#becabc] bg-[#f4f4ef] text-[#3f493f]"
                      }`}
                    >
                      {num}★
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-[12px] font-semibold text-[#1a1c19]">
                  Review comment
                </span>
                <textarea
                  rows={3}
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share feedback on produce freshness, weight accuracy, and handover speed..."
                  className="rounded-[12px] border border-[#1a1c19] p-3 text-[13px] text-[#1a1c19]"
                />
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-[#00652c] py-3 text-[14px] font-semibold text-white hover:bg-[#005223]"
              >
                Publish Buyer Review
              </button>
            </form>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
