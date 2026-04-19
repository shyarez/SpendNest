import { useState } from "react";
import { T, CAT_META } from "../constants";
import { FaTrash, FaLeaf, FaStar } from "react-icons/fa";

export default function ExpenseList({ expenses, onDelete }) {
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");

  const sorted = [...expenses]
    .filter(e => filterCat === "All" || e.category === filterCat)
    .filter(e =>
      !search ||
      e.description.toLowerCase().includes(search.toLowerCase()) ||
      e.category.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => b.date.localeCompare(a.date));

  const total = sorted.reduce((s, e) => s + e.amount, 0);

  return (
    <div style={{ background: T.card, borderRadius: 20, padding: "24px 22px", border: `1px solid ${T.border}` }}>
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        marginBottom: 18, flexWrap: "wrap", gap: 12,
      }}>
        <p style={{
          margin: 0, fontWeight: 600, fontSize: 18,
          fontFamily: "'Poppins', sans-serif", color: T.text,
          display: "flex", alignItems: "center", gap: 8,
        }}>
          <FaLeaf size={16} color={T.primary} /> All Expenses
        </p>
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          <input
            placeholder="Search..." value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              padding: "8px 14px", borderRadius: 20,
              border: `1.5px solid ${T.border}`, fontSize: 12,
              fontFamily: "'Poppins', sans-serif", background: T.cream,
              color: T.text, outline: "none", width: 180,
            }}
          />
          <select
            value={filterCat} onChange={e => setFilterCat(e.target.value)}
            style={{
              padding: "8px 12px", borderRadius: 20,
              border: `1.5px solid ${T.border}`, fontSize: 12,
              fontFamily: "'Poppins', sans-serif", background: T.cream,
              color: T.text, outline: "none", cursor: "pointer",
            }}
          >
            <option value="All">All Categories</option>
            {Object.keys(CAT_META).map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Table header */}
      <div style={{
        display: "grid", gridTemplateColumns: "40px 1.8fr 1.1fr 1fr 100px 52px",
        gap: 10, padding: "8px 12px", background: T.softGreen, borderRadius: 12, marginBottom: 8,
      }}>
        {["#", "Description", "Category", "Date", "Amount", ""].map(h => (
          <p key={h} style={{
            margin: 0, fontSize: 10, fontWeight: 700, color: T.matchaDark,
            fontFamily: "'Poppins', sans-serif", textTransform: "uppercase", letterSpacing: 0.7,
          }}>{h}</p>
        ))}
      </div>

      {sorted.length === 0 ? (
        <div style={{ textAlign: "center", padding: "30px 0" }}>
          <FaStar size={24} color={T.textLight} style={{ marginBottom: 8 }} />
          <p style={{
            color: T.textMuted, fontFamily: "'Poppins', sans-serif", fontSize: 13,
          }}>Nothing found</p>
        </div>
      ) : (
        <>
          {sorted.map((e) => {
            const m = CAT_META[e.category] || CAT_META.Other;
            const CatIcon = m.icon;
            return (
              <div
                key={e.id}
                style={{
                  display: "grid", gridTemplateColumns: "40px 1.8fr 1.1fr 1fr 100px 52px",
                  gap: 10, padding: "10px 12px", borderRadius: 12,
                  alignItems: "center", marginBottom: 4, transition: "background 0.15s",
                }}
                onMouseEnter={ev => ev.currentTarget.style.background = T.paleGreen}
                onMouseLeave={ev => ev.currentTarget.style.background = "transparent"}
              >
                <p style={{ margin: 0, fontSize: 11, color: T.textLight, fontFamily: "'Poppins', sans-serif" }}>
                  #{e.id}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                  <div style={{
                    width: 30, height: 30, borderRadius: 9, background: m.bg,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, color: m.color,
                  }}><CatIcon size={14} /></div>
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
                }}>₹{e.amount.toFixed(2)}</p>
                <button
                  onClick={() => onDelete(e.id)}
                  style={{
                    background: T.pink, border: "none", borderRadius: 9,
                    padding: "6px 10px", cursor: "pointer", color: T.pinkDeep,
                    fontSize: 13, transition: "all 0.15s", width: "100%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}
                  onMouseEnter={ev => { ev.currentTarget.style.background = T.pinkDeep; ev.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={ev => { ev.currentTarget.style.background = T.pink; ev.currentTarget.style.color = T.pinkDeep; }}
                >
                  <FaTrash size={13} />
                </button>
              </div>
            );
          })}
          <div style={{
            borderTop: `1.5px dashed ${T.border}`, marginTop: 8, paddingTop: 12,
            display: "flex", justifyContent: "space-between", padding: "12px 12px 0",
          }}>
            <p style={{ margin: 0, fontSize: 12, color: T.textMuted, fontFamily: "'Poppins', sans-serif" }}>
              {sorted.length} entries shown
            </p>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: T.matchaDark, fontFamily: "'Poppins', sans-serif" }}>
              Total: ₹{total.toFixed(2)}
            </p>
          </div>
        </>
      )}
    </div>
  );
}
