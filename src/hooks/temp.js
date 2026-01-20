import { useEffect, useState } from "react";

export function useNetworkStatus() {
  const getConnection = () => {
    const timestamp = new Date().toISOString();

    const connection =
      navigator.connection ||
      navigator.mozConnection ||
      navigator.webkitConnection;

    // 1️⃣ Si NO existe Network Information API
    if (!connection) {
      const isOnline = navigator.onLine;

      const result = {
        online: isOnline,
        effectiveType: isOnline ? "unknown" : "offline",
        downlink: null,
        rtt: null,
        saveData: false,
        mode: isOnline ? "Completo" : "Offline",
        apiAvailable: false,
        timestamp,
        reason: "Network Information API no disponible",
      };

      console.log("📊 [Network Detection]", result);
      return result;
    }

    // 2️⃣ USAR Network Information API como fuente PRINCIPAL
    const { effectiveType, downlink, rtt, saveData } = connection;

    let mode = "Completo";
    let reason = `effectiveType=${effectiveType}`;

    // Clasificación primaria
    if (effectiveType === "slow-2g" || effectiveType === "2g") {
      mode = "Offline";
      reason = `effectiveType=${effectiveType} (muy lento)`;
    } else if (effectiveType === "3g") {
      mode = "Medio";
      reason = `effectiveType=${effectiveType}`;
    }

    // Ajuste secundario por downlink
    if (typeof downlink === "number") {
      if (downlink < 0.5) {
        mode = "Offline";
        reason = `downlink=${downlink} Mbps (< 0.5)`;
      } else if (downlink < 2) {
        mode = "Medio";
        reason = `downlink=${downlink} Mbps (< 2)`;
      }
    }

    const result = {
      online: navigator.onLine, // informativo, NO decisivo
      effectiveType,
      downlink,
      rtt,
      saveData,
      mode,
      apiAvailable: true,
      timestamp,
      reason,
    };

    console.log("📊 [Network Detection]", result);
    return result;
  };

  const [networkStatus, setNetworkStatus] = useState(getConnection());

  useEffect(() => {
    const updateNetworkStatus = () => {
      setNetworkStatus(getConnection());
    };

    window.addEventListener("online", updateNetworkStatus);
    window.addEventListener("offline", updateNetworkStatus);

    const connection =
      navigator.connection ||
      navigator.mozConnection ||
      navigator.webkitConnection;

    if (connection) {
      connection.addEventListener("change", updateNetworkStatus);
    }

    console.log("🚀 [Network Monitoring Started]");

    return () => {
      window.removeEventListener("online", updateNetworkStatus);
      window.removeEventListener("offline", updateNetworkStatus);
      if (connection) {
        connection.removeEventListener("change", updateNetworkStatus);
      }
      console.log("🛑 [Network Monitoring Stopped]");
    };
  }, []);

  return networkStatus;
}
