"use client";

import React, { useState } from "react";
import { Check, CheckCircle2 } from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useAgrilink } from "@/components/AgrilinkStore";

const ALL_SOURCED_PRODUCE = [
  "Roma Tomatoes",
  "Irish Potatoes",
  "Fresh Okra",
  "Apem Plantains",
  "Bell Peppers",
  "Red Chili Peppers",
];

export default function BuyerProfilePage() {
  const { buyerProfile, saveBuyerProfile } = useAgrilink();
  const [draft, setDraft] = useState(buyerProfile);
  const [savedBanner, setSavedBanner] = useState(false);

  const toggleProduce = (item: string) => {
    setDraft((prev) => ({
      ...prev,
      sourcedProduce: prev.sourcedProduce.includes(item)
        ? prev.sourcedProduce.filter((p) => p !== item)
        : [...prev.sourcedProduce, item],
    }));
    setSavedBanner(false);
  };

  const handleSave = () => {
    saveBuyerProfile(draft);
    setSavedBanner(true);
  };

  return (
    <PortalShell role="buyer">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[26px] font-bold leading-[32px] tracking-[-0.4px] text-[#1a1c19] sm:text-[32px] sm:leading-[38px]">
            Buyer profile
          </h1>
          <p className="mt-1 text-[14px] leading-[20px] text-[#3f493f]">
            Manage your business identity, preferred pickup hubs, and Mobile
            Money escrow details.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00652c] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
        >
          <Check className="h-4 w-4" />
          <span>Save Changes</span>
        </button>
      </div>

      {savedBanner && (
        <div className="mt-4 rounded-[12px] border border-[#00652c]/30 bg-[#c4edc6] px-4 py-2.5 text-[13px] font-semibold text-[#1a1c19]">
          Buyer profile changes saved.
        </div>
      )}

      {/* Buyer Identity Summary */}
      <section className="mt-6 flex flex-col justify-between gap-6 rounded-[16px] border border-[#becabc] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:flex-row sm:items-center sm:p-6">
        <div className="flex items-center gap-4">
          <img
            src="/images/market-stall.png"
            alt={draft.businessName}
            className="size-16 shrink-0 rounded-[14px] object-cover sm:size-20"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-display text-[20px] font-semibold text-[#1a1c19]">
                {draft.businessName}
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#c4edc6] px-2.5 py-0.5 text-[11px] font-semibold text-[#496d4d]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Verified Buyer
              </span>
            </div>
            <p className="mt-1 text-[13px] text-[#3f493f]">
              {draft.marketZone} • Wholesale Trader
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 sm:gap-8">
          <div>
            <p className="font-mono-num text-[20px] font-semibold text-[#1a1c19]">
              18
            </p>
            <p className="text-[12px] text-[#3f493f]">Orders completed</p>
          </div>
          <div>
            <p className="font-mono-num text-[20px] font-semibold text-[#00652c]">
              6
            </p>
            <p className="text-[12px] text-[#3f493f]">Saved farms</p>
          </div>
        </div>
      </section>

      {/* Two-Column Settings Grid */}
      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left: Business & contact details */}
        <section className="rounded-[16px] border border-[#becabc] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-6 lg:col-span-7">
          <h2 className="font-display text-[17px] font-semibold text-[#1a1c19]">
            Business &amp; contact details
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-[#1a1c19]">
                Business name
              </span>
              <input
                type="text"
                value={draft.businessName}
                onChange={(e) => {
                  setDraft({ ...draft, businessName: e.target.value });
                  setSavedBanner(false);
                }}
                className="rounded-[12px] border border-[#becabc] px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-[#1a1c19]">
                Primary buyer
              </span>
              <input
                type="text"
                value={draft.buyerName}
                onChange={(e) => {
                  setDraft({ ...draft, buyerName: e.target.value });
                  setSavedBanner(false);
                }}
                className="rounded-[12px] border border-[#becabc] px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-[#1a1c19]">
                Phone / WhatsApp
              </span>
              <input
                type="tel"
                value={draft.phone}
                onChange={(e) => {
                  setDraft({ ...draft, phone: e.target.value });
                  setSavedBanner(false);
                }}
                className="rounded-[12px] border border-[#becabc] px-3.5 py-2.5 font-mono-num text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-[#1a1c19]">
                Market zone
              </span>
              <select
                value={draft.marketZone}
                onChange={(e) => {
                  setDraft({ ...draft, marketZone: e.target.value });
                  setSavedBanner(false);
                }}
                className="rounded-[12px] border border-[#becabc] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
              >
                <option>Accra Central (Makola)</option>
                <option>Kumasi Central Market</option>
                <option>Tema Harbour Corridor</option>
                <option>Madina Market Hub</option>
              </select>
            </label>
          </div>

          <label className="mt-4 flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold text-[#1a1c19]">
              Preferred pickup hub
            </span>
            <input
              type="text"
              value={draft.preferredHub}
              onChange={(e) => {
                setDraft({ ...draft, preferredHub: e.target.value });
                setSavedBanner(false);
              }}
              className="rounded-[12px] border border-[#becabc] px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
            />
          </label>

          <div className="mt-5 border-t border-[#becabc] pt-4">
            <p className="mb-2.5 text-[12px] font-semibold text-[#1a1c19]">
              Produce regularly sourced
            </p>
            <div className="flex flex-wrap gap-2">
              {ALL_SOURCED_PRODUCE.map((item) => {
                const active = draft.sourcedProduce.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleProduce(item)}
                    className={`rounded-full px-3.5 py-1 text-[12px] font-semibold transition-colors ${
                      active
                        ? "bg-[#c4edc6] text-[#1a1c19]"
                        : "border border-[#becabc] bg-white text-[#3f493f]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Right: Payment Wallet & Alerts */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <section className="rounded-[16px] border border-[#becabc] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[17px] font-semibold text-[#1a1c19]">
                Payment wallet
              </h2>
              <span className="rounded-full bg-[#c4edc6] px-2.5 py-0.5 text-[11px] font-semibold text-[#496d4d]">
                Active
              </span>
            </div>

            <div className="mt-4 rounded-[12px] bg-[#f4f4ef] p-4">
              <p className="text-[13px] font-semibold text-[#1a1c19]">
                MTN Mobile Money
              </p>
              <p className="mt-1 font-mono-num text-[14px] text-[#3f493f]">
                {draft.momoNumber} • {draft.businessName}
              </p>
            </div>

            <p className="mt-3 text-[12px] leading-[18px] text-[#3f493f]">
              Escrow releases to the farmer only after you confirm your handover
              PIN at the hub.
            </p>
          </section>

          <section className="rounded-[16px] border border-[#becabc] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-6">
            <h2 className="font-display text-[17px] font-semibold text-[#1a1c19]">
              Alerts &amp; notifications
            </h2>

            <div className="mt-3 divide-y divide-[#becabc]">
              {[
                {
                  key: "orderAlerts" as const,
                  title: "Order confirmations",
                  desc: "Instant SMS when farms accept",
                },
                {
                  key: "weatherAlerts" as const,
                  title: "Weather advisories",
                  desc: "Rain alerts along pickup routes",
                },
                {
                  key: "pickupPinSms" as const,
                  title: "Pickup PIN reminders",
                  desc: "30 mins before hub window",
                },
              ].map((item) => {
                const enabled = draft[item.key];
                return (
                  <label
                    key={item.key}
                    className="flex cursor-pointer items-center justify-between gap-3 py-3"
                  >
                    <div>
                      <p className="text-[13px] font-semibold text-[#1a1c19]">
                        {item.title}
                      </p>
                      <p className="text-[12px] text-[#3f493f]">{item.desc}</p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      onClick={() => {
                        setDraft({ ...draft, [item.key]: !enabled });
                        setSavedBanner(false);
                      }}
                      className={`flex size-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        enabled
                          ? "border-[#00652c] bg-[#00652c] text-white"
                          : "border-[#becabc] bg-white text-transparent"
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </button>
                  </label>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </PortalShell>
  );
}
