import { useNavigate } from "react-router-dom";

export default function Fortaellinger() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "4px 20px 12px" }}>
      <h2 style={{ fontSize: "16px", fontWeight: "700", color: "#323232", marginBottom: "12px" }}>Nye fortællinger - Filosofi</h2>
      <div style={{ display: "flex", gap: "10px" }}>
        {/* Sofies verden - ulåst */}
        <div
          onClick={() => navigate("/sofies-verden")}
          style={{ flex: 1, backgroundColor: "#ADD8F7", borderRadius: "16px", padding: "20px 16px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px", minHeight: "100px", cursor: "pointer" }}>
          <span style={{ fontSize: "18px", fontWeight: "700", color: "#323232", textAlign: "center" }}>Sofies verden</span>
          <span style={{ fontSize: "13px", color: "#323232" }}>Læs bogen</span>
        </div>
        {/* Tænk selv - låst */}
        <div style={{ flex: 1, backgroundColor: "#E8E0D8", borderRadius: "16px", padding: "20px 16px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px", minHeight: "100px" }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="11" width="18" height="11" rx="2" fill="#323232"/>
            <path d="M7 11V7C7 4.23858 9.23858 2 12 2C14.7614 2 17 4.23858 17 7V11" stroke="#323232" strokeWidth="2"/>
          </svg>
          <span style={{ fontSize: "18px", fontWeight: "700", color: "#323232", textAlign: "center" }}>Tænk selv!</span>
          <span style={{ fontSize: "13px", color: "#323232" }}>Læs bogen</span>
        </div>
      </div>
    </div>
  );
}