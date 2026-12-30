"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  CloudRain,
  Flag,
  RotateCcw,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useAgrilink } from "@/components/AgrilinkStore";
import { RegionalWeatherAdvisory } from "@/data/agrilink";

export default function AdminOverviewPage() {
  const {
    managedUsers,
    reports,
    farmerHarvests,
    activityLogs,
    weatherAdvisories,
    updateWeatherAdvisory,
    resetDemoState,
  } = useAgrilink();

  const [editingWeather, setEditingWeather] =
    useState<RegionalWeatherAdvisory | null>(null);
  const [alertLevel, setAlertLevel] =
    useState<RegionalWeatherAdvisory["alertLevel"]>("Severe");
  const [advisoryText, setAdvisoryText] = useState("");
  const [actionTip, setActionTip] = useState("");

  const farmers = managedUsers.filter((u) => u.role === "farmer");
  const verifiedFarmers = farmers.filter((u) => u.verified).length;
  const openReports = reports.filter((r) => r.status === "Open");
  const liveLots = farmerHarvests.filter((h) => h.status !== "Paused").length;

  const openWeatherEditor = (item: RegionalWeatherAdvisory) => {
    setEditingWeather(item);
    setAlertLevel(item.alertLevel);
    setAdvisoryText(item.advisoryText);
    setActionTip(item.actionTip);
  };

  const handleWeatherSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingWeather) return;
    updateWeatherAdvisory(editingWeather.id, {
      alertLevel,
      advisoryText: advisoryText.trim(),
      actionTip: actionTip.trim(),
    });
    setEditingWeather(null);
  };

  return (
    <PortalShell role="admin">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.08em] text-[#496d4d]">
            ADMINISTRATOR OVERSIGHT
          </span>
          <h1 className="mt-1 font-display text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#1a1c19] min-[380px]:text-[30px] sm:text-[38px]">
            Exchange Governance
            <span className="text-[#00652c]">.</span>
          </h1>
        </div>

        <button
          type="button"
          onClick={resetDemoState}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#becabc] bg-white px-4 py-2 text-[12px] font-semibold text-[#1a1c19] transition-colors hover:bg-[#e4f5ea]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset sample exchange state</span>
        </button>
      </div>

      {/* KPI Row */}
      <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link
          href="/admin/users"
          className="rounded-[22px] bg-[#00652c] p-5 text-white shadow-sm transition-transform hover:-translate-y-0.5"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[#c4edc6]">
              Verified Farmers
            </span>
            <ShieldCheck className="h-4.5 w-4.5 text-[#c4edc6]" />
          </div>
          <p className="mt-3 font-mono-num text-[32px] font-bold leading-none">
            {verifiedFarmers}/{farmers.length}
          </p>
          <p className="mt-2 text-[12px] text-[#d3ffd5]">
            {farmers.length - verifiedFarmers} pending approval
          </p>
        </Link>

        <Link
          href="/admin/moderation"
          className="rounded-[22px] bg-[#c5430f] p-5 text-white shadow-sm transition-transform hover:-translate-y-0.5"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[#fff1ed]">
              Open Reports
            </span>
            <Flag className="h-4.5 w-4.5 text-[#fff1ed]" />
          </div>
          <p className="mt-3 font-mono-num text-[32px] font-bold leading-none">
            {openReports.length}
          </p>
          <p className="mt-2 text-[12px] text-[#fff1ed]">
            Listings &amp; reviews flagged
          </p>
        </Link>

        <Link
          href="/admin/users"
          className="rounded-[22px] bg-[#c4edc6] p-5 text-[#1a1c19] shadow-sm transition-transform hover:-translate-y-0.5"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[#00652c]">
              Active Accounts
            </span>
            <Users className="h-4.5 w-4.5 text-[#00652c]" />
          </div>
          <p className="mt-3 font-mono-num text-[32px] font-bold leading-none">
            {managedUsers.filter((u) => u.accountStatus === "Active").length}
          </p>
          <p className="mt-2 text-[12px] text-[#3f493f]">
            {liveLots} live harvest listings
          </p>
        </Link>

        <Link
          href="/admin/logs"
          className="rounded-[22px] border border-[#becabc]/70 bg-white p-5 text-[#1a1c19] shadow-sm transition-transform hover:-translate-y-0.5"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[#496d4d]">
              Audit Events
            </span>
            <Activity className="h-4.5 w-4.5 text-[#00652c]" />
          </div>
          <p className="mt-3 font-mono-num text-[32px] font-bold leading-none">
            {activityLogs.length}
          </p>
          <p className="mt-2 text-[12px] text-[#3f493f]">
            Traceable order &amp; admin logs
          </p>
        </Link>
      </section>

      {/* Regional Weather & Severe Alert Control */}
      <section className="mt-7 rounded-[24px] bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-[20px] font-bold text-[#1a1c19]">
              Regional Weather &amp; Harvest Advisories
            </h2>
            <p className="mt-0.5 text-[13px] text-[#3f493f]">
              Broadcast updated storm or rain warnings to notify affected farmers
              and market buyers.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {weatherAdvisories.map((hub) => (
            <div
              key={hub.id}
              className={`rounded-[18px] border p-4 ${
                hub.alertLevel === "Severe"
                  ? "border-[#c5430f]/40 bg-[#fff1ed]"
                  : hub.alertLevel === "Watch"
                  ? "border-[#becabc] bg-[#f4f4ef]"
                  : "border-[#becabc]/60 bg-white"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <CloudRain
                    className={`h-4.5 w-4.5 ${
                      hub.alertLevel === "Severe"
                        ? "text-[#c5430f]"
                        : "text-[#00652c]"
                    }`}
                  />
                  <div>
                    <p className="font-display text-[15px] font-bold text-[#1a1c19]">
                      {hub.hubName}
                    </p>
                    <p className="font-mono-num text-[11px] text-[#3f493f]">
                      {hub.tempC}°C · {hub.rainChancePct}% rain · {hub.windKph}{" "}
                      km/h
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    hub.alertLevel === "Severe"
                      ? "bg-[#c5430f] text-white"
                      : hub.alertLevel === "Watch"
                      ? "bg-[#1a1c19] text-white"
                      : "bg-[#c4edc6] text-[#00652c]"
                  }`}
                >
                  {hub.alertLevel}
                </span>
              </div>

              <p className="mt-2.5 text-[13px] font-medium text-[#1a1c19]">
                {hub.advisoryText}
              </p>
              <p className="mt-1 text-[12px] text-[#3f493f]">{hub.actionTip}</p>

              <div className="mt-3 flex items-center justify-between border-t border-black/10 pt-2.5 text-[11px] text-[#6f7a6e]">
                <span>Updated {hub.updatedAt}</span>
                <button
                  type="button"
                  onClick={() => openWeatherEditor(hub)}
                  className="font-semibold text-[#00652c] hover:underline"
                >
                  Update alert level
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Split: Moderation Queue Preview & Latest Audit Logs */}
      <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-[24px] bg-white p-5 shadow-xs sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[18px] font-bold text-[#1a1c19]">
              Open Moderation Queue
            </h2>
            <Link
              href="/admin/moderation"
              className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#00652c] hover:underline"
            >
              <span>Manage all</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 space-y-2.5">
            {openReports.length === 0 ? (
              <p className="rounded-[14px] bg-[#f4f4ef] p-4 text-[13px] text-[#3f493f]">
                All moderation reports have been reviewed.
              </p>
            ) : (
              openReports.map((rep) => (
                <div
                  key={rep.id}
                  className="rounded-[16px] bg-[#f4f4ef] p-3.5 text-[13px]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[#1a1c19]">
                      {rep.targetLabel}
                    </span>
                    <span className="rounded-full bg-[#c5430f] px-2 py-0.5 text-[10px] font-semibold text-white">
                      {rep.targetType}
                    </span>
                  </div>
                  <p className="mt-1 text-[12px] text-[#3f493f]">{rep.reason}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-xs sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[18px] font-bold text-[#1a1c19]">
              Recent Audit Activity
            </h2>
            <Link
              href="/admin/logs"
              className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#00652c] hover:underline"
            >
              <span>Full audit log</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 space-y-2.5">
            {activityLogs.slice(0, 4).map((log) => (
              <div
                key={log.id}
                className="rounded-[16px] bg-[#f4f4ef] p-3.5 text-[13px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#1a1c19]">{log.action}</span>
                  <span className="font-mono-num text-[11px] text-[#6f7a6e]">
                    {log.timestamp}
                  </span>
                </div>
                <p className="mt-1 text-[12px] text-[#3f493f]">
                  {log.actorName} • {log.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Update Weather Advisory Modal */}
      {editingWeather && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
          <div className="animate-ag-card-pop w-full max-w-[460px] rounded-[24px] bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[20px] font-bold text-[#1a1c19]">
                Update {editingWeather.hubName} Advisory
              </h2>
              <button
                type="button"
                onClick={() => setEditingWeather(null)}
                className="flex size-8 items-center justify-center rounded-full bg-[#f4f4ef]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleWeatherSubmit} className="mt-4 space-y-4">
              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold">Alert level</span>
                <select
                  value={alertLevel}
                  onChange={(e) =>
                    setAlertLevel(
                      e.target.value as RegionalWeatherAdvisory["alertLevel"]
                    )
                  }
                  className="rounded-[12px] border border-[#1a1c19] px-3 py-2 text-[14px]"
                >
                  <option value="Normal">Normal (Clear Window)</option>
                  <option value="Watch">Watch (Light Showers Expected)</option>
                  <option value="Severe">Severe (Broadcast SMS &amp; Alert)</option>
                </select>
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold">
                  Forecast statement
                </span>
                <textarea
                  rows={2}
                  required
                  value={advisoryText}
                  onChange={(e) => setAdvisoryText(e.target.value)}
                  className="rounded-[12px] border border-[#1a1c19] p-3 text-[13px]"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold">
                  Pickup &amp; harvest guidance
                </span>
                <textarea
                  rows={2}
                  required
                  value={actionTip}
                  onChange={(e) => setActionTip(e.target.value)}
                  className="rounded-[12px] border border-[#1a1c19] p-3 text-[13px]"
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-full bg-[#00652c] py-3 text-[14px] font-semibold text-white hover:bg-[#005223]"
              >
                Save &amp; Notify Route Stakeholders
              </button>
            </form>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
