import { useState, useEffect } from "react";
import { FaLeaf } from "react-icons/fa";

export default function WelcomeScreen({ onDone }) {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFade(true), 2600);
    const t2 = setTimeout(onDone, 3100);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  const floaties = [
    { e: "💴", x: 6,  y: 8,  s: 32, d: 0    },
    { e: "🍵", x: 80, y: 6,  s: 36, d: 0.3  },
    { e: "💰", x: 13, y: 70, s: 26, d: 0.6  },
    { e: "🪙", x: 75, y: 65, s: 30, d: 0.2  },
    { e: "💸", x: 46, y: 4,  s: 28, d: 0.5  },
    { e: "🌿", x: 88, y: 36, s: 24, d: 0.4  },
    { e: "💴", x: 2,  y: 42, s: 20, d: 0.7  },
    { e: "🍃", x: 56, y: 80, s: 28, d: 0.1  },
    { e: "🪙", x: 32, y: 78, s: 22, d: 0.8  },
    { e: "💰", x: 66, y: 16, s: 20, d: 0.35 },
    { e: "🌸", x: 22, y: 26, s: 22, d: 0.55 },
    { e: "💸", x: 84, y: 52, s: 24, d: 0.25 },
    { e: "🍵", x: 42, y: 58, s: 18, d: 0.9  },
    { e: "🌿", x: 4,  y: 56, s: 20, d: 0.45 },
    { e: "🪙", x: 60, y: 40, s: 16, d: 0.65 },
    { e: "💴", x: 90, y: 78, s: 22, d: 0.15 },
  ];

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "linear-gradient(150deg, #c4dc98 0%, #d8f0b0 45%, #b0cc80 100%)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      opacity: fade ? 0 : 1, transition: "opacity 0.5s ease", overflow: "hidden",
    }}>
      {floaties.map((f, i) => (
        <div key={i} style={{
          position: "absolute", left: `${f.x}%`, top: `${f.y}%`,
          fontSize: f.s, opacity: 0, userSelect: "none",
          animation: `floatBob 3s ease-in-out ${f.d}s infinite`,
          filter: "drop-shadow(0 2px 8px rgba(48,80,20,0.15))",
        }}>{f.e}</div>
      ))}

      <div style={{
        animation: "popIn 0.85s cubic-bezier(.34,1.56,.64,1) 0.15s both",
        textAlign: "center", zIndex: 2, padding: "0 24px",
      }}>
        <div style={{
          animation: "pulse 2.4s ease infinite",
          display: "inline-block", marginBottom: 16,
          filter: "drop-shadow(0 4px 12px rgba(48,80,20,0.2))",
          color: "#3a5a20",
        }}><FaLeaf size={72} /></div>

        <h1 style={{
          fontFamily: "'Darumadrop One', cursive",
          fontSize: "clamp(52px, 12vw, 88px)",
          color: "#284018", margin: "0 0 0", letterSpacing: "2px",
          textShadow: "0 3px 0 rgba(255,255,255,0.5), 0 6px 20px rgba(48,80,20,0.18)",
          lineHeight: 1.1,
        }}>SpendNest</h1>

        <p style={{
          fontFamily: "'Poppins', sans-serif", fontWeight: 500,
          fontSize: "clamp(14px, 3vw, 20px)", color: "#3a5a20",
          margin: "16px 0 32px", letterSpacing: "0.3px",
          lineHeight: 1.4,
        }}>your expense buddy!</p>

        <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
          {[0, 0.2, 0.4].map((d, i) => (
            <div key={i} style={{
              width: 10, height: 10, borderRadius: "50%",
              background: "#3a5a20",
              animation: `dotBounce 1.2s ease ${d}s infinite`,
            }} />
          ))}
        </div>
      </div>

      <p style={{
        position: "absolute", bottom: 32,
        fontFamily: "'Poppins', sans-serif",
        fontSize: 13, color: "#3a5a20", opacity: 0.6, fontWeight: 400,
      }}>
        brewing your dashboard... 🍵
      </p>
    </div>
  );
}
