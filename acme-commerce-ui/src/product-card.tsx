import { useState } from "react";

interface ProductCardProps {
  name: string;
  price: number;
  image?: string;
  inStock?: boolean;
}

export default function ProductCard({ name, price, image, inStock = true }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div
      style={{
        border: "1px solid rgba(255,255,255,0.7)",
        borderRadius: "20px",
        overflow: "hidden",
        background: "rgba(255, 255, 255, 0.75)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        maxWidth: "300px",
        fontFamily: "'Inter', system-ui, sans-serif"
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = "translateY(-8px)";
        e.currentTarget.style.boxShadow = "0 20px 40px rgba(0, 0, 0, 0.12)";
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.08)";
      }}
    >
      {image && (
        <div
          style={{
            width: "100%", height: "240px",
            background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "80px", transition: "transform 0.4s ease",
            borderBottom: "1px solid rgba(0,0,0,0.05)"
          }}
        >
          {image}
        </div>
      )}
      <div style={{ padding: "24px" }}>
        <h3 style={{ margin: "0 0 10px 0", fontSize: "20px", fontWeight: "800", color: "#0f172a" }}>{name}</h3>
        <p style={{ margin: "0 0 20px 0", fontSize: "26px", fontWeight: "800", color: "#10b981", letterSpacing: "-0.5px" }}>
          ${price.toFixed(2)}
        </p>
        <div style={{ display: "flex", gap: "12px", marginBottom: "20px", backgroundColor: "#f1f5f9", padding: "6px", borderRadius: "12px" }}>
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            style={{ padding: "8px 16px", background: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px", cursor: "pointer", fontWeight: "800", fontSize: "16px", color: "#475569", flex: 1, boxShadow: "0 2px 4px rgba(0,0,0,0.05)", transition: "background 0.2s" }}
            onMouseOver={(e) => e.currentTarget.style.background = "#f8fafc"}
            onMouseOut={(e) => e.currentTarget.style.background = "#fff"}
          >
            -
          </button>
          <span style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800", color: "#0f172a", fontSize: "18px" }}>
            {quantity}
          </span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            style={{ padding: "8px 16px", background: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px", cursor: "pointer", fontWeight: "800", fontSize: "16px", color: "#475569", flex: 1, boxShadow: "0 2px 4px rgba(0,0,0,0.05)", transition: "background 0.2s" }}
            onMouseOver={(e) => e.currentTarget.style.background = "#f8fafc"}
            onMouseOut={(e) => e.currentTarget.style.background = "#fff"}
          >
            +
          </button>
        </div>
        <button
          disabled={!inStock}
          style={{
            width: "100%", padding: "14px",
            background: inStock ? "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)" : "#cbd5e1",
            color: "#fff", border: "none", borderRadius: "10px", cursor: inStock ? "pointer" : "not-allowed",
            fontWeight: "700", fontSize: "16px", boxShadow: inStock ? "0 8px 20px rgba(37, 99, 235, 0.3)" : "none",
            transition: "all 0.2s",
            letterSpacing: "0.5px"
          }}
          onMouseOver={(e) => {
            if (inStock) {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 12px 25px rgba(37, 99, 235, 0.4)";
            }
          }}
          onMouseOut={(e) => {
            if (inStock) {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(37, 99, 235, 0.3)";
            }
          }}
        >
          {inStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
}
