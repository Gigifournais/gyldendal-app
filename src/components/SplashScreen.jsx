import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SplashScreen({ destination = "/" }) {
  const navigate = useNavigate();
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 300);
    const t2 = setTimeout(() => setPhase(2), 900);
    const t3 = setTimeout(() => setPhase(3), 1300);
    const t4 = setTimeout(() => setPhase(4), 1700);
    const t5 = setTimeout(() => setPhase(5), 2200);
    const t6 = setTimeout(() => setPhase(6), 2600);
    const t7 = setTimeout(() => navigate(destination), 4000);
    return () => [t1,t2,t3,t4,t5,t6,t7].forEach(clearTimeout);
  }, []);

  const show = (n) => phase >= n;

  return (
    <div style={{
      position: "absolute", inset: 0,
      background: "#F5B87A",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
    }}>
      <style>{`
        @keyframes spinGlobe {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes popUp {
          0%   { opacity: 0; transform: translateY(40px) scale(0.7); }
          60%  { transform: translateY(-8px) scale(1.05); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes fadeSlideUp {
          0%   { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes bobble {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-6px); }
        }
        .globe-bob { animation: bobble 3s ease-in-out infinite; }
      `}</style>

      {/* Heste */}
      <div style={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        gap: "8px",
        marginBottom: "8px",
        height: "140px",
      }}>

        {/* Hest 1 */}
        <div style={{
          opacity: show(2) ? 1 : 0,
          animation: show(2) ? "popUp 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards" : "none",
        }}>
          <img src="/images/hest1 2.svg" alt="hest" style={{ height: "90px" }} />
        </div>

        {/* Hest 2 */}
        <div style={{
          opacity: show(3) ? 1 : 0,
          animation: show(3) ? "popUp 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards" : "none",
          marginBottom: "10px",
        }}>
          <img src="/images/hest2 2.svg" alt="hest" style={{ height: "130px" }} />
        </div>

        {/* Hest 3 */}
        <div style={{
          opacity: show(4) ? 1 : 0,
          animation: show(4) ? "popUp 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards" : "none",
        }}>
          <img src="/images/hest4 2.svg" alt="hest" style={{ height: "90px" }} />
        </div>

      </div>

      {/* Jordklode */}
      <div className="globe-bob" style={{
        opacity: show(1) ? 1 : 0,
        transform: show(1) ? "scale(1)" : "scale(0.3)",
        transition: "opacity 0.6s cubic-bezier(0.34,1.56,0.64,1), transform 0.6s cubic-bezier(0.34,1.56,0.64,1)",
        marginBottom: "32px",
      }}>
        <svg width="140" height="140" viewBox="0 0 140 140">
          <defs>
            <clipPath id="clip-globe"><circle cx="70" cy="70" r="62"/></clipPath>
          </defs>
          <circle cx="70" cy="70" r="62" fill="#4A90D9"/>
          <g clipPath="url(#clip-globe)">
            <g style={{ animation: "spinGlobe 8s linear infinite", transformOrigin: "0 70px" }}>
              <rect x="0" y="0" width="560" height="140" fill="#4A90D9"/>
              <ellipse cx="50"  cy="48" rx="30" ry="20" fill="#5CB85C"/>
              <ellipse cx="65"  cy="60" rx="18" ry="12" fill="#5CB85C"/>
              <ellipse cx="155" cy="52" rx="36" ry="24" fill="#5CB85C"/>
              <ellipse cx="170" cy="38" rx="20" ry="14" fill="#5CB85C"/>
              <ellipse cx="260" cy="50" rx="28" ry="18" fill="#5CB85C"/>
              <ellipse cx="275" cy="68" rx="14" ry="10" fill="#5CB85C"/>
              <ellipse cx="350" cy="48" rx="32" ry="22" fill="#5CB85C"/>
              <ellipse cx="435" cy="55" rx="30" ry="20" fill="#5CB85C"/>
              <ellipse cx="450" cy="40" rx="18" ry="12" fill="#5CB85C"/>
              <ellipse cx="50"  cy="90" rx="24" ry="16" fill="#5CB85C"/>
              <ellipse cx="160" cy="95" rx="22" ry="14" fill="#5CB85C"/>
              <ellipse cx="270" cy="92" rx="18" ry="12" fill="#5CB85C"/>
              <ellipse cx="365" cy="96" rx="24" ry="15" fill="#5CB85C"/>
              <ellipse cx="460" cy="90" rx="20" ry="14" fill="#5CB85C"/>
              <ellipse cx="330" cy="48" rx="30" ry="20" fill="#5CB85C"/>
              <ellipse cx="345" cy="60" rx="18" ry="12" fill="#5CB85C"/>
              <ellipse cx="435" cy="90" rx="24" ry="16" fill="#5CB85C"/>
              <line x1="0"   y1="70"  x2="560" y2="70"  stroke="#3A7EC4" strokeWidth="1"   opacity="0.5"/>
              <line x1="0"   y1="35"  x2="560" y2="35"  stroke="#3A7EC4" strokeWidth="0.7" opacity="0.3"/>
              <line x1="0"   y1="105" x2="560" y2="105" stroke="#3A7EC4" strokeWidth="0.7" opacity="0.3"/>
            </g>
          </g>
          <circle cx="70" cy="70" r="62" fill="none" stroke="#2E6DA4" strokeWidth="2"/>
          <ellipse cx="48" cy="45" rx="14" ry="9" fill="white" opacity="0.15" transform="rotate(-30 48 45)"/>
        </svg>
      </div>

      {/* Logo */}
      <div style={{
        opacity: show(5) ? 1 : 0,
        animation: show(5) ? "fadeSlideUp 0.5s ease forwards" : "none",
        marginBottom: "12px",
      }}>
        <img
          src="/images/gyldendal-logo.svg"
          alt="Gyldendal"
          style={{ height: "36px", filter: "brightness(0)" }}
        />
      </div>

      {/* Titel */}
      <div style={{
        opacity: show(6) ? 1 : 0,
        animation: show(6) ? "fadeSlideUp 0.5s ease forwards" : "none",
      }}>
        <p style={{
          margin: 0,
          fontSize: "22px",
          fontWeight: "600",
          color: "#3D2200",
          letterSpacing: "0.3px",
          fontFamily: "sans-serif",
        }}>
          Idéernes verden
        </p>
      </div>

    </div>
  );
}