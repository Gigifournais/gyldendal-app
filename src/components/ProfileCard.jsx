
export default function ProfileCard() {
  return (
    <div style={{ backgroundColor: "#FECFA3", margin: "12px", borderRadius: "20px", padding: "16px" }}>
      
      {/* Øverste række - profil + point */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Erstat src med dit billede af Emil */}
          <img src="/images/profilstor.png" alt="Emil" style={{ width: "56px", height: "56px", borderRadius: "50%", objectFit: "cover" }} />
          <span style={{ fontSize: "20px", fontWeight: "700", color: "#323232" }}>Hej, Emil!</span>
        </div>
        
        {/* Point badge */}
        <div style={{ backgroundColor: "white", borderRadius: "20px", padding: "6px 12px", display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ fontSize: "16px", fontWeight: "700", color: "#323232" }}>800</span>
          {/* Erstat med din orange stjerne */}
          <div style={{ width: "28px", height: "28px", backgroundColor: "#FF8C00", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="16" height="16" viewBox="0 0 52 52" fill="none">
              <polygon points="26,4 31.5,19.5 48,19.5 34.5,29.5 39.5,45 26,35.5 12.5,45 17.5,29.5 4,19.5 20.5,19.5" fill="white"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Venner */}
      <div style={{ marginBottom: "12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "10px", cursor: "pointer" }}>
          <span style={{ fontSize: "15px", fontWeight: "700", color: "#323232" }}>Venner</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M9 18L15 12L9 6" stroke="#323232" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        
        <div style={{ display: "flex", gap: "16px" }}>
          {/* Tilføj ven knap */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
            <div style={{ width: "64px", height: "64px", borderRadius: "50%", backgroundColor: "white", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path d="M12 5V19M5 12H19" stroke="#FF8C00" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span style={{ fontSize: "12px", color: "#323232" }}>Tilføj ven</span>
          </div>

          {/* Freja */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
            {/* Erstat src med dit billede af Freja */}
            <img src="/images/freja.png" alt="Freja" style={{ width: "64px", height: "64px", borderRadius: "50%", objectFit: "cover" }} />
            <span style={{ fontSize: "12px", color: "#323232" }}>Freja</span>
          </div>
        </div>
      </div>
    </div>
  );
}