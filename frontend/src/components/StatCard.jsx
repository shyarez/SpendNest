import { T } from "../constants";

export default function StatCard({ label, value, sub, icon: Icon, accent }) {
  return (
    <div style={{
      background: T.card, border: `1px solid ${T.border}`,
      borderRadius: 20, padding: "20px 22px",
      display: "flex", flexDirection: "column", gap: 8,
      position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", top: -6, right: -6,
        opacity: 0.07, userSelect: "none", color: T.matchaDark,
      }}>
        {Icon && <Icon size={52} />}
      </div>
      <p style={{
        margin: 0, fontSize: 11, fontWeight: 600,
        color: T.textMuted, fontFamily: "'Poppins', sans-serif",
        textTransform: "uppercase", letterSpacing: 1,
      }}>{label}</p>
      <p style={{
        margin: 0, fontSize: 26, fontWeight: 700,
        fontFamily: "'Poppins', sans-serif",
        color: accent || T.matchaDark,
      }}>{value}</p>
      {sub && (
        <p style={{
          margin: 0, fontSize: 11,
          color: T.textMuted, fontFamily: "'Poppins', sans-serif",
        }}>{sub}</p>
      )}
    </div>
  );
}
