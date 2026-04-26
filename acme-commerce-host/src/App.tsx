import { useState, Suspense } from "react";

import Button from "ui/Button";
import ProductCard from "ui/ProductCard";
import Card from "ui/Card";
import Cart from "cart/Cart";
import Header from "ui/Header";

import "./App.css";

// Loading fallback component
function LoadingFallback() {
  return (
    <div style={{ padding: "20px", textAlign: "center", color: "#666" }}>Loading component...</div>
  );
}

// Error boundary component
function ErrorBoundary({ children }: { children: React.ReactNode }) {
  const [hasError] = useState(false);

  if (hasError) {
    return (
      <div
        style={{ padding: "20px", color: "red", backgroundColor: "#ffe0e0", borderRadius: "4px" }}
      >
        Failed to load remote component. Make sure the remote app is running on port 3001.
      </div>
    );
  }

  return <>{children}</>;
}

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f9f9f9" }}>
      {/* Header */}
      <ErrorBoundary>
        <Suspense fallback={<LoadingFallback />}>
          <Header />
        </Suspense>
      </ErrorBoundary>

      {/* Main Content */}
      <main
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "20px",
          display: "flex",
          flexWrap: "wrap",
          gap: "40px",
          alignItems: "flex-start",
        }}
      >
        <div style={{ flex: "1 1 700px" }}>
          {/* Welcome Section */}
          <section style={{ marginBottom: "40px" }}>
            <h2 style={{ fontSize: "24px", marginBottom: "16px" }}>
              Welcome to Microfrontend Architecture
            </h2>
            <p style={{ color: "#666", lineHeight: "1.6" }}>
              This is a <strong>host application</strong> that consumes UI components from a remote
              microfrontend module using Module Federation. All the components below are loaded from
              the remote application running on port 3001.
            </p>
          </section>

          {/* Remote Button Demo */}
          <section style={{ marginBottom: "40px" }}>
            <h3 style={{ fontSize: "18px", marginBottom: "12px" }}>🔘 Remote Button Component</h3>
            <div style={{ padding: "20px", backgroundColor: "#fff", borderRadius: "8px" }}>
              <ErrorBoundary>
                <Suspense fallback={<LoadingFallback />}>
                  <Button />
                </Suspense>
              </ErrorBoundary>
            </div>
          </section>

          {/* Info Cards Section */}
          <section style={{ marginBottom: "40px" }}>
            <h3 style={{ fontSize: "18px", marginBottom: "12px" }}>📋 Remote Card Components</h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "16px",
              }}
            >
              <ErrorBoundary>
                <Suspense fallback={<LoadingFallback />}>
                  <Card
                    title="Module Federation"
                    description="Federated modules enable independent deployment and development of micro frontends."
                  >
                    <p style={{ fontSize: "12px", color: "#999" }}>Port: 3001</p>
                  </Card>
                </Suspense>
              </ErrorBoundary>

              <ErrorBoundary>
                <Suspense fallback={<LoadingFallback />}>
                  <Card
                    title="Shared Dependencies"
                    description="React and React-DOM are shared across host and  to optimize bundle size."
                  />
                </Suspense>
              </ErrorBoundary>

              <ErrorBoundary>
                <Suspense fallback={<LoadingFallback />}>
                  <Card
                    title="Dynamic Imports"
                    description="Components are lazy-loaded dynamically for better performance and code splitting."
                  />
                </Suspense>
              </ErrorBoundary>
            </div>
          </section>

          {/* Product Showcase */}
          <section style={{ marginBottom: "40px" }}>
            <h3 style={{ fontSize: "18px", marginBottom: "12px" }}>🛒 Product Cards</h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "20px",
              }}
            >
              <ErrorBoundary>
                <Suspense fallback={<LoadingFallback />}>
                  <ProductCard name="Laptop Pro" price={1299.99} image="💻" inStock={true} />
                </Suspense>
              </ErrorBoundary>

              <ErrorBoundary>
                <Suspense fallback={<LoadingFallback />}>
                  <ProductCard
                    name="Wireless Headphones"
                    price={199.99}
                    image="🎧"
                    inStock={true}
                  />
                </Suspense>
              </ErrorBoundary>

              <ErrorBoundary>
                <Suspense fallback={<LoadingFallback />}>
                  <ProductCard name="Smart Watch" price={299.99} image="⌚" inStock={false} />
                </Suspense>
              </ErrorBoundary>

              <ErrorBoundary>
                <Suspense fallback={<LoadingFallback />}>
                  <ProductCard name="4K Webcam" price={149.99} image="📹" inStock={true} />
                </Suspense>
              </ErrorBoundary>
            </div>
          </section>

          {/* Architecture Info */}
          <section style={{ marginBottom: "40px" }}>
            <h3 style={{ fontSize: "18px", marginBottom: "12px" }}>🏗️ Architecture Details</h3>
            <div
              style={{
                backgroundColor: "#f0f7ff",
                border: "1px solid #cce5ff",
                borderRadius: "8px",
                padding: "20px",
              }}
            >
              <pre
                style={{
                  backgroundColor: "#1a1a1a",
                  color: "#00ff00",
                  padding: "16px",
                  borderRadius: "4px",
                  overflow: "auto",
                  fontSize: "12px",
                }}
              >
                {`Host Application (Port 3000)
├── vite.config.ts
│   └── Module Federation Config
│       └── Remote: http://localhost:3001/ui/remoteEntry.js
│       └── Shared: react, react-dom
└── App.tsx
    └── Imports remote components dynamically
        ├── remote/Header
        ├── remote/Button
        ├── remote/Card
        └── remote/ProductCard

Remote Application (Port 3001)
├── vite.config.ts
│   └── Module Federation Config
│       └── Exposes:
│           ├── ./Button -> button.tsx
│           ├── ./Card -> Card.tsx
│           ├── ./Header -> Header.tsx
│           └── ./ProductCard -> ProductCard.tsx
│       └── Shared: react, react-dom
└── src/
    ├── button.tsx
    ├── Card.tsx
    ├── Header.tsx
    └── ProductCard.tsx`}
              </pre>
            </div>
          </section>

          {/* Host Counter */}
          <section style={{ marginBottom: "40px" }}>
            <h3 style={{ fontSize: "18px", marginBottom: "12px" }}>📊 Host Application State</h3>
            <div style={{ padding: "20px", backgroundColor: "#fff", borderRadius: "8px" }}>
              <p style={{ marginBottom: "12px" }}>
                This counter is managed by the <strong>host application</strong> (local state)
              </p>
              <button
                onClick={() => setCount((c) => c + 1)}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#2ecc71",
                  color: "#fff",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "600",
                }}
              >
                Count: {count}
              </button>
            </div>
          </section>
        </div>

        <aside style={{ flex: "1 1 350px", position: "sticky", top: "120px" }}>
          <ErrorBoundary>
            <Suspense fallback={<LoadingFallback />}>
              <Cart />
            </Suspense>
          </ErrorBoundary>
        </aside>
      </main>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#1a1a1a",
          color: "#fff",
          padding: "40px 20px",
          textAlign: "center",
          marginTop: "60px",
        }}
      >
        <p style={{ margin: "0 0 8px 0" }}>
          ✨ Microfrontend Architecture with Vite Module Federation
        </p>
        <p style={{ margin: "8px 0", fontSize: "12px", opacity: 0.7 }}>
          Host: localhost:3000 | Remote UI: localhost:3001
        </p>
      </footer>
    </div>
  );
}

export default App;
