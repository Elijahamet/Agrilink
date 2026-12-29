"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Store } from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useAgrilink } from "@/components/AgrilinkStore";
import { QuickOrderModal } from "@/components/QuickOrderModal";
import { HarvestItem } from "@/data/agrilink";

type OrderTab = "upcoming" | "pending" | "delivered";

export default function BuyerOverviewPage() {
  const { buyerOrders, buyerMarketplace, buyerProfile } = useAgrilink();
  const [tab, setTab] = useState<OrderTab>("upcoming");
  const [quickOrderItem, setQuickOrderItem] = useState<HarvestItem | null>(
    null
  );

  const upcomingOrders = buyerOrders.filter(
    (o) => o.status === "Ready for Pickup" || o.status === "Confirmed"
  );
  const pendingOrders = buyerOrders.filter(
    (o) => o.status === "Pending Approval"
  );
  const deliveredOrders = buyerOrders.filter((o) => o.status === "Completed");

  const visibleTabOrders =
    tab === "upcoming"
      ? upcomingOrders
      : tab === "pending"
      ? pendingOrders
      : deliveredOrders;

  return (
    <PortalShell role="buyer">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[26px] font-bold leading-[32px] tracking-[-0.4px] text-[#1a1c19] sm:text-[32px] sm:leading-[38px]">
            Welcome back, {buyerProfile.businessName}
          </h1>
          <p className="mt-1 text-[14px] leading-[20px] text-[#3f493f]">
            Track today&apos;s farm-gate pickups and reorder fresh harvests
            directly from verified growers.
          </p>
        </div>

        <Link
          href="/buyer/browse"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00652c] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
        >
          <Store className="h-4 w-4" />
          <span>Browse Produce</span>
        </Link>
      </div>

      {/* Buying Summary */}
      <section className="mt-5 grid grid-cols-1 divide-y divide-[#becabc] rounded-[16px] border border-[#becabc] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:mt-7 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="p-4 sm:p-6">
          <p className="text-[13px] text-[#3f493f]">Active Orders</p>
          <p className="mt-1.5 font-mono-num text-[22px] font-semibold leading-[28px] text-[#1a1c19] sm:text-[26px] sm:leading-[32px]">
            {upcomingOrders.length}
          </p>
          <p className="mt-1 text-[12px] font-medium text-[#00652c]">
            1 ready for pickup today
          </p>
        </div>
        <div className="p-4 sm:p-6">
          <p className="text-[13px] text-[#3f493f]">Spent This Month</p>
          <p className="mt-1.5 font-mono-num text-[22px] font-semibold leading-[28px] text-[#1a1c19] sm:text-[26px] sm:leading-[32px]">
            GH₵ 8,450
          </p>
          <p className="mt-1 text-[12px] text-[#3f493f]">
            4 completed deliveries
          </p>
        </div>
        <div className="p-4 sm:p-6">
          <p className="text-[13px] text-[#3f493f]">Saved Farms</p>
          <p className="mt-1.5 font-mono-num text-[22px] font-semibold leading-[28px] text-[#1a1c19] sm:text-[26px] sm:leading-[32px]">
            6
          </p>
          <p className="mt-1 text-[12px] text-[#3f493f]">
            Eastern &amp; Greater Accra
          </p>
        </div>
      </section>

      {/* Active Orders and Pickups Tabbed Card */}
      <section className="mt-6 rounded-[16px] border border-[#becabc] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-6">
        <div className="border-b border-[#becabc] pb-4">
          <div
            role="tablist"
            aria-label="Order status tabs"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "upcoming"}
              onClick={() => setTab("upcoming")}
              className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                tab === "upcoming"
                  ? "bg-[#00652c] text-white"
                  : "bg-[#f4f4ef] text-[#3f493f] hover:text-[#1a1c19]"
              }`}
            >
              Upcoming Pickups
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "pending"}
              onClick={() => setTab("pending")}
              className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                tab === "pending"
                  ? "bg-[#00652c] text-white"
                  : "bg-[#f4f4ef] text-[#3f493f] hover:text-[#1a1c19]"
              }`}
            >
              Pending Approval
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "delivered"}
              onClick={() => setTab("delivered")}
              className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                tab === "delivered"
                  ? "bg-[#00652c] text-white"
                  : "bg-[#f4f4ef] text-[#3f493f] hover:text-[#1a1c19]"
              }`}
            >
              Delivered
            </button>
          </div>
        </div>

        <div className="divide-y divide-[#becabc]">
          {visibleTabOrders.length === 0 ? (
            <p className="py-6 text-[14px] text-[#3f493f]">
              No orders in this category yet.
            </p>
          ) : (
            visibleTabOrders.map((order) => (
              <article
                key={order.id}
                className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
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
                          order.status === "Ready for Pickup"
                            ? "bg-[#c4edc6] text-[#496d4d]"
                            : "bg-[#f4f4ef] text-[#3f493f]"
                        }`}
                      >
                        {order.status}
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
                  {order.pin ? (
                    <Link
                      href="/buyer/pickups"
                      className={`rounded-full px-3.5 py-1 font-mono-num text-[12px] font-semibold ${
                        order.status === "Ready for Pickup"
                          ? "bg-[#00652c] text-white hover:bg-[#005223]"
                          : "border border-[#00652c] bg-white text-[#00652c] hover:bg-[#e4f5ea]"
                      }`}
                    >
                      PIN: {order.pin}
                    </Link>
                  ) : (
                    <span className="rounded-full border border-[#becabc] bg-[#f4f4ef] px-3 py-1 text-[12px] font-medium text-[#3f493f]">
                      {order.orderCode}
                    </span>
                  )}
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      {/* Fresh from your saved farms */}
      <section className="mt-7">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-[20px] font-semibold text-[#1a1c19]">
            Fresh from your saved farms
          </h2>
          <Link
            href="/buyer/browse"
            className="text-[13px] font-semibold text-[#00652c] hover:underline"
          >
            View all
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3">
          {buyerMarketplace.slice(0, 3).map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-[16px] border border-[#becabc] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
            >
              <div className="relative h-[176px] w-full overflow-hidden bg-[#f4f4ef]">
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
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-[17px] font-semibold text-[#1a1c19]">
                    {item.name}
                  </h3>
                  <span className="font-mono-num text-[15px] font-semibold text-[#00652c]">
                    GH₵ {item.priceGhs}
                  </span>
                </div>
                <p className="mt-1 text-[12px] text-[#3f493f]">
                  {item.farm} • {item.rating} ★
                </p>

                <button
                  type="button"
                  onClick={() => setQuickOrderItem(item)}
                  className="mt-4 w-full rounded-full border border-[#00652c] bg-white py-2 text-[13px] font-semibold text-[#00652c] transition-colors hover:bg-[#e4f5ea]"
                >
                  Quick Order
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <QuickOrderModal
        item={quickOrderItem}
        onClose={() => setQuickOrderItem(null)}
      />
    </PortalShell>
  );
}
