export type ProduceCategory =
  | "All Produce"
  | "Vegetables"
  | "Plantains & Tubers"
  | "Leafy Greens";

export interface LandingListing {
  id: string;
  name: string;
  farm: string;
  location: string;
  category: Exclude<ProduceCategory, "All Produce">;
  priceGhs: number;
  weightKg: number;
  pickupWindow: string;
  rating: string | null;
  verified: boolean;
  image: string;
  imageStyle?: "tomatoes-crop" | "cover";
}

export interface HarvestItem {
  id: string;
  name: string;
  category: "Vegetables" | "Plantains & Tubers" | "Leafy Greens" | "Peppers & Spices";
  grade: string;
  unitLabel: string;
  unitPlural: string;
  weightKg: number;
  hub: string;
  priceGhs: number;
  stock: number;
  status: "Live" | "Low Stock" | "Paused";
  farm: string;
  farmerId?: string;
  verified?: boolean;
  rating: string;
  reviewCount?: number;
  pickupSlot: string;
  pickupSlots?: string[];
  priceTrend?: number[];
  description?: string;
  image: string;
  liked?: boolean;
}

export interface FarmerOrderItem {
  id: string;
  orderCode?: string;
  harvestId?: string;
  buyerName: string;
  status: "Pending" | "Confirmed" | "Completed" | "Declined";
  quantityLabel: string;
  produce: string;
  scheduleLabel: string;
  hub: string;
  amountGhs: number;
  paidNote?: string;
  feedbackNote?: string;
  pin?: string;
  image: string;
}

export interface BuyerOrderItem {
  id: string;
  harvestId?: string;
  farmName: string;
  produce: string;
  quantityLabel: string;
  status:
    | "Ready for Pickup"
    | "Confirmed"
    | "Pending Approval"
    | "Completed"
    | "Declined";
  pickupWindow: string;
  hub: string;
  amountGhs: number;
  pin?: string;
  orderCode: string;
  farmerPhone?: string;
  farmerLandmark?: string;
  farmerFeedback?: string;
  reviewed?: boolean;
  image: string;
}

export interface PickupScheduleItem {
  id: string;
  time: string;
  day: string;
  counterparty: string;
  status: "Ready" | "En Route" | "Collected" | "Scheduled";
  summary: string;
  pin: string;
  driverName?: string;
  plate?: string;
  phone?: string;
  bay?: string;
  image: string;
}

export interface CollectionPoint {
  id: string;
  name: string;
  hours: string;
  status: "Open" | "Paused";
  activeCount?: string;
}

export interface ManagedUser {
  id: string;
  role: "farmer" | "buyer";
  name: string;
  organization: string;
  phone: string;
  region: string;
  hubOrZone: string;
  cropsOrProduce: string[];
  verified: boolean;
  verificationStatus: "Verified" | "Pending" | "Not Requested";
  accountStatus: "Active" | "Suspended";
  ordersCount: number;
  joinedAt: string;
}

export interface ProduceReview {
  id: string;
  orderId: string;
  harvestId: string;
  farmName: string;
  produce: string;
  buyerName: string;
  rating: number;
  comment: string;
  createdAt: string;
  hidden: boolean;
}

export interface ContentReport {
  id: string;
  targetType: "listing" | "review";
  targetId: string;
  targetLabel: string;
  reportedByRole: "farmer" | "buyer";
  reportedByName: string;
  reason: string;
  status: "Open" | "Actioned" | "Dismissed";
  resolutionNote?: string;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  targetRole: "farmer" | "buyer" | "admin";
  title: string;
  message: string;
  channelTag: "In-App" | "In-App + SMS" | "In-App + Push";
  category: "Order" | "Pickup" | "Weather" | "Verification" | "Moderation";
  href: string;
  read: boolean;
  createdAt: string;
}

export interface ActivityLogItem {
  id: string;
  timestamp: string;
  actorRole: "farmer" | "buyer" | "admin" | "system";
  actorName: string;
  category:
    | "Order"
    | "Listing"
    | "Pickup"
    | "Verification"
    | "Moderation"
    | "Weather"
    | "Auth";
  action: string;
  details: string;
}

export interface RegionalWeatherAdvisory {
  id: string;
  hubName: string;
  region: string;
  tempC: number;
  condition: string;
  rainChancePct: number;
  windKph: number;
  alertLevel: "Normal" | "Watch" | "Severe";
  advisoryText: string;
  actionTip: string;
  updatedAt: string;
}

export const LANDING_LISTINGS: LandingListing[] = [
  {
    id: "roma-tomatoes",
    name: "Fresh Roma Tomatoes",
    farm: "Kofi Mensah Farms",
    location: "Kumasi",
    category: "Vegetables",
    priceGhs: 65,
    weightKg: 25,
    pickupWindow: "Pickup 14:00 – 17:00",
    rating: null,
    verified: true,
    image: "/assets/figma/628d8cd885e2527a.png",
    imageStyle: "tomatoes-crop",
  },
  {
    id: "apem-plantains",
    name: "Apem Plantains & Yam",
    farm: "Abena Osei Cooperative",
    location: "Techiman",
    category: "Plantains & Tubers",
    priceGhs: 110,
    weightKg: 50,
    pickupWindow: "Pickup 07:00 – 10:00",
    rating: "4.8 (29)",
    verified: true,
    image: "/assets/figma/4e76dfd0c275c45c.png",
    imageStyle: "cover",
  },
  {
    id: "pepper",
    name: "Pepper",
    farm: "Kwaku Boateng Gardens",
    location: "Ejisu",
    category: "Vegetables",
    priceGhs: 42,
    weightKg: 15,
    pickupWindow: "Pickup 08:00 – 11:30",
    rating: "5.0 (19)",
    verified: true,
    image: "/assets/figma/af25a009cd835a8f.png",
    imageStyle: "cover",
  },
  {
    id: "fresh-okra",
    name: "Fresh Picked Okra",
    farm: "Kofi Mensah Farms",
    location: "Aburi",
    category: "Leafy Greens",
    priceGhs: 95,
    weightKg: 15,
    pickupWindow: "Pickup 14:30 – 17:30",
    rating: "4.9 (24)",
    verified: true,
    image: "/images/fresh-okra.png",
    imageStyle: "cover",
  },
  {
    id: "irish-potatoes",
    name: "Irish Potatoes Grade A",
    farm: "Nsawam Growers Co-op",
    location: "Nsawam",
    category: "Plantains & Tubers",
    priceGhs: 145,
    weightKg: 30,
    pickupWindow: "Pickup 08:00 – 12:00",
    rating: "4.8 (17)",
    verified: true,
    image: "/images/irish-potatoes.png",
    imageStyle: "cover",
  },
  {
    id: "fresh-carrots",
    name: "Fresh Farm Carrots",
    farm: "Aburi Valley Gardens",
    location: "Aburi",
    category: "Vegetables",
    priceGhs: 88,
    weightKg: 20,
    pickupWindow: "Pickup 09:00 – 13:00",
    rating: "4.9 (31)",
    verified: true,
    image: "/images/fresh-carrots.png",
    imageStyle: "cover",
  },
];

export const WEATHER_HUBS = [
  {
    name: "Ejisu Collection Hub",
    forecast: "29°C • Clear until 15:30",
    alert: false,
    icon: "/assets/figma/4e785d1df2342319.svg",
  },
  {
    name: "Kumasi Central Market",
    forecast: "26°C • Showers 16:00",
    alert: true,
    icon: "/assets/figma/cdba0094e1d071cb.svg",
  },
  {
    name: "Techiman Produce Yard",
    forecast: "31°C • Dry & Breezy",
    alert: false,
    icon: "/assets/figma/4e785d1df2342319.svg",
  },
];

export const INITIAL_WEATHER_ADVISORIES: RegionalWeatherAdvisory[] = [
  {
    id: "w-aburi",
    hubName: "Aburi Hub • Bay 2",
    region: "Eastern Corridor",
    tempC: 25,
    condition: "Heavy Rain Watch after 16:00",
    rainChancePct: 78,
    windKph: 19,
    alertLevel: "Severe",
    advisoryText:
      "Convective showers expected along the Aburi ridge from 16:00 to 19:00.",
    actionTip:
      "Complete tomato and leafy green crate loading before 15:15 and use tarpaulin covers.",
    updatedAt: "Today, 11:20",
  },
  {
    id: "w-kumasi",
    hubName: "Kumasi Central Market",
    region: "Ashanti Belt",
    tempC: 26,
    condition: "Scattered Late Showers",
    rainChancePct: 62,
    windKph: 14,
    alertLevel: "Watch",
    advisoryText:
      "Light rain likely around 16:30 near Kejetia / Central offloading bays.",
    actionTip: "Prioritize covered bay unloading for open-crate produce.",
    updatedAt: "Today, 11:15",
  },
  {
    id: "w-ejisu",
    hubName: "Ejisu Collection Hub",
    region: "Ashanti Belt",
    tempC: 29,
    condition: "Clear Dry Window",
    rainChancePct: 12,
    windKph: 11,
    alertLevel: "Normal",
    advisoryText: "Dry sunshine across Ejisu feeder roads through 15:30.",
    actionTip: "Ideal conditions for harvesting and ambient ventilation crates.",
    updatedAt: "Today, 11:00",
  },
  {
    id: "w-techiman",
    hubName: "Techiman Produce Yard",
    region: "Bono East",
    tempC: 31,
    condition: "Dry & Breezy",
    rainChancePct: 8,
    windKph: 16,
    alertLevel: "Normal",
    advisoryText: "Low humidity and steady breeze across tuber loading yards.",
    actionTip: "Shade-stage plantains before midday peak sun.",
    updatedAt: "Today, 10:45",
  },
];

export const INITIAL_MANAGED_USERS: ManagedUser[] = [
  {
    id: "u-farmer-1",
    role: "farmer",
    name: "Kofi Mensah",
    organization: "Kofi Mensah Farms",
    phone: "+233 24 412 8890",
    region: "Eastern Region",
    hubOrZone: "Aburi Hub",
    cropsOrProduce: ["Roma Tomatoes", "Irish Potatoes", "Apem Plantains"],
    verified: true,
    verificationStatus: "Verified",
    accountStatus: "Active",
    ordersCount: 18,
    joinedAt: "Oct 2026",
  },
  {
    id: "u-farmer-2",
    role: "farmer",
    name: "Abena Serwaa Boateng",
    organization: "Abena Agro",
    phone: "+233 54 310 7721",
    region: "Eastern Region",
    hubOrZone: "Farm Gate",
    cropsOrProduce: ["Fresh Okra", "Garden Eggs"],
    verified: true,
    verificationStatus: "Verified",
    accountStatus: "Active",
    ordersCount: 11,
    joinedAt: "Nov 2026",
  },
  {
    id: "u-farmer-3",
    role: "farmer",
    name: "Yaw Owusu",
    organization: "Volta Valley Growers",
    phone: "+233 20 884 1904",
    region: "Volta Corridor",
    hubOrZone: "Aburi Hub",
    cropsOrProduce: ["Bell Peppers", "Green Beans"],
    verified: false,
    verificationStatus: "Pending",
    accountStatus: "Active",
    ordersCount: 4,
    joinedAt: "Dec 2026",
  },
  {
    id: "u-farmer-4",
    role: "farmer",
    name: "Akosua Mensima",
    organization: "Nsawam Spice Co-op",
    phone: "+233 27 509 4412",
    region: "Eastern Region",
    hubOrZone: "Nsawam Drop",
    cropsOrProduce: ["Red Chili Peppers", "Ginger"],
    verified: true,
    verificationStatus: "Verified",
    accountStatus: "Active",
    ordersCount: 9,
    joinedAt: "Nov 2026",
  },
  {
    id: "u-buyer-1",
    role: "buyer",
    name: "Ama Serwaa",
    organization: "Makola Fresh",
    phone: "+233 24 819 3302",
    region: "Greater Accra",
    hubOrZone: "Accra Central (Makola)",
    cropsOrProduce: ["Roma Tomatoes", "Irish Potatoes", "Fresh Okra"],
    verified: true,
    verificationStatus: "Verified",
    accountStatus: "Active",
    ordersCount: 14,
    joinedAt: "Oct 2026",
  },
  {
    id: "u-buyer-2",
    role: "buyer",
    name: "Kwame Adjei",
    organization: "Kaneshie Market Co-op",
    phone: "+233 24 771 0043",
    region: "Greater Accra",
    hubOrZone: "Kaneshie Terminal",
    cropsOrProduce: ["Roma Tomatoes", "Apem Plantains"],
    verified: true,
    verificationStatus: "Verified",
    accountStatus: "Active",
    ordersCount: 8,
    joinedAt: "Nov 2026",
  },
];

export const INITIAL_FARMER_HARVESTS: HarvestItem[] = [
  {
    id: "h-tomatoes",
    name: "Roma Tomatoes",
    category: "Vegetables",
    grade: "Grade A",
    unitLabel: "Crate (25 kg)",
    unitPlural: "crates",
    weightKg: 25,
    hub: "Aburi Hub",
    priceGhs: 180,
    stock: 45,
    status: "Live",
    farm: "Kofi Mensah Farms",
    farmerId: "u-farmer-1",
    verified: true,
    rating: "4.9",
    reviewCount: 18,
    pickupSlot: "Today, 14:30",
    pickupSlots: ["Today, 14:30", "Today, 16:00", "Tomorrow, 08:30"],
    priceTrend: [165, 168, 172, 170, 175, 178, 180],
    description:
      "Firm, sun-ripened field Roma tomatoes packed in ventilated 25 kg standard plastic crates.",
    image: "/assets/figma/628d8cd885e2527a.png",
  },
  {
    id: "h-potatoes",
    name: "Irish Potatoes",
    category: "Plantains & Tubers",
    grade: "Grade A",
    unitLabel: "Basket (30 kg)",
    unitPlural: "baskets",
    weightKg: 30,
    hub: "Nsawam Drop",
    priceGhs: 145,
    stock: 28,
    status: "Live",
    farm: "Kofi Mensah Farms",
    farmerId: "u-farmer-1",
    verified: true,
    rating: "4.9",
    reviewCount: 11,
    pickupSlot: "Tomorrow, 09:00",
    pickupSlots: ["Tomorrow, 09:00", "Tomorrow, 13:00"],
    priceTrend: [135, 138, 140, 142, 140, 145, 145],
    description:
      "Sorted highlands potatoes free from moisture damage, weighed cleanly in 30 kg baskets.",
    image: "/images/irish-potatoes.png",
  },
  {
    id: "h-okra",
    name: "Fresh Okra",
    category: "Leafy Greens",
    grade: "Fresh Pick",
    unitLabel: "Crate (15 kg)",
    unitPlural: "crates",
    weightKg: 15,
    hub: "Farm Gate",
    priceGhs: 80,
    stock: 6,
    status: "Low Stock",
    farm: "Abena Agro",
    farmerId: "u-farmer-2",
    verified: true,
    rating: "4.8",
    reviewCount: 9,
    pickupSlot: "Today, 16:00",
    pickupSlots: ["Today, 16:00", "Tomorrow, 07:30"],
    priceTrend: [72, 74, 75, 78, 78, 80, 80],
    description:
      "Morning-cut tender green okra stored under shaded woven mats prior to afternoon pickup.",
    image: "/images/fresh-okra.png",
  },
  {
    id: "h-plantains",
    name: "Apem Plantains",
    category: "Plantains & Tubers",
    grade: "Mature Bunch",
    unitLabel: "Bunch (20 kg)",
    unitPlural: "bunches",
    weightKg: 20,
    hub: "Aburi Hub",
    priceGhs: 145,
    stock: 0,
    status: "Paused",
    farm: "Kofi Mensah Farms",
    farmerId: "u-farmer-1",
    verified: true,
    rating: "4.9",
    reviewCount: 14,
    pickupSlot: "Tomorrow, 10:00",
    pickupSlots: ["Tomorrow, 10:00", "Thu, 09:00"],
    priceTrend: [130, 132, 135, 140, 140, 145, 145],
    description:
      "Full green Apem hands harvested from deep loamy ridge plots with standardized bunch weight.",
    image: "/assets/figma/4e76dfd0c275c45c.png",
  },
];

export const INITIAL_FARMER_ORDERS: FarmerOrderItem[] = [
  {
    id: "fo-1",
    orderCode: "#AG-2084",
    harvestId: "h-tomatoes",
    buyerName: "Makola Fresh",
    status: "Pending",
    quantityLabel: "12 crates",
    produce: "Roma Tomatoes",
    scheduleLabel: "Today, 14:30",
    hub: "Aburi Hub",
    amountGhs: 2160,
    pin: "4829",
    image: "/assets/figma/628d8cd885e2527a.png",
  },
  {
    id: "fo-2",
    orderCode: "#AG-2092",
    harvestId: "h-okra",
    buyerName: "Accra Green Kitchen",
    status: "Pending",
    quantityLabel: "8 crates",
    produce: "Fresh Okra",
    scheduleLabel: "Today, 15:15",
    hub: "Farm Gate",
    amountGhs: 640,
    pin: "5182",
    image: "/images/fresh-okra.png",
  },
  {
    id: "fo-3",
    orderCode: "#AG-2089",
    harvestId: "h-potatoes",
    buyerName: "Makola Fresh",
    status: "Confirmed",
    quantityLabel: "10 baskets",
    produce: "Irish Potatoes",
    scheduleLabel: "Tomorrow, 09:00",
    hub: "Nsawam Drop",
    amountGhs: 1450,
    pin: "7314",
    feedbackNote: "Sorted and staged at Nsawam Bay 1 from 08:30.",
    image: "/images/irish-potatoes.png",
  },
  {
    id: "fo-4",
    orderCode: "#AG-2075",
    harvestId: "h-tomatoes",
    buyerName: "Kaneshie Market Co-op",
    status: "Confirmed",
    quantityLabel: "15 crates",
    produce: "Roma Tomatoes",
    scheduleLabel: "Today, 11:00",
    hub: "Aburi Hub",
    amountGhs: 2700,
    pin: "4829",
    feedbackNote: "Please arrive before 15:15 ahead of rain window.",
    image: "/assets/figma/628d8cd885e2527a.png",
  },
  {
    id: "fo-5",
    orderCode: "#AG-2060",
    harvestId: "h-okra",
    buyerName: "Osu Organic Mart",
    status: "Confirmed",
    quantityLabel: "6 crates",
    produce: "Fresh Okra",
    scheduleLabel: "Today, 12:30",
    hub: "Farm Gate",
    amountGhs: 480,
    pin: "3401",
    image: "/images/fresh-okra.png",
  },
  {
    id: "fo-6",
    orderCode: "#AG-2041",
    harvestId: "h-plantains",
    buyerName: "Madina Fresh Foods",
    status: "Completed",
    quantityLabel: "20 bunches",
    produce: "Apem Plantains",
    scheduleLabel: "Yesterday",
    hub: "Aburi Hub",
    amountGhs: 2900,
    paidNote: "Completed at Aburi Hub",
    image: "/assets/figma/4e76dfd0c275c45c.png",
  },
];

export const INITIAL_FARMER_PICKUPS: PickupScheduleItem[] = [
  {
    id: "fp-1",
    time: "11:00",
    day: "Today",
    counterparty: "Kaneshie Market Co-op",
    status: "Ready",
    summary:
      "15 crates Roma Tomatoes (375 kg) • Aburi Hub • Driver: Kwame B. (GE-4821-22)",
    pin: "4829",
    driverName: "Kwame Boateng",
    plate: "GE-4821-22",
    phone: "024 819 3302",
    bay: "Arriving in 15 mins • Bay 2",
    image: "/assets/figma/628d8cd885e2527a.png",
  },
  {
    id: "fp-2",
    time: "12:30",
    day: "Today",
    counterparty: "Osu Organic Mart",
    status: "En Route",
    summary: "6 crates Fresh Okra • Farm Gate • Van: Yaw Asare (GR-1109-24)",
    pin: "7314",
    driverName: "Yaw Asare",
    plate: "GR-1109-24",
    image: "/images/fresh-okra.png",
  },
  {
    id: "fp-3",
    time: "08:00",
    day: "Tue",
    counterparty: "Tema Harbor Grocer",
    status: "Ready",
    summary: "10 baskets Irish Potatoes • Nsawam Drop • Bay 1",
    pin: "2095",
    image: "/images/irish-potatoes.png",
  },
  {
    id: "fp-4",
    time: "15:00",
    day: "Sun",
    counterparty: "Madina Fresh Foods",
    status: "Collected",
    summary: "20 bunches Apem Plantains • Aburi Hub",
    pin: "9102",
    image: "/assets/figma/4e76dfd0c275c45c.png",
  },
];

export const INITIAL_FARMER_HUBS: CollectionPoint[] = [
  {
    id: "hub-aburi",
    name: "Aburi Hub • Bay 2",
    hours: "Open • 06:00–15:30",
    status: "Open",
  },
  {
    id: "hub-gate",
    name: "Farm Gate (Aburi)",
    hours: "Open • 07:00–17:00",
    status: "Open",
  },
  {
    id: "hub-nsawam",
    name: "Nsawam Roadside Drop",
    hours: "Tomorrow • 08:00–12:00",
    status: "Open",
  },
];

export const INITIAL_BUYER_MARKETPLACE: HarvestItem[] = [
  {
    id: "h-tomatoes",
    name: "Roma Tomatoes",
    category: "Vegetables",
    grade: "Grade A",
    unitLabel: "Crate (25 kg)",
    unitPlural: "crates left",
    weightKg: 25,
    hub: "Aburi Hub",
    priceGhs: 180,
    stock: 45,
    status: "Live",
    farm: "Kofi Mensah Farms",
    farmerId: "u-farmer-1",
    verified: true,
    rating: "4.9",
    reviewCount: 18,
    pickupSlot: "Today, 14:30",
    pickupSlots: ["Today, 14:30", "Today, 16:00", "Tomorrow, 08:30"],
    priceTrend: [165, 168, 172, 170, 175, 178, 180],
    description:
      "Firm, sun-ripened field Roma tomatoes packed in ventilated 25 kg standard plastic crates.",
    image: "/assets/figma/628d8cd885e2527a.png",
    liked: true,
  },
  {
    id: "h-potatoes",
    name: "Irish Potatoes",
    category: "Plantains & Tubers",
    grade: "Grade A",
    unitLabel: "Basket (30 kg)",
    unitPlural: "baskets left",
    weightKg: 30,
    hub: "Nsawam Drop",
    priceGhs: 145,
    stock: 28,
    status: "Live",
    farm: "Kofi Mensah Farms",
    farmerId: "u-farmer-1",
    verified: true,
    rating: "4.9",
    reviewCount: 11,
    pickupSlot: "Tomorrow, 09:00",
    pickupSlots: ["Tomorrow, 09:00", "Tomorrow, 13:00"],
    priceTrend: [135, 138, 140, 142, 140, 145, 145],
    description:
      "Sorted highlands potatoes free from moisture damage, weighed cleanly in 30 kg baskets.",
    image: "/images/irish-potatoes.png",
    liked: true,
  },
  {
    id: "h-okra",
    name: "Fresh Okra",
    category: "Leafy Greens",
    grade: "Fresh Pick",
    unitLabel: "Crate (15 kg)",
    unitPlural: "crates left",
    weightKg: 15,
    hub: "Farm Gate",
    priceGhs: 80,
    stock: 6,
    status: "Low Stock",
    farm: "Abena Agro",
    farmerId: "u-farmer-2",
    verified: true,
    rating: "4.8",
    reviewCount: 9,
    pickupSlot: "Today, 16:00",
    pickupSlots: ["Today, 16:00", "Tomorrow, 07:30"],
    priceTrend: [72, 74, 75, 78, 78, 80, 80],
    description:
      "Morning-cut tender green okra stored under shaded woven mats prior to afternoon pickup.",
    image: "/images/fresh-okra.png",
    liked: false,
  },
  {
    id: "bm-bell-peppers",
    name: "Bell Peppers",
    category: "Vegetables",
    grade: "Grade A",
    unitLabel: "Crate (20 kg)",
    unitPlural: "crates left",
    weightKg: 20,
    hub: "Aburi Hub",
    priceGhs: 210,
    stock: 14,
    status: "Live",
    farm: "Volta Valley Growers",
    farmerId: "u-farmer-3",
    verified: false,
    rating: "4.7",
    reviewCount: 5,
    pickupSlot: "Today, 15:00",
    pickupSlots: ["Today, 15:00", "Tomorrow, 10:00"],
    priceTrend: [195, 198, 200, 205, 205, 210, 210],
    description:
      "Crisp green and sweet bell peppers graded for hotel kitchens and retail stalls.",
    image: "/images/bell-peppers.png",
    liked: false,
  },
  {
    id: "bm-chili-peppers",
    name: "Red Chili Peppers",
    category: "Peppers & Spices",
    grade: "Sun-Ripened",
    unitLabel: "Sack (25 kg)",
    unitPlural: "sacks left",
    weightKg: 25,
    hub: "Nsawam Drop",
    priceGhs: 165,
    stock: 11,
    status: "Live",
    farm: "Nsawam Spice Co-op",
    farmerId: "u-farmer-4",
    verified: true,
    rating: "4.8",
    reviewCount: 7,
    pickupSlot: "Tomorrow, 08:30",
    pickupSlots: ["Tomorrow, 08:30", "Tomorrow, 14:00"],
    priceTrend: [150, 155, 158, 160, 162, 165, 165],
    description:
      "High-aroma kpapkpo shito & red chili harvest packed cleanly for wholesale transport.",
    image: "/assets/figma/af25a009cd835a8f.png",
    liked: false,
  },
];

export const INITIAL_BUYER_ORDERS: BuyerOrderItem[] = [
  {
    id: "bo-1",
    harvestId: "h-tomatoes",
    farmName: "Kofi Mensah Farms",
    produce: "Roma Tomatoes",
    quantityLabel: "12 crates Roma Tomatoes",
    status: "Ready for Pickup",
    pickupWindow: "Today, 14:30",
    hub: "Aburi Hub",
    amountGhs: 2160,
    pin: "4829",
    orderCode: "#AG-2084",
    farmerPhone: "+233 24 412 8890",
    farmerLandmark: "Aburi Botanical Ridge, Plot 14 • Bay 2",
    farmerFeedback: "Freshly weighed and tagged for bay 2 collection.",
    image: "/assets/figma/628d8cd885e2527a.png",
  },
  {
    id: "bo-2",
    harvestId: "h-potatoes",
    farmName: "Kofi Mensah Farms",
    produce: "Irish Potatoes",
    quantityLabel: "10 baskets Irish Potatoes",
    status: "Confirmed",
    pickupWindow: "Tomorrow, 09:00",
    hub: "Nsawam Drop",
    amountGhs: 1450,
    pin: "7314",
    orderCode: "#AG-2089",
    farmerPhone: "+233 24 412 8890",
    farmerLandmark: "Nsawam Roadside Drop Point, Shed 1",
    farmerFeedback: "Sorted and staged at Nsawam Bay 1 from 08:30.",
    image: "/images/irish-potatoes.png",
  },
  {
    id: "bo-3",
    harvestId: "h-okra",
    farmName: "Abena Agro",
    produce: "Fresh Okra",
    quantityLabel: "8 crates Fresh Okra",
    status: "Pending Approval",
    pickupWindow: "Today, 16:00",
    hub: "Farm Gate",
    amountGhs: 640,
    orderCode: "#AG-2092",
    farmerPhone: "+233 54 310 7721",
    farmerLandmark: "Abena Agro Gate, Aburi-Adenta Rd",
    image: "/images/fresh-okra.png",
  },
  {
    id: "bo-4",
    harvestId: "h-plantains",
    farmName: "Abena Osei Cooperative",
    produce: "Apem Plantains",
    quantityLabel: "18 bunches Apem Plantains",
    status: "Completed",
    pickupWindow: "Dec 18",
    hub: "Aburi Hub",
    amountGhs: 1980,
    orderCode: "#AG-2041",
    farmerPhone: "+233 24 501 2219",
    farmerLandmark: "Aburi Hub • Bay 1",
    reviewed: true,
    image: "/assets/figma/4e76dfd0c275c45c.png",
  },
  {
    id: "bo-5",
    harvestId: "bm-bell-peppers",
    farmName: "Volta Valley Growers",
    produce: "Bell Peppers",
    quantityLabel: "8 crates Bell Peppers",
    status: "Completed",
    pickupWindow: "Dec 15",
    hub: "Aburi Hub",
    amountGhs: 1680,
    orderCode: "#AG-2019",
    farmerPhone: "+233 20 884 1904",
    farmerLandmark: "Aburi Hub • Bay 3",
    reviewed: false,
    image: "/images/bell-peppers.png",
  },
];

export const INITIAL_BUYER_PICKUPS: PickupScheduleItem[] = [
  {
    id: "bp-1",
    time: "14:30",
    day: "Today",
    counterparty: "Kofi Mensah Farms",
    status: "Ready",
    summary: "12 crates Roma Tomatoes (300 kg) • Aburi Hub • Bay 2",
    pin: "4829",
    driverName: "Yaw Mensah",
    plate: "AS-3310-23",
    phone: "024 412 8890",
    bay: "Ready for Pickup • Bay 2",
    image: "/assets/figma/628d8cd885e2527a.png",
  },
  {
    id: "bp-2",
    time: "16:00",
    day: "Today",
    counterparty: "Abena Agro",
    status: "Scheduled",
    summary: "8 crates Fresh Okra • Farm Gate • Pending farmer confirmation",
    pin: "7314",
    image: "/images/fresh-okra.png",
  },
  {
    id: "bp-3",
    time: "09:00",
    day: "Tue",
    counterparty: "Kofi Mensah Farms",
    status: "Ready",
    summary: "10 baskets Irish Potatoes • Nsawam Drop • Bay 1",
    pin: "2095",
    image: "/images/irish-potatoes.png",
  },
  {
    id: "bp-4",
    time: "10:30",
    day: "Fri",
    counterparty: "Abena Osei Cooperative",
    status: "Collected",
    summary: "18 bunches Apem Plantains • Aburi Hub",
    pin: "9102",
    image: "/assets/figma/4e76dfd0c275c45c.png",
  },
];

export const INITIAL_REVIEWS: ProduceReview[] = [
  {
    id: "rev-1",
    orderId: "bo-4",
    harvestId: "h-tomatoes",
    farmName: "Kofi Mensah Farms",
    produce: "Roma Tomatoes",
    buyerName: "Makola Fresh",
    rating: 5,
    comment:
      "Every 25 kg crate matched exact weight on our Makola scale with clean grading.",
    createdAt: "2 days ago",
    hidden: false,
  },
  {
    id: "rev-2",
    orderId: "bo-4",
    harvestId: "h-potatoes",
    farmName: "Kofi Mensah Farms",
    produce: "Irish Potatoes",
    buyerName: "Kaneshie Market Co-op",
    rating: 5,
    comment: "Dry baskets, punctual Nsawam Drop handover right at 09:00.",
    createdAt: "4 days ago",
    hidden: false,
  },
  {
    id: "rev-3",
    orderId: "bo-5",
    harvestId: "bm-bell-peppers",
    farmName: "Volta Valley Growers",
    produce: "Bell Peppers",
    buyerName: "Osu Kitchen Supplies",
    rating: 4,
    comment:
      "Good crisp peppers, though confirmation took slightly longer on Friday morning.",
    createdAt: "6 days ago",
    hidden: false,
  },
];

export const INITIAL_REPORTS: ContentReport[] = [
  {
    id: "rep-1",
    targetType: "listing",
    targetId: "bm-bell-peppers",
    targetLabel: "Bell Peppers • Volta Valley Growers",
    reportedByRole: "buyer",
    reportedByName: "Kaneshie Market Co-op",
    reason:
      "Unverified grower badge missing; weight check requested prior to large booking.",
    status: "Open",
    createdAt: "Today, 09:40",
  },
  {
    id: "rep-2",
    targetType: "review",
    targetId: "rev-3",
    targetLabel: "Review on Bell Peppers by Osu Kitchen Supplies",
    reportedByRole: "farmer",
    reportedByName: "Volta Valley Growers",
    reason: "Timing delay was caused by buyer driver arriving after hub hours.",
    status: "Open",
    createdAt: "Yesterday",
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    targetRole: "farmer",
    title: "Severe Rain Watch (16:00)",
    message:
      "Heavy showers expected on Aburi ridge after 16:00. Move tomato pickup slots before 15:15.",
    channelTag: "In-App + SMS",
    category: "Weather",
    href: "/farmer/pickups",
    read: false,
    createdAt: "25 mins ago",
  },
  {
    id: "notif-2",
    targetRole: "farmer",
    title: "New Order Request #AG-2084",
    message:
      "Makola Fresh requested 12 crates Roma Tomatoes (GH₵ 2,160) for Today, 14:30.",
    channelTag: "In-App + Push",
    category: "Order",
    href: "/farmer/orders",
    read: false,
    createdAt: "42 mins ago",
  },
  {
    id: "notif-3",
    targetRole: "buyer",
    title: "Order Ready at Aburi Hub",
    message:
      "Order #AG-2084 (12 crates Roma Tomatoes) is packed at Bay 2. Handover PIN: 4829.",
    channelTag: "In-App + SMS",
    category: "Pickup",
    href: "/buyer/pickups",
    read: false,
    createdAt: "18 mins ago",
  },
  {
    id: "notif-4",
    targetRole: "buyer",
    title: "Rain Alert on Aburi Route",
    message:
      "Showers predicted after 16:00 along Aburi Hub corridor. Collect open crates early.",
    channelTag: "In-App + SMS",
    category: "Weather",
    href: "/buyer/pickups",
    read: false,
    createdAt: "25 mins ago",
  },
  {
    id: "notif-5",
    targetRole: "admin",
    title: "1 Pending Farmer Verification",
    message:
      "Volta Valley Growers submitted cooperative details awaiting verification approval.",
    channelTag: "In-App",
    category: "Verification",
    href: "/admin/users",
    read: false,
    createdAt: "1 hr ago",
  },
  {
    id: "notif-6",
    targetRole: "admin",
    title: "2 Open Moderation Reports",
    message:
      "Listing report (#rep-1) and review dispute (#rep-2) require administrator review.",
    channelTag: "In-App",
    category: "Moderation",
    href: "/admin/moderation",
    read: false,
    createdAt: "2 hrs ago",
  },
];

export const INITIAL_ACTIVITY_LOGS: ActivityLogItem[] = [
  {
    id: "log-1",
    timestamp: "Today, 11:20",
    actorRole: "system",
    actorName: "Weather Service",
    category: "Weather",
    action: "Issued Severe Rain Watch",
    details:
      "Aburi Hub • Bay 2 rain probability rose to 78% for 16:00–19:00 window.",
  },
  {
    id: "log-2",
    timestamp: "Today, 10:55",
    actorRole: "buyer",
    actorName: "Makola Fresh",
    category: "Order",
    action: "Submitted Order Request #AG-2084",
    details: "12 crates Roma Tomatoes at Aburi Hub for Today, 14:30.",
  },
  {
    id: "log-3",
    timestamp: "Today, 10:30",
    actorRole: "farmer",
    actorName: "Kofi Mensah Farms",
    category: "Order",
    action: "Confirmed Order #AG-2089",
    details:
      "10 baskets Irish Potatoes confirmed for Tomorrow, 09:00 at Nsawam Drop.",
  },
  {
    id: "log-4",
    timestamp: "Today, 09:40",
    actorRole: "buyer",
    actorName: "Kaneshie Market Co-op",
    category: "Moderation",
    action: "Reported Listing",
    details: "Flagged Volta Valley Growers Bell Peppers for verification check.",
  },
  {
    id: "log-5",
    timestamp: "Yesterday, 16:15",
    actorRole: "admin",
    actorName: "Platform Administrator",
    category: "Verification",
    action: "Approved Farmer Verification",
    details: "Verified cooperative registration for Nsawam Spice Co-op.",
  },
];

export const BUYER_HUBS_DIRECTORY = [
  {
    name: "Aburi Hub • Bay 2",
    detail: "Open 06:00–15:30 • Cool shade staging",
    badge: "Active",
  },
  {
    name: "Nsawam Roadside Drop",
    detail: "Open 08:00–12:00 • Eastern Corridor",
    badge: "Tomorrow",
  },
  {
    name: "Driver: Yaw Mensah",
    detail: "Van AS-3310-23 • 024 551 7740",
    badge: "Assigned",
  },
];
