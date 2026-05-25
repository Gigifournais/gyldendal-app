import { useNavigate } from "react-router-dom";

export default function TopBar() {
  const navigate = useNavigate();
  return (
    <div style={{ backgroundColor: "#EDE2D7", padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ height: "40px", width: "160px", overflow: "hidden" }}>
        <img 
          src="/images/gyldendal-logo.svg" 
          alt="Gyldendal" 
          onClick={() => navigate("/")}
          style={{ height: "100%", width: "100%", objectFit: "contain", cursor: "pointer" }} 
        />
      </div>
      <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
        <button style={{ background: "none", border: "none", cursor: "pointer" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C10.3431 2 9 3.34315 9 5V5.58502C6.64873 6.54723 5 8.87855 5 11.5V16L3 18V19H21V18L19 16V11.5C19 8.87855 17.3513 6.54723 15 5.58502V5C15 3.34315 13.6569 2 12 2Z" stroke="#323232" strokeWidth="1.8"/>
            <path d="M10 19C10 20.1046 10.8954 21 12 21C13.1046 21 14 20.1046 14 19" stroke="#323232" strokeWidth="1.8"/>
          </svg>
        </button>
        <button style={{ background: "none", border: "none", cursor: "pointer" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="#323232" strokeWidth="2"/>
            <path d="M16.5 16.5L21 21" stroke="#323232" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}