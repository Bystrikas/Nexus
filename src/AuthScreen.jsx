import { useState } from "react";
import { useAuth } from "./AuthContext";

export default function AuthScreen() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState("login"); // login | register
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  async function handleSubmit() {
    setError(""); setSuccess(""); setLoading(true);
    try {
      if (mode === "login") {
        await signIn(email, password);
      } else {
        if (!username.trim()) { setError("Username obbligatorio"); setLoading(false); return; }
        await signUp(email, password, username.trim());
        setSuccess("✅ Registrazione completata! Controlla la mail per confermare.");
      }
    } catch (e) {
      setError(e.message || "Errore. Riprova.");
    }
    setLoading(false);
  }

  return (
    <div style={{
      minHeight: "100vh", background: "#07030f", display: "flex",
      alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif",
      padding: "20px",
    }}>
      {/* Glow */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,92,246,0.25) 0%, transparent 60%)" }} />

      <div style={{
        width: "100%", maxWidth: 400,
        background: "rgba(18,10,35,0.95)",
        border: "1px solid rgba(139,92,2...
