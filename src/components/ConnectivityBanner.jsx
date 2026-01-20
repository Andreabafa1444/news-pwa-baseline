import { useNetworkStatus } from "../hooks/temp";
export default function NetworkBanner() {
  const {
    mode,
    effectiveType,
    downlink,
    rtt,
    saveData,
    apiAvailable,
    timestamp,
  } = useNetworkStatus();

  const colors = {
    Completo: "#4caf50",
    Medio: "#ff9800",
    Offline: "#f44336",
  };

  return (
    <div
      style={{
        backgroundColor: colors[mode],
        color: "white",
        padding: "15px",
        fontFamily: "monospace",
      }}
    >
      {/* Indicador principal */}
      <div style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "10px" }}>
        🌐 Modo Detectado: {mode}
      </div>

      {/* Datos de la Network Information API */}
      <div
        style={{
          backgroundColor: "rgba(0,0,0,0.2)",
          padding: "10px",
          borderRadius: "5px",
          marginBottom: "10px",
          textAlign: "left",
        }}
      >
        <div style={{ fontSize: "14px", fontWeight: "bold", marginBottom: "5px" }}>
          📡 Network Information API:
        </div>
        <div style={{ fontSize: "12px", lineHeight: "1.6" }}>
          <div>• API disponible: {apiAvailable ? "✅ Sí" : "❌ No"}</div>
          <div>• effectiveType: {effectiveType || "N/A"}</div>
          <div>• downlink: {downlink !== null && downlink !== undefined ? `${downlink} Mbps` : "N/A"}</div>
          <div>• rtt: {rtt !== null && rtt !== undefined ? `${rtt} ms` : "N/A"}</div>
          <div>• saveData: {saveData ? "Activado" : "Desactivado"}</div>
        </div>
      </div>

      {/* Criterios de clasificación */}
      <div
        style={{
          backgroundColor: "rgba(0,0,0,0.2)",
          padding: "10px",
          borderRadius: "5px",
          textAlign: "left",
        }}
      >
        <div style={{ fontSize: "14px", fontWeight: "bold", marginBottom: "5px" }}>
          📋 Criterios de clasificación:
        </div>
        <div style={{ fontSize: "11px", lineHeight: "1.6" }}>
          <div>• Offline: slow-2g, 2g o downlink &lt; 0.5 Mbps</div>
          <div>• Medio: 3g o downlink &lt; 2 Mbps</div>
          <div>• Completo: 4g o downlink ≥ 2 Mbps</div>
        </div>
      </div>

      {/* Timestamp */}
      <div style={{ fontSize: "10px", marginTop: "10px", opacity: 0.8 }}>
        Última detección: {timestamp ? new Date(timestamp).toLocaleTimeString() : "N/A"}
      </div>

      {/* Nota metodológica */}
      <div
        style={{
          marginTop: "10px",
          fontSize: "10px",
          fontStyle: "italic",
          opacity: 0.9,
          borderTop: "1px solid rgba(255,255,255,0.3)",
          paddingTop: "8px",
        }}
      >
        ℹ️ Esta clasificación refleja la <strong>percepción del navegador</strong> sobre
        la calidad de conexión, no una medición directa de red.
      </div>
    </div>
  );
}