import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import TopBar from "./TopBar";

export default function HvilkenErHest() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const heste = [
    { id: 1, src: "/images/lillehest 1.svg", alt: "Hest 1" },
    { id: 2, src: "/images/hest 2.svg", alt: "Hest 2" },
    { id: 3, src: "/images/tegnethest 2.svg", alt: "Hest 3" },
    { id: 4, src: "/images/rigtighest 4.svg", alt: "Hest 4" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", backgroundColor: "#FEF4EA" }}>
      
      <TopBar />

      <div style={{ 
        flex: 1, 
        display: "flex", 
        flexDirection: "column", 
        padding: "0 20px", 
        overflowY: "hidden",
        overflowX: "hidden",
      }}>

        {/* Overskrift */}
        <h1 style={{ 
          fontSize: "36px", 
          fontWeight: "400", 
          color: "#876F61", 
          marginTop: "8px", 
          marginBottom: "0", 
          lineHeight: "1.1",
          fontFamily: "Inter, sans-serif",
        }}>
          Idéernes verden
        </h1>

        <h2 style={{
          fontSize: "22px",
          fontWeight: "400",
          color: "#876F61",
          marginTop: "4px",
          marginBottom: "12px",
          fontFamily: "Inter, sans-serif",
        }}>
          Hvilke af dem er heste?
        </h2>

        {/* Heste grid - fylder det tilgængelige rum */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "1fr 1fr",
          gap: "8px",
          position: "relative",
          flex: 1,
          minHeight: 0,
        }}>
          <img 
            src="/images/hestespor.png" 
            alt="" 
            style={{ 
              position: "absolute", 
              width: "140%", 
              height: "140%", 
              objectFit: "cover", 
              opacity: 0.15, 
              mixBlendMode: "multiply",
              left: "-0%",
              top: "-10%",
              pointerEvents: "none",
              zIndex: 0
            }} 
          />

          {heste.map((hest) => (
            <button
              key={hest.id}
              onClick={() => setSelected(hest.id)}
              style={{
                backgroundColor: "#EDE2D7",
                border: selected === hest.id ? "7px solid #A9D9FF" : "7px solid transparent",
                borderRadius: "8px",
                padding: "8px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                zIndex: 1,
                minHeight: 0,
              }}
            >
              <img
                src={hest.src}
                alt={hest.alt}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </button>
          ))}
        </div>

        {/* Bund sektion */}
        <div style={{ paddingBottom: "16px", paddingTop: "12px", flexShrink: 0 }}>
          {!showFeedback && (
            <p style={{ fontSize: "16px", fontWeight: "700", color: "#323232", marginBottom: "12px", marginTop: 0 }}>
              Klik på den du synes ligner en hest
            </p>
          )}

          {showFeedback && (
            <p style={{ fontSize: "16px", color: "#323232", marginBottom: "12px", lineHeight: "1.5", marginTop: 0 }}>
              De ser forskellige ud, men de har noget til fælles. Vi kan stadig genkende idéen om en hest.
            </p>
          )}

          {!showFeedback ? (
            <button
              onClick={() => { if (selected) setShowFeedback(true); }}
              style={{
                backgroundColor: selected ? "#A9D9FF" : "#D0C8C0",
                border: "none",
                borderRadius: "16px",
                padding: "18px",
                fontSize: "18px",
                fontWeight: "700",
                color: "#323232",
                cursor: selected ? "pointer" : "not-allowed",
                width: "100%",
              }}
            >
              Se Rigtigt svar
            </button>
          ) : (
            <button
             onClick={() => navigate("/quiz-info")}
              style={{
                backgroundColor: "#A9D9FF",
                border: "none",
                borderRadius: "16px",
                padding: "18px",
                fontSize: "18px",
                fontWeight: "700",
                color: "#323232",
                cursor: "pointer",
                width: "100%",
              }}
            >
              Forsæt videre i Idéernes verden
            </button>
          )}
        </div>

      </div>

      <Footer />
    </div>
  );
}