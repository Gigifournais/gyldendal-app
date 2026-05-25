import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import TopBar from "./TopBar";

export default function QuizInfo() {
  const navigate = useNavigate();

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

        <p style={{ 
          fontSize: "16px", 
          color: "#876F61", 
          marginTop: "8px", 
          marginBottom: "0",
          fontFamily: "Inter, sans-serif",
        }}>
          Idéernes verden
        </p>

        <h1 style={{ 
          fontSize: "28px", 
          fontWeight: "400", 
          color: "#876F61", 
          marginTop: "4px", 
          marginBottom: "8px", 
          lineHeight: "1.2",
          fontFamily: "Inter, sans-serif",
        }}>
          Hvad mente Platon?
        </h1>

        <p style={{
          fontSize: "15px",
          color: "#323232",
          marginTop: "0",
          marginBottom: "0",
          lineHeight: "1.5",
        }}>
          Platon mente, at der findes en idé bag ting. En idé er lidt som en usynlig opskrift, der hjælper os med at forstå, hvad noget er.
        </p>

        {/* Heste collage */}
        <div style={{
          flex: 1,
          position: "relative",
          minHeight: 0,
          overflow: "hidden",
          marginLeft: "-20px",
          marginRight: "-20px",
        }}>
          {/* Hestespor baggrund */}
          <img src="/images/hestespor.png" alt="" style={{ 
            position: "absolute", 
            width: "140%", 
            height: "245%", 
            objectFit: "cover", 
            opacity: 0.15, 
            mixBlendMode: "multiply",
            left: "0%", 
            top: "-60%", 
            pointerEvents: "none", 
            zIndex: 0
          }} />

          {/* Øverst venstre */}
          <img src="/images/hest4 2.svg" alt="" style={{
            position: "absolute", width: "38%", left: "1%", top: "0%", zIndex: 2
          }} />

          {/* Øverst midt */}
          <img src="/images/hest3 1.svg" alt="" style={{
            position: "absolute", width: "40%", left: "30%", top: "0%", zIndex: 3
          }} />

          {/* Øverst højre - tegnet */}
          <img src="/images/tegnethest 2.svg" alt="" style={{
            position: "absolute", width: "35%", right: "2%", top: "10%", zIndex: 2
          }} />

          {/* Midt venstre */}
          <img src="/images/hest4 2.svg" alt="" style={{
            position: "absolute", width: "32%", left: "2%", top: "38%", zIndex: 2
          }} />

          {/* Midt centrum */}
          <img src="/images/rigtighest 4.svg" alt="" style={{
            position: "absolute", width: "38%", left: "31%", top: "31%", zIndex: 4
          }} />

          {/* Nederst midt - stejl hest */}
          <img src="/images/hest1 2.svg" alt="" style={{
            position: "absolute", width: "32%", left: "25%", top: "62%", zIndex: 3
          }} />

          {/* Nederst højre */}
          <img src="/images/hest 2.svg" alt="" style={{
            position: "absolute", width: "34%", right: "4%", top: "58%", zIndex: 2
          }} />

        </div>

        {/* Bund tekst og knap */}
        <div style={{ paddingBottom: "16px", flexShrink: 0 }}>
          <p style={{
            fontSize: "18px",
            fontWeight: "700",
            color: "#323232",
            marginBottom: "12px",
            marginTop: 0,
            lineHeight: "1.4",
          }}>
            Alle heste ser ikke ens ud, men vi ved stadig, hvad en hest er.
          </p>

          <button
            onClick={() => navigate("/quiz-spoergsmaal")}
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
            Start quiz
          </button>
        </div>

      </div>

      <Footer />
    </div>
  );
}