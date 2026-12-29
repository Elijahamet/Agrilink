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
          <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#1a1c19] min-[380px]:text-[30px] sm:text-[38px]">
            Settings
          </h1>
          <p className="mt-1 text-[14px] text-[#3f493f]">
            Manage your business identity, pickup hubs, Mobile Money escrow
            wallet, and alerts.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00652c] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
        >
          <Check className="h-4 w-4" />
          <span>Save changes</span>
        </button>
      </div>

      {savedBanner && (
        <div className="animate-ag-card-pop mt-4 rounded-[16px] bg-[#c4edc6] px-4 py-3 text-[13px] font-semibold text-[#1a1c19]">
          Buyer settings saved successfully.
        </div>
      )}

      {/* Buyer Identity Summary */}
      <section className="mt-6 flex flex-col justify-between gap-6 rounded-[24px] bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:p-6">
        <div className="flex items-center gap-4">
          <img
            src="/images/market-stall.png"
            alt={draft.businessName}
            className="size-16 shrink-0 rounded-[18px] object-cover sm:size-20"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-[20px] font-bold text-[#1a1c19]">
                {draft.businessName}
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#c4edc6] px-2.5 py-0.5 text-[11px] font-semibold text-[#00652c]">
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
            <p className="font-mono-num text-[22px] font-bold text-[#1a1c19]">
              18
            </p>
            <p className="text-[12px] text-[#3f493f]">Orders completed</p>
          </div>
          <div>
            <p className="font-mono-num text-[22px] font-bold text-[#00652c]">
              6
            </p>
            <p className="text-[12px] text-[#3f493f]">Saved farms</p>
          </div>
        </div>
      </section>

      {/* Stacked Settings Cards */}
      <div className="mt-6 space-y-6">
        <section className="rounded-[24px] bg-white p-5 shadow-xs sm:p-7">
          <h2 className="font-display text-[19px] font-bold text-[#1a1c19]">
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
                className="rounded-[14px] border border-[#1a1c19] px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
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
                className="rounded-[14px] border border-[#1a1c19] px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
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
                className="rounded-[14px] border border-[#1a1c19] px-3.5 py-2.5 font-mono-num text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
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
                className="rounded-[14px] border border-[#1a1c19] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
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
              className="rounded-[14px] border border-[#1a1c19] px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
            />
          </label>

          <div className="mt-5 pt-2">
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
                    className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                      active
                        ? "bg-[#00652c] text-white"
                        : "bg-[#f4f4ef] text-[#3f493f] hover:bg-[#e4f5ea]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Wallet & Alerts */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="rounded-[24px] bg-white p-5 shadow-xs sm:p-7">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[19px] font-bold text-[#1a1c19]">
                Payment wallet
              </h2>
              <span className="rounded-full bg-[#c4edc6] px-3 py-0.5 text-[11px] font-semibold text-[#00652c]">
                MoMo Active
              </span>
            </div>

            <div className="mt-4 rounded-[18px] bg-[#00652c] p-5 text-white">
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#c4edc6]">
                MTN Mobile Money
              </p>
              <p className="mt-1.5 font-mono-num text-[20px] font-semibold text-white">
                {draft.momoNumber}
              </p>
              <p className="mt-0.5 text-[13px] text-[#d3ffd5]">
                {draft.businessName}
              </p>
            </div>

            <p className="mt-4 text-[12px] leading-[18px] text-[#3f493f]">
              Escrow releases to the farmer only after you confirm your handover
              PIN at the hub.
            </p>
          </section>

          <section className="rounded-[24px] bg-white p-5 shadow-xs sm:p-7">
            <h2 className="font-display text-[19px] font-bold text-[#1a1c19]">
              Notifications
            </h2>

            <div className="mt-3 divide-y divide-[#f4f4ef]">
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
                    className="flex cursor-pointer items-center justify-between gap-3 py-3.5"
                  >
                    <div>
                      <p className="text-[14px] font-semibold text-[#1a1c19]">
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
                      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors ${
                        enabled ? "bg-[#00652c]" : "bg-[#d8dfd6]"
                      }`}
                    >
                      <span
                        className={`size-5 rounded-full bg-white shadow-xs transition-transform ${
                          enabled ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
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
