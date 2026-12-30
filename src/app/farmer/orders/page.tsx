"use client";

import React, { useState } from "react";
import { Search, X } from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useAgrilink } from "@/components/AgrilinkStore";
import { FarmerOrderItem } from "@/data/agrilink";

type OrderFilter = "All" | FarmerOrderItem["status"];

export default function FarmerOrdersPage() {
  const { farmerOrders, updateFarmerOrderStatus } = useAgrilink();
  const [filter, setFilter] = useState<OrderFilter>("All");
  const [search, setSearch] = useState("");
  const [respondingOrder, setRespondingOrder] = useState<{
    order: FarmerOrderItem;
    action: "Confirmed" | "Declined";
  } | null>(null);
  const [feedbackNote, setFeedbackNote] = useState("");

  const counts = {
    All: farmerOrders.length,
    Pending: farmerOrders.filter((o) => o.status === "Pending").length,
    Confirmed: farmerOrders.filter((o) => o.status === "Confirmed").length,
    Completed: farmerOrders.filter((o) => o.status === "Completed").length,
    Declined: farmerOrders.filter((o) => o.status === "Declined").length,
  };

  const filtered = farmerOrders.filter((order) => {
    const matchesStatus = filter === "All" || order.status === filter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      order.buyerName.toLowerCase().includes(q) ||
      order.produce.toLowerCase().includes(q) ||
      order.hub.toLowerCase().includes(q) ||
      (order.orderCode || "").toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const openResponseModal = (
    order: FarmerOrderItem,
    action: "Confirmed" | "Declined"
  ) => {
    setRespondingOrder({ order, action });
    setFeedbackNote(
      action === "Confirmed"
        ? `Ready at ${order.hub} for ${order.scheduleLabel}.`
        : "Requested lot not available for this window."
    );
  };

  const handleSubmitResponse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!respondingOrder) return;
    updateFarmerOrderStatus(
      respondingOrder.order.id,
      respondingOrder.action,
      feedbackNote.trim() || undefined
    );
    setRespondingOrder(null);
    setFeedbackNote("");
  };

  return (
    <PortalShell role="farmer">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#1a1c19] min-[380px]:text-[30px] sm:text-[38px]">
            My Orders
          </h1>
          <p className="mt-1 text-[14px] text-[#3f493f]">
            Review incoming buyer order requests, add confirmation feedback,
            and complete pickups.
          </p>
        </div>

        <label className="relative w-full sm:w-[270px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6f7a6e]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search buyer, crop, or #..."
            className="w-full rounded-full border border-[#becabc] bg-white py-2.5 pl-10 pr-4 text-[13px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
          />
        </label>
      </div>

      {/* Status Filter Pills */}
      <div
        role="group"
        aria-label="Filter orders by status"
        className="mt-6 flex flex-wrap gap-2"
      >
        {(
          [
            "All",
            "Pending",
            "Confirmed",
            "Completed",
            "Declined",
          ] as OrderFilter[]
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
            No orders match your current filter.
          </div>
        ) : (
          filtered.map((order) => (
            <article
              key={order.id}
              className="flex flex-col justify-between gap-4 rounded-[20px] bg-white p-4 shadow-[0_2px_10px_rgba(13,34,22,0.04)] sm:flex-row sm:items-center sm:px-6 sm:py-4"
            >
              <div className="flex items-center gap-3.5">
                <img
                  src={order.image}
                  alt={order.produce}
                  className="size-12 shrink-0 rounded-[12px] object-cover"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-[15px] font-bold text-[#1a1c19]">
                      {order.buyerName}
                    </h2>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        order.status === "Confirmed"
                          ? "bg-[#c4edc6] text-[#1a1c19]"
                          : order.status === "Pending"
                          ? "bg-[#c5430f] text-white"
                          : order.status === "Declined"
                          ? "bg-[#fff1ed] text-[#9f3000]"
                          : "bg-[#b2e7d2] text-[#1a1c19]"
                      }`}
                    >
                      {order.status}
                    </span>
                    {order.orderCode && (
                      <span className="font-mono-num text-[11px] text-[#6f7a6e]">
                        {order.orderCode}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[13px] text-[#3f493f]">
                    {order.quantityLabel} {order.produce} •{" "}
                    {order.scheduleLabel} • {order.hub}
                  </p>
                  {order.feedbackNote && (
                    <p className="mt-1 text-[12px] font-medium text-[#496d4d]">
                      Note: &ldquo;{order.feedbackNote}&rdquo;
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                <span className="font-mono-num text-[15px] font-semibold text-[#1a1c19]">
                  GH₵ {order.amountGhs.toLocaleString()}
                </span>

                {order.status === "Pending" && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openResponseModal(order, "Declined")}
                      className="rounded-full bg-[#fff1ed] px-4 py-1.5 text-[12px] font-semibold text-[#c5430f] hover:bg-[#c5430f] hover:text-white"
                    >
                      Decline
                    </button>
                    <button
                      type="button"
                      onClick={() => openResponseModal(order, "Confirmed")}
                      className="rounded-full bg-[#00652c] px-4 py-1.5 text-[12px] font-semibold text-white hover:bg-[#005223]"
                    >
                      Confirm
                    </button>
                  </div>
                )}

                {order.status === "Confirmed" && (
                  <button
                    type="button"
                    onClick={() =>
                      updateFarmerOrderStatus(
                        order.id,
                        "Completed",
                        "Handover completed at hub."
                      )
                    }
                    className="rounded-full border border-[#1a1c19] bg-white px-4 py-1.5 text-[12px] font-semibold text-[#1a1c19] hover:bg-[#e4f5ea]"
                  >
                    Mark Completed
                  </button>
                )}

                {order.status === "Completed" && (
                  <span className="rounded-full bg-[#c4edc6] px-3 py-1 text-[11px] font-semibold text-[#00652c]">
                    {order.paidNote || "Completed"}
                  </span>
                )}
              </div>
            </article>
          ))
        )}
      </section>

      {/* Confirm / Decline with Feedback Modal */}
      {respondingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
          <div className="animate-ag-card-pop w-full max-w-[440px] rounded-[24px] bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[20px] font-bold text-[#1a1c19]">
                {respondingOrder.action === "Confirmed"
                  ? "Confirm Order Request"
                  : "Decline Order Request"}
              </h2>
              <button
                type="button"
                onClick={() => setRespondingOrder(null)}
                className="flex size-8 items-center justify-center rounded-full bg-[#f4f4ef]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-[13px] text-[#3f493f]">
              {respondingOrder.order.buyerName} •{" "}
              {respondingOrder.order.quantityLabel}{" "}
              {respondingOrder.order.produce}
            </p>
            <form onSubmit={handleSubmitResponse} className="mt-4 space-y-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-[12px] font-semibold text-[#1a1c19]">
                  Feedback for buyer
                </span>
                <textarea
                  rows={3}
                  value={feedbackNote}
                  onChange={(e) => setFeedbackNote(e.target.value)}
                  className="rounded-[12px] border border-[#1a1c19] p-3 text-[13px] text-[#1a1c19]"
                />
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setRespondingOrder(null)}
                  className="flex-1 rounded-full border border-[#becabc] py-2.5 text-[13px] font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`flex-1 rounded-full py-2.5 text-[13px] font-semibold text-white ${
                    respondingOrder.action === "Confirmed"
                      ? "bg-[#00652c] hover:bg-[#005223]"
                      : "bg-[#c5430f] hover:bg-[#9f3000]"
                  }`}
                >
                  {respondingOrder.action === "Confirmed"
                    ? "Send Confirmation"
                    : "Send Decline"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
