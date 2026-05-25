import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import TopBar from "./TopBar";

const spørgsmål = [
  {
    id: 1,
    spørgsmål: "Hvad er Platons idé?",
    svar: [
      { id: "A", tekst: "A. En tilfældig tanke" },
      { id: "B", tekst: "B. En slags usynlig opskrift bag ting" },
      { id: "C", tekst: "C. En gammel bog" },
    ],
    rigtigt: "B",
    rigtigt_feedback: "Rigtigt!\nPlaton mente, at en idé er lidt som en usynlig opskrift. Den hjælper os med at forstå, hvad noget er – fx hvad der gør en hest til en hest.",
    forkert_feedback: "Ikke helt.\nPrøv at tænke på hestene igen. De ser forskellige ud, men vi kan stadig kende dem som heste. Platon ville sige, at det er fordi, vi har en idé om, hvad en hest er.",
  },
  {
    id: 2,
    spørgsmål: "Hvorfor kan vi kende en hest, selvom heste ser forskellige ud?",
    svar: [
      { id: "A", tekst: "A. Fordi vi har en idé om, hvad en hest er" },
      { id: "B", tekst: "B. Fordi alle heste er helt ens" },
      { id: "C", tekst: "C. Fordi heste altid har samme farve" },
    ],
    rigtigt: "A",
    rigtigt_feedback: "Ja, præcis!\nSelvom heste kan have forskellige størrelser, farver og former, kan vi stadig genkende dem. Det er fordi, vi har en idé om, hvad en hest er.",
    forkert_feedback: "Næsten, men ikke helt.\nAlle heste ser ikke ens ud. Nogle er store, nogle er små, nogle er brune, og nogle er hvide. Men vi kan stadig genkende dem, fordi de deler den samme idé: 'hest'",
  },
  {
    id: 3,
    spørgsmål: "Hvad er den verden, vi kan se og røre?",
    svar: [
      { id: "A", tekst: "A. Idéverdenen" },
      { id: "B", tekst: "B. Sanseverdenen" },
      { id: "C", tekst: "C. Spilverdenen" },
    ],
    rigtigt: "B",
    rigtigt_feedback: "Rigtigt!\nSanseverdenen er den verden, vi kan se, røre, høre, lugte og smage. Det er alt det, vi oplever med vores sanser.",
    forkert_feedback: "Ikke helt.\nDen verden, vi kan se og røre, kaldes sanseverdenen. Det er verden omkring os – fx heste, stole, kager og blomster.",
  },
];

export default function Quiz() {
  const navigate = useNavigate();
  const [aktivtSpørgsmål, setAktivtSpørgsmål] = useState(0);
  const [valgt, setValgt] = useState(null);
  const [visFeedback, setVisFeedback] = useState(false);
  const [filosofSrc, setFilosofSrc] = useState("/animations/filosof.gif");

  useEffect(() => {
    const interval = setInterval(() => {
      setFilosofSrc(`/animations/filosof.gif?t=${Date.now()}`);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const nuværende = spørgsmål[aktivtSpørgsmål];
  const erRigtigt = valgt === nuværende.rigtigt;
  const erSidste = aktivtSpørgsmål === spørgsmål.length - 1;

  const getBorderColor = (svarId) => {
    if (!visFeedback) {
      return valgt === svarId ? "3px solid #A9D9FF" : "3px solid transparent";
    }
    if (!erRigtigt) {
      if (svarId === valgt) return "3px solid #E05555";
      return "3px solid transparent";
    }
    if (svarId === nuværende.rigtigt) return "3px solid #5BAD7F";
    return "3px solid transparent";
  };

  const næsteSpørgsmål = () => {
    if (erSidste) {
      navigate("/quiz-faerdig");
    } else {
      setAktivtSpørgsmål(aktivtSpørgsmål + 1);
      setValgt(null);
      setVisFeedback(false);
    }
  };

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
          <p style={{ 
            fontSize: "14px", 
            color: "#876F61", 
            marginTop: "8px", 
            marginBottom: "0",
            fontFamily: "Inter, sans-serif",
          }}>
            Idéernes verden Quiz
          </p>

          {/* Filosof med taleboble */}
          <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", marginLeft: "-20px", marginRight: "-20px", overflow: "hidden" }}>
            
            <img src="/images/hestespor.png" alt="" style={{ 
              position: "absolute", 
              width: "140%", height: "245%", 
              objectFit: "cover", opacity: 0.15, 
              mixBlendMode: "multiply",
              left: "0%", top: "-60%", 
              pointerEvents: "none", zIndex: 0
            }} />

            {visFeedback && (
              <div style={{ position: "relative", zIndex: 3, width: "75%", marginTop: "8px" }}>
                <img src="/images/taleboble.png" alt="" style={{ width: "100%" }} />
                <p style={{
                  position: "absolute",
                  top: "45%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "75%",
                  textAlign: "center",
                  fontSize: "11px",
                  fontWeight: "500",
                  color: "#323232",
                  lineHeight: "1.4",
                  margin: 0,
                  whiteSpace: "pre-line",
                }}>
                  {erRigtigt ? nuværende.rigtigt_feedback : nuværende.forkert_feedback}
                </p>
              </div>
            )}

            <img
              src={filosofSrc}
              alt="Filosof"
              style={{ width: "55%", position: "relative", zIndex: 2, marginTop: visFeedback ? "-20px" : "8px" }}
            />
          </div>

          <h2 style={{ 
            fontSize: "20px", 
            fontWeight: "400", 
            color: "#876F61", 
            marginTop: "8px", 
            marginBottom: "16px", 
            lineHeight: "1.3",
            fontFamily: "Inter, sans-serif",
          }}>
            {nuværende.spørgsmål}
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {nuværende.svar.map((svar) => (
              <button
                key={svar.id}
                onClick={() => { if (!visFeedback) setValgt(svar.id); }}
                style={{
                  backgroundColor: "#EDE2D7",
                  border: getBorderColor(svar.id),
                  borderRadius: "12px",
                  padding: "16px",
                  fontSize: "15px",
                  color: "#323232",
                  cursor: visFeedback ? "default" : "pointer",
                  textAlign: "left",
                  width: "100%",
                }}
              >
                {svar.tekst}
              </button>
            ))}
          </div>
        </div>

        <div style={{ paddingBottom: "16px", paddingTop: "12px", flexShrink: 0 }}>
          {!visFeedback ? (
            <button
              onClick={() => { if (valgt) setVisFeedback(true); }}
              style={{
                backgroundColor: valgt ? "#A9D9FF" : "#D0C8C0",
                border: "none",
                borderRadius: "16px",
                padding: "18px",
                fontSize: "18px",
                fontWeight: "700",
                color: "#323232",
                cursor: valgt ? "pointer" : "not-allowed",
                width: "100%",
              }}
            >
              Se svar
            </button>
          ) : erRigtigt ? (
            <button
              onClick={næsteSpørgsmål}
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
              {erSidste ? "Se resultat" : "Næste spørgsmål"}
            </button>
          ) : (
            <button
              onClick={() => { setValgt(null); setVisFeedback(false); }}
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
              Prøv igen
            </button>
          )}
        </div>

      </div>

      <Footer />
    </div>
  );
}
 