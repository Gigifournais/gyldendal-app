import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import TopBar from "./TopBar";

const badges = [
  {
    id: 1,
    src: "/images/badge_ide_opdager 1.svg",
    navn: "Idé-opdager",
    låst: false,
    width: "130px",
    height: "160px",
  },
  {
    id: 2,
    src: "/images/badge_visdomsbaerer.svg",
    navn: "Visdomsbærer",
    låst: false,
    width: "200px",
    height: "180px",
  },
  {
    id: 3,
    src: "/images/badge_sandhedssoger.svg",
    navn: "Sandhedssøger",
    låst: true,
    width: "200px",
    height: "180px",
  },
  {
    id: 4,
    src: "/images/badge_eventyr.svg",
    navn: "Eventyr",
    låst: true,
    width: "130px",
    height: "160px",
  },
  {
    id: 5,
    src: "/images/badge_romantik.svg",
    navn: "Romantik",
    låst: true,
    width: "130px",
    height: "160px",
  },
  {
    id: 6,
    src: "/images/badge_digte.svg",
    navn: "Digte",
    låst: true,
    width: "130px",
    height: "160px",
  },
];

export default function Badges() {
  const navigate = useNavigate();

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", backgroundColor: "#FEF4EA" }}>
      <TopBar />

      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        overflowY: "auto",
        overflowX: "hidden",
      }}>

        {/* Profil banner */}
        <div style={{
          backgroundColor: "#FECFA3",
          margin: "12px",
          borderRadius: "20px",
          padding: "16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <img
              src="/images/profilstor.png"
              alt="Emil"
              style={{ width: "56px", height: "56px", borderRadius: "50%", objectFit: "cover" }}
            />
            <span style={{ fontSize: "20px", fontWeight: "700", color: "#323232" }}>Hej, Emil!</span>
          </div>
          <div style={{
            backgroundColor: "white",
            borderRadius: "20px",
            padding: "6px 12px",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}>
            <span style={{ fontSize: "16px", fontWeight: "700", color: "#323232" }}>800</span>
            <div style={{
              width: "28px", height: "28px",
              backgroundColor: "#FF8C00",
              borderRadius: "8px",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="16" height="16" viewBox="0 0 52 52" fill="none">
                <polygon points="26,4 31.5,19.5 48,19.5 34.5,29.5 39.5,45 26,35.5 12.5,45 17.5,29.5 4,19.5 20.5,19.5" fill="white"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Badges overskrift */}
        <h1 style={{
          fontSize: "42px",
          fontWeight: "400",
          color: "#876F61",
          textAlign: "center",
          marginTop: "8px",
          marginBottom: "24px",
          fontFamily: "Inter, sans-serif",
        }}>
          Badges
        </h1>

        {/* Badge grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
          padding: "0 24px 32px",
          alignItems: "center",
        }}>
          {badges.map((badge) => (
            <div
              key={badge.id}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                opacity: badge.låst ? 0.5 : 1,
              }}
            >
              <img
                src={badge.src}
                alt={badge.navn}
                style={{
                  width: badge.width,
                  height: badge.height,
                  objectFit: "contain",
                }}
              />
            </div>
          ))}
        </div>

      </div>

      <Footer />
    </div>
  );
}