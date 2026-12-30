"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeftRight,
  CalendarClock,
  ClipboardCheck,
  CloudRain,
  LayoutGrid,
  LogOut,
  Menu,
  Package,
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
  const {
    farmerOrders,
    buyerOrders,
    farmerProfile,
    buyerProfile,
    signInAs,
    signOut,
  } = useAgrilink();

  const pendingFarmerOrders = farmerOrders.filter(
    (o) => o.status === "Pending"
  ).length;
  const activeBuyerOrders = buyerOrders.filter(
    (o) => o.status === "Ready for Pickup" || o.status === "Confirmed"
  ).length;

  const navItems =
    role === "farmer"
      ? [
          { href: "/farmer", label: "Home", icon: LayoutGrid },
          {
            href: "/farmer/orders",
            label: "Orders",
            icon: ClipboardCheck,
            badge: pendingFarmerOrders > 0 ? pendingFarmerOrders : undefined,
          },
          { href: "/farmer/harvests", label: "Harvests", icon: Package },
          { href: "/farmer/pickups", label: "Pickups", icon: Truck },
          { href: "/farmer/profile", label: "Settings", icon: User },
        ]
      : [
          { href: "/buyer", label: "Home", icon: LayoutGrid },
          { href: "/buyer/browse", label: "Browse Market", icon: Store },
          {
            href: "/buyer/orders",
            label: "Orders",
            icon: ClipboardCheck,
            badge: activeBuyerOrders > 0 ? activeBuyerOrders : undefined,
          },
          { href: "/buyer/pickups", label: "Pickups", icon: Truck },
          { href: "/buyer/profile", label: "Settings", icon: User },
        ];

  const isActive = (href: string) =>
    href === "/farmer" || href === "/buyer"
      ? pathname === href
      : pathname.startsWith(href);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#00652c] px-5 py-6 text-white">
      <div>
        {/* Brand */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 px-1"
        >
          <div className="flex size-9 items-center justify-center rounded-[10px] bg-[#005223]">
            <img
              src="/assets/figma/99c2f18bc8660db2.svg"
              alt="Agrilink"
              width={18}
              height={18}
              className="h-[18px] w-[18px]"
            />
          </div>
          <span className="font-display text-[20px] font-bold tracking-[-0.02em] text-white">
            Agrilink<span className="text-[#c4edc6]">.</span>
          </span>
        </Link>

        {/* Workspace Identity Pill */}
        <Link
          href={role === "farmer" ? "/farmer/profile" : "/buyer/profile"}
          onClick={() => setMobileOpen(false)}
          className="mt-6 block rounded-[14px] bg-[#005223] p-3.5 transition-colors hover:bg-[#00461d]"
        >
          <p className="truncate text-[13px] font-bold text-white">
            {role === "farmer"
              ? farmerProfile.farmName
              : buyerProfile.businessName}
          </p>
          <p className="mt-0.5 font-mono-num text-[10px] font-semibold uppercase tracking-[0.06em] text-[#c4edc6]">
            {role === "farmer" ? "Grower Portal" : "Buyer Portal"}
          </p>
        </Link>

        {/* Nav */}
        <nav
          aria-label={role === "farmer" ? "Farmer workspace" : "Buyer workspace"}
          className="mt-6 flex flex-col gap-1.5"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between rounded-[14px] px-3.5 py-2.5 text-[14px] transition-all ${
                  active
                    ? "bg-[#c4edc6] font-bold text-[#1a1c19] shadow-xs"
                    : "font-medium text-white/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span
                    className={`flex h-5 min-w-[22px] items-center justify-center rounded-full px-1.5 font-mono-num text-[11px] font-semibold ${
                      active
                        ? "bg-[#00652c] text-white"
                        : "bg-[#c5430f] text-white"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Status + Role Switch + Log Out */}
      <div className="mt-6 flex flex-col gap-3">
        {role === "farmer" ? (
          <div className="flex items-start gap-2.5 rounded-[14px] bg-[#005223] p-3">
            <CloudRain className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#ffb399]" />
            <div>
              <p className="text-[12px] font-semibold leading-[15px] text-white">
                Rain Alert • 16:00
              </p>
              <p className="mt-0.5 text-[11px] leading-[15px] text-[#d3ffd5]">
                Aburi corridor • Load early
              </p>
            </div>
          </div>
        ) : (
          <Link
            href="/buyer/pickups"
            onClick={() => setMobileOpen(false)}
            className="flex items-start gap-2.5 rounded-[14px] bg-[#005223] p-3 transition-colors hover:bg-[#00461d]"
          >
            <CalendarClock className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#c4edc6]" />
            <div>
              <p className="text-[12px] font-semibold leading-[15px] text-white">
                Pickup Today • 14:30
              </p>
              <p className="mt-0.5 font-mono-num text-[11px] leading-[15px] text-[#c4edc6]">
                Aburi Hub • PIN 4829
              </p>
            </div>
          </Link>
        )}

        <Link
          href={role === "farmer" ? "/buyer" : "/farmer"}
          onClick={() => {
            setMobileOpen(false);
            signInAs(role === "farmer" ? "buyer" : "farmer");
          }}
          className="flex items-center justify-center gap-2 rounded-full bg-[#005223] px-4 py-2.5 text-[12px] font-semibold text-[#c4edc6] transition-colors hover:bg-[#00461d]"
        >
          <ArrowLeftRight className="h-3.5 w-3.5" />
          <span>Switch to {role === "farmer" ? "Buyer" : "Farmer"}</span>
        </Link>

        <Link
          href="/login"
          onClick={() => {
            setMobileOpen(false);
            signOut();
          }}
          className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[12px] font-semibold text-white/85 transition-colors hover:bg-white/10 hover:text-white"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Log out</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#f4f4ef] lg:flex-row">
      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-[#00652c] px-4 text-white shadow-sm lg:hidden">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-[9px] bg-[#005223]">
            <img
              src="/assets/figma/99c2f18bc8660db2.svg"
              alt="Agrilink"
              width={16}
              height={16}
              className="h-4 w-4"
            />
          </div>
          <span className="font-display text-[18px] font-bold tracking-[-0.02em] text-white">
            Agrilink<span className="text-[#c4edc6]">.</span>
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="flex size-10 items-center justify-center rounded-full bg-[#005223] text-white"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="h-dvh w-[264px] max-w-[82vw] overflow-y-auto bg-[#00652c]">
            {sidebarContent}
          </div>
          <button
            type="button"
            className="flex-1 bg-black/45"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
          />
        </div>
      )}

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-[248px] shrink-0 bg-[#00652c] lg:sticky lg:top-0 lg:block lg:h-screen lg:overflow-y-auto">
        {sidebarContent}
      </aside>

      {/* Main Warm-Cream Workspace */}
      <main className="min-w-0 flex-1 bg-[#f4f4ef] px-4 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
        <div className="mx-auto w-full max-w-[1040px]">{children}</div>
      </main>
    </div>
  );
}
