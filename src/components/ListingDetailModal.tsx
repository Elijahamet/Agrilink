"use client";

import React, { useState } from "react";
import {
  CloudRain,
  Flag,
  Lock,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Star,
  TrendingUp,
  X,
} from "lucide-react";
import { useAgrilink } from "@/components/AgrilinkStore";
import { HarvestItem } from "@/data/agrilink";

interface ListingDetailModalProps {
  item: HarvestItem | null;
  isGuest?: boolean;
  onClose: () => void;
  onOrder: (item: HarvestItem) => void;
}

export function ListingDetailModal({
  item,
  isGuest = false,
  onClose,
  onOrder,
}: ListingDetailModalProps) {
  const { reviews, weatherAdvisories, submitContentReport } = useAgrilink();
  const [reportingTarget, setReportingTarget] = useState<{
    type: "listing" | "review";
    id: string;
    label: string;
  } | null>(null);
  const [reportReason, setReportReason] = useState("");
  const [reportSent, setReportSent] = useState(false);

  if (!item) return null;

  const visibleReviews = reviews.filter(
    (r) => !r.hidden && (r.harvestId === item.id || r.farmName === item.farm)
  );

  const trend =
    item.priceTrend && item.priceTrend.length >= 2
      ? item.priceTrend
      : [item.priceGhs, item.priceGhs];
  const minPrice = Math.min(...trend);
  const maxPrice = Math.max(...trend);
  const priceSpan = Math.max(1, maxPrice - minPrice);

  const sparkPoints = trend
    .map((val, idx) => {
      const x = (idx / (trend.length - 1)) * 180 + 10;
      const y = 44 - ((val - minPrice) / priceSpan) * 32;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const hubWeather =
    weatherAdvisories.find((w) =>
      w.hubName.toLowerCase().includes(item.hub.split(" ")[0].toLowerCase())
    ) || weatherAdvisories[0];

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportingTarget || !reportReason.trim()) return;
    submitContentReport({
      targetType: reportingTarget.type,
      targetId: reportingTarget.id,
      targetLabel: reportingTarget.label,
      reason: reportReason,
    });
    setReportReason("");
    setReportingTarget(null);
    setReportSent(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${item.name} details`}
        className="animate-ag-card-pop max-h-[92dvh] w-full max-w-[640px] overflow-y-auto rounded-[26px] bg-white shadow-2xl"
      >
        {/* Top Photo Banner */}
        <div className="relative h-[220px] w-full bg-[#e4f5ea] sm:h-[250px]">
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close listing details"
            className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-white/95 text-[#1a1c19] shadow-md hover:bg-[#e4f5ea]"
          >
            <X className="h-4.5 w-4.5" />
          </button>

          <div className="absolute bottom-3.5 left-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#00652c] px-3 py-1 text-[11px] font-semibold text-white shadow-xs">
              {item.category}
            </span>
            {item.verified ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#c4edc6] px-3 py-1 text-[11px] font-semibold text-[#00652c] shadow-xs">
                <ShieldCheck className="h-3.5 w-3.5" />
                Verified Farm
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#c5430f] shadow-xs">
                <ShieldAlert className="h-3.5 w-3.5" />
                Verification Pending
              </span>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="space-y-5 p-5 sm:p-7">
          {/* Header & Price */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-[24px] font-extrabold leading-tight text-[#1a1c19] sm:text-[28px]">
                {item.name}
              </h2>
              <p className="mt-1 text-[14px] font-medium text-[#3f493f]">
                {item.farm} • {item.grade} • {item.hub}
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1a1c19]">
                <Star className="h-4 w-4 fill-[#c5430f] text-[#c5430f]" />
                <span className="font-mono-num">{item.rating}</span>
                <span className="text-[#6f7a6e]">
                  ({visibleReviews.length} visible reviews)
                </span>
              </div>
            </div>

            <div className="rounded-[18px] bg-[#e4f5ea] px-4 py-3 text-right">
              <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#496d4d]">
                {item.unitLabel}
              </p>
              <p className="font-mono-num text-[24px] font-extrabold text-[#00652c]">
                GH₵ {item.priceGhs}
              </p>
              <p className="font-mono-num text-[11px] text-[#3f493f]">
                {item.stock} {item.unitPlural}
              </p>
            </div>
          </div>

          {item.description && (
            <p className="text-[14px] leading-[21px] text-[#3f493f]">
              {item.description}
            </p>
          )}

          {/* Price Trend + Weather Info Row */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Optional 7-Day Price Trend Display */}
            <div className="rounded-[18px] border border-[#becabc]/65 bg-[#f4f4ef]/70 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#1a1c19]">
                  <TrendingUp className="h-4 w-4 text-[#00652c]" />
                  <span>Market Price Trend</span>
                </span>
                <span className="font-mono-num text-[11px] font-semibold text-[#496d4d]">
                  GH₵ {minPrice}–{maxPrice}
                </span>
              </div>
              <svg
                viewBox="0 0 200 54"
                className="mt-2.5 h-12 w-full"
                aria-label="Recent crate price trend"
              >
                <polyline
                  fill="none"
                  stroke="#00652c"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={sparkPoints}
                />
              </svg>
              <p className="text-[11px] text-[#6f7a6e]">
                Recent farm-gate rate movement across local harvests.
              </p>
            </div>

            {/* Integrated Hub Weather Planning */}
            {hubWeather && (
              <div
                className={`rounded-[18px] p-4 ${
                  hubWeather.alertLevel === "Severe"
                    ? "bg-[#fff1ed] text-[#1a1c19] border border-[#c5430f]/30"
                    : "bg-[#e4f5ea]/75 text-[#1a1c19] border border-[#00652c]/20"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-bold">
                    <CloudRain
                      className={`h-4 w-4 ${
                        hubWeather.alertLevel === "Severe"
                          ? "text-[#c5430f]"
                          : "text-[#00652c]"
                      }`}
                    />
                    <span>{hubWeather.hubName}</span>
                  </span>
                  <span className="font-mono-num text-[11px] font-semibold">
                    {hubWeather.tempC}°C · {hubWeather.rainChancePct}% rain
                  </span>
                </div>
                <p className="mt-2 text-[12px] font-semibold">
                  {hubWeather.condition}
                </p>
                <p className="mt-1 text-[11px] leading-[16px] text-[#3f493f]">
                  {hubWeather.actionTip}
                </p>
              </div>
            )}
          </div>

          {/* Privacy Control Notice */}
          <div className="flex items-start gap-3 rounded-[16px] border border-[#becabc]/65 bg-[#f4f4ef] p-3.5 text-[12px] text-[#3f493f]">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#00652c]" />
            <div>
              <p className="font-semibold text-[#1a1c19]">
                Contact &amp; Farm Coordinates Protected
              </p>
              <p className="mt-0.5">
                Farmer phone numbers and exact plot landmarks unlock only after
                your pickup order request is confirmed.
              </p>
            </div>
          </div>

          {/* Pickup Slots Preview */}
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#496d4d]">
              Available Farmer Pickup Slots
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(item.pickupSlots || [item.pickupSlot]).map((slot) => (
                <span
                  key={slot}
                  className="rounded-full border border-[#becabc] bg-white px-3 py-1 font-mono-num text-[12px] font-semibold text-[#1a1c19]"
                >
                  {slot}
                </span>
              ))}
            </div>
          </div>

          {/* Buyer Ratings & Reviews */}
          <div className="border-t border-[#f4f4ef] pt-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-[17px] font-bold text-[#1a1c19]">
                Verified Buyer Reviews
              </h3>
              {!isGuest && (
                <button
                  type="button"
                  onClick={() =>
                    setReportingTarget({
                      type: "listing",
                      id: item.id,
                      label: `${item.name} • ${item.farm}`,
                    })
                  }
                  className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#c5430f] hover:underline"
                >
                  <Flag className="h-3.5 w-3.5" />
                  <span>Report listing</span>
                </button>
              )}
            </div>

            {visibleReviews.length === 0 ? (
              <p className="mt-2 text-[13px] text-[#6f7a6e]">
                No public reviews for this listing yet.
              </p>
            ) : (
              <div className="mt-3 space-y-2.5">
                {visibleReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-[16px] bg-[#f4f4ef] p-3.5 text-[13px]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#1a1c19]">
                          {rev.buyerName}
                        </span>
                        <span className="inline-flex items-center gap-0.5 font-mono-num text-[12px] font-bold text-[#c5430f]">
                          {rev.rating} ★
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] text-[#6f7a6e]">
                          {rev.createdAt}
                        </span>
                        {!isGuest && (
                          <button
                            type="button"
                            onClick={() =>
                              setReportingTarget({
                                type: "review",
                                id: rev.id,
                                label: `Review on ${rev.produce} by ${rev.buyerName}`,
                              })
                            }
                            className="text-[11px] font-semibold text-[#6f7a6e] hover:text-[#c5430f]"
                          >
                            Report
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="mt-1.5 text-[#3f493f]">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}

            {reportSent && (
              <div className="mt-3 rounded-[14px] bg-[#c4edc6] px-4 py-2.5 text-[12px] font-semibold text-[#00652c]">
                Report submitted to platform administrators for moderation review.
              </div>
            )}

            {reportingTarget && (
              <form
                onSubmit={handleReportSubmit}
                className="mt-3 space-y-2.5 rounded-[16px] border border-[#c5430f]/35 bg-[#fff1ed] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-bold text-[#1a1c19]">
                    Report: {reportingTarget.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => setReportingTarget(null)}
                    className="text-[11px] font-semibold text-[#3f493f]"
                  >
                    Cancel
                  </button>
                </div>
                <input
                  type="text"
                  required
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  placeholder="Describe accuracy, weight, or conduct issue..."
                  className="w-full rounded-[12px] border border-[#1a1c19]/30 bg-white px-3 py-2 text-[13px] text-[#1a1c19]"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#c5430f] px-4 py-1.5 text-[12px] font-semibold text-white hover:bg-[#9f3000]"
                >
                  Submit Report to Admin
                </button>
              </form>
            )}
          </div>

          {/* Footer Action */}
          <div className="flex flex-col gap-2.5 border-t border-[#f4f4ef] pt-4 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOrder(item);
              }}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#00652c] py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#005223]"
            >
              {isGuest ? (
                <>
                  <Lock className="h-4 w-4" />
                  <span>Create account to request order</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  <span>Request Order &amp; Choose Slot</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#becabc] bg-white px-5 py-3 text-[13px] font-semibold text-[#1a1c19] hover:bg-[#f4f4ef]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
