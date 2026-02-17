import React, { useState } from "react";

export default function App() {
  const [tokens, setTokens] = useState(1000);
  const [result, setResult] = useState(null);

  // Simple estimate: ~0.0002 kWh per 1000 AI tokens (example estimate)
  const calculateEnergy = () => {
    const kwh = (tokens / 1000) * 0.0002;
    const co2 = kwh * 0.4; // 0.4 kg CO2 per kWh (example global avg)
    setResult({ kwh: kwh.toFixed(6), co2: co2.toFixed(6) });
  };

  return (
    <div style={{ minHeight: "100vh", padding: "2rem", background: "#f1f5f9", fontFamily: "Arial" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "1.5rem", textAlign: "center" }}>
        Strømforbruk i Kunstig Intelligens
      </h1>

      <div style={{ display: "grid", gap: "1.5rem", maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ background: "white", padding: "1.5rem", borderRadius: "16px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}>
          <h2>Hva er problemet?</h2>
          <p>
            Kunstig intelligens bruker store datasentre som krever mye strøm.
            Økt bruk av AI betyr økt energiforbruk og høyere CO₂-utslipp.
            Målet med denne siden er å synliggjøre hvor mye energi AI-bruk
            faktisk kan kreve.
          </p>
        </div>

        <div style={{ background: "white", padding: "1.5rem", borderRadius: "16px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}>
          <h2>AI Energi-kalkulator</h2>
          <label>Antall AI-tokens brukt:</label>
          <input
            type="number"
            value={tokens}
            onChange={(e) => setTokens(Number(e.target.value))}
            style={{ width: "100%", padding: "0.5rem", marginTop: "0.5rem", marginBottom: "1rem" }}
          />
          <button
            onClick={calculateEnergy}
            style={{ padding: "0.7rem", width: "100%", borderRadius: "12px", border: "none", background: "#2563eb", color: "white", cursor: "pointer" }}
          >
            Beregn
          </button>

          {result && (
            <div style={{ marginTop: "1rem" }}>
              <p>Estimert energibruk: {result.kwh} kWh</p>
              <p>Estimert CO₂-utslipp: {result.co2} kg</p>
            </div>
          )}
        </div>

        <div style={{ background: "white", padding: "1.5rem", borderRadius: "16px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}>
          <h2>Mulige løsninger</h2>
          <ul>
            <li>Bruke datasentre med fornybar energi</li>
            <li>Optimalisere kode og modeller</li>
            <li>Begrense unødvendig bruk av AI</li>
            <li>Utvikle mer energieffektive algoritmer</li>
          </ul>
        </div>
      </div>
    </div>
  );
}