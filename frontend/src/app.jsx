import React from "react";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "radial-gradient(circle at top left, #1f2937, #020617)",
        color: "#e5e7eb",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      <Dashboard />
    </div>
  );
}

export default App;
