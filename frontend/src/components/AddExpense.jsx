import { useState } from "react";
import { T, CAT_META, api } from "../constants";
import { FaCheck, FaLeaf, FaPlus } from "react-icons/fa";

export default function AddExpense({ onAdd }) {
  const [form, setForm] = useState({ date: "", category: "", description: "", amount: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.date) e.date = "Date required";
    else if (!/^\d{4}-\d{2}-\d{2}$/.test(form.date)) e.date = "Use YYYY-MM-DD format";
    if (!form.category) e.category = "Pick a category";
    if (!form.description.trim()) e.description = "Description required";
    if (!form.amount) e.amount = "Amount required";
    else if (isNaN(form.amount) || Number(form.amount) <= 0) e.amount = "Enter a positive number";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    const result = await api.addExpense({ ...form, amount: parseFloat(form.amount) });
    onAdd(result);
    setForm({ date: "", category: "", description: "", amount: "" });
    setErrors({});
    setLoading(false);
  };

  const inp = (key) => ({
    width: "100%", padding: "11px 14px", borderRadius: 12,
    border: `1.5px solid ${errors[key] ? "#b04040" : T.border}`,
    fontSize: 13, fontFamily: "'Poppins', sans-serif", outline: "none",
    boxSizing: "border-box", background: T.cream, color: T.text,
    transition: "border 0.2s",
  });

  return (
    <div className="add-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, alignItems: "start" }}>
      {/* Left: form fields */}
      <div style={{ background: T.card, borderRadius: 20, padding: "26px 24px", border: `1px solid ${T.border}` }}>
        <p style={{
          margin: "0 0 20px", fontWeight: 600, fontSize: 18,
          fontFamily: "'Poppins', sans-serif", color: T.text,
          display: "flex", alignItems: "center", gap: 8,
        }}>
          <FaPlus size={16} color={T.primary} /> New Expense
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
          {[
            { label: "Date", key: "date", type: "date" },
            { label: "Amount (₹)", key: "amount", type: "number", placeholder: "0.00" },
          ].map(({ label, key, type, placeholder }) => (
            <div key={key}>
              <label style={{
                display: "block", fontSize: 11, fontWeight: 600, color: T.textMuted,
                marginBottom: 5, fontFamily: "'Poppins', sans-serif",
                textTransform: "uppercase", letterSpacing: 0.5,
              }}>{label}</label>
              <input
                type={type} value={form[key]} placeholder={placeholder}
                onChange={e => { setForm(f => ({ ...f, [key]: e.target.value })); setErrors(er => ({ ...er, [key]: "" })); }}
                style={inp(key)}
                onFocus={e => e.target.style.borderColor = T.primary}
                onBlur={e => e.target.style.borderColor = errors[key] ? "#b04040" : T.border}
              />
              {errors[key] && <p style={{ margin: "4px 0 0", fontSize: 11, color: "#b04040", fontFamily: "'Poppins', sans-serif" }}>{errors[key]}</p>}
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={{
            display: "block", fontSize: 11, fontWeight: 600, color: T.textMuted,
            marginBottom: 5, fontFamily: "'Poppins', sans-serif",
            textTransform: "uppercase", letterSpacing: 0.5,
          }}>Description</label>
          <input
            type="text" value={form.description} placeholder="What did you spend on?"
            onChange={e => { setForm(f => ({ ...f, description: e.target.value })); setErrors(er => ({ ...er, description: "" })); }}
            style={inp("description")}
            onFocus={e => e.target.style.borderColor = T.primary}
            onBlur={e => e.target.style.borderColor = errors.description ? "#b04040" : T.border}
          />
          {errors.description && <p style={{ margin: "4px 0 0", fontSize: 11, color: "#b04040", fontFamily: "'Poppins', sans-serif" }}>{errors.description}</p>}
        </div>

        <button onClick={handleSubmit} disabled={loading} style={{
          width: "100%", padding: "13px",
          background: loading ? T.matcha : T.matchaDark,
          color: "#fff", border: "none", borderRadius: 14,
          fontSize: 14, fontWeight: 600, fontFamily: "'Poppins', sans-serif",
          cursor: loading ? "not-allowed" : "pointer",
          transition: "all 0.2s", marginTop: 4,
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        }}>
          {loading
            ? <><FaLeaf size={14} style={{ animation: "spin 2s linear infinite" }} /> Adding...</>
            : <><FaPlus size={14} /> Add Expense</>
          }
        </button>
      </div>

      {/* Right: category picker */}
      <div style={{ background: T.card, borderRadius: 20, padding: "26px 24px", border: `1px solid ${T.border}` }}>
        <p style={{
          margin: "0 0 16px", fontWeight: 600, fontSize: 18,
          fontFamily: "'Poppins', sans-serif", color: T.text,
          display: "flex", alignItems: "center", gap: 8,
        }}>
          <FaLeaf size={16} color={T.primary} /> Pick Category
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {Object.entries(CAT_META).map(([cat, m]) => {
            const sel = form.category === cat;
            const CatIcon = m.icon;
            return (
              <button
                key={cat}
                onClick={() => { setForm(f => ({ ...f, category: cat })); setErrors(er => ({ ...er, category: "" })); }}
                style={{
                  padding: "14px 12px", borderRadius: 14,
                  border: `2px solid ${sel ? T.primary : T.border}`,
                  background: sel ? T.softGreen : T.cream,
                  cursor: "pointer", fontFamily: "'Poppins', sans-serif",
                  fontSize: 12, fontWeight: 600,
                  color: sel ? T.matchaDark : T.textMuted,
                  transition: "all 0.15s",
                  display: "flex", alignItems: "center", gap: 10, textAlign: "left",
                }}
              >
                <CatIcon size={20} color={sel ? m.color : T.textMuted} />
                <span>{cat}</span>
                {sel && <FaCheck size={12} style={{ marginLeft: "auto" }} />}
              </button>
            );
          })}
        </div>
        {errors.category && (
          <p style={{ margin: "10px 0 0", fontSize: 11, color: "#b04040", fontFamily: "'Poppins', sans-serif" }}>
            {errors.category}
          </p>
        )}
      </div>
    </div>
  );
}
