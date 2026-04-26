import { useState } from "react";

export default function Cart() {
  const [items] = useState([
    { id: 1, name: "Laptop Pro", price: 1299.99, quantity: 1, image: "💻" },
    { id: 2, name: "Wireless Headphones", price: 199.99, quantity: 1, image: "🎧" },
  ]);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "420px",
        backgroundColor: "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(16px)",
        borderRadius: "20px",
        padding: "28px",
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.08)",
        border: "1px solid rgba(255,255,255,0.6)",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
        }}
      >
        <h2 style={{ margin: 0, fontSize: "24px", fontWeight: "800", color: "#0f172a" }}>
          Your Cart
        </h2>
        <div
          style={{
            background: "#f1f5f9",
            padding: "4px 12px",
            borderRadius: "12px",
            fontWeight: "700",
            color: "#334155",
            fontSize: "14px",
          }}
        >
          {items.reduce((sum, item) => sum + item.quantity, 0)} items
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {items.map((item) => (
          <div key={item.id} style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                fontSize: "32px",
                backgroundColor: "#f8fafc",
                width: "70px",
                height: "70px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "16px",
                border: "1px solid #e2e8f0",
              }}
            >
              {item.image}
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontWeight: "700",
                  fontSize: "16px",
                  color: "#1e293b",
                  marginBottom: "4px",
                }}
              >
                {item.name}
              </div>
              <div style={{ color: "#64748b", fontSize: "14px", fontWeight: "500" }}>
                Qty: {item.quantity} × ${item.price.toFixed(2)}
              </div>
            </div>
            <div style={{ fontWeight: "800", fontSize: "16px", color: "#0f172a" }}>
              ${(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "32px",
          paddingTop: "20px",
          borderTop: "2px dashed #e2e8f0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ fontSize: "16px", color: "#64748b", fontWeight: "600" }}>Total Amount</span>
        <span style={{ fontSize: "28px", fontWeight: "800", color: "#10b981" }}>
          ${total.toFixed(2)}
        </span>
      </div>

      <button
        style={{
          marginTop: "28px",
          width: "100%",
          padding: "18px",
          background: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
          color: "white",
          border: "none",
          borderRadius: "16px",
          fontSize: "18px",
          fontWeight: "700",
          cursor: "pointer",
          boxShadow: "0 10px 25px rgba(168, 85, 247, 0.4)",
          transition:
            "transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 15px 35px rgba(168, 85, 247, 0.5)";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 10px 25px rgba(168, 85, 247, 0.4)";
        }}
      >
        Checkout Securely ➔
      </button>
    </div>
  );
}
