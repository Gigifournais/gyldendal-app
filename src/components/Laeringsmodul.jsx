import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import TopBar from "./TopBar";

const SpeechBubble = ({ text, style }) => {
  return (
    <div style={{ position: "relative", display: "inline-block", ...style }}>
      <img
        src="/images/taleboble.png"
        alt=""
        style={{ width: "100%", height: "100%" }}
      />
      <p style={{
        position: "absolute",
        top: "45%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "75%",
        textAlign: "center",
        fontSize: "12px",
        fontWeight: "500",
        color: "#323232",
        lineHeight: "1.4",
        margin: 0,
      }}>
        {text}
      </p>
    </div>
  );
};

export default function Laeringsmodul() {
  const navigate = useNavigate();
  const [gifSrc, setGifSrc] = useState("/animations/sofie.gif");
  const [filosofSrc, setFilosofSrc] = useState("/animations/filosof.gif");

  useEffect(() => {
    const interval = setInterval(() => {
      setGifSrc(`/animations/sofie.gif?t=${Date.now()}`);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setFilosofSrc(`/animations/filosof.gif?t=${Date.now()}`);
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
            fontSize: "42px", 
            fontWeight: "400", 
            color: "#876F61", 
            marginTop: "16px", 
            marginBottom: "0", 
            lineHeight: "1.1",
            fontFamily: "Inter, sans-serif",
            whiteSpace: "nowrap"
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

            {/* Sofie med taleboble */}
            <div style={{ width: "50%", position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "flex-start", paddingLeft: "8px" }}>
              <SpeechBubble 
                text="Jeg har set tre heste i dag. De så slet ikke ens ud... men jeg vidste stadig, at de alle var heste. Hvorfor mon?"
                style={{ width: "180px", height: "150px" }}
              />
              <img
                src={gifSrc}
                alt="Sofie"
                style={{ width: "100%", position: "relative" }}
              />
            </div>

            {/* Filosof med taleboble */}
            <div style={{ width: "55%", position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "flex-end", paddingRight: "8px" }}>
              <SpeechBubble 
                text="Det spørgsmål kan Platon hjælpe os med!"
                style={{ width: "150px", height: "120px" }}
              />
              <img
                src={filosofSrc}
                alt="Filosof"
                style={{ width: "100%", position: "relative" }}
              />
            </div>

          </div>
        </div>

        <div style={{ paddingBottom: "24px" }}>
          <button
            onClick={() => navigate("/quiz")}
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
            Se hestene
          </button>
        </div>

      </div>

      <Footer />
    </div>
  );
}