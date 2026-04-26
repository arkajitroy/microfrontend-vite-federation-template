export default function Header() {
  return (
    <header
      style={{
        background: "rgba(15, 23, 42, 0.8)",
        backdropFilter: "blur(16px)",
        color: "#fff",
        padding: "20px 32px",
        marginBottom: "40px",
        boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
        position: "sticky",
        top: 0,
        zIndex: 100,
        fontFamily: "'Inter', system-ui, sans-serif"
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ fontSize: "32px" }}>🛍️</div>
          <div>
            <h1 style={{ margin: 0, fontSize: "26px", fontWeight: "800", background: "linear-gradient(to right, #38bdf8, #818cf8, #c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              ECommerce Platform
            </h1>
            <p style={{ margin: "4px 0 0 0", fontSize: "14px", color: "#94a3b8", fontWeight: "600", letterSpacing: "0.5px" }}>
              MICROFRONTEND ARCHITECTURE
            </p>
          </div>
        </div>
        <div style={{ display: "flex", gap: "16px" }}>
          <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "linear-gradient(135deg, #38bdf8 0%, #818cf8 100%)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", fontSize: "18px", boxShadow: "0 4px 12px rgba(56, 189, 248, 0.4)", cursor: "pointer", transition: "transform 0.2s" }} onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"} onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}>
            JD
          </div>
        </div>
      </div>
    </header>
  );
}
