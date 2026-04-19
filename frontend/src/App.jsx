import { useState, useEffect, useCallback } from "react";
import { T, NAV_ITEMS, api } from "./constants";
import { FaSpinner } from "react-icons/fa";
import "./styles/App.css";

import WelcomeScreen from "./components/WelcomeScreen";
import Toast from "./components/Toast";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import AddExpense from "./components/AddExpense";
import ExpenseList from "./components/ExpenseList";
import CategorySummary from "./components/CategorySummary";
import MonthlyReport from "./components/MonthlyReport";

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [expenses, setExpenses] = useState([]);
  const [active, setActive] = useState("dashboard");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = "success") => setToast({ message: msg, type });

  useEffect(() => {
    api.getExpenses().then(d => { setExpenses(d); setLoading(false); });
  }, []);

  const handleAdd = useCallback((exp) => {
    setExpenses(p => [...p, exp]);
    showToast("Expense added!");
    setActive("dashboard");
  }, []);

  const handleDelete = useCallback(async (id) => {
    await api.deleteExpense(id);
    setExpenses(p => p.filter(e => e.id !== id));
    showToast("Removed");
  }, []);

  const renderPage = () => {
    if (loading) return (
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        height: "60vh", gap: 16, flexDirection: "column",
      }}>
        <FaSpinner size={40} color={T.matcha} style={{ animation: "spin 2s linear infinite" }} />
        <p style={{ color: T.textMuted, fontFamily: "'Poppins', sans-serif", fontSize: 13 }}>
          Brewing your data...
        </p>
      </div>
    );

    switch (active) {
      case "dashboard": return <Dashboard expenses={expenses} onNavigate={setActive} />;
      case "add":       return <AddExpense onAdd={handleAdd} />;
      case "list":      return <ExpenseList expenses={expenses} onDelete={handleDelete} />;
      case "summary":   return <CategorySummary expenses={expenses} />;
      case "monthly":   return <MonthlyReport expenses={expenses} />;
      default:          return null;
    }
  };

  const currentNav = NAV_ITEMS.find(n => n.id === active);
  const NavIcon = currentNav?.icon;

  return (
    <>
      {showWelcome && <WelcomeScreen onDone={() => setShowWelcome(false)} />}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="app-shell">
        <Navbar active={active} setActive={setActive} expenses={expenses} />

        <main className="main-wrap">
          <div className="page-header">
            <h1 className="section-heading" style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {NavIcon && <NavIcon size={24} />} {currentNav?.label}
            </h1>
            <p style={{
              color: T.textMuted, fontSize: 12, margin: "6px 0 0",
              fontFamily: "'Poppins', sans-serif",
            }}>
              {new Date().toLocaleDateString("en-IN", {
                weekday: "long", year: "numeric", month: "long", day: "numeric",
              })}
            </p>
          </div>

          <div className={
            active === "dashboard" ? "dashboard-wrap" :
            active === "add" ? "add-grid" :
            active === "summary" ? "summary-wrap" :
            active === "monthly" ? "monthly-wrap" : ""
          }>
            {renderPage()}
          </div>
        </main>
      </div>
    </>
  );
}
