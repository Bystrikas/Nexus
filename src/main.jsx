import React from "react";
import ReactDOM from "react-dom/client";
import { AuthProvider, useAuth } from "./AuthContext";
import AuthScreen from "./AuthScreen";
import NexusAI from "./Nexus";
import "./index.css";

function App() {
  const { user, loading } = useAuth();

  if (loading) return (
    <div style={{
      minHeight: "100vh", background: "#07030f",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "system-ui",
    }}>
      <div style={{
        fontSize: 28, fontWeight: 900, letterSpacing: 6,
        background: "linear-gradient(90deg,#a855f7,#22d3ee)",
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        animation: "pulse 1.5s infinite",
      }}>NEXUS</div>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
    </div>
  );

  return user ? <NexusAI /> : <AuthScreen />;
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
