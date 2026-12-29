"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarClock,
  ClipboardCheck,
  CloudRain,
  LayoutGrid,
  Menu,
  Package,
  ShieldCheck,
  Store,
  Truck,
  User,
  X,
} from "lucide-react";
import { useAgrilink } from "@/components/AgrilinkStore";

interface PortalShellProps {
  role: "farmer" | "buyer";
  children: React.ReactNode;
}

export function PortalShell({ role, children }: PortalShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { farmerOrders, buyerOrders, farmerProfile, buyerProfile } =
    useAgrilink();

  const pendingFarmerOrders = farmerOrders.filter(
    (o) => o.status === "Pending"
  ).length;
  const activeBuyerOrders = buyerOrders.filter(
    (o) => o.status === "Ready for Pickup" || o.status === "Confirmed"
  ).length;

  const navItems =
    role === "farmer"
      ? [
          { href: "/farmer", label: "Overview", icon: LayoutGrid },
          {
            href: "/farmer/orders",
            label: "Orders",
            icon: ClipboardCheck,
            badge: pendingFarmerOrders > 0 ? pendingFarmerOrders : undefined,
          },
          { href: "/farmer/harvests", label: "My Harvests", icon: Package },
          { href: "/farmer/pickups", label: "Pickups", icon: Truck },
          { href: "/farmer/profile", label: "Farm Profile", icon: User },
        ]
      : [
          { href: "/buyer", label: "Overview", icon: LayoutGrid },
          { href: "/buyer/browse", label: "Browse Produce", icon: Store },
          {
            href: "/buyer/orders",
            label: "My Orders",
            icon: ClipboardCheck,
            badge: activeBuyerOrders > 0 ? activeBuyerOrders : undefined,
          },
          { href: "/buyer/pickups", label: "Pickups", icon: Truck },
          { href: "/buyer/profile", label: "Buyer Profile", icon: User },
        ];

  const isActive = (href: string) =>
    href === "/farmer" || href === "/buyer"
      ? pathname === href
      : pathname.startsWith(href);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#b2e7d2] px-6 py-6 text-[#1a1c19]">
      <div>
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-[10px] bg-[#00652c]">
            <img
              src="/assets/figma/99c2f18bc8660db2.svg"
              alt="Agrilink"
              width={20}
              height={20}
              className="h-5 w-5"
            />
          </div>
          <span className="font-display text-[20px] font-semibold text-[#1a1c19]">
            Agrilink
          </span>
        </Link>

        {/* Nav */}
        <nav
          aria-label={role === "farmer" ? "Farmer workspace" : "Buyer workspace"}
          className="mt-8 flex flex-col gap-1"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between rounded-full px-3.5 py-2.5 text-[14px] transition-colors ${
                  active
                    ? "bg-white font-semibold text-[#1a1c19] shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                    : "font-medium text-[#1a1c19]/85 hover:bg-white/45"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span className="flex h-[18px] min-w-[22px] items-center justify-center rounded-full bg-white px-1.5 font-mono-num text-[11px] font-semibold text-[#1a1c19]">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Alert + Identity */}
      <div className="mt-6 flex flex-col gap-4 border-t border-[#94c9b4] pt-5">
        {role === "farmer" ? (
          <div className="flex items-start gap-2.5 rounded-[12px] bg-[#d4d5c3]/80 p-3">
            <CloudRain className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#9f3000]" />
            <div>
              <p className="text-[12px] font-semibold leading-[15px] text-[#9f3000]">
                Rain Alert • 16:00
              </p>
              <p className="mt-0.5 text-[12px] leading-[16px] text-[#3f493f]">
                Aburi • Load early
              </p>
            </div>
          </div>
        ) : (
          <Link
            href="/buyer/pickups"
            className="flex items-start gap-2.5 rounded-[12px] bg-white/55 p-3 transition-colors hover:bg-white/75"
          >
            <CalendarClock className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#00652c]" />
            <div>
              <p className="text-[12px] font-semibold leading-[15px] text-[#00652c]">
                Pickup Today • 14:30
              </p>
              <p className="mt-0.5 text-[12px] leading-[16px] text-[#3f493f]">
                Aburi Hub • PIN 4829
              </p>
            </div>
          </Link>
        )}

        <div className="flex items-center justify-between gap-2">
          <Link
            href={role === "farmer" ? "/farmer/profile" : "/buyer/profile"}
            className="flex items-center gap-2.5"
          >
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#00652c] text-white">
              {role === "farmer" ? (
                <ShieldCheck className="h-4 w-4" />
              ) : (
                <Store className="h-4 w-4" />
              )}
            </div>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold leading-[18px] text-[#1a1c19]">
                {role === "farmer"
                  ? farmerProfile.farmName
                  : buyerProfile.businessName}
              </p>
              <p className="truncate text-[12px] leading-[16px] text-[#3f493f]">
                {role === "farmer"
                  ? farmerProfile.region
                  : "Accra Central"}
              </p>
            </div>
          </Link>
        </div>

        <div className="flex items-center justify-between text-[12px] font-semibold text-[#3f493f]">
          <Link
            href={role === "farmer" ? "/buyer" : "/farmer"}
            onClick={() => setMobileOpen(false)}
            className="py-1.5 hover:text-[#00652c] hover:underline"
          >
            Switch to {role === "farmer" ? "Buyer" : "Farmer"}
          </Link>
          <Link
            href="/login"
            onClick={() => setMobileOpen(false)}
            className="py-1.5 hover:text-[#00652c] hover:underline"
          >
            Sign out
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#e4f5ea] lg:flex-row">
      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#becabc] bg-[#b2e7d2]/95 px-4 backdrop-blur-sm lg:hidden">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-[8px] bg-[#00652c]">
            <img
              src="/assets/figma/99c2f18bc8660db2.svg"
              alt="Agrilink"
              width={18}
              height={18}
              className="h-[18px] w-[18px]"
            />
          </div>
          <span className="font-display text-[18px] font-semibold text-[#1a1c19]">
            Agrilink
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="flex size-10 items-center justify-center rounded-lg bg-white/75 text-[#1a1c19]"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="h-dvh w-[264px] max-w-[82vw] overflow-y-auto border-r border-[#becabc] bg-[#b2e7d2]">
            {sidebarContent}
          </div>
          <button
            type="button"
            className="flex-1 bg-black/35"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
          />
        </div>
      )}

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-[256px] shrink-0 border-r border-[#becabc] bg-[#b2e7d2] lg:sticky lg:top-0 lg:block lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Main Workspace */}
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
        <div className="mx-auto w-full max-w-[960px]">{children}</div>
      </main>
    </div>
  );
}
