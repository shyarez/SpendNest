import { T, CAT_META } from "../constants";
import { FaLeaf, FaPlus, FaChartBar, FaCalendarAlt } from "react-icons/fa";
import StatCard from "./StatCard";

export default function Dashboard({ expenses, onNavigate }) {
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const thisMonth = new Date().toISOString().slice(0, 7);
  const monthExpenses = expenses.filter(e => e.date.startsWith(thisMonth));
  const monthlyTotal = monthExpenses.reduce((s, e) => s + e.amount, 0);

  const cats = {};
  expenses.forEach(e => { cats[e.category] = (cats[e.category] || 0) + 1; });
  const topCat = Object.entries(cats).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";

  const recent = [...expenses].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);

  const catTotals = {};
  expenses.forEach(e => { catTotals[e.category] = (catTotals[e.category] || 0) + e.amount; });
  const topCats = Object.entries(catTotals).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const grand = Object.values(catTotals).reduce((s, v) => s + v, 0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      {/* Hero + Stats row */}
      <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 14 }}>
        <div style={{
          gridColumn: "span 1",
          background: "linear-gradient(140deg, #2e4a18 0%, #4e7228 60%, #78a048 100%)",
          borderRadius: 22, padding: "22px 20px", color: "#fff",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", bottom: -8, right: -6, opacity: 0.08 }}>
            <FaLeaf size={60} />
          </div>
          <p style={{
            margin: "0 0 4px", fontSize: 10, opacity: 0.7,
            fontFamily: "'Poppins', sans-serif", textTransform: "uppercase", letterSpacing: 1.5,
          }}>Grand Total</p>
          <p style={{ margin: 0, fontSize: 28, fontWeight: 700, fontFamily: "'Poppins', sans-serif" }}>
            ₹{total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </p>
          <p style={{ margin: "8px 0 0", fontSize: 11, opacity: 0.65, fontFamily: "'Poppins', sans-serif" }}>
            {expenses.length} transactions
          </p>
        </div>
        <StatCard label="This Month" value={`₹${monthlyTotal.toLocaleString("en-IN")}`} sub={`${monthExpenses.length} entries`} icon={FaCalendarAlt} />
        <StatCard label="Top Category" value={topCat} sub={`₹${(catTotals[topCat] || 0).toFixed(2)} spent`} icon={FaChartBar} accent={T.primary} />
        <StatCard label="Avg per Entry" value={`₹${expenses.length ? (total / expenses.length).toFixed(0) : 0}`} sub="per transaction" icon={FaLeaf} />
      </div>

      {/* Main content: recent + category split */}
      <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 18 }}>
        {/* Recent transactions */}
        <div style={{ background: T.card, borderRadius: 20, padding: "22px 20px", border: `1px solid ${T.border}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <p style={{
              margin: 0, fontWeight: 600, fontSize: 15,
              fontFamily: "'Poppins', sans-serif", color: T.text,
              display: "flex", alignItems: "center", gap: 8,
            }}>
              Recent Transactions
            </p>
            <button
              onClick={() => onNavigate("list")}
              style={{
                background: T.softGreen, border: "none", color: T.matchaDark,
                cursor: "pointer", fontSize: 12, fontWeight: 600,
                fontFamily: "'Poppins', sans-serif", padding: "5px 14px", borderRadius: 20,
              }}
            >
              View all →
            </button>
          </div>

          {recent.length === 0 ? (
            <div style={{ textAlign: "center", padding: "24px 0" }}>
              <FaLeaf size={24} color={T.textLight} style={{ marginBottom: 8 }} />
              <p style={{ color: T.textMuted, fontFamily: "'Poppins', sans-serif", fontSize: 13 }}>
                No expenses yet
              </p>
            </div>
          ) : (
            <div>
              {/* Table header */}
              <div style={{
                display: "grid", gridTemplateColumns: "2fr 1.2fr 1fr 80px",
                gap: 8, padding: "0 8px 8px", borderBottom: `1px solid ${T.borderLight}`,
              }}>
                {["Description", "Category", "Date", "Amount"].map(h => (
                  <p key={h} style={{
                    margin: 0, fontSize: 10, fontWeight: 600, color: T.textLight,
                    fontFamily: "'Poppins', sans-serif", textTransform: "uppercase", letterSpacing: 0.8,
                  }}>{h}</p>
                ))}
              </div>
              {recent.map((e, idx) => {
                const m = CAT_META[e.category] || CAT_META.Other;
                const CatIcon = m.icon;
                return (
                  <div
                    key={e.id}
                    style={{
                      display: "grid", gridTemplateColumns: "2fr 1.2fr 1fr 80px",
                      gap: 8, padding: "10px 8px",
                      borderBottom: idx < recent.length - 1 ? `1px solid ${T.borderLight}` : "none",
                      alignItems: "center", transition: "background 0.15s", borderRadius: 10,
                    }}
                    onMouseEnter={ev => ev.currentTarget.style.background = T.paleGreen}
                    onMouseLeave={ev => ev.currentTarget.style.background = "transparent"}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: 10, background: m.bg,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        flexShrink: 0, color: m.color,
                      }}><CatIcon size={15} /></div>
                      <p style={{
                        margin: 0, fontSize: 13, fontWeight: 500, color: T.text,
                        fontFamily: "'Poppins', sans-serif",
                        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                      }}>{e.description}</p>
                    </div>
                    <span style={{
                      background: m.bg, color: m.color, padding: "3px 10px",
                      borderRadius: 20, fontSize: 11, fontWeight: 600,
                      fontFamily: "'Poppins', sans-serif", width: "fit-content",
                      display: "inline-flex", alignItems: "center", gap: 4,
                    }}><CatIcon size={10} /> {e.category}</span>
                    <p style={{ margin: 0, fontSize: 12, color: T.textMuted, fontFamily: "'Poppins', sans-serif" }}>
                      {e.date}
                    </p>
                    <p style={{
                      margin: 0, fontSize: 13, fontWeight: 700, color: T.matchaDark,
                      fontFamily: "'Poppins', sans-serif", textAlign: "right",
                    }}>₹{e.amount}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Category breakdown + quick add */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <button
            onClick={() => onNavigate("add")}
            style={{
              background: T.pink, color: T.pinkDeep,
              border: `1.5px solid ${T.accentPink}`,
              borderRadius: 16, padding: "13px 20px",
              display: "flex", alignItems: "center", justifyContent: "center",
              gap: 8, fontSize: 14, fontWeight: 600,
              fontFamily: "'Poppins', sans-serif", cursor: "pointer",
              transition: "all 0.2s", width: "100%",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = T.pinkDeep;
              e.currentTarget.style.color = "#fff";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = T.pink;
              e.currentTarget.style.color = T.pinkDeep;
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <FaPlus size={13} /> Add New Expense
          </button>

          <div style={{
            background: T.card, borderRadius: 20, padding: "18px 18px",
            border: `1px solid ${T.border}`, flex: 1,
          }}>
            <p style={{
              margin: "0 0 14px", fontWeight: 600, fontSize: 14,
              fontFamily: "'Poppins', sans-serif", color: T.text,
              display: "flex", alignItems: "center", gap: 8,
            }}>
              <FaChartBar size={14} color={T.primary} /> Top Categories
            </p>
            {topCats.length === 0 ? (
              <p style={{ color: T.textMuted, fontSize: 13, fontFamily: "'Poppins', sans-serif" }}>
                No data yet
              </p>
            ) : topCats.map(([cat, amt]) => {
              const m = CAT_META[cat] || CAT_META.Other;
              const CatIcon = m.icon;
              const pct = grand > 0 ? (amt / grand) * 100 : 0;
              return (
                <div key={cat} style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <CatIcon size={13} color={m.color} />
                      <span style={{ fontSize: 12, fontWeight: 600, color: T.text, fontFamily: "'Poppins', sans-serif" }}>{cat}</span>
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 700, color: T.matchaDark, fontFamily: "'Poppins', sans-serif" }}>
                      ₹{amt.toFixed(0)}
                    </span>
                  </div>
                  <div style={{ height: 8, background: T.softGreen, borderRadius: 999 }}>
                    <div style={{
                      height: "100%", width: `${pct}%`,
                      background: `linear-gradient(90deg, ${T.matchaDark}, ${T.matcha})`,
                      borderRadius: 999, transition: "width 0.6s ease",
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
