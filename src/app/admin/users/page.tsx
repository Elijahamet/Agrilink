"use client";

import React, { useState } from "react";
import { Ban, CheckCircle2, Search, ShieldAlert, ShieldCheck } from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useAgrilink } from "@/components/AgrilinkStore";

type UserFilter =
  | "All"
  | "Farmers"
  | "Buyers"
  | "Pending Verification"
  | "Suspended";

export default function AdminUsersPage() {
  const { managedUsers, toggleUserVerification, toggleUserSuspension } =
    useAgrilink();
  const [filter, setFilter] = useState<UserFilter>("All");
  const [search, setSearch] = useState("");

  const counts = {
    All: managedUsers.length,
    Farmers: managedUsers.filter((u) => u.role === "farmer").length,
    Buyers: managedUsers.filter((u) => u.role === "buyer").length,
    "Pending Verification": managedUsers.filter(
      (u) => u.role === "farmer" && !u.verified
    ).length,
    Suspended: managedUsers.filter((u) => u.accountStatus === "Suspended")
      .length,
  };

  const filtered = managedUsers.filter((u) => {
    const matchesFilter =
      filter === "All"
        ? true
        : filter === "Farmers"
        ? u.role === "farmer"
        : filter === "Buyers"
        ? u.role === "buyer"
        : filter === "Pending Verification"
        ? u.role === "farmer" && !u.verified
        : u.accountStatus === "Suspended";
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.organization.toLowerCase().includes(q) ||
      u.region.toLowerCase().includes(q) ||
      u.hubOrZone.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  return (
    <PortalShell role="admin">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#1a1c19] min-[380px]:text-[30px] sm:text-[38px]">
            Users &amp; Verification
          </h1>
          <p className="mt-1 text-[14px] text-[#3f493f]">
            Approve cooperative verification badges and manage account standing
            across the exchange.
          </p>
        </div>

        <label className="relative w-full sm:w-[270px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6f7a6e]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search farm, buyer, or hub..."
            className="w-full rounded-full border border-[#becabc] bg-white py-2.5 pl-10 pr-4 text-[13px] text-[#1a1c19] placeholder:text-[#6f7a6e] focus:outline-none focus:ring-2 focus:ring-[#00652c]"
          />
        </label>
      </div>

      {/* Filters */}
      <div
        role="group"
        aria-label="Filter users"
        className="mt-6 flex flex-wrap gap-2"
      >
        {(
          [
            "All",
            "Farmers",
            "Buyers",
            "Pending Verification",
            "Suspended",
          ] as UserFilter[]
        ).map((tab) => {
          const active = filter === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                active
                  ? "bg-[#00652c] text-white"
                  : "bg-white text-[#1a1c19] hover:bg-[#e4f5ea]"
              }`}
            >
              {tab} ({counts[tab]})
            </button>
          );
        })}
      </div>

      {/* User Cards */}
      <section className="mt-6 space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-[20px] bg-white py-10 text-center text-[14px] text-[#3f493f] shadow-xs">
            No user accounts match your filter.
          </div>
        ) : (
          filtered.map((user) => (
            <article
              key={user.id}
              className="flex flex-col justify-between gap-4 rounded-[20px] bg-white p-5 shadow-[0_2px_10px_rgba(13,34,22,0.04)] sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#f4f4ef] px-2.5 py-0.5 font-mono-num text-[10px] font-bold uppercase text-[#3f493f]">
                    {user.role}
                  </span>
                  <h2 className="font-display text-[17px] font-bold text-[#1a1c19]">
                    {user.organization}
                  </h2>
                  {user.role === "farmer" &&
                    (user.verified ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#c4edc6] px-2.5 py-0.5 text-[11px] font-semibold text-[#00652c]">
                        <ShieldCheck className="h-3 w-3" />
                        Verified Farm
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#fff1ed] px-2.5 py-0.5 text-[11px] font-semibold text-[#c5430f]">
                        <ShieldAlert className="h-3 w-3" />
                        Verification Pending
                      </span>
                    ))}
                  {user.accountStatus === "Suspended" && (
                    <span className="rounded-full bg-[#c5430f] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      Suspended
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[13px] text-[#3f493f]">
                  {user.name} • {user.region} ({user.hubOrZone}) •{" "}
                  <span className="font-mono-num">{user.phone}</span>
                </p>
                <p className="mt-1 text-[12px] text-[#6f7a6e]">
                  {user.cropsOrProduce.join(", ")} • {user.ordersCount} orders •
                  Joined {user.joinedAt}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {user.role === "farmer" && (
                  <button
                    type="button"
                    onClick={() => toggleUserVerification(user.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-semibold transition-colors ${
                      user.verified
                        ? "border border-[#becabc] bg-[#f4f4ef] text-[#1a1c19] hover:bg-[#fff1ed]"
                        : "bg-[#00652c] text-white hover:bg-[#005223]"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>
                      {user.verified ? "Revoke badge" : "Approve verification"}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => toggleUserSuspension(user.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-semibold transition-colors ${
                    user.accountStatus === "Suspended"
                      ? "bg-[#c4edc6] text-[#00652c] hover:bg-[#b2e7d2]"
                      : "bg-[#fff1ed] text-[#c5430f] hover:bg-[#c5430f] hover:text-white"
                  }`}
                >
                  <Ban className="h-3.5 w-3.5" />
                  <span>
                    {user.accountStatus === "Suspended"
                      ? "Reactivate"
                      : "Suspend"}
                  </span>
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </PortalShell>
  );
}
