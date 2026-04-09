import { useState } from "react";
import ComponentsSection from "./sections/ComponentsSection";
import HooksSection from "./sections/HooksSection";
import ApiFetchSection from "./sections/ApiFetchSection";
import GameSection from "./sections/GameSection";

type Tab = "components" | "hooks" | "api" | "game";

const TABS: { id: Tab; label: string }[] = [
  { id: "components", label: "Components" },
  { id: "hooks", label: "Hooks" },
  { id: "api", label: "API Fetch" },
  { id: "game", label: " Game " },
];

const App = () => {
  const [activeTab, setActiveTab] = useState<Tab>("components");

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 720, margin: "0 auto", padding: "24px 16px" }}>
      <h1 style={{ marginBottom: 4 }}>React Playground</h1>
      <p style={{ color: "#6b7280", marginBottom: 24, fontSize: 14 }}>
        Explore components, hooks, and API patterns. Edit any file and the browser updates instantly.
      </p>

      {/* Tab nav */}
      <div style={{ display: "flex", gap: 4, borderBottom: "2px solid #e5e7eb", marginBottom: 32 }}>
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: "8px 16px",
              border: "none",
              background: "none",
              cursor: "pointer",
              fontWeight: activeTab === tab.id ? 700 : 400,
              color: activeTab === tab.id ? "#3b82f6" : "#6b7280",
              borderBottom: activeTab === tab.id ? "2px solid #3b82f6" : "2px solid transparent",
              marginBottom: -2,
              fontSize: 14,
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "components" && <ComponentsSection />}
      {activeTab === "hooks" && <HooksSection />}
      {activeTab === "api" && <ApiFetchSection />}
      {activeTab === "game" && <GameSection />}
    </div>
  );
};

export default App;
