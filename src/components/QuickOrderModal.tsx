"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, X } from "lucide-react";
import { BuyerOrderItem, HarvestItem } from "@/data/agrilink";
import { useAgrilink } from "@/components/AgrilinkStore";

interface QuickOrderModalProps {
  item: HarvestItem | null;
  onClose: () => void;
}

export function QuickOrderModal({ item, onClose }: QuickOrderModalProps) {
  const { placeQuickOrder } = useAgrilink();
  const [crates, setCrates] = useState(5);
  const [slot, setSlot] = useState("Today, 14:30");
  const [placedOrder, setPlacedOrder] = useState<BuyerOrderItem | null>(null);

  if (!item) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const order = placeQuickOrder(item, crates, slot);
    setPlacedOrder(order);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="max-h-[90dvh] w-full max-w-[440px] overflow-y-auto rounded-[20px] border border-[#becabc] bg-white p-5 shadow-xl sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={item.image}
              alt={item.name}
              className="size-12 rounded-[10px] object-cover"
            />
            <div>
              <h3 className="font-display text-[20px] font-semibold text-[#1a1c19]">
                {item.name}
              </h3>
              <p className="text-[12px] text-[#3f493f]">
                {item.farm} • {item.hub}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setPlacedOrder(null);
              onClose();
            }}
            className="rounded-full p-1 text-[#3f493f] hover:bg-[#f4f4ef]"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {placedOrder ? (
          <div className="mt-5 space-y-4 rounded-[14px] bg-[#e4f5ea] p-4">
            <div className="flex items-center gap-2 text-[#00652c]">
              <CheckCircle2 className="h-5 w-5" />
              <span className="text-[14px] font-semibold">
                Order {placedOrder.orderCode} submitted!
              </span>
            </div>
            <p className="text-[13px] text-[#3f493f]">
              {placedOrder.quantityLabel} reserved for {placedOrder.pickupWindow}{" "}
              at {placedOrder.hub}. Handover PIN:{" "}
              <strong className="font-mono-num text-[#1a1c19]">
                {placedOrder.pin}
              </strong>
            </p>
            <div className="flex gap-2">
              <Link
                href="/buyer/orders"
                className="flex-1 rounded-full bg-[#00652c] py-2 text-center text-[13px] font-semibold text-white hover:bg-[#005223]"
              >
                View My Orders
              </Link>
              <button
                type="button"
                onClick={() => {
                  setPlacedOrder(null);
                  onClose();
                }}
                className="rounded-full border border-[#becabc] bg-white px-4 py-2 text-[13px] font-semibold text-[#1a1c19]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="flex items-center justify-between rounded-[12px] bg-[#f4f4ef] px-4 py-3">
              <span className="text-[13px] text-[#3f493f]">
                Standard unit ({item.unitLabel})
              </span>
              <span className="font-mono-num text-[15px] font-semibold text-[#00652c]">
                GH₵ {item.priceGhs}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold text-[#1a1c19]">
                  Quantity
                </span>
                <input
                  type="number"
                  min={1}
                  max={Math.max(1, item.stock)}
                  value={crates}
                  onChange={(e) =>
                    setCrates(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="rounded-[10px] border border-[#becabc] px-3 py-2 font-mono-num text-[14px]"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold text-[#1a1c19]">
                  Pickup window
                </span>
                <select
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="rounded-[10px] border border-[#becabc] bg-white px-3 py-2 text-[13px]"
                >
                  <option>Today, 14:30</option>
                  <option>Today, 16:00</option>
                  <option>Tomorrow, 08:30</option>
                </select>
              </label>
            </div>

            <div className="flex items-center justify-between border-t border-[#becabc] pt-3">
              <span className="text-[13px] font-medium text-[#3f493f]">
                MoMo Escrow Total
              </span>
              <span className="font-mono-num text-[18px] font-semibold text-[#00652c]">
                GH₵ {(item.priceGhs * crates).toLocaleString()}
              </span>
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#00652c] py-3 text-[14px] font-semibold text-white hover:bg-[#005223]"
            >
              Submit Order Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
