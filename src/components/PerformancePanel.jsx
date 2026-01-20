import { usePerformanceMetrics } from "../hooks/usePerformanceMetrics";

export default function PerformancePanel() {
  const { LCP, CLS, FID, FCP, TTFB } = usePerformanceMetrics();

  return (
    <div style={{
      background: "#111",
      color: "#0f0",
      padding: "12px",
      fontFamily: "monospace",
      fontSize: "13px",
      marginTop: "20px"
    }}>
      <strong>📊 Performance Metrics (Baseline)</strong>
      <div>LCP: {LCP ? `${Math.round(LCP)} ms` : "—"}</div>
      <div>CLS: {CLS !== null ? CLS.toFixed(3) : "—"}</div>
      <div>FID: {FID ? `${Math.round(FID)} ms` : "—"}</div>
      <div>FCP: {FCP ? `${Math.round(FCP)} ms` : "—"}</div>
      <div>TTFB: {TTFB ? `${Math.round(TTFB)} ms` : "—"}</div>
    </div>
  );
}
