"use client";

import React, { useState } from "react";
import { Check, CheckCircle2, Star } from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useAgrilink } from "@/components/AgrilinkStore";

const ALL_FARM_CROPS = [
  "Roma Tomatoes",
  "Irish Potatoes",
  "Fresh Okra",
  "Apem Plantains",
  "Bell Peppers",
];

export default function FarmerProfilePage() {
  const { farmerProfile, saveFarmerProfile } = useAgrilink();
  const [draft, setDraft] = useState(farmerProfile);
  const [savedBanner, setSavedBanner] = useState(false);

  const toggleCrop = (crop: string) => {
    setDraft((prev) => ({
      ...prev,
      crops: prev.crops.includes(crop)
        ? prev.crops.filter((c) => c !== crop)
        : [...prev.crops, crop],
    }));
    setSavedBanner(false);
  };

  const handleSave = () => {
    saveFarmerProfile(draft);
    setSavedBanner(true);
  };

  return (
    <PortalShell role="farmer">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#1a1c19] min-[380px]:text-[30px] sm:text-[38px]">
            Settings
          </h1>
          <p className="mt-1 text-[14px] text-[#3f493f]">
            Manage your farm gate identity, grown crops, Mobile Money payouts,
            and notifications.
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
          Farm settings saved successfully.
        </div>
      )}

      {/* Farm Identity Summary Card */}
      <section className="mt-6 flex flex-col justify-between gap-6 rounded-[24px] bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:p-6">
        <div className="flex items-center gap-4">
          <img
            src="/images/farmer-portrait.png"
            alt={draft.contactName}
            className="size-16 shrink-0 rounded-[18px] object-cover sm:size-20"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-[20px] font-bold text-[#1a1c19]">
                {draft.farmName}
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#c4edc6] px-2.5 py-0.5 text-[11px] font-semibold text-[#00652c]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Verified Grower
              </span>
            </div>
            <p className="mt-1 text-[13px] text-[#3f493f]">
              Aburi, {draft.region} • 18 acres
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 sm:gap-8">
          <div>
            <p className="flex items-center gap-1 font-mono-num text-[22px] font-bold text-[#1a1c19]">
              4.9 <Star className="h-4 w-4 fill-[#00652c] text-[#00652c]" />
            </p>
            <p className="text-[12px] text-[#3f493f]">124 buyer ratings</p>
          </div>
          <div>
            <p className="font-mono-num text-[22px] font-bold text-[#00652c]">
              98%
            </p>
            <p className="text-[12px] text-[#3f493f]">On-time handover</p>
          </div>
        </div>
      </section>

      {/* Stacked Settings Cards (Pages 25-26 Inspired) */}
      <div className="mt-6 space-y-6">
        {/* Card 1: Your Profile & Farm Details */}
        <section className="rounded-[24px] bg-white p-5 shadow-xs sm:p-7">
          <h2 className="font-display text-[19px] font-bold text-[#1a1c19]">
            Your farm &amp; contact details
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-[#1a1c19]">
                Farm name
              </span>
              <input
                type="text"
                value={draft.farmName}
                onChange={(e) => {
                  setDraft({ ...draft, farmName: e.target.value });
                  setSavedBanner(false);
                }}
                className="rounded-[14px] border border-[#1a1c19] px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-[#1a1c19]">
                Primary contact
              </span>
              <input
                type="text"
                value={draft.contactName}
                onChange={(e) => {
                  setDraft({ ...draft, contactName: e.target.value });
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
                Region
              </span>
              <select
                value={draft.region}
                onChange={(e) => {
                  setDraft({ ...draft, region: e.target.value });
                  setSavedBanner(false);
                }}
                className="rounded-[14px] border border-[#1a1c19] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
              >
                <option>Eastern Region</option>
                <option>Ashanti Region</option>
                <option>Greater Accra</option>
                <option>Bono East</option>
              </select>
            </label>
          </div>

          <label className="mt-4 flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold text-[#1a1c19]">
              Farm gate location / landmark
            </span>
            <input
              type="text"
              value={draft.landmark}
              onChange={(e) => {
                setDraft({ ...draft, landmark: e.target.value });
                setSavedBanner(false);
              }}
              className="rounded-[14px] border border-[#1a1c19] px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
            />
          </label>

          <div className="mt-5 pt-2">
            <p className="mb-2.5 text-[12px] font-semibold text-[#1a1c19]">
              Primary crops grown
            </p>
            <div className="flex flex-wrap gap-2">
              {ALL_FARM_CROPS.map((crop) => {
                const active = draft.crops.includes(crop);
                return (
                  <button
                    key={crop}
                    type="button"
                    onClick={() => toggleCrop(crop)}
                    className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                      active
                        ? "bg-[#00652c] text-white"
                        : "bg-[#f4f4ef] text-[#3f493f] hover:bg-[#e4f5ea]"
                    }`}
                  >
                    {crop}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Card 2: Get Paid & Alerts */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="rounded-[24px] bg-white p-5 shadow-xs sm:p-7">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[19px] font-bold text-[#1a1c19]">
                Get paid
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
                {draft.contactName}
              </p>
            </div>

            <p className="mt-4 text-[12px] leading-[18px] text-[#3f493f]">
              Buyer escrow settles straight to this wallet as soon as your
              4-digit handover PIN is verified.
            </p>
          </section>

          <section className="rounded-[24px] bg-white p-5 shadow-xs sm:p-7">
            <h2 className="font-display text-[19px] font-bold text-[#1a1c19]">
              Notifications
            </h2>

            <div className="mt-3 divide-y divide-[#f4f4ef]">
              {[
                {
                  key: "rainSms" as const,
                  title: "Rain & harvest SMS",
                  desc: "Early-load advisories for Aburi",
                },
                {
                  key: "newOrderPing" as const,
                  title: "New buyer requests",
                  desc: "Instant ping on order submissions",
                },
                {
                  key: "driverArrivalPing" as const,
                  title: "Driver arrival ping",
                  desc: "15 mins before hub arrival",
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
