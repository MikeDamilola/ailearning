export type Trend = "up" | "down";

export interface StatItem {
  title: string;
  value: string;
  change: string;
  trend: Trend;
  subtitle: string;
}

export interface ProfitPoint {
  date: string;
  thisMonth: number;
  lastMonth: number;
}

export const navItems = [
  { label: "Dashboard", active: true },
  { label: "Orders", badge: "46" },
  { label: "Products" },
  { label: "Customers" },
  { label: "Content" },
  { label: "Online Store" },
  { label: "Finances", expandable: true },
  { label: "Analytics" },
  { label: "Discounts" },
];

export const financeSubItems = ["Invoices", "Transactions", "Reports"];

export const stats: StatItem[] = [
  {
    title: "Page Views",
    value: "16,431",
    change: "15.5%",
    trend: "up",
    subtitle: "vs. 14,653 last period",
  },
  {
    title: "Visitors",
    value: "6,225",
    change: "8.4%",
    trend: "up",
    subtitle: "vs. 5,732 last period",
  },
  {
    title: "Click",
    value: "2,832",
    change: "10.5%",
    trend: "down",
    subtitle: "vs. 3,294 last period",
  },
  {
    title: "Orders",
    value: "1,224",
    change: "4.4%",
    trend: "up",
    subtitle: "vs. 1,186 last period",
  },
];

export const profitData: ProfitPoint[] = [
  { date: "Jan 1", thisMonth: 8200, lastMonth: 5400 },
  { date: "Jan 5", thisMonth: 9500, lastMonth: 6200 },
  { date: "Jan 9", thisMonth: 12324, lastMonth: 5563 },
  { date: "Jan 13", thisMonth: 11800, lastMonth: 6300 },
  { date: "Jan 17", thisMonth: 13200, lastMonth: 7000 },
  { date: "Jan 21", thisMonth: 14600, lastMonth: 7600 },
  { date: "Jan 25", thisMonth: 13900, lastMonth: 7200 },
  { date: "Jan 29", thisMonth: 15200, lastMonth: 7800 },
];

export const customerSegments = [
  { label: "Retailers", count: 2884, color: "bg-blue-500" },
  { label: "Distributors", count: 1432, color: "bg-emerald-500" },
  { label: "Wholesalers", count: 562, color: "bg-orange-500" },
];

export const bestSellingProducts = [
  { name: "Aurora Hoodie", category: "Apparel", sold: 324, revenue: "$12,440", status: "Hot" },
  { name: "Pulse Sneakers", category: "Footwear", sold: 248, revenue: "$10,920", status: "Rising" },
  { name: "Nimbus Backpack", category: "Accessories", sold: 194, revenue: "$8,510", status: "Stable" },
  { name: "Core Joggers", category: "Apparel", sold: 171, revenue: "$6,940", status: "Stable" },
];

export const trafficChannels = [
  { name: "Organic Search", value: 42 },
  { name: "Social", value: 24 },
  { name: "Email", value: 18 },
  { name: "Referral", value: 16 },
];
