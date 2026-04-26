export default function Button() {
  return (
    <button
      style={{
        background: "linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)",
        color: "white", padding: "12px 28px", border: "none",
        borderRadius: "10px", cursor: "pointer", fontWeight: "700",
        fontSize: "16px", fontFamily: "'Inter', system-ui, sans-serif",
        boxShadow: "0 6px 16px rgba(37, 99, 235, 0.3)",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = "translateY(-3px)";
        e.currentTarget.style.boxShadow = "0 10px 25px rgba(37, 99, 235, 0.45)";
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 6px 16px rgba(37, 99, 235, 0.3)";
      }}
      onMouseDown={(e) => {
        e.currentTarget.style.transform = "translateY(1px)";
      }}
    >
      Click me
    </button>
  );
}
