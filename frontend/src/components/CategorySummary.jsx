import { T, CAT_META } from "../constants";
import { FaChartBar } from "react-icons/fa";

export default function CategorySummary({ expenses }) {
  const totals = {};
  expenses.forEach(e => { totals[e.category] = (totals[e.category] || 0) + e.amount; });
  const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  const grand = sorted.reduce((s, [, v]) => s + v, 0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* Stat cards row */}
      <div className="cat-cards" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {sorted.slice(0, 4).map(([cat, amt]) => {
          const m = CAT_META[cat] || CAT_META.Other;
          const CatIcon = m.icon;
          return (
            <div key={cat} style={{
              background: T.card, borderRadius: 18, padding: "18px 16px",
              border: `1px solid ${T.border}`, display: "flex", flexDirection: "column", gap: 10,
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12, background: m.bg,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: m.color,
              }}><CatIcon size={20} /></div>
              <div>
                <p style={{
                  margin: 0, fontSize: 11, color: T.textMuted,
                  fontFamily: "'Poppins', sans-serif", fontWeight: 600,
                  textTransform: "uppercase", letterSpacing: 0.5,
                }}>{cat}</p>
                <p style={{
                  margin: "3px 0 0", fontSize: 22, fontWeight: 700,
                  color: m.color, fontFamily: "'Poppins', sans-serif",
                }}>₹{amt.toFixed(0)}</p>
                <p style={{
                  margin: "2px 0 0", fontSize: 10,
                  color: T.textLight, fontFamily: "'Poppins', sans-serif",
                }}>{grand > 0 ? ((amt / grand) * 100).toFixed(1) : 0}% of total</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bar chart style breakdown */}
      <div style={{ background: T.card, borderRadius: 20, padding: "24px 22px", border: `1px solid ${T.border}` }}>
        <p style={{
          margin: "0 0 20px", fontWeight: 600, fontSize: 18,
          fontFamily: "'Poppins', sans-serif", color: T.text,
          display: "flex", alignItems: "center", gap: 8,
        }}>
          <FaChartBar size={16} color={T.primary} /> Spending Breakdown
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 32px" }}>
          {sorted.map(([cat, amt]) => {
            const pct = grand > 0 ? (amt / grand) * 100 : 0;
            const m = CAT_META[cat] || CAT_META.Other;
            const CatIcon = m.icon;
            return (
              <div key={cat} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <CatIcon size={14} color={m.color} />
                    <span style={{ fontSize: 12, fontWeight: 600, color: T.text, fontFamily: "'Poppins', sans-serif" }}>{cat}</span>
                  </div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ fontSize: 11, color: T.textMuted, fontFamily: "'Poppins', sans-serif" }}>{pct.toFixed(1)}%</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: T.matchaDark, fontFamily: "'Poppins', sans-serif" }}>₹{amt.toFixed(2)}</span>
                  </div>
                </div>
                <div style={{ height: 8, background: T.softGreen, borderRadius: 999 }}>
                  <div style={{
                    height: "100%", width: `${pct}%`,
                    background: `linear-gradient(90deg, ${T.matchaDark}, ${T.matcha})`,
                    borderRadius: 999, transition: "width 0.7s ease",
                  }} />
                </div>
              </div>
            );
          })}
        </div>
        <div style={{
          borderTop: `2px dashed ${T.border}`, paddingTop: 14, marginTop: 10,
          display: "flex", justifyContent: "flex-end",
        }}>
          <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: T.primary, fontFamily: "'Poppins', sans-serif" }}>
            Grand Total: ₹{grand.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}
