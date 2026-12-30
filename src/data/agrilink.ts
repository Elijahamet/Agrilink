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
  rating: string;
  pickupSlot: string;
  image: string;
  liked?: boolean;
}

export interface FarmerOrderItem {
  id: string;
  buyerName: string;
  status: "Pending" | "Confirmed" | "Completed";
  quantityLabel: string;
  produce: string;
  scheduleLabel: string;
  hub: string;
  amountGhs: number;
  paidNote?: string;
  image: string;
}

export interface BuyerOrderItem {
  id: string;
  farmName: string;
  produce: string;
  quantityLabel: string;
  status: "Ready for Pickup" | "Confirmed" | "Pending Approval" | "Completed";
  pickupWindow: string;
  hub: string;
  amountGhs: number;
  pin?: string;
  orderCode: string;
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
    rating: "4.9",
    pickupSlot: "Today, 14:30",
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
    rating: "4.9",
    pickupSlot: "Tomorrow",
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
    rating: "4.8",
    pickupSlot: "Today, 16:00",
    image: "/images/fresh-okra.png",
  },
  {
    id: "h-plantains",
    name: "Apem Plantains",
    category: "Plantains & Tubers",
    grade: "Mature Bunch",
    unitLabel: "18–22 kg",
    unitPlural: "bunches",
    weightKg: 20,
    hub: "Aburi Hub",
    priceGhs: 145,
    stock: 0,
    status: "Paused",
    farm: "Kofi Mensah Farms",
    rating: "4.9",
    pickupSlot: "Tomorrow",
    image: "/assets/figma/4e76dfd0c275c45c.png",
  },
];

export const INITIAL_FARMER_ORDERS: FarmerOrderItem[] = [
  {
    id: "fo-1",
    buyerName: "Makola Fresh Wholesale",
    status: "Pending",
    quantityLabel: "12 crates",
    produce: "Roma Tomatoes",
    scheduleLabel: "Today, 14:30",
    hub: "Aburi Hub",
    amountGhs: 2160,
    image: "/assets/figma/628d8cd885e2527a.png",
  },
  {
    id: "fo-2",
    buyerName: "Accra Green Kitchen",
    status: "Pending",
    quantityLabel: "8 crates",
    produce: "Fresh Okra",
    scheduleLabel: "Today, 15:15",
    hub: "Farm Gate",
    amountGhs: 640,
    image: "/images/fresh-okra.png",
  },
  {
    id: "fo-3",
    buyerName: "Tema Harbor Grocer",
    status: "Pending",
    quantityLabel: "10 baskets",
    produce: "Irish Potatoes",
    scheduleLabel: "Tomorrow, 08:00",
    hub: "Nsawam Drop",
    amountGhs: 1450,
    image: "/images/irish-potatoes.png",
  },
  {
    id: "fo-4",
    buyerName: "Kaneshie Market Co-op",
    status: "Confirmed",
    quantityLabel: "15 crates",
    produce: "Roma Tomatoes",
    scheduleLabel: "Today, 11:00",
    hub: "Aburi Hub",
    amountGhs: 2700,
    image: "/assets/figma/628d8cd885e2527a.png",
  },
  {
    id: "fo-5",
    buyerName: "Osu Organic Mart",
    status: "Confirmed",
    quantityLabel: "6 crates",
    produce: "Fresh Okra",
    scheduleLabel: "Today, 12:30",
    hub: "Farm Gate",
    amountGhs: 480,
    image: "/images/fresh-okra.png",
  },
  {
    id: "fo-6",
    buyerName: "Madina Fresh Foods",
    status: "Completed",
    quantityLabel: "20 bunches",
    produce: "Apem Plantains",
    scheduleLabel: "Yesterday",
    hub: "Aburi Hub",
    amountGhs: 2900,
    paidNote: "Paid via MoMo",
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
    summary: "15 crates Roma Tomatoes (375 kg) • Aburi Hub • Driver: Kwame B. (GE-4821-22)",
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
  { id: "hub-aburi", name: "Aburi Hub • Bay 2", hours: "Open • 06:00–15:30", status: "Open" },
  { id: "hub-gate", name: "Farm Gate (Aburi)", hours: "Open • 07:00–17:00", status: "Open" },
  { id: "hub-nsawam", name: "Nsawam Roadside Drop", hours: "Tomorrow • 08:00–12:00", status: "Open" },
];

export const INITIAL_BUYER_MARKETPLACE: HarvestItem[] = [
  {
    id: "bm-tomatoes",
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
    rating: "4.9",
    pickupSlot: "Today, 14:30",
    image: "/assets/figma/628d8cd885e2527a.png",
    liked: true,
  },
  {
    id: "bm-potatoes",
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
    rating: "4.9",
    pickupSlot: "Tomorrow",
    image: "/images/irish-potatoes.png",
    liked: true,
  },
  {
    id: "bm-okra",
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
    rating: "4.8",
    pickupSlot: "Today, 16:00",
    image: "/images/fresh-okra.png",
    liked: false,
  },
  {
    id: "bm-plantains",
    name: "Apem Plantains",
    category: "Plantains & Tubers",
    grade: "Mature Bunch",
    unitLabel: "Bunch (20 kg)",
    unitPlural: "bunches left",
    weightKg: 20,
    hub: "Aburi Hub",
    priceGhs: 145,
    stock: 19,
    status: "Live",
    farm: "Kofi Mensah Farms",
    rating: "4.9",
    pickupSlot: "Tomorrow",
    image: "/assets/figma/4e76dfd0c275c45c.png",
    liked: true,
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
    rating: "4.7",
    pickupSlot: "Today, 15:00",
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
    rating: "4.8",
    pickupSlot: "Tomorrow",
    image: "/assets/figma/af25a009cd835a8f.png",
    liked: false,
  },
];

export const INITIAL_BUYER_ORDERS: BuyerOrderItem[] = [
  {
    id: "bo-1",
    farmName: "Kofi Mensah Farms",
    produce: "Roma Tomatoes",
    quantityLabel: "12 crates Roma Tomatoes",
    status: "Ready for Pickup",
    pickupWindow: "Today, 14:30",
    hub: "Aburi Hub",
    amountGhs: 2160,
    pin: "4829",
    orderCode: "#AG-2084",
    image: "/assets/figma/628d8cd885e2527a.png",
  },
  {
    id: "bo-2",
    farmName: "Kofi Mensah Farms",
    produce: "Irish Potatoes",
    quantityLabel: "10 baskets Irish Potatoes",
    status: "Confirmed",
    pickupWindow: "Tomorrow, 09:00",
    hub: "Nsawam Drop",
    amountGhs: 1450,
    pin: "7314",
    orderCode: "#AG-2089",
    image: "/images/irish-potatoes.png",
  },
  {
    id: "bo-3",
    farmName: "Abena Agro",
    produce: "Fresh Okra",
    quantityLabel: "8 crates Fresh Okra",
    status: "Pending Approval",
    pickupWindow: "Today, 16:00",
    hub: "Farm Gate",
    amountGhs: 640,
    orderCode: "#AG-2092",
    image: "/images/fresh-okra.png",
  },
  {
    id: "bo-4",
    farmName: "Abena Osei Cooperative",
    produce: "Apem Plantains",
    quantityLabel: "18 bunches Apem Plantains",
    status: "Completed",
    pickupWindow: "Dec 18",
    hub: "Aburi Hub",
    amountGhs: 1980,
    orderCode: "#AG-2041",
    image: "/assets/figma/4e76dfd0c275c45c.png",
  },
  {
    id: "bo-5",
    farmName: "Volta Valley Growers",
    produce: "Bell Peppers",
    quantityLabel: "8 crates Bell Peppers",
    status: "Completed",
    pickupWindow: "Dec 15",
    hub: "Aburi Hub",
    amountGhs: 1680,
    orderCode: "#AG-2019",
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
    summary: "8 crates Fresh Okra • Farm Gate • Pending driver slot",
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
