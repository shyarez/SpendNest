import {
  FaHome, FaPlus, FaListUl, FaChartPie, FaCalendarAlt,
  FaUtensils, FaCar, FaBook, FaFilm, FaShoppingCart, FaHeartbeat, FaStar,
  FaLeaf,
} from "react-icons/fa";

// ─── Theme Tokens ───
export const T = {
  bg: "#eef6e0",
  sidebar: "#f8fdf2",
  card: "#ffffff",
  primary: "#4a6a28",
  primaryLight: "#7aa050",
  matcha: "#8fad6a",
  matchaDark: "#3a5a20",
  cream: "#faf8f2",
  softGreen: "#ddeec8",
  paleGreen: "#eef8de",
  pink: "#f0dce6",
  pinkDeep: "#b87090",
  accentPink: "#e8c8d8",
  text: "#2e3d1e",
  textMuted: "#7a8a6a",
  textLight: "#a0b088",
  border: "#d0e8b0",
  borderLight: "#e4f0cc",
};

// ─── Category Metadata ───
export const CAT_META = {
  Food:          { icon: FaUtensils,     bg: "#ddeec8", color: "#3a5a20" },
  Transport:     { icon: FaCar,          bg: "#d4eee0", color: "#2a5a3a" },
  Study:         { icon: FaBook,         bg: "#e0ecd4", color: "#3a5a28" },
  Entertainment: { icon: FaFilm,         bg: "#f0dce8", color: "#8a4a6a" },
  Shopping:      { icon: FaShoppingCart,  bg: "#e8daf0", color: "#5a4a7a" },
  Health:        { icon: FaHeartbeat,     bg: "#d4ece4", color: "#2a5a4a" },
  Other:         { icon: FaStar,         bg: "#e8ecd8", color: "#5a6a4a" },
};

// ─── Mock Data ───
export const MOCK_EXPENSES = [
  { id: 1, date: "2025-04-18", category: "Food", description: "Zomato order", amount: 340 },
  { id: 2, date: "2025-04-17", category: "Transport", description: "Auto rickshaw", amount: 60 },
  { id: 3, date: "2025-04-16", category: "Study", description: "Printouts", amount: 120 },
  { id: 4, date: "2025-04-15", category: "Food", description: "College canteen", amount: 85 },
  { id: 5, date: "2025-04-14", category: "Entertainment", description: "Netflix split", amount: 200 },
  { id: 6, date: "2025-04-13", category: "Transport", description: "Bus pass", amount: 150 },
  { id: 7, date: "2025-04-12", category: "Shopping", description: "Stationery", amount: 95 },
  { id: 8, date: "2025-04-11", category: "Health", description: "Pharmacy", amount: 180 },
];

// ─── API Helpers ───
const BASE = "https://spendnest.onrender.com/";

export const api = {
  getExpenses: async () => {
    const res = await fetch(`${BASE}/expenses`);
    return res.json();
  },

  addExpense: async (data) => {
    const res = await fetch(`${BASE}/expenses`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  deleteExpense: async (id) => {
    await fetch(`${BASE}/expenses/${id}`, {
      method: "DELETE"
    });
  },
};

// ─── Navigation Items ───
export const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard",       icon: FaHome },
  { id: "add",       label: "Add Expense",      icon: FaPlus },
  { id: "list",      label: "All Expenses",     icon: FaListUl },
  { id: "summary",   label: "Category Summary", icon: FaChartPie },
  { id: "monthly",   label: "Monthly Report",   icon: FaCalendarAlt },
];
