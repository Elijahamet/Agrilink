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
          <h1 className="font-display text-[26px] font-bold leading-[32px] tracking-[-0.4px] text-[#1a1c19] sm:text-[32px] sm:leading-[38px]">
            Farm profile
          </h1>
          <p className="mt-1 text-[14px] leading-[20px] text-[#3f493f]">
            Manage your verified farm identity, crops grown, and Mobile Money
            payout details.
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
          Farm profile changes saved.
        </div>
      )}

      {/* Farm Identity Summary */}
      <section className="mt-6 flex flex-col justify-between gap-6 rounded-[16px] border border-[#becabc] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:flex-row sm:items-center sm:p-6">
        <div className="flex items-center gap-4">
          <img
            src="/images/farmer-portrait.png"
            alt={draft.contactName}
            className="size-16 shrink-0 rounded-[14px] object-cover sm:size-20"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-display text-[20px] font-semibold text-[#1a1c19]">
                {draft.farmName}
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#c4edc6] px-2.5 py-0.5 text-[11px] font-semibold text-[#496d4d]">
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
            <p className="flex items-center gap-1 font-mono-num text-[20px] font-semibold text-[#1a1c19]">
              4.9 <Star className="h-4 w-4 fill-[#1a1c19] text-[#1a1c19]" />
            </p>
            <p className="text-[12px] text-[#3f493f]">124 buyer ratings</p>
          </div>
          <div>
            <p className="font-mono-num text-[20px] font-semibold text-[#00652c]">
              98%
            </p>
            <p className="text-[12px] text-[#3f493f]">On-time handover</p>
          </div>
        </div>
      </section>

      {/* Two-Column Settings Grid */}
      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left: Farm & contact details */}
        <section className="rounded-[16px] border border-[#becabc] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-6 lg:col-span-7">
          <h2 className="font-display text-[17px] font-semibold text-[#1a1c19]">
            Farm &amp; contact details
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
                className="rounded-[12px] border border-[#becabc] px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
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
                Region
              </span>
              <select
                value={draft.region}
                onChange={(e) => {
                  setDraft({ ...draft, region: e.target.value });
                  setSavedBanner(false);
                }}
                className="rounded-[12px] border border-[#becabc] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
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
              className="rounded-[12px] border border-[#becabc] px-3.5 py-2.5 text-[14px] text-[#1a1c19] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
            />
          </label>

          <div className="mt-5 border-t border-[#becabc] pt-4">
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
                    className={`rounded-full px-3.5 py-1 text-[12px] font-semibold transition-colors ${
                      active
                        ? "bg-[#c4edc6] text-[#1a1c19]"
                        : "border border-[#becabc] bg-white text-[#3f493f]"
                    }`}
                  >
                    {crop}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Right: Payout account & Notifications */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <section className="rounded-[16px] border border-[#becabc] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[17px] font-semibold text-[#1a1c19]">
                Payout account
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
                {draft.momoNumber} • {draft.contactName}
              </p>
            </div>

            <p className="mt-3 text-[12px] leading-[18px] text-[#3f493f]">
              Buyer payments settle directly to this wallet once crates are
              handed over.
            </p>
          </section>

          <section className="rounded-[16px] border border-[#becabc] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-6">
            <h2 className="font-display text-[17px] font-semibold text-[#1a1c19]">
              Alerts &amp; notifications
            </h2>

            <div className="mt-3 divide-y divide-[#becabc]">
              {[
                {
                  key: "rainSms" as const,
                  title: "Rain & harvest SMS",
                  desc: "Early-load alerts for Aburi",
                },
                {
                  key: "newOrderPing" as const,
                  title: "New buyer requests",
                  desc: "Instant ping on order requests",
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
