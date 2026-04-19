import { useState } from "react";
import { T, CAT_META } from "../constants";
import { FaLeaf, FaCalendarAlt } from "react-icons/fa";
import StatCard from "./StatCard";

export default function MonthlyReport({ expenses }) {
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const filtered = expenses.filter(e => e.date.startsWith(month));
  const total = filtered.reduce((s, e) => s + e.amount, 0);

  const catTotals = {};
  filtered.forEach(e => { catTotals[e.category] = (catTotals[e.category] || 0) + e.amount; });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* Month picker + summary cards */}
      <div className="monthly-top" style={{
        display: "grid", gridTemplateColumns: "280px 1fr 1fr 1fr",
        gap: 14, alignItems: "stretch",
      }}>
        <div style={{
          background: T.card, borderRadius: 18, padding: "18px 20px",
          border: `1px solid ${T.border}`,
          display: "flex", flexDirection: "column", justifyContent: "center", gap: 8,
        }}>
          <label style={{
            fontSize: 11, fontWeight: 600, color: T.textMuted,
            fontFamily: "'Poppins', sans-serif",
            textTransform: "uppercase", letterSpacing: 0.5,
          }}>Select Month</label>
          <input
            type="month" value={month}
            onChange={e => setMonth(e.target.value)}
            style={{
              padding: "10px 12px", borderRadius: 11,
              border: `1.5px solid ${T.border}`, fontSize: 13,
              fontFamily: "'Poppins', sans-serif", background: T.cream,
              color: T.text, outline: "none", width: "100%", boxSizing: "border-box",
            }}
          />
        </div>
        <div style={{
          background: "linear-gradient(135deg, #2e4a18, #6a9838)",
          borderRadius: 18, padding: "18px 18px", color: "#fff",
        }}>
          <p style={{
            margin: "0 0 4px", fontSize: 10, opacity: 0.7,
            fontFamily: "'Poppins', sans-serif", textTransform: "uppercase", letterSpacing: 1,
          }}>Total Spent</p>
          <p style={{ margin: 0, fontSize: 24, fontWeight: 700, fontFamily: "'Poppins', sans-serif" }}>
            ₹{total.toFixed(2)}
          </p>
        </div>
        <StatCard label="Transactions" value={filtered.length} sub={`in ${month}`} icon={FaCalendarAlt} />
        <StatCard label="Avg per Entry" value={`₹${filtered.length ? (total / filtered.length).toFixed(0) : 0}`} sub="per transaction" icon={FaLeaf} />
      </div>

      {/* Table + category split */}
      {filtered.length > 0 ? (
        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 18 }}>
          <div style={{ background: T.card, borderRadius: 20, padding: "22px 20px", border: `1px solid ${T.border}` }}>
            <p style={{
              margin: "0 0 14px", fontWeight: 600, fontSize: 15,
              fontFamily: "'Poppins', sans-serif", color: T.text,
            }}>Expenses for {month}</p>
            <div style={{
              display: "grid", gridTemplateColumns: "2fr 1fr 1fr 80px",
              gap: 8, padding: "6px 8px 8px",
              borderBottom: `1px solid ${T.borderLight}`,
            }}>
              {["Description", "Category", "Date", "Amount"].map(h => (
                <p key={h} style={{
                  margin: 0, fontSize: 10, fontWeight: 700, color: T.textLight,
                  fontFamily: "'Poppins', sans-serif",
                  textTransform: "uppercase", letterSpacing: 0.7,
                }}>{h}</p>
              ))}
            </div>
            {[...filtered].sort((a, b) => b.date.localeCompare(a.date)).map((e, idx, arr) => {
              const m = CAT_META[e.category] || CAT_META.Other;
              const CatIcon = m.icon;
              return (
                <div key={e.id} style={{
                  display: "grid", gridTemplateColumns: "2fr 1fr 1fr 80px",
                  gap: 8, padding: "9px 8px",
                  borderBottom: idx < arr.length - 1 ? `1px solid ${T.borderLight}` : "none",
                  alignItems: "center",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <CatIcon size={14} color={m.color} />
                    <p style={{
                      margin: 0, fontSize: 12, fontWeight: 500, color: T.text,
                      fontFamily: "'Poppins', sans-serif",
                    }}>{e.description}</p>
                  </div>
                  <span style={{
                    background: m.bg, color: m.color, padding: "2px 8px",
                    borderRadius: 20, fontSize: 10, fontWeight: 600,
                    fontFamily: "'Poppins', sans-serif", width: "fit-content",
                    display: "inline-flex", alignItems: "center", gap: 4,
                  }}><CatIcon size={9} /> {e.category}</span>
                  <p style={{ margin: 0, fontSize: 11, color: T.textMuted, fontFamily: "'Poppins', sans-serif" }}>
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

          <div style={{ background: T.card, borderRadius: 20, padding: "22px 20px", border: `1px solid ${T.border}` }}>
            <p style={{
              margin: "0 0 14px", fontWeight: 600, fontSize: 15,
              fontFamily: "'Poppins', sans-serif", color: T.text,
            }}>Category Breakdown</p>
            {Object.entries(catTotals).sort((a, b) => b[1] - a[1]).map(([cat, amt]) => {
              const m = CAT_META[cat] || CAT_META.Other;
              const CatIcon = m.icon;
              const pct = total > 0 ? (amt / total) * 100 : 0;
              return (
                <div key={cat} style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      <CatIcon size={13} color={m.color} />
                      <span style={{ fontSize: 12, fontWeight: 600, color: T.text, fontFamily: "'Poppins', sans-serif" }}>{cat}</span>
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 700, color: T.matchaDark, fontFamily: "'Poppins', sans-serif" }}>
                      ₹{amt.toFixed(2)}
                    </span>
                  </div>
                  <div style={{ height: 7, background: T.softGreen, borderRadius: 999 }}>
                    <div style={{
                      height: "100%", width: `${pct}%`,
                      background: `linear-gradient(90deg, ${T.matchaDark}, ${T.matcha})`,
                      borderRadius: 999,
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div style={{
          background: T.card, borderRadius: 20, padding: "60px 20px",
          textAlign: "center", border: `1px solid ${T.border}`,
        }}>
          <FaLeaf size={48} color={T.textLight} style={{ marginBottom: 12 }} />
          <p style={{ color: T.textMuted, fontFamily: "'Poppins', sans-serif", fontSize: 14 }}>
            No expenses found for {month}
          </p>
        </div>
      )}
    </div>
  );
}
