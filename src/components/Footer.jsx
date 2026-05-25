import { useNavigate } from "react-router-dom";

const Footer = ({ activeTab = "hjem", setActiveTab = () => {} }) => {
  const navigate = useNavigate();

  return (
    <div style={{ backgroundColor: "#EDE2D7", display: "flex", alignItems: "flex-end", justifyContent: "space-around", paddingBottom: "16px", paddingTop: "8px", paddingLeft: "8px", paddingRight: "8px", position: "relative", width: "100%" }}>
      
      {/* Hjem */}
      <button onClick={() => navigate("/")} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", background: "none", border: "none", cursor: "pointer", paddingBottom: "4px" }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <path d="M3 12L12 3L21 12V21H15V15H9V21H3V12Z" fill="#323232" stroke="#323232" strokeWidth="1.5"/>
        </svg>
        <span style={{ fontSize: "11px", fontWeight: "600", color: "#323232" }}>Hjem</span>
      </button>

      {/* Opdag */}
      <button onClick={() => setActiveTab("opdag")} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", background: "none", border: "none", cursor: "pointer", paddingBottom: "4px" }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="7" stroke="#323232" strokeWidth="2"/>
          <path d="M16.5 16.5L21 21" stroke="#323232" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <span style={{ fontSize: "11px", fontWeight: "600", color: "#323232" }}>Opdag</span>
      </button>

      {/* Stjerne → navigerer til /badges */}
      <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "-8px" }}>
        <button onClick={() => navigate("/badges")} style={{ position: "relative", bottom: "20px", width: "68px", height: "68px", borderRadius: "50%", backgroundColor: "#EDE2D7", border: "none", cursor: "pointer", zIndex: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="44" height="44" viewBox="0 0 52 52" fill="none">
            <polygon points="26,4 31.5,19.5 48,19.5 34.5,29.5 39.5,45 26,35.5 12.5,45 17.5,29.5 4,19.5 20.5,19.5" fill="#FECFA3" stroke="#323232" strokeWidth="1.5" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Dine ting */}
      <button onClick={() => setActiveTab("dine-ting")} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", background: "none", border: "none", cursor: "pointer", paddingBottom: "4px" }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <path d="M12 21C12 21 3 15 3 9C3 6.23858 5.23858 4 8 4C9.65685 4 11.1174 4.7773 12 5.99963C12.8826 4.7773 14.3431 4 16 4C18.7614 4 21 6.23858 21 9C21 15 12 21 12 21Z" fill="#323232"/>
        </svg>
        <span style={{ fontSize: "11px", fontWeight: "600", color: "#323232" }}>Dine ting</span>
      </button>

      {/* Dig */}
      <button onClick={() => setActiveTab("dig")} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", background: "none", border: "none", cursor: "pointer", paddingBottom: "4px" }}>
        <div style={{ width: "32px", height: "32px", borderRadius: "50%", overflow: "hidden", backgroundColor: "#FECFA3" }}>
          <img src="/images/profilstor.png" alt="Dig" style={{ width: "100%", height: "100%", objectFit: "cover" }}/>
        </div>
        <span style={{ fontSize: "11px", fontWeight: "600", color: "#323232" }}>Dig</span>
      </button>

    </div>
  );
};

export default Footer;