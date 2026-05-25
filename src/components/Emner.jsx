
const emner = [
  { label: "Filosofi", unlocked: true, icon: "/images/Ansigt.svg" },
  { label: "Eventyr", unlocked: false },
  { label: "Romantik", unlocked: false },
  { label: "Digte", unlocked: false },
];

export default function Emner() {
  return (
    <div style={{ padding: "12px 20px" }}>
      <h2 style={{ fontSize: "16px", fontWeight: "700", color: "#323232", marginBottom: "12px" }}>Emner</h2>
      
      <div style={{ display: "flex", gap: "10px", overflowX: "auto", paddingBottom: "4px" }}>
        {emner.map((emne) => (
          <div key={emne.label} style={{ minWidth: "90px", height: "90px", borderRadius: "16px", backgroundColor: emne.unlocked ? "#ADD8F7" : "#E8E0D8", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "6px", cursor: "pointer", flexShrink: 0 }}>
            {emne.unlocked ? (
              /* Erstat med dit filosof-ikon billede */
              <img src={emne.icon} alt={emne.label} style={{ width: "44px", height: "44px", objectFit: "contain" }} />
            ) : (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="11" width="18" height="11" rx="2" fill="#323232"/>
                <path d="M7 11V7C7 4.23858 9.23858 2 12 2C14.7614 2 17 4.23858 17 7V11" stroke="#323232" strokeWidth="2"/>
              </svg>
            )}
            <span style={{ fontSize: "12px", fontWeight: "600", color: "#323232" }}>{emne.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}