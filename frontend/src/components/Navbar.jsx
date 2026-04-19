import { T, NAV_ITEMS } from "../constants";
import { FaLeaf } from "react-icons/fa";

export default function Navbar({ active, setActive, expenses }) {
  return (
    <>
      {/* ── Desktop Sidebar ── */}
      <aside className="sidebar">
        <div style={{ marginBottom: 36, paddingLeft: 4 }}>
          <p style={{
            margin: 0,
            fontFamily: "'Darumadrop One', cursive",
            fontSize: 24,
            color: T.matchaDark,
            lineHeight: 1.3,
            display: "flex", alignItems: "center", gap: 8,
          }}>
            <FaLeaf size={20} /> SpendNest
          </p>
          <p style={{
            margin: "8px 0 0",
            fontSize: 11,
            color: T.textMuted,
            fontFamily: "'Poppins', sans-serif",
            letterSpacing: "0.3px",
          }}>
            your expense buddy!
          </p>
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 10, width: "100%",
                  padding: "11px 14px", borderRadius: 14, border: "none",
                  background: active === item.id ? T.softGreen : "transparent",
                  color: active === item.id ? T.matchaDark : T.textMuted,
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: active === item.id ? 600 : 400,
                  fontSize: 13, cursor: "pointer", transition: "all 0.15s", textAlign: "left",
                }}
              >
                <Icon size={16} style={{ flexShrink: 0 }} />
                <span>{item.label}</span>
                {active === item.id && (
                  <div style={{
                    marginLeft: "auto", width: 6, height: 6,
                    borderRadius: "50%", background: T.primary, flexShrink: 0,
                  }} />
                )}
              </button>
            );
          })}
        </nav>

        <div style={{
          marginTop: "auto", padding: "14px 16px",
          background: T.softGreen, borderRadius: 16,
        }}>
          <p style={{
            margin: 0, fontSize: 10, color: T.textMuted,
            fontFamily: "'Poppins', sans-serif",
            textTransform: "uppercase", letterSpacing: 1,
          }}>Total tracked</p>
          <p style={{
            margin: "5px 0 0", fontSize: 22,
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 700, color: T.matchaDark,
          }}>
            ₹{expenses.reduce((s, e) => s + e.amount, 0).toLocaleString("en-IN")}
          </p>
          <p style={{
            margin: "2px 0 0", fontSize: 11,
            color: T.textMuted, fontFamily: "'Poppins', sans-serif",
          }}>
            {expenses.length} entries
          </p>
        </div>
      </aside>

      {/* ── Mobile Bottom Nav ── */}
      <div
        className="bottom-nav-wrap"
        style={{
          position: "fixed", bottom: 0, left: 0, right: 0,
          background: "#fff", borderTop: "1px solid #d0e8b0",
          padding: "8px 0", zIndex: 100, justifyContent: "space-around",
        }}
      >
        {NAV_ITEMS.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              style={{
                display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
                background: active === item.id ? T.softGreen : "none",
                border: "none", cursor: "pointer",
                color: active === item.id ? T.matchaDark : T.textMuted,
                padding: "6px 10px", borderRadius: 10,
                fontFamily: "'Poppins', sans-serif",
                fontSize: 9, fontWeight: active === item.id ? 600 : 400,
              }}
            >
              <Icon size={18} />
              {item.label.split(" ")[0]}
            </button>
          );
        })}
      </div>
    </>
  );
}
