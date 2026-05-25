import { useNavigate } from "react-router-dom";

export default function Quizzer() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "4px 20px 12px" }}>
      <h2 style={{ fontSize: "16px", fontWeight: "700", color: "#323232", marginBottom: "12px" }}>Populære quizzer - Filosofi</h2>
      <div style={{ display: "flex", gap: "10px" }}>

        {/* Idéernes verden - ulåst */}
        <div
          onClick={() => navigate("/splash-loading")}
          style={{ flex: 1, backgroundColor: "#ADD8F7", borderRadius: "16px", padding: "20px 16px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", minHeight: "100px" }}
        >
          <span style={{ fontSize: "16px", fontWeight: "700", color: "#323232", textAlign: "center" }}>Idéernes verden</span>
        </div>

        {/* Låst quiz */}
        <div style={{ flex: 1, backgroundColor: "#E8E0D8", borderRadius: "16px", padding: "20px 16px", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100px" }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="11" width="18" height="11" rx="2" fill="#323232"/>
            <path d="M7 11V7C7 4.23858 9.23858 2 12 2C14.7614 2 17 4.23858 17 7V11" stroke="#323232" strokeWidth="2"/>
          </svg>
        </div>

      </div>
    </div>
  );
}