export type MenuCategory = "Kopi" | "Non-Kopi" | "Pastry" | "Bundling";

export interface PosMenuItem {
  id: string;
  name: string;
  shortLines: [string, string];
  badgeText: [string, string];
  category: MenuCategory;
  tag: string;
  price: number;
  cost: number;
  stock: number;
  visualTheme: "warm" | "cool" | "matcha" | "pastry";
  description: string;
  aiTip: string;
}

export const INITIAL_MENU_ITEMS: PosMenuItem[] = [
  {
    id: "aren-latte",
    name: "Kopi Susu Gula Aren",
    shortLines: ["Kopi Susu", "Gula Aren"],
    badgeText: ["ICED", "AREN"],
    category: "Kopi",
    tag: "Signature",
    price: 18000,
    cost: 9900,
    stock: 48,
    visualTheme: "warm",
    description:
      "Perpaduan espresso house-blend Arabika dengan susu segar dan gula aren organik.",
    aiTip: "AI predicts +25% demand surge at 19:00 tonight.",
  },
  {
    id: "cold-brew",
    name: "Cold Brew Citrus",
    shortLines: ["Cold Brew", "Citrus"],
    badgeText: ["COLD", "BREW"],
    category: "Kopi",
    tag: "Classic",
    price: 22000,
    cost: 11200,
    stock: 26,
    visualTheme: "cool",
    description:
      "18-hour slow-steeped Arabica cold brew layered with bright Valencia orange zest.",
    aiTip: "49% net margin — top afternoon upsell item.",
  },
  {
    id: "matcha-oat",
    name: "Matcha Oat Latte",
    shortLines: ["Matcha", "Oat Latte"],
    badgeText: ["UJI", "MATCHA"],
    category: "Non-Kopi",
    tag: "Best Seller",
    price: 24000,
    cost: 12800,
    stock: 19,
    visualTheme: "matcha",
    description:
      "Ceremonial Uji matcha whisked silky with creamy barista oat milk.",
    aiTip: "Stock below 20 cups — consider 1-click restock before rush hour.",
  },
  {
    id: "lychee-tea",
    name: "Lychee Jasmine Fizz",
    shortLines: ["Lychee", "Jasmine"],
    badgeText: ["ICED", "LYCHEE"],
    category: "Non-Kopi",
    tag: "Refreshing",
    price: 19000,
    cost: 8400,
    stock: 34,
    visualTheme: "cool",
    description:
      "Sparkling jasmine green tea with whole lychee fruit and mint leaves.",
    aiTip: "Highest profit margin (56%) during lunch hours 12:00–14:00.",
  },
  {
    id: "butter-croissant",
    name: "French Butter Croissant",
    shortLines: ["Butter", "Croissant"],
    badgeText: ["FRESH", "BAKED"],
    category: "Pastry",
    tag: "Baked Daily",
    price: 21000,
    cost: 10500,
    stock: 14,
    visualTheme: "pastry",
    description:
      "Flaky laminated croissant baked fresh every morning with cultured Normandy butter.",
    aiTip: "Pairs with Kopi Susu Gula Aren in 62% of morning orders.",
  },
  {
    id: "cinnamon-roll",
    name: "Brown Sugar Brioche",
    shortLines: ["Cinnamon", "Brioche"],
    badgeText: ["WARM", "ROLL"],
    category: "Pastry",
    tag: "Sweet",
    price: 23000,
    cost: 11500,
    stock: 18,
    visualTheme: "warm",
    description:
      "Soft brioche swirl glazed with Ceylon cinnamon and cream cheese icing.",
    aiTip: "Steady evening seller after 17:00.",
  },
  {
    id: "morning-bundle",
    name: "Morning Coffee + Pastry",
    shortLines: ["Morning", "Bundle"],
    badgeText: ["SAVE", "15%"],
    category: "Bundling",
    tag: "Combo Deal",
    price: 34000,
    cost: 17500,
    stock: 22,
    visualTheme: "warm",
    description:
      "1 Kopi Susu Gula Aren + 1 Butter Croissant automatically synced with ingredient stock.",
    aiTip: "Boosts average order value (AOV) by +31%.",
  },
  {
    id: "squad-pack",
    name: "4-Cup Office Box",
    shortLines: ["4-Cup", "Office Box"],
    badgeText: ["4 CUPS", "PACK"],
    category: "Bundling",
    tag: "Group",
    price: 68000,
    cost: 36000,
    stock: 12,
    visualTheme: "cool",
    description:
      "Pick any 4 signature iced coffees in a thermal carrier box.",
    aiTip: "Top Friday midday seller via QRIS payment.",
  },
];

export const AI_CHAT_PROMPTS = [
  {
    id: "weekly",
    question: "How were my sales over the last 7 days?",
    headline: "Rp 14.820.000 gross revenue (+18.4% WoW)",
    detail:
      "Net profit margin averaged 46.2% (Rp 6.846.840). Kopi Susu Gula Aren drove 38% of total cup volume with zero cashier discrepancies across 7 shifts.",
    metricLabel: "Net Margin",
    metricValue: "46.2%",
    badge: "WoW Growth +18.4%",
  },
  {
    id: "peak",
    question: "When is my busiest rush hour today?",
    headline: "Evening surge expected 18:30 – 20:15 (+25%)",
    detail:
      "Historical Friday patterns show 44 orders/hour during dinner rush, plus a secondary lunch spike at 12:00–14:00. Recommend 2 baristas on shift.",
    metricLabel: "Peak Forecast",
    metricValue: "19:00 WIB",
    badge: "Demand +25%",
  },
  {
    id: "restock",
    question: "What ingredients need restocking next?",
    headline: "2 items running low ahead of rush hour",
    detail:
      "Matcha Oat Latte (19 cups left) and Butter Croissant (14 pcs left) will likely sell out before 19:30. Restock now to protect ~Rp 680.000 in potential sales.",
    metricLabel: "At-Risk Revenue",
    metricValue: "Rp 680rb",
    badge: "Action Needed",
  },
];

export interface PricingRow {
  feature: string;
  freemium: string;
  lifetime: string;
  highlight?: boolean;
}

export const PRICING_COMPARISON: PricingRow[] = [
  {
    feature: "Price",
    freemium: "Rp 0 / Forever",
    lifetime: "One-Time Payment (Pay once, own forever)",
    highlight: true,
  },
  {
    feature: "Best For",
    freemium: "New coffee carts, pop-ups & trial runs",
    lifetime: "Established cafes & F&B owners tired of monthly fees",
  },
  {
    feature: "Web POS & QRIS Checkout",
    freemium: "Included (up to daily/monthly limit)",
    lifetime: "Unlimited transactions & menu items",
    highlight: true,
  },
  {
    feature: "Automatic Stock Deduction",
    freemium: "Basic inventory tracking",
    lifetime: "Full real-time stock & low-stock alerts",
  },
  {
    feature: "AI Smart Catalog",
    freemium: "Limited AI scans/month",
    lifetime: "Unlimited AI menu & margin generation",
  },
  {
    feature: "Kasirify Intelligence (AI Chat)",
    freemium: "Daily summary preview",
    lifetime: "Full AI Chat, demand forecasting & peak insights",
    highlight: true,
  },
  {
    feature: "Excel Report Export",
    freemium: "Basic daily summary",
    lifetime: "Full .xlsx financial, margin & tax exports",
  },
  {
    feature: "Future Core Updates",
    freemium: "Included",
    lifetime: "Lifetime core updates included",
  },
];

export const STORY_CHAPTERS = [
  {
    number: "01",
    eyebrow: "The Problem • Why Busy Outlets Still Lose Money",
    title: "High sales don't save a cafe from silent profit leaks.",
    description:
      "Traditional cash registers only record transactions—leaving owners blind to daily margins, sudden peak-hour stockouts, and endless monthly POS fees eating into thin F&B profits.",
    points: [
      {
        label: "Blind Spots in Daily Margins",
        text: "Gross sales hide rising ingredient costs and thin item margins.",
      },
      {
        label: "Silent Stock Leakage",
        text: "Manual counting causes surprise stockouts and unrecorded waste.",
      },
      {
        label: "Endless Monthly POS Fees",
        text: "Recurring software rent drains up to Rp 3.600.000 every year.",
      },
    ],
  },
  {
    number: "02",
    eyebrow: "Chapter 02 • Smart POS & Instant QRIS",
    title: "Tap, scan QRIS, and close your shift in seconds.",
    description:
      "Built for peak-hour speed on any tablet, laptop, or mobile browser. No heavy hardware lock-in—just crisp capsule menus, instant QRIS reconciliation, and clean Tutup Kasir shift summaries.",
    points: [
      {
        label: "Zero Hardware Lock-In",
        text: "Runs smoothly right in your browser on devices you already own.",
      },
      {
        label: "Instant QRIS & Cash Sync",
        text: "Automatic payment verification eliminates manual calculator checks.",
      },
      {
        label: "Clean Tutup Kasir",
        text: "Opening & closing cash reconciliation stops cashier discrepancies.",
      },
    ],
  },
  {
    number: "03",
    eyebrow: "Chapter 03 • Auto-Stock & AI Smart Catalog",
    title: "Every cup sold deducts stock and calculates net profit live.",
    description:
      "Stop counting cups at midnight. Every checkout updates active inventory automatically—and with AI Smart Catalog, just snap a menu photo to auto-generate pricing and target margins.",
    points: [
      {
        label: "Real-Time Cup Deduction",
        text: "48 Cup → 47 Cup the exact millisecond an order completes.",
      },
      {
        label: "Snap-to-Menu AI Catalog",
        text: "Recommends categories, harga modal & jual, and 45%+ margins.",
      },
      {
        label: "Rush-Hour Stock Warnings",
        text: "Alerts you before best-sellers run dry at 19:00 peak hour.",
      },
    ],
  },
  {
    number: "04",
    eyebrow: "Chapter 04 • Kasirify Intelligence & Analytics",
    title: "Ask your cafe anything. Export clean Excel reports in one click.",
    description:
      "Kasirify Intelligence turns raw sales into clear daily actions. Ask plain-language questions, spot +18.4% WoW growth trends, and hand accountant-ready .xlsx reports out in seconds.",
    points: [
      {
        label: "Conversational AI Chat",
        text: "Ask 'How were my sales this week?' and get instant charts.",
      },
      {
        label: "Hourly Peak Forecasting",
        text: "Pinpoints lunch (12:00) and evening (19:00) surges automatically.",
      },
      {
        label: "One-Click .xlsx Export",
        text: "Total Omset, Laba Bersih, and transaction logs ready for bookkeeping.",
      },
    ],
  },
];
