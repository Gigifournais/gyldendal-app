import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import TopBar from "./TopBar";

export default function SofiesVerden() {
  const navigate = useNavigate();

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", backgroundColor: "#FEF4EA" }}>
      <TopBar />

      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        padding: "0 24px",
        overflowY: "auto",
        overflowX: "hidden",
        alignItems: "center",
        justifyContent: "center",
      }}>

        <h1 style={{
          fontSize: "36px",
          fontWeight: "400",
          color: "#876F61",
          textAlign: "center",
          marginBottom: "24px",
          fontFamily: "Inter, sans-serif",
        }}>
          Sofies verden
        </h1>

        <img
          src="/images/sofies-verden-cover.png"
          alt="Sofies verden bogcover"
          style={{
            width: "100%",
            maxWidth: "320px",
            borderRadius: "8px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
          }}
        />

        <button
          onClick={() => navigate("/")}
          style={{
            backgroundColor: "#A9D9FF",
            border: "none",
            borderRadius: "16px",
            padding: "20px 40px",
            fontSize: "20px",
            fontWeight: "700",
            color: "#323232",
            cursor: "pointer",
            marginTop: "32px",
            width: "100%",
            maxWidth: "320px",
          }}
        >
          Læs bogen nu!
        </button>

      </div>

      <Footer />
    </div>
  );
}