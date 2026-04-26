import React from "react";

interface CardProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

export default function Card({ title, description, children }: CardProps) {
  return (
    <div
      style={{
        border: "1px solid rgba(255,255,255,0.8)",
        borderRadius: "20px",
        padding: "28px",
        boxShadow: "0 12px 36px rgba(0, 0, 0, 0.06)",
        background: "rgba(255, 255, 255, 0.65)",
        backdropFilter: "blur(16px)",
        marginBottom: "20px",
        fontFamily: "'Inter', system-ui, sans-serif",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow = "0 20px 45px rgba(0, 0, 0, 0.1)";
        e.currentTarget.style.background = "rgba(255, 255, 255, 0.85)";
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 12px 36px rgba(0, 0, 0, 0.06)";
        e.currentTarget.style.background = "rgba(255, 255, 255, 0.65)";
      }}
    >
      <h3 style={{ margin: "0 0 12px 0", color: "#0f172a", fontSize: "22px", fontWeight: "800" }}>{title}</h3>
      <p style={{ margin: "0 0 16px 0", color: "#475569", fontSize: "16px", lineHeight: "1.6", fontWeight: "500" }}>{description}</p>
      {children && <div style={{ marginTop: "20px", paddingTop: "20px", borderTop: "1px solid rgba(15, 23, 42, 0.1)" }}>{children}</div>}
    </div>
  );
}
