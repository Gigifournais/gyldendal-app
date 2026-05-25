import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import TopBar from "./TopBar";

export default function QuizFaerdig() {
  const navigate = useNavigate();
  const [gifSrc, setGifSrc] = useState("/animations/sofie.gif");

  useEffect(() => {
    const interval = setInterval(() => {
      setGifSrc(`/animations/sofie.gif?t=${Date.now()}`);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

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
        justifyContent: "space-between"
      }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <h1 style={{ 
            fontSize: "42px", 
            fontWeight: "400", 
            color: "#876F61", 
            marginTop: "16px", 
            marginBottom: "0", 
            lineHeight: "1.1",
            fontFamily: "Inter, sans-serif",
          }}>
            Idéernes verden
          </h1>
          <div style={{ 
            display: "flex", 
            justifyContent: "center", 
            alignItems: "flex-end", 
            position: "relative", 
            marginLeft: "-20px",
            marginRight: "-20px",
            flex: 1,
            overflow: "hidden",
          }}>
            <img 
              src="/images/hestespor.png" 
              alt="" 
              style={{ 
                position: "absolute", 
                width: "140%", 
                height: "245%", 
                objectFit: "cover", 
                opacity: 0.15, 
                mixBlendMode: "multiply",
                left: "0%",
                top: "-60%"
              }} 
            />
            {/* Sofie GIF */}
            <img
              src={gifSrc}
              alt="Sofie"
              style={{ 
                width: "45%",
                zIndex: 2, 
                position: "relative",
                alignSelf: "flex-end",
              }}
            />
            {/* Filosof GIF */}
            <img
              src="/animations/filosof1.gif"
              alt="Filosof"
              style={{ 
                width: "50%",
                zIndex: 1, 
                position: "relative",
                alignSelf: "flex-end",
              }}
            />
          </div>
          {/* Badge og tekst */}
          <div style={{ 
            display: "flex", 
            flexDirection: "column", 
            alignItems: "center",
            paddingBottom: "24px",
            gap: "8px"
          }}>
            <img 
              src="/images/badge_ide_opdager 1.svg" 
              alt="Badge" 
              style={{ width: "100px" }} 
            />
            <p style={{ 
              fontSize: "18px", 
              color: "#323232", 
              margin: 0,
              textAlign: "center"
            }}>
              Du har fået badge: Idé-opdager
            </p>
            <p style={{ 
              fontSize: "18px", 
              fontWeight: "700",
              color: "#323232", 
              margin: 0,
              textAlign: "center"
            }}>
              +100 point
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}