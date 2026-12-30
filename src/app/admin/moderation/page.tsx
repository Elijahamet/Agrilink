"use client";

import React, { useState } from "react";
import { Check, Eye, EyeOff, Flag, Search } from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useAgrilink } from "@/components/AgrilinkStore";
import { ContentReport } from "@/data/agrilink";

type ReportFilter = "All" | ContentReport["status"];

export default function AdminModerationPage() {
  const { reports, reviews, farmerHarvests, moderateReport } = useAgrilink();
  const [filter, setFilter] = useState<ReportFilter>("All");
  const [search, setSearch] = useState("");

  const counts = {
    All: reports.length,
    Open: reports.filter((r) => r.status === "Open").length,
    Actioned: reports.filter((r) => r.status === "Actioned").length,
    Dismissed: reports.filter((r) => r.status === "Dismissed").length,
  };

  const filtered = reports.filter((r) => {
    const matchesStatus = filter === "All" || r.status === filter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      r.targetLabel.toLowerCase().includes(q) ||
      r.reason.toLowerCase().includes(q) ||
      r.reportedByName.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const isTargetHidden = (rep: ContentReport) => {
    if (rep.targetType === "review") {
      return Boolean(reviews.find((rv) => rv.id === rep.targetId)?.hidden);
    }
    return (
      farmerHarvests.find((h) => h.id === rep.targetId)?.status === "Paused"
    );
  };

  return (
    <PortalShell role="admin">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#1a1c19] min-[380px]:text-[30px] sm:text-[38px]">
            Content Moderation
          </h1>
          <p className="mt-1 text-[14px] text-[#3f493f]">
            Review reported produce listings and disputed buyer reviews to
            maintain marketplace integrity.
          </p>
        </div>

        <label className="relative w-full sm:w-[270px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6f7a6e]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search reported items..."
            className="w-full rounded-full border border-[#becabc] bg-white py-2.5 pl-10 pr-4 text-[13px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
          />
        </label>
      </div>

      {/* Filters */}
      <div
        role="group"
        aria-label="Filter reports by status"
        className="mt-6 flex flex-wrap gap-2"
      >
        {(["All", "Open", "Actioned", "Dismissed"] as ReportFilter[]).map(
          (status) => {
            const active = filter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setFilter(status)}
                className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                  active
                    ? "bg-[#00652c] text-white"
                    : "bg-white text-[#1a1c19] hover:bg-[#e4f5ea]"
                }`}
              >
                {status} ({counts[status]})
              </button>
            );
          }
        )}
      </div>

      {/* Report Items */}
      <section className="mt-6 space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-[20px] bg-white py-10 text-center text-[14px] text-[#3f493f] shadow-xs">
            No moderation reports match your filter.
          </div>
        ) : (
          filtered.map((rep) => {
            const hidden = isTargetHidden(rep);
            return (
              <article
                key={rep.id}
                className="flex flex-col justify-between gap-4 rounded-[20px] bg-white p-5 shadow-[0_2px_10px_rgba(13,34,22,0.04)] sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Flag className="h-4 w-4 text-[#c5430f]" />
                    <h2 className="font-display text-[17px] font-bold text-[#1a1c19]">
                      {rep.targetLabel}
                    </h2>
                    <span className="rounded-full bg-[#f4f4ef] px-2.5 py-0.5 font-mono-num text-[10px] font-semibold uppercase text-[#3f493f]">
                      {rep.targetType}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        rep.status === "Open"
                          ? "bg-[#c5430f] text-white"
                          : rep.status === "Actioned"
                          ? "bg-[#c4edc6] text-[#00652c]"
                          : "bg-[#f4f4ef] text-[#3f493f]"
                      }`}
                    >
                      {rep.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] text-[#1a1c19]">
                    Reason: {rep.reason}
                  </p>
                  <p className="mt-1 text-[12px] text-[#6f7a6e]">
                    Reported by {rep.reportedByName} ({rep.reportedByRole}) •{" "}
                    {rep.createdAt}
                  </p>
                  {rep.resolutionNote && (
                    <p className="mt-1 text-[12px] font-semibold text-[#00652c]">
                      Resolution: {rep.resolutionNote}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {hidden ? (
                    <button
                      type="button"
                      onClick={() =>
                        moderateReport(rep.id, "restore_content")
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#e4f5ea] px-4 py-2 text-[12px] font-semibold text-[#00652c] hover:bg-[#c4edc6]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Restore content</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => moderateReport(rep.id, "hide_content")}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#c5430f] px-4 py-2 text-[12px] font-semibold text-white hover:bg-[#9f3000]"
                    >
                      <EyeOff className="h-3.5 w-3.5" />
                      <span>
                        {rep.targetType === "review"
                          ? "Hide review"
                          : "Pause listing"}
                      </span>
                    </button>
                  )}

                  {rep.status === "Open" && (
                    <button
                      type="button"
                      onClick={() => moderateReport(rep.id, "dismiss")}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#becabc] bg-white px-4 py-2 text-[12px] font-semibold text-[#1a1c19] hover:bg-[#f4f4ef]"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Dismiss</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })
        )}
      </section>
    </PortalShell>
  );
}
