import { useEffect, useState } from "react";
import {
  onLCP,
  onCLS,
  onFID,
  onFCP,
  onTTFB,
} from "web-vitals";

export function usePerformanceMetrics() {
  const [metrics, setMetrics] = useState({
    LCP: null,
    CLS: null,
    FID: null,
    FCP: null,
    TTFB: null,
  });

  useEffect(() => {
    onLCP((m) => setMetrics((p) => ({ ...p, LCP: m.value })));
    onCLS((m) => setMetrics((p) => ({ ...p, CLS: m.value })));
    onFID((m) => setMetrics((p) => ({ ...p, FID: m.value })));
    onFCP((m) => setMetrics((p) => ({ ...p, FCP: m.value })));
    onTTFB((m) => setMetrics((p) => ({ ...p, TTFB: m.value })));
  }, []);

  return metrics;
}
PerformancePanel.jsx