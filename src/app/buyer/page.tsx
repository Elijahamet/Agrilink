"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Store } from "lucide-react";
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
      {/* Bold Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.08em] text-[#496d4d]">
            BUYER WORKSPACE
          </span>
          <h1 className="mt-1 font-display text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#1a1c19] min-[380px]:text-[30px] sm:text-[38px]">
            Hey, {buyerProfile.businessName}
            <span className="text-[#00652c]">.</span>
          </h1>
        </div>

        <Link
          href="/buyer/browse"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00652c] px-5 py-2.5 text-[13px] font-semibold text-white transition-all hover:bg-[#005223] active:scale-[0.98]"
        >
          <Store className="h-4 w-4" />
          <span>Browse produce</span>
        </Link>
      </div>

      {/* Top Asymmetric Hero Bento Row */}
      <section className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-[24px] bg-[#00652c] p-5 text-white shadow-[0_14px_34px_rgba(0,101,44,0.18)] sm:p-7 lg:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d3ffd5]">
              SPENT THIS MONTH
            </span>
            <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-[#c4edc6]">
              4 completed deliveries
            </span>
          </div>

          <p className="mt-5 font-mono-num text-[30px] font-semibold leading-none tracking-[-0.02em] text-white min-[380px]:text-[36px] sm:text-[46px]">
            GH₵ 8,450
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link
              href="/buyer/browse"
              className="rounded-full bg-[#c4edc6] px-4 py-2 text-[13px] font-semibold text-[#1a1c19] hover:bg-white"
            >
              Reserve fresh crates
            </Link>
            <Link
              href="/buyer/orders"
              className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-[13px] font-semibold text-white hover:bg-white/20"
            >
              Order history
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[24px] bg-[#005223] p-5 text-white sm:p-7 lg:col-span-5">
          <div className="flex items-center justify-between">
            <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.08em] text-[#c4edc6]">
              READY HANDOVER PIN
            </span>
            <span className="rounded-full bg-[#c4edc6] px-3 py-0.5 text-[11px] font-bold text-[#1a1c19]">
              Bay 2
            </span>
          </div>

          <div className="mt-5">
            <p className="font-mono-num text-[32px] font-bold leading-none tracking-[3px] text-white sm:text-[38px]">
              4829
            </p>
            <p className="mt-2 text-[13px] text-white/80">
              Aburi Hub • Today, 14:30
            </p>
          </div>

          <Link
            href="/buyer/pickups"
            className="mt-6 inline-flex items-center justify-between rounded-[14px] bg-[#00652c] px-4 py-2.5 text-[13px] font-semibold text-[#c4edc6] hover:bg-[#00461d]"
          >
            <span>Open pickup pass</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 3 Colorful Summary Tiles */}
      <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-[22px] bg-[#c4edc6] p-5 text-[#1a1c19]">
          <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[#00652c]">
            ACTIVE ORDERS
          </span>
          <p className="mt-2 font-mono-num text-[32px] font-bold leading-none">
            {upcomingOrders.length}
          </p>
        </div>

        <div className="rounded-[22px] bg-[#c5430f] p-5 text-white">
          <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[#fff1ed]">
            PENDING APPROVAL
          </span>
          <p className="mt-2 font-mono-num text-[32px] font-bold leading-none">
            {pendingOrders.length}
          </p>
        </div>

        <div className="rounded-[22px] bg-[#b2e7d2] p-5 text-[#1a1c19]">
          <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[#3f493f]">
            SAVED FARMS
          </span>
          <p className="mt-2 font-mono-num text-[32px] font-bold leading-none">
            6
          </p>
        </div>
      </section>

      {/* Active Orders and Pickups Card */}
      <section className="mt-6 rounded-[24px] bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f4f4ef] pb-4">
          <h2 className="font-display text-[19px] font-bold text-[#1a1c19]">
            Order activity
          </h2>
          <div
            role="tablist"
            aria-label="Order status tabs"
            className="flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "upcoming"}
              onClick={() => setTab("upcoming")}
              className={`rounded-full px-4 py-1.5 text-[12px] font-semibold transition-colors ${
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
              className={`rounded-full px-4 py-1.5 text-[12px] font-semibold transition-colors ${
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
              className={`rounded-full px-4 py-1.5 text-[12px] font-semibold transition-colors ${
                tab === "delivered"
                  ? "bg-[#00652c] text-white"
                  : "bg-[#f4f4ef] text-[#3f493f] hover:text-[#1a1c19]"
              }`}
            >
              Delivered
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {visibleTabOrders.length === 0 ? (
            <p className="rounded-[16px] bg-[#f4f4ef] p-5 text-[14px] text-[#3f493f]">
              No orders in this category yet.
            </p>
          ) : (
            visibleTabOrders.map((order) => (
              <article
                key={order.id}
                className="flex flex-col justify-between gap-3 rounded-[18px] bg-[#f4f4ef] p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={order.image}
                    alt={order.produce}
                    className="size-12 shrink-0 rounded-[12px] object-cover"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[15px] font-bold text-[#1a1c19]">
                        {order.farmName}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          order.status === "Ready for Pickup"
                            ? "bg-[#c4edc6] text-[#1a1c19]"
                            : order.status === "Pending Approval"
                            ? "bg-[#c5430f] text-white"
                            : "bg-white text-[#3f493f]"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#3f493f]">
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
                      className={`rounded-full px-3.5 py-1.5 font-mono-num text-[12px] font-semibold ${
                        order.status === "Ready for Pickup"
                          ? "bg-[#00652c] text-white hover:bg-[#005223]"
                          : "bg-white text-[#00652c] shadow-xs hover:bg-[#c4edc6]"
                      }`}
                    >
                      PIN: {order.pin}
                    </Link>
                  ) : (
                    <span className="rounded-full bg-white px-3 py-1 font-mono-num text-[11px] font-semibold text-[#3f493f]">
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
          <h2 className="font-display text-[20px] font-bold text-[#1a1c19]">
            Fresh from saved farms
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
              className="flex flex-col justify-between overflow-hidden rounded-[24px] bg-white p-4 shadow-[0_4px_16px_rgba(13,34,22,0.05)] transition-transform duration-200 hover:-translate-y-1 sm:p-5"
            >
              <div>
                <div className="relative h-[168px] w-full overflow-hidden rounded-[18px] bg-[#f4f4ef]">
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
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-[18px] font-bold text-[#1a1c19]">
                    {item.name}
                  </h3>
                  <span className="shrink-0 font-mono-num text-[15px] font-semibold text-[#00652c]">
                    GH₵ {item.priceGhs}
                  </span>
                </div>
                <p className="mt-1 text-[12px] text-[#3f493f]">
                  {item.farm} • {item.rating} ★
                </p>
              </div>

              <button
                type="button"
                onClick={() => setQuickOrderItem(item)}
                className="mt-4 w-full rounded-full bg-[#00652c] py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
              >
                Quick order
              </button>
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
