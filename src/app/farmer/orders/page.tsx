"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useAgrilink } from "@/components/AgrilinkStore";
import { FarmerOrderItem } from "@/data/agrilink";

type OrderFilter = "All" | FarmerOrderItem["status"];

export default function FarmerOrdersPage() {
  const { farmerOrders, updateFarmerOrderStatus } = useAgrilink();
  const [filter, setFilter] = useState<OrderFilter>("All");
  const [search, setSearch] = useState("");

  const counts = {
    All: farmerOrders.length,
    Pending: farmerOrders.filter((o) => o.status === "Pending").length,
    Confirmed: farmerOrders.filter((o) => o.status === "Confirmed").length,
    Completed: farmerOrders.filter((o) => o.status === "Completed").length,
  };

  const filtered = farmerOrders.filter((order) => {
    const matchesStatus = filter === "All" || order.status === filter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      order.buyerName.toLowerCase().includes(q) ||
      order.produce.toLowerCase().includes(q) ||
      order.hub.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <PortalShell role="farmer">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#1a1c19] min-[380px]:text-[30px] sm:text-[38px]">
            My Orders
          </h1>
          <p className="mt-1 text-[14px] text-[#3f493f]">
            Confirm incoming requests, prepare crates, and track completed
            dispatches.
          </p>
        </div>

        <label className="relative w-full sm:w-[270px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6f7a6e]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search buyer or produce..."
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
        {(["All", "Pending", "Confirmed", "Completed"] as OrderFilter[]).map(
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

      {/* Pill-Row Orders List (Page 15 Inspired) */}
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
                          : "bg-[#b2e7d2] text-[#1a1c19]"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[13px] text-[#3f493f]">
                    {order.quantityLabel} {order.produce} • {order.scheduleLabel}{" "}
                    • {order.hub}
                  </p>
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
                      onClick={() =>
                        updateFarmerOrderStatus(order.id, "Completed")
                      }
                      className="rounded-full bg-[#f4f4ef] px-4 py-1.5 text-[12px] font-semibold text-[#1a1c19] hover:bg-[#fff1ed]"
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
                )}

                {order.status === "Confirmed" && (
                  <button
                    type="button"
                    onClick={() =>
                      updateFarmerOrderStatus(order.id, "Completed")
                    }
                    className="rounded-full border border-[#1a1c19] bg-white px-4 py-1.5 text-[12px] font-semibold text-[#1a1c19] hover:bg-[#e4f5ea]"
                  >
                    Mark Dispatched
                  </button>
                )}

                {order.status === "Completed" && (
                  <span className="rounded-full bg-[#c4edc6] px-3 py-1 text-[11px] font-semibold text-[#00652c]">
                    {order.paidNote || "Paid via MoMo"}
                  </span>
                )}
              </div>
            </article>
          ))
        )}
      </section>
    </PortalShell>
  );
}
