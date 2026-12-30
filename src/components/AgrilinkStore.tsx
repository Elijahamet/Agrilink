"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import {
  ActivityLogItem,
  BuyerOrderItem,
  CollectionPoint,
  ContentReport,
  FarmerOrderItem,
  HarvestItem,
  INITIAL_ACTIVITY_LOGS,
  INITIAL_BUYER_MARKETPLACE,
  INITIAL_BUYER_ORDERS,
  INITIAL_BUYER_PICKUPS,
  INITIAL_FARMER_HARVESTS,
  INITIAL_FARMER_HUBS,
  INITIAL_FARMER_ORDERS,
  INITIAL_FARMER_PICKUPS,
  INITIAL_MANAGED_USERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_REPORTS,
  INITIAL_REVIEWS,
  INITIAL_WEATHER_ADVISORIES,
  ManagedUser,
  NotificationItem,
  PickupScheduleItem,
  ProduceReview,
  RegionalWeatherAdvisory,
} from "@/data/agrilink";

export type UserRole = "farmer" | "buyer" | "admin";

export interface FarmerProfileData {
  farmName: string;
  contactName: string;
  phone: string;
  region: string;
  landmark: string;
  crops: string[];
  momoNumber: string;
  rainSms: boolean;
  newOrderPing: boolean;
  driverArrivalPing: boolean;
}

export interface BuyerProfileData {
  businessName: string;
  buyerName: string;
  phone: string;
  marketZone: string;
  preferredHub: string;
  sourcedProduce: string[];
  momoNumber: string;
  orderAlerts: boolean;
  weatherAlerts: boolean;
  pickupPinSms: boolean;
}

const STORAGE_KEY = "agrilink_exchange_v2";

interface PersistedState {
  authRole: UserRole | null;
  farmerHarvests: HarvestItem[];
  farmerOrders: FarmerOrderItem[];
  farmerPickups: PickupScheduleItem[];
  farmerHubs: CollectionPoint[];
  farmGateOpen: boolean;
  farmerProfile: FarmerProfileData;
  buyerMarketplace: HarvestItem[];
  buyerOrders: BuyerOrderItem[];
  buyerPickups: PickupScheduleItem[];
  buyerProfile: BuyerProfileData;
  managedUsers: ManagedUser[];
  reviews: ProduceReview[];
  reports: ContentReport[];
  notifications: NotificationItem[];
  activityLogs: ActivityLogItem[];
  weatherAdvisories: RegionalWeatherAdvisory[];
}

interface AgrilinkContextValue extends PersistedState {
  signInAs: (role: UserRole) => void;
  signOut: () => void;
  resetDemoState: () => void;
  updateFarmerOrderStatus: (
    id: string,
    status: FarmerOrderItem["status"],
    feedbackNote?: string
  ) => void;
  adjustHarvestStock: (id: string, delta: number) => void;
  toggleHarvestPause: (id: string) => void;
  addFarmerHarvest: (item: Omit<HarvestItem, "id" | "farm" | "rating">) => void;
  editFarmerHarvest: (
    id: string,
    updates: Partial<
      Pick<
        HarvestItem,
        | "name"
        | "category"
        | "grade"
        | "unitLabel"
        | "weightKg"
        | "hub"
        | "priceGhs"
        | "stock"
        | "pickupSlot"
        | "pickupSlots"
        | "description"
        | "image"
      >
    >
  ) => void;
  toggleFarmGate: () => void;
  verifyFarmerPickupPin: (pin: string) => { ok: boolean; message: string };
  markPickupHandedOver: (id: string) => void;
  addFarmerPickupWindow: (pickup: Omit<PickupScheduleItem, "id">) => void;
  toggleFarmerHub: (id: string) => void;
  saveFarmerProfile: (data: FarmerProfileData) => void;
  toggleMarketplaceLike: (id: string) => void;
  placeQuickOrder: (
    item: HarvestItem,
    crates: number,
    slot: string
  ) => BuyerOrderItem;
  cancelBuyerOrder: (id: string) => void;
  saveBuyerProfile: (data: BuyerProfileData) => void;
  submitBuyerReview: (input: {
    orderId: string;
    harvestId: string;
    farmName: string;
    produce: string;
    rating: number;
    comment: string;
  }) => void;
  submitContentReport: (input: {
    targetType: "listing" | "review";
    targetId: string;
    targetLabel: string;
    reason: string;
  }) => void;
  toggleUserVerification: (userId: string) => void;
  toggleUserSuspension: (userId: string) => void;
  moderateReport: (
    reportId: string,
    decision: "hide_content" | "restore_content" | "dismiss",
    resolutionNote?: string
  ) => void;
  updateWeatherAdvisory: (
    id: string,
    updates: Pick<
      RegionalWeatherAdvisory,
      "alertLevel" | "advisoryText" | "actionTip"
    >
  ) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (role: UserRole) => void;
}

const DEFAULT_FARMER_PROFILE: FarmerProfileData = {
  farmName: "Kofi Mensah Farms",
  contactName: "Kofi Mensah",
  phone: "+233 24 412 8890",
  region: "Eastern Region",
  landmark: "Aburi Botanical Ridge, Plot 14 (near Aburi Hub)",
  crops: [
    "Roma Tomatoes",
    "Irish Potatoes",
    "Fresh Okra",
    "Apem Plantains",
    "Bell Peppers",
  ],
  momoNumber: "024 412 8890",
  rainSms: true,
  newOrderPing: true,
  driverArrivalPing: true,
};

const DEFAULT_BUYER_PROFILE: BuyerProfileData = {
  businessName: "Makola Fresh",
  buyerName: "Ama Serwaa",
  phone: "+233 24 819 3302",
  marketZone: "Accra Central (Makola)",
  preferredHub: "Aburi Hub • Bay 2 (Eastern Corridor)",
  sourcedProduce: [
    "Roma Tomatoes",
    "Irish Potatoes",
    "Fresh Okra",
    "Apem Plantains",
    "Bell Peppers",
    "Red Chili Peppers",
  ],
  momoNumber: "024 819 3302",
  orderAlerts: true,
  weatherAlerts: true,
  pickupPinSms: true,
};

const INITIAL_PERSISTED_STATE: PersistedState = {
  authRole: null,
  farmerHarvests: INITIAL_FARMER_HARVESTS,
  farmerOrders: INITIAL_FARMER_ORDERS,
  farmerPickups: INITIAL_FARMER_PICKUPS,
  farmerHubs: INITIAL_FARMER_HUBS,
  farmGateOpen: true,
  farmerProfile: DEFAULT_FARMER_PROFILE,
  buyerMarketplace: INITIAL_BUYER_MARKETPLACE,
  buyerOrders: INITIAL_BUYER_ORDERS,
  buyerPickups: INITIAL_BUYER_PICKUPS,
  buyerProfile: DEFAULT_BUYER_PROFILE,
  managedUsers: INITIAL_MANAGED_USERS,
  reviews: INITIAL_REVIEWS,
  reports: INITIAL_REPORTS,
  notifications: INITIAL_NOTIFICATIONS,
  activityLogs: INITIAL_ACTIVITY_LOGS,
  weatherAdvisories: INITIAL_WEATHER_ADVISORIES,
};

let memoryState: PersistedState = INITIAL_PERSISTED_STATE;
let didHydrateClient = false;
const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

function updateStore(updater: (prev: PersistedState) => PersistedState) {
  memoryState = updater(memoryState);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryState));
    } catch {
      // Ignore storage quota errors
    }
  }
  emitChange();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!didHydrateClient && typeof window !== "undefined") {
    didHydrateClient = true;
    queueMicrotask(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<PersistedState>;
          memoryState = { ...INITIAL_PERSISTED_STATE, ...parsed };
          emitChange();
        }
      } catch {
        // Ignore malformed saved state
      }
    });
  }
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return memoryState;
}

function getServerSnapshot() {
  return INITIAL_PERSISTED_STATE;
}

const formatNow = () => {
  const now = new Date();
  return `Today, ${now.toTimeString().slice(0, 5)}`;
};

function makeLog(
  actorRole: ActivityLogItem["actorRole"],
  actorName: string,
  category: ActivityLogItem["category"],
  action: string,
  details: string
): ActivityLogItem {
  return {
    id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: formatNow(),
    actorRole,
    actorName,
    category,
    action,
    details,
  };
}

function makeNotif(
  targetRole: NotificationItem["targetRole"],
  title: string,
  message: string,
  category: NotificationItem["category"],
  href: string,
  channelTag: NotificationItem["channelTag"] = "In-App"
): NotificationItem {
  return {
    id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    targetRole,
    title,
    message,
    channelTag,
    category,
    href,
    read: false,
    createdAt: "Just now",
  };
}

function syncMarketHarvest(
  market: HarvestItem[],
  updated: HarvestItem
): HarvestItem[] {
  const exists = market.some((m) => m.id === updated.id);
  if (!exists) return [updated, ...market];
  return market.map((m) =>
    m.id === updated.id ? { ...m, ...updated, liked: m.liked } : m
  );
}

const AgrilinkContext = createContext<AgrilinkContextValue | null>(null);

export function AgrilinkProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const updateFarmerOrderStatus: AgrilinkContextValue["updateFarmerOrderStatus"] =
    (id, status, feedbackNote) => {
      updateStore((prev) => {
        const targetOrder = prev.farmerOrders.find((o) => o.id === id);
        const farmerOrders = prev.farmerOrders.map((o) =>
          o.id === id
            ? {
                ...o,
                status,
                feedbackNote: feedbackNote ?? o.feedbackNote,
                paidNote:
                  status === "Completed"
                    ? "Completed at collection hub"
                    : o.paidNote,
              }
            : o
        );

        if (!targetOrder) {
          return { ...prev, farmerOrders };
        }

        const nextBuyerStatus: BuyerOrderItem["status"] =
          status === "Confirmed"
            ? "Confirmed"
            : status === "Declined"
            ? "Declined"
            : status === "Completed"
            ? "Completed"
            : "Pending Approval";

        const buyerOrders = prev.buyerOrders.map((bo) =>
          (targetOrder.orderCode && bo.orderCode === targetOrder.orderCode) ||
          bo.id === targetOrder.id
            ? {
                ...bo,
                status: nextBuyerStatus,
                farmerFeedback: feedbackNote ?? bo.farmerFeedback,
                pin: bo.pin || targetOrder.pin,
                farmerPhone: prev.farmerProfile.phone,
                farmerLandmark: prev.farmerProfile.landmark,
              }
            : bo
        );

        const buyerPickups = prev.buyerPickups.map((bp) => {
          if (targetOrder.pin && bp.pin === targetOrder.pin) {
            if (status === "Confirmed") return { ...bp, status: "Ready" as const };
            if (status === "Completed")
              return { ...bp, status: "Collected" as const };
          }
          return bp;
        });

        const notif = makeNotif(
          "buyer",
          `Order ${targetOrder.orderCode || ""} ${status}`,
          feedbackNote ||
            `${prev.farmerProfile.farmName} marked ${targetOrder.produce} as ${status}.`,
          "Order",
          "/buyer/orders",
          prev.buyerProfile.orderAlerts ? "In-App + SMS" : "In-App"
        );

        const log = makeLog(
          "farmer",
          prev.farmerProfile.farmName,
          "Order",
          `Updated Order ${targetOrder.orderCode || targetOrder.id} -> ${status}`,
          `${targetOrder.quantityLabel} ${targetOrder.produce} for ${targetOrder.buyerName}.${
            feedbackNote ? ` Note: "${feedbackNote}"` : ""
          }`
        );

        return {
          ...prev,
          farmerOrders,
          buyerOrders,
          buyerPickups,
          notifications: [notif, ...prev.notifications],
          activityLogs: [log, ...prev.activityLogs],
        };
      });
    };

  const adjustHarvestStock: AgrilinkContextValue["adjustHarvestStock"] = (
    id,
    delta
  ) => {
    updateStore((prev) => {
      let updatedMarket = prev.buyerMarketplace;
      const farmerHarvests = prev.farmerHarvests.map((item) => {
        if (item.id !== id) return item;
        const nextStock = Math.max(0, item.stock + delta);
        const nextStatus: HarvestItem["status"] =
          nextStock === 0 ? "Paused" : nextStock <= 8 ? "Low Stock" : "Live";
        const updated = { ...item, stock: nextStock, status: nextStatus };
        updatedMarket = syncMarketHarvest(updatedMarket, updated);
        return updated;
      });
      return { ...prev, farmerHarvests, buyerMarketplace: updatedMarket };
    });
  };

  const toggleHarvestPause: AgrilinkContextValue["toggleHarvestPause"] = (
    id
  ) => {
    updateStore((prev) => {
      let updatedMarket = prev.buyerMarketplace;
      let log: ActivityLogItem | null = null;
      const farmerHarvests = prev.farmerHarvests.map((item) => {
        if (item.id !== id) return item;
        const updated: HarvestItem =
          item.status === "Paused"
            ? {
                ...item,
                stock: item.stock === 0 ? 10 : item.stock,
                status:
                  (item.stock === 0 ? 10 : item.stock) <= 8
                    ? "Low Stock"
                    : "Live",
              }
            : { ...item, status: "Paused" };
        updatedMarket = syncMarketHarvest(updatedMarket, updated);
        log = makeLog(
          "farmer",
          prev.farmerProfile.farmName,
          "Listing",
          `${updated.status === "Paused" ? "Paused" : "Resumed"} ${updated.name}`,
          `Availability updated at ${updated.hub}.`
        );
        return updated;
      });
      return {
        ...prev,
        farmerHarvests,
        buyerMarketplace: updatedMarket,
        activityLogs: log ? [log, ...prev.activityLogs] : prev.activityLogs,
      };
    });
  };

  const addFarmerHarvest: AgrilinkContextValue["addFarmerHarvest"] = (item) => {
    updateStore((prev) => {
      const primaryFarmer = prev.managedUsers.find(
        (u) => u.id === "u-farmer-1"
      );
      const created: HarvestItem = {
        ...item,
        id: `h-${Date.now()}`,
        farm: prev.farmerProfile.farmName,
        farmerId: "u-farmer-1",
        verified: primaryFarmer?.verified ?? true,
        rating: "5.0",
        reviewCount: 0,
        pickupSlots: item.pickupSlots || [item.pickupSlot || "Today, 15:00"],
        priceTrend: item.priceTrend || [
          Math.max(10, Math.round(item.priceGhs * 0.92)),
          Math.max(10, Math.round(item.priceGhs * 0.95)),
          Math.max(10, Math.round(item.priceGhs * 0.97)),
          item.priceGhs,
        ],
      };
      const log = makeLog(
        "farmer",
        prev.farmerProfile.farmName,
        "Listing",
        `Published ${created.name}`,
        `${created.stock} ${created.unitPlural} (${created.unitLabel}) at GH₵ ${created.priceGhs} · ${created.hub}.`
      );
      return {
        ...prev,
        farmerHarvests: [created, ...prev.farmerHarvests],
        buyerMarketplace: [created, ...prev.buyerMarketplace],
        activityLogs: [log, ...prev.activityLogs],
      };
    });
  };

  const editFarmerHarvest: AgrilinkContextValue["editFarmerHarvest"] = (
    id,
    updates
  ) => {
    updateStore((prev) => {
      let updatedMarket = prev.buyerMarketplace;
      let log: ActivityLogItem | null = null;
      const farmerHarvests = prev.farmerHarvests.map((item) => {
        if (item.id !== id) return item;
        const nextStock =
          updates.stock !== undefined
            ? Math.max(0, updates.stock)
            : item.stock;
        const nextStatus: HarvestItem["status"] =
          nextStock === 0
            ? "Paused"
            : item.status === "Paused" && updates.stock === undefined
            ? "Paused"
            : nextStock <= 8
            ? "Low Stock"
            : "Live";
        const nextPrice = updates.priceGhs ?? item.priceGhs;
        const nextTrend =
          updates.priceGhs !== undefined && updates.priceGhs !== item.priceGhs
            ? [...(item.priceTrend || [item.priceGhs]).slice(-6), nextPrice]
            : item.priceTrend;
        const updated: HarvestItem = {
          ...item,
          ...updates,
          stock: nextStock,
          status: nextStatus,
          priceTrend: nextTrend,
        };
        updatedMarket = syncMarketHarvest(updatedMarket, updated);
        log = makeLog(
          "farmer",
          prev.farmerProfile.farmName,
          "Listing",
          `Updated ${updated.name}`,
          `Rate GH₵ ${updated.priceGhs} • Stock ${updated.stock} • Hub ${updated.hub}.`
        );
        return updated;
      });
      return {
        ...prev,
        farmerHarvests,
        buyerMarketplace: updatedMarket,
        activityLogs: log ? [log, ...prev.activityLogs] : prev.activityLogs,
      };
    });
  };

  const toggleFarmGate = () => {
    updateStore((prev) => {
      const next = !prev.farmGateOpen;
      const log = makeLog(
        "farmer",
        prev.farmerProfile.farmName,
        "Listing",
        next ? "Opened Farm-Gate Ordering" : "Paused Farm-Gate Ordering",
        `Farm-gate availability toggled by ${prev.farmerProfile.contactName}.`
      );
      return {
        ...prev,
        farmGateOpen: next,
        activityLogs: [log, ...prev.activityLogs],
      };
    });
  };

  const verifyFarmerPickupPin: AgrilinkContextValue["verifyFarmerPickupPin"] =
    (pin) => {
      const clean = pin.trim();
      const match = memoryState.farmerPickups.find(
        (p) => p.pin === clean && p.status !== "Collected"
      );
      if (!match) {
        return {
          ok: false,
          message: "No active pickup matches that 4-digit PIN.",
        };
      }
      updateStore((prev) => {
        const farmerPickups = prev.farmerPickups.map((p) =>
          p.id === match.id ? { ...p, status: "Collected" as const } : p
        );
        const buyerPickups = prev.buyerPickups.map((p) =>
          p.pin === clean ? { ...p, status: "Collected" as const } : p
        );
        const farmerOrders = prev.farmerOrders.map((o) =>
          o.pin === clean
            ? {
                ...o,
                status: "Completed" as const,
                paidNote: "PIN Verified at Hub",
              }
            : o
        );
        const buyerOrders = prev.buyerOrders.map((o) =>
          o.pin === clean ? { ...o, status: "Completed" as const } : o
        );
        const notif = makeNotif(
          "buyer",
          "Pickup PIN Verified & Completed",
          `Handover PIN ${clean} cleared with ${prev.farmerProfile.farmName}. Leave a rating when ready.`,
          "Pickup",
          "/buyer/orders",
          prev.buyerProfile.pickupPinSms ? "In-App + SMS" : "In-App"
        );
        const log = makeLog(
          "farmer",
          prev.farmerProfile.farmName,
          "Pickup",
          `Verified Handover PIN ${clean}`,
          `Released produce lot to ${match.counterparty}.`
        );
        return {
          ...prev,
          farmerPickups,
          buyerPickups,
          farmerOrders,
          buyerOrders,
          notifications: [notif, ...prev.notifications],
          activityLogs: [log, ...prev.activityLogs],
        };
      });
      return {
        ok: true,
        message: `PIN ${clean} verified. Crates released to ${match.counterparty}.`,
      };
    };

  const markPickupHandedOver: AgrilinkContextValue["markPickupHandedOver"] = (
    id
  ) => {
    updateStore((prev) => {
      const target = prev.farmerPickups.find((p) => p.id === id);
      const farmerPickups = prev.farmerPickups.map((p) =>
        p.id === id ? { ...p, status: "Collected" as const } : p
      );
      const log = target
        ? makeLog(
            "farmer",
            prev.farmerProfile.farmName,
            "Pickup",
            `Marked Pickup Handed Over (${target.counterparty})`,
            target.summary
          )
        : null;
      return {
        ...prev,
        farmerPickups,
        activityLogs: log ? [log, ...prev.activityLogs] : prev.activityLogs,
      };
    });
  };

  const addFarmerPickupWindow: AgrilinkContextValue["addFarmerPickupWindow"] = (
    pickup
  ) => {
    updateStore((prev) => {
      const log = makeLog(
        "farmer",
        prev.farmerProfile.farmName,
        "Pickup",
        `Added Pickup Slot (${pickup.day} ${pickup.time})`,
        `${pickup.counterparty} • ${pickup.summary}`
      );
      return {
        ...prev,
        farmerPickups: [
          { ...pickup, id: `fp-${Date.now()}` },
          ...prev.farmerPickups,
        ],
        activityLogs: [log, ...prev.activityLogs],
      };
    });
  };

  const toggleFarmerHub: AgrilinkContextValue["toggleFarmerHub"] = (id) => {
    updateStore((prev) => ({
      ...prev,
      farmerHubs: prev.farmerHubs.map((h) =>
        h.id === id
          ? { ...h, status: h.status === "Open" ? "Paused" : "Open" }
          : h
      ),
    }));
  };

  const saveFarmerProfile: AgrilinkContextValue["saveFarmerProfile"] = (
    data
  ) => {
    updateStore((prev) => {
      const log = makeLog(
        "farmer",
        data.farmName,
        "Auth",
        "Updated Farmer Profile",
        `Updated contact, region (${data.region}), and notification preferences.`
      );
      return {
        ...prev,
        farmerProfile: data,
        managedUsers: prev.managedUsers.map((u) =>
          u.id === "u-farmer-1"
            ? {
                ...u,
                name: data.contactName,
                organization: data.farmName,
                phone: data.phone,
                region: data.region,
                cropsOrProduce: data.crops,
              }
            : u
        ),
        activityLogs: [log, ...prev.activityLogs],
      };
    });
  };

  const toggleMarketplaceLike: AgrilinkContextValue["toggleMarketplaceLike"] = (
    id
  ) => {
    updateStore((prev) => ({
      ...prev,
      buyerMarketplace: prev.buyerMarketplace.map((m) =>
        m.id === id ? { ...m, liked: !m.liked } : m
      ),
    }));
  };

  const placeQuickOrder: AgrilinkContextValue["placeQuickOrder"] = (
    item,
    crates,
    slot
  ) => {
    const safeCrates = Math.max(1, Math.min(crates, Math.max(1, item.stock)));
    const newPin = String(Math.floor(1000 + Math.random() * 9000));
    const orderCode = `#AG-${Math.floor(2100 + Math.random() * 900)}`;
    const chosenSlot = slot || item.pickupSlot;
    const unitNoun = item.unitPlural.replace(" left", "");
    const amountGhs = item.priceGhs * safeCrates;
    const orderId = `bo-${Date.now()}`;

    const newBuyerOrder: BuyerOrderItem = {
      id: orderId,
      harvestId: item.id,
      farmName: item.farm,
      produce: item.name,
      quantityLabel: `${safeCrates} ${unitNoun} ${item.name}`,
      status: "Pending Approval",
      pickupWindow: chosenSlot,
      hub: item.hub,
      amountGhs,
      pin: newPin,
      orderCode,
      farmerPhone: memoryState.farmerProfile.phone,
      farmerLandmark: memoryState.farmerProfile.landmark,
      reviewed: false,
      image: item.image,
    };

    updateStore((prev) => {
      const newFarmerOrder: FarmerOrderItem = {
        id: orderId,
        orderCode,
        harvestId: item.id,
        buyerName: prev.buyerProfile.businessName,
        status: "Pending",
        quantityLabel: `${safeCrates} ${unitNoun}`,
        produce: item.name,
        scheduleLabel: chosenSlot,
        hub: item.hub,
        amountGhs,
        pin: newPin,
        image: item.image,
      };

      const pickupTime = chosenSlot.includes(",")
        ? chosenSlot.split(",")[1]?.trim() || "15:00"
        : "15:00";
      const pickupDay = chosenSlot.toLowerCase().includes("tomorrow")
        ? "Tomorrow"
        : "Today";

      const buyerPickups = [
        {
          id: `bp-${Date.now()}`,
          time: pickupTime,
          day: pickupDay,
          counterparty: item.farm,
          status: "Scheduled" as const,
          summary: `${safeCrates} ${unitNoun} ${item.name} • ${item.hub}`,
          pin: newPin,
          image: item.image,
        },
        ...prev.buyerPickups,
      ];

      const farmerPickups = [
        {
          id: `fp-${Date.now()}`,
          time: pickupTime,
          day: pickupDay,
          counterparty: prev.buyerProfile.businessName,
          status: "Scheduled" as const,
          summary: `${safeCrates} ${unitNoun} ${item.name} • ${item.hub}`,
          pin: newPin,
          image: item.image,
        },
        ...prev.farmerPickups,
      ];

      let updatedMarket = prev.buyerMarketplace;
      const farmerHarvests = prev.farmerHarvests.map((h) => {
        if (h.id !== item.id) return h;
        const nextStock = Math.max(0, h.stock - safeCrates);
        const nextStatus: HarvestItem["status"] =
          nextStock === 0 ? "Paused" : nextStock <= 8 ? "Low Stock" : "Live";
        const updated = { ...h, stock: nextStock, status: nextStatus };
        updatedMarket = syncMarketHarvest(updatedMarket, updated);
        return updated;
      });

      updatedMarket = updatedMarket.map((m) => {
        if (m.id !== item.id) return m;
        const nextStock = Math.max(0, m.stock - safeCrates);
        return {
          ...m,
          stock: nextStock,
          status:
            nextStock === 0 ? "Paused" : nextStock <= 8 ? "Low Stock" : "Live",
        };
      });

      const notif = makeNotif(
        "farmer",
        `New Order Request ${orderCode}`,
        `${prev.buyerProfile.businessName} requested ${safeCrates} ${unitNoun} ${item.name} for ${chosenSlot}.`,
        "Order",
        "/farmer/orders",
        prev.farmerProfile.newOrderPing ? "In-App + SMS" : "In-App"
      );

      const log = makeLog(
        "buyer",
        prev.buyerProfile.businessName,
        "Order",
        `Placed Order Request ${orderCode}`,
        `${safeCrates} ${unitNoun} ${item.name} (${item.farm}) • ${chosenSlot} at ${item.hub}.`
      );

      return {
        ...prev,
        buyerOrders: [newBuyerOrder, ...prev.buyerOrders],
        farmerOrders: [newFarmerOrder, ...prev.farmerOrders],
        buyerPickups,
        farmerPickups,
        farmerHarvests,
        buyerMarketplace: updatedMarket,
        notifications: [notif, ...prev.notifications],
        activityLogs: [log, ...prev.activityLogs],
      };
    });

    return newBuyerOrder;
  };

  const cancelBuyerOrder: AgrilinkContextValue["cancelBuyerOrder"] = (id) => {
    updateStore((prev) => {
      const target = prev.buyerOrders.find((o) => o.id === id);
      if (!target) return prev;
      const log = makeLog(
        "buyer",
        prev.buyerProfile.businessName,
        "Order",
        `Cancelled Order ${target.orderCode}`,
        `${target.quantityLabel} cancelled prior to farmer confirmation.`
      );
      return {
        ...prev,
        buyerOrders: prev.buyerOrders.filter((o) => o.id !== id),
        farmerOrders: prev.farmerOrders.filter(
          (o) => o.orderCode !== target.orderCode && o.id !== id
        ),
        activityLogs: [log, ...prev.activityLogs],
      };
    });
  };

  const saveBuyerProfile: AgrilinkContextValue["saveBuyerProfile"] = (data) => {
    updateStore((prev) => {
      const log = makeLog(
        "buyer",
        data.businessName,
        "Auth",
        "Updated Buyer Profile",
        `Updated market zone (${data.marketZone}) and sourcing preferences.`
      );
      return {
        ...prev,
        buyerProfile: data,
        managedUsers: prev.managedUsers.map((u) =>
          u.id === "u-buyer-1"
            ? {
                ...u,
                name: data.buyerName,
                organization: data.businessName,
                phone: data.phone,
                hubOrZone: data.marketZone,
                cropsOrProduce: data.sourcedProduce,
              }
            : u
        ),
        activityLogs: [log, ...prev.activityLogs],
      };
    });
  };

  const submitBuyerReview: AgrilinkContextValue["submitBuyerReview"] = ({
    orderId,
    harvestId,
    farmName,
    produce,
    rating,
    comment,
  }) => {
    updateStore((prev) => {
      const newRev: ProduceReview = {
        id: `rev-${Date.now()}`,
        orderId,
        harvestId,
        farmName,
        produce,
        buyerName: prev.buyerProfile.businessName,
        rating,
        comment: comment.trim(),
        createdAt: "Just now",
        hidden: false,
      };
      const reviews = [newRev, ...prev.reviews];
      const buyerOrders = prev.buyerOrders.map((o) =>
        o.id === orderId ? { ...o, reviewed: true } : o
      );

      const matching = reviews.filter(
        (r) => !r.hidden && r.harvestId === harvestId
      );
      let buyerMarketplace = prev.buyerMarketplace;
      let farmerHarvests = prev.farmerHarvests;
      if (matching.length > 0) {
        const avg = (
          matching.reduce((s, r) => s + r.rating, 0) / matching.length
        ).toFixed(1);
        buyerMarketplace = buyerMarketplace.map((m) =>
          m.id === harvestId
            ? { ...m, rating: avg, reviewCount: matching.length }
            : m
        );
        farmerHarvests = farmerHarvests.map((h) =>
          h.id === harvestId
            ? { ...h, rating: avg, reviewCount: matching.length }
            : h
        );
      }

      const notif = makeNotif(
        "farmer",
        `New ${rating}★ Buyer Rating`,
        `${prev.buyerProfile.businessName} rated your ${produce}: "${comment.trim()}"`,
        "Order",
        "/farmer/harvests"
      );
      const log = makeLog(
        "buyer",
        prev.buyerProfile.businessName,
        "Moderation",
        `Submitted ${rating}-Star Review`,
        `Reviewed ${produce} from ${farmName}.`
      );

      return {
        ...prev,
        reviews,
        buyerOrders,
        buyerMarketplace,
        farmerHarvests,
        notifications: [notif, ...prev.notifications],
        activityLogs: [log, ...prev.activityLogs],
      };
    });
  };

  const submitContentReport: AgrilinkContextValue["submitContentReport"] = ({
    targetType,
    targetId,
    targetLabel,
    reason,
  }) => {
    updateStore((prev) => {
      const reporterRole = prev.authRole === "farmer" ? "farmer" : "buyer";
      const reporterName =
        reporterRole === "farmer"
          ? prev.farmerProfile.farmName
          : prev.buyerProfile.businessName;
      const newReport: ContentReport = {
        id: `rep-${Date.now()}`,
        targetType,
        targetId,
        targetLabel,
        reportedByRole: reporterRole,
        reportedByName: reporterName,
        reason: reason.trim(),
        status: "Open",
        createdAt: "Just now",
      };
      const notif = makeNotif(
        "admin",
        `New ${targetType === "listing" ? "Listing" : "Review"} Report`,
        `${reporterName} flagged "${targetLabel}" for review.`,
        "Moderation",
        "/admin/moderation"
      );
      const log = makeLog(
        reporterRole,
        reporterName,
        "Moderation",
        `Submitted ${targetType} report`,
        `${targetLabel}: ${reason.trim()}`
      );
      return {
        ...prev,
        reports: [newReport, ...prev.reports],
        notifications: [notif, ...prev.notifications],
        activityLogs: [log, ...prev.activityLogs],
      };
    });
  };

  const toggleUserVerification: AgrilinkContextValue["toggleUserVerification"] =
    (userId) => {
      updateStore((prev) => {
        let notif: NotificationItem | null = null;
        let log: ActivityLogItem | null = null;
        let buyerMarketplace = prev.buyerMarketplace;
        let farmerHarvests = prev.farmerHarvests;

        const managedUsers = prev.managedUsers.map((u) => {
          if (u.id !== userId) return u;
          const nextVerified = !u.verified;
          const nextStatus: ManagedUser["verificationStatus"] = nextVerified
            ? "Verified"
            : "Pending";

          buyerMarketplace = buyerMarketplace.map((m) =>
            m.farmerId === userId || m.farm === u.organization
              ? { ...m, verified: nextVerified }
              : m
          );
          farmerHarvests = farmerHarvests.map((h) =>
            h.farmerId === userId || h.farm === u.organization
              ? { ...h, verified: nextVerified }
              : h
          );

          notif = makeNotif(
            "farmer",
            nextVerified
              ? "Cooperative Verification Approved"
              : "Verification Returned to Pending",
            `Administrator updated verification status for ${u.organization} to ${nextStatus}.`,
            "Verification",
            "/farmer/profile",
            "In-App + SMS"
          );
          log = makeLog(
            "admin",
            "Platform Administrator",
            "Verification",
            `${nextVerified ? "Approved" : "Revoked"} Verification`,
            `${u.organization} (${u.name}) set to ${nextStatus}.`
          );

          return {
            ...u,
            verified: nextVerified,
            verificationStatus: nextStatus,
          };
        });

        return {
          ...prev,
          managedUsers,
          buyerMarketplace,
          farmerHarvests,
          notifications: notif
            ? [notif, ...prev.notifications]
            : prev.notifications,
          activityLogs: log ? [log, ...prev.activityLogs] : prev.activityLogs,
        };
      });
    };

  const toggleUserSuspension: AgrilinkContextValue["toggleUserSuspension"] = (
    userId
  ) => {
    updateStore((prev) => {
      let buyerMarketplace = prev.buyerMarketplace;
      let log: ActivityLogItem | null = null;
      const managedUsers = prev.managedUsers.map((u) => {
        if (u.id !== userId) return u;
        const nextStatus: ManagedUser["accountStatus"] =
          u.accountStatus === "Active" ? "Suspended" : "Active";
        if (u.role === "farmer") {
          buyerMarketplace = buyerMarketplace.map((m) =>
            m.farmerId === userId || m.farm === u.organization
              ? {
                  ...m,
                  status: nextStatus === "Suspended" ? "Paused" : "Live",
                }
              : m
          );
        }
        log = makeLog(
          "admin",
          "Platform Administrator",
          "Moderation",
          `${nextStatus === "Suspended" ? "Suspended" : "Reactivated"} Account`,
          `${u.organization} (${u.role}) status changed to ${nextStatus}.`
        );
        return { ...u, accountStatus: nextStatus };
      });
      return {
        ...prev,
        managedUsers,
        buyerMarketplace,
        activityLogs: log ? [log, ...prev.activityLogs] : prev.activityLogs,
      };
    });
  };

  const moderateReport: AgrilinkContextValue["moderateReport"] = (
    reportId,
    decision,
    resolutionNote
  ) => {
    updateStore((prev) => {
      const target = prev.reports.find((r) => r.id === reportId);
      if (!target) return prev;

      let reviews = prev.reviews;
      let buyerMarketplace = prev.buyerMarketplace;
      let farmerHarvests = prev.farmerHarvests;

      if (target.targetType === "review") {
        if (decision === "hide_content") {
          reviews = reviews.map((r) =>
            r.id === target.targetId ? { ...r, hidden: true } : r
          );
        } else if (decision === "restore_content") {
          reviews = reviews.map((r) =>
            r.id === target.targetId ? { ...r, hidden: false } : r
          );
        }
      } else if (target.targetType === "listing") {
        if (decision === "hide_content") {
          buyerMarketplace = buyerMarketplace.map((m) =>
            m.id === target.targetId ? { ...m, status: "Paused" } : m
          );
          farmerHarvests = farmerHarvests.map((h) =>
            h.id === target.targetId ? { ...h, status: "Paused" } : h
          );
        } else if (decision === "restore_content") {
          buyerMarketplace = buyerMarketplace.map((m) =>
            m.id === target.targetId ? { ...m, status: "Live" } : m
          );
          farmerHarvests = farmerHarvests.map((h) =>
            h.id === target.targetId ? { ...h, status: "Live" } : h
          );
        }
      }

      const reports = prev.reports.map((r) =>
        r.id === reportId
          ? {
              ...r,
              status:
                decision === "dismiss"
                  ? ("Dismissed" as const)
                  : ("Actioned" as const),
              resolutionNote:
                resolutionNote ||
                (decision === "hide_content"
                  ? "Flagged content hidden from marketplace."
                  : decision === "restore_content"
                  ? "Content restored after review."
                  : "Report reviewed and dismissed."),
            }
          : r
      );

      const log = makeLog(
        "admin",
        "Platform Administrator",
        "Moderation",
        `Moderated ${target.targetType} report (${decision})`,
        target.targetLabel
      );

      return {
        ...prev,
        reviews,
        buyerMarketplace,
        farmerHarvests,
        reports,
        activityLogs: [log, ...prev.activityLogs],
      };
    });
  };

  const updateWeatherAdvisory: AgrilinkContextValue["updateWeatherAdvisory"] = (
    id,
    updates
  ) => {
    updateStore((prev) => {
      const existing = prev.weatherAdvisories.find((w) => w.id === id);
      if (!existing) return prev;
      const weatherAdvisories = prev.weatherAdvisories.map((w) =>
        w.id === id ? { ...w, ...updates, updatedAt: formatNow() } : w
      );
      const nextNotifications = [...prev.notifications];
      if (updates.alertLevel !== "Normal") {
        nextNotifications.unshift(
          makeNotif(
            "buyer",
            `${updates.alertLevel} Route Weather · ${existing.hubName}`,
            `${updates.advisoryText} ${updates.actionTip}`,
            "Weather",
            "/buyer/pickups",
            prev.buyerProfile.weatherAlerts ? "In-App + SMS" : "In-App"
          ),
          makeNotif(
            "farmer",
            `${updates.alertLevel} Weather Alert · ${existing.hubName}`,
            `${updates.advisoryText} ${updates.actionTip}`,
            "Weather",
            "/farmer/pickups",
            prev.farmerProfile.rainSms ? "In-App + SMS" : "In-App"
          )
        );
      }
      const log = makeLog(
        "admin",
        "Platform Administrator",
        "Weather",
        `Updated Weather Advisory (${updates.alertLevel})`,
        `${existing.hubName}: ${updates.advisoryText}`
      );
      return {
        ...prev,
        weatherAdvisories,
        notifications: nextNotifications,
        activityLogs: [log, ...prev.activityLogs],
      };
    });
  };

  const markNotificationRead = (id: string) => {
    updateStore((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    }));
  };

  const markAllNotificationsRead = (role: UserRole) => {
    updateStore((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.targetRole === role ? { ...n, read: true } : n
      ),
    }));
  };

  const signInAs = (role: UserRole) => {
    updateStore((prev) => {
      const actorName =
        role === "farmer"
          ? prev.farmerProfile.farmName
          : role === "buyer"
          ? prev.buyerProfile.businessName
          : "Platform Administrator";
      const log = makeLog(
        role,
        actorName,
        "Auth",
        `Signed into ${role} portal`,
        "Session authorized under role-based access control."
      );
      return {
        ...prev,
        authRole: role,
        activityLogs: [log, ...prev.activityLogs],
      };
    });
  };

  const signOut = () => {
    updateStore((prev) => {
      if (!prev.authRole) return { ...prev, authRole: null };
      const actorName =
        prev.authRole === "farmer"
          ? prev.farmerProfile.farmName
          : prev.authRole === "buyer"
          ? prev.buyerProfile.businessName
          : "Platform Administrator";
      const log = makeLog(
        prev.authRole,
        actorName,
        "Auth",
        "Signed out",
        "Session cleared cleanly."
      );
      return {
        ...prev,
        authRole: null,
        activityLogs: [log, ...prev.activityLogs],
      };
    });
  };

  const resetDemoState = () => {
    updateStore(() => ({
      ...INITIAL_PERSISTED_STATE,
      authRole: "admin",
    }));
  };

  return (
    <AgrilinkContext.Provider
      value={{
        ...state,
        signInAs,
        signOut,
        resetDemoState,
        updateFarmerOrderStatus,
        adjustHarvestStock,
        toggleHarvestPause,
        addFarmerHarvest,
        editFarmerHarvest,
        toggleFarmGate,
        verifyFarmerPickupPin,
        markPickupHandedOver,
        addFarmerPickupWindow,
        toggleFarmerHub,
        saveFarmerProfile,
        toggleMarketplaceLike,
        placeQuickOrder,
        cancelBuyerOrder,
        saveBuyerProfile,
        submitBuyerReview,
        submitContentReport,
        toggleUserVerification,
        toggleUserSuspension,
        moderateReport,
        updateWeatherAdvisory,
        markNotificationRead,
        markAllNotificationsRead,
      }}
    >
      {children}
    </AgrilinkContext.Provider>
  );
}

export function useAgrilink() {
  const ctx = useContext(AgrilinkContext);
  if (!ctx) {
    throw new Error("useAgrilink must be used within AgrilinkProvider");
  }
  return ctx;
}
