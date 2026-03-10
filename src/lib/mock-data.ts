/**
 * Benediction Logistics — Mock Data
 * All data used across the app for demonstration purposes.
 */

// ─── Types ───────────────────────────────────────────────────────────────────

export type ShipmentStatus = "pending" | "picked_up" | "in_transit" | "out_for_delivery" | "delivered" | "cancelled" | "returned";
export type PickupStatus = "scheduled" | "rider_assigned" | "en_route" | "picked_up" | "completed" | "cancelled";

export interface Partner {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  rating: number;
  reviewCount: number;
  baseRate: number;
  ratePerKg: number;
  ratePerKm: number;
  expressMultiplier: number;
  avgDeliveryDays: number;
  coverage: string[];
  features: string[];
}

export interface TimelineEvent {
  status: string;
  location: string;
  timestamp: string;
  description: string;
}

export interface Shipment {
  id: string;
  trackingNumber: string;
  status: ShipmentStatus;
  senderName: string;
  senderPhone: string;
  senderAddress: string;
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;
  origin: string;
  destination: string;
  partnerId: string;
  partnerName: string;
  weight: number;
  description: string;
  cost: number;
  insurance: number;
  createdAt: string;
  estimatedDelivery: string;
  timeline: TimelineEvent[];
}

export interface SavedAddress {
  id: string;
  label: string;
  contactName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  isDefault: boolean;
}

export interface Pickup {
  id: string;
  scheduledDate: string;
  scheduledTime: string;
  address: string;
  city: string;
  packageCount: number;
  riderName: string;
  riderPhone: string;
  status: PickupStatus;
  qrCode: string;
  eta: string;
}

export interface RewardHistory {
  id: string;
  description: string;
  points: number;
  type: "earned" | "redeemed";
  date: string;
}

// ─── Distance Matrix (km between major cities) ──────────────────────────────

export const distanceMatrix: Record<string, Record<string, number>> = {
  Lagos: { Lagos: 5, Abuja: 536, "Port Harcourt": 460, Kano: 995, Ibadan: 128, Enugu: 468, "Benin City": 312, Calabar: 560 },
  Abuja: { Lagos: 536, Abuja: 5, "Port Harcourt": 540, Kano: 405, Ibadan: 420, Enugu: 316, "Benin City": 378, Calabar: 580 },
  "Port Harcourt": { Lagos: 460, Abuja: 540, "Port Harcourt": 5, Kano: 920, Ibadan: 410, Enugu: 240, "Benin City": 260, Calabar: 152 },
  Kano: { Lagos: 995, Abuja: 405, "Port Harcourt": 920, Kano: 5, Ibadan: 820, Enugu: 620, "Benin City": 780, Calabar: 980 },
  Ibadan: { Lagos: 128, Abuja: 420, "Port Harcourt": 410, Kano: 820, Ibadan: 5, Enugu: 400, "Benin City": 240, Calabar: 500 },
  Enugu: { Lagos: 468, Abuja: 316, "Port Harcourt": 240, Kano: 620, Ibadan: 400, Enugu: 5, "Benin City": 200, Calabar: 280 },
  "Benin City": { Lagos: 312, Abuja: 378, "Port Harcourt": 260, Kano: 780, Ibadan: 240, Enugu: 200, "Benin City": 5, Calabar: 350 },
  Calabar: { Lagos: 560, Abuja: 580, "Port Harcourt": 152, Kano: 980, Ibadan: 500, Enugu: 280, "Benin City": 350, Calabar: 5 },
};

export const cities = Object.keys(distanceMatrix);

// ─── Partners ────────────────────────────────────────────────────────────────

export const partners: Partner[] = [
  {
    id: "gig",
    name: "GIG Logistics",
    shortName: "GIG",
    logo: "🟠",
    rating: 4.5,
    reviewCount: 2340,
    baseRate: 1500,
    ratePerKg: 200,
    ratePerKm: 8,
    expressMultiplier: 1.8,
    avgDeliveryDays: 2,
    coverage: ["Lagos", "Abuja", "Port Harcourt", "Kano", "Ibadan", "Enugu", "Benin City", "Calabar"],
    features: ["Real-time tracking", "Insurance", "Door-to-door", "Express available"],
  },
  {
    id: "dhl",
    name: "DHL Express",
    shortName: "DHL",
    logo: "🟡",
    rating: 4.7,
    reviewCount: 1820,
    baseRate: 3000,
    ratePerKg: 350,
    ratePerKm: 12,
    expressMultiplier: 1.5,
    avgDeliveryDays: 1,
    coverage: ["Lagos", "Abuja", "Port Harcourt", "Kano", "Ibadan", "Enugu"],
    features: ["Priority handling", "Insurance included", "International", "Express available"],
  },
  {
    id: "kwik",
    name: "Kwik Delivery",
    shortName: "Kwik",
    logo: "🔵",
    rating: 4.3,
    reviewCount: 980,
    baseRate: 800,
    ratePerKg: 150,
    ratePerKm: 6,
    expressMultiplier: 2.0,
    avgDeliveryDays: 1,
    coverage: ["Lagos", "Abuja", "Ibadan"],
    features: ["Same-day delivery", "Bike delivery", "Real-time tracking", "API integration"],
  },
  {
    id: "max",
    name: "MAX Delivery",
    shortName: "MAX",
    logo: "🟢",
    rating: 4.2,
    reviewCount: 1560,
    baseRate: 700,
    ratePerKg: 120,
    ratePerKm: 5,
    expressMultiplier: 2.2,
    avgDeliveryDays: 1,
    coverage: ["Lagos", "Abuja", "Ibadan", "Port Harcourt"],
    features: ["Motorcycle dispatch", "Same-day", "Cash on delivery", "Real-time tracking"],
  },
  {
    id: "kobo",
    name: "Kobo360",
    shortName: "Kobo",
    logo: "🟣",
    rating: 4.4,
    reviewCount: 720,
    baseRate: 2000,
    ratePerKg: 180,
    ratePerKm: 7,
    expressMultiplier: 1.6,
    avgDeliveryDays: 3,
    coverage: ["Lagos", "Abuja", "Port Harcourt", "Kano", "Ibadan", "Enugu", "Benin City", "Calabar"],
    features: ["Heavy cargo", "Bulk shipping", "Insurance", "Nationwide"],
  },
  {
    id: "fez",
    name: "Fez Delivery",
    shortName: "Fez",
    logo: "🔴",
    rating: 4.1,
    reviewCount: 540,
    baseRate: 600,
    ratePerKg: 100,
    ratePerKm: 4,
    expressMultiplier: 2.5,
    avgDeliveryDays: 2,
    coverage: ["Lagos", "Ibadan", "Benin City"],
    features: ["Budget-friendly", "Motorcycle dispatch", "Cash on delivery"],
  },
];

// ─── Shipments ───────────────────────────────────────────────────────────────

export const shipments: Shipment[] = [
  {
    id: "shp_001",
    trackingNumber: "BND-2026-00421",
    status: "in_transit",
    senderName: "Chioma Okafor",
    senderPhone: "+234 812 345 6789",
    senderAddress: "12 Allen Avenue, Ikeja",
    receiverName: "Emeka Nwankwo",
    receiverPhone: "+234 803 456 7890",
    receiverAddress: "45 Aminu Kano Crescent, Wuse II",
    origin: "Lagos",
    destination: "Abuja",
    partnerId: "gig",
    partnerName: "GIG Logistics",
    weight: 5.2,
    description: "Electronics - Laptop & accessories",
    cost: 7280,
    insurance: 500,
    createdAt: "2026-02-06T09:00:00Z",
    estimatedDelivery: "2026-02-08T18:00:00Z",
    timeline: [
      { status: "Order placed", location: "Lagos", timestamp: "2026-02-06T09:00:00Z", description: "Shipment order created" },
      { status: "Picked up", location: "Lagos - Ikeja Hub", timestamp: "2026-02-06T11:30:00Z", description: "Package picked up from sender" },
      { status: "In transit", location: "Lagos - Ojota Terminal", timestamp: "2026-02-06T14:00:00Z", description: "Package departed Lagos terminal" },
      { status: "In transit", location: "Ore Junction", timestamp: "2026-02-07T06:00:00Z", description: "Package in transit - checkpoint" },
      { status: "In transit", location: "Abuja - Gwagwalada", timestamp: "2026-02-08T08:00:00Z", description: "Package arrived Abuja region" },
    ],
  },
  {
    id: "shp_002",
    trackingNumber: "BND-2026-00422",
    status: "delivered",
    senderName: "Aisha Mohammed",
    senderPhone: "+234 805 678 9012",
    senderAddress: "8 Herbert Macaulay Way, Yaba",
    receiverName: "Bola Adeyemi",
    receiverPhone: "+234 811 234 5678",
    receiverAddress: "22 Dugbe Market Road",
    origin: "Lagos",
    destination: "Ibadan",
    partnerId: "kwik",
    partnerName: "Kwik Delivery",
    weight: 1.8,
    description: "Documents & small parcel",
    cost: 2450,
    insurance: 0,
    createdAt: "2026-02-05T14:00:00Z",
    estimatedDelivery: "2026-02-05T20:00:00Z",
    timeline: [
      { status: "Order placed", location: "Lagos", timestamp: "2026-02-05T14:00:00Z", description: "Shipment order created" },
      { status: "Picked up", location: "Lagos - Yaba", timestamp: "2026-02-05T15:00:00Z", description: "Rider picked up package" },
      { status: "In transit", location: "Lagos-Ibadan Expressway", timestamp: "2026-02-05T16:30:00Z", description: "Package in transit" },
      { status: "Out for delivery", location: "Ibadan - Dugbe", timestamp: "2026-02-05T18:45:00Z", description: "Out for final delivery" },
      { status: "Delivered", location: "Ibadan", timestamp: "2026-02-05T19:20:00Z", description: "Package delivered to receiver" },
    ],
  },
  {
    id: "shp_003",
    trackingNumber: "BND-2026-00423",
    status: "pending",
    senderName: "Tunde Bakare",
    senderPhone: "+234 808 901 2345",
    senderAddress: "5 Adeola Odeku, Victoria Island",
    receiverName: "Grace Eze",
    receiverPhone: "+234 702 345 6789",
    receiverAddress: "15 New Haven Road",
    origin: "Lagos",
    destination: "Enugu",
    partnerId: "dhl",
    partnerName: "DHL Express",
    weight: 12.5,
    description: "Business equipment - Printer & supplies",
    cost: 15400,
    insurance: 1200,
    createdAt: "2026-02-08T07:00:00Z",
    estimatedDelivery: "2026-02-09T18:00:00Z",
    timeline: [
      { status: "Order placed", location: "Lagos", timestamp: "2026-02-08T07:00:00Z", description: "Shipment order created - awaiting pickup" },
    ],
  },
  {
    id: "shp_004",
    trackingNumber: "BND-2026-00424",
    status: "out_for_delivery",
    senderName: "Ngozi Onyema",
    senderPhone: "+234 813 567 8901",
    senderAddress: "28 Ogui Road",
    receiverName: "Musa Abdullahi",
    receiverPhone: "+234 806 789 0123",
    receiverAddress: "10 Zoo Road",
    origin: "Enugu",
    destination: "Kano",
    partnerId: "kobo",
    partnerName: "Kobo360",
    weight: 45.0,
    description: "Bulk merchandise - Textiles",
    cost: 28500,
    insurance: 2000,
    createdAt: "2026-02-03T08:00:00Z",
    estimatedDelivery: "2026-02-08T12:00:00Z",
    timeline: [
      { status: "Order placed", location: "Enugu", timestamp: "2026-02-03T08:00:00Z", description: "Shipment order created" },
      { status: "Picked up", location: "Enugu Hub", timestamp: "2026-02-03T12:00:00Z", description: "Package collected from warehouse" },
      { status: "In transit", location: "Abuja", timestamp: "2026-02-05T06:00:00Z", description: "Package at Abuja transit hub" },
      { status: "In transit", location: "Kaduna", timestamp: "2026-02-07T10:00:00Z", description: "Package departed Kaduna" },
      { status: "Out for delivery", location: "Kano", timestamp: "2026-02-08T09:00:00Z", description: "Package out for delivery in Kano" },
    ],
  },
  {
    id: "shp_005",
    trackingNumber: "BND-2026-00425",
    status: "picked_up",
    senderName: "Kemi Afolabi",
    senderPhone: "+234 809 123 4567",
    senderAddress: "3 Sapara Williams Close, Marina",
    receiverName: "Daniel Obi",
    receiverPhone: "+234 814 567 8901",
    receiverAddress: "7 Stadium Road",
    origin: "Lagos",
    destination: "Port Harcourt",
    partnerId: "max",
    partnerName: "MAX Delivery",
    weight: 3.0,
    description: "Fashion items - Shoes & clothing",
    cost: 4850,
    insurance: 300,
    createdAt: "2026-02-08T06:00:00Z",
    estimatedDelivery: "2026-02-09T16:00:00Z",
    timeline: [
      { status: "Order placed", location: "Lagos", timestamp: "2026-02-08T06:00:00Z", description: "Shipment order created" },
      { status: "Picked up", location: "Lagos - Marina", timestamp: "2026-02-08T08:30:00Z", description: "Rider collected package" },
    ],
  },
  {
    id: "shp_006",
    trackingNumber: "BND-2026-00426",
    status: "cancelled",
    senderName: "Ibrahim Suleiman",
    senderPhone: "+234 807 890 1234",
    senderAddress: "19 Ahmadu Bello Way",
    receiverName: "Funke Akindele",
    receiverPhone: "+234 815 678 9012",
    receiverAddress: "44 Awolowo Road, Ikoyi",
    origin: "Abuja",
    destination: "Lagos",
    partnerId: "fez",
    partnerName: "Fez Delivery",
    weight: 2.0,
    description: "Personal items",
    cost: 3200,
    insurance: 0,
    createdAt: "2026-02-04T10:00:00Z",
    estimatedDelivery: "2026-02-06T18:00:00Z",
    timeline: [
      { status: "Order placed", location: "Abuja", timestamp: "2026-02-04T10:00:00Z", description: "Shipment order created" },
      { status: "Cancelled", location: "Abuja", timestamp: "2026-02-04T15:00:00Z", description: "Order cancelled by sender" },
    ],
  },
];

// ─── Saved Addresses ─────────────────────────────────────────────────────────

export const savedAddresses: SavedAddress[] = [
  { id: "addr_1", label: "Home", contactName: "Emmanuel Kalu", phone: "+234 812 345 6789", street: "12 Allen Avenue, Ikeja", city: "Lagos", state: "Lagos", isDefault: true },
  { id: "addr_2", label: "Office", contactName: "Emmanuel Kalu", phone: "+234 812 345 6789", street: "5 Adeola Odeku, Victoria Island", city: "Lagos", state: "Lagos", isDefault: false },
  { id: "addr_3", label: "Warehouse", contactName: "Warehouse Manager", phone: "+234 803 456 7890", street: "Plot 42, Apapa Wharf Road", city: "Lagos", state: "Lagos", isDefault: false },
  { id: "addr_4", label: "Abuja Office", contactName: "Emeka Nwankwo", phone: "+234 806 789 0123", street: "45 Aminu Kano Crescent, Wuse II", city: "Abuja", state: "FCT", isDefault: false },
];

// ─── Pickups ─────────────────────────────────────────────────────────────────

export const pickups: Pickup[] = [
  {
    id: "pck_001",
    scheduledDate: "2026-02-08",
    scheduledTime: "10:00 AM",
    address: "12 Allen Avenue, Ikeja, Lagos",
    city: "Lagos",
    packageCount: 3,
    riderName: "Adamu Yusuf",
    riderPhone: "+234 816 234 5678",
    status: "rider_assigned",
    qrCode: "PCK001-QR-VERIFY",
    eta: "25 mins",
  },
  {
    id: "pck_002",
    scheduledDate: "2026-02-08",
    scheduledTime: "2:00 PM",
    address: "5 Adeola Odeku, Victoria Island, Lagos",
    city: "Lagos",
    packageCount: 1,
    riderName: "Unassigned",
    riderPhone: "",
    status: "scheduled",
    qrCode: "PCK002-QR-VERIFY",
    eta: "--",
  },
  {
    id: "pck_003",
    scheduledDate: "2026-02-07",
    scheduledTime: "11:00 AM",
    address: "45 Aminu Kano Crescent, Wuse II, Abuja",
    city: "Abuja",
    packageCount: 5,
    riderName: "Chinedu Okafor",
    riderPhone: "+234 809 345 6789",
    status: "completed",
    qrCode: "PCK003-QR-VERIFY",
    eta: "Completed",
  },
];

// ─── Rewards ─────────────────────────────────────────────────────────────────

export const rewardsData = {
  points: 4250,
  tier: "Gold" as const,
  nextTier: "Platinum" as const,
  pointsToNextTier: 750,
  totalEarned: 8500,
  totalRedeemed: 4250,
  tierBenefits: {
    Gold: ["5% discount on all shipments", "Priority customer support", "Free insurance on orders over ₦10,000", "2x points on express delivery"],
    Platinum: ["10% discount on all shipments", "Dedicated account manager", "Free insurance on all orders", "3x points on all deliveries", "Free monthly pickup"],
  },
  history: [
    { id: "rw_1", description: "Shipment BND-2026-00421", points: 150, type: "earned" as const, date: "2026-02-06" },
    { id: "rw_2", description: "Shipment BND-2026-00422", points: 80, type: "earned" as const, date: "2026-02-05" },
    { id: "rw_3", description: "Redeemed: ₦500 discount", points: -500, type: "redeemed" as const, date: "2026-02-03" },
    { id: "rw_4", description: "Batch shipment bonus", points: 300, type: "earned" as const, date: "2026-02-01" },
    { id: "rw_5", description: "Shipment BND-2026-00418", points: 120, type: "earned" as const, date: "2026-01-28" },
    { id: "rw_6", description: "Redeemed: Free pickup", points: -200, type: "redeemed" as const, date: "2026-01-25" },
    { id: "rw_7", description: "Referral bonus", points: 500, type: "earned" as const, date: "2026-01-20" },
  ],
  availableRewards: [
    { id: "rew_1", name: "₦500 Shipping Discount", points: 500, description: "Apply to your next shipment" },
    { id: "rew_2", name: "Free Express Upgrade", points: 800, description: "Upgrade any standard shipment to express" },
    { id: "rew_3", name: "Free Pickup", points: 200, description: "One free scheduled pickup from any location" },
    { id: "rew_4", name: "₦2,000 Shipping Credit", points: 1800, description: "Credit applied to your account balance" },
  ],
};

// ─── Analytics Data ──────────────────────────────────────────────────────────

export const analyticsData = {
  overview: {
    totalRevenue: 2450000,
    revenueChange: 12.5,
    totalShipments: 342,
    shipmentsChange: 8.3,
    avgDeliveryTime: 1.8,
    deliveryTimeChange: -5.2,
    customerSatisfaction: 4.6,
    satisfactionChange: 2.1,
  },
  revenueByPartner: [
    { partner: "GIG Logistics", revenue: 820000, shipments: 112, percentage: 33.5 },
    { partner: "DHL Express", revenue: 680000, shipments: 65, percentage: 27.8 },
    { partner: "Kwik Delivery", revenue: 380000, shipments: 78, percentage: 15.5 },
    { partner: "MAX Delivery", revenue: 290000, shipments: 52, percentage: 11.8 },
    { partner: "Kobo360", revenue: 180000, shipments: 22, percentage: 7.3 },
    { partner: "Fez Delivery", revenue: 100000, shipments: 13, percentage: 4.1 },
  ],
  revenueByRegion: [
    { region: "Lagos", revenue: 1100000, shipments: 156 },
    { region: "Abuja", revenue: 520000, shipments: 72 },
    { region: "Port Harcourt", revenue: 340000, shipments: 48 },
    { region: "Ibadan", revenue: 210000, shipments: 32 },
    { region: "Enugu", revenue: 150000, shipments: 18 },
    { region: "Kano", revenue: 130000, shipments: 16 },
  ],
  monthlyRevenue: [
    { month: "Sep", revenue: 1800000 },
    { month: "Oct", revenue: 2100000 },
    { month: "Nov", revenue: 1950000 },
    { month: "Dec", revenue: 2800000 },
    { month: "Jan", revenue: 2200000 },
    { month: "Feb", revenue: 2450000 },
  ],
  deliveryRates: {
    successful: 89.5,
    pending: 6.2,
    failed: 2.8,
    returned: 1.5,
  },
  partnerPerformance: [
    { partner: "DHL Express", onTime: 96, satisfaction: 4.7, avgDays: 1.2, cost: "High" },
    { partner: "GIG Logistics", onTime: 92, satisfaction: 4.5, avgDays: 1.8, cost: "Medium" },
    { partner: "Kwik Delivery", onTime: 90, satisfaction: 4.3, avgDays: 0.8, cost: "Medium" },
    { partner: "MAX Delivery", onTime: 88, satisfaction: 4.2, avgDays: 1.0, cost: "Low" },
    { partner: "Kobo360", onTime: 85, satisfaction: 4.4, avgDays: 2.5, cost: "Medium" },
    { partner: "Fez Delivery", onTime: 82, satisfaction: 4.1, avgDays: 1.5, cost: "Low" },
  ],
  customerMetrics: {
    totalCustomers: 1240,
    newThisMonth: 86,
    returning: 78,
    acquisitionCost: 1250,
    lifetimeValue: 42000,
    churnRate: 3.2,
  },
  costOptimization: [
    { suggestion: "Switch Port Harcourt shipments from DHL to GIG", savings: 45000, impact: "Medium volume route — 15% cost reduction" },
    { suggestion: "Use MAX for same-city Lagos deliveries under 5kg", savings: 32000, impact: "High volume — 25% cheaper than current avg" },
    { suggestion: "Batch Kano-bound shipments to weekly schedule", savings: 18000, impact: "Reduce per-unit cost by consolidating" },
  ],
};

// ─── Pricing Utility ─────────────────────────────────────────────────────────

export function calculatePrice(
  partnerId: string,
  origin: string,
  destination: string,
  weight: number,
  isExpress: boolean,
  insuranceValue: number
): { basePrice: number; expressCharge: number; insuranceCharge: number; total: number } | null {
  const partner = partners.find((p) => p.id === partnerId);
  if (!partner) return null;

  const distance = distanceMatrix[origin]?.[destination];
  if (distance === undefined) return null;

  const basePrice = partner.baseRate + weight * partner.ratePerKg + distance * partner.ratePerKm;
  const expressCharge = isExpress ? basePrice * (partner.expressMultiplier - 1) : 0;
  const insuranceCharge = insuranceValue > 0 ? Math.round(insuranceValue * 0.02) : 0;
  const total = Math.round(basePrice + expressCharge + insuranceCharge);

  return { basePrice: Math.round(basePrice), expressCharge: Math.round(expressCharge), insuranceCharge, total };
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

export function formatCurrency(amount: number): string {
  return "₦" + amount.toLocaleString("en-NG");
}

export function getStatusColor(status: ShipmentStatus | PickupStatus): string {
  const map: Record<string, string> = {
    pending: "warning",
    scheduled: "warning",
    picked_up: "info",
    rider_assigned: "info",
    en_route: "info",
    in_transit: "primary",
    out_for_delivery: "primary",
    delivered: "success",
    completed: "success",
    cancelled: "error",
    returned: "error",
  };
  return map[status] || "neutral";
}

export function getStatusLabel(status: ShipmentStatus | PickupStatus): string {
  return status
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
