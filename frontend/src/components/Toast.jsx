import { useEffect } from "react";
import { T } from "../constants";
import { FaCheckCircle, FaExclamationCircle } from "react-icons/fa";

export default function Toast({ message, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3200);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div style={{
      position: "fixed", top: 20, right: 24, zIndex: 8888,
      background: type === "success" ? T.matchaDark : "#8a3030",
      color: "#fff", padding: "12px 20px", borderRadius: 16,
      fontFamily: "'Poppins', sans-serif", fontWeight: 500, fontSize: 13,
      boxShadow: "0 8px 28px rgba(48,80,20,0.25)",
      animation: "toastIn 0.35s ease",
      display: "flex", alignItems: "center", gap: 8,
    }}>
      {type === "success"
        ? <FaCheckCircle size={15} />
        : <FaExclamationCircle size={15} />
      }
      {message}
    </div>
  );
}
