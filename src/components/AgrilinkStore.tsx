"use client";

import React, { createContext, useContext, useState } from "react";
import {
  BuyerOrderItem,
  CollectionPoint,
  FarmerOrderItem,
  HarvestItem,
  INITIAL_BUYER_MARKETPLACE,
  INITIAL_BUYER_ORDERS,
  INITIAL_BUYER_PICKUPS,
  INITIAL_FARMER_HARVESTS,
  INITIAL_FARMER_HUBS,
  INITIAL_FARMER_ORDERS,
  INITIAL_FARMER_PICKUPS,
  PickupScheduleItem,
} from "@/data/agrilink";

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

interface AgrilinkContextValue {
  // Auth session state
  authRole: "farmer" | "buyer" | null;
  signInAs: (role: "farmer" | "buyer") => void;
  signOut: () => void;

  // Farmer state
  farmerHarvests: HarvestItem[];
  farmerOrders: FarmerOrderItem[];
  farmerPickups: PickupScheduleItem[];
  farmerHubs: CollectionPoint[];
  farmGateOpen: boolean;
  farmerProfile: FarmerProfileData;
  updateFarmerOrderStatus: (id: string, status: FarmerOrderItem["status"]) => void;
  adjustHarvestStock: (id: string, delta: number) => void;
  toggleHarvestPause: (id: string) => void;
  addFarmerHarvest: (item: Omit<HarvestItem, "id" | "farm" | "rating">) => void;
  toggleFarmGate: () => void;
  verifyFarmerPickupPin: (pin: string) => { ok: boolean; message: string };
  markPickupHandedOver: (id: string) => void;
  addFarmerPickupWindow: (pickup: Omit<PickupScheduleItem, "id">) => void;
  toggleFarmerHub: (id: string) => void;
  saveFarmerProfile: (data: FarmerProfileData) => void;

  // Buyer state
  buyerMarketplace: HarvestItem[];
  buyerOrders: BuyerOrderItem[];
  buyerPickups: PickupScheduleItem[];
  buyerProfile: BuyerProfileData;
  toggleMarketplaceLike: (id: string) => void;
  placeQuickOrder: (item: HarvestItem, crates: number, slot: string) => BuyerOrderItem;
  cancelBuyerOrder: (id: string) => void;
  saveBuyerProfile: (data: BuyerProfileData) => void;
}

const AgrilinkContext = createContext<AgrilinkContextValue | null>(null);

export function AgrilinkProvider({ children }: { children: React.ReactNode }) {
  const [authRole, setAuthRole] = useState<"farmer" | "buyer" | null>(null);
  const [farmerHarvests, setFarmerHarvests] = useState<HarvestItem[]>(
    INITIAL_FARMER_HARVESTS
  );
  const [farmerOrders, setFarmerOrders] = useState<FarmerOrderItem[]>(
    INITIAL_FARMER_ORDERS
  );
  const [farmerPickups, setFarmerPickups] = useState<PickupScheduleItem[]>(
    INITIAL_FARMER_PICKUPS
  );
  const [farmerHubs, setFarmerHubs] =
    useState<CollectionPoint[]>(INITIAL_FARMER_HUBS);
  const [farmGateOpen, setFarmGateOpen] = useState(true);
  const [farmerProfile, setFarmerProfile] = useState<FarmerProfileData>({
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
  });

  const [buyerMarketplace, setBuyerMarketplace] = useState<HarvestItem[]>(
    INITIAL_BUYER_MARKETPLACE
  );
  const [buyerOrders, setBuyerOrders] =
    useState<BuyerOrderItem[]>(INITIAL_BUYER_ORDERS);
  const [buyerPickups, setBuyerPickups] = useState<PickupScheduleItem[]>(
    INITIAL_BUYER_PICKUPS
  );
  const [buyerProfile, setBuyerProfile] = useState<BuyerProfileData>({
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
  });

  const updateFarmerOrderStatus = (
    id: string,
    status: FarmerOrderItem["status"]
  ) => {
    setFarmerOrders((prev) =>
      prev.map((o) =>
        o.id === id
          ? {
              ...o,
              status,
              paidNote: status === "Completed" ? "Paid via MoMo" : o.paidNote,
            }
          : o
      )
    );
  };

  const adjustHarvestStock = (id: string, delta: number) => {
    setFarmerHarvests((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextStock = Math.max(0, item.stock + delta);
        let nextStatus: HarvestItem["status"] = item.status;
        if (nextStock === 0) {
          nextStatus = "Paused";
        } else if (nextStock <= 8) {
          nextStatus = "Low Stock";
        } else {
          nextStatus = "Live";
        }
        return { ...item, stock: nextStock, status: nextStatus };
      })
    );
  };

  const toggleHarvestPause = (id: string) => {
    setFarmerHarvests((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (item.status === "Paused") {
          const restoredStock = item.stock === 0 ? 10 : item.stock;
          return {
            ...item,
            stock: restoredStock,
            status: restoredStock <= 8 ? "Low Stock" : "Live",
          };
        }
        return { ...item, status: "Paused" };
      })
    );
  };

  const addFarmerHarvest = (
    item: Omit<HarvestItem, "id" | "farm" | "rating">
  ) => {
    setFarmerHarvests((prev) => [
      {
        ...item,
        id: `h-${Date.now()}`,
        farm: farmerProfile.farmName,
        rating: "4.9",
      },
      ...prev,
    ]);
  };

  const toggleFarmGate = () => setFarmGateOpen((prev) => !prev);

  const verifyFarmerPickupPin = (pin: string) => {
    const clean = pin.trim();
    const match = farmerPickups.find(
      (p) => p.pin === clean && p.status !== "Collected"
    );
    if (!match) {
      return {
        ok: false,
        message: "No active pickup matches that 4-digit PIN.",
      };
    }
    setFarmerPickups((prev) =>
      prev.map((p) => (p.id === match.id ? { ...p, status: "Collected" } : p))
    );
    return {
      ok: true,
      message: `PIN ${clean} verified. Crates released to ${match.counterparty}.`,
    };
  };

  const markPickupHandedOver = (id: string) => {
    setFarmerPickups((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "Collected" } : p))
    );
  };

  const addFarmerPickupWindow = (pickup: Omit<PickupScheduleItem, "id">) => {
    setFarmerPickups((prev) => [
      { ...pickup, id: `fp-${Date.now()}` },
      ...prev,
    ]);
  };

  const toggleFarmerHub = (id: string) => {
    setFarmerHubs((prev) =>
      prev.map((h) =>
        h.id === id
          ? { ...h, status: h.status === "Open" ? "Paused" : "Open" }
          : h
      )
    );
  };

  const saveFarmerProfile = (data: FarmerProfileData) => {
    setFarmerProfile(data);
  };

  const toggleMarketplaceLike = (id: string) => {
    setBuyerMarketplace((prev) =>
      prev.map((m) => (m.id === id ? { ...m, liked: !m.liked } : m))
    );
  };

  const placeQuickOrder = (
    item: HarvestItem,
    crates: number,
    slot: string
  ): BuyerOrderItem => {
    const newPin = String(Math.floor(1000 + Math.random() * 9000));
    const newOrder: BuyerOrderItem = {
      id: `bo-${Date.now()}`,
      farmName: item.farm,
      produce: item.name,
      quantityLabel: `${crates} ${item.unitPlural.replace(" left", "")} ${item.name}`,
      status: "Pending Approval",
      pickupWindow: slot || item.pickupSlot,
      hub: item.hub,
      amountGhs: item.priceGhs * crates,
      pin: newPin,
      orderCode: `#AG-${Math.floor(2100 + Math.random() * 900)}`,
      image: item.image,
    };
    setBuyerOrders((prev) => [newOrder, ...prev]);
    setBuyerPickups((prev) => [
      {
        id: `bp-${Date.now()}`,
        time: slot.includes(",") ? slot.split(",")[1]?.trim() || "15:00" : "15:00",
        day: "Today",
        counterparty: item.farm,
        status: "Scheduled",
        summary: `${crates} ${item.unitPlural.replace(" left", "")} ${item.name} • ${item.hub}`,
        pin: newPin,
        image: item.image,
      },
      ...prev,
    ]);
    return newOrder;
  };

  const cancelBuyerOrder = (id: string) => {
    setBuyerOrders((prev) => prev.filter((o) => o.id !== id));
  };

  const saveBuyerProfile = (data: BuyerProfileData) => {
    setBuyerProfile(data);
  };

  const signInAs = (role: "farmer" | "buyer") => {
    setAuthRole(role);
  };

  const signOut = () => {
    setAuthRole(null);
  };

  return (
    <AgrilinkContext.Provider
      value={{
        authRole,
        signInAs,
        signOut,
        farmerHarvests,
        farmerOrders,
        farmerPickups,
        farmerHubs,
        farmGateOpen,
        farmerProfile,
        updateFarmerOrderStatus,
        adjustHarvestStock,
        toggleHarvestPause,
        addFarmerHarvest,
        toggleFarmGate,
        verifyFarmerPickupPin,
        markPickupHandedOver,
        addFarmerPickupWindow,
        toggleFarmerHub,
        saveFarmerProfile,
        buyerMarketplace,
        buyerOrders,
        buyerPickups,
        buyerProfile,
        toggleMarketplaceLike,
        placeQuickOrder,
        cancelBuyerOrder,
        saveBuyerProfile,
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
