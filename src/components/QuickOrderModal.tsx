"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock, X } from "lucide-react";
import { BuyerOrderItem, HarvestItem } from "@/data/agrilink";
import { useAgrilink } from "@/components/AgrilinkStore";

interface QuickOrderModalProps {
  item: HarvestItem | null;
  onClose: () => void;
}

export function QuickOrderModal({ item, onClose }: QuickOrderModalProps) {
  const { authRole, placeQuickOrder } = useAgrilink();
  const [crates, setCrates] = useState(5);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [placedOrder, setPlacedOrder] = useState<BuyerOrderItem | null>(null);

  if (!item) return null;

  const isBuyer = authRole === "buyer";
  const availableSlots =
    item.pickupSlots && item.pickupSlots.length > 0
      ? item.pickupSlots
      : [item.pickupSlot || "Today, 14:30", "Tomorrow, 09:00"];
  const activeSlot = availableSlots.includes(selectedSlot)
    ? selectedSlot
    : availableSlots[0];
  const safeCrates = Math.max(1, Math.min(crates, Math.max(1, item.stock)));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isBuyer) return;
    const order = placeQuickOrder(item, safeCrates, activeSlot);
    setPlacedOrder(order);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
      <div className="animate-ag-card-pop max-h-[90dvh] w-full max-w-[440px] overflow-y-auto rounded-[24px] bg-white p-5 shadow-2xl sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={item.image}
              alt={item.name}
              className="size-13 rounded-[14px] object-cover"
            />
            <div>
              <h3 className="font-display text-[20px] font-bold text-[#1a1c19]">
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
            className="flex size-8 items-center justify-center rounded-full bg-[#f4f4ef] text-[#1a1c19] hover:bg-[#c4edc6]"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!isBuyer ? (
          <div className="mt-5 space-y-4">
            <div className="flex items-start gap-3 rounded-[16px] bg-[#e4f5ea] p-4">
              <Lock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#00652c]" />
              <div>
                <p className="text-[14px] font-semibold text-[#1a1c19]">
                  {authRole
                    ? "Buyer account required for orders"
                    : "Sign in to place orders"}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[#3f493f]">
                  {authRole
                    ? "Switch out of your current workspace and sign into a Buyer account to complete purchases."
                    : "Create an account or log in as a buyer before reserving produce crates or making payments."}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              {authRole ? (
                <Link
                  href={`/${authRole}`}
                  className="flex-1 rounded-full bg-[#00652c] py-2.5 text-center text-[13px] font-semibold text-white hover:bg-[#005223]"
                >
                  Open Workspace
                </Link>
              ) : (
                <>
                  <Link
                    href="/signup?role=buyer"
                    className="flex-1 rounded-full bg-[#00652c] py-2.5 text-center text-[13px] font-semibold text-white hover:bg-[#005223]"
                  >
                    Create account
                  </Link>
                  <Link
                    href="/login?role=buyer"
                    className="flex-1 rounded-full border border-[#becabc] bg-white py-2.5 text-center text-[13px] font-semibold text-[#1a1c19] hover:bg-[#e4f5ea]"
                  >
                    Log in
                  </Link>
                </>
              )}
            </div>
          </div>
        ) : placedOrder ? (
          <div className="animate-ag-card-pop mt-5 space-y-4 rounded-[18px] bg-[#c4edc6] p-4 text-[#1a1c19]">
            <div className="flex items-center gap-2 text-[#00652c]">
              <CheckCircle2 className="h-5 w-5" />
              <span className="text-[14px] font-bold">
                Order {placedOrder.orderCode} submitted!
              </span>
            </div>
            <p className="text-[13px] leading-relaxed text-[#1a1c19]">
              {placedOrder.quantityLabel} reserved for {placedOrder.pickupWindow}{" "}
              at {placedOrder.hub}. Handover PIN:{" "}
              <strong className="font-mono-num text-[#00652c]">
                {placedOrder.pin}
              </strong>
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Link
                href="/buyer/orders"
                className="flex-1 rounded-full bg-[#00652c] py-2.5 text-center text-[13px] font-semibold text-white hover:bg-[#005223]"
              >
                View My Orders
              </Link>
              <button
                type="button"
                onClick={() => {
                  setPlacedOrder(null);
                  onClose();
                }}
                className="rounded-full bg-white px-4 py-2.5 text-[13px] font-semibold text-[#1a1c19]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="flex items-center justify-between rounded-[14px] bg-[#f4f4ef] px-4 py-3">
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
                  Quantity (max {Math.max(1, item.stock)})
                </span>
                <input
                  type="number"
                  min={1}
                  max={Math.max(1, item.stock)}
                  value={safeCrates}
                  onChange={(e) =>
                    setCrates(
                      Math.max(
                        1,
                        Math.min(
                          Math.max(1, item.stock),
                          Number(e.target.value) || 1
                        )
                      )
                    )
                  }
                  className="rounded-[12px] border border-[#1a1c19] bg-white px-3 py-2 font-mono-num text-[14px]"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold text-[#1a1c19]">
                  Farmer pickup slot
                </span>
                <select
                  value={activeSlot}
                  onChange={(e) => setSelectedSlot(e.target.value)}
                  className="rounded-[12px] border border-[#1a1c19] bg-white px-3 py-2 text-[13px]"
                >
                  {availableSlots.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="flex items-center justify-between border-t border-[#f4f4ef] pt-3">
              <span className="text-[13px] font-medium text-[#3f493f]">
                Estimated Direct Total
              </span>
              <span className="font-mono-num text-[18px] font-semibold text-[#00652c]">
                GH₵ {(item.priceGhs * safeCrates).toLocaleString()}
              </span>
            </div>

            <p className="text-[11px] leading-[16px] text-[#6f7a6e]">
              Direct farm-to-buyer settlement agreed at handover. Exact farm
              contact details reveal once the farmer confirms.
            </p>

            <button
              type="submit"
              className="w-full rounded-full bg-[#00652c] py-3 text-[14px] font-semibold text-white transition-all hover:bg-[#005223] active:scale-[0.98]"
            >
              Submit Order Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
