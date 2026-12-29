"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useAgrilink } from "@/components/AgrilinkStore";
import { QuickOrderModal } from "@/components/QuickOrderModal";
import { HarvestItem } from "@/data/agrilink";

type BuyerOrderFilter = "All" | "Confirmed" | "Pending" | "Completed";

export default function BuyerOrdersPage() {
  const { buyerOrders, buyerMarketplace, cancelBuyerOrder } = useAgrilink();
  const [filter, setFilter] = useState<BuyerOrderFilter>("All");
  const [search, setSearch] = useState("");
  const [reorderItem, setReorderItem] = useState<HarvestItem | null>(null);

  const counts = {
    All: buyerOrders.length,
    Confirmed: buyerOrders.filter(
      (o) => o.status === "Ready for Pickup" || o.status === "Confirmed"
    ).length,
    Pending: buyerOrders.filter((o) => o.status === "Pending Approval").length,
    Completed: buyerOrders.filter((o) => o.status === "Completed").length,
  };

  const filtered = buyerOrders.filter((o) => {
    const matchesStatus =
      filter === "All"
        ? true
        : filter === "Confirmed"
        ? o.status === "Ready for Pickup" || o.status === "Confirmed"
        : filter === "Pending"
        ? o.status === "Pending Approval"
        : o.status === "Completed";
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

  return (
    <PortalShell role="buyer">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[26px] font-bold leading-[32px] tracking-[-0.4px] text-[#1a1c19] sm:text-[32px] sm:leading-[38px]">
            My orders
          </h1>
          <p className="mt-1 text-[14px] leading-[20px] text-[#3f493f]">
            Track farmer approvals, active handover PINs, and completed market
            deliveries.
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
        {(["All", "Confirmed", "Pending", "Completed"] as BuyerOrderFilter[]).map(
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
                {status === "Confirmed" ? "Confirmed" : status} ({counts[status]}
                )
              </button>
            );
          }
        )}
      </div>

      {/* Buyer Orders List */}
      <section className="mt-6 divide-y divide-[#becabc] rounded-[16px] border border-[#becabc] bg-white px-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:px-6">
        {filtered.length === 0 ? (
          <p className="py-10 text-center text-[14px] text-[#3f493f]">
            No orders match your filter.
          </p>
        ) : (
          filtered.map((order) => (
            <article
              key={order.id}
              className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-4">
                <img
                  src={order.image}
                  alt={order.produce}
                  className="size-12 shrink-0 rounded-[10px] object-cover"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-[15px] font-semibold text-[#1a1c19]">
                      {order.farmName}
                    </h2>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        order.status === "Ready for Pickup" ||
                        order.status === "Confirmed"
                          ? "bg-[#c4edc6] text-[#496d4d]"
                          : "bg-[#f4f4ef] text-[#3f493f]"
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
                    className={`rounded-full px-3.5 py-1.5 font-mono-num text-[12px] font-semibold ${
                      order.status === "Ready for Pickup"
                        ? "bg-[#00652c] text-white hover:bg-[#005223]"
                        : "border border-[#becabc] bg-white text-[#1a1c19] hover:bg-[#f4f4ef]"
                    }`}
                  >
                    PIN {order.pin}
                  </Link>
                )}

                {order.status === "Pending Approval" && (
                  <button
                    type="button"
                    onClick={() => cancelBuyerOrder(order.id)}
                    className="rounded-full border border-[#becabc] bg-white px-4 py-1.5 text-[12px] font-semibold text-[#1a1c19] hover:bg-[#f4f4ef]"
                  >
                    Cancel
                  </button>
                )}

                {order.status === "Completed" && (
                  <button
                    type="button"
                    onClick={() => handleReorder(order.produce)}
                    className="rounded-full border border-[#00652c] bg-white px-4 py-1.5 text-[12px] font-semibold text-[#00652c] hover:bg-[#e4f5ea]"
                  >
                    Reorder
                  </button>
                )}
              </div>
            </article>
          ))
        )}
      </section>

      <QuickOrderModal
        item={reorderItem}
        onClose={() => setReorderItem(null)}
      />
    </PortalShell>
  );
}
