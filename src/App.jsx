import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import TopBar from "./components/TopBar";
import ProfileCard from "./components/ProfileCard";
import Emner from "./components/Emner";
import Fortaellinger from "./components/Fortaellinger";
import Quizzer from "./components/Quizzer";
import IntroSofiesVerden from "./components/IntroSofiesVerden";
import Laeringsmodul from "./components/Laeringsmodul";
import HvilkenErHest from "./components/HvilkenErHest";
import QuizInfo from "./components/QuizInfo";
import Quiz from "./components/Quiz";
import QuizFaerdig from "./components/QuizFaerdig";
import SplashScreen from "./components/SplashScreen";
import Badges from "./components/Badges";
import SofiesVerden from "./components/SofiesVerden";

function Forside() {
  const [activeTab, setActiveTab] = useState("hjem");
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <TopBar />
      <div style={{ flex: 1, overflowY: "auto" }}>
        <ProfileCard />
        <Emner />
        <Fortaellinger />
        <Quizzer />
      </div>
      <Footer activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

function PhoneWrapper({ children }) {
  return (
    <div className="min-h-screen bg-gray-200 flex justify-center items-center">
      <div style={{
        width: "393px",
        height: "852px",
        borderRadius: "50px",
        overflow: "hidden",
        position: "relative",
        boxShadow: "0 0 0 12px #1a1a1a, 0 30px 80px rgba(0,0,0,0.4)",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#EDE2D7",
      }}>
        {children}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PhoneWrapper>
        <Routes>
          <Route path="/" element={<Forside />} />
          <Route path="/splash-loading" element={<SplashScreen destination="/ideernes-verden" />} />
          <Route path="/ideernes-verden" element={<IntroSofiesVerden />} />
          <Route path="/laeringsmodul" element={<Laeringsmodul />} />
          <Route path="/quiz" element={<HvilkenErHest />} />
          <Route path="/quiz-info" element={<QuizInfo />} />
          <Route path="/quiz-spoergsmaal" element={<Quiz />} />
          <Route path="/quiz-faerdig" element={<QuizFaerdig />} />
          <Route path="/badges" element={<Badges />} />
          <Route path="/sofies-verden" element={<SofiesVerden />} />
        </Routes>
      </PhoneWrapper>
    </BrowserRouter>
  );
}