"use client";

import { useState } from "react";

export default function SchemePopUp() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div style={floatingContainerStyle}>
      <div style={cardStyle}>
        <button onClick={() => setIsOpen(false)} style={closeBtnStyle}>✕</button>
        
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
          <span style={blinkingDotStyle}></span>
          <span style={{ fontSize: "11px", fontWeight: "700", color: "#DC2626", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Live Scheme Alert
          </span>
        </div>
        
        <h4 style={{ margin: "0 0 4px 0", fontSize: "14px", color: "#111827", fontWeight: "700" }}>
          RPS-09/2026 Plot Scheme
        </h4>
        
        <p style={{ margin: "0 0 10px 0", fontSize: "12px", color: "#4B5563" }}>
          YEIDA Sector 18 • Residential Plots
        </p>

        <a
          href="https://www.yamunaexpresswayauthority.com"
          target="_blank"
          rel="noopener noreferrer"
          style={applyBtnStyle}
        >
          View & Apply ➔
        </a>
      </div>
    </div>
  );
}

const floatingContainerStyle: React.CSSProperties = {
  position: "fixed",
  bottom: "24px",
  right: "24px",
  zIndex: 9999,
  animation: "slideIn 0.3s ease-out",
};

const cardStyle: React.CSSProperties = {
  backgroundColor: "#ffffff",
  padding: "16px",
  borderRadius: "12px",
  width: "280px",
  position: "relative",
  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.15), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
  border: "1px solid #E5E7EB",
  fontFamily: "system-ui, -apple-system, sans-serif",
};

const closeBtnStyle: React.CSSProperties = {
  position: "absolute",
  top: "10px",
  right: "10px",
  border: "none",
  background: "transparent",
  fontSize: "14px",
  cursor: "pointer",
  color: "#9CA3AF",
  fontWeight: "bold",
  padding: "4px",
};

const blinkingDotStyle: React.CSSProperties = {
  width: "8px",
  height: "8px",
  backgroundColor: "#EF4444",
  borderRadius: "50%",
  display: "inline-block",
  boxShadow: "0 0 0 0 rgba(239, 68, 68, 0.7)",
  animation: "pulse 1.5s infinite",
};

const applyBtnStyle: React.CSSProperties = {
  display: "block",
  textAlign: "center",
  backgroundColor: "#2563EB",
  color: "#ffffff",
  padding: "8px 12px",
  borderRadius: "6px",
  textDecoration: "none",
  fontWeight: "600",
  fontSize: "12px",
};