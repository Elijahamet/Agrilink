"use client";

import React, { useState } from "react";
import { Activity, Search } from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useAgrilink } from "@/components/AgrilinkStore";
import { ActivityLogItem } from "@/data/agrilink";

type LogFilter = "All" | ActivityLogItem["category"];

export default function AdminLogsPage() {
  const { activityLogs } = useAgrilink();
  const [filter, setFilter] = useState<LogFilter>("All");
  const [search, setSearch] = useState("");

  const filtered = activityLogs.filter((log) => {
    const matchesCat = filter === "All" || log.category === filter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      log.action.toLowerCase().includes(q) ||
      log.details.toLowerCase().includes(q) ||
      log.actorName.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <PortalShell role="admin">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#1a1c19] min-[380px]:text-[30px] sm:text-[38px]">
            Audit &amp; Activity Logs
          </h1>
          <p className="mt-1 text-[14px] text-[#3f493f]">
            Chronological log of order status updates, verification reviews,
            moderation actions, and weather broadcasts.
          </p>
        </div>

        <label className="relative w-full sm:w-[270px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6f7a6e]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search actor, order #, action..."
            className="w-full rounded-full border border-[#becabc] bg-white py-2.5 pl-10 pr-4 text-[13px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
          />
        </label>
      </div>

      {/* Category Filter Pills */}
      <div
        role="group"
        aria-label="Filter activity logs by category"
        className="mt-6 flex flex-wrap gap-2"
      >
        {(
          [
            "All",
            "Order",
            "Pickup",
            "Listing",
            "Verification",
            "Moderation",
            "Weather",
            "Auth",
          ] as LogFilter[]
        ).map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                active
                  ? "bg-[#00652c] text-white"
                  : "bg-white text-[#1a1c19] hover:bg-[#e4f5ea]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Audit Log Rows */}
      <section className="mt-6 overflow-hidden rounded-[22px] border border-[#becabc]/65 bg-white shadow-xs">
        <div className="divide-y divide-[#f4f4ef]">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-[14px] text-[#3f493f]">
              No activity log entries match your current filter.
            </div>
          ) : (
            filtered.map((log) => (
              <div
                key={log.id}
                className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Activity className="h-3.5 w-3.5 text-[#00652c]" />
                    <span className="rounded-full bg-[#e4f5ea] px-2.5 py-0.5 font-mono-num text-[10px] font-semibold text-[#00652c]">
                      {log.category}
                    </span>
                    <span className="font-display text-[15px] font-bold text-[#1a1c19]">
                      {log.action}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] text-[#3f493f]">
                    {log.details}
                  </p>
                </div>

                <div className="shrink-0 text-left sm:text-right">
                  <p className="text-[12px] font-semibold text-[#1a1c19]">
                    {log.actorName} ({log.actorRole})
                  </p>
                  <p className="font-mono-num text-[11px] text-[#6f7a6e]">
                    {log.timestamp}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </PortalShell>
  );
}
