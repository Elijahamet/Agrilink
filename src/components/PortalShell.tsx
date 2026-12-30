"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  ArrowLeftRight,
  Bell,
  CheckCheck,
  ClipboardCheck,
  CloudRain,
  Flag,
  LayoutGrid,
  Lock,
  LogOut,
  Menu,
  Package,
  ShieldCheck,
  Store,
  Truck,
  User,
  Users,
  X,
} from "lucide-react";
import { UserRole, useAgrilink } from "@/components/AgrilinkStore";

interface PortalShellProps {
  role: UserRole;
  children: React.ReactNode;
}

const ROLE_LABELS: Record<UserRole, string> = {
  farmer: "Farmer",
  buyer: "Buyer",
  admin: "Administrator",
};

export function PortalShell({ role, children }: PortalShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const {
    authRole,
    signInAs,
    signOut,
    farmerOrders,
    buyerOrders,
    farmerProfile,
    buyerProfile,
    managedUsers,
    reports,
    notifications,
    weatherAdvisories,
    markNotificationRead,
    markAllNotificationsRead,
  } = useAgrilink();

  const pendingFarmerOrders = farmerOrders.filter(
    (o) => o.status === "Pending"
  ).length;
  const activeBuyerOrders = buyerOrders.filter(
    (o) => o.status === "Ready for Pickup" || o.status === "Confirmed"
  ).length;
  const pendingVerifications = managedUsers.filter(
    (u) => u.role === "farmer" && !u.verified
  ).length;
  const openReports = reports.filter((r) => r.status === "Open").length;

  const roleNotifications = notifications.filter((n) => n.targetRole === role);
  const unreadCount = roleNotifications.filter((n) => !n.read).length;

  const activeWeatherAlert =
    weatherAdvisories.find((w) => w.alertLevel === "Severe") ||
    weatherAdvisories.find((w) => w.alertLevel === "Watch") ||
    weatherAdvisories[0];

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
      : role === "buyer"
      ? [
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
        ]
      : [
          { href: "/admin", label: "Overview", icon: LayoutGrid },
          {
            href: "/admin/users",
            label: "Users & Verify",
            icon: Users,
            badge: pendingVerifications > 0 ? pendingVerifications : undefined,
          },
          {
            href: "/admin/moderation",
            label: "Moderation",
            icon: Flag,
            badge: openReports > 0 ? openReports : undefined,
          },
          { href: "/admin/logs", label: "Audit Logs", icon: Activity },
        ];

  const isActive = (href: string) =>
    href === "/farmer" || href === "/buyer" || href === "/admin"
      ? pathname === href
      : pathname.startsWith(href);

  const identityTitle =
    role === "farmer"
      ? farmerProfile.farmName
      : role === "buyer"
      ? buyerProfile.businessName
      : "Exchange Oversight";

  const identitySub =
    role === "farmer"
      ? "Grower Portal"
      : role === "buyer"
      ? "Buyer Portal"
      : "Administrator";

  const rbacAuthorized = authRole === role;

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#00652c] px-5 py-6 text-white">
      <div>
        {/* Brand & Notification Bell */}
        <div className="flex items-center justify-between gap-2 px-1">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5"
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

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setNotifOpen(true);
            }}
            aria-label={`Notifications (${unreadCount} unread)`}
            className="relative flex size-9 items-center justify-center rounded-full bg-[#005223] text-white transition-colors hover:bg-[#00461d]"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="font-mono-num absolute -right-1 -top-1 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#c5430f] px-1 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>
        </div>

        {/* Workspace Identity Pill */}
        <Link
          href={
            role === "farmer"
              ? "/farmer/profile"
              : role === "buyer"
              ? "/buyer/profile"
              : "/admin"
          }
          onClick={() => setMobileOpen(false)}
          className="mt-6 block rounded-[14px] bg-[#005223] p-3.5 transition-colors hover:bg-[#00461d]"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[13px] font-bold text-white">
              {identityTitle}
            </p>
            {role === "admin" && (
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#c4edc6]" />
            )}
          </div>
          <p className="mt-0.5 font-mono-num text-[10px] font-semibold uppercase tracking-[0.06em] text-[#c4edc6]">
            {identitySub}
          </p>
        </Link>

        {/* Nav */}
        <nav
          aria-label={`${ROLE_LABELS[role]} workspace`}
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

      {/* Role Switch & Log Out */}
      <div className="mt-6 flex flex-col gap-2.5">
        <div className="grid grid-cols-2 gap-1.5">
          {(["farmer", "buyer", "admin"] as UserRole[])
            .filter((r) => r !== role)
            .map((targetRole) => (
              <Link
                key={targetRole}
                href={`/${targetRole}`}
                onClick={() => {
                  setMobileOpen(false);
                  signInAs(targetRole);
                }}
                className="flex items-center justify-center gap-1 rounded-full bg-[#005223] px-2.5 py-2 text-[11px] font-semibold text-[#c4edc6] transition-colors hover:bg-[#00461d]"
              >
                <ArrowLeftRight className="h-3 w-3" />
                <span>{targetRole === "admin" ? "Admin" : ROLE_LABELS[targetRole]}</span>
              </Link>
            ))}
        </div>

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

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setNotifOpen(true)}
            aria-label={`Notifications (${unreadCount} unread)`}
            className="relative flex size-10 items-center justify-center rounded-full bg-[#005223] text-white"
          >
            <Bell className="h-4.5 w-4.5" />
            {unreadCount > 0 && (
              <span className="font-mono-num absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#c5430f] px-1 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="flex size-10 items-center justify-center rounded-full bg-[#005223] text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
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
      <aside className="hidden w-[256px] shrink-0 bg-[#00652c] lg:sticky lg:top-0 lg:block lg:h-screen lg:overflow-y-auto">
        {sidebarContent}
      </aside>

      {/* Main Warm-Cream Workspace */}
      <main className="min-w-0 flex-1 bg-[#f4f4ef] px-4 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
        <div className="mx-auto w-full max-w-[1040px]">
          {rbacAuthorized ? (
            <>
              {children}

              {/* Route Weather & Heavy Rain Advisory (inside page body, outside nav bar) */}
              {activeWeatherAlert && pathname !== "/admin" && (
                <section
                  aria-label="Regional route weather advisory"
                  className={`mt-8 flex flex-col justify-between gap-4 rounded-[22px] border p-5 shadow-xs sm:flex-row sm:items-center sm:px-6 ${
                    activeWeatherAlert.alertLevel === "Severe"
                      ? "border-[#c5430f]/35 bg-[#fff1ed] text-[#1a1c19]"
                      : activeWeatherAlert.alertLevel === "Watch"
                      ? "border-[#becabc] bg-white text-[#1a1c19]"
                      : "border-[#00652c]/25 bg-[#e4f5ea]/75 text-[#1a1c19]"
                  }`}
                >
                  <div className="flex items-start gap-3.5 sm:items-center">
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-full ${
                        activeWeatherAlert.alertLevel === "Severe"
                          ? "bg-[#c5430f] text-white"
                          : "bg-[#00652c] text-white"
                      }`}
                    >
                      <CloudRain className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.05em] ${
                            activeWeatherAlert.alertLevel === "Severe"
                              ? "bg-[#c5430f] text-white"
                              : "bg-[#c4edc6] text-[#00652c]"
                          }`}
                        >
                          {activeWeatherAlert.alertLevel} Weather •{" "}
                          {activeWeatherAlert.hubName}
                        </span>
                        <span className="font-mono-num text-[12px] font-semibold text-[#3f493f]">
                          {activeWeatherAlert.tempC}°C ·{" "}
                          {activeWeatherAlert.rainChancePct}% rain ·{" "}
                          {activeWeatherAlert.windKph} km/h
                        </span>
                      </div>
                      <p className="mt-1.5 font-display text-[15px] font-bold text-[#1a1c19]">
                        {activeWeatherAlert.condition}
                      </p>
                      <p className="mt-0.5 text-[13px] text-[#3f493f]">
                        {activeWeatherAlert.advisoryText}{" "}
                        {activeWeatherAlert.actionTip}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={
                      role === "farmer"
                        ? "/farmer/pickups"
                        : role === "buyer"
                        ? "/buyer/pickups"
                        : "/admin"
                    }
                    className="shrink-0 self-start rounded-full border border-[#becabc] bg-white px-4 py-2 text-[12px] font-semibold text-[#1a1c19] transition-colors hover:bg-[#e4f5ea] sm:self-auto"
                  >
                    {role === "admin"
                      ? "Manage Advisories"
                      : "View Pickup Window"}
                  </Link>
                </section>
              )}
            </>
          ) : (
            <section className="mx-auto max-w-[560px] rounded-[26px] border border-[#becabc]/70 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex size-12 items-center justify-center rounded-full bg-[#e4f5ea] text-[#00652c]">
                <Lock className="h-5 w-5" />
              </div>
              <span className="mt-4 inline-block rounded-full bg-[#c4edc6] px-3 py-1 font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[#00652c]">
                Role-Based Access Control
              </span>
              <h1 className="mt-3 font-display text-[26px] font-extrabold leading-tight text-[#1a1c19]">
                {ROLE_LABELS[role]} session required
              </h1>
              <p className="mt-2 text-[14px] leading-[21px] text-[#3f493f]">
                {authRole
                  ? `You are currently signed in under the ${ROLE_LABELS[authRole]} role. Protected ${ROLE_LABELS[role].toLowerCase()} workflows and contact records require matching role permissions.`
                  : `This protected ${ROLE_LABELS[role].toLowerCase()} workspace requires authentication before viewing private order details, contact numbers, or moderation tools.`}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/login?role=${role}`}
                  className="rounded-full bg-[#00652c] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#005223]"
                >
                  Log in as {ROLE_LABELS[role]}
                </Link>
                <button
                  type="button"
                  onClick={() => signInAs(role)}
                  className="rounded-full border border-[#becabc] bg-[#f4f4ef] px-5 py-2.5 text-[13px] font-semibold text-[#1a1c19] transition-colors hover:bg-[#c4edc6]"
                >
                  Authorize {ROLE_LABELS[role]} Session
                </button>
                {authRole && (
                  <Link
                    href={`/${authRole}`}
                    className="rounded-full px-4 py-2.5 text-[13px] font-semibold text-[#00652c] hover:underline"
                  >
                    Return to {ROLE_LABELS[authRole]} Portal
                  </Link>
                )}
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Notifications Drawer Modal */}
      {notifOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/45 backdrop-blur-xs">
          <button
            type="button"
            aria-label="Close notifications backdrop"
            className="h-full flex-1"
            onClick={() => setNotifOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="In-app notifications"
            className="flex h-dvh w-full max-w-[420px] flex-col bg-[#f4f4ef] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#becabc]/60 bg-white px-5 py-4">
              <div>
                <h2 className="font-display text-[19px] font-bold text-[#1a1c19]">
                  Notifications
                </h2>
                <p className="text-[12px] text-[#3f493f]">
                  In-app, SMS, &amp; push dispatch alerts for{" "}
                  {ROLE_LABELS[role]}s
                </p>
              </div>
              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={() => markAllNotificationsRead(role)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#e4f5ea] px-3 py-1 text-[11px] font-semibold text-[#00652c] hover:bg-[#c4edc6]"
                  >
                    <CheckCheck className="h-3.5 w-3.5" />
                    <span>Mark all</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setNotifOpen(false)}
                  aria-label="Close notifications"
                  className="flex size-8 items-center justify-center rounded-full bg-[#f4f4ef] text-[#1a1c19]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {roleNotifications.length === 0 ? (
                <div className="rounded-[18px] bg-white p-6 text-center text-[13px] text-[#3f493f]">
                  No notifications yet.
                </div>
              ) : (
                roleNotifications.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      markNotificationRead(item.id);
                      setNotifOpen(false);
                    }}
                    className={`block rounded-[18px] border p-4 transition-colors ${
                      item.read
                        ? "border-[#becabc]/40 bg-white/75"
                        : "border-[#00652c]/30 bg-white shadow-xs"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.04em] ${
                          item.category === "Weather"
                            ? "bg-[#c5430f] text-white"
                            : "bg-[#e4f5ea] text-[#00652c]"
                        }`}
                      >
                        {item.channelTag}
                      </span>
                      <span className="font-mono-num text-[11px] text-[#6f7a6e]">
                        {item.createdAt}
                      </span>
                    </div>
                    <p className="mt-2 font-display text-[15px] font-bold text-[#1a1c19]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[13px] leading-[19px] text-[#3f493f]">
                      {item.message}
                    </p>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
