import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import TopBar from "./TopBar";

export default function IntroSofiesVerden() {
  const navigate = useNavigate();
  const [gifSrc, setGifSrc] = useState("/animations/sofie.gif");

  useEffect(() => {
    const interval = setInterval(() => {
      setGifSrc(`/animations/sofie.gif?t=${Date.now()}`);
    }, 3000);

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
        overflowY: "auto",
        overflowX: "hidden",
        justifyContent: "space-between"
      }}>
        <div>
          <h1 style={{ 
            fontSize: "45px", 
            fontWeight: "400", 
            color: "#876F61", 
            marginTop: "16px", 
            marginBottom: "0", 
            lineHeight: "1.1",
            fontFamily: "Inter, sans-serif"
          }}>
            Idéernes verden
          </h1>
          <div style={{ 
            display: "flex", 
            justifyContent: "center", 
            alignItems: "flex-end", 
            position: "relative", 
            marginTop: "0px",
            marginLeft: "-20px",
            marginRight: "-20px",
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
                left: "-0%",
                top: "-60%"
              }} 
            />
            {/* Sofie GIF med loop-styring */}
            <img
              src={gifSrc}
              alt="Sofie"
              style={{ 
                width: "50%",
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
                width: "55%",
                zIndex: 1, 
                position: "relative",
                alignSelf: "flex-end",
              }}
            />
          </div>
        </div>
        <div style={{ paddingBottom: "24px" }}>
          <p style={{ 
            fontSize: "17px", 
            color: "#323232", 
            lineHeight: "1.5", 
            marginTop: "0",
            marginBottom: "16px"
          }}>
            Hjælp Sofie med at finde ud af, hvorfor ting kan se forskellige ud - men stadig være det samme.
          </p>
          <button
            onClick={() => navigate("/laeringsmodul")}
            style={{
              backgroundColor: "#A9D9FF",
              border: "none",
              borderRadius: "16px",
              padding: "20px",
              fontSize: "20px",
              fontWeight: "700",
              color: "#323232",
              cursor: "pointer",
              width: "100%",
            }}
          >
            Start opgaven nu
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
}