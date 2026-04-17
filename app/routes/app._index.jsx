import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);

  async function handleCreateStore() {
    setLoading(true);

    try {
      const res = await fetch("/api/create-store", {
        method: "POST",
      });

      const data = await res.json();
      alert(data.message || "Richiesta inviata");
    } catch (error) {
      alert("Errore API");
      console.error(error);
    }

    setLoading(false);
  }

  return (
    <div style={{ padding: "24px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "12px" }}>
        Dominexis Engine
      </h1>

      <p style={{ fontSize: "16px", marginBottom: "10px" }}>
        Test collegamento Shopify App → Make
      </p>

      <p style={{ fontSize: "14px", marginBottom: "20px", color: "#555" }}>
        Questo bottone invia a Make una configurazione test coerente con la tua offerta
        Dominexis.
      </p>

      <button
        onClick={handleCreateStore}
        disabled={loading}
        style={{
          background: "#111827",
          color: "#ffffff",
          border: "none",
          padding: "12px 20px",
          borderRadius: "10px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "600",
        }}
      >
        {loading ? "Invio in corso..." : "CREA STORE TEST"}
      </button>
    </div>
  );
}